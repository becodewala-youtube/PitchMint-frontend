# PitchMint Frontend Architecture Overview

## Philosophy: Feature-First Architecture

PitchMint uses a **Feature-First Architecture** designed for maintainability, high cohesion, and loose coupling.

```
src/
├── app/          # Core application shell, Redux store, providers, and routing
├── config/       # Environment and application constants
├── features/     # Business capabilities grouped by domain
├── shared/       # Reusable UI primitives, layout wrappers, utilities, and hooks
├── styles/       # Global CSS and Tailwind stylesheets
├── assets/       # Static media, icons, and fonts
└── main.tsx      # React DOM root mounting and Sentry initialization
```

### Layer Responsibilities

1. **`app/`**:
   - `App.tsx`: Top-level application shell.
   - `providers/`: Context and store providers (`StoreProvider`).
   - `router/`: React Router tree, route constants, and authorization guards (`AppRouter`, `ProtectedRoute`, `PublicRoute`, `PremiumRoute`).
   - `store/`: Root Redux store configuration.

2. **`features/<feature>/`**:
   - Each feature encapsulates its own domain:
     - `pages/`: Page-level route views.
     - `components/`: Domain-specific components (e.g., modals, skeletons, widgets).
     - `hooks/`: Feature-specific logic.
     - `store/`: Feature Redux Toolkit slices.
     - `types/`: Feature data models and contracts.
     - `__tests__/`: Feature unit and integration test suites.

3. **`shared/`**:
   - `components/ui/`: Base visual primitives (`BackButton`, `NumberTicker`, `PageBackground`, `ShimmerButton`, `ShinyButton`).
   - `components/layout/`: Global layout components (`Navbar`, `Footer`, `PageLayout`, `PageLoader`, `AuthLayout`).
   - `components/feedback/`: Shared feedback elements (`DeleteConfirmationModal`).
   - `hooks/`: Shared React hooks (`useAppDispatch`, etc.).
   - `lib/`: Third-party wrapper instances (e.g., `api.ts` Axios instance).
   - `utils/`: Universal helper functions (e.g., `pdfExport.ts`, `error.util.ts`).
   - `types/`: Global type declarations.
