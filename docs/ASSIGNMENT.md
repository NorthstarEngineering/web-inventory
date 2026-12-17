# Software Verification & Validation — White-Box Testing Project

You are given a small Java code base (`src/main/java`). Using **JUnit 5**, design and implement a
white-box test suite. The specification of intended behaviour is in section 3. The code is NOT
guaranteed to match the specification. Finding where it does not is part of the assignment.

Do not modify anything under `src/main`. Put all tests under `src/test/java`.

## 1. Deliverables
1. `src/test/java/...` — your JUnit 5 tests (one test class per production class).
2. `REPORT.pdf` containing, for **every** method listed in section 2:
   - the control-flow graph (CFG) with numbered nodes,
   - cyclomatic complexity V(G) with the calculation shown,
   - the independent (basis) paths,
   - a traceability table: test method -> path / condition / branch it covers.
3. `BUGS.md` — one entry per defect you found: location, failing input, expected vs actual
   (according to the spec), and the test that exposes it.
4. JaCoCo HTML report (`mvn test` generates `target/site/jacoco`) and a PIT mutation report
   (`mvn test-compile org.pitest:pitest-maven:mutationCoverage`).

## 2. Required coverage criteria
| Unit | Required criterion |
|---|---|
| `PricingEngine.price` | Branch coverage 100%, **MC/DC** for the compound conditions in the tier and coupon logic, basis-path testing |
| `PricingEngine.taxRate` | Statement + branch coverage |
| `CardValidator.isLuhnValid` | Loop testing (0, 1, 2, typical, max iterations) + branch coverage |
| `CardValidator.detectBrand` | **Condition coverage + MC/DC** on every compound condition, boundary values |
| `DateUtil.*` | Branch coverage, boundary value analysis, loop testing, **data-flow (all-defs, all-uses)** for `dayOfYear` and `daysBetween` |
| `OrderStateMachine` | All-transitions coverage (valid and invalid) + path coverage of `refund` |
| `RunLengthCodec` | Loop testing (nested loops), branch coverage, exception paths |

Tests that merely raise a coverage percentage without meaningful assertions will lose marks
(see mutation score below).

## 3. Specification

### 3.1 `PricingEngine.price(items, tier, coupon, region, express)`
- Throws `IllegalArgumentException` for: null/empty list, null tier, null/unknown region, any null
  item, any item with quantity <= 0 or unit price < 0, any unknown coupon code.
- Line total = quantity x unitPrice, reduced by a bulk discount on that line:
  quantity >= 100 -> 15%; 50..99 -> 10%; 10..49 -> 5%; otherwise 0%.
- `subtotal` = sum of the discounted line totals.
- Tier discount (on subtotal): GOLD 10% if subtotal >= 50; SILVER 5% if subtotal >= 100;
  STANDARD none.
- Coupon (case-insensitive, whitespace trimmed; null/blank = no coupon):
  - `SAVE10`: flat 10 off if subtotal >= 50.
  - `PCT20`: 20% of subtotal, max 100 off; **not applicable** to GOLD customers.
  - `FREESHIP`: shipping becomes 0.
- Tier discount and coupon discount stack, but total discount never exceeds 25% of subtotal.
- Tax = (sum of discounted line totals of non-exempt items, scaled by the same fraction as the
  overall discount, i.e. discounted/subtotal) x regional rate.
  Rates: EU 20%, US-CA 8.25%, US-OR 0%, EG 14% (region is trimmed, case-insensitive).
- Shipping (unless FREESHIP): if (subtotal - discount) >= 200, free standard / 15 express;
  otherwise 10 standard / 25 express.
- total = subtotal - discount + tax + shipping. All reported amounts are rounded to 2 decimals.

### 3.2 `CardValidator`
- Spaces and dashes are ignored. `null` -> `IllegalArgumentException`.
- `isLuhnValid`: standard Luhn check; empty or any non-digit -> false.
- `detectBrand`: VISA = starts with 4, length 13/16/19. MASTERCARD = length 16 and prefix
  51-55 or 2221-2720 inclusive. AMEX = length 15, prefix 34 or 37. Anything else, including
  non-digit characters -> UNKNOWN.
- `isAcceptable`: known brand AND Luhn-valid.

