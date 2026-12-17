# TESTING_PACKAGE_REMEDIATION_AND_COMPLETION_INSTRUCTIONS.md

## Mission

Continue the existing testing work for the **Restaurant Inventory Branches Management System** and the original Software Verification & Validation / White-Box Testing assignment.

The owner is willing to provide any additional project files or access genuinely required. Do not stop merely because an optional file is missing. First inspect the repository and the existing testing package, identify exactly what is available, and complete every testing deliverable that can be completed from the available evidence.

**This is a testing-only task.**

## 1. Strict scope

Work only on:

- Testing requirements and requirement traceability.
- Black-box test design and audit.
- Backend unit and service testing.
- Frontend unit/component testing.
- API and integration test preparation/execution where possible.
- White-box JUnit testing.
- Defect discovery, reproduction, and reporting.
- JaCoCo coverage and PIT mutation analysis.
- Test evidence, execution logs, and testing documentation.
- Final testing reports and a complete, portable testing package.

Explicitly out of scope:

- Jira and Xray: do not access, configure, create, update, or export anything.
- Docker or Docker Compose: do not execute Docker commands or attempt to start Docker.
- Deployment, hosting, infrastructure, and unrelated implementation work.

Do not fix production defects. Preserve failing tests and report the defects they reveal. You may modify test code, test configuration, test documentation, and testing-package files when needed.

## 2. Project locations

Use the existing project and package locations where available:

- Repository: `D:\Restaurant-Inventory-Branches-Management-system`
- Original assignment: `D:\Restaurant-Inventory-Branches-Management-system\docs\ASSIGNMENT.md`
- White-box project: `D:\Restaurant-Inventory-Branches-Management-system\white-box-assignment`
- Previous white-box package: `D:\Restaurant-Inventory-Branches-Management-system\WHITE_BOX_AUDIT_PACKAGE`
- Previous submission: `D:\Restaurant-Inventory-Branches-Management-system\FINAL_SUBMISSION_PACKAGE`
- Existing testing package: `D:\Restaurant-Inventory-Branches-Management-system\TESTING_COMPLETION_PACKAGE`
- Final output: `D:\Restaurant-Inventory-Branches-Management-system\TESTING_COMPLETION_PACKAGE`

If these paths are unavailable in your execution environment, do not pretend to have inspected them. State the exact access limitation, continue with every supplied file and available source, and request only the specific missing input that is genuinely necessary.

Back up existing deliverables before replacing them. Preserve valid prior work and historical evidence.

## 3. Starting point: audit the existing package

Inspect the entire existing `TESTING_COMPLETION_PACKAGE` and the previous source/test packages. Do not assume the previous completion summary is correct.

The previous package audit identified these issues that must be resolved:

1. `TESTING_FINAL_REPORT.pdf` and `WHITE_BOX_REPORT.pdf` were byte-identical and both were only a three-page white-box report.
2. The PDF reported 91 JUnit tests and 183 killed / 9 surviving mutations, while the supplied latest logs reported 92 JUnit tests and 188 killed / 4 surviving mutations.
3. `BLACK_BOX_TEST_CASES.xlsx` and `TEST_REQUIREMENTS_TRACEABILITY.xlsx` were byte-identical instead of being distinct deliverables.
4. The workbook contained 87 historical application cases marked PASS, but did not establish that all 87 had been individually audited in the latest work.
5. `BLACK_BOX_TEST_CASES.md` was missing.
6. `APPLICATION_TEST_EXECUTION_REPORT.md` was missing.
7. `UNIT_TEST_EXECUTION_GUIDE.md`, `AI_PROJECT_STATE.md`, and `PACKAGE_INDEX.md` were missing.
8. The gap analysis was too brief to demonstrate requirement-by-requirement coverage.
9. Backend and frontend test source was present, but the package did not contain sufficient production source/configuration and execution evidence to independently verify the claimed 13 backend and 7 frontend passing tests.
10. The four PIT survivors were not individually justified.
11. The uncovered `RunLengthCodec` branch was labelled unreachable without a sufficient proof in the report.
12. The PDFs did not contain the requested full testing analysis, actual CFG diagrams, and readable detailed tables.
13. ZIP paths used Windows backslashes. Regenerate the archive with standard forward-slash relative paths and validate extraction.

