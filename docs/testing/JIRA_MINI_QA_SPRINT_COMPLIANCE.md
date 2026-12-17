# Jira Mini QA Sprint Compliance Audit

**Audit date:** 2026-12-17
**Project inspected:** SVNQ — Software V&V – nopCommerce QA
**Jira site:** <https://validation-verification-testing.atlassian.net>
**Result:** **NOT COMPLIANT / BLOCKED**. Live Jira was inspected, but the required hierarchy, per-case template, actual website executions, and screenshot attachments were not completed. No Jira entities were modified during this audit.

## Live facts observed

- `SVNQ-73` is a Jira **Task**, parented to Epic `SVNQ-42` (“Defect Management, Traceability & Final Submission”). Its description explicitly calls it a Jira-native fallback, not an Xray import, and says Xray issue types/actions are unavailable.
- The `SVNQ-73` child list showed 92 subtasks: the 87 source cases `SVNQ-74`–`SVNQ-160`, plus management records `SVNQ-161`–`SVNQ-165`. The UI progress indicator displayed value 84 and text “90% Done”; `SVNQ-164` was In Progress. The progress value and percentage label were recorded as shown, without inferring a child count from either. The user-referenced cases `SVNQ-153`–`SVNQ-160` were To Do.
- The parent comment reports 79 PASS and 8 SKIPPED based on the repository register and says the eight authenticated browser cases were not passed. These figures are a prior Jira comment, not a fresh 87-case live execution.
- `SVNQ-74` (`TC-DBSUP-001`) is a Subtask of `SVNQ-73`, assigned to Omar Abdelazez, status Done. Its description contains source case ID, generic test type, precondition, `APP-REQ-01`, criterion text, PASS, an actual-result statement, a local Surefire XML path, and numbered steps. It does not explicitly provide all mandatory fields: exact test data, numbered tester identity field, browser/environment, execution date, screenshot evidence field, and investigation notes. The evidence path is a unit-test report, not proof of a live nopCommerce browser execution. Attachment content was not independently verified.
- Jira displayed a post-migration warning that for up to 12 hours issue searches, reports, attachments, and some filters may omit data. This limits the completeness of a live audit.
- The observed records are derived from Northstar Web Inventory / Apex Inventory test material (for example, database-support and Inventory API workflows). The target Jira project is named for nopCommerce. Equivalence to actual nopCommerce website requirements and execution was not established.
- The visible test-case assignees were Omar Abdelazez. This does not establish the complete student roster or the actual responsible tester for every case. No roster with verified Jira account IDs was available in the inspected records.

### Sample template audit: `SVNQ-74` / `TC-DBSUP-001`

| # | Mandatory field | Observed state |
|---:|---|---|
| 1 | Test Case ID | Present: `TC-DBSUP-001` |
| 2 | Parent User Story | Missing: parent is Task `SVNQ-73` |
| 3 | Test Case Title | Present in issue summary |
| 4 | Requirement / Acceptance Criterion | Present as `APP-REQ-01` and criterion text; application-to-nopCommerce applicability not established |
| 5 | Preconditions | Present (`DatabaseTargetTest`), but it appears to name a test class rather than state setup |
| 6 | Exact Test Data | Missing |
| 7 | Numbered Test Steps | Present: two numbered steps |
| 8 | Expected Result | Present for both steps |
| 9 | Testing Technique | Incomplete: `Generic` is not an identified valid/invalid, EP, or BVA design |
| 10 | Tester | Missing as an explicit field; assignee is Omar Abdelazez |
| 11 | Actual Result | Present: database-support suite passed 5/5; this is not a fresh Jira website run |
| 12 | Status | Present: PASS and Jira status Done, supported by the stated local suite evidence only |
| 13 | Evidence (screenshot) | Screenshot field not present; attached image content/relevance not independently verified |
| 14 | Browser / Environment | Missing as an explicit field |
| 15 | Execution Date | Missing as an explicit field |
| 16 | Notes / Investigation | No explicit field observed |

## Compliance table

