# MASTER_REQUIREMENTS_TRACEABILITY.md

| Req ID | Source | Required Outcome | Task ID | Status | Evidence |
|---|---|---|---|---|---|
| `REQ-WB-01` | Instructor-approved substitution | White-box analysis on real app methods (CFG, V(G), Basis Paths, MC/DC, Data-Flow) | `Q-013..Q-030` | `DONE` | `docs/testing/WHITE_BOX_TESTING_REPORT.md`, `docs/testing/diagrams/cfg/*.png` |
| `REQ-BB-01` | `Apex_Inventory_Test_Execution_Report.xlsx` | 87 black-box cases audited & traced | `Q-031..Q-038` | `DONE` | `docs/testing/BLACK_BOX_TEST_CASES.xlsx` |
| `REQ-UNIT-01` | `services/`, `frontend/` | Runnable backend (34/34 + 5/5) & frontend (7/7) unit tests | `Q-050..Q-055` | `DONE` | `TESTING_COMPLETION_PACKAGE/07_EXECUTION_EVIDENCE/` |
| `REQ-E2E-01` | Local `:5173` -> `:8080` -> `:5432` | Live login, JWT, `/branches`, `/auth/me` | `Q-045..Q-049` | `DONE` | `docs/testing/E2E_TESTING_REPORT.md` |
| `REQ-INT-01` | `services/database-integration-tests`, `*IntegrationTest` | Testcontainers / Docker integration suites | `Q-039..Q-044` | `BLOCKED` | `docs/testing/INTEGRATION_TESTING_REPORT.md` (Docker 500 error) |
| `REQ-PKG-01` | Final submission | `FINAL_TESTING_SUBMISSION.zip` + SHA-256 manifest | `Q-070..Q-085` | `DONE` | `FINAL_TESTING_SUBMISSION.zip` |

## Continuation audit (2026-12-16)

The definitive 87-row case register is `docs/testing/BLACK_BOX_EXECUTION_REGISTER.csv`. It preserves source case IDs, scenarios, preconditions, steps and expected results and gives each a current status and evidence pointer. Requirement text in the workbook is an acceptance criterion, not a stable `REQ-*` identifier; the prior matrix did not define a mapping from each of these 87 criteria to authoritative requirement IDs. That limitation is recorded rather than inventing IDs. Current classification: 5 database-support + 34 inventory unit + 19 HTTP integration + 7 database migration + 7 notification + 7 frontend cases = 79 PASS based on the respective current suite execution. Eight `TC-E2E-*` cases are BLOCKED BY OWNER pending a verified E2E login account; the app's historical default admin credential returned 401. Current Playwright run captured login/invalid-credential UI and skipped the authenticated workflow because `E2E_PASSWORD` was absent.

Case-to-source mapping is available row by row in the register (source wording preserved). Requirement-ID mapping remains **NOT VERIFIED** for all 87 because no authoritative stable IDs appear in the workbook. The suite mapping yields current automated evidence but not a separate manual replay for each case. The 8 browser E2E cases remain blocked. Historical checkpoint only: at that time no newly confirmed website defect had been reproduced; this was superseded by the focused API and UI investigations below and in `BUG_REPORT.md`. Historical fixed defects remain separate.

The table above is the prior compact traceability baseline, not a verified exhaustive requirements inventory. The available project sources include `docs/ASSIGNMENT.md`, `PROJECT_OVERVIEW_AND_EXECUTION_PLAN.md`, architecture documents under `docs/architecture/`, and the black-box workbook (`docs/testing/BLACK_BOX_TEST_CASES.xlsx`). This checkout does not contain the referenced `docs/testing/BLACK_BOX_TEST_CASES.md` or `DIAGRAM_GUIDE.md`; architecture guide content is represented in `AGENTS.md` and `AI_COLLABORATION.md`. The prior six-row matrix does not map all 87 cases individually to source requirements, test runs, defects, and evidence.

## Current source-ID reconciliation (2026-12-17)

Correction: stable high-level IDs **do exist** in `docs/testing/REQUIREMENTS_TRACEABILITY_MATRIX.xlsx`: `APP-REQ-01..04` and `WB-REQ-01..05`. The black-box workbook itself provides no per-row `Requirement ID` field; it provides a parent user story and exact acceptance-criterion wording. The register now preserves that wording and adds a conservative mapping to an existing high-level ID where the existing matrix scope supports it. It uses `UNMAPPED` where no specific application requirement in that matrix supports the criterion. No IDs were invented.

