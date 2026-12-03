# fest

Reusable full-stack starter built as a Bun workspace monorepo.

- **Backend:** NestJS 12, Prisma 7, PostgreSQL, JWT authentication, Swagger, and an optional Claude integration.
- **Frontend:** React 19, Vite, and React Router.
- **Shared:** workspace package for validation schemas and generated API types.

## Get started

Choose **Local development** to run the backend and frontend directly with Bun, or **Docker** to build and run the whole stack in containers.

### Install Bun

The local development workflow uses Bun workspaces and `bun.lock`. If you have npm, install Bun with:

```bash
npm install -g bun
```

Alternatively, use the [official Bun installer](https://bun.sh/docs/installation). Verify the installation:

```bash
bun --version
```

Use Bun for the repository commands below. npm is only an option for installing Bun itself.

## Local development

### Prerequisites

- Bun 1.4+
- Node.js 22+
- PostgreSQL 16, running locally or in Docker

### 1. Install dependencies

From the repository root:

```bash
bun install --frozen-lockfile
bun run shared:build
```

### 2. Start PostgreSQL

Use a local PostgreSQL instance, or start one in Docker:

```bash
docker run --name fest-postgres \
  -e POSTGRES_DB=fest \
  -e POSTGRES_USER=fest \
  -e POSTGRES_PASSWORD=fest-local-password \
  -p 5432:5432 \
  -d postgres:16.15-alpine3.23
```

### 3. Configure and prepare the backend

```bash
cp backend/.env.example backend/.env
```

In `backend/.env`, set `DATABASE_URL` to match your PostgreSQL credentials and set `JWT_SECRET` to a random value of at least 32 characters. For the Docker command above, the connection URL is:

```dotenv
DATABASE_URL=postgresql://fest:fest-local-password@localhost:5432/fest?schema=public
```

Generate Prisma Client and apply migrations:

```bash
cd backend
bunx prisma generate --config prisma7.config.ts
bunx prisma migrate deploy --config prisma7.config.ts
cd ..
```

`ANTHROPIC_API_KEY` is optional and only needed for the Claude integration.

### 4. Configure and run the frontend

```bash
cp frontend/.env.example frontend/.env.local
```

The default `VITE_API_URL` points to `http://localhost:3000/api`. In separate terminals at the repository root, start the backend and frontend:

```bash
bun run backend:dev
```

```bash
bun run frontend:dev
```

Open the URL printed by Vite (normally `http://localhost:5173`). The backend serves the API at `http://localhost:3000/api`, Swagger UI at `http://localhost:3000/docs`, and the OpenAPI document at `http://localhost:3000/api-json`.

## Docker

### Prerequisites

- Docker Engine with the Docker Compose plugin, or Docker Desktop

Create `backend/.env.docker` from the `.env.docker` section in `backend/.env.example`, then set a URL-safe PostgreSQL password and a random `JWT_SECRET` of at least 32 characters. If you change `FRONTEND_PORT`, also set `FRONTEND_URL` to the matching browser origin. Keep this file private; `.env.docker` files are ignored by Git.

The Docker configuration needs these variables:

```dotenv
POSTGRES_DB=fest
POSTGRES_USER=fest
POSTGRES_PASSWORD=replace-with-a-local-url-safe-password
JWT_SECRET=replace-with-a-random-secret-at-least-32-characters
JWT_EXPIRES_IN_SECONDS=86400
FRONTEND_PORT=80
BACKEND_PORT=3000
FRONTEND_URL=http://localhost
ANTHROPIC_API_KEY=
```

From the repository root, build and start the stack:

```bash
docker compose --env-file ./backend/.env.docker up --build
```

Compose starts PostgreSQL, waits for its health check, applies Prisma migrations, runs the backend's `seed:deploy` script, then starts the backend and frontend. Open `http://localhost` (or the port configured by `FRONTEND_PORT`). The API is also available at `http://localhost:3000/api` by default, and Swagger UI at `http://localhost/docs`.

Stop the stack with `Ctrl+C`, then run:

```bash
docker compose --env-file ./backend/.env.docker down
```

The database volume is retained when the stack is stopped. `ANTHROPIC_API_KEY` is optional unless you use the Claude integration.

## Useful commands

Run these from the repository root:

| Command | Purpose |
| --- | --- |
| `bun run backend:test` | Run backend tests with coverage |
| `bun run backend:lint` | Lint backend source |
| `bun run backend:build` | Build the backend |
| `bun run frontend:lint` | Lint the frontend |
| `bun run frontend:build` | Type-check and build the frontend |

## API routes

The backend uses the `/api` prefix.

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Database-backed health check |
| `POST` | `/api/auth/register` | Register a user and issue a JWT |
| `POST` | `/api/auth/login` | Authenticate and issue a JWT |
| `GET` | `/api/auth/me` | Return the authenticated user (Bearer token required) |

Registration requires `email` and `password`; `firstName` and `lastName` are optional. Login accepts `email` and `password`. The frontend stores the access token in `localStorage` for this starter.

Do not commit `.env` files or real credentials.
