import crypto from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import http from 'node:http';
import { URL } from 'node:url';
import oracledb from 'oracledb';

const loadEnvFile = () => {
  if (!existsSync('.env')) return;

  const lines = readFileSync('.env', 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const separatorIndex = trimmed.indexOf('=');
    if (separatorIndex === -1) continue;

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim().replace(/^"|"$/g, '');
    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
};

loadEnvFile();

const PORT = Number(process.env.PORT || 4000);
const SESSION_TTL_MS = 1000 * 60 * 60 * 12;
const sessions = new Map();

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

const json = (res, statusCode, payload) => {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json',
  });
  res.end(body);
};

const readBody = (req) =>
  new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error('Request body is too large.'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!body) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Request body must be valid JSON.'));
      }
    });
  });

const normalizeUsername = (value) =>
  String(value || '').trim().toLowerCase();

const validateUsername = (username) =>
  /^[a-z0-9_]{3,40}$/.test(username);

const hashPassword = (password, salt = crypto.randomBytes(16).toString('hex')) =>
  new Promise((resolve, reject) => {
    crypto.pbkdf2(String(password), salt, 310000, 32, 'sha256', (error, key) => {
      if (error) {
        reject(error);
        return;
      }

      resolve({ salt, hash: key.toString('hex') });
    });
  });

const verifyPassword = async (password, salt, expectedHash) => {
  const { hash } = await hashPassword(password, salt);
  const actual = Buffer.from(hash, 'hex');
  const expected = Buffer.from(expectedHash, 'hex');
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
};

const getPool = async () => {
  if (!globalThis.readitPool) {
    const { ORACLE_USER, ORACLE_PASSWORD, ORACLE_CONNECT_STRING } = process.env;

    if (!ORACLE_USER || !ORACLE_PASSWORD || !ORACLE_CONNECT_STRING) {
      throw new Error(
        'Missing Oracle settings. Set ORACLE_USER, ORACLE_PASSWORD, and ORACLE_CONNECT_STRING.',
      );
    }

    globalThis.readitPool = await oracledb.createPool({
      user: ORACLE_USER,
      password: ORACLE_PASSWORD,
      connectString: ORACLE_CONNECT_STRING,
      poolMin: 0,
      poolMax: 4,
      poolIncrement: 1,
    });
  }

  return globalThis.readitPool;
};

const withConnection = async (work) => {
  const pool = await getPool();
  const connection = await pool.getConnection();

  try {
    return await work(connection);
  } finally {
    await connection.close();
  }
};

const rowToUser = (row) => ({
  id: row.USER_ID,
  username: row.USERNAME,
  name: row.DISPLAY_NAME,
});

const createSession = (user) => {
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, {
    user,
    expiresAt: Date.now() + SESSION_TTL_MS,
  });
  return token;
};

const getSession = (req) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  const session = sessions.get(token);

  if (!session || session.expiresAt < Date.now()) {
    sessions.delete(token);
    return null;
  }

  return { token, user: session.user };
};

const requireSession = (req, res) => {
  const session = getSession(req);
  if (!session) {
    json(res, 401, { error: 'Login required.' });
    return null;
  }
  return session;
};

const getUserByUsername = (connection, username) =>
  connection.execute(
    `SELECT user_id, username, display_name, password_hash, password_salt
       FROM readit_users
      WHERE username = :username`,
    { username },
  );

const register = async (payload) => {
  const username = normalizeUsername(payload.username);
  const password = String(payload.password || '');
  const displayName = String(payload.name || username).trim().slice(0, 120);

  if (!validateUsername(username)) {
    return { status: 400, body: { error: 'Username must be 3-40 characters: lowercase letters, numbers, or underscores.' } };
  }

  if (password.length < 8) {
    return { status: 400, body: { error: 'Password must be at least 8 characters.' } };
  }

  return withConnection(async (connection) => {
    const existing = await getUserByUsername(connection, username);
    if (existing.rows.length > 0) {
      return { status: 409, body: { error: 'Username is already taken.' } };
    }

    const userId = crypto.randomUUID();
    const { hash, salt } = await hashPassword(password);

    await connection.execute(
      `INSERT INTO readit_users
        (user_id, username, display_name, password_hash, password_salt)
       VALUES
        (:userId, :username, :displayName, :passwordHash, :passwordSalt)`,
      {
        userId,
        username,
        displayName,
        passwordHash: hash,
        passwordSalt: salt,
      },
      { autoCommit: true },
    );

    const user = { id: userId, username, name: displayName };
    return { status: 201, body: { token: createSession(user), user } };
  });
};

