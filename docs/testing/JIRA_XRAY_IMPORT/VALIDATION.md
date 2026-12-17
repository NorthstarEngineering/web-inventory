# Xray preparation validation — 2026-12-17

## Validated data consistency

- All three CSVs are UTF-8 with BOM, comma-delimited, and parse with Python's standard `csv` reader.
- `tests.csv`: 87 rows, 87 distinct source test IDs; all rows have ID, summary, generic test type, preconditions, requirement/acceptance text, status and blocker column. Priority is blank because the source workbook supplies no priority values; no priority was invented.
- `test-steps.csv`: 179 numbered step rows, with every test ID resolving to one of the 87 tests. Source steps were split using sequential numbered prefixes; overall source expected result is repeated for each step because the workbook has no step-specific expected-results column.
- `execution-results.csv`: exactly one row for each of the 87 IDs, all IDs resolve to the test list; current outcomes are 79 PASS and 8 SKIPPED. E2E blocker is retained separately and SKIPPED is not converted to PASS.
- Requirement text is copied from the black-box source. `APP-REQ-*` links are conservative mappings to existing high-level IDs. 26 unit cases use `UNMAPPED` because no narrower existing application requirement ID supports them. No defect links are fabricated.

## Importer compatibility limitation

These are normalized, internally validated CSVs; they are **not verified against the actual Xray importer configuration**. The site/deployment version, importer mode/template, Jira project key, required issue type/fields, Test Repository path rules, Test Set/Plan/Execution keys and relationship conventions were not available. `Test Type=Generic` is descriptive data, not a claim that the target importer accepts that value. Do not import until the owner confirms the Jira project and provides the Xray import template/schema. A previous handover reports a Jira-native fallback register under `SVNQ-73`; this repository did not contain a record proving its current status. No Xray Test, Test Set, Test Plan, Test Execution, or Test Run entity was independently verified. No Jira changes were made in this phase.

## Reproduce validation

From repository root:

```powershell
python scripts/validate-xray-package.py
```

The validator checks CSV encodings and headers, row counts, duplicate IDs, case/step/execution references, valid status vocabulary, and evidence paths. It does not connect to Jira.


## Current Jira reconciliation — 2026-12-17

A previous project handover reports Jira-native fallback register issue `SVNQ-73`. Its current live status was not independently verified. During this phase, the available connected Jira UI opened a separate `Software V&V – nopCommerce QA` project, not an established Northstar/Restaurant Inventory target, so it was not treated as project evidence. No Jira or Xray changes were made. The normalized CSV files remain internal-preparation data and are not verified against a live importer.
