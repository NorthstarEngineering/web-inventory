# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: application.spec.js >> TC-E2E-001..008 — authenticated browser workflows >> TC-E2E-001 — login through Vite proxy and render dashboard
- Location: e2e\application.spec.js:47:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /dashboard/i }).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: /dashboard/i }).first() with timeout 5000ms
  - waiting for getByRole('heading', { name: /dashboard/i }).first()

```

```yaml
- complementary:
  - img "Poshinki Inventory System logo"
  - text: Poshinki Inventory System RESTAURANT IMS SYSTEM ADMINISTRATOR
  - navigation "Main navigation":
    - link "Dashboard":
      - /url: /
    - link "Products":
      - /url: /products
    - link "Categories":
      - /url: /categories
    - link "Stock Operations":
      - /url: /stock
    - link "Stock Movements":
      - /url: /movements
    - link "Branches":
      - /url: /branches
    - link "Reports":
      - /url: /reports
    - link "Notifications":
      - /url: /notifications
    - link "User Management":
      - /url: /users
  - link "O Omar SYSTEM ADMINISTRATOR · Edit profile":
    - /url: /profile
  - button "Sign out"
  - button "Collapse navigation"
- banner:
  - text: Console Dashboard
  - combobox "Active branch":
    - option "Choose branch"
    - option "Alexandria Seaside · ALX-01" [selected]
    - option "Cairo Downtown · CAI-01"
    - option "Giza Kitchen · GIZ-01"
  - textbox "K":
    - /placeholder: Quick search…
  - text: K
  - button "Quick-start walkthrough"
  - link "O Omar Profile & password":
    - /url: /profile
  - button "Sign out"
- main:
  - text: LIVE INVENTORY · OPERATIONS
  - heading "Inventory overview" [level=1]
  - paragraph: Welcome, Omar. Monitor catalogue health and stock activity.
  - link "View movements":
    - /url: /movements
  - link "Record stock":
    - /url: /stock
  - article:
    - text: Total products
    - strong: "44"
    - text: Active catalogue
  - article:
    - text: Categories
    - strong: "10"
    - text: Product groups
  - article:
    - text: Low stock
    - strong: "14"
    - text: At or below minimum
  - article:
    - text: Out of stock
    - strong: "7"
    - text: Replenishment needed
  - heading "Stock health" [level=2]
  - paragraph: Current quantities compared with reorder thresholds
  - link "Open catalogue":
    - /url: /products
  - text: 52% healthy
  - paragraph: In stock 23
  - paragraph: Low stock 14
  - paragraph: Out of stock 7
  - heading "Attention needed" [level=2]
  - paragraph: Products requiring replenishment
  - link "View products":
    - /url: /products?status=low
  - text: Out of stock All-Purpose Flour ALX-01 · 0 on hand · reorder 8 Out of stock Beef Tenderloin ALX-01 · 0 on hand · reorder 8 Out of stock Black Pepper ALX-01 · 0 on hand · reorder 8 Out of stock Potatoes ALX-01 · 0 on hand · reorder 8 Out of stock Surface Cleaner ALX-01 · 0 on hand · reorder 8
  - heading "Recent stock movements" [level=2]
  - paragraph: Latest recorded inventory changes
  - link "View history":
    - /url: /movements
  - text: Coffee Beans ALX-01 · STOCK OUT · -5 · 12/13/2026, 5:24:00 AM Red Onions ALX-01 · STOCK OUT · -5 · 12/13/2026, 5:24:00 AM Takeaway Containers ALX-01 · STOCK IN · +8 · 12/13/2026, 2:24:00 AM Potatoes ALX-01 · STOCK IN · +8 · 12/13/2026, 2:24:00 AM Takeaway Containers ALX-01 · STOCK OUT · -5 · 12/12/2026, 11:24:00 PM
  - heading "Quick actions" [level=2]
  - paragraph: Common inventory tasks
  - link "Manage products":
    - /url: /products
  - link "Manage categories":
    - /url: /categories
  - link "Record stock in":
    - /url: /stock
  - link "Review reports":
    - /url: /reports
