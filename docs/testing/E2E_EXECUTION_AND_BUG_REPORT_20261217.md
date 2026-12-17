# E2E Execution & Bug Report — 2026-12-17

**Target Application:** Apex Inventory (`http://127.0.0.1:5174` Vite dev server -> `http://127.0.0.1:8080` `inventory-service`)  
**Browser / Environment:** Chromium (Playwright Desktop Chrome), Windows 11, Java 21, PostgreSQL 16  
**Execution Date:** 2026-12-17  
**Run Summary:** 5 PASS, 3 FAIL (`TC-E2E-001`, `BUG-API-001`, `TC-DESC-002`), 7 NOT RUN (`TC-E2E-002..008` blocked by serial `TC-E2E-001` failure)

---

## Part 1 — Bug Reports for Failed Tests

### 1. BUG-API-001 — Malformed JSON to `/api/v1/auth/login` returns HTTP 401 instead of HTTP 400
- **Severity:** Medium
- **Status:** CONFIRMED (FAIL)
- **Expected Result:** `POST /api/v1/auth/login` with malformed JSON (`"{bad-json"`) returns `HTTP 400 Bad Request`.
- **Actual Result:** `POST /api/v1/auth/login` returned `HTTP 401 Unauthorized` with a bearer challenge.
- **Evidence:** `docs/testing/evidence/browser-e2e/runs/2026-12-17T12-32-25.127Z/results/application-BUG-API-001-—--283f3-ogin-should-return-HTTP-400/trace.zip`

### 2. TC-E2E-001 — Dashboard heading not rendered on `/` after successful login
- **Severity:** Low / Test-UI Mismatch
- **Status:** FAIL (blocks `TC-E2E-002..008` in serial mode)
- **Expected Result:** After signing in via `/login`, the user is redirected to `/` and a heading matching `/dashboard/i` is visible.
- **Actual Result:** Login succeeded (`Main navigation` sidebar rendered with `Dashboard`, `Products`, `Categories`, `Stock Operations`), but `getByRole('heading', { name: /dashboard/i }).first()` was not found within 5000ms.
- **Evidence (Screenshot):** `docs/testing/evidence/browser-e2e/runs/2026-12-17T12-32-14.233Z/results/application-TC-E2E-001-008-b76da--proxy-and-render-dashboard/test-failed-1.png`

### 3. TC-DESC-002 — Blank optional product description test fails due to missing `MAIN` branch code
- **Severity:** Low / Test-Data Mismatch
- **Status:** FAIL
- **Expected Result:** `GET /api/v1/branches` returns an active branch with `code === 'MAIN'`, allowing product creation with a blank description.
- **Actual Result:** `GET /api/v1/branches` returned `HTTP 200` with active branches `ALX-01`, `CAI-01`, and `GIZ-01`, so `branch.code === 'MAIN'` resolved to `undefined`.
- **Evidence (Screenshot):** `docs/testing/evidence/browser-e2e/runs/2026-12-17T12-32-29.929Z/results/application-Description-fi-df3e0-cription-saves-and-persists/test-failed-1.png`

---

## Part 2 — Test Execution Records (Fields 1–16)

### TC-DESC-001 — Blank optional category description saves and persists
1. **Test Case ID:** `TC-DESC-001`
2. **Parent User Story:** Catalogue Management (Categories)
3. **Test Case Title:** Blank optional category description saves and persists
4. **Requirement / Acceptance Criterion:** Category `description` is optional and persists when left blank.
5. **Preconditions:** User is authenticated as an authorized local manager/admin; `inventory-service` running on `:8080`.
6. **Exact Test Data:** Category name `PW empty category description <runId>`, Description `""` (blank).
7. **Numbered Test Steps:**
   1. Sign in at `/login`.
   2. Navigate to `/categories`.
   3. Click `Add category`, enter the category name, leave `Description` blank, and submit.
   4. Reload/inspect the category list.
8. **Expected Result:** Category is created and persists with a blank description.
9. **Testing Technique:** Equivalence Partitioning (Optional/Empty input)
10. **Tester:** Automated (Playwright)
11. **Actual Result:** Category saved and persisted with blank description.
12. **Status:** `PASS`
13. **Evidence (screenshot):** Captured in Playwright run `2026-12-17T12-32-14.233Z` (passed in 2.1s).
14. **Browser / Environment:** Chromium (Desktop Chrome), `http://127.0.0.1:5174` -> `http://127.0.0.1:8080`
15. **Execution Date:** 2026-12-17
16. **Notes / Investigation:** None.

---

