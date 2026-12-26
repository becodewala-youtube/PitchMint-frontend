# PitchMint Frontend

**Validate, Visualize, Venture.**

PitchMint is an AI-powered SaaS platform that empowers founders to validate startup ideas, generate investor-ready 10-slide pitch decks, build Lean Canvases, analyze competitor SWOTs, rehearse VC Q&A in Pitch Arena, and match with curated investors.

---

## Tech Stack

| Area | Tool | Version |
| :--- | :--- | :--- |
| Framework | React | 18.x |
| Language | TypeScript | 5.x |
| Build Tool | Vite | 6.x |
| Styling | Tailwind CSS + Framer Motion | 3.x / 11.x |
| State Management | Redux Toolkit + React Redux | 2.x / 9.x |
| Routing | React Router DOM | 7.x |
| API Client | Axios | 1.x |
| Unit & Integration Testing | Vitest + Testing Library + MSW | 4.x / 16.x / 2.x |
| End-to-End Testing | Playwright | 1.x |
| Linting & Quality | ESLint 9, TypeScript-ESLint, Madge, Knip, Commitlint | — |

---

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

Create `.env` from `.env.example`:

| Variable | Description | Example |
| :--- | :--- | :--- |
| `VITE_API_URL` | Base URL for `PitchMint-Backend` | `http://localhost:5000` |
| `VITE_SENTRY_DSN` | Sentry DSN for error monitoring (optional) | `https://example@sentry.io/123` |
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth Client ID | `YOUR_CLIENT_ID.apps.googleusercontent.com` |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service ID (contact form) | `service_xxx` |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID (contact form) | `template_xxx` |
| `VITE_EMAIL_PUBLIC_KEY` | EmailJS public key (contact form) | `public_xxx` |
| `VITE_EMAILJS_EMAILID` | Destination receiver email for EmailJS contact form | `contact@example.com` |

### Development

```bash
npm run dev
```

App runs locally at `http://localhost:5173`.

---

## Project Structure

```text
PitchMint-frontend/
├── .agents/                # Architecture, coding, PR, workflow, and design rules/skills
├── docs/                   # Architecture overview, ADRs, testing strategy, archive
├── e2e/                    # Playwright end-to-end tests
├── public/                 # Static assets
├── tests/                  # Integration setup & MSW mock handlers
├── src/
│   ├── app/                # App shell, store, providers, and router config/guards
│   ├── assets/             # Static icons, images, and demo media
│   ├── config/             # Environment and route constants
│   ├── features/           # Feature-first modules (auth, dashboard, ideas, pitch-deck, canvas, etc.)
│   ├── shared/             # Reusable UI primitives, layouts, API client, hooks, utils
│   ├── styles/             # Global CSS & Tailwind setup
│   └── main.tsx            # React DOM root mounting and Sentry initialization
├── eslint.config.js
├── knip.json
├── package.json
├── playwright.config.ts
├── tailwind.config.js
├── vite.config.ts
└── vitest.config.ts
```

---

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite local development server |
| `npm run build` | Build production bundle |
| `npm run lint` | Run ESLint across the repository |
| `npm run type-check` | Run TypeScript project check (`tsc -b`) |
| `npm run test:unit` | Run Vitest unit & feature suites under `src/` |
| `npm run test:integration` | Run Vitest integration suites under `tests/` |
| `npm run test:coverage` | Run Vitest suite with v8 coverage reporting |
| `npm run test:e2e` | Run Playwright E2E suite (requires `PitchMint-Backend`) |
| `npm run check:circular` | Check for circular dependencies via `madge` |
| `npm run check:unused` | Check for unused files/exports via `knip` |

---

## Testing

```bash
npm run type-check
npm run lint
npm run test:unit
npm run test:integration
```
