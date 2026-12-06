# Frontend-to-Backend API Integration Contract

This document maps actual HTTP/WebSocket calls in `PitchMint-frontend` (`src/shared/lib/api.ts`, `src/features/**`) against authoritative registered routes in `PitchMint-Backend` (`src/app/app.ts`, `src/app/routes.ts`, `src/modules/**/*.routes.ts`, and `PitchMint-Backend/docs/api/openapi.yaml`).

---

## Transport & Shared Client Mechanics

- **Client**: `api` in `src/shared/lib/api.ts` (Axios instance with `baseURL: API_URL` from `src/config/constants.ts`, normalized via `normalizeApiBaseUrl()` so trailing slashes and trailing `/api` are stripped and `/api/...` paths produce a single `/api` segment).
- **Headers**:
  - `Authorization: Bearer <token>` injected from `localStorage.getItem('token')`.
  - `X-Request-ID` set via `crypto.randomUUID()` when absent; backend `requestIdMiddleware` validates (`^[A-Za-z0-9._:-]{1,128}$`) or replaces it and echoes `x-request-id`.
- **401 Handling**: Response interceptor removes `token` from `localStorage` and invokes `onUnauthorized()` (dispatches `{ type: 'auth/logout' }` in `src/app/store/index.ts`), except for `POST /api/auth/signin` `401` responses with `emailNotVerified: true` (for unverified email routing) and `PUT /api/auth/user` `401` responses with `message === 'Incorrect current password'` (where the session JWT remains valid; revoked/invalid token `401`s continue clearing auth).
- **Validation Error Normalization**: `getErrorMessage()` in `src/shared/utils/error.util.ts` extracts and deduplicates `express-validator` `response.data.errors[]` messages (`string`, `.msg`, or `.message`) ahead of `response.data.message`, `response.data.error`, and fallback strings.

---

## Verified Contract Discrepancies & Gaps (Phase 1 Updated Status)

### 1. API Base URL Double `/api` Prefix Risk — **Resolved in Phase 1 (`REM-001`)**
- **Frontend Evidence**: `src/config/constants.ts` now defines `normalizeApiBaseUrl(rawUrl?: string)` (defaulting to `'http://localhost:5000'`, stripping trailing slashes and trailing `/api`), so both origin-only and `/api`-suffixed `VITE_API_URL` values produce a single `/api/...` URL when paired with feature request paths (verified with Axios `getUri()` unit tests in `src/shared/lib/__tests__/unit/api.test.ts`). Note: `.env.example` retains `VITE_API_URL=http://localhost:5000/api` unchanged; runtime normalization handles it cleanly.
- **Backend Evidence**: `PitchMint-Backend/src/app/routes.ts:L17-L27` mounts module routers under `/api/*`.
- **Status**: **Resolved** in `PitchMint-frontend` (`REM-001`).

### 2. Missing Backend `POST /api/history` Route
- **Frontend Evidence**: `src/features/dashboard/store/historySlice.ts:L115-L140` defines `addHistoryEntry` calling `api.post('/api/history', historyData)`. A repo-wide search shows `addHistoryEntry` is only imported/invoked in `historySlice.test.ts`, not dispatched by any UI component.
- **Backend Evidence**: `PitchMint-Backend/src/modules/dashboard/dashboard.routes.ts:L7` registers only `router.get('/', protect, getActivityHistory)`. Activity logging is server-driven via `logActivity()`.
- **Expected vs Actual**: Thunk expects a `POST /api/history` endpoint returning the created `HistoryItem` and optional `userCredits`; backend rejects `POST /api/history` with `404`.
- **Classification**: **Obsolete / Unused client thunk** (confirmed route mismatch, not triggered by current UI).
- **Potential Impact**: Low runtime impact today since UI components do not dispatch `addHistoryEntry`; latent bug if future UI dispatches it.
- **Priority**: **Low** (cleanup/deprecation).

