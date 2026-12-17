# Browser E2E execution report

## Final execution — 2026-12-17

Command: `npm --prefix frontend run test:e2e`
Result: **2 PASS, 8 SKIPPED, 0 FAIL**. Evidence: `docs/testing/evidence/final-technical-handoff-20261217/playwright-final.log`. Playwright's per-run results directory: `docs/testing/evidence/browser-e2e/runs/2026-12-16T22-50-47.088Z/`.

### Executed without credentials

- Invalid login renders the expected generic credential error and leaves the browser at `/login` — **PASS**.
- Anonymous navigation to `/products`, `/profile`, and `/users` redirects to `/login`; no access token is present; unauthenticated `/api/v1/branches` returns **401** — **PASS**.

The local frontend and API were available during execution (`:5173` returned 200; public JWKS returned 200). No account was created, and no authentication was bypassed.

### Authenticated source workflows

The eight source scenarios remain individually implemented in `frontend/e2e/application.spec.js` and correspond to `TC-E2E-001..008`: login/dashboard, profile update, password rotation/recovery, branch selection, category/product setup, stock transitions, notification handling, and dashboard/report persistence. They were all **SKIPPED** because neither `E2E_EMAIL` nor `E2E_PASSWORD` was present. No test account was invented. The local data-changing cases are serial and create uniquely tagged category/product/stock/notification records; a dedicated non-production manager/admin account and an approved local test database are prerequisites.

The suite also lists all eight tests through Playwright, but a skipped test is not a pass. No authenticated result, screenshot, API response, or persistent-data assertion is claimed. Failure-only screenshots/traces were not generated because the two executed anonymous checks passed and the authenticated checks were skipped.

## Limits and owner dependency

Authentication persistence after a successful login, role-specific UI, branch-scoped workflows, form mutations, and authenticated refresh/report persistence remain **NOT EXECUTED**. Provide a valid non-production account through `E2E_EMAIL` and `E2E_PASSWORD`, plus permission to retain or reset the local test records, before running these cases. Do not place credentials in source or evidence files.


## Final reconciliation status — 2026-12-17

Environment presence check confirmed `E2E_EMAIL` and `E2E_PASSWORD` are unset (values were never read or printed). Ports 5173 and 8080 had no listening process during this phase, so no live Playwright run was started. The existing dated evidence remains 2 PASS / 8 SKIPPED; the eight authenticated cases are BLOCKED BY OWNER pending authorized non-production credentials and data handling approval. No skip is counted as pass.
