# fest — Agent Instructions

## Project Context

- This repository is a Bun-based monorepo.
- Backend: NestJS.
- Database access: Prisma 7.
- Frontend: inspect the actual frontend package before choosing framework-specific APIs.
- Read the relevant package.json, configuration files, and existing implementation before changing code.
- Existing project architecture takes precedence over generic examples.

## Skills

- Before addressing each user request, classify its scope and consult the matching skill group under `.agents/skills/`:
  - `backend/` for NestJS modules and endpoints, authentication, persistence/Prisma, backend tests, API contracts, CI/CD, Docker, deployment, and infrastructure.
  - `frontend/` for browser, mobile, and desktop interfaces; React, components, UX, accessibility, visual design, styling, and motion.
  - `product/` for product discovery, user/problem research, requirements, prioritization, product strategy, and business models.
- Read only the `SKILL.md` files relevant to the request, plus their referenced local guidance when needed. Also read any nested `AGENTS.md` that applies to the target.
- For work spanning groups, consult each relevant group. Classify by the work being requested, not only by the technology mentioned.
- The `product/` group is currently empty: use the supplied brief and project rules for product work, and do not substitute an unrelated backend or frontend skill.

## Mandatory Workflow

Before making changes:

1. Read this file and any nested AGENTS.md files relevant to the target.
2. Inspect the target module, its callers, related tests, and package configuration.
3. Identify existing architectural and naming conventions.
4. Check the installed dependency versions. Do not assume the latest version.
5. For framework-specific APIs, consult the matching official documentation when uncertain.
6. Make the smallest change that solves the requested problem.

After making changes:

1. Run the narrowest relevant test or validation command.
2. Run the relevant package lint and typecheck commands when available.
3. Review the final diff.
4. Report what changed and which checks were actually executed.
5. Explicitly report checks that could not be run.

## General Engineering Rules

- TypeScript is the default language for application code.
- Preserve strict typing. Do not introduce `any` to silence errors.
- Do not use `@ts-ignore`, `@ts-nocheck`, or disable ESLint rules to hide problems.
- Do not add dependencies when existing project functionality is sufficient.
- Do not upgrade dependencies unless explicitly requested or required to fix a verified compatibility issue.
- Do not rewrite unrelated files.
- Do not duplicate existing utilities, services, or abstractions.
- Follow existing import conventions and module boundaries.
- Handle errors explicitly; do not silently swallow exceptions.
- Keep functions focused and avoid unnecessary abstraction.
- Do not claim that tests, lint, builds, or commands passed unless they were executed.

## Package Manager

- Use Bun for repository commands.
- Prefer existing root scripts and workspace scripts.
- Inspect package.json before inventing commands.
- Do not introduce npm or pnpm lockfiles into this repository.
- Do not run destructive commands without explicit authorization.

## Backend Rules

- Apply SOLID and Clean Architecture pragmatically, following established module patterns such as `auth`; do not add layers or abstractions just to satisfy a strict template.
- Keep the backend a modular monolith: organize code by business module/feature, keep each module's transport, use cases, and persistence adapters within its boundary, and use Nest module exports/injection for cross-module collaboration. Do not introduce service-to-service networking or split deployment units unless explicitly requested.
- Work on one feature at a time, completing it before starting the next feature in the specification. For each feature, follow its full path from validated request/response DTOs and Swagger contract through the data model (including table design, relations, and migrations where needed), use case, persistence, module wiring, and any required frontend integration. Keep each endpoint within that feature as a sequential vertical slice; do not spread partial implementations across features or endpoints.
- Add unit tests for critical use cases only. Prioritize meaningful behavior and edge cases over test count or coverage targets. Run the relevant tests for the completed feature and resolve failures before moving on to the next feature in the specification.
- For each endpoint, follow the existing module's flow: validated request/response DTOs and OpenAPI metadata -> controller -> use case -> DAO/repository contract and implementation -> module wiring. Match the established naming and folder conventions (use `auth` as the reference).
- Controllers own HTTP routing, transport validation/mapping, status codes, and response shaping; they must not contain business workflows or access Prisma directly.
- Use cases own application/business orchestration and depend on DAO/repository contracts rather than Prisma. DAOs/repositories own persistence queries and Prisma-specific mapping. Keep request/response DTOs separate from persistence models; do not expose Prisma records as API contracts.
- Keep each module's internals private by default. Cross-module calls go through explicitly exported providers/contracts; do not reach into another module's DAO or Prisma tables directly.
- Controllers handle HTTP transport concerns.
- Use cases/providers contain application logic; follow the repository's existing use-case pattern rather than creating a generic service layer for every endpoint.
- DTOs or schemas validate external input at application boundaries.
- Keep reusable request/input validation schemas in `shared/src/schemas` and export them from `shared/src/index.ts`. Backend controllers must validate with those shared schemas (using the existing `StandardSchemaValidationPipe`); frontend forms must validate with the same shared Zod schemas. Do not recreate equivalent validation rules separately on either side. Keep environment/configuration parsing local to the backend configuration boundary.
- Use guards for authorization and request-access decisions.
- Use interceptors for cross-cutting request/response behavior.
- Use exception filters only where the existing error-handling architecture requires them.
- Do not access Prisma directly from controllers.
- Follow existing DAO/repository conventions.

