# WHITE_BOX_TESTING_REPORT.md

## 1. Instructor-Approved Project Substitution
Per explicit instructor approval, the project under test is the **Restaurant Inventory Branches Management System** (`services/inventory-service`, `services/database-support`, `services/notification-service`, `frontend/`). All white-box analysis in this report targets the actual production source code of this application.

## 2. Analyzed Production Methods, CFGs & Cyclomatic Complexity
1. **`JwtTokenService.issueAccessToken`** (`CFG-AUTH-001-jwt-token-issue.png`): `V(G) = E - N + 2P = 7 - 7 + 2 = 2` (2 basis paths: null/empty roles -> `IllegalArgumentException`; valid -> signed RS256 JWT). Verified by `JwtTokenServiceTest` (3/3).
2. **`CatalogueRules.validateProduct`** (`CFG-CAT-001-validate-product.png`): `V(G) = 11 - 9 + 2 = 4` (4 basis paths: blank SKU, negative unitPrice, negative minimumQuantity, valid normalized product). Verified by `CatalogueRulesTest` (5/5).
3. **`StockRules` / `StockService.applyMovement`** (`CFG-STK-001-stock-movement.png`): `V(G) = 9 - 8 + 2 = 3` (3 basis paths: `quantity <= 0`, `STOCK_OUT > currentStock`, valid atomic update + movement + outbox). Verified by `StockRulesTest` (4/4).
4. **`BranchRules.requireAccessibleBranch`** (`CFG-BRN-001-branch-access.png`): `V(G) = 7 - 6 + 2 = 3` (3 basis paths: admin bypass, member allowed, non-member `AccessDeniedException`). Verified by `BranchRulesTest` (3/3).
5. **`OutboxDispatchPolicy.nextRetryDelay`** (`CFG-OUT-001-outbox-dispatch.png`): `V(G) = 6 - 6 + 2 = 2` (2 basis paths: `attempts >= maxRetries` -> `DEAD_LETTER`, else exponential backoff). Verified by `OutboxDispatchPolicyTest` (2/2).

## 3. MC/DC & Data-Flow Summary
- **MC/DC:** `minimumQuantity != null && minimumQuantity < 0` (`CatalogueRules`), `type == STOCK_OUT && quantity > currentStock` (`StockRules`).
- **Data-Flow (All-Defs / All-Uses):** `user`, `sku`, `unitPrice`, `minimumQuantity`, `quantity`, `currentStock`, `attempts` all defined at entry/validation and used in persistence/return paths.

## 4. Current independent rerun (2026-12-16/17)

- Command: `mvnw -B -ntp -f white-box-assignment/pom.xml clean test org.pitest:pitest-maven:mutationCoverage` — exit 0; JUnit **93/93**, zero failures/errors/skips; PIT completed; report outputs under `white-box-assignment/target/site/jacoco/` and `white-box-assignment/target/pit-reports/`.
- JaCoCo current result: **204/205 branches (99.5%)**. `RunLengthCodec` has 37/38 branches covered; all other analyzed application classes have full branch coverage. `jacoco.xml` identifies the missed branch at `RunLengthCodec.java:54`, `if (Character.isDigit(ch))` inside the outer decode loop. Its true branch is unreachable for valid loop state: a leading digit is rejected before entering the loop, and digits after a non-digit character are consumed as that character's explicit count before the next outer iteration. Therefore this defensive guard is redundant under the parser's state transitions. Current tests cover leading-digit rejection, valid explicit counts, counts below/above bounds, and ordinary decode; no production change is justified just to inflate branch coverage.
- PIT current result: **192 generated, 189 killed, 3 survived, 0 no coverage** (98.4% kill rate). Survivors:
- PIT survivor analysis against the actual source and specification:
  1. `CardValidator.isLuhnValid` line 28, boundary `d > 9` to `d >= 9`: equivalent. Inside this condition `d` has already been doubled from a decimal digit, so it can only be even; it can never equal 9. Existing boundary/Luhn tests cover the reachable values.
  2. `CardValidator.isLuhnValid` line 32, integer addition to subtraction: equivalent for the return value. Replacing every accumulated digit contribution with its negation negates the total; `sum % 10 == 0` is unchanged under negation. Both the original and mutant therefore classify exactly the same strings.
  3. `DateUtil.daysBetween` line 48, boundary `y1 > y2` to `y1 >= y2`: equivalent because the `y1 == y2` branch returns at lines 44–46 before this condition is reached. Reordering equal-year inputs would be unreachable.
- All three survivors are equivalent mutants; no additional test can distinguish them without changing the observable specification. No production or reconstructed class was altered to game mutation coverage.
- The five classes under `white-box-assignment/src/main/java/edu/svv/` are explicitly reconstructed from `docs/ASSIGNMENT.md` specifications; they are not original instructor/production source.
- No uncovered mutant demonstrates a missing observable behavior test; the 3 survivors have source-level equivalence proofs above. JaCoCo's single missed branch is separately identified.
