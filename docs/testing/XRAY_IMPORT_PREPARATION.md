# XRAY_IMPORT_PREPARATION.md

Historical execution summary (2026-12-16; branch `test/complete-app-verification` @ `367d88e`). This markdown table is not a complete Xray import package. A prior handover reports Jira-native fallback issue `SVNQ-73`; its current live status is unverified. No Xray entities were independently verified.

| Test ID | Summary | Requirement | Priority | Steps | Expected Result | Actual Status |
|---|---|---|---|---|---|---|
| `BB-01` | Reject unauthenticated `/api/v1/branches` | `REQ-E2E-01` | High | `GET /api/v1/branches` without token | `401 Unauthorized` | `PASS` |
| `BB-02` | Reject invalid login credentials | `REQ-E2E-01` | High | `POST /api/v1/auth/login` with wrong password | `401 Unauthorized` | `PASS` |
| `BB-03` | Valid login (`omar@gmail.com`) | `REQ-E2E-01` | Critical | `POST /api/v1/auth/login` with valid credentials | `200 OK` + RS256 JWT | `PASS` |
| `BB-04` | Retrieve authenticated user profile | `REQ-E2E-01` | High | `GET /api/v1/auth/me` with Bearer JWT | `200 OK` (`omar@gmail.com`) | `PASS` |
| `BB-05` | List accessible branches | `REQ-E2E-01` | High | `GET /api/v1/branches` with Bearer JWT | `200 OK` (`3` branches) | `PASS` |
| `BB-06` | List product categories | `REQ-E2E-01` | Medium | `GET /api/v1/categories` with Bearer JWT | `200 OK` (`10` categories) | `PASS` |
| `BB-07` | Reject `/api/v1/products` without `X-Branch-Id` | `REQ-E2E-01` | Medium | `GET /api/v1/products` without `X-Branch-Id` | `400 Bad Request` | `PASS` |
| `BB-08` | List in-app notifications (local PostgreSQL) | `Q-086` | High | `GET /api/notifications` with Bearer JWT | `200 OK` (`12` items, no Lambda error) | `PASS` |
| `BB-09` | Mark all notifications read | `Q-086` | Medium | `PATCH /api/notifications/read-all` with Bearer JWT | `200 OK` (`updated` count) | `PASS` |
| `BB-10` | Admin user list RBAC | `REQ-E2E-01` | High | `GET /api/v1/users` as `SYSTEM_ADMINISTRATOR` | `200 OK` (`7` users) | `PASS` |
| `Q-039..044` | Testcontainers / Docker DB & HTTP integration | `REQ-INT-01` | High | Run `*IntegrationTest` & `database-integration-tests` | All integration tests pass | `BLOCKED` (Docker 500) |

## Import readiness audit (2026-12-16)

Status: **NOT VERIFIED / NOT READY FOR IMPORT**. The compact rows above are preserved without reinterpreting their old execution claims. The file does not provide the complete entity set requested by the assignment. It omits explicit preconditions and test types for most rows, detailed numbered steps and expected outcomes per step, stable environment/build metadata, individual test-run records, defect links, and Test Set/Plan/Execution relationships. The grouped `Q-039..044` row is not six stable test cases. It also maps several unrelated functions to the generic `REQ-E2E-01`; this is not sufficient requirement traceability.

The workbook `docs/testing/BLACK_BOX_TEST_CASES.xlsx` is the candidate source for a later normalized package. Before import, reconcile its 87 rows to current source requirements and independently executed evidence. Do not translate historical PASS labels into Xray Test Runs without per-case evidence. No Jira project key or authenticated Jira/Xray integration was confirmed in this session, so no entities were created.

Current preparation files are under `docs/testing/JIRA_XRAY_IMPORT/`: `tests.csv`, `test-steps.csv`, and `execution-results.csv`, generated from the 87-row execution register. Docker-dependent suites passed in the current environment. The 8 authenticated browser workflow cases are currently `SKIPPED` due to missing owner credentials. Atlassian resource discovery returned `USER_NOT_LOGGED_IN`, so the previously mentioned `RMS` project and site identity remain unconfirmed. Test Sets/Plans/Execution entity templates and relationships are withheld until the correct Jira project and Xray importer schema are confirmed; no Jira entities were created.


## Current Jira reconciliation — 2026-12-17

The owner-provided follow-up identifies project `SVNQ` (Software V&V – nopCommerce QA), issue `SVNQ-73`, fallback test subtasks `SVNQ-74..SVNQ-160`, and related work items. These keys are user-provided starting references and must be checked against live Jira before any edit. This repository phase made no Jira changes and does not assert current issue hierarchy/status.
