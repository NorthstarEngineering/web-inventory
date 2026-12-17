# Final testing acceptance report — Restaurant Inventory V&V

**Date:** 2026-12-17  
**Repository:** NorthstarEngineering/web-inventory  
**Local branch:** `test/complete-app-verification`

## Acceptance summary

White-box testing has 122/124 executed vectors from the selected structural basis. Two selected vectors are infeasible; whether another feasible basis completes the full dimension has not been established, so basis-path completion is PARTIAL / NOT VERIFIED. One new defect is confirmed: BUG-API-001 (malformed login JSON receives 401). BUG-WEB-001 was withdrawn after the owner confirmed both Poshinki and Apex branding are acceptable. The overall V&V assignment is **not complete** because authenticated browser verification, Jira registration/Xray execution, and 26 authoritative requirement mappings remain unresolved.

## 1. GitHub synchronization

- Canonical remote: `https://github.com/NorthstarEngineering/web-inventory.git` (`web-inventory`; the unrelated `origin` was not changed).
- Initial existing-work sync: commit `b0da4208cc76ef4e0d8b757543cdebc34123c8c0`; verification report update `e751abbb61036dc6883bd50e0323dc95e7f9d0d5`.
- White-box completion/evidence commit `e502a39d05201d8928f0ef2dd78c874cf0d1a153` pushed and fetch-verified. Documentation follow-ups `aecc0796743296175769e2f40b9efc044080c183` and `89339ae2979b11663f4cdbecbf36c0f80f703417` also pushed; after each fetch, local and remote matched with zero divergence. This report correction is itself a docs-only follow-up on the same branch.
- No force push, branch switch, reset, or cleanup.

## 2. Basis-path results

| Method | Structural V(G) | Executed independent rank | Feasible basis dimensions | Result |
|---|---:|---:|---:|---|
| `PricingEngine.price` | 28 | 27 | 27 | PE-18 is infeasible due non-empty items guard |
| `CardValidator.isLuhnValid` | 8 | 8 | 8 | Complete |
| `CardValidator.detectBrand` | 16 | 16 | 16 | Complete |
| `RunLengthCodec.encode` | 8 | 7 | 7 | RE-03 is infeasible due non-empty input guard |
| `RunLengthCodec.decode` | 12 | 12 | 12 | Complete |
| Previously mapped methods | 52 | 52 | 52 | Complete |
| **Total** | **124** | **122** | **Not established** | **PARTIAL / NOT VERIFIED; 2 selected routes infeasible** |

The two selected infeasible routes are documented with nodes and guard reasoning in `BASIS_PATH_INDEPENDENCE_ANALYSIS.md`. Exact JUnit/input/edge/result mappings are in `BASIS_PATH_TRACEABILITY_MATRIX.md`. These establish 122 executed vectors, not full feasible-basis coverage; alternate basis completion remains NOT VERIFIED. This is not exhaustive loop-path coverage. Source paths are reconstructed from actual implementation and input; no runtime bytecode path instrumentation is claimed.

## 3. JaCoCo

Fresh clean execution counters:

- Instructions: 1,083/1,083 (100%).
- Branches: 203/203 (100%).
- Lines: 226/226 (100%).
- Methods: 30/30 (100%).
- Complexity: 135/135 (100%).
- Classes: 10/10 (100%).

Evidence: `white-box-assignment/target/site/jacoco/`, screenshot `evidence/basis-path-final-20261217/jacoco-summary-final-crop-1000.png`.

## 4. PIT

191 mutants generated; 188 killed; 3 survived; 0 without coverage. PIT score: 98.43%. All three survivors remain individually documented equivalent mutants, not kills. Fresh report: `white-box-assignment/target/pit-reports/`; log: `evidence/basis-path-final-20261217/maven-pitest.log`; screenshot: `evidence/basis-path-final-20261217/pit-overview-final-crop-1000.png`.

## 5. JUnit results

Command: `.\mvnw.cmd -f white-box-assignment/pom.xml clean test jacoco:report` — Result: **104 tests passed, 0 failed, 0 errors, 0 skipped**. Log: `evidence/basis-path-final-20261217/maven-clean-test-jacoco.log`.

New or extended witnesses assert encoder minimum repeated run, decoder count run ending and following literal, malformed count followed by a character, and non-Visa 12-digit boundary. No production source was modified.

