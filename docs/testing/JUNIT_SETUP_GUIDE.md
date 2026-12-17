# Java/JUnit setup and current execution results

## Toolchain verified in this checkout

- Windows 11 PowerShell
- Java 21.0.11 (Temurin)
- Maven Wrapper 3.10.2 (`mvnw.cmd`)
- Docker Desktop Engine 29.8.0 with Linux containers for Testcontainers suites

The frontend uses Node 24.12.0 and npm 11.6.2. Playwright is 1.66.0. These are observed versions, not a guarantee that every team laptop has the same toolchain.

## Reproducible commands

From repository root:

```powershell
.\mvnw.cmd -B -ntp -pl services/database-support,services/inventory-service,services/notification-service -am test
.\mvnw.cmd -B -ntp -pl services/database-integration-tests -am test
.\mvnw.cmd -B -ntp -f white-box-assignment/pom.xml test org.pitest:pitest-maven:mutationCoverage
npm --prefix frontend test -- --run
npm --prefix frontend run build
npm --prefix frontend run test:e2e
```

The commands above avoid Maven `clean`, which removes generated output. Before intentionally rerunning a command that overwrites an existing report, copy that report to a uniquely named evidence directory. For the final run in this handoff, existing JaCoCo/PIT/Surefire outputs were copied before regeneration.

## Current verified results

- Backend/database-support/inventory/notification Maven reactor: **68/68**, including Testcontainers PostgreSQL and HTTP integration.
- Dedicated database migration integration module: **7/7**.
- Standalone reconstructed White-Box assignment: **104/104** JUnit; JaCoCo **1,083/1,083 instructions, 203/203 branches, 226/226 lines, 30/30 methods, 135/135 complexity (all 100%)**; PIT **188/191 killed**. Three equivalent PIT mutants survive and remain explicitly reported.
- Frontend Vitest: **7/7**.
- Production frontend build: **PASS**, 2,166 modules transformed; non-fatal dependency directive warnings.
- Playwright: **2 PASS, 8 SKIPPED**; authenticated cases require a provisioned non-production account through `E2E_EMAIL`/`E2E_PASSWORD`.

Raw final execution logs: `docs/testing/evidence/final-technical-handoff-20261217/`. Surefire XML/text outputs are under each Maven module's `target/surefire-reports/`; JaCoCo is under `white-box-assignment/target/site/jacoco/`; PIT is under `white-box-assignment/target/pit-reports/`.

## Database and test-account notes

The Testcontainers integration suites start disposable PostgreSQL 16.15 containers and apply Goose/Flyway migrations as configured by each module. No persistent Docker volume was removed. The Playwright suite does not create users or bypass authentication. Do not place passwords, private keys, JWTs, or tokens in test source or logs. Provide a dedicated local non-production account only through process environment variables.


The current white-box result is backed by `docs/testing/evidence/basis-path-final-20261217/maven-clean-test-jacoco.log` and the corresponding PIT log. Earlier 94-test figures in dated evidence are historical.
