# PitchMint Testing Strategy

## Test Levels

### 1. Feature & Shared Unit Tests (`src/**/__tests__/`)
- Co-located under feature modules (`src/features/<feature>/__tests__/unit/`) and shared/app layers (`src/shared/**/__tests__/`, `src/app/**/__tests__/`).
- Executed with Vitest (`jsdom`), React Testing Library, and `tests/setup/test-utils.tsx` (`renderWithProviders`).
- Commands: `npm run test:unit` (`vitest run src/`), `npm run test:coverage`.

### 2. Integration Tests (`tests/`)
- Uses Vitest + MSW (`tests/setup/msw/handlers.ts`) to exercise Redux store and multi-component flows against intercepted HTTP contracts without a live backend.
- Command: `npm run test:integration` (`vitest run tests/`).

### 3. End-to-End (E2E) Tests (`e2e/`)
- High-level Playwright browser journeys (`e2e/tests/`) executed via `npm run test:e2e`.
- Runs against a live `PitchMint-Backend` instance (`playwright.config.ts` sets `VITE_API_URL=http://127.0.0.1:5001`) backed by an isolated E2E MongoDB database.
- **Backend E2E Mode Note**: In `PitchMint-Backend`, deterministic `validateIdea()` mocks (`gemini.client.ts`) and automatic `isEmailVerified = true` on registration (`auth.controller.ts`) are gated on `process.env.E2E_TEST === 'true'` (not `NODE_ENV === 'test'`, correcting the note in `E2E_ENGINEERING_REPORT.md`).
- CI/CD gating details: [docs/decisions/0002-e2e-architecture-and-gating.md](../decisions/0002-e2e-architecture-and-gating.md).
