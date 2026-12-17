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


## Latest execution reconciliation — 2026-12-17

The first environment audit found ports 5173 and 8080 inactive. Follow-up inspection of `compose.yaml` identified the Inventory API host mapping as 8081 (container 8080), and the existing Docker-forwarded listener on 8081 was verified with safe GET requests: OIDC discovery returned HTTP 200 and protected `/api/v1/branches` returned HTTP 401. The API was running; the frontend dev server was not.

After aligning the local Vite proxy and Playwright direct API base URL to the Compose ports, the frontend was started temporarily and `npm run test:e2e` was run with `E2E_EMAIL` and `E2E_PASSWORD` unset. Latest result: **2 PASS, 8 SKIPPED, 0 FAIL**. The passing tests were invalid-login UI handling and anonymous protected-page/API rejection. The eight authenticated cases remain skipped and blocked; no skipped test is counted as passed.

Current evidence: `docs/testing/evidence/browser-e2e/runs/20261217-apex-e2e-ports-corrected/playwright-anonymous-run.log`, `html/index.html`, and the two actual screenshots in `results/`. No production account or data was created. The temporary Vite process was stopped; pre-existing Docker/API/Postgres processes were left running. Authenticated workflows still require authorized credentials and approval for profile/password/data changes.

### Separate focused defect reproduction — BUG-API-001

Command from `frontend/`: `npm run test:e2e -- --grep "BUG-API-001"` with `E2E_API_BASE_URL=http://127.0.0.1:8081` and credentials unset. Result: **1 FAIL** because the response was HTTP 401 while the malformed JSON test expects HTTP 400. This is an intentional failing regression witness for the confirmed API defect; it is not combined with the separate anonymous run above. Request/response JSON is attached in the Playwright HTML report. Raw log and report: `docs/testing/evidence/browser-e2e/runs/20261217-bug-api-001-malformed-login-v2/`. No screenshot is claimed for this API-only test. The first focused attempt failed in test instrumentation (`allHeaders` called on Playwright APIResponse); that test helper was corrected and the second run reached and confirmed the 401/400 assertion failure. Production code was not changed.

### Historical UI assertion — BUG-WEB-001 (withdrawn by owner)

Command from `frontend/`: `npm run test:e2e -- --grep "BUG-WEB-001"` with `PW_EVIDENCE_RUN=20261217-bug-web-001-branding`. Historical result: **1 FAIL** because the test expected `Apex Inventory` while the screen displayed Poshinki branding. The owner has since clarified both names are acceptable, so this expectation was invalid and the candidate is **withdrawn, not a defect**. The screenshot, HTML report, error context, trace, and video remain preserved as historical artifacts only. The previously listed `*-branding-playwright.log` file was absent. No production behavior was changed.

### Updated complete Playwright suite — 2026-12-17

Command from `frontend/`: with `E2E_EMAIL` and `E2E_PASSWORD` explicitly empty and `E2E_API_BASE_URL=http://127.0.0.1:8081`, run `npm run test:e2e` using `PW_EVIDENCE_RUN=20261217-apex-e2e-current-defects`. Historical result: **2 PASS, 8 SKIPPED, 2 FAIL** (12 total). PASS: invalid-login handling and anonymous protected-route/API rejection. Eight authenticated TC-E2E cases remain SKIPPED. One failure is the confirmed BUG-API-001 witness (401 vs expected 400); the other is the now-withdrawn branding expectation and is not counted as a defect. Raw output and actual run artifacts remain preserved in `docs/testing/evidence/browser-e2e/runs/20261217-apex-e2e-current-defects/`. This is a repository-local test run, not live Xray execution.

### Current suite after withdrawing the branding expectation — 2026-12-17

The owner clarified that Poshinki and Apex branding are both acceptable. The invalid BUG-WEB-001 assertion was replaced by a positive sign-in form rendering check (heading, email field, password field, and submit button). This is a test-only correction; no application code changed.

Command from `frontend/`: with `E2E_EMAIL=''`, `E2E_PASSWORD=''`, `E2E_API_BASE_URL=http://127.0.0.1:8081`, and `PW_EVIDENCE_RUN=20261217-apex-e2e-after-brand-expectation-correction`, execute `npm run test:e2e`. Historical result: **12 total: 3 PASS, 8 SKIPPED, 1 FAIL**. Evidence is preserved at `docs/testing/evidence/browser-e2e/runs/20261217-apex-e2e-after-brand-expectation-correction/`.

### Description-field boundary tests — 2026-12-17

Added three authenticated Playwright cases based on the actual catalogue forms and service rules:

| ID | Scenario | Expected result | Current execution |
|---|---|---|---|
| TC-DESC-001 | Create a category with a blank optional Description; verify its “No description” row and persistence after reload | Save succeeds; blank text is represented as absent/empty | SKIPPED / NOT EXECUTED: credentials unavailable |
| TC-DESC-002 | Create a product through the UI with a blank optional Description; verify the row placeholder and persistence after reload | Save succeeds; blank text is represented as `—` | SKIPPED / NOT EXECUTED: credentials unavailable |
| TC-DESC-003 | Enter 4,000 characters then attempt one more in the product Description field | UI enforces `maxLength=4000`; entered value stays at 4,000 characters | SKIPPED / NOT EXECUTED: credentials unavailable |

The product and category forms both declare Description optional and set `maxLength=4000`; backend `CatalogueRules.optionalText` trims blank text to null and rejects values beyond the length limit. These are code/contract findings, not browser execution results. Each test captures pre-submit/success/boundary screenshots when it actually runs; this credential-free run produced no Description screenshots because all three cases were skipped.

Latest full suite after adding the cases: command from `frontend/` was `npm run test:e2e` with `E2E_EMAIL=''`, `E2E_PASSWORD=''`, `E2E_API_BASE_URL=http://127.0.0.1:8081`, and `PW_EVIDENCE_RUN=20261217-apex-description-e2e`. Actual result: **15 total: 3 PASS, 11 SKIPPED, 1 FAIL**. The 3 passes are invalid-login UI, anonymous protected-route/API rejection, and login form rendering. The 11 skips are TC-E2E-001..008 plus TC-DESC-001..003. BUG-API-001 is the sole failure (expected HTTP 400, actual 401). Raw log, Playwright HTML report, actual screenshots, and failure trace are in `docs/testing/evidence/browser-e2e/runs/20261217-apex-description-e2e/`. Temporary Vite was stopped after the run; the pre-existing API service was not stopped.