| Existing requirement ID | Existing requirement source/scope | Black-box case mapping | Current evidence/status |
|---|---|---|---|
| `APP-REQ-01` | Database boundary / target isolation | `TC-DBSUP-001..005` | PASS: database-support suite 5/5 |
| `APP-REQ-02` | Catalogue rules and RS256 JWT token service | `TC-UNIT-008..010`, `TC-UNIT-020..024` | PASS: corresponding source test classes in current inventory module suite |
| `APP-REQ-03` | React SPA component behavior with mocked API | `TC-FE-001..007` | PASS: Vitest 7/7; mocked UI component tests, not browser E2E |
| `APP-REQ-04` | PostgreSQL migrations, HTTP integration, outbox and live E2E | `TC-DBINT-001..007`, `TC-HTTP-001..019`, `TC-NOTIF-001..007`, `TC-E2E-001..008` | Backend/database suites PASS; `TC-E2E-001..008` are SKIPPED because required credentials were absent |
| `UNMAPPED` | Existing matrix has no specific ID for these remaining branch, inventory, movement, report and user-management unit criteria | `TC-UNIT-001..007`, `TC-UNIT-011..019`, `TC-UNIT-025..034` (26 cases) | Unit suite PASS; assignment owner/requirements author should add or confirm authoritative requirements before these are labeled fully traceable |
| `WB-REQ-01..05` | White-box assignment specification Sections 3.1–3.5 | Separate white-box suites: `PricingEngineTest`, `CardValidatorTest`, `DateUtilTest`, `OrderStateMachineTest`, `RunLengthCodecTest` | JUnit 104/104; reconstructed classes; JaCoCo 203/203 branches; PIT 188/191 with 3 surviving equivalents documented |

The earlier statement below that no stable IDs existed was too broad: it applies only to the 87-row black-box source workbook, not to the separate traceability matrix. Current integration tests supersede the old `APP-REQ-04`/`REQ-INT-01` Docker-blocked status. Browser E2E remains incomplete; do not mark all of `APP-REQ-04` verified.

| Audit ID | Requirement / expected deliverable | Existing artifact | Actual verification evidence | Status | Remaining work / dependency |
|---|---|---|---|---|---|
| AUD-GIT-01 | Work only in Northstar checkout on requested branch; no push | `.git/config`, current checkout | Root `D:/Restaurant-Inventory-Branches-Management-system`; branch `test/complete-app-verification`; HEAD `201f7b7caad847d62ac04f6822ee69bce21df84a`; clean tracked tree before this session. `web-inventory` remote is Northstar; `origin` is Digital Egyptian repository | PASS (coordinates verified; remote ambiguity disclosed) | Owner to confirm whether to rename/change remotes; no remote mutation performed |
| AUD-UNIT-01 | Current backend unit/integration tests runnable without Docker | Maven modules | `mvnw -B -ntp -pl services/database-support,services/inventory-service,services/notification-service -am test`, 2026-12-16 23:38:55–23:39:37 +02, exit 0: 5 + 56 + 7 = 68 tests, 0 failures/errors/skips. Testcontainers connected to Docker Engine during this run | PASS | This run proves tests now run; doesn't establish complete browser workflows |
| AUD-UNIT-02 | Frontend automated unit tests | `frontend/` | `npm --prefix frontend test -- --run`, 2026-12-16 23:39:45 +02, exit 0: 7/7 | PASS |
| AUD-WB-01 | Standalone reconstructed white-box suite | `white-box-assignment/` | `mvnw -B -ntp -f white-box-assignment/pom.xml test`, 2026-12-16 23:39:53–23:39:59 +02, exit 0: 93/93; JaCoCo regenerated in `white-box-assignment/target/site/jacoco/` | PASS (JUnit) | PIT not rerun in this session; generated untracked target artifacts are pre-existing/ignored and preserved |
| AUD-BB-01 | Deep black-box testing including browser E2E, boundary/state/error and persistence evidence | `docs/testing/BLACK_BOX_TEST_CASES.xlsx`, prior API summaries | Existing docs claim API checks; no browser-based suite/execution evidence inspected or captured in this session | NOT VERIFIED | Run repeatable browser E2E with application services available; expand per-case actual results and evidence |
| AUD-BUG-01 | Two genuine reproducible website defects or evidence none found after adequate testing | `docs/testing/BUG_REPORT.md` | Two confirmed in accessible scope: malformed-login API response (BUG-API-001) and login-page product branding (BUG-WEB-001), with separate failed Playwright witnesses and evidence | PARTIAL | Numerical target met locally; Jira bug registration is absent and authenticated workflows were inaccessible, so overall scope remains unverified |
| AUD-DOCKER-01 | Q-039..Q-044 Testcontainers database/HTTP suites | `services/database-integration-tests`, `*IntegrationTest` | Backend command above ran Docker-backed inventory HTTP/security and notification DB tests. `mvnw -B -ntp -pl services/database-integration-tests -am test`, 2026-12-16 23:41:07–23:41:18 +02, exit 0: 7/7 migration/database integration tests; Docker Engine and PostgreSQL 16.15 connected | PASS (these executed suites) | Confirm all six Q-039..44 mapping individually against assignment; prior blanket Docker 500 is stale for current environment |
| AUD-XRAY-01 | Import-ready Tests, Sets, Plans, Executions, Runs and relationships | `docs/testing/XRAY_IMPORT_PREPARATION.md` | Existing file is a 10-row markdown execution summary plus grouped blocked tests; lacks full preconditions, step sequences, test types, Xray entity files and relationships | NOT VERIFIED | Prepare package only after validating workbook rows and actual test evidence; no Jira key/access verified |
| AUD-AGILE-01 | Backlog, stories, sprint tasks, estimates, assignments, board evidence | Reports/packages and user assertion of six finalized people | No verifiable Jira backlog/board or six identities/IDs located in inspected artifacts | BLOCKED BY OWNER | Jira access/project key and source of truth for finalized team roster/identifiers |
| AUD-ACCESS-01 | Instructor can access/run system; public URL or clean local setup | `README.md`, `.env.example` | README documents Java/Maven, database, frontend setup at a high level; no public URL verified. `.env.example` describes separate DBs, while README says local runtime is not unified | NOT VERIFIED | Validate clean setup in isolated environment; document actual commands/migrations and non-secret test accounts; deployment needs owner credentials/approval if public access required |
| AUD-DELIVERY-01 | Preserve all prior work and provide coherent handoff | tracked docs + pre-existing untracked packages | No existing untracked files modified or deleted; see `AI_COLLABORATION.md` continuation entry | PASS |

