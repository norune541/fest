# fest — Agent Instructions

## Project snapshot

- Bun workspace monorepo with `backend`, `frontend`, and `shared` packages. Use Bun and the scripts in the root/package manifests.
- Backend: NestJS 12, PostgreSQL, Prisma 7 (schema at `backend/src/prisma/schema.prisma`, config at `backend/prisma7.config.ts`). Prisma Client is generated under `backend/src/generated/prisma`.
- Frontend: React 19, Vite 8, React Router 7, Tailwind CSS 4, Base UI and shadcn tooling. Inspect the installed package and existing components before using framework APIs.
- Shared package exports Zod 4 auth schemas and generated OpenAPI types. Build it with `bun run shared:build`.
- Product direction is an AI-supported learning experience. The landing page currently presents a demo learning flow; backend currently implements auth, user persistence and health checks. Claude client/adapter providers exist, but there is no learning-session API or persisted learning domain yet. Keep `PRODUCT.md` aligned with the implementation and label concepts/demos clearly.

## Skills

- Skills live under `.agents/skills/{backend,frontend,product}`. Read only the relevant skill(s) and any guidance they reference before work; skills are tools for the task, not a substitute for repository conventions.
- Backend skills include `nestjs`, `nestjs-feature`, `nestjs-auth`, `nestjs-production`, `nestjs-testing`, and `devops-engineer`.
- Frontend skills include `web-ui-design`, `design-taste-frontend`, `impeccable`, `shadcn`, `landing-page-*`, `scroll-motion`, `mobile-design`, and focused UI skills. Choose by requested work; do not apply an aesthetic skill just because it exists.
- Product skills include `define-*`, `discover-*`, `foundation-*`, `deliver-*`, `measure-*`, `iterate-*`, `tool-*`, and `utility-*` skills. Select only the one matching the requested artifact or decision.
- `.agents/skills/product` is populated. Do not describe it as empty. For work spanning groups, consult each relevant group.

## Before changing code

1. Read this file and any applicable nested `AGENTS.md`.
2. Inspect the target, its callers/tests, package scripts, relevant configuration and installed dependency versions. Follow the existing implementation rather than assuming generic examples apply.
3. Check `git status` and preserve user changes. Make the smallest focused change.
4. Consult official framework documentation when an API is uncertain.

## General

- TypeScript is the default. Preserve strict typing; do not introduce `any`, `@ts-ignore`, `@ts-nocheck`, or lint suppressions to hide errors.
- Avoid unnecessary dependencies, abstraction, unrelated rewrites, or dependency upgrades.
- Handle errors explicitly and keep business logic out of transport and generic UI layers.
- Never print, commit, or expose secrets. Do not weaken auth, validation, or CORS to make work pass.
- Do not commit, push, reset, or clean unless explicitly requested. Do not run destructive commands without authorization.

## Backend and data

- Keep the backend a modular monolith organized by business feature. Keep transport, application/use cases, and persistence adapters within module boundaries; use Nest exports/injection for cross-module collaboration.
- Follow the established `auth` vertical slice and naming: shared validation/DTO and Swagger contract → controller → use case → DAO/repository contract and implementation → module wiring. Complete one feature slice at a time.
- Controllers own HTTP mapping, status codes and response shaping; never put workflows or Prisma queries in controllers. Use cases depend on repository/DAO contracts. Persistence adapters own Prisma queries and mapping. Keep API DTOs separate from database records.
- Keep module internals private. Use guards for access decisions and interceptors for cross-cutting behavior; follow existing exception handling.
- Reusable request validation belongs in `shared/src/schemas`, exported from `shared/src/index.ts`; controllers use the existing `StandardSchemaValidationPipe` and frontend forms use the same Zod schema. Keep config parsing at the backend config boundary.
- Before database work, inspect the Prisma 7 schema, config, generated-client imports, adapter setup, migrations and existing transaction boundaries. Do not edit generated files manually or replace the configured generator/adapter.
- Add focused unit tests for critical use cases and important edge cases, following existing Vitest patterns.

## Frontend

- Use feature-based organization: feature-specific pages, components, hooks, API functions and artwork stay in their feature; genuinely shared capabilities belong in `common`.
- Reuse existing `frontend/src/common/hooks/responsive` hooks, shared API clients (`publicApi` / `protectedApi`), and UI components. Do not add local `matchMedia`, clients, fetch wrappers, or duplicated auth/base URL configuration when shared APIs cover the need.
- Follow existing Tailwind utility styling and inspect `frontend/src/index.css`, `frontend/components.json`, package config and shared components before UI work. Preserve established semantic theme tokens, responsiveness and accessibility; do not add page CSS files or one-off design tokens.
- Validate forms with shared Zod schemas, display field errors from `safeParse`, and submit parsed values. Keep native input types/autocomplete and use `noValidate` when native validation would bypass shared validation.
- Keep large SVG artwork in feature `illustrations` folders (or `common` when shared); keep hooks, logic and presentation in their corresponding files.

## API contract generation

- Nest Swagger DTOs and response metadata are the API contract source. Use `openapi-fetch` and `shared/src/types/api.d.ts` for typed frontend paths, inputs and outputs; never hand-edit generated declarations.
- For HTTP endpoint changes, first align DTOs, runtime validation and Swagger metadata. After implementation, ensure the backend is serving Swagger at `http://localhost:3000/api-json`, then run sequentially `bun run api:generate` and `bun run shared:build` before implementing frontend callers.
- Keep the root scripts as the single OpenAPI generation flow.

## Verification and completion

- Run the narrowest relevant checks, then available package lint/typecheck/build checks appropriate to the change. Do not run unrelated or expensive checks for documentation-only work.
- Review the final diff. Report changed files, rationale, commands actually executed and results, plus material unverified assumptions. Never claim checks passed unless they ran.
- Useful root scripts: `backend:test`, `backend:lint`, `backend:build`, `frontend:lint`, `frontend:build`, `shared:build`, `api:generate`.
