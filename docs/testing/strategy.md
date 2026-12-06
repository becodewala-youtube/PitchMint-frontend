# PitchMint Testing Strategy

## Test Levels

### 1. Feature Unit & Integration Tests (`src/features/<feature>/__tests__/`)
- Co-located with the feature code.
- Test isolated feature components, custom hooks, and Redux slice reducers.
- Executed via `npm test` using Vitest + React Testing Library.

### 2. Shared Component Tests (`src/shared/components/**/__tests__/`)
- Tests for reusable layout, navigation, and UI primitives.
- Ensures core shared infrastructure remains stable.

### 3. End-to-End (E2E) Tests (`e2e/`)
- High-level Playwright browser and workflow scenarios executed via `npm run test:e2e`.
- Organized under `e2e/tests/`:
  - Authentication & onboarding flows
  - Idea submission & validation flows
  - Razorpay credit checkout and verification
  - Critical startup workspace journeys
