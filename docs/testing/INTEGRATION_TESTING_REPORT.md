# Backend and database integration execution report

## Final rerun — 2026-12-17

Environment: Windows 11, Java 21.0.11, Maven Wrapper 3.10.2, Docker Desktop Engine 29.8.0 (`desktop-linux`). Testcontainers connected to Docker and started disposable PostgreSQL 16.15 instances. Both commands exited 0.

| Command | Result | Evidence |
|---|---|---|
| `mvnw -B -ntp -pl services/database-support,services/inventory-service,services/notification-service -am test` | **PASS, 68/68**: database-support 5, inventory 56 (including HTTP/security integration), notification 7 (including PostgreSQL integration); zero failures/errors/skips. | `docs/testing/evidence/final-technical-handoff-20261217/backend-unit-and-integration.log` |
| `mvnw -B -ntp -pl services/database-integration-tests -am test` | **PASS, 7/7**; PostgreSQL migrations validated and applied, including `public` and `notification` schemas. | `docs/testing/evidence/final-technical-handoff-20261217/database-integration-tests.log` |

Combined result: **75 passed; 0 failed, 0 errored, 0 skipped**. These are executable backend and DB integration checks; they are not a full browser test or deployed environment proof.

## Local endpoint checks

Read-only checks from this handoff returned:

- `GET http://127.0.0.1:5173/` → **200** (frontend dev server)
- `GET http://127.0.0.1:8080/.well-known/jwks.json` → **200** (public key set)
- unauthenticated `GET http://127.0.0.1:8080/api/v1/branches` → **401** (expected authorization rejection)
- listeners were present on ports 5173, 8080, and 5433. No existing processes were stopped.

The endpoint probes and test log support local service availability and authentication boundary behavior. They do not prove authenticated UI flows. No credentials or token values are included in this report.

## Docker status and safeguards

Docker Engine 29.8.0 reported Linux containers and the `desktop-linux` context. Testcontainers successfully created disposable test containers and cleaned up its own scoped resources. No Docker pruning, volume deletion, compose teardown, or service restart was run. The concurrent `compose.yaml`, backups, and PostgreSQL host mapping on 5433 remain preserved.

## Historical evidence qualification

Older reports mention a Docker HTTP 500 blocker and API smoke observations. This rerun supersedes the Docker blocker for the above suites in this environment. It does not supersede the skipped authenticated browser cases, nor does it establish public deployment access.