### 3. Missing Backend `GET /api/payment/verify/:sessionId` Route
- **Frontend Evidence**: `src/app/router/AppRouter.tsx:L89` exposes `/payment-success` -> `src/features/credits/pages/PaymentSuccess.tsx:L28`, which reads query param `session_id` and calls `api.get('/api/payment/verify/${sessionId}')`, expecting `response.data.type === 'credit_purchase'`.
- **Backend Evidence**: `PitchMint-Backend/src/modules/payments/payment.routes.ts:L12-L18` registers only `POST /create-checkout-session`, `POST /verify-premium`, `POST /simulate-premium-success` (dev/test), and `POST /webhook`. Active Razorpay checkout (`useRazorpay.ts`) verifies inline via `POST /api/credits/verify-payment` or `POST /api/payment/verify-premium`.
- **Expected vs Actual**: Visiting `/payment-success?session_id=...` issues `GET /api/payment/verify/:sessionId`, returning `404` and redirecting to `/dashboard`.
- **Classification**: **Obsolete** legacy Stripe-era redirect page (confirmed route mismatch).
- **Potential Impact**: Low while inline Razorpay modal callbacks handle all active checkouts; broken if a user navigates directly to `/payment-success`.
- **Priority**: **Low**.

### 4. Competitor Regeneration Flag Mismatch (`forceRefresh` vs `regenerate`) — **Resolved in Phase 1 (`REM-004`)**
- **Frontend Evidence**: `src/features/competitors/pages/IdeaCompetitors.tsx` now sends `{ regenerate: forceRefresh }` to `POST /api/competitors/analyze/${id}`, synchronizes numeric `response.data.userCredits`, and handles HTTP `402` via `<InsufficientCreditsModal />` (`REM-004`, `REM-011`, `REM-012`).
- **Backend Evidence**: `PitchMint-Backend/src/modules/competitors/competitor.controller.ts:L13, L27` reads `const { regenerate } = req.body;` and returns `{ competitorAnalysis }` (cached) or `{ competitorAnalysis, userCredits }` (regenerated/new).
- **Status**: **Resolved** in `PitchMint-frontend` (`REM-004`).

### 5. Profile Password Update Missing `currentPassword` — **Resolved in Phase 2 (`REM-005`)**
- **Frontend Evidence**:
  - `src/features/dashboard/pages/Profile.tsx` Security tab now renders Current Password, New Password, and Confirm New Password inputs, separates `handleProfileUpdate` (`{ name }`) from `handlePasswordUpdate` (`{ currentPassword, password }`, never sending `confirmPassword`), validates complexity via `validatePasswordChange()` in `src/shared/utils/password.util.ts` matching backend `validateUpdateProfile`, clears password fields on success, and dispatches `logout(notice)` + redirects to `/signin` (where `Signin.tsx` displays the re-authentication notice via `location.state` / `auth.notice`).
  - `src/shared/lib/api.ts` preserves the user session when `PUT /api/auth/user` returns `401` with `'Incorrect current password'`.
- **Backend Evidence**: `PitchMint-Backend/src/modules/auth/auth.controller.ts:L410-L422` enforces `currentPassword`, verifies `user.matchPassword(currentPassword)`, hashes via Mongoose `pre('save')`, and increments `tokenVersion`.
- **Remaining Edge Note**: `POST /api/auth/google` and `POST /api/auth/signin` currently omit `authProvider` in their JSON `user` payload until `GET /api/auth/user` runs, and `PUT /api/auth/user` silently ignores `req.body.password` when `user.authProvider !== 'local'`.
- **Status**: **Resolved** in `PitchMint-frontend` (`REM-005`).

### 6. Collaborative Pitch Deck WebSocket Without Backend Server
- **Frontend Evidence**: `src/features/pitch-deck/pages/CollaborativePitchDeck.tsx:L99` connects to `new WebSocket('ws://localhost:5000/collaborate/${id}')` (hardcoded host, unauthenticated) and sends `slide_update` / `comment_add` frames.
- **Backend Evidence**: `PitchMint-Backend/src/server.ts` and `package.json` run an HTTP Express server only; no `ws` or `socket.io` server or `/collaborate/:id` upgrade handler exists. HTTP collaborative endpoints (`PUT /api/pitchdeck/collaborative/:id/slide`, `POST/DELETE .../comment`) persist state in MongoDB.
- **Expected vs Actual**: REST saves/comments persist in MongoDB, while WebSocket connection silently fails to connect (real-time multi-user sync is absent).
- **Classification**: **Confirmed** unimplemented backend capability / hardcoded dev WS URL.
- **Potential Impact**: Live cursor/slide sync between collaborators does not occur; console WS connection error occurs in browsers.
- **Priority**: **Low-Medium** (architectural limitation; REST persistence still functions).

