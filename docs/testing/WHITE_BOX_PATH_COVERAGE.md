# White-box basis-path and data-flow analysis

**Execution:** 2026-12-17, branch `test/complete-app-verification`
**Scope:** the five standalone White-Box assignment classes in `white-box-assignment/src/main/java/edu/svv/`. The classes are reconstructed from `docs/ASSIGNMENT.md` Sections 3.1–3.5; they are not original production implementations. `RunLengthCodec.decode` received a targeted control-flow refactor: the redundant leading-digit precheck was removed so the existing loop guard handles that invalid input with the required exception type.

## Measurement rules

- `V(G)` below is JaCoCo's per-method cyclomatic complexity (the basis size for a connected single-entry/single-exit CFG). It does **not** report which complete path vectors ran.
- Branch coverage is reported independently. Full branch coverage does not by itself prove basis-path coverage.
- The test names below are source-level witnesses for the listed path families. Loops admit arbitrarily many iteration counts, so all execution paths cannot be enumerated; the suite uses 0/1/multiple and specified boundary iteration counts.
- Exact report inputs are the current `white-box-assignment/target/site/jacoco/jacoco.xml` and PIT mutation XML. Their pre-rerun copies and the logs are under `docs/testing/evidence/final-technical-handoff-20261217/`.

## JaCoCo method complexity and branch evidence

| Class / method | V(G) | Branches covered | Test witnesses / path families |
|---|---:|---:|---|
| `PricingEngine.price` | 30 source CFG; 28 JaCoCo | 52/52 | `PricingEngineTest`: invalid list/tier/item/region paths; quantity and price validation; bulk tiers 9/10/50/100; taxable and exempt lines; tier thresholds; blank/valid/invalid coupons; PCT20 cap and GOLD exclusion; zero subtotal; shipping threshold and express combinations; stacked-discount cap; NaN rounding exception. |
| `PricingEngine.taxRate` | 6 | 7/7 | `taxRate_validRegions_returnsExpectedRate`, `taxRate_nullRegion_throwsIllegalArgumentException`, `taxRate_unknownRegion_throwsIllegalArgumentException`: null, four supported cases, default case. |
| `PricingEngine.round2` | 1 | n/a | All `price` results assert rounded outputs at two decimal places. |
| `CardValidator.isLuhnValid` | 8 source CFG; 9 JaCoCo | 16/16 | `isLuhnValid_0Iterations_emptyOrWhitespace_returnsFalse`, `isLuhnValid_1Iteration_singleDigit`, `isLuhnValid_2Iterations_twoDigits`, `isLuhnValid_typical16AndMax19Iterations_andNonDigit`: 0, 1, 2, 16 and 19 digit iterations; valid/invalid sums; digit/non-digit; doubled digit below/above 10. |
| `CardValidator.detectBrand` | 16 | 30/30 | `detectBrand_emptyOrNonDigit_returnsUnknown` and parameterized `detectBrand_boundariesAndMcdc`: VISA lengths, MasterCard 51/55 and 2221/2720 boundaries, length/prefix mismatches, AMEX 34/37 and invalid prefixes. |
| `CardValidator.isAcceptable` | 3 | 4/4 | `isAcceptable_knownBrandAndLuhnValid_returnsTrue`; `isAcceptable_unknownBrandOrInvalidLuhn_returnsFalse` covers unknown brand short-circuit and known brand with invalid checksum. |
| `CardValidator.normalize` | 2 | 2/2 | Null rejection in `nullInput_throwsIllegalArgumentException`; spaces/dashes normalized by valid-number tests. |
| `DateUtil.isLeapYear` | 5 | 8/8 | `isLeapYear_invalidYear_throwsIllegalArgumentException`, `isLeapYear_boundaries`: invalid, common, leap, century exception, 400-year rule. |
| `DateUtil.daysInMonth` | 6 | 8/8 | `daysInMonth_invalidInputs_throwsIllegalArgumentException`, `daysInMonth_validMonths`: invalid year/month, 31-day, 30-day, common February, leap February. |
| `DateUtil.dayOfYear` | 4 | 6/6 | `dayOfYear_invalidDay_throwsIllegalArgumentException`, `dayOfYear_loopBoundaries_janFebDec`: invalid lower/upper day, 0/1/11 loop iterations, common/leap-year result. |
| `DateUtil.daysBetween` | 6 | 10/10 | Same-year equal/forward/reversed; cross-year forward/reversed; no intermediate-year iteration; intermediate-year iteration with and without leap year; reversed multi-year span. See path table below. |
| `OrderStateMachine.pay`, `pack`, `ship`, `deliver` | 2 each | 2/2 each | `happyPath_newToDelivered_andRefundWithin30Days` covers each valid transition; `invalidTransitions_throwIllegalStateException` covers rejected calls. |
| `OrderStateMachine.cancel` | 4 | 6/6 | `cancel_fromNew_thenRefund_throwsIllegalStateException`, `cancel_fromPaid_thenRefund_succeeds`, `cancel_fromPacked_thenRefund_succeeds`, and invalid cancellation from SHIPPED/DELIVERED. |
| `OrderStateMachine.refund` | 6 | 10/10 | `refund_delivered_negativeDays_throwsIllegalArgumentException`, `refund_delivered_over30Days_throwsIllegalStateException`, `happyPath_newToDelivered_andRefundWithin30Days`, `refund_delivered_boundary0Days_succeeds`, paid-cancel refund and unpaid-cancel rejection. Detailed path classes below. |
| `RunLengthCodec.encode` | 8 | 14/14 | Null/empty/digit exception cases; single and repeated runs; outer and inner loop 0/1/multiple iterations; round-trip set. |
| `RunLengthCodec.decode` | 12 | 22/22 | Null/empty/leading digit/count 0 or 1/count 2/max/max+1, single and repeated runs, nested-loop cases. The leading-digit test now reaches the outer-loop digit guard. |

