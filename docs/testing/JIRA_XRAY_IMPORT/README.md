# Xray preparation package

`tests.csv` contains 87 source test IDs, summaries, preconditions, existing-matrix requirement mappings where supported, preserved source acceptance text, and status; `test-steps.csv` contains 179 linked numbered steps; `execution-results.csv` contains one current status and evidence pointer per case. Run `python scripts/validate-xray-package.py` for internal validation. Blank priority is intentional because the source workbook has no priority field. Test Sets/Plans/Executions/Run entities and Jira requirement/defect links are not included: the Jira project identity and Xray import schema/access have not been confirmed, and no Xray entities were independently verified; a previous handover reports Jira-native fallback issue `SVNQ-73`, whose current live status is unverified. Obtain project confirmation and map these normalized CSVs to the site's supported Xray importer before import.


## Current Jira reconciliation — 2026-12-17

A previous project handover reports Jira-native fallback register issue `SVNQ-73`. Its current live status was not independently verified. During this phase, the available connected Jira UI opened a separate `Software V&V – nopCommerce QA` project, not an established Northstar/Restaurant Inventory target, so it was not treated as project evidence. No Jira or Xray changes were made. The normalized CSV files remain internal-preparation data and are not verified against a live importer.
