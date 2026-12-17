# Basis-path execution evidence — 2026-12-17

## Actual commands and results

Commands were run from the repository root `D:\Restaurant-Inventory-Branches-Management-system` on branch `test/complete-app-verification`.

| Command | Result | Evidence |
|---|---|---|
| `python scripts/analyze_whitebox_cfg_basis.py --output docs/testing/BASIS_PATH_INDEPENDENCE_ANALYSIS.md` | PASS. Structural ranks exactly equal V(G): price 28, Luhn 8, brand 16, encode 8, decode 12. | `BASIS_PATH_INDEPENDENCE_ANALYSIS.md` |
| `python scripts/trace_whitebox_executed_paths.py` | PASS. Exact source-level route matrix ranks: price 27, Luhn 8, brand 16, encode 7, decode 12. | Reproducible from script; summary also recorded in `BASIS_PATH_TRACEABILITY_MATRIX.md`. |
| `python scripts/build_basis_path_traceability.py` | PASS for generating the matrix. 52 prior independent mappings + 70 new executed vectors = 122/124 structural dimensions; feasible-basis completeness remains NOT VERIFIED. | `BASIS_PATH_TRACEABILITY_MATRIX.md` |
| `python -m py_compile scripts/analyze_whitebox_cfg_basis.py scripts/trace_whitebox_executed_paths.py scripts/build_basis_path_traceability.py` | PASS. | Command result; no syntax errors. |
| `.\mvnw.cmd -f white-box-assignment/pom.xml clean test jacoco:report` | PASS. 104 tests, 0 failures, 0 errors, 0 skipped. | `evidence/basis-path-final-20261217/maven-clean-test-jacoco.log`; fresh reports in `white-box-assignment/target/site/jacoco/`. |
| `.\mvnw.cmd -f white-box-assignment/pom.xml org.pitest:pitest-maven:mutationCoverage` | PASS. 191 mutants generated, 188 killed, 3 survived, 0 no-coverage. | `evidence/basis-path-final-20261217/maven-pitest.log`; fresh reports in `white-box-assignment/target/pit-reports/`. |

The initial direct `mvn` invocation failed because Maven is not installed on PATH. The checked-in `mvnw.cmd` wrapper succeeded and was used for the recorded test and PIT runs.

## Actual final measurements

- JUnit: **104 passed, 0 failed, 0 errors, 0 skipped**.
- JaCoCo: **1,083/1,083 instructions, 203/203 branches, 226/226 lines, 30/30 methods, 135/135 complexity, 10/10 classes**.
- PIT: **188/191 killed (98.43%), 3 survived, 0 no-coverage**. The three survivors remain equivalent per the existing mutation analysis; no threshold/configuration manipulation occurred.
- Basis paths: **122/124 structural dimensions executed**; two selected structural candidates are infeasible because they immediately exit a loop after a precondition guarantees non-empty input; this does not prove an alternate feasible basis is impossible. This does not establish a complete feasible basis; alternate feasible vectors have not been ruled out. This does not claim exhaustive loop-path coverage.

## Added/extended JUnit evidence

| Test location | Test / input | Expected assertion | Result |
|---|---|---|---|
| `RunLengthCodecTest` | `encode_twoCharacterRun_encodesMinimumExplicitCount`, `aa` | `a2` | PASS in clean 104-test run |
| `RunLengthCodecTest` | `decode_minimumExplicitCount_thenLiteral_decodesBothSegments`, `a2b` | `aab` | PASS |
| `RunLengthCodecTest` | `decode_countRunAtEnd_andAfterLiteral_decodesRun`, `a2`, `ab2` | `aa`, `abb` | PASS |
| `RunLengthCodecTest` | `decode_countBelow2_throwsIllegalArgumentException`, added `a1b` | `IllegalArgumentException` | PASS |
| `CardValidatorTest` | parameterized brand boundary `510000000000` | `UNKNOWN` | PASS |

No production source was changed. The path tracer reconstructs method decisions from actual JUnit data and source; it is not runtime branch instrumentation. Each listed test method was executed in the recorded full suite and its assertions passed.