### 3.3 `DateUtil` (proleptic Gregorian calendar, year >= 1)
- Standard leap-year rule. `daysInMonth` throws for month outside 1..12.
- `dayOfYear` throws `IllegalArgumentException` for year < 1 or invalid day.
- `daysBetween` returns the **absolute** number of days between two dates.

### 3.4 `OrderStateMachine`
- Flow: NEW -pay-> PAID -pack-> PACKED -ship-> SHIPPED -deliver-> DELIVERED.
- `cancel` allowed from NEW, PAID, PACKED only.
- `refund(days)`: from DELIVERED only if 0 <= days <= 30 (negative -> IllegalArgumentException,
  > 30 -> IllegalStateException); from CANCELLED only if the order had been paid.
- Any other call -> `IllegalStateException`.

### 3.5 `RunLengthCodec`
- `encode`: runs of length 1 are written as the char alone; longer runs as char + count
  (`"aaabcc"` -> `"a3bc2"`). Input containing digits -> `IllegalArgumentException`. Empty -> empty.
- `decode`: inverse of encode. An explicit count must be >= 2 and <= 1,000,000. A leading digit,
  or a count < 2, or a count > 1,000,000 -> `IllegalArgumentException` (and *only* that exception type).
- For any valid input, `decode(encode(x)).equals(x)`.

## Submission status reconciliation — 2026-12-17

This section maps the project state to the submission requirements supplied by the owner. It supplements the white-box assignment requirements above; it does not replace the original specification or claim submission readiness.

| Submission requirement | Completed and evidenced | Still missing / status |
|---|---|---|
| PDF report covering project requirements | `white-box-assignment/REPORT.pdf` is a validated 39-page PDF with current-results cover, preserved historical body, addendum, CFGs, JUnit/JaCoCo/PIT evidence, and limitations. | Not a complete final project submission: authenticated website execution, two verified new bugs, criterion mapping, Jira screenshots/export, and Xray records are not evidenced. **PARTIAL** |
| Requirement analysis; use the authoritative requirement count | This file is the white-box assignment source. The local traceability artifacts identify APP-REQ-01..04 and WB-REQ-01..05 where supported. | No separate authoritative Project Requirements file/count was verified; 26 black-box cases remain without authoritative criterion-level mapping. **INCOMPLETE** |
| Black-box cases in Jira | 87 stable case subtasks exist as SVNQ-74..SVNQ-160; 179 source steps and execution records are represented. Owner confirms Apex Inventory is the application under test. | All 87 remain children of Task SVNQ-73 instead of User Stories. Their descriptions have all 16 headings, but exact data, tester, environment, execution date, and screenshot fields are incomplete or unsuitable. 79 PASS entries refer to associated Apex automated suites, not live browser execution; eight authenticated cases remain unexecuted. SVNQ's nopCommerce title still needs Jira destination reconciliation. **INCOMPLETE** |
| Execute black-box tests using Xray | Existing Jira-native fallback has 87 cases; current project issue types are Subtask, Epic, Story, Bug, and Task. | No Xray Test issue type or Xray Test Set/Plan/Execution/Run entities are present. No Xray execution is claimed. **INCOMPLETE / BLOCKED BY PROJECT CONFIGURATION** |
| JUnit source, PDF evidence, and laptop execution | White-box source and tests are present in `white-box-assignment/`; latest recorded clean run is 104/104 passed, 0 failed/errors/skipped. JaCoCo screenshots/reports and PIT evidence are in the report/evidence folders. | A reviewer still needs the laptop and project dependencies to rerun; no reviewer-run result is claimed. **READY FOR REVIEW, NOT REVIEWED BY INSTRUCTOR** |
| JaCoCo coverage | Latest evidence: 100% instructions, branches, lines, methods, complexity, and classes. | These figures do not prove basis-path coverage. **COMPLETE FOR REPORTED JACOCO METRICS** |
| White-box basis-path coverage | 122/124 selected structural vectors have executed JUnit witnesses; PE-18 and RE-03 are infeasible selected routes. | Alternative feasible-basis completeness is NOT VERIFIED; do not call this 100% path coverage. **INCOMPLETE / NOT VERIFIED** |
| Agile: stories, testing tasks, sprint, board screenshot | Live Jira shows 16 Story issues; six distinct assignees appear on the current story/workstream issues. Active SVNQ Sprint 1 has 11 issues: 6 Done, 3 In Progress, 2 To Do (55% by issue count). | Stories are testing workstreams, not one user-facing feature story per student. The 87 case subtasks are parented to SVNQ-73; no case subtasks are parented to the stories. No sprint-board screenshot was verified. **INCOMPLETE** |
| At least two valid Jira Bugs | Two reproducible application defects are documented as `BUG-API-001` and `BUG-WEB-001` in `docs/testing/BUG_REPORT.md`. | Neither has a verified live Jira Bug record; actual Jira registration and supporting attachments remain outstanding. **INCOMPLETE** |
| Jira project export and link | Project SVNQ exists at <https://validation-verification-testing.atlassian.net/browse/SVNQ>. | A project export package has not been produced. **INCOMPLETE** |
| Final submission readiness | Existing source, evidence, and white-box PDF are available for review. | The assignment is **NOT READY FOR SUBMISSION** while the requirements above remain incomplete, especially live target-app verification, two genuine bugs, Xray execution, story hierarchy/board evidence, and requirement mapping. |

