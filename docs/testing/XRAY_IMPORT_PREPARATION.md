# XRAY_IMPORT_PREPARATION.md

Ready-to-import Xray test cases mapped to verified local execution results (`2026-12-16`, branch `test/complete-app-verification` @ `367d88e`). No Jira/Xray records have been created yet.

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
