# E2E_TESTING_REPORT.md

- **Frontend (`http://localhost:5173`):** `200 OK` (Vite dev server).
- **Verified Live Workflows:**
  1. Unauthenticated `/api/v1/branches` rejected with `401 Unauthorized`.
  2. Invalid credentials rejected with `401 Unauthorized`.
  3. Valid login (`omar@gmail.com`, `SYSTEM_ADMINISTRATOR`) issues RS256 JWT.
  4. Authenticated `GET /api/v1/branches` returns `3` branches; `GET /api/v1/auth/me` returns `omar@gmail.com`.
- **Blocked:** `scripts/e2e-smoke.mjs` full notification-lambda E2E requires Dockerized `notification-service` (`BLOCKED` on Docker Desktop).

## Codex browser run (2026-12-17)

- Playwright + Chromium installed locally; repeatable spec: `frontend/e2e/application.spec.js`; command: `npm run test:e2e` from `frontend/`.
- Runtime services: existing Vite `http://localhost:5173`, existing local Inventory jar on `:8080`, compose PostgreSQL and Notification service. `docker compose up -d --build` built services and started PostgreSQL/Notification; Inventory container could not bind `:8080` because the existing local Inventory jar already owned that port. The existing jar returned expected unauthenticated API status `401`; no process was stopped.
- Playwright result (rerun): **1 passed, 1 skipped**. Chromium verified the invalid-login error alert and stayed on `/login`. The authenticated navigation/refresh/logout flow was skipped because `E2E_PASSWORD` was not provided. The configured repository default account returned HTTP 401 when checked directly. No authenticated UI workflow has a PASS result. The HTML report is at `docs/testing/evidence/browser-e2e/html/`; failure screenshots/traces are configured but none were generated because the executed test passed and the authenticated test was skipped.
- Docker command group: `docker version`, `docker info`, `docker ps`, `docker system df`; Engine 29.8.0 healthy, context `desktop-linux`, images 7.858 GB, volumes 9.988 GB (10 active), free project drive space approximately 10.3 GB. No pruning, removal, volume deletion, or service restart performed.
- Current verified backend integration evidence is in `INTEGRATION_TESTING_REPORT.md`; these results do not substitute for browser E2E.
- Owner dependency: provide a verified local non-production account via environment variables `E2E_EMAIL` and `E2E_PASSWORD`, then rerun the command above. Do not put the password in source or reports.
