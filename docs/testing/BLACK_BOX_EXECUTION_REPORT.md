# Black-box suite execution and source reconciliation — 2026-12-17

## Results

The source workbook `docs/testing/BLACK_BOX_TEST_CASES.xlsx` has **87** nonblank cases with unique IDs. The current execution register contains 87 rows with the same unique IDs. A programmatic row-by-row comparison found exact matches for source title, acceptance wording, preconditions, numbered steps, and expected result. All current evidence-path entries resolve to existing files.

| Current register status | Count | Evidence basis |
|---|---:|---|
| PASS | 79 | Associated backend/database and frontend suites passed in the current checkout; this denotes suite evidence associated with a case, not a separately replayed manual scenario for every row. |
| SKIPPED | 8 | `TC-E2E-001..008` were individually skipped because authorized `E2E_EMAIL`/`E2E_PASSWORD` values were not available. |
| FAIL | 0 | No test in the current automated run failed. This does not mean no website defects exist. |

Reconciliation output: `docs/testing/evidence/final-technical-handoff-20261217/black-box-reconciliation.log`. It records 87 source cases, 87 register rows, zero wording/ID mismatches, zero missing evidence files, 79 PASS, 8 SKIPPED, and 26 unmapped cases.

## Requirement mapping: 26 unresolved cases

The existing traceability workbook contains high-level IDs `APP-REQ-01..04` and `WB-REQ-01..05`. The 26 cases below are not covered by a sufficiently specific criterion in that matrix; no IDs have been created for them.

| Case group | Behavior represented by source criteria | What is required to map it |
|---|---|---|
| `TC-UNIT-001..007` | Login identity normalization, generic credential error, disabled users, missing credentials, RSA key parsing/matching/minimum size | Authoritative authentication/security requirements with stable IDs and acceptance criteria for these behaviors. |
| `TC-UNIT-011..013` | Inventory DB environment configuration and invalid/missing settings | Approved deployment/configuration requirements with stable IDs for database target and required settings. |
| `TC-UNIT-014..019` | Branch normalization, validation, assignment IDs, branch access concealment, active assignment constraints | Authoritative branch and user-access requirements with criterion-level IDs. |
| `TC-UNIT-025..030` | Stock quantity conversion/validation, threshold status, adjustment reason, notification retry bounds | Approved stock and outbox/notification requirements with criterion-level IDs. |
| `TC-UNIT-031..034` | Report periods, account provisioning, role/password validation, final-admin protection | Authoritative reporting and administration requirements with criterion-level IDs. |

Owner/requirements-author action: supply or approve the requirements baseline and ID-to-criterion mappings for these groups. The original workbook contains exact test data and historical execution fields that are intentionally not copied wholesale into this report because some cells contain password/email-shaped values. The original workbook remains preserved in place; treat its test data as sensitive. `BLACK_BOX_EXECUTION_REGISTER.csv` preserves acceptance wording and current results, but it does not retain every source metadata field such as testing technique and historical environment/date.

## Exact commands and current results

- `mvnw -B -ntp -pl services/database-support,services/inventory-service,services/notification-service -am test` — PASS 68/68.
- `mvnw -B -ntp -pl services/database-integration-tests -am test` — PASS 7/7.
- `npm --prefix frontend test -- --run` — PASS 7/7.
- `npm --prefix frontend run build` — PASS; 2,166 modules transformed. Vite emitted non-fatal dependency `"use client"` directive warnings.
- `npm --prefix frontend run test:e2e` — PASS 2, SKIPPED 8, FAIL 0. The two executed tests cover invalid login and unauthenticated protected-route/API behavior. The eight authenticated workflows remain skipped.
- Latest white-box verification (separate continuation): `mvnw -B -ntp -f white-box-assignment/pom.xml test` — PASS 94/94, JaCoCo 203/203 branches; PIT rerun — 188/191 killed. Logs: `docs/testing/evidence/white-box-branch-fix-20261217.log` and `white-box-branch-fix-pit-20261217.log`.

Raw logs are under `docs/testing/evidence/final-technical-handoff-20261217/`; per-suite details are in the integration, E2E and white-box reports.

## Limits

No authenticated UI flow was run. API/unit test evidence does not substitute for browser E2E. Case-level `PASS` is based on mapped automated suite evidence and should not be described as a one-by-one manual execution of all 79 cases. The two-new-website-bug target remains **NOT VERIFIED** because the authenticated application workflows were unavailable.
