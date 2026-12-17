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
- Playwright result after preparing all eight source cases: `npm run test:e2e -- --list` lists TC-E2E-001 through TC-E2E-008 individually. Final `npm run test:e2e` run with E2E credentials absent: **1 PASS** (invalid-login handling), **8 SKIPPED** (authenticated source workflows), 0 failures. Those eight are skipped, not passed. Raw output: `docs/testing/evidence/browser-e2e/runs/20261217-auth-cases/playwright-run-final.txt`; current HTML report: `docs/testing/evidence/browser-e2e/runs/20261217-e2e-no-credentials/html/index.html`. No failure screenshots/traces were produced because the negative-login test passed and authenticated tests were skipped.
- Docker command group: `docker version`, `docker info`, `docker ps`, `docker system df`; Engine 29.8.0 healthy, context `desktop-linux`, images 7.858 GB, volumes 9.988 GB (10 active), free project drive space approximately 10.3 GB. No pruning, removal, volume deletion, or service restart performed.
- Current verified backend integration evidence is in `INTEGRATION_TESTING_REPORT.md`; these results do not substitute for browser E2E.
- Owner dependency: provide a verified local non-production manager/admin account via environment variables `E2E_EMAIL` and `E2E_PASSWORD`, then rerun the command above. Do not put credentials in source or reports. Cases 005–008 create uniquely tagged category/product/stock/notification records; use a disposable local database or approve retaining test data.
