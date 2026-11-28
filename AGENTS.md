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
- Use the shared semantic color tokens from `frontend/src/index.css` for all interface colors (for example, `bg-background`, `text-foreground`, `bg-primary`, `text-primary-foreground`, `bg-accent`, and `border-border`). Do not hardcode color values, use palette-specific Tailwind colors, or create local color variables/classes in components or page styles. If a required semantic color is missing, add it to the shared theme in `index.css` and use that token everywhere.
- Build frontend forms with `react-hook-form` and `useForm`; use the shared Zod schema through `zodResolver` from `@hookform/resolvers/zod`. Register native inputs with `register` and use `Controller` only for controlled components that cannot expose a usable input ref. Read validation messages from `formState.errors`, and submit the resolver's parsed values through `handleSubmit`. Do not manually call `safeParse` in form components or store field values/errors in `useState`; local state may still handle unrelated UI behavior such as password visibility. Keep native input types/autocomplete and use `noValidate` so browser validation does not bypass the shared schema.
- Keep large SVG artwork in feature `illustrations` folders (or `common` when shared); keep hooks, logic and presentation in their corresponding files.
- Before reviewing a product brief/requirements or building a frontend page with mock data, read the relevant skills under `.agents/skills/product` and apply them to critically assess the user problem, value proposition, and proposed flow. Review all user-facing copy for clarity, relevance, and its ability to motivate the intended user action; improve weak or generic text in the implementation, and call out any copy or product claims that need evidence or product-owner input instead of presenting them as established facts.
- After implementing a mock-backed frontend page, add focused unit tests: cover shared-schema form validation when the page has a form, and render one critical page/component through the existing `useMobile` and `useDesktop` responsive hooks to check its mobile and desktop layouts (including 1920×1080 when relevant). Keep this coverage targeted; do not write tests for every component or interaction.

## API contract generation

- Backend DTOs, runtime validation and Nest Swagger metadata are the only source of truth for HTTP contracts. Never hand-edit `shared/src/types/api.d.ts`, invent a parallel frontend API contract, or duplicate backend validation and business rules in the frontend.
- Frontend presentation work may proceed in parallel before an endpoint or its generated OpenAPI type is ready. Build the feature page against clearly identified, feature-local mock fixtures or presentation view models. Keep those fixtures separate from API types and clients; do not guess endpoint paths, request/response DTOs, or backend behavior. Do not use `any` or edit generated declarations to unblock rendering.
- Once the backend contract is implemented and available in Swagger at `http://localhost:3000/api-json`, run sequentially `bun run api:generate` and `bun run shared:build`. Then replace the mock data source with feature-specific API functions that use the existing `publicApi` or `protectedApi` instance from `frontend/src/common/api`, and use TanStack Query hooks for requests, mutations, caching and loading/error states. Map API responses into presentation view models in the feature when needed; do not move endpoint logic into generic UI components.
- Keep UI and data access separate during mock-based parallel work so the fixture can be replaced without rewriting the presentation. Do not build fake `publicApi` / `protectedApi` wrappers or TanStack Query hooks around guessed contracts. After type generation, keep the required feature API-function and TanStack Query hook boundaries; retain mock data only for intentional demos, clearly labeled and outside production request paths.
- Keep the root scripts as the single OpenAPI generation flow.

## Verification and completion

- Run the narrowest relevant checks, then available package lint/typecheck/build checks appropriate to the change. Do not run unrelated or expensive checks for documentation-only work.
- Review the final diff. Report changed files, rationale, commands actually executed and results, plus material unverified assumptions. Never claim checks passed unless they ran.
- Useful root scripts: `backend:test`, `backend:lint`, `backend:build`, `frontend:lint`, `frontend:build`, `shared:build`, `api:generate`.
