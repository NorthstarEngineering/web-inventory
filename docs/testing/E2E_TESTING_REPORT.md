# E2E_TESTING_REPORT.md

- **Frontend (`http://localhost:5173`):** `200 OK` (Vite dev server).
- **Verified Live Workflows:**
  1. Unauthenticated `/api/v1/branches` rejected with `401 Unauthorized`.
  2. Invalid credentials rejected with `401 Unauthorized`.
  3. Valid login (`omar@gmail.com`, `SYSTEM_ADMINISTRATOR`) issues RS256 JWT.
  4. Authenticated `GET /api/v1/branches` returns `3` branches; `GET /api/v1/auth/me` returns `omar@gmail.com`.
- **Blocked:** `scripts/e2e-smoke.mjs` full notification-lambda E2E requires Dockerized `notification-service` (`BLOCKED` on Docker Desktop).
