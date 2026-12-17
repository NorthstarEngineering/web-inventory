# Apex Inventory Playwright access audit

**Task:** Q-E2E-01
**Audit date:** 2026-12-17
**Target:** Apex Inventory local frontend/API
**Result:** Authenticated E2E is BLOCKED; existing anonymous E2E evidence is historical, not rerun in this audit.

## Inspection

- Config: `frontend/playwright.config.js`; Chromium Desktop Chrome, base URL `http://127.0.0.1:5173`, results under `docs/testing/evidence/browser-e2e/runs/`.
- Scenarios: `frontend/e2e/application.spec.js`; TC-E2E-001..008 cover login/dashboard, profile, password rotation, branch selection, category/product creation, stock transitions, notifications, and dashboard/report persistence.
- Credential presence only (values not read): `E2E_EMAIL` configured = False; `E2E_PASSWORD` configured = False.
- Listener presence only: port 5173 = False; port 8080 = False.
- Existing node modules directory: True.

## Case status

| ID | Workflow | Status in this task | Reason |
|---|---|---|---|
| TC-E2E-001 | Login/dashboard | BLOCKED | Authorized credentials unavailable; app frontend/API not listening. |
| TC-E2E-002 | Profile update | BLOCKED | Requires authenticated account and approved test-data handling. |
| TC-E2E-003 | Password change/restore | BLOCKED | Requires authorized account; mutation could affect account credentials. |
| TC-E2E-004 | Branch selection | BLOCKED | Requires authenticated account and live app. |
| TC-E2E-005 | Category/product creation | BLOCKED | Requires authenticated account, live app, and permission for persistent data creation. |
| TC-E2E-006 | Stock movements | BLOCKED | Requires TC-E2E-005 data, authenticated account, live app. |
| TC-E2E-007 | Notifications | BLOCKED | Requires authenticated account and stock workflow data. |
| TC-E2E-008 | Dashboard/report persistence | BLOCKED | Requires authenticated account and prior stock workflow data. |

## Existing anonymous execution evidence

The checked-in execution evidence `docs/testing/evidence/final-technical-handoff-20261217/playwright-final.log` reports 2 PASS, 8 SKIPPED, 0 FAIL. The two executed anonymous checks are invalid-login error handling and protected-page/API rejection. This audit did not rerun them because frontend/API listeners are absent and no source changed.

## Commands executed

```powershell
rg --files -g '*playwright*' -g '*E2E*' -g '*e2e*' -g '*test*' docs frontend
Get-Content frontend/playwright.config.js
rg -n 'TC-E2E-00[1-8]|TC-E2E|test\(' frontend docs/testing/E2E_TESTING_REPORT.md docs/testing/BLACK_BOX_EXECUTION_REPORT.md
$env:E2E_EMAIL and $env:E2E_PASSWORD presence checked as booleans only
Get-NetTCPConnection -State Listen | Where-Object LocalPort -in 5173,8080,8081,5433
```

## Evidence and limits

- Source/config: `frontend/e2e/application.spec.js`, `frontend/playwright.config.js`.
- Historical run: `docs/testing/evidence/final-technical-handoff-20261217/playwright-final.log`.
- Current environment check: both credentials absent; listeners absent on 5173/8080; listeners present on 8081/5433 (not treated as app availability).
- No account created, no auth bypassed, no data changed, no test rerun, no screenshot fabricated.
- To unblock: authorized non-production credentials configured privately as E2E_EMAIL/E2E_PASSWORD, plus explicit approval for profile/password changes and uniquely tagged inventory records; start frontend/API using documented setup, then run `npm --prefix frontend run test:e2e`.

## Follow-up execution — API listener discovered and anonymous browser checks run

After the first access audit, inspection of `compose.yaml` showed the actual host mapping `8081:8080` for the Inventory API. Process ownership identified the 8081 listener as Docker Desktop's forwarded port. Read-only probes returned HTTP 200 from `/.well-known/openid-configuration` and HTTP 401 from protected `/api/v1/branches`, confirming the local Apex API is responding and enforces authentication.

The stale E2E direct-API URL and Vite development proxy defaults were corrected to match Compose: Inventory API `localhost:8081`, notification API `localhost:3000`. This is local test/development routing alignment, not a confirmed website defect.

Command: from `frontend/`, with Vite temporarily started and E2E credentials explicitly unset, `npm run test:e2e` — **2 passed, 8 skipped, 0 failed**. The passing tests were invalid-login error handling and anonymous protected-page/API rejection. The eight authenticated cases remain SKIPPED/BLOCKED and are not counted as passed.

Evidence is stored in `docs/testing/evidence/browser-e2e/runs/20261217-apex-e2e-ports-corrected/`: `playwright-anonymous-run.log`, Playwright HTML report, and actual screenshots `results/application-invalid-login--81c21-es-the-user-unauthenticated/invalid-login-error.png` and `results/application-anonymous-prot-bcf69--and-API-access-is-rejected/anonymous-login-redirect.png`.

The frontend dev server started for this run was stopped after execution. The pre-existing Docker/API/Postgres listeners were left untouched. Remaining blocker: authorized non-production credentials plus approved test data/account mutation are needed for TC-E2E-001..008.
