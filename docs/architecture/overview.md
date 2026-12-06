# PitchMint Frontend Architecture Overview

## Philosophy: Feature-First Architecture

PitchMint uses a **Feature-First Architecture** designed for high cohesion, loose coupling, and acyclic dependencies.

```text
src/
├── app/          # Core application bootstrap, Redux store, providers, and router/guards
├── config/       # Environment constants (`API_URL`, `APP_CONFIG`)
├── features/     # Domain modules grouped by capability
├── shared/       # Cross-feature UI primitives, layouts, Axios client, hooks, utils, ambient types
├── styles/       # Global CSS and Tailwind layers
└── assets/       # Static media and icons
```

### Layer Responsibilities

1. **Initialization & Shell (`src/main.tsx` & `src/app/`)**:
   - `main.tsx`: Configures `@sentry/react` (tagging `originalException.requestId` in `beforeSend`) and renders `<StrictMode><StoreProvider><BrowserRouter><Sentry.ErrorBoundary><App /></Sentry.ErrorBoundary></BrowserRouter></StoreProvider></StrictMode>`.
   - `App.tsx`: Applies dark mode (`document.documentElement.classList.add('dark')`), updates `Sentry.setUser`, dispatches `loadUser()` on initial mount when `token` is present without `user`, and wraps `AppRouter` in `PageLayout`.
   - `providers/StoreProvider.tsx`: Supplies Redux `store`.
   - `store/index.ts`: Registers `auth`, `idea`, `history`, and `credits` reducers and connects `onUnauthorized(() => store.dispatch({ type: 'auth/logout' }))` to prevent circular imports with `api.ts`.
   - `router/routes.config.ts` & `router/AppRouter.tsx`: Lazy-loads route pages and enforces three guards:
     - `ProtectedRoute`: Allows render when `auth.token` exists, shows `PageLoader` while `auth.loading` without token, else redirects to `/signin`.
     - `PublicRoute`: Redirects `auth.isAuthenticated` users to `/dashboard`.
     - `PremiumRoute`: Wraps `/investors` and `/investor-matching`; renders an inline upgrade prompt + `UpgradeModal` unless `user.isPremium` is true.

2. **Feature Modules (`src/features/<feature>/`)**:
   Current domains: `auth`, `canvas`, `competitors`, `credits`, `dashboard`, `ideas`, `investors`, `landing`, `legal`, `market-research`, `pitch-deck`, `pitch-simulator`.
   - `pages/`: Route-level views
   - `components/`: Feature-scoped UI and loading skeletons
   - `hooks/`: Feature hooks (e.g., `useRazorpay.ts` in `credits`)
   - `store/`: Redux Toolkit slices (`authSlice`, `ideaSlice`, `historySlice`, `creditsSlice`)
   - `utils/`: Feature helpers (e.g., `dashboardMetrics.ts` computing `getIdeaScores`, `getIdeaDeliverables`, `computePortfolioStats`)
   - `__tests__/`: Co-located unit tests

   **Dashboard Command Center (`src/features/dashboard/`)**:
   `Dashboard.tsx` composes `DashboardKpiRow`, `PortfolioIntelligence`, `ValidationPipeline`, `IdeaInspectorDrawer`, `CommandPaletteModal` (`Cmd/Ctrl+K`), `ActivityAndToolsRow`, and `DashboardIcons`. Deliverable completion checks (`getIdeaDeliverables`) inspect actual text/array contents rather than truthy empty Mongoose subdocuments.

3. **Shared Layer (`src/shared/`)**:
   - `lib/api.ts`: Single Axios instance attaching `Bearer <token>` from `localStorage`, generating `X-Request-ID` (`crypto.randomUUID()`), capturing `x-request-id` from responses/errors, and firing `onUnauthorized` on HTTP `401`.
   - `components/ui/`: `ShimmerButton`, `ShinyButton`, `NumberTicker`, `BackButton`, `PageBackground`.
   - `components/layout/`: `Navbar`, `Footer`, `PageLayout`, `PageLoader`.
   - `components/feedback/`: `DeleteConfirmationModal`.
   - `utils/`: `pdfExport.ts`, `error.util.ts` (exposes global `getErrorMessage` helper declared in `shared/types/global.d.ts`).

## Related Documentation
- Cross-repository API contract & discrepancies: [docs/api/integration.md](../api/integration.md)
- Testing & E2E gating: [docs/testing/strategy.md](../testing/strategy.md)
- Knowledge graph navigation: Query `graphify-out/graph.json` (`python -m graphify query`) to trace feature-to-shared dependencies before modifying code.
