# Website bug investigation — 2026-12-17

## New defects

**Latest status: 1 confirmed new defect (API response handling).** The earlier branding candidate is withdrawn as a defect per owner clarification: Poshinki and Apex branding are both acceptable. Its historical failed assertion and captured evidence are retained as test artifacts, not product-defect evidence. Historical fixed defects remain separate; no production behavior was changed.

### WITHDRAWN CANDIDATE — BUG-WEB-001 branding assertion (not a defect)

The owner clarified that both Poshinki and Apex branding are acceptable. Therefore the previously recorded Poshinki-versus-Apex expectation was invalid, and BUG-WEB-001 is **withdrawn**. The focused Playwright failure and screenshot remain preserved as historical artifacts, but they do not establish an application defect. No branding change is requested.

### Historical candidate details (retained for traceability)

- **Affected feature/URL:** Login page, `http://127.0.0.1:5173/login`.
- **Environment/version:** Local Vite frontend, Chromium via Playwright, repository branch `test/complete-app-verification`, HEAD at investigation start `c82beb5db236273b7c041e6fc01914b12c340f3f`; run date 2026-12-17. Application target Apex Inventory is owner-confirmed and README identifies this repository as Apex Inventory.
- **Preconditions:** Open `/login` in a new browser context; no authentication required.
- **Test data:** None.
- **Steps to reproduce:** (1) Start the frontend using `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort` from `frontend/`. (2) Open `http://127.0.0.1:5173/login`. (3) Inspect the visible brand label above “Welcome back”.
- **Expected:** The login screen identifies the target application as Apex Inventory.
- **Actual:** It displays `POSHINKI INVENTORY SYSTEM · ENTERPRISE IMS`; its image alt text also identifies a Poshinki logo. A focused browser assertion for `Apex Inventory` failed after screenshot capture.
- **Severity / priority:** Low / P3. The login remains usable, but the product identity is inconsistent and can confuse users/instructors evaluating the Apex Inventory application.
- **Requirement mapping:** Owner-confirmed project identity and repository README (`# Apex Inventory`); no separate criterion-level requirement ID is asserted.
- **Related test:** `BUG-WEB-001 — login page identifies the Apex Inventory product` in `frontend/e2e/application.spec.js`; focused Playwright result **FAIL** because visible body text contains Poshinki and not Apex Inventory.
- **Evidence:** HTML report at `docs/testing/evidence/browser-e2e/runs/20261217-bug-web-001-branding/html/index.html`; error context at `docs/testing/evidence/browser-e2e/runs/20261217-bug-web-001-branding/results/application-BUG-WEB-001-—--91f28--the-Apex-Inventory-product/error-context.md`; screenshot `docs/testing/evidence/browser-e2e/runs/20261217-bug-web-001-branding/results/application-BUG-WEB-001-—--91f28--the-Apex-Inventory-product/login-product-brand.png`; Playwright trace/video are in the same results folder. The former `*-branding-playwright.log` path was not present in the preserved run directory and is not cited as evidence.
- **Screenshot:** ![Actual Chromium login-page branding for BUG-WEB-001](evidence/browser-e2e/runs/20261217-bug-web-001-branding/results/application-BUG-WEB-001-%E2%80%94--91f28--the-Apex-Inventory-product/login-product-brand.png)
- **Reproduction confirmation:** The browser captured Poshinki branding, but the owner confirmed it is acceptable. The failed assertion is not a valid defect reproduction. Production code was not changed.
- **Full-suite confirmation:** The updated 12-test Playwright run again failed this assertion; log and run artifacts are in `docs/testing/evidence/browser-e2e/runs/20261217-apex-e2e-current-defects/`.
- **Disposition:** No correction; both product names are acceptable per owner.

### BUG-API-001 — Malformed login JSON returns authentication challenge instead of bad-request response

