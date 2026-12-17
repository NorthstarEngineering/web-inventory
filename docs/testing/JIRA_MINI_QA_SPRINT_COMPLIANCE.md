# Jira Mini QA Sprint Compliance Audit

**Audit date:** 2026-12-17
**Project inspected:** SVNQ — Software V&V – nopCommerce QA
**Jira site:** <https://validation-verification-testing.atlassian.net>
**Result:** **NOT COMPLIANT / BLOCKED**. Live Jira records were audited through the connected Atlassian connector. No test-case fields, hierarchy, statuses, assignees, bugs, or attachments were changed. An audit comment was added to `SVNQ-73` (comment `10065`).

## Live facts observed

- `SVNQ-73` is a Jira **Task**, parented to Epic `SVNQ-42` (“Defect Management, Traceability & Final Submission”). Its description explicitly calls it a Jira-native fallback, not an Xray import, and says Xray issue types/actions are unavailable.
- The `SVNQ-73` child list showed 92 subtasks: the 87 source cases `SVNQ-74`–`SVNQ-160`, plus management records `SVNQ-161`–`SVNQ-165`. The UI progress indicator displayed value 84 and text “90% Done”; `SVNQ-164` was In Progress. The progress value and percentage label were recorded as shown, without inferring a child count from either. The user-referenced cases `SVNQ-153`–`SVNQ-160` were To Do.
- The parent comment reports 79 PASS and 8 SKIPPED based on the repository register and says the eight authenticated browser cases were not passed. These figures are a prior Jira comment, not a fresh 87-case live execution.
- `SVNQ-74` (`TC-DBSUP-001`) is a Subtask of `SVNQ-73`, assigned to Omar Abdelazez, status Done. Its description has all 16 field labels, but several values do not meet the template: Parent User Story is N/A, test data is an action rather than concrete values, Tester is an automated runner rather than a named responsible person, screenshot says not recorded, environment names a unit test class, and execution date is not recorded. The reported PASS evidence is a local Surefire report, not a live nopCommerce browser execution.
- Jira displayed a post-migration warning that for up to 12 hours issue searches, reports, attachments, and some filters may omit data. This limits the completeness of a live audit.
- The observed records are derived from Northstar Web Inventory / Apex Inventory test material (for example, database-support and Inventory API workflows). The target Jira project is named for nopCommerce. Equivalence to actual nopCommerce website requirements and execution was not established.
- All 87 test-case subtasks are assigned to Omar Abdelazez, but their Tester field says the automated runner; this does not identify a responsible human tester. The 11 current epic/workstream-linked stories show six distinct assignees: Menna nour, Radwa Hesham Abdelrahem, Omar Abdelazez, Youstina Emad, Takwa Hawary, and Michael Kasban.

### Sample template audit: `SVNQ-74` / `TC-DBSUP-001`

| # | Mandatory field | Observed state |
|---:|---|---|
| 1 | Test Case ID | Present: `TC-DBSUP-001` |
| 2 | Parent User Story | Label present; value is N/A because parent is Task `SVNQ-73` |
| 3 | Test Case Title | Present in issue summary |
| 4 | Requirement / Acceptance Criterion | Present as `APP-REQ-01` and criterion text; application-to-nopCommerce applicability not established |
| 5 | Preconditions | Present (`DatabaseTargetTest`), but it appears to name a test class rather than state setup |
| 6 | Exact Test Data | Label present; value describes actions but has no concrete input values |
| 7 | Numbered Test Steps | Present: two numbered steps |
| 8 | Expected Result | Present for both steps |
| 9 | Testing Technique | Present as `Unit/component`; no valid/invalid partition or boundary is identified |
| 10 | Tester | Label present; value is automated test runner, not a responsible human tester |
| 11 | Actual Result | Present: database-support suite passed 5/5; this is not a fresh Jira website run |
| 12 | Status | Present: PASS and Jira status Done, supported by the stated local suite evidence only |
| 13 | Evidence (screenshot) | Label present; value says screenshot not recorded; connector returned no attachment for this case |
| 14 | Browser / Environment | Label present; value is `DatabaseTargetTest`, not a browser/environment description |
| 15 | Execution Date | Label present; value says not recorded in source |
| 16 | Notes / Investigation | Label present; value is blank |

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