Recheck every issue against the actual files. If an issue has already been fixed in the current repository, verify the fix and record the evidence rather than duplicating work.

## 4. Inspect all available source material

Inspect, where present:

- `docs/ASSIGNMENT.md`
- The authoritative Project Requirements / PRD documents.
- Software Verification & Validation instructions and grading rubric.
- Backend production source and Maven modules.
- Frontend production source and package configuration.
- Existing backend, frontend, API, integration, and end-to-end tests.
- Existing five-class white-box assignment and JUnit tests.
- Existing test workbooks and Markdown test catalogues.
- Historical defect reports and bug-fix evidence.
- Maven/Surefire reports and raw test logs.
- Vitest logs and coverage reports.
- JaCoCo XML, CSV, and HTML reports.
- PIT XML and HTML reports.
- Existing PDF reports.
- Relevant Git history, where available, to distinguish historical fixes from current defects.

Do not invent requirements, test execution, defects, coverage, or source provenance.

If the original instructor-provided production classes are unavailable and the five white-box classes were reconstructed from the written assignment, clearly disclose that fact everywhere relevant. Never describe reconstructed classes as the instructor's original source or as the application's production implementation.

## 5. Complete the missing requirement traceability

Identify the authoritative requirements documents and extract the exact requirement count and wording. Preserve the original identifiers and terminology wherever possible.

Create a real, distinct file:

`02_TEST_DESIGN/TEST_REQUIREMENTS_TRACEABILITY.xlsx`

It must include, at minimum:

- Requirement ID.
- Original requirement wording.
- Source document and section/page.
- Test objective and condition.
- Related test case IDs.
- Test level.
- Testing technique.
- Expected outcome.
- Execution status.
- Evidence reference.
- Gap / limitation.

Every testable requirement must map to one or more appropriate test cases. Requirements that cannot be executed must be marked `BLOCKED` or `NOT EXECUTED`, with a reason. Do not mark them PASS because a test was merely designed.

Do not copy the black-box test catalogue into this workbook. They are separate deliverables with different purposes.

If an authoritative requirements source is unavailable, document the exact missing document and continue traceability against the available assignment and source requirements. Clearly label the traceability as partial.

## 6. Audit and complete black-box test design

There are 87 previously documented application cases:

- 72 Java-related cases.
- 7 frontend Vitest cases.
- 8 end-to-end cases.

Audit each case individually. For each, assess:

- Validity and relevance to the current implementation.
- Requirement mapping.
- Preconditions.
- Exact test data.
- Reproducible numbered steps.
- Unambiguous expected result.
- Testing technique and level.
- Priority.
- Historical execution evidence and date.
- Whether it was executed during this current run.

Preserve valid cases. Correct unclear descriptions without changing business requirements. Add cases only where a genuine coverage gap exists.

Use applicable techniques:

1. Equivalence partitioning.
2. Boundary value analysis.
3. Decision table testing.
4. State transition testing.
5. Positive and negative testing.
6. Input validation and error handling.
7. Role and permission testing.
8. API behavior testing.
9. Integration and end-to-end workflow testing.

Cover only features that actually exist in the source. Mark unimplemented or unavailable features clearly.

Every test case should contain:

- Test Case ID and title.
- Related requirement.
- Preconditions.
- Exact test data.
- Numbered steps.
- Expected result.
- Testing technique and level.
- Priority.
- Execution status.
- Actual result.
- Evidence reference.

Create both:

- `02_TEST_DESIGN/BLACK_BOX_TEST_CASES.xlsx`
- `02_TEST_DESIGN/BLACK_BOX_TEST_CASES.md`

The two files must contain the same test-case content, but must not be duplicate copies of the requirements traceability workbook.

Historical PASS statuses must remain labelled historical unless current execution evidence exists.

## 7. Execute and document application tests

### Backend

Inspect all existing Maven modules, including where present:

- `services/database-support`
- `services/inventory-service`
- `services/notification-service`
- `services/database-integration-tests`

Inspect and test applicable business logic, validation, authentication, authorization, branch isolation, inventory calculations, stock transitions, error handling, API contracts, data mapping, and transactional behavior.

