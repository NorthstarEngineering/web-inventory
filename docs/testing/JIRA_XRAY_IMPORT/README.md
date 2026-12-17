# Xray preparation package

`tests.csv` contains 87 source test IDs, summaries, preconditions, existing-matrix requirement mappings where supported, preserved source acceptance text, and status; `test-steps.csv` contains 179 linked numbered steps; `execution-results.csv` contains one current status and evidence pointer per case. Run `python scripts/validate-xray-package.py` for internal validation. Blank priority is intentional because the source workbook has no priority field. Test Sets/Plans/Executions/Run entities and Jira requirement/defect links are not included: the Jira project identity and Xray import schema/access have not been confirmed, and no Xray entities were independently verified; a previous handover reports Jira-native fallback issue `SVNQ-73`, whose current live status is unverified. Obtain project confirmation and map these normalized CSVs to the site's supported Xray importer before import.


## Current Jira reconciliation — 2026-12-17

A previous project handover reports Jira-native fallback register issue `SVNQ-73`. Its current live status was not independently verified. During this phase, the available connected Jira UI opened a separate `Software V&V – nopCommerce QA` project, not an established Northstar/Restaurant Inventory target, so it was not treated as project evidence. No Jira or Xray changes were made. The normalized CSV files remain internal-preparation data and are not verified against a live importer.

## Jira mini QA sprint audit — 2026-12-17 06:37 UTC

Live Jira UI inspection at SVNQ-73 and SVNQ-74 established that SVNQ-73 is a Task under Epic SVNQ-42 and holds the 87 source cases as subtasks, along with five management subtasks. The page showed 84/92 children Done; SVNQ-164 was In Progress; TC-E2E-001..008 (SVNQ-153..160) were To Do. A parent comment reports 79 PASS and 8 SKIPPED from repository register data, not a fresh live nopCommerce execution. Sample SVNQ-74 lacks explicit fields required by the new 16-field template and references local Surefire evidence. A migration banner warned that Jira search, reports, attachments and some filters could be incomplete for up to 12 hours.

No Jira changes were made. Compliance is NOT COMPLIANT / BLOCKED: the requested story hierarchy and per-student roster/story mapping are unverified; mandatory test fields and relevant screenshot attachments are not established; the source cases concern Northstar/Apex Inventory and their applicability to nopCommerce was not demonstrated; and no authorized non-production website execution was evidenced. See `../JIRA_MINI_QA_SPRINT_COMPLIANCE.md`. The Atlassian connector is not connected; a connection is needed for a comprehensive auditable bulk update. No Xray import is claimed.

## Jira live-state correction — 2026-12-17

The earlier notes above that said SVNQ-73 was unverified are superseded by `JIRA_MINI_QA_SPRINT_COMPLIANCE.md`: live UI access confirmed SVNQ-73 and sample SVNQ-74. This was a read-only audit. The observed Jira hierarchy is noncompliant with story-parenting; the sample test description is incomplete for the newly mandated 16-field template. Do not use the 79 PASS comment as proof of live nopCommerce execution. The audit was limited by Jira's migration warning and the absence of a connected Atlassian connector.

## Current Jira/Xray recheck — 2026-12-17

The owner-confirmed application under test is Apex Inventory. The live SVNQ project title remains “Software V&V – nopCommerce QA”; this is a Jira project-title/configuration mismatch, not a change to the test target. SVNQ-73 currently displays as a Jira Task beneath SVNQ-42 and its description explicitly states that Xray Test issue types and Xray API actions are unavailable. The owner has not separately confirmed SVNQ as the authorized Jira destination for Apex Inventory.

The live SVNQ-73 page shows 92 child issues: the 87 source cases SVNQ-74..160 and five management subtasks. Its visible records and existing comment 10065 retain the native fallback distinction; no Xray Test, Test Set, Test Plan, Test Execution, or Test Run is claimed. The parent Attachments section currently renders two image items. The previous case attachment/link query returned zero, but the Jira migration warning is still visible and says attachment/search results may be incomplete; case-level absence must be rechecked after indexing settles.

`python scripts/validate-xray-package.py` passes: 87 unique tests, 179 linked steps, 87 result rows (79 PASS, 8 SKIPPED). A source-register comparison found zero mismatches in IDs, summaries, preconditions, requirement IDs, copied acceptance wording, and status. Priority remains blank (not present in the source), Test Type is Generic, and importer compatibility is not established. Twenty-six case requirements remain UNMAPPED. No Jira updates or Xray executions were made.

**Blocked admin/owner action:** confirm SVNQ as Apex Inventory’s Jira destination (or name the correct project); have a Jira admin enable/configure Xray Test/Test Set/Test Plan/Test Execution types and permissions, and provide the supported importer/API schema and authorized operation. Do not represent native Tasks/Subtasks as Xray.
