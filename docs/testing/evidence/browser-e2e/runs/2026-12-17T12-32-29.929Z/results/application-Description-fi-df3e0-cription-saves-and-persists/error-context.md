# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: application.spec.js >> Description field validation — authenticated catalogue workflows >> TC-DESC-002 — blank optional product description saves and persists
- Location: e2e\application.spec.js:284:3

# Error details

```
Error: expect(received).toBeTruthy()

Received: undefined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - complementary [ref=e4]:
    - generic [ref=e5]:
      - img "Poshinki Inventory System logo" [ref=e7]
      - generic [ref=e8]:
        - generic [ref=e9]: Poshinki Inventory System
        - generic [ref=e10]: RESTAURANT IMS
      - generic [ref=e11]: SYSTEM ADMINISTRATOR
    - navigation "Main navigation" [ref=e12]:
      - link "Dashboard" [ref=e13] [cursor=pointer]:
        - /url: ""
      - link "Products" [ref=e20] [cursor=pointer]:
        - /url: products
      - link "Categories" [ref=e26] [cursor=pointer]:
        - /url: categories
      - link "Stock Operations" [ref=e32] [cursor=pointer]:
        - /url: stock
      - link "Stock Movements" [ref=e37] [cursor=pointer]:
        - /url: movements
      - link "Branches" [ref=e41] [cursor=pointer]:
        - /url: branches
      - link "Reports" [ref=e46] [cursor=pointer]:
        - /url: reports
      - link "Notifications" [ref=e50] [cursor=pointer]:
        - /url: notifications
      - link "User Management" [ref=e55] [cursor=pointer]:
        - /url: users
    - generic [ref=e62]:
      - generic [ref=e63]:
        - link "O Omar SYSTEM ADMINISTRATOR · Edit profile" [ref=e64] [cursor=pointer]:
          - /url: profile
          - generic [ref=e65]: O
          - generic [ref=e66]:
            - generic [ref=e67]: Omar
            - generic [ref=e68]: SYSTEM ADMINISTRATOR · Edit profile
        - button "Sign out" [ref=e69] [cursor=pointer]
      - button "Collapse navigation" [ref=e73] [cursor=pointer]
  - generic [ref=e77]:
    - banner [ref=e78]:
      - generic [ref=e79]:
        - generic [ref=e80]: Console
        - generic [ref=e83]: Dashboard
      - generic "Branch scope" [ref=e84]:
        - combobox "Active branch" [ref=e88]:
          - option "Choose branch"
          - option "Alexandria Seaside · ALX-01" [selected]
          - option "Cairo Downtown · CAI-01"
          - option "Giza Kitchen · GIZ-01"
      - generic [ref=e89]:
        - textbox "K" [ref=e93]:
          - /placeholder: Quick search…
        - generic [ref=e94]: K
      - button "Quick-start walkthrough" [ref=e97] [cursor=pointer]
      - link "O Omar Profile & password" [ref=e101] [cursor=pointer]:
        - /url: profile
        - generic [ref=e102]: O
        - generic [ref=e103]:
          - generic [ref=e104]: Omar
          - generic [ref=e105]: Profile & password
      - button "Sign out" [ref=e106] [cursor=pointer]
    - main [ref=e110]:
      - generic [ref=e111]:
        - generic [ref=e112]:
          - generic [ref=e113]: LIVE INVENTORY · OPERATIONS
          - heading "Inventory overview" [level=1] [ref=e114]
          - paragraph [ref=e115]: Welcome, Omar. Monitor catalogue health and stock activity.
        - generic [ref=e116]:
          - link "View movements" [ref=e117] [cursor=pointer]:
            - /url: movements
          - link "Record stock" [ref=e118] [cursor=pointer]:
            - /url: stock
      - generic [ref=e120]:
        - article [ref=e121]:
          - generic [ref=e122]: Total products
          - strong [ref=e129]: "44"
          - text: Active catalogue
        - article [ref=e130]:
          - generic [ref=e131]: Categories
          - strong [ref=e138]: "10"
          - text: Product groups
        - article [ref=e139]:
          - generic [ref=e140]: Low stock
          - strong [ref=e145]: "14"
          - text: At or below minimum
        - article [ref=e146]:
          - generic [ref=e147]: Out of stock
          - strong [ref=e160]: "7"
          - text: Replenishment needed
      - generic [ref=e161]:
        - generic [ref=e162]:
          - generic [ref=e163]:
            - generic [ref=e164]:
              - heading "Stock health" [level=2] [ref=e165]
              - paragraph [ref=e166]: Current quantities compared with reorder thresholds
            - link "Open catalogue" [ref=e167] [cursor=pointer]:
              - /url: products
          - generic [ref=e170]:
            - generic [ref=e172]:
              - text: 52%
              - generic [ref=e173]: healthy
            - generic [ref=e174]:
              - paragraph [ref=e175]:
                - text: In stock
                - generic [ref=e177]: "23"
              - paragraph [ref=e178]:
                - text: Low stock
                - generic [ref=e180]: "14"
              - paragraph [ref=e181]:
                - text: Out of stock
                - generic [ref=e183]: "7"
        - generic [ref=e184]:
          - generic [ref=e185]:
            - generic [ref=e186]:
              - heading "Attention needed" [level=2] [ref=e187]
              - paragraph [ref=e188]: Products requiring replenishment
            - link "View products" [ref=e189] [cursor=pointer]:
              - /url: products?status=low
          - generic [ref=e192]:
            - generic [ref=e193]:
              - generic [ref=e194]: Out of stock
              - generic [ref=e195]: All-Purpose Flour
              - generic [ref=e196]: ALX-01 · 0 on hand · reorder 8
            - generic [ref=e197]:
              - generic [ref=e198]: Out of stock
              - generic [ref=e199]: Beef Tenderloin
              - generic [ref=e200]: ALX-01 · 0 on hand · reorder 8
            - generic [ref=e201]:
              - generic [ref=e202]: Out of stock
              - generic [ref=e203]: Black Pepper
              - generic [ref=e204]: ALX-01 · 0 on hand · reorder 8
            - generic [ref=e205]:
              - generic [ref=e206]: Out of stock
              - generic [ref=e207]: Potatoes
              - generic [ref=e208]: ALX-01 · 0 on hand · reorder 8
            - generic [ref=e209]:
              - generic [ref=e210]: Out of stock
              - generic [ref=e211]: Surface Cleaner
              - generic [ref=e212]: ALX-01 · 0 on hand · reorder 8
      - generic [ref=e213]:
        - generic [ref=e214]:
          - generic [ref=e215]:
            - generic [ref=e216]:
              - heading "Recent stock movements" [level=2] [ref=e217]
              - paragraph [ref=e218]: Latest recorded inventory changes
            - link "View history" [ref=e219] [cursor=pointer]:
              - /url: movements
          - generic [ref=e222]:
            - generic [ref=e223]:
              - generic [ref=e224]: Coffee Beans
              - generic [ref=e225]: ALX-01 · STOCK OUT · -5 · 12/13/2026, 5:24:00 AM
            - generic [ref=e226]:
              - generic [ref=e227]: Red Onions
              - generic [ref=e228]: ALX-01 · STOCK OUT · -5 · 12/13/2026, 5:24:00 AM
            - generic [ref=e229]:
              - generic [ref=e230]: Takeaway Containers
              - generic [ref=e231]: ALX-01 · STOCK IN · +8 · 12/13/2026, 2:24:00 AM
            - generic [ref=e232]:
              - generic [ref=e233]: Potatoes
              - generic [ref=e234]: ALX-01 · STOCK IN · +8 · 12/13/2026, 2:24:00 AM
            - generic [ref=e235]:
              - generic [ref=e236]: Takeaway Containers
              - generic [ref=e237]: ALX-01 · STOCK OUT · -5 · 12/12/2026, 11:24:00 PM
        - generic [ref=e238]:
          - generic [ref=e240]:
            - heading "Quick actions" [level=2] [ref=e241]
            - paragraph [ref=e242]: Common inventory tasks
          - generic [ref=e243]:
            - link "Manage products" [ref=e244] [cursor=pointer]:
              - /url: products
            - link "Manage categories" [ref=e249] [cursor=pointer]:
              - /url: categories
            - link "Record stock in" [ref=e254] [cursor=pointer]:
              - /url: stock
            - link "Review reports" [ref=e257] [cursor=pointer]:
              - /url: reports
  - dialog "Welcome to Poshinki Inventory System" [ref=e262]:
    - banner [ref=e263]:
      - generic [ref=e269]:
        - generic [ref=e270]: QUICK-START WALKTHROUGH · STEP 1 OF 4
        - heading "Welcome to Poshinki Inventory System" [level=2] [ref=e271]
      - button "Close walkthrough" [ref=e272] [cursor=pointer]
    - generic [ref=e276]:
      - paragraph [ref=e277]: Every stock quantity, movement, and report is scoped to a restaurant branch.
      - list [ref=e278]:
        - listitem [ref=e279]:
          - generic [ref=e283]: Use the Active Branch selector in the top bar (or directly inside Stock Operations) to choose which branch you are managing.
        - listitem [ref=e284]:
          - generic [ref=e288]: Categories and Products are shared across all branches, while stock on hand and low-stock thresholds are tracked per branch.
      - generic "Walkthrough progress" [ref=e289]:
        - 'button "Step 1: Welcome to Poshinki Inventory System" [ref=e290] [cursor=pointer]'
        - 'button "Step 2: Set Product Price & Low-Stock Threshold" [ref=e291] [cursor=pointer]'
        - 'button "Step 3: Record Stock & Watch Alerts" [ref=e292] [cursor=pointer]'
        - 'button "Step 4: Your Profile & Password" [ref=e293] [cursor=pointer]'
    - generic [ref=e294]:
      - link "View branches" [ref=e295] [cursor=pointer]:
        - /url: branches
      - generic [ref=e296]:
        - button "Skip tour" [ref=e297] [cursor=pointer]
        - button "Next" [ref=e298] [cursor=pointer]
```