### 7. Saved Ideas Server-Side Pagination, Search & Filtering Unused by Frontend
- **Frontend Evidence**: `src/features/ideas/store/ideaSlice.ts:L134` calls `api.get('/api/idea/saved')` with no query parameters and returns `response.data.ideas || []`, discarding `totalPages`, `currentPage`, and `total`.
- **Backend Evidence**: `PitchMint-Backend/src/modules/ideas/idea.controller.ts:L117-L225` accepts `page`, `limit` (default `10`, max `50`), `search`, `filter` (`all | top | deck | none`), `sortBy`, `sortOrder`, and returns `{ success: true, ideas, totalPages, currentPage, total }`.
- **Expected vs Actual**: Users with more than 10 saved ideas only receive the first page (`limit=10` default) on `SavedIdeas` and `Dashboard` without pagination controls.
- **Classification**: **Confirmed** unconsumed server pagination/filtering (backend feature ahead of frontend).
- **Potential Impact**: Saved ideas beyond the latest 10 are truncated in `SavedIdeas` and `Dashboard` portfolio metrics.
- **Priority**: **Medium-High**.

### 8. Optional `Idempotency-Key` Header Unused by Frontend
- **Frontend Evidence**: No code in `PitchMint-frontend/src/` sends `Idempotency-Key` or `x-idempotency-key`.
- **Backend Evidence**: `PitchMint-Backend/src/shared/middleware/idempotency.middleware.ts:L34-L40` applies durable idempotency across 7 routes (`POST /api/idea/submit`, `POST/PUT /api/pitchdeck/:id`, `POST/PUT /api/canvas/:id`, `POST /api/competitors/analyze{,/:id}`, `POST /api/pitch-simulator/simulate{,/:id}`) when `Idempotency-Key` is provided, and passes through without tracking when absent.
- **Expected vs Actual**: Current requests work normally without duplicate-replay protection on client retries/double-submits.
- **Classification**: **Intentional** backward-compatible server rollout pending client header adoption.
- **Potential Impact**: Network retries or duplicate triggers can execute duplicate AI calls and credit deductions until the frontend attaches deterministic per-attempt `Idempotency-Key` headers.
- **Priority**: **Medium**.

### 9. Authoritative `userCredits` Sync, `402` Modal Handling & Legacy Sub-Types — **Partially Resolved in Phase 1 (`REM-009A`, `REM-011`, `REM-012`)**
- **Resolved (`REM-009A`, `REM-011`)**:
  - `src/features/ideas/store/ideaSlice.ts` (`generatePitchDeck`, `generateCanvas`) no longer decrements `credits - 1` locally; both thunks check `typeof response.data?.userCredits === 'number'` and dispatch `updateUserCredits(response.data.userCredits)`.
  - Feature pages (`CompetitorAnalysis.tsx`, `IdeaCompetitors.tsx`, `IdeaPitchSimulator.tsx`, `PitchSimulator.tsx`, `MarketResearch.tsx`, `InvestorMatchmaking.tsx`) now guard on `typeof response.data?.userCredits === 'number'` and dispatch `updateUserCredits(response.data.userCredits)`.
- **Resolved (`REM-012`)**:
  - `IdeaCompetitors.tsx` and `IdeaPitchSimulator.tsx` now catch HTTP `402` responses and open `<InsufficientCreditsModal />` without setting duplicate page-level error alerts.
- **Correction on `UpgradeModal`**:
  - `src/features/credits/components/UpgradeModal.tsx:L135` already gates its Demo Upgrade button behind `{import.meta.env.DEV && (...)}`; an earlier doc note claiming the `DEV` guard was missing was inaccurate.
- **Remaining Open (`REM-009C`, Legacy Type Drift)**:
  - `src/features/dashboard/store/historySlice.ts:L60-L66` still declares legacy `MarketResearchData` (`trends: { name, impact, description }`, `demographics`) differing from backend `generateMarketResearch` and `MarketResearch.tsx:L26-L72` (`trends: { keyword, interest, growth }`, `personas`, `competitorActivity`).

### 10. Unverified Email `401` Routing & Validation Error Formatting — **Resolved in Phase 1 (`REM-010`, `REM-013`)**
- **`REM-010`**: `authSlice.ts` (`SigninRejectPayload`), `Signin.tsx`, and a narrowly scoped exception in `src/shared/lib/api.ts` (for `POST /api/auth/signin` `401` with `emailNotVerified: true`) route unverified users to `/verify-email?email=...` without clearing pre-existing tokens or losing structured rejection metadata.
- **`REM-013`**: `src/shared/utils/error.util.ts` (`extractValidationMessages` + `getErrorMessage`) formats `express-validator` `{ errors: [...] }` arrays into human-readable messages instead of `[object Object]`.

---