Previously verified independent runners: backend 68/68, database integration 7/7, frontend Vitest 7/7, production build PASS (2,166 modules). Latest full Playwright suite after adding Description cases: **3 PASS, 11 SKIPPED, 1 FAIL** (15 total). Three anonymous/login-form checks pass; eight authenticated workflow cases and three Description cases remain skipped; BUG-API-001 fails because actual HTTP 401 differs from expected 400. The withdrawn branding assertion is corrected and is not counted as a defect. Evidence is in `evidence/browser-e2e/runs/20261217-apex-description-e2e/`. Earlier run counts remain separately identified and are not combined.

## 6. Assignment documents and PDF

- Updated `WHITE_BOX_PATH_COVERAGE.md`, `WHITE_BOX_TESTING_REPORT.md`, traceability and independence analyses, execution evidence, progress board, checklist, handoff, and shared log.
- `white-box-assignment/REPORT.pdf` now contains 39 pages: one current-results cover, the preserved 34-page historical body, and a four-page current-results addendum. PDF validation checked preserved page body, current metrics, current results text, embedded screenshots, readability, and final page count. New render evidence and validation log: `evidence/basis-path-final-20261217/pdf-reconciliation-validation.log`. Black-box register and normalized Xray CSV validation were rerun: 87 rows, 79 PASS, 8 SKIPPED, 26 UNMAPPED; 87 unique Xray tests, 179 linked steps, 87 execution rows. Logs: `black-box-reconciliation-current.log` and `xray-package-validation-current.log`.
- The five reconstructed classes remain disclosed as reconstructed from specifications; they are not original instructor source files.

## 7. Remaining blockers and requirements

| Item | Status | Required action |
|---|---|---|
| Authenticated TC-E2E-001..008 | BLOCKED BY OWNER | Supply authorized non-production `E2E_EMAIL` and `E2E_PASSWORD`; no account was fabricated and authentication was not bypassed. |
| Two new genuine website/application bugs | NOT MET / NOT VERIFIED | One defect, BUG-API-001, is confirmed. BUG-WEB-001 was withdrawn after owner clarification. Jira Bug registration is not verified and authenticated workflows remain untested. See `BUG_REPORT.md` and focused evidence. |
| 26 criterion-level requirements | BLOCKED BY SOURCE/OWNER | Provide authoritative acceptance criteria and IDs; no identifiers were invented. |
| Original white-box implementation comparison | INSTRUCTOR CLARIFICATION | Original classes were not present; current findings apply to reconstructed classes. |
| Jira / Xray / Agile submission | NOT READY / NOT COMPLIANT | Connected live audit: 87 cases remain under Task `SVNQ-73`, not Stories; 16 headings exist but required values/evidence are deficient; zero case attachments were returned; no Xray Test type or Bug issues exist; 26 cases remain unmapped. Active Sprint 1 is 6/11 Done (55%). See `JIRA_MINI_QA_SPRINT_COMPLIANCE.md` and the status reconciliation in `docs/ASSIGNMENT.md`. |
| Two infeasible structural basis paths | COMPLETE WITH JUSTIFICATION | PE-18 and RE-03 contradict validated non-empty input preconditions; see independence analysis. |

## 8. Reproducible commands

```powershell
python scripts/analyze_whitebox_cfg_basis.py --output docs/testing/BASIS_PATH_INDEPENDENCE_ANALYSIS.md
python scripts/trace_whitebox_executed_paths.py
python scripts/build_basis_path_traceability.py
.\mvnw.cmd -f white-box-assignment/pom.xml clean test jacoco:report
.\mvnw.cmd -f white-box-assignment/pom.xml org.pitest:pitest-maven:mutationCoverage
python scripts/append_basis_path_pdf_addendum.py
```

**Overall decision:** white-box deliverables are available for review; complete feasible-basis coverage is NOT VERIFIED. The full assignment is NOT READY FOR SUBMISSION: only one new application defect is confirmed locally, and live Jira Bug registration is unverified; 26 mappings are unresolved; authenticated Apex workflows, Xray execution, case-to-story hierarchy, required Jira evidence attachments, and final project export are missing. Current Jira findings and a compliance comment on `SVNQ-73` are documented; no Xray import or Jira test execution is claimed.


## Git synchronization result

The white-box implementation/evidence commit `e502a39d05201d8928f0ef2dd78c874cf0d1a153` and documentation commits `aecc0796743296175769e2f40b9efc044080c183` and `89339ae2979b11663f4cdbecbf36c0f80f703417` were pushed to `web-inventory/test/complete-app-verification`. After each push, a fetch confirmed exact local/remote equality (`0 0` divergence). This report correction is a docs-only follow-up. No force-push was used.
