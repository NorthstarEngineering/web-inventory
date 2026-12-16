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
