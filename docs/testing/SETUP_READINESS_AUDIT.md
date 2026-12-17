# Setup readiness audit — Apex Inventory / JUnit

Task: Q-SETUP-01  
Date: 2026-12-17  
Scope: read-only verification of current setup documentation and repository tool configuration; no suites run.

## Findings

- Existing guide: `docs/testing/JUNIT_SETUP_GUIDE.md`.
- White-box Maven project: `white-box-assignment/pom.xml` targets Java 21; JUnit Jupiter 5.11.4, JaCoCo 0.8.12, PIT 1.17.1, PIT JUnit 5 plugin 1.2.1.
- Root Maven wrapper exists (`mvnw.cmd`, `.mvn/wrapper/maven-wrapper.properties`); configured Maven distribution is 3.10.2 and wrapper version is 3.3.4.
- Current host has Temurin OpenJDK 21.0.11. This is compatible with the white-box compiler target.
- Guide lists backend/db reactor, white-box, frontend, and Playwright commands and distinguishes existing results. It warns about preserving report outputs before regeneration.
- Guide's Docker statement and prior suite counts are documented historical evidence; this audit did not start containers or rerun suites.

## Reproducible white-box command

From repository root in PowerShell:

```powershell
.\mvnw.cmd -B -ntp -f white-box-assignment/pom.xml test
```

For coverage (will write generated reports; preserve existing output first):

```powershell
.\mvnw.cmd -B -ntp -f white-box-assignment/pom.xml test jacoco:report
```

The established final execution command is also recorded in the existing handoff. Do not run `clean` unless generated outputs have been backed up.

## Gaps in laptop readiness

1. The guide's backend commands use root wrapper and are structurally consistent with root Maven configuration; team laptops still need Java 21, network access for Maven artifacts, and Docker Desktop Linux engine for Testcontainers.
2. It does not give a verified clean-install checklist for Windows/Unix, nor a diagnostics section for unavailable Docker or proxy/network errors.
3. Playwright requires `E2E_EMAIL` and `E2E_PASSWORD` from a dedicated non-production account. One owner-provided local login was rejected HTTP 401; credentials were not retained here. Do not treat current authenticated execution as runnable until working access is confirmed.
4. Frontend commands require Node/npm and installed dependencies; existing guide lists observed versions but not `npm ci` setup sequence.
5. Run-specific commands that overwrite JaCoCo/PIT/Surefire outputs must preserve previous evidence first.

## Commands used for this audit

- `rg --files docs/testing | rg -i 'junit|setup|readme|guide'`
- `Get-Content docs/testing/JUNIT_SETUP_GUIDE.md`
- `Get-Content white-box-assignment/pom.xml`
- `Get-Content .mvn/wrapper/maven-wrapper.properties`
- `java -version`
- `Test-Path mvnw.cmd`; `Test-Path .mvn/wrapper/maven-wrapper.properties`
- No test or build command was executed.

## Status

**COMPLETED** for setup-guide audit. The existing JUnit guide is broadly usable for this checkout, with the above laptop setup omissions and authenticated credential blocker. No source, test, or existing guide file was changed.