## Per-method cyclomatic complexity worksheet

Counts below come from the linked source CFGs after merging all method return/throw terminals into one synthetic exit. `P=1` for each connected method graph. `D` is independently counted as the sum of outgoing decision alternatives minus one at each decision (including switch alternatives); the decision cross-check is `D+1`. JaCoCo values are read from the current XML. Dashed helper-call exception annotations are explanatory and excluded from the intraprocedural graph. The Luhn discrepancy is described after the table.

| Method | N nodes | E edges | P | Calculation | V(G) | D+1 | JaCoCo V(G) | Cross-check |
|---|---:|---:|---:|---|---:|---:|---:|---|
| `PricingEngine.price` | 61 | 89 | 1 | `89−61+2(1)` | 30 | 28 | 28 | +2 source exception-exit edges; see note |
| `PricingEngine.taxRate` | 11 | 15 | 1 | `15−11+2(1)` | 6 | 6 | 6 | Match |
| `PricingEngine.round2` | 5 | 4 | 1 | `4−5+2(1)` | 1 | 1 | 1 | Match |
| `CardValidator.isLuhnValid` | 20 | 26 | 1 | `26−20+2(1)` | 8 | 8 | 9 | +1 bytecode branch; see note |
| `CardValidator.detectBrand` | 26 | 40 | 1 | `40−26+2(1)` | 16 | 16 | 16 | Match |
| `CardValidator.isAcceptable` | 8 | 9 | 1 | `9−8+2(1)` | 3 | 3 | 3 | Match |
| `CardValidator.normalize` | 6 | 6 | 1 | `6−6+2(1)` | 2 | 2 | 2 | Match |
| `DateUtil.isLeapYear` | 9 | 12 | 1 | `12−9+2(1)` | 5 | 5 | 5 | Match |
| `DateUtil.daysInMonth` | 12 | 16 | 1 | `16−12+2(1)` | 6 | 6 | 6 | Match |
| `DateUtil.dayOfYear` | 10 | 12 | 1 | `12−10+2(1)` | 4 | 4 | 4 | Match |
| `DateUtil.daysBetween` | 20 | 24 | 1 | `24−20+2(1)` | 6 | 6 | 6 | Match |
| `OrderStateMachine.getState` | 3 | 2 | 1 | `2−3+2(1)` | 1 | 1 | 1 | Match |
| `OrderStateMachine.pay` | 5 | 5 | 1 | `5−5+2(1)` | 2 | 2 | 2 | Match |
| `OrderStateMachine.pack` | 5 | 5 | 1 | `5−5+2(1)` | 2 | 2 | 2 | Match |
| `OrderStateMachine.ship` | 5 | 5 | 1 | `5−5+2(1)` | 2 | 2 | 2 | Match |
| `OrderStateMachine.deliver` | 5 | 5 | 1 | `5−5+2(1)` | 2 | 2 | 2 | Match |
| `OrderStateMachine.cancel` | 7 | 9 | 1 | `9−7+2(1)` | 4 | 4 | 4 | Match |
| `OrderStateMachine.refund` | 10 | 14 | 1 | `14−10+2(1)` | 6 | 6 | 6 | Match |
| `RunLengthCodec.encode` | 18 | 24 | 1 | `24−18+2(1)` | 8 | 8 | 8 | Match |
| `RunLengthCodec.decode` | 23 | 33 | 1 | `33−23+2(1)` | 12 | 12 | 12 | Match |

`CardValidator.isLuhnValid` source CFG has seven decision contributions: empty check, loop check, the two short-circuit character-range checks, `doubleDigit`, doubled-digit threshold, and checksum result; hence source `V=8`. Javac lowers `doubleDigit = !doubleDigit` to conditional bytecode (inspect with `javap -c`), and JaCoCo counts that compiler-generated conditional as one additional bytecode decision, reporting V=9. It does not add an independent source-level input choice. The diagram preserves the actual source operation as an action node; source CFG and bytecode metrics are kept distinct.

Historical baseline after the decoder guard fix: JaCoCo reported **1,071/1,083 instructions (98.89%)**, **203/203 branches (100%)**, **222/226 lines (98.23%)**, **26/30 methods (86.67%)**, **131/135 cyclomatic complexity covered (97.04%)**, and **10/10 classes**. The later 104-test final run and current XML are summarized under “Fresh aggregate gap review” below.

## Basis-path witnesses for `DateUtil.daysBetween`

`V(G)=6`; the six path classes below are distinguished by its same-year decision, endpoint-swap decision, and intermediate-year loop. Every path has a result assertion.

