# Final technical handoff evidence index

Evidence from the 2026-12-17 technical completion phase. No secrets or credential values are included.

## Final run logs

- `backend-unit-and-integration.log` — database support, inventory/Testcontainers HTTP integration, and notification suites (68/68).
- `database-integration-tests.log` — migration/database suite (7/7).
- `white-box-junit-jacoco-pit-final.log` — standalone reconstructed assignment (94/94), JaCoCo, PIT.
- `frontend-vitest.log` — 7/7.
- `frontend-production-build.log` — production build (2,166 transformed modules; non-fatal dependency warnings).
- `playwright-final.log` — 2 anonymous checks PASS and 8 authenticated cases SKIPPED.
- `black-box-reconciliation.log` — reproducible source/register/evidence validation.
- `environment-and-endpoint-checks.log` — toolchain, Docker context, credential-presence booleans, read-only endpoint statuses and listener presence (no credential values).

## Coverage outputs

- `coverage/jacoco/` — copied final JaCoCo HTML/XML/CSV report.
- `coverage/pit/` — copied final PIT HTML/XML/CSV report.
- `jacoco-summary.png` and `jacoco-runlengthcodec.png` — screenshots captured from the final generated JaCoCo HTML pages with Playwright.

## Preservation copies

- `pre-rerun-white-box-reports/` — generated white-box reports present before the first rerun.
- `pre-path-witness-*` — reports present after the first rerun and before the added DateUtil path test was rerun.
- `pre-rerun-backend-surefire/` — prior Maven Surefire reports copied before backend reruns.
- `pre-rerun-frontend-dist/` — prior frontend distribution copied before the production build.
- `before-update-*.md` — prior versions of reports updated during this phase.
- `DateUtilTest-before-path-witness.java` — previous test source before adding the reversed multi-year case.

## Source and report pointers

- Updated Playwright spec: `frontend/e2e/application.spec.js`.
- Updated white-box test: `white-box-assignment/src/test/java/edu/svv/DateUtilTest.java`.
- Final analysis and reports: `docs/testing/WHITE_BOX_PATH_COVERAGE.md`, `WHITE_BOX_TESTING_REPORT.md`, `BLACK_BOX_EXECUTION_REPORT.md`, `E2E_TESTING_REPORT.md`, `INTEGRATION_TESTING_REPORT.md`, `BUG_REPORT.md`, `JUNIT_SETUP_GUIDE.md`, and `FINAL_TECHNICAL_HANDOFF.md`.
- Machine-checkable source reconciliation: `scripts/validate-black-box-register.py` (requires Python `openpyxl`).

## White-box CFG continuation

- `pit-overview-white-box.png` — screenshot from the current PIT summary HTML report.
- Current five-class CFG source/render pairs: `docs/testing/diagrams/white-box-assignment/` (20 methods).
- Compliance audit and exact existing basis-path witnesses: `docs/testing/WHITE_BOX_PATH_COVERAGE.md`.

## White-box CFG continuation

- `pit-overview-white-box.png` — screenshot from the current PIT summary HTML report.
- Current five-class CFG source/render pairs: `docs/testing/diagrams/white-box-assignment/` (20 methods).
- Diagram complexity worksheet and assignment compliance audit: `docs/testing/WHITE_BOX_PATH_COVERAGE.md`.