| Requirement | Evidence observed | Status |
|---|---|---|
| Correct Jira project / current records | SVNQ project breadcrumb, Epic `SVNQ-42`, Task `SVNQ-73`, child list | **PARTIAL** — project opened, but post-migration warning limits completeness |
| One meaningful User Story per student | No authoritative roster or Jira account IDs verified; `SVNQ-73` is a Task under an Epic | **BLOCKED** — owner must confirm roster and actual student accounts |
| At least three relevant test-case subtasks per User Story | 87 source cases are children of Task `SVNQ-73`, not Stories | **FAIL** — existing parent hierarchy does not satisfy the requested structure |
| Re-parent existing test cases without losing history | Child `SVNQ-74` confirms current parent `SVNQ-73`; no story mapping is authorized by source requirements | **BLOCKED** — correct story mapping/roster must be established first |
| Fields 1–10 complete on all cases | `SVNQ-74` sample is missing explicit exact test data and tester; full 87-item field audit unavailable without an integration | **FAIL / NOT VERIFIED** |
| Fields 11–16 complete after execution | Sample has PASS and local test evidence but lacks explicit environment/date/screenshot/notes fields; eight cases remain To Do | **FAIL / NOT VERIFIED** |
| All cases executed on nopCommerce with actual result | Existing comment describes source-suite statuses; no live nopCommerce run was performed or evidenced | **NOT VERIFIED** — target site/test data access and authenticated authorization required |
| Screenshot attached to each executed subtask | Attachments for `SVNQ-74` were not verified as relevant result screenshots; 87-issue attachment audit not completed | **NOT VERIFIED** |
| Bugs linked to both test case and story | No confirmed live defect/test/story relationship was verified in this audit | **NOT VERIFIED** — do not create speculative bugs |
| Stories have specific, testable acceptance criteria | No User Story records were audited/confirmed | **BLOCKED** — must be based on verified roster and observed nopCommerce behavior |
| Statuses and assignees accurate | `SVNQ-74` is Done/PASS; cases 153–160 To Do; visible issue assignment is Omar | **PARTIAL** — authenticated cases correctly remain unexecuted; complete roster/status audit blocked |
| Xray entities | `SVNQ-73` explicitly documents native Task/Subtask fallback | **NOT APPLICABLE / LIMITATION** — no Xray import claimed |

## Changes and execution

- Read-only inspection only; no Jira issues, fields, hierarchy, statuses, attachments, comments, assignees, or stories were changed.
- No website tests or screenshots were produced by this phase. The local application test results must not be represented as nopCommerce browser execution.
- No Jira API/connector is currently connected in the session. The available Jira browser allowed inspection but not a reliable bulk issue audit/update workflow. Atlassian connector is available to connect; live migration warning remains relevant even with an API.
- No source evidence authorizes selection of one story per student, test-to-story allocation, acceptance criteria for nopCommerce, or editing/importing test data into Jira. The 26 unmapped Northstar requirements remain unmapped.

## Owner inputs required to resume

1. Connect the Atlassian Jira integration for an auditable read/write issue workflow.
2. Confirm the authoritative student roster and Jira account IDs, including who is responsible for each test.
3. Confirm whether SVNQ/nopCommerce or the Northstar Apex Inventory application is the intended subject of this sprint; provide the correct test URL and environment if nopCommerce.
4. Provide or approve story-level requirements/acceptance criteria and a case-to-story allocation, especially where current cases are Apex Inventory technical tests.
5. Provide authorized non-production test accounts and test-data/reset approval for authenticated workflows; do not put passwords in Jira.
6. After migration indexing settles, repeat the live issue/attachment audit; preserve the eight unauthenticated cases as blocked until credentials are authorized.

## Reproducibility

Observed records can be reopened at `https://validation-verification-testing.atlassian.net/browse/SVNQ-73` and `/browse/SVNQ-74`. The remaining 87-item field, attachment, issue-link, and story audit is **not independently reproducible from this session** because no Atlassian connector is connected and Jira reported migration indexing in progress.