| Path | Control-flow condition | Test witness | Expected assertion |
|---|---|---|---|
| DB-1 | Same year; equal dates | `daysBetween_sameYear_returnsAbsoluteDifference` | 0 |
| DB-2 | Same year; different dates in either order | `daysBetween_sameYear_returnsAbsoluteDifference` | 10 both directions |
| DB-3 | Different years; input already chronological; no intermediate year | `daysBetween_adjacentYears_leapAndNonLeap` | 2024-12-31 → 2025-01-01 = 1 |
| DB-4 | Different years; reverse order; endpoint swap; no intermediate year | `daysBetween_adjacentYears_leapAndNonLeap` | 2025-01-01 → 2024-12-31 = 1 |
| DB-5 | Chronological endpoints; intermediate-year loop executes; includes leap year | `daysBetween_multiYearSpan_exercisesYearLoop`, `daysBetween_singleIntermediateLeapYear_detectsLeapYearMutation` | 1096 and 731 |
| DB-6 | Reverse endpoints; swap followed by intermediate-year loop | `daysBetween_reversedMultiYearSpanWithIntermediateLeapYear_remainsAbsolute` | 1096 |

The extra DB-6 test was added in this phase. It asserts an existing specified behavior (absolute difference), changes no implementation, and passed in the final 94-test run.

## Basis-path witnesses for `OrderStateMachine.refund`

`V(G)=6`. Preconditions are checked in order: negative day count first, then DELIVERED, then CANCELLED-and-paid.

| Path | Conditions/result | Test witness |
|---|---|---|
| RF-1 | `daysSinceDelivery < 0` → `IllegalArgumentException` | `refund_delivered_negativeDays_throwsIllegalArgumentException` |
| RF-2 | Nonnegative days, DELIVERED, `days > 30` → `IllegalStateException` | `refund_delivered_over30Days_throwsIllegalStateException` |
| RF-3 | Nonnegative days, DELIVERED, `days <= 30` → REFUNDED | happy path at 30 and `refund_delivered_boundary0Days_succeeds` |
| RF-4 | Not DELIVERED, CANCELLED and `paid=true` → REFUNDED | `cancel_fromPaid_thenRefund_succeeds`, `cancel_fromPacked_thenRefund_succeeds` |
| RF-5 | Not DELIVERED, CANCELLED and `paid=false` → `IllegalStateException` | `cancel_fromNew_thenRefund_throwsIllegalStateException` |
| RF-6 | Not DELIVERED and not CANCELLED → `IllegalStateException` | `invalidTransitions_throwIllegalStateException` from NEW/PAID/PACKED/SHIPPED; PAID/PACKED paths are also checked before cancellation. |

## MC/DC and loop evidence

- `PricingEngine.price`: the GOLD/SILVER tier predicates are independently varied by tier and threshold tests; `PCT20` applicability is varied with STANDARD versus GOLD while subtotal remains 100. SAVE10 threshold, line bulk thresholds, tax exemption, subtotal zero, coupon choice, shipping amount threshold and express mode have both outcomes asserted.
- `CardValidator.detectBrand`: parameterized tests exercise each supported prefix/length conjunction and the boundary outcomes that make the predicate false. They also distinguish the two MasterCard prefix ranges and the AMEX 34/37 alternatives.
- `CardValidator.isLuhnValid`: 0, 1, 2, 16 and maximum supported 19 digits are exercised. The input domain is a string and has no separate implementation-defined maximum; 19 is the maximum card-number test length required by the assignment's test plan.
- `RunLengthCodec`: encode/decode test sets cover empty, one-character, repeated, multiple-run, digit rejection, and explicit-count bounds including one million. This tests loop boundary classes; it is not a proof of all loop-count combinations.

## DateUtil all-definitions/all-uses review

| Method/local or parameter | Definitions | Uses and covering tests | Result |
|---|---|---|---|
| `dayOfYear(year, month, day)` | Parameters; `dim`; initial and loop-updated `total`; loop variable `m` | `year/month` feed `daysInMonth`; `dim` bounds `day`; `day` initializes `total`; `total` feeds every accumulation and return; `m` controls loop and month lookup. `dayOfYear_invalidDay_throwsIllegalArgumentException`, `dayOfYear_loopBoundaries_janFebDec`. | Every live definition reaches a use; zero/one/many loop iterations observed. |
| `daysBetween(y1,m1,d1,y2,m2,d2)` | Parameters; `day1/day2`; swap temporaries; initial and accumulated `days`; intermediate loop variable `y` | Parameters feed both `dayOfYear` calls and same-year/order conditions; `day1/day2` feed same-year difference and cross-year calculation; `days` reaches accumulation and return; `y` controls loop and `isLeapYear`. All `daysBetween_*` tests in the path table. | All live definitions reach a use. The source also assigns `tm`, `td`, and swapped `m1/d1/m2/d2` in the reversal block after the original dates have already been validated; those assignments have no later use. They are dead stores in the reconstructed implementation, not a specification defect. No source change was made. |

## Decoder branch fix and mutation survivors

