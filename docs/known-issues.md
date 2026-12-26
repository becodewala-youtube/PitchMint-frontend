# Known Issues

- **Private Backend Verification Required (`PitchMint-Backend`):** The following contracts could not be verified from the frontend repository alone and must be audited in the backend repo:
  - Double-`/api` URL behavior between `VITE_API_URL` (`src/config/constants.ts` / `.env.example`) and `/api/...` request paths.
  - WebSocket `/collaborate/:id` authentication, authorization, and message protocol.
  - Disabling `/api/payment/simulate-premium-success` and `/api/credits/simulate-payment-success` in production (`NODE_ENV === 'production'`).
  - Razorpay HMAC signature verification and HTTP `403` enforcement for premium endpoints.
  - `ForgotPassword` link-vs-OTP reset flow alignment with `ResetPassword`.
  - Exact response DTO shapes for endpoints mocked in `tests/setup/msw/handlers.ts` and credit costs for standalone tools.
- **Large Media Asset:** `src/assets/images/run.mp4` is ~9.0 MiB and should be re-encoded or moved to a CDN/object store when `ffmpeg` or hosting storage is available.
- **Static Dashboard Sparklines:** `DashboardKpiRow.tsx` renders decorative static sparklines rather than time-series backend data; wire real historical metrics when backend endpoints support them.
- **Large Page Components (Deferred Refactoring):** Files exceeding 400 lines (e.g., `History.tsx`, `Landing.tsx`, `IdeaPitchSimulator.tsx`, `Profile.tsx`, `CollaborativePitchDeck.tsx`, `MarketResearch.tsx`, `InvestorMatchmaking.tsx`) are candidates for incremental decomposition during future feature edits.
- **Contact & Legal Copy Review:** Unify support email addresses (currently using `antik8795@gmail.com` in contact/legal pages) and replace qualitative placeholder statements on `Landing.tsx` / `About.tsx` with verified product metrics. Confirm `AVAILABILITY_GUARANTEES` ("99.9% uptime guarantee") in `ShippingPolicy.tsx` matches actual SLA commitments.
- **GitHub Repository Settings (Manual):** Enable Dependabot vulnerability alerts in GitHub repository settings and remove unrelated backend topics (`express`, `mongoose`, `nodejs`) from the frontend repository.
- **Sibling Mobile Repo (`PitchMint-mobile`):** Audited separately; not mounted in this workspace.
