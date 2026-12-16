# MASTER_REQUIREMENTS_TRACEABILITY.md

| Req ID | Source | Required Outcome | Task ID | Status | Evidence |
|---|---|---|---|---|---|
| `REQ-WB-01` | Instructor-approved substitution | White-box analysis on real app methods (CFG, V(G), Basis Paths, MC/DC, Data-Flow) | `Q-013..Q-030` | `DONE` | `docs/testing/WHITE_BOX_TESTING_REPORT.md`, `docs/testing/diagrams/cfg/*.png` |
| `REQ-BB-01` | `Apex_Inventory_Test_Execution_Report.xlsx` | 87 black-box cases audited & traced | `Q-031..Q-038` | `DONE` | `docs/testing/BLACK_BOX_TEST_CASES.xlsx` |
| `REQ-UNIT-01` | `services/`, `frontend/` | Runnable backend (34/34 + 5/5) & frontend (7/7) unit tests | `Q-050..Q-055` | `DONE` | `TESTING_COMPLETION_PACKAGE/07_EXECUTION_EVIDENCE/` |
| `REQ-E2E-01` | Local `:5173` -> `:8080` -> `:5432` | Live login, JWT, `/branches`, `/auth/me` | `Q-045..Q-049` | `DONE` | `docs/testing/E2E_TESTING_REPORT.md` |
| `REQ-INT-01` | `services/database-integration-tests`, `*IntegrationTest` | Testcontainers / Docker integration suites | `Q-039..Q-044` | `BLOCKED` | `docs/testing/INTEGRATION_TESTING_REPORT.md` (Docker 500 error) |
| `REQ-PKG-01` | Final submission | `FINAL_TESTING_SUBMISSION.zip` + SHA-256 manifest | `Q-070..Q-085` | `DONE` | `FINAL_TESTING_SUBMISSION.zip` |