- JaCoCo now reports 203/203 branches. The prior uncovered condition was moved from a redundant pre-loop check to the public outer-loop guard; the leading-digit test exercises its true edge and ordinary decode cases exercise false. This preserves the specified exception type and invalid-input behavior.
- Latest PIT run after the decoder change: **191 generated, 188 killed, 3 survived, 0 no-coverage** (98.43%). Survivors: `CardValidator.isLuhnValid` line 28 (`d > 9` versus `d >= 9`, doubled decimal digits cannot equal 9); line 32 (`sum += d` versus subtraction, negating the whole sum preserves divisibility by 10); and `DateUtil.daysBetween` line 48 (`y1 > y2` versus `y1 >= y2`, equal years return before this comparison). These mutants remain survivors; the analysis documents why the mutations are equivalent. Records: `white-box-assignment/target/pit-reports/mutations.xml`.

## Fresh aggregate gap review

The latest JaCoCo XML and HTML show 100% instruction, line, method, branch, and complexity coverage, including compiler-generated default constructors of the four utility classes. The same-package test asserts each public class is constructible:

| Aggregate gap | JaCoCo missed | Source item | Disposition |
|---|---:|---|---|
| Instructions | 0 | None | 1,083/1,083 covered |
| Lines | 0 | None | 226/226 covered |
| Methods | 0 | None | 30/30 covered |
| Complexity | 0 | None | 135/135 covered |
| Branches | 0 | None | 203/203 covered |

The constructor test checks class constructibility, a property of the public types, and does not change production code or JaCoCo configuration. Path coverage is tracked independently from JaCoCo. The updated exact-rank matrix has 122/124 executed vectors from selected structural bases. PE-18 and RE-03 are infeasible selected routes; alternate feasible-basis completeness remains NOT VERIFIED.

The three PIT survivors were rechecked in the fresh XML: (1) the doubled decimal digit can only be even, so `d > 9` and `d >= 9` behave identically; (2) `sum % 10 == 0` is unchanged when the accumulated sum is negated; (3) `daysBetween` returns in the equal-year branch before the mutated year-order comparison is reached. Thus all 188 distinguishable mutants are killed; 3/191 are equivalent survivors and are not counted as kills.

The additional bounded source-predicate exploration found ranks 27/28 for `PricingEngine.price` and 7/8 for `RunLengthCodec.encode`, including deterministic pricing lists of up to 12 items, 219 malformed-item-after-prefix cases, and encoder loop patterns through 100 characters. See [BASIS_PATH_INDEPENDENCE_ANALYSIS.md](BASIS_PATH_INDEPENDENCE_ANALYSIS.md) and `evidence/basis-path-final-20261217/feasible-path-rank-exploration-extended-v3.log`. This is not a JUnit run or a proof over all inputs; structural basis status remains 122/124 selected dimensions with feasible-basis completion NOT VERIFIED.

## Final white-box execution

Fresh commands: `.\mvnw.cmd -B -ntp -f white-box-assignment/pom.xml clean test` and `.\mvnw.cmd -B -ntp -f white-box-assignment/pom.xml org.pitest:pitest-maven:mutationCoverage`.
Latest results: **104 tests, 0 failures, 0 errors, 0 skipped**; JaCoCo **1,083/1,083 instructions, 203/203 branches, 226/226 lines, 30/30 methods, 135/135 complexity**; PIT **191 generated, 188 killed, 3 surviving equivalent mutants, 0 no-coverage**. Logs: `docs/testing/evidence/basis-path-final-20261217/maven-clean-test-jacoco.log` and `maven-pitest.log`. Preserved current report XML and verification: `docs/testing/evidence/whitebox-coverage-current-20261217/`; generated JaCoCo HTML/XML: `white-box-assignment/target/site/jacoco/`; PIT HTML/XML: `white-box-assignment/target/pit-reports/`.

## Method CFG index and assignment compliance

Each linked PNG is the rendered view of its neighboring Mermaid source (`.mmd`). All diagrams show a numbered entry, numbered decision/action nodes, directed edges, and normal/exception exits where present. The diagrams model method-local logic; dashed helper-call exception edges are contextual and are not counted as ordinary decision branches. PNGs were generated with Mermaid CLI; no source implementation changed.

