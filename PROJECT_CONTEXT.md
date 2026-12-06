# PitchMint Frontend Context

## 1. Project Purpose
React SPA client for the PitchMint AI startup validation and founder workspace platform (`PitchMint-frontend`).

## 2. Technology Stack
React `^18.3.1`, TypeScript `^5.5.3`, Vite `^6.4.3`, Tailwind CSS `^3.4.1`, Framer Motion `^11.0.14`, Redux Toolkit `^2.2.2`, React Router DOM `^7.18.4`, Axios `^1.6.7`, Sentry (`@sentry/react ^11.4.0`), jsPDF `^4.2.1`, React Markdown `^10.1.0`, EmailJS (`@emailjs/browser ^4.4.1`).

## 3. Architecture & Initialization
Feature-based architecture under `src/features/` with app bootstrap in `src/app/` and cross-feature primitives/client in `src/shared/`:
- `src/main.tsx`: Initializes Sentry (`VITE_SENTRY_DSN`, tags `originalException.requestId`) and mounts `StoreProvider` -> `BrowserRouter` -> `Sentry.ErrorBoundary` -> `App`.
- `src/app/App.tsx`: Applies dark mode class, syncs Sentry user context, dispatches `loadUser()` when a `token` exists without loaded `user`, and renders `PageLayout` + `AppRouter`.

## 4. Major Features (`src/features/`)
`auth`, `canvas`, `competitors`, `credits`, `dashboard`, `ideas`, `investors`, `landing`, `legal`, `market-research`, `pitch-deck`, `pitch-simulator`.
- **Dashboard Command Center (`src/features/dashboard/`)**: Redesigned around `Dashboard.tsx`, `DashboardKpiRow`, `PortfolioIntelligence`, `ValidationPipeline`, `IdeaInspectorDrawer`, `CommandPaletteModal` (`Cmd/Ctrl+K`), `ActivityAndToolsRow`, `DashboardIcons`, and `dashboardMetrics.ts` (guards against empty Mongoose default subdocuments via `getIdeaDeliverables()`).

## 5. Application State (`src/app/store/index.ts`)
Redux Toolkit slices registered in `store`: `auth` (`authSlice`), `idea` (`ideaSlice`), `history` (`historySlice`), `credits` (`creditsSlice`). Circular dependency between the store and Axios is avoided via `onUnauthorized()` callback registration.

## 6. Routing & Guards (`src/app/router/`)
Route constants in `routes.config.ts`; router in `AppRouter.tsx` with lazy-loaded pages and three guards: `ProtectedRoute` (requires `token`), `PublicRoute` (redirects authenticated users to `/dashboard`), and `PremiumRoute` (gates `/investors` and `/investor-matching` on `user.isPremium`).

## 7. API Architecture & Cross-Repo Contract
Centralized Axios instance in `src/shared/lib/api.ts` using `API_URL` (`src/config/constants.ts`), Bearer JWT injection, `X-Request-ID` generation/capture, and `401` logout callback. Full cross-repository contract verification and known discrepancies live in [docs/api/integration.md](./docs/api/integration.md).

## 8. Shared UI (`src/shared/`)
Shared layout (`Navbar`, `Footer`, `PageLayout`, `PageLoader`), feedback (`DeleteConfirmationModal`), UI primitives (`ShimmerButton`, `ShinyButton`, `NumberTicker`, `BackButton`, `PageBackground`), hooks (`useAppDispatch`, `useAppSelector`), and PDF export (`pdfExport.ts`).

## 9. Testing, Quality & Deployment
- Unit & integration: Vitest + React Testing Library + MSW (`src/features/**/__tests__/`, `tests/setup/msw/handlers.ts`).
- E2E: Playwright (`e2e/`) owned by `PitchMint-frontend` (gating CD in both repos; see [docs/decisions/0002-e2e-architecture-and-gating.md](./docs/decisions/0002-e2e-architecture-and-gating.md)).
- Static checks: ESLint, TypeScript (`tsc -b`), Madge (`check:circular`), Knip (`check:unused`).
- Deployment: Vercel (`vercel.json`), Docker (`Dockerfile`).

## 10. Knowledge Graph Navigation
A Graphify graph exists in `graphify-out/`. Query `graphify-out/graph.json` with `python -m graphify query "<question>"` (or `path` / `explain`) before broad file exploration, verify findings against source code, and run `python -m graphify update .` after code changes.
