# Frontend Project Rules

## Purpose

PitchMint frontend is a React SPA for startup idea validation. Provides: founder command-center dashboard, idea submission, AI-generated pitch decks, business canvas, competitor analysis, pitch simulation, market research, investor matching, and credit-based billing with Razorpay checkout.

## Onboarding & Context Sequence

1. Read `PROJECT_CONTEXT.md` to orient on initialization, routing, store, and feature layout.
2. Consult the Graphify knowledge graph (`graphify query` / `path` / `explain`) before broad codebase exploration (see `graphify.md`).
3. Read task-relevant documentation (`docs/architecture/overview.md`, `docs/api/integration.md`, `docs/testing/strategy.md`, `docs/known-issues.md`).
4. Verify all assumptions and Graphify relationships directly against actual source code before editing.

## General Rules

- **Understand before modifying**: Inspect relevant code in `src/features/*` and `src/shared/*` first.
- **Preserve existing architecture**: Feature-based structure (`src/features/*`). Don't flatten or restructure.
- **Reuse existing components**: Use `src/shared/*` UI components, hooks, and utilities.
- **Avoid unnecessary refactoring**: Keep changes scoped to the feature being modified. Don't rewrite working code.
- **Check dependencies**: Check `package.json` before installing new packages.
- **Protect secrets**: Never commit `.env` or hardcode API keys.
- **New env vars**: Must use `VITE_` prefix and be added to `.env.example` and `README.md`.
- **Documentation maintenance**: Update `docs/` when implementation changes affect architecture, routing, state, or testing; update `docs/api/integration.md` when API client calls or backend contract usage change. Never document planned features as implemented.

## Commands

| Task | Command |
|------|---------|
| Dev server | `npm run dev` |
| Build | `npm run build` |
| Lint | `npm run lint` |
| Type-check | `npx tsc -b` |
| Tests | `npm test -- --run` |
| Watch tests | `npm run test:watch` |

## Verification Before Done

1. `npx tsc -b` passes with no type errors
2. `npm run build` produces clean output
3. `npm run lint` has no new errors
4. `npm test -- --run` passes; new behavior has tests
5. Dark mode renders correctly; design system is followed
6. Relevant `docs/` (`overview.md`, `integration.md`) and `graphify-out/` are synchronized
7. No changes to files outside the task scope
