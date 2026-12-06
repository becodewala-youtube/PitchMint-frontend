# PitchMint Frontend

**Validate, Visualize, Venture.**

PitchMint is an AI-powered SaaS client built with React, TypeScript, Vite, Redux Toolkit, and Tailwind CSS for startup idea validation, 10-slide pitch decks, Lean Canvases, competitor SWOT analysis, VC Q&A simulation, market research, and investor matchmaking.

## Documentation Map

- **Context**: [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md)
- **Architecture Overview**: [docs/architecture/overview.md](./docs/architecture/overview.md)
- **Backend Integration & Contract Audit**: [docs/api/integration.md](./docs/api/integration.md)
- **Testing Strategy**: [docs/testing/strategy.md](./docs/testing/strategy.md)
- **Known Issues**: [docs/known-issues.md](./docs/known-issues.md)
- **ADRs**: [001-feature-first-architecture.md](./docs/decisions/001-feature-first-architecture.md) · [0002-e2e-architecture-and-gating.md](./docs/decisions/0002-e2e-architecture-and-gating.md)

## Tech Stack

| Area | Tool | Version (in `package.json`) |
| :--- | :--- | :--- |
| Framework | React / React DOM | `^18.3.1` |
| Language | TypeScript | `^5.5.3` |
| Build Tool | Vite | `^6.4.3` |
| Styling & Motion | Tailwind CSS / Framer Motion | `^3.4.1` / `^11.0.14` |
| State Management | Redux Toolkit / React Redux | `^2.2.2` / `^9.1.0` |
| Routing | React Router DOM | `^7.18.4` |
| API Client & Monitoring | Axios / Sentry (`@sentry/react`) | `^1.6.7` / `^11.4.0` |
| Utilities | `jspdf`, `react-markdown`, `lucide-react`, `@emailjs/browser` | `^4.2.1`, `^10.1.0`, `^0.344.0`, `^4.4.1` |
| Unit & Integration Testing | Vitest + Testing Library + MSW | `^4.1.11` / `^16.3.0` / `^2.15.0` |
| End-to-End Testing | Playwright (`@playwright/test`) | `^1.63.0` |
| Linting & Static QA | ESLint 9, TypeScript-ESLint, Madge, Knip, Commitlint | `^9.9.1`, `^8.3.0`, `^8.0.0`, `^6.37.0`, `^21.2.3` |

## Getting Started

### Prerequisites
- **Node.js**: v18.x or higher
- **npm**: v9.x or higher

### Installation
```bash
git clone https://github.com/becodewala-youtube/PitchMint-frontend.git
cd PitchMint-frontend
npm install
```

### Environment Variables (Observed in Source vs `.env.example`)

> **Important**: All frontend API calls pass `/api/...` paths to Axios (`src/shared/lib/api.ts`). Set `VITE_API_URL` to the backend **origin without a trailing `/api`** (for example, `http://localhost:5000`), matching `playwright.config.ts` and `.github/workflows/e2e.yml`. Note that `.env.example` currently sets `VITE_API_URL=http://localhost:5000/api` and retains `VITE_RAZORPAY_KEY_ID=` (unused at runtime; `useRazorpay` reads `keyId` from backend order responses).

| Variable | Where Read in Source | Purpose |
| :--- | :--- | :--- |
| `VITE_API_URL` | `src/config/constants.ts` | Backend base URL (origin without `/api`; fallback is `'http://localhost:5000/api'`) |
| `VITE_GOOGLE_CLIENT_ID` | `src/features/auth/components/GoogleSignIn.tsx` | Google Identity Services client ID |
| `VITE_SENTRY_DSN` | `src/main.tsx` | Sentry client DSN |
| `VITE_EMAILJS_SERVICE_ID` | `src/features/legal/pages/Contact.tsx` | EmailJS service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | `src/features/legal/pages/Contact.tsx` | EmailJS template ID |
| `VITE_EMAIL_PUBLIC_KEY` | `src/features/legal/pages/Contact.tsx` | EmailJS public key |
| `VITE_EMAILJS_EMAILID` | `src/features/legal/pages/Contact.tsx` | Contact form destination email |

### Development
```bash
npm run dev
```
App runs locally at `http://localhost:5173`.

## Project Structure

```text
PitchMint-frontend/
├── .agents/                # Architecture, coding, PR, workflow, graphify, and UI rules/skills
├── docs/                   # Architecture overview, API contract integration, ADRs, testing, known issues
├── e2e/                    # Playwright end-to-end tests
├── graphify-out/           # Graphify knowledge graph & report
├── public/                 # Static assets
├── tests/                  # Integration setup (`test-utils.tsx`) & MSW handlers
├── src/
│   ├── app/                # App shell, Redux store, StoreProvider, AppRouter & guards
│   ├── assets/             # Static icons & images
│   ├── config/             # Environment (`constants.ts`)
│   ├── features/           # Feature-first modules (auth, dashboard, ideas, pitch-deck, canvas, etc.)
│   ├── shared/             # Reusable UI primitives, layouts, Axios `api.ts`, hooks, `pdfExport.ts`
│   └── styles/             # Global CSS & Tailwind setup
├── eslint.config.js
├── knip.json
├── package.json
├── playwright.config.ts
├── tailwind.config.js
├── vite.config.ts
└── vitest.config.ts
```

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite local development server |
| `npm run build` | Build production bundle (`vite build`) |
| `npm run preview` | Preview production bundle locally |
| `npm run lint` | Run ESLint across the repository |
| `npm run type-check` | Run TypeScript project check (`tsc -b`) |
| `npm test -- --run` | Run all Vitest tests once |
| `npm run test:unit` | Run unit tests in `src/` |
| `npm run test:integration` | Run integration tests in `tests/` |
| `npm run test:coverage` | Run Vitest with V8 coverage |
| `npm run test:e2e` | Run Playwright E2E suite |
| `npm run check:circular` | Check circular dependencies via `madge` |
| `npm run check:orphans` | List orphan modules via `madge` |
| `npm run check:unused` | Check unused files/exports/deps via `knip` |
