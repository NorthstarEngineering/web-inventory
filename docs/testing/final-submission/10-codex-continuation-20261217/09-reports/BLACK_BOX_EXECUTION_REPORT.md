# Black-box execution report — 2026-12-17

## Definitive register

`BLACK_BOX_EXECUTION_REGISTER.csv` is generated from the source workbook and accounts for **87 unique case IDs** (87 rows, no duplicate IDs). It preserves the workbook's exact case ID, acceptance criterion text, scenario, preconditions, steps, and expected result, and adds current actual result, status, evidence path, and defect ID.

The source workbook contains acceptance-criterion prose but no per-row requirement IDs. The separate existing traceability workbook does provide high-level IDs `APP-REQ-01..04` and `WB-REQ-01..05`. The register now maps 61 cases to supported high-level IDs and marks 26 specific unit criteria `UNMAPPED` because the matrix lacks narrower requirements. Original acceptance wording remains in each row.

| Status | Count | Basis |
|---|---:|---|
| PASS | 79 | Current mapped automated suites: database-support 5, inventory unit 34, inventory HTTP integration 19, database integration 7, notification 7, frontend Vitest 7. |
| SKIPPED | 8 | Playwright discovered and individually skipped `TC-E2E-001..008` because E2E_EMAIL/E2E_PASSWORD are absent. The execution prerequisite is BLOCKED BY OWNER. |
| FAIL | 0 | No reproducible product defect was established in the executed scope. |

This register's suite mapping reflects execution of the named test classes/modules, not a claim that every row was separately run as a manual UI scenario. Frontend Vitest uses mocked fetch and MemoryRouter; it is not browser E2E. Current browser evidence is reported separately.

## Executed commands

- `mvnw -B -ntp -pl services/database-support,services/inventory-service,services/notification-service -am test` — PASS, 68 tests, zero failures/errors/skips; includes Docker-backed PostgreSQL/HTTP integration.
- `mvnw -B -ntp -pl services/database-integration-tests -am test` — PASS, 7/7.
- `npm --prefix frontend test -- --run` — PASS, 7/7 (after excluding Playwright specs from Vitest discovery).
- `npm --prefix frontend run build` — PASS; 2166 modules built.
- `npm --prefix frontend run test:e2e` — 1 browser test PASS (invalid credentials render the error and retain login route), 8 source workflow tests SKIPPED because required credentials were absent.
- `mvnw -B -ntp -f white-box-assignment/pom.xml clean test org.pitest:pitest-maven:mutationCoverage` — PASS, 93 JUnit tests; 204/205 branches; PIT 189/192.

## Defect finding

No new website defect is confirmed by the executed browser case. The authenticated workflows have not run, so the assignment's target of two newly discovered website bugs is **NOT VERIFIED**. The historical fixed defects are not counted as new defects. Do not interpret zero defects in this limited run as proof of no bugs.

## Remaining owner dependency

Provide a valid non-production manager/admin account approved for this local system and its assigned branch/role. Set `E2E_EMAIL` and `E2E_PASSWORD` locally and run `npm --prefix frontend run test:e2e`. Do not place credentials in source, reports, or Xray files. Current authenticated cases are **SKIPPED**, not passed or verified.