- Read-only issue inspection; no Jira issue fields, hierarchy, statuses, attachments, assignees, or stories were changed. A compliance audit comment (10065) was added to `SVNQ-73` and read back successfully.
- No website tests or screenshots were produced by this phase. The local application test results must not be represented as nopCommerce browser execution.
- The Atlassian connector is now connected and the scoped live audit is recorded below. Jira's migration indexing warning means attachment listings should be checked again after indexing settles.
- No source evidence authorizes selection of one story per student, test-to-story allocation, acceptance criteria for nopCommerce, or editing/importing test data into Jira. The 26 unmapped Northstar requirements remain unmapped.

## Owner inputs required to resume

1. Confirm the authoritative student roster and Jira account IDs, including the responsible tester for each case.
2. Confirm whether SVNQ/nopCommerce or Northstar Apex Inventory is the intended test subject; provide its authorized test URL/environment.
3. Provide or approve feature stories, acceptance criteria, and a case-to-story allocation.
4. Provide authorized non-production test accounts and test-data/reset approval for authenticated workflows; do not put passwords in Jira.
5. After migration indexing settles, repeat the live attachment audit; keep authenticated cases blocked until credentials are authorized.

## Reproducibility

Observed records can be reopened at `https://validation-verification-testing.atlassian.net/browse/SVNQ-73` and `/browse/SVNQ-74`. The scoped query results and comment 10065 were read back during the connected session. Attachment absence is provisional pending indexing completion.

## Connector audit update — supersedes browser-only limitations

After the Atlassian connector became available, the following complete scoped queries were executed read-only on 2026-12-17:

| Query / operation | Actual result |
|---|---|
| `parent = SVNQ-73 ORDER BY key ASC` | 92 children, one page: 87 case subtasks and five management subtasks. All 87 cases have the 16 explicit heading labels. All 87 have parent `SVNQ-73`; 79 are Jira Done and 8 To Do. All are assigned to Omar Abdelazez. |
| Case descriptions, field-value audit | Parent User Story values are `N/A` / not recorded; exact data is often an action rather than concrete input; Tester identifies automated runner, not human; screenshot field says not recorded; browser/environment names test classes; execution date is not recorded. Eight authenticated cases are accurately described as unexecuted/blocked. |
| Requested attachment and link fields across 87 cases | Connector returned zero attachment entries and zero issue links. The browser migration banner warned these listings could be incomplete; repeat after indexing finishes. |
| `project = SVNQ AND issuetype = Story` | 16 Story issues. The 11 current epic/workstream-linked stories (SVNQ-43..53) are distributed among six observed assignees: Menna nour, Radwa Hesham Abdelrahem, Omar Abdelazez, Youstina Emad, Takwa Hawary, Michael Kasban. Their work concerns V&V activities rather than one observed nopCommerce feature story per student. |
| Subtasks under SVNQ-43..53 | 19 work subtasks; none are the 87 source test-case subtasks. |
| `project = SVNQ AND issuetype = Bug` | Zero Jira Bug issues. |
| `listJiraProjectIssueTypesMetadata(SVNQ)` | Five types: Subtask, Epic, Story, Bug, Task. No Xray Test type is available. |
| `listJiraBoards` and `listJiraBoardSprints` | `SVNQ board`, ID 2; active `SVNQ Sprint 1`, ID 2. Sprint data: 11 issues, 6 Done, 3 In Progress, 2 To Do; 55% by issue count. No board screenshot is attached or verified. |

The current Jira-native compliance status remains **NOT COMPLIANT / BLOCKED**. The Atlassian connector is now connected; this supersedes the earlier “connector unavailable” blocker. A compliance audit comment was added to `SVNQ-73` as comment `10065` and read back from Jira. No issue hierarchy, statuses, assignees, fields, execution results, or attachments were changed.

### Remaining blockers

1. Confirm the intended application and provide its authorized non-production URL/environment: SVNQ is named for nopCommerce, while the 87 source cases and local test suite are for Northstar Apex Inventory.
2. Supply a verified per-case story mapping to actual product feature stories. Do not re-parent test records before that mapping; the six observed assignees alone do not establish the mapping.
3. Enable/configure Xray Test issue types or provide the authorized Xray project/import configuration. No Xray entities exist in the current issue type set.
4. Provide approved test credentials/data handling and a tester identity for execution-dependent cases. Do not place credentials in Jira.
5. After the target environment is confirmed, execute/re-execute appropriate cases, attach genuine screenshots, and enter actual result/environment/date. The 79 local suite-based statuses are not nopCommerce browser execution.
6. No new application bugs have been confirmed and Jira has zero Bug issues. Do not create bugs without two reproducible defects.
7. Obtain the authoritative project requirement set and criterion IDs for the 26 unmapped cases.
