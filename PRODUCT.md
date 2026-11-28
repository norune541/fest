# Product

<!-- impeccable:product-schema 1 -->

## Platform

Web application, built as a Bun monorepo with a React frontend and NestJS API.

## Users

People who want help understanding school and general learning topics. The current concept and copy are learner-facing; age range, buyer, and launch audience have not been validated.

## Product purpose

fest is an AI-supported learning environment designed to help a learner understand a topic through clear explanations, familiar analogies, guiding questions, and independent practice. The product should support the learner's reasoning rather than simply provide completed answers.

## Positioning

An approachable study companion that helps turn a learner's question into understanding and a next step for practice.

## Intended learning loop

1. The learner asks about a point of confusion.
2. The assistant explains the idea in context and asks a useful follow-up question.
3. The learner tries a problem or practice step independently.

## Current implementation

- The public landing page presents this learning approach and an interactive-looking, static sample across biology, mathematics, and English. It is a demonstration, not a connected tutoring session.
- Login and signup screens are implemented and call the API. Auth supports registration, login, JWT-protected current-user lookup, and user persistence.
- The backend has a database-backed health endpoint and an optional Claude client/message adapter. There is currently no learning chat endpoint, lesson/session persistence, or practice workflow connected to the frontend.
- Stack: Bun workspaces; NestJS 12, Prisma 7 and PostgreSQL; React 19, Vite 8, React Router 7, Tailwind CSS 4; shared Zod schemas and generated OpenAPI types.

## Product constraints

- Keep user-facing behavior consistent with the learning purpose above. Do not revert to describing fest as a generic boilerplate or present planned/demonstration behavior as a working capability.
- Preserve the current learning-centered message: explain, invite the learner to think, and offer a chance to practice.
- Keep account/security and operational foundations reliable while building product capabilities in feature slices.
- No verified customer research, testimonials, or product-specific visual assets are currently documented. Treat audience and outcome claims as hypotheses until supported by evidence.

## Brand commitments

- Use the name fest consistently.
- Use clear, encouraging language that respects the learner's agency and avoids promising guaranteed learning outcomes.

## Evidence and open questions

- Current evidence is the repository implementation and product copy; no customer claims, interviews, or validated metrics are recorded here.
- Audience, supported subjects/levels, learning outcomes, assistant behavior, and evaluation measures remain to be validated.
