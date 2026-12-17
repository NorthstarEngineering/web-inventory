# TESTING_GAP_ANALYSIS.md

| Area | Status | Notes |
|---|---|---|
| Real App White-Box CFGs & Analysis | `VERIFIED` | 5 CFGs rendered via `mmdc.ps1`, V(G), Basis Paths, MC/DC, Data-Flow in `WHITE_BOX_TESTING_REPORT.md` |
| Backend Unit Tests (`inventory-service`, `database-support`) | `VERIFIED` | 34/34 + 5/5 passed |
| Frontend Vitest (`frontend/`) | `VERIFIED` | 7/7 passed |
| Live Local API & E2E (`:5173` -> `:8080` -> `:5432`) | `VERIFIED` | 5/5 live checks passed |
| Black-Box Catalogue & Traceability | `VERIFIED` | `BLACK_BOX_TEST_CASES.xlsx` (87 cases) & `REQUIREMENTS_TRACEABILITY_MATRIX.xlsx` |
| Testcontainers / Docker Integration | `BLOCKED` | Docker Desktop Linux Engine `500 Internal Server Error` |