Run all tests that do not require Docker or an unavailable external service. Do not attempt to start Docker or PostgreSQL.

### Frontend

Inspect the actual React/Vite test setup. Use the existing Vitest and React Testing Library infrastructure where appropriate.

Test relevant behavior such as login/session handling, navigation, form validation, product operations, branch selection, stock operations, status badges, dashboard filters, error/loading states, profile forms, permissions, and API response handling.

Use realistic mocked responses when external services are unavailable. Clearly distinguish mocked component tests from live API or end-to-end tests.

### Execution evidence

For every executed suite, preserve:

- Exact command.
- Working directory.
- Date/time of execution.
- Exit code.
- Test count.
- Passed, failed, skipped, and errored counts.
- Raw console log.
- Machine-readable test report, where supported.

Tests requiring Docker, PostgreSQL, a deployed application, or another unavailable dependency must be preserved and marked `BLOCKED` or `NOT EXECUTED`, with the exact dependency and later execution command. Do not silently skip them.

Create:

`08_DOCUMENTATION/APPLICATION_TEST_EXECUTION_REPORT.md`

Do not claim a test passed unless current execution evidence supports it.

## 8. Defect investigation and reporting

Classify each finding as exactly one of:

- `CONFIRMED`
- `SUSPECTED`
- `HISTORICAL — FIXED`
- `NOT A DEFECT`
- `BLOCKED`

A confirmed defect requires a reproducible test or directly verified observation. For each confirmed defect, include:

- Defect ID.
- Component and source location.
- Reproducing test ID.
- Preconditions and exact steps.
- Expected and actual behavior.
- Severity and priority.
- Raw failure evidence.
- Current status.

Do not fabricate defects to reach a target number. Do not describe source-code suspicion as a confirmed live application defect. Do not count the 11 previously fixed defects as new defects.

Create or update:

- `06_DEFECTS/DEFECT_REPORT.md`
- `06_DEFECTS/DEFECT_VERIFICATION_MATRIX.md`
- `06_DEFECTS/historical-fixed-defects.md`

Preserve historical defect descriptions and evidence while making their historical status explicit.

## 9. Complete the white-box assignment accurately

Preserve the five reconstructed classes and their tests:

1. `PricingEngine`
2. `CardValidator`
3. `DateUtil`
4. `OrderStateMachine`
5. `RunLengthCodec`

The latest supplied evidence previously reported:

- 92 JUnit tests.
- 0 failures, 0 errors, 0 skipped.
- 204/205 branch outcomes across the five classes.
- 192 PIT mutations generated.
- 188 killed.
- 4 surviving.

Independently rerun and verify these figures. Do not copy the old numbers without execution.

### PIT survivors

Investigate each of the four previously reported survivors individually. The previous report listed:

| Class | Line | Mutation |
|---|---:|---|
| CardValidator | 28 | Conditional boundary change |
| CardValidator | 32 | Addition changed to subtraction |
| DateUtil | 48 | Conditional boundary change |
| DateUtil | 59 | Conditional negation |

For each actual surviving mutant, obtain its precise identifier, class, method, source line, mutation operator, and mutated behavior from the generated PIT report.

Determine whether it is equivalent only after examining the exact source and proving equivalence. If it is not equivalent, add a discriminating test. If equivalence cannot be established, label it `UNRESOLVED`, not equivalent.

The prior source-level hypotheses about the first three survivors are not accepted as final proof. Verify each against the exact implementation and PIT-generated mutation. The `DateUtil` line 59 survivor especially requires a test that distinguishes the original and mutated behavior across an appropriate date range.

### RunLengthCodec uncovered branch

Investigate the previously uncovered `Character.isDigit(ch)` branch around line 54. Prove whether it is unreachable from the decoder's actual control flow and invariants. If reachable, add a test. If unreachable, document the invariant, control-flow reasoning, and why no valid input can exercise it. Do not claim it is unreachable without proof.

### Required white-box techniques

Complete and document all applicable:

- Statement coverage.
- Branch coverage.
- Condition coverage.
- MC/DC with explicit condition tables and test pairs.
- Cyclomatic complexity calculations.
- Numbered control-flow graphs with nodes and edges.
- Independent basis paths.
- Test method mapped to each path.
- Boundary-value testing.
- Loop and nested-loop testing.
- Exception-path testing.
- Data-flow analysis.
- All-defs/all-uses for `DateUtil`.
- State-transition coverage for `OrderStateMachine`.

Do not equate branch coverage with MC/DC.

Regenerate JaCoCo and PIT reports after the final test changes. Keep coverage separate for the reconstructed white-box project, each actual backend module, and frontend coverage where supported. Never combine unrelated suites into one misleading percentage.

## 10. Make the white-box project self-contained

Ensure this directory is independently runnable:

`04_WHITE_BOX_TESTS/`

It must contain:

- `pom.xml`
- All five production `.java` files.
- All five JUnit test classes.
- Required resources/configuration.
- README with exact commands and prerequisites.

Verify it from a clean build using the actual Maven wrapper or documented Maven command. Preserve the reconstruction disclosure.

Create a separate application test source package with the relevant application test source, test configuration, safe fixtures, and build instructions. Do not copy secrets or private environment files.

## 11. Correct and regenerate the reports

Create two genuinely different PDF reports:

### `01_FINAL_REPORT/TESTING_FINAL_REPORT.pdf`

This is the comprehensive application testing report. Include:

1. Testing scope and exclusions.
2. Application overview relevant to testing.
3. Authoritative requirements and traceability.
4. Test strategy and black-box techniques.
5. Test catalogue summary.
6. Backend test design and execution.
7. Frontend test design and execution.
8. API and integration testing.
9. White-box assignment summary.
10. Defects and historical fixes.
11. Blocked and unexecuted tests.
12. Evidence index.
13. Limitations and conclusion.

### `01_FINAL_REPORT/WHITE_BOX_REPORT.pdf`

This is the detailed original white-box assignment report. Include:

- Reconstruction disclosure.
- All five classes and assignment requirements.
- CFG diagrams with numbered nodes and actual edges.
- Cyclomatic complexity.
- Independent basis paths.
- MC/DC tables and test pairs.
- Boundary, loop, exception, and data-flow analysis.
- JUnit results.
- JaCoCo results.
- PIT results and every survivor's investigation.
- Uncovered branch investigation.
- Test-to-requirement traceability.
- Limitations.

The reports must be distinct, complete, readable, and consistent with the final raw logs and generated reports. Do not merely change displayed statistics in an old PDF. Generate the reports from verified final evidence. Include actual diagrams, not just prose descriptions.

## 12. Required documentation files

Create or update all of these:

- `08_DOCUMENTATION/TESTING_GAP_ANALYSIS.md`
- `08_DOCUMENTATION/APPLICATION_TEST_EXECUTION_REPORT.md`
- `08_DOCUMENTATION/UNIT_TEST_EXECUTION_GUIDE.md`
- `08_DOCUMENTATION/AI_PROJECT_STATE.md`
- `PACKAGE_INDEX.md`
- `02_TEST_DESIGN/BLACK_BOX_TEST_CASES.md`

`AI_PROJECT_STATE.md` must record phase-by-phase progress, completed work, pending work, blockers, last execution commands/results, and the next concrete action. Update it after each major phase.

`UNIT_TEST_EXECUTION_GUIDE.md` must provide reproducible commands for the self-contained white-box project and the runnable backend/frontend test suites. State prerequisites and clearly identify tests requiring unavailable services.

`PACKAGE_INDEX.md` must list every deliverable and its relative path, purpose, and verification status.

## 13. Final package structure

Use this structure, omitting folders that would otherwise be empty:

```text
TESTING_COMPLETION_PACKAGE/
  01_FINAL_REPORT/
    TESTING_FINAL_REPORT.pdf
    WHITE_BOX_REPORT.pdf
  02_TEST_DESIGN/
    TEST_REQUIREMENTS_TRACEABILITY.xlsx
    BLACK_BOX_TEST_CASES.xlsx
    BLACK_BOX_TEST_CASES.md
  03_APPLICATION_TESTS/
    backend-tests/
    frontend-tests/
    test-configurations/
    fixtures/
  04_WHITE_BOX_TESTS/
    pom.xml
    src/main/
    src/test/
    README.md
  05_COVERAGE/
    jacoco/
    pit/
  06_DEFECTS/
    DEFECT_REPORT.md
    DEFECT_VERIFICATION_MATRIX.md
    historical-fixed-defects.md
  07_EXECUTION_EVIDENCE/
    junit/
    frontend/
    backend/
    coverage/
    mutation/
  08_DOCUMENTATION/
    TESTING_GAP_ANALYSIS.md
    APPLICATION_TEST_EXECUTION_REPORT.md
    UNIT_TEST_EXECUTION_GUIDE.md
    AI_PROJECT_STATE.md
  PACKAGE_INDEX.md
```