| Class | Required method | CFG |
|---|---|---|
| PricingEngine | `price` | [PNG](diagrams/white-box-assignment/PricingEngine-price.png) · [source](diagrams/white-box-assignment/PricingEngine-price.mmd) |
| PricingEngine | `taxRate` | [PNG](diagrams/white-box-assignment/PricingEngine-taxRate.png) · [source](diagrams/white-box-assignment/PricingEngine-taxRate.mmd) |
| PricingEngine | `round2` | [PNG](diagrams/white-box-assignment/PricingEngine-round2.png) · [source](diagrams/white-box-assignment/PricingEngine-round2.mmd) |
| CardValidator | `isLuhnValid` | [PNG](diagrams/white-box-assignment/CardValidator-isLuhnValid.png) · [source](diagrams/white-box-assignment/CardValidator-isLuhnValid.mmd) |
| CardValidator | `detectBrand` | [PNG](diagrams/white-box-assignment/CardValidator-detectBrand.png) · [source](diagrams/white-box-assignment/CardValidator-detectBrand.mmd) |
| CardValidator | `isAcceptable` | [PNG](diagrams/white-box-assignment/CardValidator-isAcceptable.png) · [source](diagrams/white-box-assignment/CardValidator-isAcceptable.mmd) |
| CardValidator | `normalize` | [PNG](diagrams/white-box-assignment/CardValidator-normalize.png) · [source](diagrams/white-box-assignment/CardValidator-normalize.mmd) |
| DateUtil | `isLeapYear` | [PNG](diagrams/white-box-assignment/DateUtil-isLeapYear.png) · [source](diagrams/white-box-assignment/DateUtil-isLeapYear.mmd) |
| DateUtil | `daysInMonth` | [PNG](diagrams/white-box-assignment/DateUtil-daysInMonth.png) · [source](diagrams/white-box-assignment/DateUtil-daysInMonth.mmd) |
| DateUtil | `dayOfYear` | [PNG](diagrams/white-box-assignment/DateUtil-dayOfYear.png) · [source](diagrams/white-box-assignment/DateUtil-dayOfYear.mmd) |
| DateUtil | `daysBetween` | [PNG](diagrams/white-box-assignment/DateUtil-daysBetween.png) · [source](diagrams/white-box-assignment/DateUtil-daysBetween.mmd) |
| OrderStateMachine | `getState` | [PNG](diagrams/white-box-assignment/OrderStateMachine-getState.png) · [source](diagrams/white-box-assignment/OrderStateMachine-getState.mmd) |
| OrderStateMachine | `pay` | [PNG](diagrams/white-box-assignment/OrderStateMachine-pay.png) · [source](diagrams/white-box-assignment/OrderStateMachine-pay.mmd) |
| OrderStateMachine | `pack` | [PNG](diagrams/white-box-assignment/OrderStateMachine-pack.png) · [source](diagrams/white-box-assignment/OrderStateMachine-pack.mmd) |
| OrderStateMachine | `ship` | [PNG](diagrams/white-box-assignment/OrderStateMachine-ship.png) · [source](diagrams/white-box-assignment/OrderStateMachine-ship.mmd) |
| OrderStateMachine | `deliver` | [PNG](diagrams/white-box-assignment/OrderStateMachine-deliver.png) · [source](diagrams/white-box-assignment/OrderStateMachine-deliver.mmd) |
| OrderStateMachine | `cancel` | [PNG](diagrams/white-box-assignment/OrderStateMachine-cancel.png) · [source](diagrams/white-box-assignment/OrderStateMachine-cancel.mmd) |
| OrderStateMachine | `refund` | [PNG](diagrams/white-box-assignment/OrderStateMachine-refund.png) · [source](diagrams/white-box-assignment/OrderStateMachine-refund.mmd) |
| RunLengthCodec | `encode` | [PNG](diagrams/white-box-assignment/RunLengthCodec-encode.png) · [source](diagrams/white-box-assignment/RunLengthCodec-encode.mmd) |
| RunLengthCodec | `decode` | [PNG](diagrams/white-box-assignment/RunLengthCodec-decode.png) · [source](diagrams/white-box-assignment/RunLengthCodec-decode.mmd) |

### Complexity and scope interpretation

The per-method worksheet above now provides the requested source-CFG `V(G)=E−N+2P` calculation for all 20 methods. Counts use one connected component and join method return/throw terminals at the synthetic exit; dashed helper exception annotations are excluded. The decision-based `D+1` cross-check matches each source graph. The sole difference from JaCoCo is `CardValidator.isLuhnValid`: Java source has V=8, while compiled bytecode has V=9 because javac lowers boolean negation into a conditional branch. These are source-graph and bytecode metrics, respectively. No branch-to-path equivalence is asserted.

### Basis-path result: structural graph versus feasible inputs

The 20 source-CFG dimensions sum to 124. The 15 previously completed methods contribute 52 executed independent witnesses. The five remaining methods contribute 72 graph-theoretic dimensions, but two selected graph paths contradict the methods' non-empty input guards. Their exact executed route matrix has rank 70, giving **122/124 structural dimensions mapped (98.39%)**. Complete feasible-basis coverage remains NOT VERIFIED; an alternate feasible basis has not been ruled out. This is basis-path coverage, not exhaustive loop-path coverage.

| Method | Structural V(G) | Executed independent vectors | Other feasible dimension proven? | Status |
|---|---:|---:|---:|---|
| `PricingEngine.price` | 28 | 27 | — | PARTIAL / NOT VERIFIED; PE-18 selected route infeasible |
| `CardValidator.isLuhnValid` | 8 | 8 | Not separately established | Selected basis vectors executed |
| `CardValidator.detectBrand` | 16 | 16 | Not separately established | Selected basis vectors executed |
| `RunLengthCodec.encode` | 8 | 7 | — | PARTIAL / NOT VERIFIED; RE-03 selected route infeasible |
| `RunLengthCodec.decode` | 12 | 12 | Not separately established | Selected basis vectors executed |
| **Five methods** | **72** | **70** | **Not established** | **PARTIAL / NOT VERIFIED** |
| Previously mapped 15 methods | 52 | 52 | Previously documented mappings | Retained; exact rank not recomputed here |
| **All 20 methods** | **124** | **122** | **Not established** | **PARTIAL / NOT VERIFIED; two selected routes infeasible, alternate basis unresolved** |

Two graph-theoretic witness routes are infeasible:

- **PE-18 (`PricingEngine.price`)**: `00→01→02→03→05→06→07→18→25→26→27→34→61→35→43→44→45→46→48→49→52→59→EXIT`. It takes the item-iterator false edge immediately after validation. The precondition `items != null && !items.isEmpty()` guarantees the first iterator check is true. Other PE-18…PE-24 candidates share this impossible zero-iteration prefix; their differing downstream branches do not add another independent dimension.
- **RE-03 (`RunLengthCodec.encode`)**: `00→01→03→04→05→17→EXIT`. It initializes the encoder after the empty-input return and immediately takes `i < n` false. Reaching initialization requires non-empty input, so the first loop guard must be true. The other uncovered encode candidate uses the same zero-iteration constraint.

The graph generator verifies structural rank exactly over rational edge-traversal vectors; the source-level route audit verifies the tested inputs and independent execution-vector ranks. Detailed edge sequences, inputs, assertions, and execution results are in [BASIS_PATH_TRACEABILITY_MATRIX.md](BASIS_PATH_TRACEABILITY_MATRIX.md) and [BASIS_PATH_INDEPENDENCE_ANALYSIS.md](BASIS_PATH_INDEPENDENCE_ANALYSIS.md). Runtime bytecode path instrumentation is not installed, so the five-method route traces are source-derived from the exact test data; the named JUnit tests were executed and their assertions passed. Loop counts are not exhaustively enumerated.

### Previously documented numbered witnesses (52 independent vectors)

The following exact sequences are directly mapped to existing tests. A sequence names CFG node labels in order; loop backedges may repeat. `*` denotes any permitted loop repetitions and is not an exhaustive enumeration.