## Prisma Rules

- This project uses Prisma 7.
- Read the existing Prisma schema, generated-client imports, adapter setup, and Prisma config before changing database code.
- Do not replace the configured Prisma generator or database adapter with an older setup.
- Do not assume the default Prisma config filename.
- Do not change schema, migrations, or generated-client paths without understanding their impact.
- Do not edit generated Prisma files manually.
- Preserve existing transaction boundaries.
- Use the project's existing Prisma 7 configuration and commands.

## Frontend Rules

- Use feature-based architecture: keep feature-specific pages, rendering components, hooks, API calls, and illustrations inside that feature. Put genuinely shared UI components, hooks, types, and utilities in `common`; do not duplicate a shared capability in features.
- Use the existing shared breakpoint hooks in `frontend/src/common/hooks/responsive` for responsive behavior. Do not add component-local `matchMedia` logic or new breakpoint hooks unless the shared API is demonstrably insufficient; extend the common hook only when needed by multiple features.
- Style React components with Tailwind utility classes in TSX. Do not add component/page `.css` files, CSS modules, styled-components, or inline style objects for ordinary styling. Keep global CSS limited to the existing Tailwind entry point, resets, theme tokens, and truly global rules that utilities cannot express; use the project's semantic theme tokens instead of arbitrary colors.
- Before styling or redesigning a page, inspect `frontend/src/index.css` and existing shared UI components to identify the project's color, typography, radius, and other design tokens. Use those same Tailwind theme utilities (`bg-background`, `text-foreground`, `bg-primary`, `border-border`, etc.) so features stay visually consistent. Do not invent feature-specific palettes, fonts, shadows, radii, or duplicate CSS variables. If a needed token is missing, explain the gap and update the shared theme centrally instead of adding a one-off value to the feature; get the user's review before writing that theme change.
- Validate form input with the corresponding Zod schema exported from `@fest/shared` (`shared/src/schemas`). Use `safeParse`/`parse` results to show field-level errors and submit only parsed output; do not rely on browser-only constraints or duplicate schema rules in the page. Keep native input types and autocomplete hints for browser ergonomics, but use `noValidate` where necessary so native submit validation does not bypass the shared Zod validation.
- Keep large SVG artwork out of page/layout render files. Put feature-specific SVGs in a dedicated feature folder (for example, `features/<feature>/illustrations`); put shared artwork in `common`.
- Keep hooks, page logic, and layout/presentation rendering in their corresponding folders instead of growing a single component or file.
- Inspect package.json, components.json, Tailwind configuration, and existing components before implementing UI.
- Follow the installed shadcn/ui base library and component APIs.
- Reuse existing UI components before creating new ones.
- Keep application-specific business logic outside generic UI primitives.
- Use semantic theme tokens instead of arbitrary hardcoded colors.
- Preserve responsive behavior and accessibility.
- Do not replace existing design-system conventions without explicit approval.

### Frontend API and OpenAPI Rules

- Use `openapi-fetch` with the repository's generated OpenAPI `.d.ts` schema for typed endpoint paths, request bodies, and responses. The Nest Swagger document is the contract source; keep endpoint DTOs and response metadata accurate so the generated schema reflects the API.
- Inspect and use the existing shared clients in `frontend/src/common/api` (`publicApi` or `protectedApi`, as appropriate). Do not call `createClient`, construct fetch wrappers, or repeat base URL/auth configuration in a feature or component.
- Keep feature API functions in their feature module and make requests through the shared client. Reuse shared API functions where appropriate rather than duplicating requests.
- Whenever creating or changing an HTTP endpoint, first create or update its endpoint DTOs and Swagger request/response metadata in the owning backend feature, keeping runtime validation aligned with the documented contract. Do not skip the DTO/OpenAPI step or rely on inferred controller types alone.
- After the endpoint implementation and Swagger metadata are complete, start/refresh the backend as needed and ensure its Swagger JSON is available at the URL configured by the root script. Then run these existing root scripts sequentially: `bun run api:generate`, followed by `bun run shared:build`. The generator fetches `http://localhost:3000/api-json` and writes `shared/src/types/api.d.ts`; generation requires the backend to be running on that address. Do not continue to frontend callers until generation and shared build complete successfully.
- Do not hand-edit generated declarations or invent handwritten request/response types when the generated contract can provide them. Do not call `createClient`, construct fetch wrappers, or repeat base URL/auth configuration in a feature or component.
- Before changing OpenAPI generation, inspect the schema location and root/package scripts. Keep one canonical shared generation flow; do not create per-feature generated files or one-off scripts.

## Security

- Never print, commit, or expose secrets, API keys, access tokens, or private environment values.
- Do not weaken authentication, authorization, validation, or CORS policies to make a test pass.
- Do not log passwords, tokens, or sensitive request data.

## Git Safety

- Never discard user changes.
- Inspect git status before modifying files.
- Do not use git reset --hard, git clean -fd, or force-push unless explicitly authorized.
- Do not commit or push unless explicitly requested.
- Keep changes focused and reviewable.

## Completion Report

At the end of a task, report:

- Files changed.
- What was changed and why.
- Commands actually executed.
- Test/lint/typecheck results.
- Remaining risks or unverified assumptions.