# Test source

```ts
  190 |     const resolved = await api(page, `/api/notifications/${state.notificationId}/resolve`, 'PATCH');
  191 |     expect([200, 204]).toContain(resolved.status);
  192 |   });
  193 | 
  194 |   test('TC-E2E-008 — dashboard and reports reflect the depleted product', async ({ page }) => {
  195 |     await requireCredentials(); await login(page);
  196 |     expect(state.sku, 'TC-E2E-005/006 must create and deplete a product first').toBeTruthy();
  197 |     const dashboard = await api(page, '/dashboard/summary');
  198 |     expect(dashboard.status).toBe(200);
  199 |     expect(Number(dashboard.data.outOfStockProducts)).toBeGreaterThanOrEqual(1);
  200 |     const reports = await api(page, '/reports?days=30&bucket=day&deadStockDays=60');
  201 |     expect(reports.status).toBe(200);
  202 |     expect(JSON.stringify(reports.data)).toContain(state.sku);
  203 |     await page.goto('/');
  204 |     await expect(page.locator('body')).toContainText(/out of stock/i);
  205 |     await page.goto('/reports');
  206 |     await expect(page.locator('body')).toContainText(state.sku);
  207 |     await page.reload();
  208 |     await expect(page.locator('body')).toContainText(state.sku);
  209 |   });
  210 | });
  211 | 
  212 | test('invalid login displays an error and leaves the user unauthenticated', async ({ page }) => {
  213 |   await page.goto('/login');
  214 |   await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
  215 |   await page.getByLabel(/email address/i).fill('invalid@example.test');
  216 |   await page.getByLabel(/^password$/i).fill('deliberately-invalid-test-value');
  217 |   await page.getByRole('button', { name: /sign in to workspace/i }).click();
  218 |   await expect(page.getByRole('alert')).toHaveText('Email or password is incorrect.');
  219 |   await expect(page).toHaveURL(/\/login(?:$|\?)/);
  220 |   await page.screenshot({ path: test.info().outputPath('invalid-login-error.png'), fullPage: true });
  221 | });
  222 | 
  223 | test('anonymous protected-page navigation redirects to login and API access is rejected', async ({ page }) => {
  224 |   for (const path of ['/products', '/profile', '/users']) {
  225 |     await page.goto(path);
  226 |     await expect(page).toHaveURL(/\/login(?:$|\?)/);
  227 |   }
  228 |   expect(await page.evaluate(() => sessionStorage.getItem('apex.accessToken'))).toBeNull();
  229 |   const response = await page.request.get(`${apiBaseUrl}/api/v1/branches`);
  230 |   expect(response.status()).toBe(401);
  231 |   await page.screenshot({ path: test.info().outputPath('anonymous-login-redirect.png'), fullPage: true });
  232 | });
  233 | 
  234 | test('login page renders its unauthenticated sign-in form', async ({ page }, testInfo) => {
  235 |   await page.goto('/login');
  236 |   await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
  237 |   await expect(page.getByLabel(/^email address$/i)).toBeVisible();
  238 |   await expect(page.getByLabel(/^password$/i)).toBeVisible();
  239 |   await expect(page.getByRole('button', { name: /sign in to workspace/i })).toBeVisible();
  240 |   await page.screenshot({ path: testInfo.outputPath('login-sign-in-form.png'), fullPage: true });
  241 | });
  242 | 
  243 | test('BUG-API-001 — malformed JSON to public login should return HTTP 400', async ({ request }, testInfo) => {
  244 |   const response = await request.post(`${apiBaseUrl}/api/v1/auth/login`, {
  245 |     headers: { 'Content-Type': 'application/json' },
  246 |     data: '{"email":',
  247 |   });
  248 |   const result = {
  249 |     method: 'POST',
  250 |     path: '/api/v1/auth/login',
  251 |     requestContentType: 'application/json',
  252 |     requestBody: '{"email":',
  253 |     responseStatus: response.status(),
  254 |     responseHeaders: response.headers(),
  255 |     responseBody: await response.text(),
  256 |   };
  257 |   await testInfo.attach('malformed-login-json-response.json', {
  258 |     body: JSON.stringify(result, null, 2),
  259 |     contentType: 'application/json',
  260 |   });
  261 |   expect(response.status()).toBe(400);
  262 | });
  263 | 
  264 | test.describe('Description field validation — authenticated catalogue workflows', () => {
  265 |   test('TC-DESC-001 — blank optional category description saves and persists', async ({ page }, testInfo) => {
  266 |     await requireCredentials();
  267 |     await login(page);
  268 |     const categoryName = `PW empty description ${runId}`;
  269 |     await page.goto('/categories');
  270 |     const name = page.getByLabel('Category name');
  271 |     const description = page.getByRole('textbox', { name: 'Description' });
  272 |     await name.fill(categoryName);
  273 |     await expect(description).toHaveValue('');
  274 |     await page.screenshot({ path: testInfo.outputPath('TC-DESC-001-empty-description-before-save.png'), fullPage: true });
  275 |     await page.getByRole('button', { name: 'Create category' }).click();
  276 |     const row = page.locator('article').filter({ hasText: categoryName });
  277 |     await expect(row).toBeVisible();
  278 |     await expect(row).toContainText('No description');
  279 |     await page.screenshot({ path: testInfo.outputPath('TC-DESC-001-category-saved-without-description.png'), fullPage: true });
  280 |     await page.reload();
  281 |     await expect(page.locator('article').filter({ hasText: categoryName })).toContainText('No description');
  282 |   });
  283 | 
  284 |   test('TC-DESC-002 — blank optional product description saves and persists', async ({ page }, testInfo) => {
  285 |     await requireCredentials();
  286 |     await login(page);
  287 |     const branches = await api(page, '/branches');
  288 |     expect(branches.status).toBe(200);
  289 |     const main = branches.data.find(branch => branch.code === 'MAIN' && branch.active);
> 290 |     expect(main).toBeTruthy();
      |                  ^ Error: expect(received).toBeTruthy()
  291 |     await page.getByLabel('Active branch').selectOption(main.id);
  292 |     const category = await api(page, '/categories', 'POST', { name: `PW empty product description ${runId}`, description: 'Description boundary test' });
  293 |     expect(category.status).toBe(201);
  294 | 
  295 |     const productName = `PW Empty Description ${runId}`;
  296 |     const sku = `PW-ED-${Date.now()}`;
  297 |     await page.goto('/products');
  298 |     await page.getByRole('button', { name: 'Add product' }).click();
  299 |     await page.getByLabel('Product name').fill(productName);
  300 |     await page.getByLabel('SKU').fill(sku);
  301 |     await page.getByLabel('Category').selectOption(category.data.id);
  302 |     await page.getByLabel('Unit price ($)').fill('1.25');
  303 |     await page.getByLabel('Low-stock threshold (branch minimum)').fill('0');
  304 |     const description = page.getByRole('textbox', { name: 'Description' });
  305 |     await expect(description).toHaveValue('');
  306 |     await page.screenshot({ path: testInfo.outputPath('TC-DESC-002-empty-description-before-save.png'), fullPage: true });
  307 |     await page.getByRole('button', { name: 'Create product' }).click();
  308 |     await expect(page.getByRole('dialog')).toBeHidden();
  309 |     const productRow = page.locator('tr').filter({ hasText: sku });
  310 |     await expect(productRow).toBeVisible();
  311 |     await expect(productRow).toContainText('—');
  312 |     await page.screenshot({ path: testInfo.outputPath('TC-DESC-002-product-saved-without-description.png'), fullPage: true });
  313 |     await page.reload();
  314 |     await expect(page.locator('tr').filter({ hasText: sku })).toContainText('—');
  315 |   });
  316 | 
  317 |   test('TC-DESC-003 — product description enforces the documented 4000-character UI boundary', async ({ page }, testInfo) => {
  318 |     await requireCredentials();
  319 |     await login(page);
  320 |     await page.goto('/products');
  321 |     await page.getByRole('button', { name: 'Add product' }).click();
  322 |     const description = page.getByRole('textbox', { name: 'Description' });
  323 |     await expect(description).toHaveAttribute('maxLength', '4000');
  324 |     await description.fill('x'.repeat(4000));
  325 |     await description.pressSequentially('x');
  326 |     const actual = await description.inputValue();
  327 |     await page.screenshot({ path: testInfo.outputPath('TC-DESC-003-description-limit-boundary.png'), fullPage: true });
  328 |     expect(actual).toHaveLength(4000);
  329 |     await expect(description).toBeFocused();
  330 |   });
  331 | });
  332 | 
```