| Path ID | Method / node sequence | Existing JUnit witness | Outcome / coverage |
|---|---|---|---|
| TR-1 | `0→1→2→10` | `taxRate_nullRegion_throwsIllegalArgumentException` | null region exception |
| TR-2 | `0→1→3→4→5→11` | `taxRate_validRegions_returnsExpectedRate` | EU case |
| TR-3 | `0→1→3→4→6→11` | `taxRate_validRegions_returnsExpectedRate` | US-CA case |
| TR-4 | `0→1→3→4→7→11` | `taxRate_validRegions_returnsExpectedRate` | US-OR case |
| TR-5 | `0→1→3→4→8→11` | `taxRate_validRegions_returnsExpectedRate` | EG case |
| TR-6 | `0→1→3→4→9→10` | `taxRate_unknownRegion_throwsIllegalArgumentException` | default exception |
| R2-1 | `0→1→2→3→4` | `price_zeroUnitPrice_handlesZeroSubtotal`, `price_bulkDiscount_allTiersAndTaxExempt` | straight-line rounding; result fields asserted |
| CN-1 | `0→1→2→6` | `nullInput_throwsIllegalArgumentException` | null normalization exception |
| CN-2 | `0→1→3→4→5` | `detectBrand_boundariesAndMcdc`, `isLuhnValid_typical16AndMax19Iterations_andNonDigit` | non-null input normalization |
| CA-1 | `0→1→2→5→7` | `isAcceptable_unknownBrandOrInvalidLuhn_returnsFalse` | unknown-brand short-circuit |
| CA-2 | `0→1→2→3→4→6→7` | `isAcceptable_knownBrandAndLuhnValid_returnsTrue` | known brand, valid Luhn |
| CA-3 | `0→1→2→3→4→5→7` | `isAcceptable_unknownBrandOrInvalidLuhn_returnsFalse` | known brand, invalid Luhn |
| LY-1 | `0→1→2→11` | `isLeapYear_invalidYear_throwsIllegalArgumentException` | year below one |
| LY-2 | `0→1→3→8→9→10` | `isLeapYear_boundaries` | common year not divisible by four |
| LY-3 | `0→1→3→4→7→10` | `isLeapYear_boundaries` | leap non-century |
| LY-4 | `0→1→3→4→8→9→10` | `isLeapYear_boundaries` | century not divisible by 400 |
| LY-5 | `0→1→3→4→8→7→10` | `isLeapYear_boundaries` | century divisible by 400 |
| DM-1 | `0→1→2→12` | `daysInMonth_invalidInputs_throwsIllegalArgumentException` | invalid year |
| DM-2 | `0→1→3→10→12` | `daysInMonth_invalidInputs_throwsIllegalArgumentException` | invalid month/default |
| DM-3 | `0→1→3→4→11` | `daysInMonth_validMonths` | 31-day months |
| DM-4 | `0→1→3→5→11` | `daysInMonth_validMonths` | 30-day months |
| DM-5 | `0→1→3→6→7→8→11` | `daysInMonth_validMonths` | leap February |
| DM-6 | `0→1→3→6→7→9→11` | `daysInMonth_validMonths` | common February |
| DY-1 | `0→1→2→7→11` | `dayOfYear_invalidDay_throwsIllegalArgumentException` | lower day boundary |
| DY-2 | `0→1→2→3→7→11` | `dayOfYear_invalidDay_throwsIllegalArgumentException` | upper day boundary |
| DY-3 | `0→1→2→3→4→5→9→10` | `dayOfYear_loopBoundaries_janFebDec` | January, zero loop iterations |
| DY-4 | `0→1→2→3→4→5→6→5→9→10` | `dayOfYear_loopBoundaries_janFebDec` | February, one loop iteration |
| DB-1 | `0→1→2→3→4→19` | `daysBetween_sameYear_returnsAbsoluteDifference` | same-year return |
| DB-2 | `0→1→2→3→5→7→8→10→11→12→16→18→19` | `daysBetween_adjacentYears_leapAndNonLeap` | chronological common start year, no intermediate loop |
| DB-3 | `0→1→2→3→5→7→8→9→11→12→16→18→19` | `daysBetween_adjacentYears_leapAndNonLeap` | chronological leap start year, no intermediate loop |
| DB-4 | `0→1→2→3→5→6→8→9→11→12→16→18→19` | `daysBetween_adjacentYears_leapAndNonLeap` | reversed adjacent years and endpoint swap |
| DB-5 | `0→1→2→3→5→7→8→10→11→12→13→14→17→12→16→18→19` | `daysBetween_singleIntermediateLeapYear_detectsLeapYearMutation` | intermediate loop, leap-year outcome |
| DB-6 | `0→1→2→3→5→7→8→10→11→12→13→14→17→12→13→15→17→12→16→18→19` | `daysBetween_multiYearSpan_exercisesYearLoop` | multiple intermediate years, leap and common outcomes |
| OS-1 | `0→1→2` | `happyPath_newToDelivered_andRefundWithin30Days` | direct state read |
| PAY-1 | `0→1→3→4` | `happyPath_newToDelivered_andRefundWithin30Days` | valid NEW→PAID |
| PAY-2 | `0→1→2→5` | `invalidTransitions_throwIllegalStateException` | rejected pay transition |
| PACK-1 | `0→1→3→4` | `happyPath_newToDelivered_andRefundWithin30Days` | valid PAID→PACKED |
| PACK-2 | `0→1→2→5` | `invalidTransitions_throwIllegalStateException` | rejected pack transition |
| SHIP-1 | `0→1→3→4` | `happyPath_newToDelivered_andRefundWithin30Days` | valid PACKED→SHIPPED |
| SHIP-2 | `0→1→2→5` | `invalidTransitions_throwIllegalStateException` | rejected ship transition |
| DEL-1 | `0→1→3→4` | `happyPath_newToDelivered_andRefundWithin30Days` | valid SHIPPED→DELIVERED |
| DEL-2 | `0→1→2→5` | `invalidTransitions_throwIllegalStateException` | rejected deliver transition |
| CANCEL-1 | `0→1→4→6` | `cancel_fromNew_thenRefund_throwsIllegalStateException` | cancel from NEW |
| CANCEL-2 | `0→1→2→4→6` | `cancel_fromPaid_thenRefund_succeeds` | cancel from PAID |
| CANCEL-3 | `0→1→2→3→4→6` | `cancel_fromPacked_thenRefund_succeeds` | cancel from PACKED |
| CANCEL-4 | `0→1→2→3→5→7` | `invalidTransitions_throwIllegalStateException` | cancel rejected from later state |
| RF-1 | `0→1→2→10` | `refund_delivered_negativeDays_throwsIllegalArgumentException` | negative day count |
| RF-2 | `0→1→3→4→5→10` | `refund_delivered_over30Days_throwsIllegalStateException` | delivered, >30 days |
| RF-3 | `0→1→3→4→6→9` | `happyPath_newToDelivered_andRefundWithin30Days`, `refund_delivered_boundary0Days_succeeds` | delivered, inclusive 0..30 boundary |
| RF-4 | `0→1→3→7→8→6→9` | `cancel_fromPaid_thenRefund_succeeds`, `cancel_fromPacked_thenRefund_succeeds` | cancelled and previously paid |
| RF-5 | `0→1→3→7→8→5→10` | `cancel_fromNew_thenRefund_throwsIllegalStateException` | cancelled while unpaid |
| RF-6 | `0→1→3→7→5→10` | `invalidTransitions_throwIllegalStateException` | ineligible non-cancelled state |
| RLD-1 | `0→1→3→5→6→7→2→25` | `decode_leadingDigit_rejectedByLoopGuard` | leading digit rejected by loop guard; message asserted |
| RLD-2 | `0→1→3→5→6→7→8→9→10→11→12→(26→13→14→12)×7→15→16→(17→18)×1,000,000→17→6→23→24` | `decode_countAtAndAboveMax_boundary` | valid max count; digit loop and output loop boundary |
| RLD-3 | `0→1→3→5→6→7→8→9→10→11→12→(26→13→14→12)×6→26→13→14→2→25` | `decode_countAtAndAboveMax_boundary` | over-maximum count exception |
| RLD-4 | `0→1→3→5→6→7→8→9→10→11→12→26→13→14→12→15→2→25` | `decode_countBelow2_throwsIllegalArgumentException` | explicit count below minimum |
| RLD-5 | `0→1→3→5→6→7→8→9→20→6→23→24` | `roundTrip_validInputs_preservesOriginal` | single literal without explicit count |