## Final technical continuation correction — 2026-12-17

The historical rows above are retained, but their earlier counts/statuses are superseded for the current technical handoff:

- Backend reactor: **68/68 PASS**, including Docker/Testcontainers integration; dedicated database migration suite: **7/7 PASS**. The earlier Docker-blocked status is stale for these suites in this environment.
- Latest standalone reconstructed white-box suite: **94/94 PASS**; JaCoCo **203/203 branches**; PIT **188/191 killed**. See `WHITE_BOX_PATH_COVERAGE.md` for the distinction between branch and path coverage.
- Frontend Vitest: **7/7 PASS**; production build PASS. Playwright: **2 PASS, 8 SKIPPED** (authenticated tests require owner-supplied non-production credentials).
- Black-box source reconciliation was executed with `python scripts/validate-black-box-register.py`: 87 source/register IDs, zero duplicate/missing IDs, zero mismatches across title, exact acceptance wording, preconditions, numbered steps and expected results; all evidence paths resolve. Current statuses remain 79 PASS and 8 SKIPPED. This is suite-associated evidence, not a claim of manual replay of all 87 cases.
- Historical 2026-12-17 checkpoint (superseded): BUG-API-001 was the only confirmed issue at that time. The later UI reproduction confirmed BUG-WEB-001; the current two-defect accessible-scope result is recorded in `BUG_REPORT.md` and the current defect reconciliation below. Authenticated feature workflows remain unavailable. The 26 `UNMAPPED` cases require criterion-level IDs from the requirements owner.
- Exact final report and raw logs are indexed in `docs/testing/FINAL_TECHNICAL_HANDOFF.md` and `docs/testing/evidence/final-technical-handoff-20261217/`.


## Current reconciliation status — 2026-12-17

- The 26 black-box cases remain `UNMAPPED` at criterion level; source acceptance wording is preserved. The workbook contains no authoritative requirement-ID column. The requirement owner must provide or approve stable IDs and criterion mappings for `TC-UNIT-001..007`, `TC-UNIT-011..019`, and `TC-UNIT-025..034`.
- Existing test evidence: 79 suite-associated PASS and 8 authenticated E2E SKIPPED; not a claim that all 87 were individually manually rerun.
- The registered 26 unmapped cases all have source criteria and suite evidence; the missing item is authoritative traceability ID/ownership, not test execution.

## Current defect reconciliation — 2026-12-17

One new application defect is confirmed in accessible unauthenticated scope: BUG-API-001 (malformed JSON to public login returns 401 instead of 400). BUG-WEB-001 was withdrawn after the owner confirmed both Poshinki and Apex branding are acceptable; its former failing assertion was corrected and retained only as historical evidence. Authenticated workflows remain unavailable, so application-wide defect discovery is incomplete and the assignment's two-defect target is not met. No Jira Bug issue or attachment is claimed.


## Owner request for the 26 criterion-level mappings

The repository contains source acceptance text for each of `TC-UNIT-001..007`, `TC-UNIT-011..019`, and `TC-UNIT-025..034`, but no authoritative stable criterion IDs for these rows. Requirements owner: provide the approved requirement/acceptance-criterion ID for each row or a signed source document defining them. Existing wording must remain unchanged. Until then, all 26 remain UNMAPPED; no IDs are inferred from implementation or test names.