## Confirmed Endpoint Matches (25 Frontend-Consumed Endpoints)

| Domain | Method & Path | Frontend Call Site | Backend Handler | Auth / Credits |
| :--- | :--- | :--- | :--- | :--- |
| Auth | `POST /api/auth/register` | `authSlice.ts:L39` | `auth.controller.ts:registerUser` | Public (`validateUserRegistration`) |
| Auth | `POST /api/auth/verify-email` | `authSlice.ts:L75` | `auth.controller.ts:verifyEmail` | Public (`strictAuthLimiter`) |
| Auth | `POST /api/auth/resend-verification` | `EmailVerification.tsx:L52` | `auth.controller.ts:resendVerification` | Public (`strictAuthLimiter`) |
| Auth | `POST /api/auth/signin` | `authSlice.ts:L55` | `auth.controller.ts:loginUser` | Public |
| Auth | `POST /api/auth/google` | `GoogleSignIn.tsx:L19` | `auth.controller.ts:googleAuth` | Public (`{ credential }`) |
| Auth | `POST /api/auth/forgot-password` | `ForgotPassword.tsx:L21` | `auth.controller.ts:forgotPassword` | Public (`strictAuthLimiter`) |
| Auth | `POST /api/auth/reset-password` | `ResetPassword.tsx:L41` | `auth.controller.ts:resetPassword` | Public (`strictAuthLimiter`, `validatePasswordReset`) |
| Auth | `GET /api/auth/user` | `authSlice.ts:L100` | `auth.controller.ts:getUserProfile` | `protect` |
| Auth | `PUT /api/auth/user` | `Profile.tsx:L119` | `auth.controller.ts:updateUserProfile` | `protect` (name/email match; password affected by Finding #5) |
| Auth | `POST /api/auth/upload-avatar` | `Profile.tsx:L163` | `auth.controller.ts:uploadProfilePicture` | `protect` (`avatar` multipart) |
| Ideas | `POST /api/idea/submit` | `ideaSlice.ts:L92` | `idea.controller.ts:submitStartupIdea` | `protect`, `1` credit |
| Ideas | `GET /api/idea/saved` | `ideaSlice.ts:L134` | `idea.controller.ts:getSavedIdeas` | `protect` (see Finding #7) |
| Ideas | `GET /api/idea/:id` | `ideaSlice.ts:L121`, `CollaborativePitchDeck.tsx:L60` | `idea.controller.ts:getIdeaById` | `protect`, owner |
| Ideas | `DELETE /api/idea/:id` | `ideaSlice.ts:L147` | `idea.controller.ts:deleteIdea` | `protect`, owner |
| PitchDeck | `POST /api/pitchdeck/:id` | `ideaSlice.ts:L160` | `pitch-deck.controller.ts:generatePitchDeckForIdea` | `protect`, `pitchDeckLimiter`, `1` credit |
| PitchDeck | `POST /api/pitchdeck/talking-points/:id` | `CollaborativePitchDeck.tsx:L193` | `pitch-deck.controller.ts:generateTalkingPointsForSlide` | `protect`, owner |
| PitchDeck | `PUT /api/pitchdeck/collaborative/:id/slide` | `CollaborativePitchDeck.tsx:L136` | `pitch-deck.controller.ts:updateSlideContent` | `protect`, owner |
| PitchDeck | `POST /api/pitchdeck/collaborative/:id/comment` | `CollaborativePitchDeck.tsx:L167` | `pitch-deck.controller.ts:addComment` | `protect`, owner |
| PitchDeck | `DELETE /api/pitchdeck/collaborative/:id/comment/:commentId` | `CollaborativePitchDeck.tsx:L260` | `pitch-deck.controller.ts:deleteComment` | `protect`, owner |
| PitchDeck | `POST /api/pitchdeck/voice-feedback/:id` | `CollaborativePitchDeck.tsx:L228` | `pitch-deck.controller.ts:processVoiceFeedback` | `protect` (`audio` multipart; mock response) |
| Canvas | `POST /api/canvas/:id` | `ideaSlice.ts:L190` | `canvas.controller.ts:generateCanvasForIdea` | `protect`, `canvasLimiter`, `1` credit |
| Competitors | `POST /api/competitors/analyze` | `CompetitorAnalysis.tsx:L50` | `competitor.controller.ts:analyzeCompetitorsRandom` | `protect`, `1` credit |
| Competitors | `POST /api/competitors/analyze/:id` | `IdeaCompetitors.tsx:L74` | `competitor.controller.ts:analyzeCompetitors` | `protect`, `1` credit (see Finding #4) |
| PitchSim | `POST /api/pitch-simulator/simulate/:id` | `IdeaPitchSimulator.tsx:L104` | `pitch-simulator.controller.ts:simulatePitch` | `protect`, `1` credit (`?regenerate=true`) |
| PitchSim | `POST /api/pitch-simulator/evaluate/:id` | `IdeaPitchSimulator.tsx:L145` | `pitch-simulator.controller.ts:evaluateAnswer` | `protect`, `0` credits |
| PitchSim | `POST /api/pitch-simulator/simulate` | `PitchSimulator.tsx:L52` | `pitch-simulator.controller.ts:simulatePitchRandom` | `protect`, `1` credit |
| PitchSim | `POST /api/pitch-simulator/evaluate` | `PitchSimulator.tsx:L86` | `pitch-simulator.controller.ts:evaluateAnswerRandom` | `protect`, `0` credits |
| Investors | `GET /api/investors` | `InvestorContacts.tsx:L53` | `investor.controller.ts:getInvestors` | `protect`, `premium` |
| Investors | `POST /api/investors/match` | `InvestorMatchmaking.tsx:L105` | `investor.controller.ts:matchInvestors` | `protect`, `premium`, `2` credits |
| MarketRes | `POST /api/market-research/analyze` | `MarketResearch.tsx:L110` | `market-research.controller.ts:analyzeMarket` | `protect`, `2` credits |
| Credits | `GET /api/credits/plans` | `creditsSlice.ts:L28` | `credit.controller.ts:getCreditPlans` | `protect` |
| Credits | `GET /api/credits/history` | `Profile.tsx:L81` | `credit.controller.ts:getCreditHistory` | `protect` |
| Credits | `GET /api/credits/balance` | `creditsSlice.ts:L41`, `Profile.tsx:L90` | `credit.controller.ts:getCreditBalance` | `protect` |
| Credits | `POST /api/credits/create-checkout-session` | `creditsSlice.ts:L56`, `Credits.tsx:L47` | `credit.controller.ts:purchaseCredits` | `protect` |
| Credits | `POST /api/credits/verify-payment` | `creditsSlice.ts:L91`, `Credits.tsx:L48` | `credit.controller.ts:verifyPayment` | `protect` |
| Credits | `POST /api/credits/simulate-payment-success` | `creditsSlice.ts:L110` | `credit.controller.ts:simulatePaymentSuccess` | `protect` (dev/test only) |
| Payments | `POST /api/payment/create-checkout-session` | `UpgradeModal.tsx:L18` | `payment.controller.ts:upgradeUserToPremium` | `protect` |
| Payments | `POST /api/payment/verify-premium` | `UpgradeModal.tsx:L19` | `payment.controller.ts:verifyPremiumPayment` | `protect` |
| Payments | `POST /api/payment/simulate-premium-success` | `UpgradeModal.tsx:L39` | `payment.controller.ts:simulatePremiumUpgrade` | `protect` (dev/test only) |
| History | `GET /api/history` | `historySlice.ts:L106` | `dashboard.controller.ts:getActivityHistory` | `protect` |

*(Note: 40 total distinct call paths map across 25 route-group patterns when counting `PUT /api/auth/user` and `/api/competitors/analyze/:id` including their partial-mismatch caveats above.)*

---

## Backend-Only / Unconsumed Endpoints (7 Endpoints)

These backend routes are valid server endpoints intentionally not called directly by the React client (or superseded by `POST` equivalents):
1. `GET /` — Root service health welcome (`src/app/app.ts`).
2. `GET /api/health` — Development environment diagnostics (`src/app/app.ts`, `NODE_ENV=development` only).
3. `PUT /api/pitchdeck/:id` — Explicit regeneration route (`pitch-deck.routes.ts`; frontend `PitchDeck.tsx` dispatches `POST /api/pitchdeck/:id` instead).
4. `PUT /api/canvas/:id` — Explicit regeneration route (`canvas.routes.ts`; frontend `Canvas.tsx` dispatches `POST /api/canvas/:id` instead).
5. `GET /api/investors/:id` — Single investor lookup (`investor.routes.ts`; directory view renders from `GET /api/investors` list).
6. `POST /api/credits/purchase` — Canonical credit-order endpoint (`credit.routes.ts`; frontend uses `/api/credits/create-checkout-session` alias).
7. `POST /api/payment/webhook` — Server-to-server Razorpay webhook (`payment.routes.ts`).
