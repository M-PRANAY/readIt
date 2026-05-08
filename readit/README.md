# ReadIt

ReadIt is a React learning web app for reading concepts and tracking progress.
The first implemented track is System Design. About and Contact are placeholders
for the next spec pass.

## Run Locally

Install dependencies:

```powershell
cd readit
npm.cmd install
```

Create the Oracle tables and seed lesson data with SQLcl:

```sql
@db/schema.sql
@db/seed.sql
```

Set the API environment variables. You can copy `.env.example` and set these in
your shell:

```powershell
$env:ORACLE_USER="readit_user"
$env:ORACLE_PASSWORD="replace_me"
$env:ORACLE_CONNECT_STRING="localhost:1521/FREEPDB1"
```

Start the API and frontend in two terminals:

```powershell
npm.cmd run api
npm.cmd run dev
```

PowerShell script execution is restricted on this machine, so use `npm.cmd`
instead of `npm`.

## What Is Included

- React frontend with an Educative-inspired learning layout.
- Username/password register and login through `api/server.js`.
- Password hashing with PBKDF2; the database stores hash and salt only.
- Oracle SQL schema and seed files in `db/`.
- User progress stored in `readit_user_progress`.
- System design lessons covering requirements, APIs, load balancing, caching,
  relational modeling, sharding, replication, queues, observability, and a
  ReadIt case study.
- GraphQL schema draft in `api/schema.graphql` for a later API gateway.

## REST API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/me`
- `GET /api/progress`
- `PUT /api/progress/:lessonId`

The Vite dev server proxies `/api` to `http://localhost:4000`.

## Source Basis

The system-design content is original summarized learning material based on
public systems-design concepts and common interview-preparation topics. It avoids
copying long source passages.
