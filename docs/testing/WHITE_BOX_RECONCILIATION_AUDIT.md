# White-box reconciliation audit

Date: 2026-12-17
Scope: white-box basis-path state only; no test suites were rerun.

## Conclusion

The reported **122/124 (98.39%)** is the rank/count of executed route vectors selected by the current structural path analysis. It is not a proof of 100% feasible basis-path coverage. The two omitted selected vectors (PE-18 and RE-03) are documented as infeasible under input guards, but the reports explicitly say that an alternative feasible basis has not been ruled out. Therefore the strongest supported status is **122 executed independent vectors; complete feasible-basis coverage NOT VERIFIED**.

## Evidence inspected

- `docs/testing/WHITE_BOX_PATH_COVERAGE.md`: 20 source CFGs/methods; structural dimension total 124; current selected route rank 122; PE-18 and RE-03 infeasibility discussion; JaCoCo table and branch metrics.
- `docs/testing/BASIS_PATH_INDEPENDENCE_ANALYSIS.md`: exact-rational structural matrix analysis and method-level dimensions.
- `docs/testing/BASIS_PATH_TRACEABILITY_MATRIX.md`: current route-to-test mapping and execution status.
- `docs/testing/BASIS_PATH_AUTONOMOUS_PROGRESS.md`: expressly withdraws earlier “122/122 feasible” wording because infeasibility of two selected routes does not establish feasible path-space dimension.
- `docs/testing/FINAL_TESTING_ACCEPTANCE_REPORT.md`: latest high-level result and limitations.
- `docs/testing/FINAL_TECHNICAL_HANDOFF.md`: contains both current 122/124 caveats and stale historical 52/124 statements in older dated entries.
- `docs/testing/GITHUB_SYNCHRONIZATION_REPORT.md`: distinguishes initial 52/124 snapshot from later 122/124 result and notes superseded claims.

## JaCoCo/PIT status as represented in current reports

The latest recorded JaCoCo evidence is 1,083/1,083 instructions, 203/203 branches, 226/226 lines, 30/30 methods, 135/135 complexity, and 10/10 classes, from the 104-test run. Latest recorded PIT result is 191 generated, 188 killed, 3 surviving equivalent mutants, 0 no-coverage, reported score 98.43%. These are reported artifacts; this audit did not regenerate or independently rerun them.

## Stale count treatment

The 52/124 number remains in historical dated sections of `FINAL_TECHNICAL_HANDOFF.md` and in `GITHUB_SYNCHRONIZATION_REPORT.md` as the initial synchronization snapshot. Those entries are not the latest result, but readers can encounter them. The current report sections label them historical and point to the later 122/124 analysis. No document should globally replace them because that would erase accurate history.

## Remaining technical work

1. Independently establish whether the feasible path-vector space has rank 122 or 124, or provide a valid alternative feasible basis with rank evidence.
2. If 124 is not achievable, identify the mathematically justified feasible dimension and witnesses; distinguish this from the selected two infeasible vectors.
3. Validate each matrix row against actual CFG edge encoding and an actually executed JUnit witness. Existing scripts provide source-level route inference, not runtime instrumentation of CFG edges; do not imply direct runtime path tracing.
4. Keep JaCoCo branch coverage, source basis-path coverage, MC/DC, and exhaustive loop-path coverage distinct.
5. Instructor source provenance remains separate: these are reconstructed classes, so coverage conclusions apply only to these implementations.

## Commands and execution

Read-only inspection used `Get-Content`, `Select-String`, and `rg` across `docs/testing` and `white-box-assignment`. No tests were executed and no production/test source changed. This audit file was created as the task deliverable.

