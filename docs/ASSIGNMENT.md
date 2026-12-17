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