const login = async (payload) => {
  const username = normalizeUsername(payload.username);
  const password = String(payload.password || '');

  if (!validateUsername(username) || !password) {
    return { status: 401, body: { error: 'Invalid username or password.' } };
  }

  return withConnection(async (connection) => {
    const result = await getUserByUsername(connection, username);
    const row = result.rows[0];

    if (!row) {
      return { status: 404, body: { code: 'USER_NOT_FOUND', error: 'Username not found. Create an account to continue.' } };
    }

    if (!(await verifyPassword(password, row.PASSWORD_SALT, row.PASSWORD_HASH))) {
      return { status: 401, body: { error: 'Invalid username or password.' } };
    }

    const user = rowToUser(row);
    return { status: 200, body: { token: createSession(user), user } };
  });
};

const getProgress = async (userId) =>
  withConnection(async (connection) => {
    const result = await connection.execute(
      `SELECT lesson_id, completed_at, last_opened_at
         FROM readit_user_progress
        WHERE user_id = :userId`,
      { userId },
    );

    return result.rows.reduce((progress, row) => {
      progress[row.LESSON_ID] = {
        completedAt: row.COMPLETED_AT ? row.COMPLETED_AT.toISOString() : null,
        lastOpenedAt: row.LAST_OPENED_AT ? row.LAST_OPENED_AT.toISOString() : null,
      };
      return progress;
    }, {});
  });

const setProgress = async ({ userId, lessonId, completed }) =>
  withConnection(async (connection) => {
    await connection.execute(
      `MERGE INTO readit_user_progress target
       USING (
         SELECT :userId AS user_id, :lessonId AS lesson_id FROM dual
       ) source
       ON (target.user_id = source.user_id AND target.lesson_id = source.lesson_id)
       WHEN MATCHED THEN UPDATE SET
         completed_at = CASE WHEN :completed = 1 THEN SYSTIMESTAMP ELSE NULL END,
         last_opened_at = SYSTIMESTAMP
       WHEN NOT MATCHED THEN INSERT
         (progress_id, user_id, lesson_id, completed_at, last_opened_at)
       VALUES
         (:progressId, :userId, :lessonId, CASE WHEN :completed = 1 THEN SYSTIMESTAMP ELSE NULL END, SYSTIMESTAMP)`,
      {
        userId,
        lessonId,
        completed: completed ? 1 : 0,
        progressId: crypto.randomUUID(),
      },
      { autoCommit: true },
    );

    return getProgress(userId);
  });

const handleRequest = async (req, res) => {
  if (req.method === 'OPTIONS') {
    json(res, 204, {});
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host}`);

  try {
    if (req.method === 'GET' && url.pathname === '/api/health') {
      await getPool();
      json(res, 200, { ok: true });
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/register') {
      const result = await register(await readBody(req));
      json(res, result.status, result.body);
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/login') {
      const result = await login(await readBody(req));
      json(res, result.status, result.body);
      return;
    }

    if (req.method === 'GET' && url.pathname === '/api/me') {
      const session = requireSession(req, res);
      if (!session) return;
      json(res, 200, { user: session.user });
      return;
    }

    if (req.method === 'GET' && url.pathname === '/api/progress') {
      const session = requireSession(req, res);
      if (!session) return;
      json(res, 200, { progress: await getProgress(session.user.id) });
      return;
    }

    const lessonProgressMatch = url.pathname.match(/^\/api\/progress\/([^/]+)$/);
    if (req.method === 'PUT' && lessonProgressMatch) {
      const session = requireSession(req, res);
      if (!session) return;
      const body = await readBody(req);
      const progress = await setProgress({
        userId: session.user.id,
        lessonId: decodeURIComponent(lessonProgressMatch[1]),
        completed: Boolean(body.completed),
      });
      json(res, 200, { progress });
      return;
    }

    json(res, 404, { error: 'Route not found.' });
  } catch (error) {
    json(res, 500, { error: error.message || 'Unexpected server error.' });
  }
};

http.createServer(handleRequest).listen(PORT, () => {
  console.log(`ReadIt API listening on http://localhost:${PORT}`);
});
