# White-box testing report

## Scope

The five classes under `white-box-assignment/src/main/java/edu/svv/` are reconstructions from `docs/ASSIGNMENT.md` Sections 3.1–3.5; they are not recovered instructor production source. Method CFGs are indexed under [diagrams/white-box-assignment/](diagrams/white-box-assignment/). Basis-path evidence and instructor requirement audit are in [WHITE_BOX_PATH_COVERAGE.md](WHITE_BOX_PATH_COVERAGE.md).

## Current execution (2026-12-17)

Fresh clean-run command: `.\mvnw.cmd -B -ntp -f white-box-assignment/pom.xml clean test`.

Latest result: **104 passed, 0 failed, 0 errors, 0 skipped.** Added witnesses cover the minimum two-character encoder run, decoder count-run endings and invalid count-terminator, plus a non-VISA 12-digit brand boundary. Prior combined pricing, VISA 17/18, alternating runs, multi-digit counts, and constructor checks remain.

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
| Basis-path traceability | 52/124 baseline | 122/124 selected structural dimensions executed; feasible-basis completeness NOT VERIFIED (20/20 methods have path records) | NOT VERIFIED | PARTIAL: PE-18 and RE-03 selected vectors are infeasible; no proof excludes an alternate feasible basis |
| PIT mutation score | 98.43% | 188/191 (98.43%) | 100% killable | 188/188 killable mutants killed; three survivors analyzed equivalent |

The former four aggregate misses were compiler-generated default constructors of `PricingEngine`, `CardValidator`, `DateUtil`, and `RunLengthCodec`. The current suite includes a same-package test that asserts each public class can be constructed; the resulting JaCoCo report covers all 30 methods and all report counters. This remains separate from basis-path coverage.

**Additional test scenarios:** minimum encode run (`aa`→`a2`), decode inputs `a2b`, `a2`, `ab2`, malformed `a1b`, and non-VISA length boundary `510000000000`. Exact rational edge-vector independence and source-level traces are documented in [BASIS_PATH_INDEPENDENCE_ANALYSIS.md](BASIS_PATH_INDEPENDENCE_ANALYSIS.md) and [BASIS_PATH_TRACEABILITY_MATRIX.md](BASIS_PATH_TRACEABILITY_MATRIX.md). JaCoCo 100% remains distinct from path evidence.

## Evidence

- JUnit/JaCoCo log: [white-box-branch-fix-20261217.log](evidence/white-box-branch-fix-20261217.log)
- PIT log: [white-box-branch-fix-pit-20261217.log](evidence/white-box-branch-fix-pit-20261217.log)
- Fresh clean test log: [maximum-coverage-clean-test-20261217.log](evidence/maximum-coverage-clean-test-20261217.log)
- Fresh PIT log: [maximum-coverage-pit-20261217.log](evidence/maximum-coverage-pit-20261217.log)
- Latest combined test/JaCoCo log: [maximum-coverage-path-method-iteration-20261217.log](evidence/maximum-coverage-path-method-iteration-20261217.log)
- Latest PIT log: [maximum-coverage-path-method-pit-20261217.log](evidence/maximum-coverage-path-method-pit-20261217.log)
- Latest path-witness JUnit/JaCoCo log: [final clean run](evidence/basis-path-final-20261217/maven-clean-test-jacoco.log)
- Latest path-witness PIT log: [final PIT log](evidence/basis-path-final-20261217/maven-pitest.log)
- Baseline comparison: [coverage-comparison-20261217.txt](evidence/maximum-coverage-comparison-20261217.txt); the clean-run counters match the preserved pre-run reports.
- JaCoCo HTML/XML/CSV: `white-box-assignment/target/site/jacoco/` (fresh 104-test report)
- PIT HTML/XML: `white-box-assignment/target/pit-reports/`
- Preserved current JaCoCo/PIT XML and report verification: [whitebox-coverage-current-20261217](evidence/whitebox-coverage-current-20261217/)
- Exact source-predicate rank exploration: [latest extended output](evidence/basis-path-final-20261217/feasible-path-rank-exploration-extended-v3.log); rerunnable with `python scripts/audit_whitebox_feasible_path_rank.py`
- JaCoCo screenshots: [current 104-test aggregate](evidence/basis-path-final-20261217/jacoco-summary-final-crop-1000.png), [previous RunLengthCodec detail](evidence/jacoco-runlengthcodec-branch-fix-20261217.png)
- PIT screenshot: [current PIT overview](evidence/basis-path-final-20261217/pit-overview-final-crop-1000.png)
- Pre-change reports preserved at `docs/testing/evidence/20261217-decode-branch-fix-before-run/`.
- PDF final validation: [verification log](evidence/basis-path-final-20261217/pdf-validation-final.log); base report preserved at [pre-addendum copy](evidence/REPORT-before-basis-path-addendum-20261217.pdf).

## Status and limitations

Source-CFG `E−N+2P` complexity is calculated for all 20 methods in [WHITE_BOX_PATH_COVERAGE.md](WHITE_BOX_PATH_COVERAGE.md). The selected route matrix has rank 122/124. PE-18 and RE-03 are infeasible selected zero-iteration routes; alternate feasible-basis completeness has not been established. JaCoCo's 100% counters do not establish path coverage. The instructor-named [REPORT.pdf](../../white-box-assignment/REPORT.pdf) retains its original pages and includes a dated final-results addendum. The five original instructor implementations are unavailable, so `BUGS.md` reports reconstructed-source conformance only.
