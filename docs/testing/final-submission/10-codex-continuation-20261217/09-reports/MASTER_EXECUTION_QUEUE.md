# MASTER_EXECUTION_QUEUE.md

## 1. Project Baseline & Git History
- **Branch:** `test/complete-app-verification`
- **Preserved Commits:** `5ce9068`, `434a70f`, `b2a8e2b`, `814a191`, `9edc2ea` (latest: `9edc2ea79bbd69fcdfd66e66e4d48e2c9bc06c87`, local-only, not pushed to GitHub)
- **Existing Package:** `FINAL_TESTING_SUBMISSION.zip` (synchronized with `9edc2ea`)

## 2. Completed & Verified Tasks (`DONE` — Protected, Never Repeat)
| Task ID | Original Requirement | Implementation & Verification | Evidence Path | Commit |
|---|---|---|---|---|
| `Q-001..Q-006` | Git baseline, queue, collaboration log | Verified branch & commits | `docs/testing/EXECUTION_QUEUE.md` | `b2a8e2b` |
| `Q-007..Q-012` | App & DB architecture audit (ADR-010) | Verified `inventory_db` on `127.0.0.1:5432` | `docs/testing/INTEGRATION_TESTING_REPORT.md` | `b2a8e2b` |
| `Q-013..Q-021` | Real-app white-box analysis | 5 methods, V(G), basis paths, MC/DC, data-flow | `docs/testing/WHITE_BOX_TESTING_REPORT.md` | `434a70f` |
| `Q-022..Q-030` | Mermaid CFGs & PNG rendering | 5 `.mmd` + 5 `.png` via `mmdc.ps1` | `docs/testing/diagrams/DIAGRAM_INDEX.md` | `434a70f` |
| `Q-031..Q-038` | Black-box testing & workbook | 87 cases audited & preserved | `docs/testing/BLACK_BOX_TEST_CASES.xlsx` | `b2a8e2b` |
| `Q-045..Q-049` | Live local API & E2E checks | 5/5 live checks passed (`:5173`->`:8080`->`:5432`) | `docs/testing/E2E_TESTING_REPORT.md` | `b2a8e2b` |
| `Q-050..Q-055` | Backend (34/34), `database-support` (5/5), Frontend (7/7) | All runnable unit suites passed | `TESTING_COMPLETION_PACKAGE/07_EXECUTION_EVIDENCE/` | `5ce9068` |
| `Q-056..Q-062` | Defects, traceability, gap analysis | 11 historical fixed defects; 0 new; traceability | `docs/testing/BUGS.md`, `REQUIREMENTS_TRACEABILITY_MATRIX.xlsx` | `b2a8e2b` |
| `Q-070..Q-085` | Final reports, ZIP, SHA-256, Git commits | Verified `FINAL_TESTING_SUBMISSION.zip` | `FINAL_TESTING_SUBMISSION.zip` | `6948846` |
| `Q-086` | Local in-app notification system | Implemented `NotificationRepository`, `NotificationController`, `NotificationControllerTest` (3/3), Vite proxy `:8080`, live `PATCH /api/notifications/read-all` (`updated=8`) | `services/inventory-service/src/main/java/com/apex/inventory/notification/` | `HEAD` |

## 3. Remaining Active Tasks (Codex continuation, 2026-12-16)
| Task ID | Description | Status | Evidence / Next action |
|---|---|---|---|
| CONT-01 | Verify current git identity, reports and executable suites | COMPLETED | Checkout/branch/HEAD verified; Maven 68 tests + frontend 7 + standalone JUnit 93 passed in this session (see `AI_COLLABORATION.md`) |
| CONT-02 | Expand requirement traceability to reflect actual deliverables and gaps | COMPLETED | `MASTER_REQUIREMENTS_TRACEABILITY.md`; original six-row table preserved as historical scope and limitations recorded |
| CONT-03 | Validate Xray preparation data completeness | COMPLETED | `XRAY_IMPORT_PREPARATION.md`; identified that existing table is execution summary, not import-ready Xray entities |
| CONT-04 | Investigate owner-provided Northstar remote discrepancy | BLOCKED BY OWNER | `origin` points to Digital Egyptian repo; `web-inventory` remote matches Northstar. Do not change remote configuration without owner instruction |
| CONT-05 | Browser E2E and bug discovery | PARTIAL | Eight individual Playwright tests prepared for TC-E2E-001..008; current run: 8 SKIPPED for missing E2E_EMAIL/E2E_PASSWORD; separate invalid-login browser test PASS. No new defects confirmed; two-bug requirement not verified |
| CONT-06 | Reconcile and execute 87 black-box cases | COMPLETED WITH SKIPPED CASES | `BLACK_BOX_EXECUTION_REGISTER.csv`: 87 unique IDs; 79 suite-backed PASS, 8 SKIPPED (BLOCKED BY OWNER prerequisite); exact wording, steps, current results, requirement mapping/evidence recorded |
| CONT-07 | Docker/Testcontainers Q-039..Q-044 | COMPLETED | Docker 29.8 healthy; backend (68) and dedicated database integration (7) suites passed; current report supersedes historical Docker error |
| CONT-08 | White-box JUnit/JaCoCo/PIT audit | COMPLETED | 93/93 JUnit; 204/205 branches; 189/192 PIT, all three survivors analyzed as equivalent with reasoning in `WHITE_BOX_TESTING_REPORT.md` |
| CONT-09 | Xray CSV preparation | PREPARED / IMPORT BLOCKED | `docs/testing/JIRA_XRAY_IMPORT/`; 87 tests, 179 numbered steps, 87 results internally validated by `scripts/validate-xray-package.py`; actual importer schema/project not confirmed |
| CONT-10 | Scrum/team reconciliation | BLOCKED BY OWNER | Existing DOCX lists nine distinct named people, conflicting with prior six-member formation instruction; owner must identify authoritative six and Jira IDs. No board export/evidence |
| CONT-11 | Local reproducibility guide | COMPLETED WITH OWNER BLOCKER | `JUNIT_SETUP_GUIDE.md`; test commands verified. Authenticated web E2E requires a provisioned non-production UI account |
| CONT-12 | Final submission organization | COMPLETED (provisional) | `docs/testing/final-submission/` has required folder structure and reviewed artifacts; evidence pointers revalidated after packaging |
| CONT-13 | Map cases to authoritative requirement IDs | PARTIAL | Existing workbook has APP-REQ-01..04 and WB-REQ-01..05. Register maps 61 cases; 26 unit criteria are UNMAPPED because no specific existing application requirement ID supports them |
| CONT-14 | Public instructor access/deployment | NOT VERIFIED | No deployment URL evidence; local setup described in README and JUNIT_SETUP_GUIDE |

## 4. Blocked Tasks (`BLOCKED`)
| Task ID | Description | Exact Blocker | Evidence |
|---|---|---|---|
| `TC-E2E-001..008` | Full data-mutating browser workflows | Verified non-production test account/password is not documented; default sample account rejected HTTP 401. Do not provision/reset credentials without a verified owner-approved account. | `docs/testing/E2E_TESTING_REPORT.md`; `docs/testing/BLACK_BOX_EXECUTION_REGISTER.csv` |

Historical Q-039..Q-044 Docker 500 blocker is superseded by current successful Docker-backed test runs recorded above. Other owner blockers: authenticated browser E2E needs a verified non-production UI test account/password (`E2E_EMAIL`/`E2E_PASSWORD`); Jira/Xray requires project identity and importer confirmation; Scrum reconciliation requires authoritative roster and assignments.