### Remaining work register (owner-requested summary)

| Work item | Current state | What remains to finish |
|---|---|---|
| White-box tests and JaCoCo | 104/104 JUnit tests pass; recorded JaCoCo metrics are 100% across instruction, branch, line, method, and complexity counters. | No known JaCoCo gap in the reconstructed classes. Original instructor source was not found, so results apply to the reconstructed implementations only. |
| Basis-path analysis | 122/124 selected structural vectors have executed witnesses; PE-18 and RE-03 were justified as infeasible. | A mathematically complete feasible independent basis has not been independently established. Do not describe this as 100% path coverage. |
| PIT | 188/191 mutants killed; three survivors have been analyzed as equivalent. | Mutation score remains 98.43%; the three are not killed. Retain the documented equivalence reasoning and instructor review caveat. |
| Requirement traceability | Source criteria are retained where available. | Find/obtain authoritative IDs and criteria for 26 unmapped cases; verify source requirement count. |
| Target website and black-box execution | Owner confirms Apex Inventory; 87 Jira case records are based on Apex workflows. | Resolve whether SVNQ is the intended Jira destination despite its nopCommerce title; supply/confirm authorized test URL and data approval. 79 statuses reflect repository suites, not live browser tests; eight authenticated cases are To Do. |
| New defects | Two genuine defects confirmed: malformed public login JSON returns 401 instead of 400; login page shows Poshinki branding instead of the owner-confirmed Apex Inventory identity. Focused Playwright witnesses and evidence exist. | Authenticated workflows need valid access and may expose other defects. Jira Bug count remains zero until actual records are created. |
| Jira/Xray | Jira-native cases SVNQ-74..160 remain under Task SVNQ-73; live connector audit is documented. | Reconcile feature-story hierarchy and case values, configure/authorize Xray (no Xray issue type currently), execute cases, attach screenshots, and produce project export. |
| Agile evidence | Sprint 1 has 11 issues: 6 Done, 3 In Progress, 2 To Do (55%); six assignees observed on workstream stories. | Verify the team roster and per-student feature stories, create the required hierarchy only after mapping is approved, and capture a genuine sprint-board screenshot. |
| Submission report/package | White-box PDF is 39 pages and validated for that assignment. | Prepare the complete project report as an editable Word document at the end, after results are settled; ensure the final PDF covers the whole assignment, then collect export, source, screenshots, and Jira link. |
| Final readiness | NOT READY FOR SUBMISSION. | Resolve or explicitly document the owner/instructor dependencies above and perform a final evidence consistency audit. |

### Current live Jira audit basis

The connector audit of `parent = SVNQ-73` returned all 92 children in one page: 87 source cases and five management subtasks. The 87 case descriptions contain the 16 required headings, but values include `N/A` for Parent User Story, automated test runner instead of an identified responsible tester, test actions instead of concrete values, “screenshot not recorded,” test-class names rather than a browser environment, and unrecorded execution dates. The connector returned no attachment entries or issue links for those 87 cases; the Jira migration banner said attachment/search data might be incomplete, so attachment absence should be rechecked after indexing finishes. A Jira compliance comment containing these findings was added to SVNQ-73 (comment 10065); no case statuses or parent fields were changed.

