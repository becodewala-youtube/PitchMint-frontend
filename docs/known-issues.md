# Known Issues & Technical Debt (Frontend)

All items below reflect current source code (`feat/dashboard-redesign`, base commit `dd6a848` + local Phase 1 & Phase 2 remediation edits) and are cross-referenced in [docs/api/integration.md](./api/integration.md).

## 1. Confirmed Defects
*(No remaining Phase 1–2 frontend blocking defects; see `authProvider` edge note under Unverified/Remaining Risks below.)*

## 2. Contract Discrepancies
- **Unconsumed server-side saved ideas search/pagination** *(Phase 2-4 / `REM-007`)*: `src/features/ideas/store/ideaSlice.ts` calls `GET /api/idea/saved` without query parameters, capping retrieval at the backend default `limit=10` and discarding `totalPages`/`total`.
- **Missing `Idempotency-Key` headers** *(Phase 2-4 / `REM-008`)*: Frontend does not generate or send `Idempotency-Key` headers to backend idempotency-protected AI endpoints.
- **`historySlice` `MarketResearchData` type mismatch** *(Phase 2-4 / `REM-009C`)*: `src/features/dashboard/store/historySlice.ts` defines legacy fields (`trends.name`, `demographics`) differing from backend `generateMarketResearch` and `MarketResearch.tsx` (`trends.keyword`, `personas`, `competitorActivity`).

## 3. Architectural Limitations
- **Collaborative WebSocket client without backend server** *(Phase 2-4 / `REM-006`)*: `src/features/pitch-deck/pages/CollaborativePitchDeck.tsx` connects to `ws://localhost:5000/collaborate/${id}`, which has no WebSocket server on `PitchMint-Backend` and hardcodes `localhost:5000`.

## 4. Unused or Legacy Code
- **`addHistoryEntry` (`POST /api/history`)** *(Phase 2-4 / `REM-002`)*: Defined in `src/features/dashboard/store/historySlice.ts` and tested in `historySlice.test.ts`, but unused by UI components and absent from backend `dashboard.routes.ts`.
- **`PaymentSuccess` (`GET /api/payment/verify/:sessionId`)** *(Phase 2-4 / `REM-003`)*: Mounted at `/payment-success` (`AppRouter.tsx` -> `PaymentSuccess.tsx`); references a legacy Stripe-style session verification endpoint not present on `PitchMint-Backend`.
- **`VITE_RAZORPAY_KEY_ID` in `.env.example`** *(Phase 2-4 / `REM-014`)*: Retained as blank in `.env.example` even though Razorpay `keyId` is now provided dynamically by backend checkout session endpoints (`useRazorpay.ts`).

## 5. Resolved in Phases 1 & 2 (Uncommitted Local Remediation)
- **`REM-001` — API base URL double `/api` prefix**: Normalized via `normalizeApiBaseUrl()` in `src/config/constants.ts`.
- **`REM-004` — Competitor regeneration payload**: Updated `IdeaCompetitors.tsx` from `{ forceRefresh }` to `{ regenerate }`.
- **`REM-005` — Secure profile password update & post-change logout**: Added `Current Password`, backend-aligned validation (`src/shared/utils/password.util.ts`), separated `handlePasswordUpdate`, scoped `401` `'Incorrect current password'` preservation in `src/shared/lib/api.ts`, and implemented post-change `logout(notice)` + redirect to `/signin` across `Profile.tsx`, `authSlice.ts`, and `Signin.tsx`.
- **`REM-009A` & `REM-011` — Authoritative `userCredits` sync**: Updated `ideaSlice.ts` (`generatePitchDeck`, `generateCanvas`) and AI feature pages (`CompetitorAnalysis`, `IdeaCompetitors`, `IdeaPitchSimulator`, `PitchSimulator`, `MarketResearch`, `InvestorMatchmaking`) to dispatch `updateUserCredits` from numeric `response.data.userCredits` instead of `credits - 1`.
- **`REM-010` — Unverified email `401` routing**: Updated `authSlice.ts`, `Signin.tsx`, and `src/shared/lib/api.ts` to preserve `{ message, emailNotVerified: true, email }` and route to `/verify-email?email=...`.
- **`REM-012` — `402` `<InsufficientCreditsModal />` handling**: Added `402` modal state without duplicate error screens to `IdeaCompetitors.tsx` and `IdeaPitchSimulator.tsx`.
- **`REM-013` — Validation `errors[]` extraction**: Updated `getErrorMessage()` in `src/shared/utils/error.util.ts` to format `express-validator` `errors[]` payloads cleanly.
- **Note on `UpgradeModal`**: `src/features/credits/components/UpgradeModal.tsx:L135` already gates the Demo Upgrade button behind `{import.meta.env.DEV && (...)}`; the earlier note reporting a missing `DEV` guard was inaccurate.

## 6. Unverified Risks & Edge Notes
- **`authProvider` omission on login/OAuth responses**: `POST /api/auth/google` and `POST /api/auth/signin` omit `authProvider` in their response `user` objects until `GET /api/auth/user` refreshes Redux state, and `PUT /api/auth/user` silently skips `req.body.password` when `user.authProvider !== 'local'`.
- **Full Playwright E2E execution against live backend**: Local Vite/Vitest unit & integration suites run with mocks (`MSW`/`vi.mock`), leaving full live-browser + MongoDB E2E pass status on `feat/dashboard-redesign` `UNVERIFIED` without running `npm run test:e2e` against a running backend + MongoDB instance.

## 7. Future Improvements
- Align `.env.example` `VITE_API_URL` cleanly and document `VITE_GOOGLE_CLIENT_ID` / `VITE_EMAILJS_*` when environment changes are in scope (`REM-014`).
- Include `authProvider` in `signin`/`googleAuth` responses (and return explicit `400`/`403` for non-local password updates), adopt `Idempotency-Key` headers, consume `GET /api/idea/saved` server pagination/filter params in `SavedIdeas.tsx`, and remove legacy `addHistoryEntry` / `PaymentSuccess` flows in Phases 3-4.
