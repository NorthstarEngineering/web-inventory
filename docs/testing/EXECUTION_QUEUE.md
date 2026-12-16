# EXECUTION_QUEUE.md

| Task ID | Priority | Description | Status | Evidence / Output |
|---|---|---|---|---|
| Q-001..Q-006 | P0 | Git state, baseline, `EXECUTION_QUEUE.md`, `AI_COLLABORATION.md` | `VERIFIED` | Branch `test/complete-app-verification`, commits `5ce9068`, `434a70f`, `b2a8e2b`, `814a191` |
| Q-007..Q-012 | P0 | App & DB architecture audit (ADR-010 single `inventory_db` + `notification` schema) | `VERIFIED` | `inventory_db` on `127.0.0.1:5432` |
| Q-013..Q-021 | P0 | Real app white-box analysis (CFG, V(G), Basis Paths, MC/DC, Data-Flow) | `VERIFIED` | `docs/testing/WHITE_BOX_TESTING_REPORT.md` |
| Q-022..Q-030 | P0 | Mermaid CFGs & rendering via `mmdc.ps1` | `VERIFIED` | `docs/testing/diagrams/cfg/*.mmd` & `*.png` (5/5 rendered) |
| Q-031..Q-038 | P1 | Black-box testing & `BLACK_BOX_TEST_CASES.xlsx` | `VERIFIED` | `docs/testing/BLACK_BOX_TEST_CASES.xlsx` (87 cases) |
| Q-039..Q-044 | P1 | Integration testing (live `:5173`/`:8080`/`:5432` verified; Testcontainers `BLOCKED`) | `BLOCKED` | `docs/testing/INTEGRATION_TESTING_REPORT.md` (Docker 500 error) |
| Q-045..Q-049 | P1 | Live E2E testing (`:5173` -> `:8080` -> `:5432`) | `VERIFIED` | `docs/testing/E2E_TESTING_REPORT.md` (5/5 live checks passed) |
| Q-050..Q-055 | P1 | Backend (34/34), Frontend (7/7), `database-support` (5/5) | `VERIFIED` | Raw logs in `TESTING_COMPLETION_PACKAGE/07_EXECUTION_EVIDENCE/` |
| Q-056..Q-062 | P1 | `BUGS.md`, `REQUIREMENTS_TRACEABILITY_MATRIX.xlsx`, `TESTING_GAP_ANALYSIS.md` | `VERIFIED` | `docs/testing/` |
| Q-070..Q-081 | P1 | Final reports, `artifacts/final-testing-submission/`, `FINAL_TESTING_SUBMISSION.zip` | `VERIFIED` | `FINAL_TESTING_SUBMISSION.zip` |
| Q-082..Q-085 | P0 | Final regression & commit on `test/complete-app-verification` | `VERIFIED` | `git log -1` (no push) |