- **Affected feature/URL:** Apex Inventory authentication API, `POST http://127.0.0.1:8081/api/v1/auth/login` (host mapping from `compose.yaml`, container port 8080).
- **Environment/version:** Local Windows repository `D:\Restaurant-Inventory-Branches-Management-system`, branch `test/complete-app-verification`, repository HEAD at investigation start `c82beb5db236273b7c041e6fc01914b12c340f3f`; Docker service `apex-inventory-service` was already running (image SHA and container creation timestamp: `evidence/api-anonymous-20261217/container-identity-confirmed.txt`). Test date 2026-12-17. No valid account was needed.
- **Preconditions:** API container running; no Authorization header; public login endpoint.
- **Exact test data:** `Content-Type: application/json`; malformed body `{"email":` (no credential values). Control body `{}`.
- **Steps to reproduce:** (1) Send `POST /api/v1/auth/login` without Authorization and with the malformed JSON body. (2) Record the HTTP response and `WWW-Authenticate` header. (3) Repeat the same request. (4) Send control request body `{}` to confirm normal controller validation response.
- **Expected:** HTTP 400 Bad Request for malformed JSON on a public login endpoint. The source controller also returns 400 for a parsed request with missing/blank fields; Spring's malformed-body handler logs `HttpMessageNotReadableException`.
- **Actual:** Repeated malformed-body requests returned **401 Unauthorized**, empty body, and `WWW-Authenticate: Bearer resource_metadata=...`. The valid empty-object control returned **400 Bad Request**. Matching JSON parse warnings were recorded in the service log.
- **Severity / priority:** Low / P3. It does not permit unauthorized access; it misclassifies a client syntax error as an authentication challenge and may cause API clients to initiate an irrelevant auth flow.
- **Requirement mapping:** No authoritative criterion-level ID was found for the source cases. Local behavior reference is `AuthenticationController.login` input handling; do not invent a formal requirement ID.
- **Related test:** `BUG-API-001 — malformed JSON to public login should return HTTP 400` in `frontend/e2e/application.spec.js`. Focused run **FAIL** (expected 400, received 401), intentionally retained as a red regression witness until an approved fix is made.
- **Evidence:** `docs/testing/evidence/browser-e2e/runs/20261217-bug-api-001-malformed-login-v2/playwright-bug-api-001.log`, its Playwright HTML report and attached request/response JSON, `docs/testing/evidence/api-anonymous-20261217/login-response-headers-v2.txt`, and Docker warning `service-json-parse-warning-confirmed.txt`.
- **Screenshot:** Not applicable to this API-only response; no UI screenshot is represented as proof. Actual HTTP response headers and Playwright request/response evidence are retained.
- **Reproduction confirmation:** Confirmed with two direct malformed JSON requests and the focused Playwright request. The initial test attempt also exposed and corrected an APIResponse helper-method mismatch; the successful focused test then failed on the real 401-vs-400 assertion.
- **Full-suite confirmation:** The updated 12-test Playwright run again received 401 and failed the expected-400 assertion; request/response attachment and trace are in `docs/testing/evidence/browser-e2e/runs/20261217-apex-e2e-current-defects/`.
- **Suggested correction (not implemented):** Ensure malformed request-body parsing for the permit-all login route is translated to HTTP 400 without invoking the bearer authentication entry point; verify with the regression test after owner approval.

## Reproduction checks performed

Initial UI-only run environment as recorded at the time: local frontend `http://127.0.0.1:5173`, API endpoint recorded in the earlier log as `http://127.0.0.1:8080`, Chromium via Playwright. Follow-up inspection found the repository Compose host mapping is API `8081:8080`; current focused API reproduction used host port 8081. No account credentials were required for the anonymous checks.

| Candidate behavior checked | Preconditions and reproduction | Expected | Actual | Outcome |
|---|---|---|---|---|
| Unauthenticated deep links might expose protected screens | With a clean browser session, navigate directly to `/products`, `/profile`, and `/users`. | Each route redirects to `/login`; protected content is not rendered. | All three routes redirected to `/login`; no access token was present. | Reproduced expected behavior; no defect. |
| Unauthenticated API request might expose branch data | Send `GET /api/v1/branches` with no Authorization header. | Authentication boundary rejects request. | HTTP **401**. | Reproduced expected behavior; no defect. |
| Invalid login may expose account validity or leave a broken login state | Submit a reserved `.test` invalid email and deliberately invalid password on `/login`. | Generic credential error; remain unauthenticated on `/login`. | Generic error shown; URL stayed `/login`. | Reproduced expected behavior; no defect. |

Execution evidence: `docs/testing/evidence/final-technical-handoff-20261217/playwright-final.log` (browser assertions) and `docs/testing/E2E_TESTING_REPORT.md`. These are negative/security-boundary checks; they do not substitute for authenticated feature verification.

## Unresolved defect discovery scope

The source cases TC-E2E-001..008 include authenticated login, profile/password, branch, product, stock, notification, dashboard, and report workflows. They remain skipped because authorized local credentials are unavailable (the one owner-supplied login attempt returned 401). Role-based authorization also requires valid accounts with distinct roles. Therefore these workflows could not be used to confirm or exclude additional defects. BUG-API-001 is supported by actual HTTP headers, a focused Playwright request/response attachment, and a Docker parse warning; it is API-only and has no meaningful UI screenshot. The historical BUG-WEB-001 branding candidate was withdrawn by the owner and is not a confirmed defect.

The historical fixed defects (`BUG-01..BUG-10` and `UX-01`) remain in `docs/BUG_AND_TEST_REPORT.md` and are not counted as new findings.


## Scope status

One new issue is currently confirmed: BUG-API-001. BUG-WEB-001 is withdrawn because its asserted branding expectation was not authorized. Its invalid browser assertion has been replaced by a positive login-form rendering check; the historical failure evidence remains preserved and is not treated as a bug. The numerical two-defect investigation target is therefore **not met**; searching for another defect remains open and is blocked until the owner identifies the Description form/error context and an authorized safe reproduction environment is available. Historical fixed defects remain separate. No Jira Bug records have been created or verified in this task.
