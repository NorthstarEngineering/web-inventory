# INTEGRATION_TESTING_REPORT.md

- **Database Connectivity (`127.0.0.1:5432`, PostgreSQL 16.16 `inventory_db`):** `VERIFIED` (Flyway schema `"public"` validated at version 5).
- **Live HTTP/API Integration (`http://localhost:5173` -> `:8080` -> `inventory_db`):** `VERIFIED` (`UNAUTH_REJECT` 401, `INVALID_LOGIN` 401, `VALID_LOGIN` `omar@gmail.com` JWT, `GET /api/v1/branches` = 3, `GET /api/v1/auth/me` = `omar@gmail.com`).
- **Historical Docker blocker:** Earlier execution reported Docker Desktop Linux Engine `500 Internal Server Error`; that status is stale for this environment and must not be carried forward as current.
- **Codex rerun (2026-12-16, current checkout):** `mvnw -B -ntp -pl services/database-support,services/inventory-service,services/notification-service -am test` — PASS, exit 0, 68 tests total (5 database-support, 56 inventory, 7 notification), including Testcontainers HTTP/security and PostgreSQL notification integration against PostgreSQL 16.15.
- **Codex rerun (2026-12-16, current checkout):** `mvnw -B -ntp -pl services/database-integration-tests -am test` — PASS, exit 0, 7/7 tests against PostgreSQL 16.15; migration versions and schema ownership assertions passed.
- **Limit:** These are backend/Testcontainers integration results. They do not constitute browser-based frontend E2E verification or prove deployment/public access.