The original 52 independent node-sequence witnesses remain in the table above. The final five-method route matrix adds 70 executed independent vectors, for 122/124 selected structural dimensions. Complete feasible-basis coverage remains NOT VERIFIED. The two infeasible dimensions are PE-18 and RE-03, whose impossible immediate zero-iteration paths are proven above. `decode("3a")` enters the loop digit guard and asserts the required exception message. JaCoCo branch coverage and basis-path rank are reported separately; exhaustive loop paths are not claimed.

### JaCoCo and PIT visual evidence

- Fresh JaCoCo result: [final summary screenshot](evidence/basis-path-final-20261217/jacoco-summary-final-crop-1000.png); previous RunLengthCodec detail: [screenshot](evidence/jacoco-runlengthcodec-branch-fix-20261217.png).
- Fresh PIT result: [final overview screenshot](evidence/basis-path-final-20261217/pit-overview-final-crop-1000.png); full HTML/XML is in `white-box-assignment/target/pit-reports/`. Pre-run reports are preserved under `evidence/pre-maximum-coverage-run-20261217/target/`.
- Fresh execution evidence: [final clean JUnit/JaCoCo log](evidence/basis-path-final-20261217/maven-clean-test-jacoco.log); [final PIT log](evidence/basis-path-final-20261217/maven-pitest.log); [PDF validation](evidence/basis-path-final-20261217/pdf-validation-final.log); exact CFG vectors and execution results in [traceability matrix](BASIS_PATH_TRACEABILITY_MATRIX.md).

### Instructor assignment compliance audit

Source: `docs/ASSIGNMENT.md` (sections 1–3). “Complete” means the artifact exists and supports the exact stated requirement. The PDF preserves the original 34-page body and four-page results addendum; a new current-results cover is added ahead of them. Two selected structural candidates are infeasible. Feasible-basis completeness is NOT VERIFIED.

| Requirement | Evidence location | Status |
|---|---|---|
| One JUnit 5 test class for each required production class | `white-box-assignment/src/test/java/edu/svv/*Test.java`; final run log | Complete |
| CFG for every listed method, numbered nodes and directed decisions | `diagrams/white-box-assignment/*.png` and `.mmd` (20 methods), atomic short-circuit paths shown | Complete |
| Cyclomatic complexity with visible `E−N+2P` calculation for every method | Per-method N/E/P/V worksheet and independent decision cross-check above | Complete; Luhn bytecode delta explained |
| Independent basis paths and exact node sequences for every method | 122/124 vectors from selected bases executed; PE-18 and RE-03 selected vectors infeasible; alternate feasible basis unresolved | PARTIAL / NOT VERIFIED |
| Test-method-to-path/condition/branch traceability | 52 previous mappings plus 70 new independent executed vectors; matrix contains exact evidence | PARTIAL — 122/124 selected vectors executed |
| PricingEngine price: 100% branch coverage, tier/coupon MC/DC, basis-path testing | JaCoCo 52/52 branches; 27/28 selected structural vectors executed; one zero-iteration graph path is infeasible | PARTIAL — selected structural basis has one infeasible route; alternate basis unresolved |
| PricingEngine taxRate statement and branch coverage | JaCoCo method table, test witnesses, `target/site/jacoco/` | Complete |
| Luhn loop 0/1/2/typical/max and branch coverage | test table, JaCoCo 16/16, JUnit source | Complete |
| detectBrand condition coverage, MC/DC on every compound condition, boundaries | Refined short-circuit CFG; `CardValidatorTest.detectBrand_boundariesAndMcdc`; 30/30 branches | Complete; path matrix rank 16/16 |
| DateUtil branch/BVA/loop plus all-defs/all-uses for two methods | method table, DateUtil data-flow table, JUnit tests; `daysBetween` exact sequences | Complete for documented tests/data-flow |
| OrderStateMachine valid/invalid transitions and refund path coverage | transition tests and RF paths | Complete for valid/invalid transition outcomes and listed refund path set; exhaustive path coverage not claimed |
| RunLengthCodec nested loops, branches, exceptions | JUnit source, JaCoCo 22/22 decode branches; latest logs/screenshots linked above | Branches 22/22; decode basis rank 12/12; encode basis rank 7/8 with one infeasible zero-iteration graph path |
| JaCoCo HTML report | `white-box-assignment/target/site/jacoco/index.html` and preserved evidence | Complete |
| PIT mutation report | `white-box-assignment/target/pit-reports/index.html`; survivor table and screenshot | Complete |
| Required screenshots and execution evidence | evidence directory above | Complete for coverage reports and JUnit run |
| `BUGS.md`: one entry for each discovered defect | `white-box-assignment/BUGS.md` records zero defects found against reconstructed source | Complete for reconstructed scope; original-source defect findings require instructor clarification |
| Named submission artifact `REPORT.pdf` | `white-box-assignment/REPORT.pdf`, original report plus final basis-path addendum; existing original/backup pages preserved | Complete after appended addendum validation |

### Remaining white-box handoff items

1. Instructor clarification is only needed if the assignment treats infeasible structural graph routes as mandatory executable tests. The two zero-iteration routes cannot be reached from the public input contract; their proofs and path IDs are recorded above.
2. Instructor clarification: original production `.java` classes are absent and the assignment warns code may differ from specification. `BUGS.md` can only support reconstructed-source conformance findings, not defects in unavailable instructor source.
