# Local test and application setup

## Requirements

- Windows PowerShell (commands below use PowerShell syntax).
- Java 21 (Maven Wrapper is included; no separate Maven installation required).
- Node.js/npm compatible with the versions in `frontend/package-lock.json` (current local run: Node 24.12.0, npm 11.6.2).
- Docker Desktop with Linux containers for Testcontainers and the compose stack.
- At least 10 GB free disk is advisable for images/database/test artifacts; never prune Docker state as part of setup.

## Tests

From repository root:

```powershell
.\mvnw.cmd -B -ntp -pl services/database-support,services/inventory-service,services/notification-service -am test
.\mvnw.cmd -B -ntp -pl services/database-integration-tests -am test
npm --prefix frontend ci
npm --prefix frontend test -- --run
```

Standalone reconstructed white-box assignment:

```powershell
.\mvnw.cmd -B -ntp -f white-box-assignment/pom.xml clean test
.\mvnw.cmd -B -ntp -f white-box-assignment/pom.xml clean test org.pitest:pitest-maven:mutationCoverage
```

Reports: Maven Surefire XML/text under each module `target/surefire-reports/`; JaCoCo HTML under `white-box-assignment/target/site/jacoco/`; PIT HTML/XML under `white-box-assignment/target/pit-reports/`.

## Local application

1. Copy `.env.example` to `.env` and set local-only database passwords and RS256 JWT keys. Do not commit `.env` or paste secrets in reports. `.env.example` does not provide production credentials.
2. Start PostgreSQL and supporting services with `docker compose up -d postgres notification-service` (the compose service dependencies build the notification image as needed).
3. Start Inventory service either with `docker compose up -d inventory-service` if port 8080 is free, or locally with `./mvnw.cmd -pl services/inventory-service spring-boot:run` after exporting the documented `INVENTORY_DB_*` and JWT variables. Do not stop an existing process occupying a port without identifying it and obtaining owner direction.
4. Run frontend with `npm --prefix frontend run dev -- --host 127.0.0.1`; default URL is `http://localhost:5173`. Vite proxies `/api/v1` and `/api/notifications` to `localhost:8080` by default; override with `VITE_INVENTORY_TARGET` and `VITE_NOTIFICATION_TARGET` as needed.
5. Verify `http://localhost:5173` returns 200, unauthenticated `GET http://localhost:8080/api/v1/branches` returns 401, and `GET http://localhost:8080/.well-known/jwks.json` returns a public key set. Authenticate only with a provisioned local test user.
6. Browser E2E: install browser once with `npm --prefix frontend exec playwright install chromium`; set `E2E_EMAIL` and `E2E_PASSWORD` in the local process environment; run `npm --prefix frontend run test:e2e`. The authenticated test requires a valid non-production account. The test suite does not create users or expose credentials.

## Environment and current limitations

- Compose defaults use development-only fallback passwords, but `.env` values override them. Do not use these settings in shared or production environments. At the latest check, the current `compose.yaml` mapped PostgreSQL to host port 5433; verify `docker compose ps` because this file changed during the session and is treated as concurrent owner work.
- The current environment already had PostgreSQL, Inventory, and Vite processes on ports 5432, 8080, and 5173. A compose attempt could not bind Inventory to 8080; the existing Inventory JAR was confirmed as this checkout and reused. Compose PostgreSQL and Notification containers started. Do not run `docker compose down -v`; that would destroy data.
- This checkout currently lacks a verified documented UI test account/password. Authenticated browser workflows remain blocked until a local test account is provisioned through the application’s authorized user-management flow.
