const SESSION_KEY = 'readit.session';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const readSession = () => {
  try {
    const value = window.localStorage.getItem(SESSION_KEY);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
};

const writeSession = (session) => {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

const request = async (path, options = {}) => {
  const session = readSession();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(session?.token ? { Authorization: `Bearer ${session.token}` } : {}),
      ...options.headers,
    },
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.error || 'ReadIt API request failed.');
    error.code = payload.code;
    error.status = response.status;
    throw error;
  }

  return payload;
};

export const getActiveUser = () => readSession()?.user || null;

export const registerUser = async ({ name, username, password }) => {
  const session = await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, username, password }),
  });
  writeSession(session);
  return session.user;
};

export const loginUser = async ({ username, password }) => {
  const session = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
  writeSession(session);
  return session.user;
};

export const logoutUser = () => {
  window.localStorage.removeItem(SESSION_KEY);
};

export const getUserProgress = async () => {
  const session = readSession();
  if (!session?.token) return {};
  const payload = await request('/progress');
  return payload.progress || {};
};

export const toggleLessonProgress = async ({ lessonId, completed }) => {
  const payload = await request(`/progress/${encodeURIComponent(lessonId)}`, {
    method: 'PUT',
    body: JSON.stringify({ completed }),
  });
  return payload.progress || {};
};
