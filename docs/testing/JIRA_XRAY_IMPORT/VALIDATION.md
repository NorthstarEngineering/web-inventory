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

## Revalidation and live Jira boundary — 2026-12-17

The validator was rerun for the current Apex Inventory V&V continuation and passed: 87 unique source IDs, 179 linked step records, and exactly one execution row per case; statuses are 79 PASS and 8 SKIPPED. An independent comparison to `BLACK_BOX_EXECUTION_REGISTER.csv` found no differences in IDs, summaries, preconditions, requirement IDs, source acceptance wording, or statuses.

All 87 priority cells are blank because the source did not assign priorities; all 87 Test Type values are `Generic`, which has not been accepted by a live Xray importer. Twenty-six requirement IDs remain `UNMAPPED`; the 61 mapped references use existing `APP-REQ-01..04` entries. These are normalized import-preparation files, not verified Xray import payloads. No test was executed through Xray and no Jira evidence was attached.

Earlier live UI recheck found SVNQ titled “Software V&V – nopCommerce QA” while the owner-confirmed application is Apex Inventory. That title is Jira project metadata; Apex remains the test target. The 2026-12-17 Edge re-audit below supersedes earlier statements about Xray not being installed: Xray Settings is visible, but its entity types are currently not configured for this project. The migration/indexing warning remains active; previous zero case-attachment/link results are provisional, and the parent page displays two image items in its Attachments section. See `../JIRA_MINI_QA_SPRINT_COMPLIANCE.md` for current Jira read-back and required admin action.


## Current Jira reconciliation — superseded by Edge re-audit 2026-12-17

The live project is SVNQ, titled `Software V&V – nopCommerce QA`; the owner-confirmed application under test is Apex Inventory. The title is recorded as metadata and is not used to change the test target. SVNQ-73 and the 87 case records were read in the signed-in Jira UI. The CSVs remain internally validated preparation data, not a verified live importer payload. No Jira or Xray records were changed.

## Edge Xray project-settings re-audit — 2026-12-17

The owner opened the Jira session in Edge InPrivate, where the signed-in project UI worked. Xray is installed/visible at the site level: the app exposes Xray Settings, Configure Project, Testing Board, Test Case Importer, and reporting pages. This does not mean Xray entities are enabled for SVNQ. In the live project Xray settings, Test, Precondition, Test Set, Test Plan, and Test Execution each show `Not configured`; the Work Types page says manual configuration is required and work types must be created in project configuration and mapped in Xray. Supported test types shown are Manual, Generic, and Cucumber. The project issue-type settings currently expose Task (including work type ID 10011), Story, Epic, Bug, and Subtask; ID 10011 is an ordinary Task, not an Xray Test. No Xray issue was created or imported.

Live issue review reconfirmed SVNQ-73 as a Task under SVNQ-42, with source cases SVNQ-74..160 and existing management subtasks. They remain under the Task rather than Stories. The page's post-migration indexing warning remains active; its two parent image items are visible, so missing per-case attachment results remain provisional. No status, relationship, history, evidence, or other Jira record was changed.

Required project-admin action: add the Xray work types for Test, Test Set, Test Plan, and Test Execution (and Precondition if needed) in SVNQ project settings, then map each in Xray Settings → Work Types and save. The project is not yet configured for Xray import/execution. The owner should explicitly confirm SVNQ as the Apex Inventory destination; otherwise provide the authorized project key. After configuration, verify the approved importer fields/permissions and reconcile by stable source IDs without replacing existing records.
