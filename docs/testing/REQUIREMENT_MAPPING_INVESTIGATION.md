# Requirement Mapping Investigation — Apex Inventory

Date: 2026-12-17  
Task: Q-REQ-01  
Scope: 26 black-box unit cases previously marked UNMAPPED in the Northstar Apex Inventory register.

## Result

No authoritative criterion-level requirement IDs were found for the 26 cases. Repository sources preserve the source acceptance wording and point to associated suite evidence, but the authoritative requirements workbook does not define IDs for each of these criteria. Therefore, all 26 remain **UNMAPPED**; this audit does not infer IDs from implementation or test names.

The project’s existing high-level IDs `APP-REQ-01..04` and `WB-REQ-01..05` exist in `docs/testing/REQUIREMENTS_TRACEABILITY_MATRIX.xlsx`, but the existing matrix scope does not support assigning those IDs to these 26 branch, inventory, movement, reporting, and user-administration criteria. `MASTER_REQUIREMENTS_TRACEABILITY.md` explicitly identifies the lack of criterion-level IDs. Source wording remains unchanged in `BLACK_BOX_EXECUTION_REGISTER.csv`.

## Search performed

- `rg -n "TC-UNIT-...|APP-REQ|Requirement|Acceptance Criteria" docs services frontend` — searched source case IDs and requirement vocabulary across implementation and project docs.
- `rg --files docs | rg -i "requirement|traceab|\\.xlsx?$|\\.docx?$|assignment"` and `rg --files | rg -i "\\.xlsx?$|requirements.*\\.md$|project.*requirements"` — located requirement workbooks/matrices and copied assignment material.
- Read `docs/testing/MASTER_REQUIREMENTS_TRACEABILITY.md` and its current source-ID reconciliation.
- Read the 26 matching rows from `docs/testing/BLACK_BOX_EXECUTION_REGISTER.csv`.
- `git log --all --oneline -- docs/testing/MASTER_REQUIREMENTS_TRACEABILITY.md` — checked relevant tracked history; no older criterion-level source was identified in the reviewed history.

## Case-by-case authoritative ID audit

| Test cases | Existing register ID value | Finding |
|---|---|---|
| `TC-UNIT-001`–`TC-UNIT-007` | `UNMAPPED` | Source acceptance wording exists (authentication/RSA); no criterion-level authoritative IDs found. |
| `TC-UNIT-011`–`TC-UNIT-019` | `UNMAPPED` | Source acceptance wording exists (database configuration, branches, assignments/access); no criterion-level authoritative IDs found. |
| `TC-UNIT-025`–`TC-UNIT-034` | `UNMAPPED` | Source acceptance wording exists (stock/outbox/reporting/user administration); no criterion-level authoritative IDs found. |

The exact criterion wording and case-by-case source details are preserved in `docs/testing/BLACK_BOX_EXECUTION_REGISTER.csv`; this report does not duplicate or rewrite them. The source test-case workbook is `docs/testing/BLACK_BOX_TEST_CASES.xlsx`; the high-level matrix is `docs/testing/REQUIREMENTS_TRACEABILITY_MATRIX.xlsx`.

## Required owner action

The requirements owner must provide or approve a source document/table that assigns stable criterion IDs to these 26 existing acceptance criteria, or confirm that the source criteria intentionally have no IDs and approve a traceability convention. Until then, preserve `UNMAPPED` and do not change the source acceptance wording. Existing suite execution evidence does not itself establish authoritative requirement traceability.