Create:

`TESTING_COMPLETION_PACKAGE.zip`

Use standard forward-slash relative paths in the ZIP. Reopen the archive, list its entries, test extraction, and verify every required file exists and is non-empty. Record the final entry count, byte size, and verification result.

## 14. Acceptance criteria

Do not declare completion until each achievable item has evidence.

| Deliverable | Acceptance condition |
|---|---|
| Requirements | Exact source requirement count and traceability, or explicit partial status with named missing source |
| 87 historical cases | Every case individually audited; historical results distinguished from current execution |
| Black-box catalogue | Complete, reproducible cases in XLSX and Markdown |
| Traceability workbook | Separate workbook mapping requirements to tests and evidence |
| Backend tests | All runnable tests executed with raw logs and reports |
| Frontend tests | All runnable tests executed with raw logs and reports |
| Integration/E2E | Executed where possible; otherwise preserved and explicitly blocked |
| White-box JUnit | Self-contained project and independently verified execution |
| CFG / basis paths | Actual numbered diagrams, edges, complexity, paths, and mapped tests |
| MC/DC | Explicit condition tables and test pairs where applicable |
| Data flow | Required all-defs/all-uses analysis |
| JaCoCo | Generated reports with accurate per-project/class/module results |
| PIT | Every survivor individually investigated; unresolved survivors disclosed |
| Defects | Genuine findings with reproducible evidence; historical fixes separate |
| PDFs | Two distinct, complete, readable reports consistent with evidence |
| Documentation | All five requested Markdown/index documents present and current |
| ZIP | Standard paths, successful extraction, complete verified contents |

Use `PASS`, `FAIL`, `BLOCKED`, `NOT EXECUTED`, and `UNRESOLVED` honestly.

## 15. Work autonomously and request only genuine blockers

Do not stop after writing a gap analysis, generating a test catalogue, running only the white-box tests, or creating PDFs.

Do not ask the owner to resend files that are already available in the repository or existing package. If a required source document, production repository, or environment dependency is genuinely unavailable, list its exact filename/path and explain precisely why it is needed. Continue all other work.

Do not:

- Modify production code to hide defects.
- Delete or weaken failing tests to obtain a green result.
- Fabricate tests, defects, logs, screenshots, execution results, or coverage.
- Claim historical tests were run during this current task.
- Claim blocked tests passed.
- Label a PIT survivor equivalent without proof.
- Claim an uncovered branch is unreachable without control-flow proof.
- Treat mocked tests as live end-to-end tests.
- Include empty placeholders as completed deliverables.
- Perform Jira, Xray, Docker, deployment, or infrastructure work.

## 16. Final response required

When finished, provide:

1. Number of historical black-box cases audited.
2. Number of new cases added.
3. Requirement count and traceability status.
4. Backend test results with exact counts and evidence paths.
5. Frontend test results with exact counts and evidence paths.
6. Integration/E2E tests executed, blocked, and not executed.
7. JUnit count and results.
8. JaCoCo results by white-box class and application module.
9. PIT generated, killed, survived, and equivalent/unresolved counts, with survivor analysis.
10. All confirmed defects and reproducing test IDs.
11. All suspected defects.
12. All blocked/unexecuted tests and exact reasons.
13. Paths to both final PDFs.
14. Path to the self-contained white-box project.
15. Path to the completed package and verified ZIP.
16. A requirement-by-requirement acceptance table.
17. Exact files or access still required from the owner, if any.

**Begin by auditing the current repository and existing testing package. Complete every achievable testing item. Do not report completion until the evidence and acceptance criteria support it.**