### TC-DESC-003 — Product description enforces the documented 4000-character UI boundary
1. **Test Case ID:** `TC-DESC-003`
2. **Parent User Story:** Catalogue Management (Products)
3. **Test Case Title:** Product description enforces the documented 4000-character UI boundary
4. **Requirement / Acceptance Criterion:** Product `description` textarea enforces `maxLength="4000"`.
5. **Preconditions:** User is authenticated; `/products` page is accessible.
6. **Exact Test Data:** 4000 `'x'` characters + 1 additional `'x'` character.
7. **Numbered Test Steps:**
   1. Sign in at `/login` and navigate to `/products`.
   2. Click `Add product`.
   3. Verify `Description` textbox has `maxLength="4000"`.
   4. Fill 4000 characters and attempt to type 1 more character.
8. **Expected Result:** Input value length remains capped at `4000` characters.
9. **Testing Technique:** Boundary Value Analysis (4000 / 4001)
10. **Tester:** Automated (Playwright)
11. **Actual Result:** `Description` textbox enforced `maxLength="4000"` and capped input at 4000 characters.
12. **Status:** `PASS`
13. **Evidence (screenshot):** Captured in Playwright run `2026-12-17T12-32-14.233Z` (passed in 2.1s).
14. **Browser / Environment:** Chromium (Desktop Chrome), `http://127.0.0.1:5174` -> `http://127.0.0.1:8080`
15. **Execution Date:** 2026-12-17
16. **Notes / Investigation:** Selector updated to `getByRole('textbox', { name: 'Description' })` to avoid strict-mode collision with category `<select>`.

---

### TC-E2E-001 — Login through Vite proxy and render dashboard
1. **Test Case ID:** `TC-E2E-001`
2. **Parent User Story:** Authentication & Dashboard
3. **Test Case Title:** Login through Vite proxy and render dashboard
4. **Requirement / Acceptance Criterion:** Valid login stores `apex.accessToken` and renders the dashboard.
5. **Preconditions:** Valid non-production account in `inventory_db`; Vite on `:5174`, API on `:8080`.
6. **Exact Test Data:** Authorized local account (`E2E_EMAIL` / `E2E_PASSWORD` from environment).
7. **Numbered Test Steps:**
   1. Navigate to `/login`.
   2. Enter email and password and click `Sign in to workspace`.
   3. Verify redirect off `/login`, `Main navigation` visible, and `Dashboard` heading visible.
8. **Expected Result:** Dashboard heading is visible and `apex.accessToken` is present in `sessionStorage`.
9. **Testing Technique:** Smoke / End-to-End Flow
10. **Tester:** Automated (Playwright)
11. **Actual Result:** Redirected off `/login` and `Main navigation` rendered, but `getByRole('heading', { name: /dashboard/i }).first()` was not found within 5000ms.
12. **Status:** `FAIL`
13. **Evidence (screenshot):** `docs/testing/evidence/browser-e2e/runs/2026-12-17T12-32-14.233Z/results/application-TC-E2E-001-008-b76da--proxy-and-render-dashboard/test-failed-1.png`
14. **Browser / Environment:** Chromium (Desktop Chrome), `http://127.0.0.1:5174` -> `http://127.0.0.1:8080`
15. **Execution Date:** 2026-12-17
16. **Notes / Investigation:** Because `TC-E2E-001..008` run in serial mode, this failure caused `TC-E2E-002..008` to be `BLOCKED` (not run).

---

### TC-DESC-002 — Blank optional product description saves and persists
1. **Test Case ID:** `TC-DESC-002`
2. **Parent User Story:** Catalogue Management (Products)
3. **Test Case Title:** Blank optional product description saves and persists
4. **Requirement / Acceptance Criterion:** Product `description` is optional and persists when left blank.
5. **Preconditions:** User is authenticated; an active branch `MAIN` exists.
6. **Exact Test Data:** Branch code `MAIN`; Product with blank `Description`.
7. **Numbered Test Steps:**
   1. Sign in at `/login`.
   2. Fetch `/api/v1/branches` and select active branch `MAIN`.
   3. Create category and product with blank `Description` and verify persistence.
8. **Expected Result:** Product saves and persists with blank description.
9. **Testing Technique:** Equivalence Partitioning (Optional/Empty input)
10. **Tester:** Automated (Playwright)
11. **Actual Result:** `GET /api/v1/branches` returned `200`, but no branch had `code === 'MAIN'` (active branches are `ALX-01`, `CAI-01`, `GIZ-01`).
12. **Status:** `FAIL`
13. **Evidence (screenshot):** `docs/testing/evidence/browser-e2e/runs/2026-12-17T12-32-29.929Z/results/application-Description-fi-df3e0-cription-saves-and-persists/test-failed-1.png`
14. **Browser / Environment:** Chromium (Desktop Chrome), `http://127.0.0.1:5174` -> `http://127.0.0.1:8080`
15. **Execution Date:** 2026-12-17
16. **Notes / Investigation:** Test fixture expects `MAIN`, whereas local DB seeds `ALX-01`, `CAI-01`, and `GIZ-01`.
