# INTEGRATION_TESTING_REPORT.md

- **Database Connectivity (`127.0.0.1:5432`, PostgreSQL 16.16 `inventory_db`):** `VERIFIED` (Flyway schema `"public"` validated at version 5).
- **Live HTTP/API Integration (`http://localhost:5173` -> `:8080` -> `inventory_db`):** `VERIFIED` (`UNAUTH_REJECT` 401, `INVALID_LOGIN` 401, `VALID_LOGIN` `omar@gmail.com` JWT, `GET /api/v1/branches` = 3, `GET /api/v1/auth/me` = `omar@gmail.com`).
- **Testcontainers / Docker Integration Suites (`*IntegrationTest`, `services/database-integration-tests`):** `BLOCKED` (Docker Desktop Linux Engine returns `500 Internal Server Error`).