- dialog "Welcome to Poshinki Inventory System":
  - banner:
    - text: QUICK-START WALKTHROUGH · STEP 1 OF 4
    - heading "Welcome to Poshinki Inventory System" [level=2]
    - button "Close walkthrough"
  - paragraph: Every stock quantity, movement, and report is scoped to a restaurant branch.
  - list:
    - listitem: Use the Active Branch selector in the top bar (or directly inside Stock Operations) to choose which branch you are managing.
    - listitem: Categories and Products are shared across all branches, while stock on hand and low-stock thresholds are tracked per branch.
  - 'button "Step 1: Welcome to Poshinki Inventory System"'
  - 'button "Step 2: Set Product Price & Low-Stock Threshold"'
  - 'button "Step 3: Record Stock & Watch Alerts"'
  - 'button "Step 4: Your Profile & Password"'
  - link "View branches":
    - /url: /branches
  - button "Skip tour"
  - button "Next"
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | // Credentials are supplied only through the process environment. Use a dedicated
  4   | // local manager/admin test account because cases 5–8 create test inventory data.
  5   | const email = process.env.E2E_EMAIL;
  6   | const password = process.env.E2E_PASSWORD;
  7   | const apiBaseUrl = process.env.E2E_API_BASE_URL || 'http://127.0.0.1:8081';
  8   | const runId = `pw-${Date.now()}`;
  9   | const state = { branchId: '', productId: '', sku: '', notificationId: '' };
  10  | 
  11  | async function requireCredentials() {
  12  |   test.skip(!email || !password, 'Set E2E_EMAIL and E2E_PASSWORD for an authorized local manager/admin test account.');
  13  | }
  14  | 
  15  | async function login(page) {
  16  |   await page.goto('/login');
  17  |   await page.getByLabel(/email address/i).fill(email);
  18  |   await page.getByLabel(/^password$/i).fill(password);
  19  |   await page.getByRole('button', { name: /sign in to workspace/i }).click();
  20  |   await expect(page).not.toHaveURL(/\/login(?:$|\?)/);
  21  |   await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  22  | }
  23  | 
  24  | async function api(page, path, method = 'GET', body) {
  25  |   return page.evaluate(async ({ path, method, body }) => {
  26  |     const token = sessionStorage.getItem('apex.accessToken');
  27  |     const branchId = sessionStorage.getItem('apex.branchId');
  28  |     const response = await fetch(path.startsWith('/api/notifications') ? path : `/api/v1${path}`, {
  29  |       method,
  30  |       headers: {
  31  |         'Content-Type': 'application/json',
  32  |         ...(token ? { Authorization: `Bearer ${token}` } : {}),
  33  |         ...(branchId ? { 'X-Branch-Id': branchId } : {}),
  34  |       },
  35  |       ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  36  |     });
  37  |     const text = await response.text();
  38  |     let data;
  39  |     try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  40  |     return { status: response.status, data };
  41  |   }, { path, method, body });
  42  | }
  43  | 
  44  | test.describe('TC-E2E-001..008 — authenticated browser workflows', () => {
  45  |   test.describe.configure({ mode: 'serial' });
  46  | 
  47  |   test('TC-E2E-001 — login through Vite proxy and render dashboard', async ({ page }) => {
  48  |     await requireCredentials();
  49  |     await login(page);
> 50  |     await expect(page.getByRole('heading', { name: /dashboard/i }).first()).toBeVisible();
      |                                                                             ^ Error: expect(locator).toBeVisible() failed
  51  |     expect(await page.evaluate(() => Boolean(sessionStorage.getItem('apex.accessToken')))).toBe(true);
  52  |   });
  53  | 
  54  |   test('TC-E2E-002 — update profile name and restore original value', async ({ page }) => {
  55  |     await requireCredentials(); await login(page); await page.goto('/profile');
  56  |     const name = page.getByLabel('Display name');
  57  |     const original = await name.inputValue();
  58  |     await name.fill(`${original} ${runId}`);
  59  |     await page.getByRole('button', { name: /save profile/i }).click();
  60  |     await expect(page.getByRole('status')).toContainText('Profile updated.');
  61  |     const saved = await api(page, '/auth/me');
  62  |     expect(saved.status).toBe(200);
  63  |     expect(saved.data.displayName).toBe(`${original} ${runId}`);
  64  |     await name.fill(original);
  65  |     await page.getByRole('button', { name: /save profile/i }).click();
  66  |     await expect(page.getByRole('status')).toContainText('Profile updated.');
  67  |     const restored = await api(page, '/auth/me');
  68  |     expect(restored.status).toBe(200);
  69  |     expect(restored.data.displayName).toBe(original);
  70  |   });
  71  | 
  72  |   test('TC-E2E-003 — change password, reject old password, re-login and restore', async ({ page }) => {
  73  |     await requireCredentials(); await login(page); await page.goto('/profile');
  74  |     const temporary = `Pw-${Date.now()}-Local!`;
  75  |     let restorationRequired = false;
  76  |     try {
  77  |       await page.getByLabel('Current password').fill(password);
  78  |       await page.getByLabel('New password', { exact: true }).fill(temporary);
  79  |       await page.getByLabel('Confirm new password').fill(temporary);
  80  |       restorationRequired = true;
  81  |       await page.getByRole('button', { name: /update password/i }).click();
  82  |       await expect(page.getByRole('status')).toContainText('Password changed successfully.');
  83  |       const oldLogin = await page.request.post(`${apiBaseUrl}/api/v1/auth/login`, { data: { email, password } });
  84  |       expect(oldLogin.status()).toBe(401);
  85  |       await page.getByRole('button', { name: 'Sign out' }).click();
  86  |       await page.getByLabel(/email address/i).fill(email);
  87  |       await page.getByLabel(/^password$/i).fill(temporary);
  88  |       await page.getByRole('button', { name: /sign in to workspace/i }).click();
  89  |       await expect(page).not.toHaveURL(/\/login(?:$|\?)/);
  90  |       await page.goto('/profile');
  91  |       await page.getByLabel('Current password').fill(temporary);
  92  |       await page.getByLabel('New password', { exact: true }).fill(password);
  93  |       await page.getByLabel('Confirm new password').fill(password);
  94  |       await page.getByRole('button', { name: /update password/i }).click();
  95  |       await expect(page.getByRole('status')).toContainText('Password changed successfully.');
  96  |       const restoredLogin = await page.request.post(`${apiBaseUrl}/api/v1/auth/login`, { data: { email, password } });
  97  |       expect(restoredLogin.status()).toBe(200);
  98  |       restorationRequired = false;
  99  |     } finally {
  100 |       if (restorationRequired) {
  101 |         const loginResult = await page.request.post(`${apiBaseUrl}/api/v1/auth/login`, { data: { email, password: temporary } });
  102 |         if (loginResult.ok()) {
  103 |           const session = await loginResult.json();
  104 |           const restore = await page.request.post(`${apiBaseUrl}/api/v1/auth/change-password`, {
  105 |             headers: { Authorization: `Bearer ${session.accessToken}` },
  106 |             data: { currentPassword: temporary, newPassword: password },
  107 |           });
  108 |           if (!restore.ok()) throw new Error('Password restoration failed; authorized account owner recovery is required.');
  109 |         } else {
  110 |           const originalStillWorks = await page.request.post(`${apiBaseUrl}/api/v1/auth/login`, { data: { email, password } });
  111 |           if (!originalStillWorks.ok()) throw new Error('Could not verify or restore the original account password.');
  112 |         }
  113 |       }
  114 |     }
  115 |   });
  116 | 
  117 |   test('TC-E2E-004 — select MAIN branch and verify branch scope persists', async ({ page }) => {
  118 |     await requireCredentials(); await login(page);
  119 |     const branches = await api(page, '/branches');
  120 |     expect(branches.status).toBe(200);
  121 |     const main = branches.data.find(branch => branch.code === 'MAIN' && branch.active);
  122 |     expect(main, 'An active MAIN branch is required by this test case').toBeTruthy();
  123 |     state.branchId = main.id;
  124 |     await page.getByLabel('Active branch').selectOption(main.id);
  125 |     await expect.poll(() => page.evaluate(() => sessionStorage.getItem('apex.branchId'))).toBe(main.id);
  126 |     const products = await api(page, '/products');
  127 |     expect(products.status).toBe(200);
  128 |   });
  129 | 
  130 |   test('TC-E2E-005 — create category/product with threshold and verify it in UI', async ({ page }) => {
  131 |     await requireCredentials(); await login(page);
  132 |     const branches = await api(page, '/branches');
  133 |     const main = branches.data.find(branch => branch.code === 'MAIN' && branch.active);
  134 |     expect(main).toBeTruthy(); state.branchId = main.id;
  135 |     await page.getByLabel('Active branch').selectOption(main.id);
  136 |     const category = await api(page, '/categories', 'POST', { name: `PW ${runId}`, description: 'Playwright verification data' });
  137 |     expect(category.status).toBe(201);
  138 |     state.sku = `PW-${Date.now()}`;
  139 |     const product = await api(page, '/products', 'POST', {
  140 |       categoryId: category.data.id, sku: state.sku, name: `Playwright Product ${runId}`,
  141 |       description: 'Automated verification record', unitPrice: 24.5, minimumQuantity: 5,
  142 |     });
  143 |     expect(product.status).toBe(201);
  144 |     expect(Number(product.data.unitPrice)).toBe(24.5);
  145 |     expect(Number(product.data.minimumQuantity)).toBe(5);
  146 |     state.productId = product.data.id;
  147 |     await page.goto('/products');
  148 |     await expect(page.getByText(state.sku)).toBeVisible();
  149 |   });
  150 | 
```