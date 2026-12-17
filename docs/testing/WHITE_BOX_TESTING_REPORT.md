# White-box testing report

## Scope

The five classes under `white-box-assignment/src/main/java/edu/svv/` are reconstructions from `docs/ASSIGNMENT.md` Sections 3.1–3.5; they are not recovered instructor production source. Method CFGs are indexed under [diagrams/white-box-assignment/](diagrams/white-box-assignment/). Basis-path evidence and instructor requirement audit are in [WHITE_BOX_PATH_COVERAGE.md](WHITE_BOX_PATH_COVERAGE.md).

## Current execution (2026-12-17)

Fresh clean-run command: `.\mvnw.cmd -B -ntp -f white-box-assignment/pom.xml clean test`.

Latest result: **100 passed, 0 failed, 0 errors, 0 skipped.** The run includes combined pricing witnesses, VISA length 17/18 boundaries, alternating run-length encode cases, multi-digit decode counts, and a constructibility assertion for each public reconstructed class.

### JaCoCo

- Instructions: **1,083/1,083 (100%)**
- Branches: **203/203 (100%)**
- Lines: **226/226 (100%)**
- Methods: **30/30 (100%)**
- Cyclomatic complexity: **135/135 (100%)**
- Classes: **10/10 (100%)**

The previous missed `RunLengthCodec.decode` branch is now covered. The redundant pre-loop leading-digit check was removed, so `decode("3a")` enters the existing in-loop digit guard, throws `IllegalArgumentException`, and reaches its true edge. Ordinary decode tests reach the false edge. This preserves the specified invalid-input behavior; no branch result is inferred from path coverage.

### PIT

Fresh clean-build run: **191 generated; 188 killed; 3 survived; 0 without coverage** (98.43%). Three survivors are individually analyzed in [WHITE_BOX_PATH_COVERAGE.md](WHITE_BOX_PATH_COVERAGE.md); they remain survivors, not kills. Under public valid inputs, the 188 distinguishable mutants are all killed (188/188); the three survivors are equivalent and cannot be killed by a meaningful test.

### Coverage comparison and gap disposition

| Metric | Before | Fresh run | Target | Status / reason |
|---|---:|---:|---:|---|
| Branch coverage | 100% | 203/203 (100%) | 100% | Met |
| Instruction coverage | 98.89% | 1,083/1,083 (100%) | 100% | Met |
| Line coverage | 98.23% | 226/226 (100%) | 100% | Met |
| Method coverage | 86.67% | 30/30 (100%) | 100% | Met; same-package test asserts constructibility of all four public classes |
| Complexity coverage | 97.04% | 135/135 (100%) | 100% | Met |
| Basis-path traceability | 42% | 52/124 vectors (15/20 methods) | 100% feasible | Incomplete; see path report. This is a mapping status, not a JaCoCo metric |
| PIT mutation score | 98.43% | 188/191 (98.43%) | 100% killable | 188/188 killable mutants killed; three survivors analyzed equivalent |

The former four aggregate misses were compiler-generated default constructors of `PricingEngine`, `CardValidator`, `DateUtil`, and `RunLengthCodec`. The current suite includes a same-package test that asserts each public class can be constructed; the resulting JaCoCo report covers all 30 methods and all report counters. This remains separate from basis-path coverage.

**Additional test scenarios:** combined pricing routes, VISA 17/18-digit boundary inputs, and public-class constructor accessibility. The exact basis-vector traceability target remains incomplete; JaCoCo 100% does not establish complete basis-path mapping.

## Evidence

- JUnit/JaCoCo log: [white-box-branch-fix-20261217.log](evidence/white-box-branch-fix-20261217.log)
- PIT log: [white-box-branch-fix-pit-20261217.log](evidence/white-box-branch-fix-pit-20261217.log)
- Fresh clean test log: [maximum-coverage-clean-test-20261217.log](evidence/maximum-coverage-clean-test-20261217.log)
- Fresh PIT log: [maximum-coverage-pit-20261217.log](evidence/maximum-coverage-pit-20261217.log)
- Latest combined test/JaCoCo log: [maximum-coverage-path-method-iteration-20261217.log](evidence/maximum-coverage-path-method-iteration-20261217.log)
- Latest PIT log: [maximum-coverage-path-method-pit-20261217.log](evidence/maximum-coverage-path-method-pit-20261217.log)
- Latest path-witness JUnit log: [maximum-coverage-path-witnesses-iteration-20261217.log](evidence/maximum-coverage-path-witnesses-iteration-20261217.log)
- Latest path-witness PIT log: [maximum-coverage-path-witnesses-pit-20261217.log](evidence/maximum-coverage-path-witnesses-pit-20261217.log)
- Baseline comparison: [coverage-comparison-20261217.txt](evidence/maximum-coverage-comparison-20261217.txt); the clean-run counters match the preserved pre-run reports.
- JaCoCo HTML/XML/CSV: `white-box-assignment/target/site/jacoco/`
- PIT HTML/XML: `white-box-assignment/target/pit-reports/`
- JaCoCo screenshots: [fresh aggregate](evidence/jacoco-summary-maximum-coverage-20261217.png), [previous RunLengthCodec detail](evidence/jacoco-runlengthcodec-branch-fix-20261217.png)
- PIT screenshot: [fresh overview](evidence/pit-overview-maximum-coverage-20261217.png)
- Pre-change reports preserved at `docs/testing/evidence/20261217-decode-branch-fix-before-run/`.
- PDF merge validation: [verification log](evidence/white-box-pdf-validation-20261217.txt); original report preserved at [pre-update copy](evidence/REPORT-original-before-white-box-addendum-20261217.pdf).

## Status and limitations

Source-CFG `E−N+2P` complexity is calculated for all 20 methods in [WHITE_BOX_PATH_COVERAGE.md](WHITE_BOX_PATH_COVERAGE.md). Exact basis-path node sequences with JUnit witnesses are complete for 15/20 methods (52/124 vectors); five methods still lack complete vector mapping. JaCoCo's 100% counters do not establish path coverage. The instructor-named [REPORT.pdf](../../white-box-assignment/REPORT.pdf) contains a technical supplement and the preserved original pages. The five original instructor implementations are unavailable, so defects in that source cannot be established; `BUGS.md` reports reconstructed-source findings only.
