# Recallio — Hackathon Starter

A deliberately slimmed-down Recallio workspace. The existing Bun monorepo layout and core tooling remain; product/dashboard integrations and other application-specific business features have been removed.

## Included

- **Backend:** NestJS 12, configuration, Prisma/PostgreSQL, Swagger, health checks, rate limiting, JWT authentication, and a generic Claude adapter.
- **Modules retained:** `user`, `health`, and `claude`.
- **Authentication:** email/password registration and login, bcrypt password hashing, signed JWT access tokens, and a Passport JWT guard.
- **Frontend:** Vite + React with only registration and login pages.
- **Shared workspace:** a small shared package skeleton.

## Removed

Shopify OAuth/API/synchronization, product/catalog/review flows, dashboard/settings/integrations pages, Clerk integration, Clerk-specific skills/configuration, and generated API contracts tied to the removed business features.

## Requirements

- Bun 1.4+
- Node.js 22+
- PostgreSQL
- An Anthropic API key only when calling the Claude module

## Setup

1. Install workspace dependencies:

   ```bash
   bun install
   ```

   The source repository's lockfile was not carried over because the Clerk dependencies were replaced with JWT dependencies. `bun install` creates a fresh `bun.lock` for this starter.

2. Configure the backend:

   ```bash
   cp backend/.env.example backend/.env
   ```

   Set `DATABASE_URL` and a strong random `JWT_SECRET` (at least 32 characters). `ANTHROPIC_API_KEY` is optional unless you use Claude.

3. Generate Prisma Client and apply the initial migration:

   ```bash
   cd backend
   bunx prisma generate --config prisma7.config.ts
   bunx prisma migrate deploy --config prisma7.config.ts
   cd ..
   ```

4. Configure the frontend:

   ```bash
   cp frontend/.env.example frontend/.env.local
   ```

5. Start the backend and frontend in separate terminals:

   ```bash
   bun run backend:dev
   bun run frontend:dev
   ```

## API

The backend uses the `/api` global prefix.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Database-backed health check |
| `POST` | `/api/auth/register` | Create a user and issue a JWT |
| `POST` | `/api/auth/login` | Verify credentials and issue a JWT |
| `GET` | `/api/auth/me` | Return the authenticated JWT subject (Bearer token required) |

Registration and login accept JSON bodies:

```json
{
  "email": "you@example.com",
  "password": "a-strong-password",
  "firstName": "Alex",
  "lastName": "Morgan"
}
```

The login endpoint only needs `email` and `password`. Tokens are returned as `accessToken` with `tokenType: "Bearer"`. The frontend stores the access token in `localStorage` for the hackathon starter; use an HttpOnly secure cookie for a production browser application.

Swagger UI is available at `http://localhost:3000/docs`.

## Workspace layout

```text
recallio/
├── backend/
│   └── src/
│       ├── auth/          # JWT auth controller, service, strategy, and guard
│       ├── common/        # Shared request types
│       ├── config/        # Environment validation
│       ├── modules/
│       │   ├── claude/    # Generic Anthropic client adapter
│       │   ├── health/    # Health endpoint
│       │   └── user/      # User persistence
│       └── prisma/        # Schema, client service, migrations
├── frontend/
│   └── src/features/auth/pages/
│       ├── LoginPage.tsx
│       └── SignupPage.tsx
├── shared/
└── package.json
```

## Environment variables

See `backend/.env.example` and `frontend/.env.example`. Never commit real credentials or `.env` files.
