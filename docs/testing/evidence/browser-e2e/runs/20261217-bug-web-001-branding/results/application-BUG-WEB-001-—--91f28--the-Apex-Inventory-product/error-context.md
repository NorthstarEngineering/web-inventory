# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: application.spec.js >> BUG-WEB-001 — login page identifies the Apex Inventory product
- Location: e2e\application.spec.js:234:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Timeout: 5000ms
- Expected substring  - 1
+ Received string     + 6

- Apex Inventory
+
+     POSHINKI INVENTORY SYSTEM · ENTERPRISE IMSWelcome backSign in to your inventory workspace.Email addressPasswordSign in to workspaceAccess is managed by your system administrator.
+     
+   
+
+

Call log:
  - Expect "toContainText" locator('body') with timeout 5000ms
  - waiting for locator('body')
    14 × locator resolved to <body>…</body>
       - unexpected value "
    POSHINKI INVENTORY SYSTEM · ENTERPRISE IMSWelcome backSign in to your inventory workspace.Email addressPasswordSign in to workspaceAccess is managed by your system administrator.
    
  

"

```

```yaml
- main:
  - img "Poshinki Inventory System logo"
  - paragraph: POSHINKI INVENTORY SYSTEM · ENTERPRISE IMS
  - heading "Welcome back" [level=1]
  - paragraph: Sign in to your inventory workspace.
  - text: Email address
  - textbox "Email address" [required]:
    - /placeholder: you@company.com
  - text: Password
  - textbox "Password" [required]:
    - /placeholder: Enter your password
  - button "Sign in to workspace"
  - paragraph: Access is managed by your system administrator.
```

# Test source

```ts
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
  151 |   test('TC-E2E-006 — execute stock-in/out transitions and verify movement history', async ({ page }) => {
  152 |     await requireCredentials(); await login(page);
  153 |     expect(state.productId, 'TC-E2E-005 must create the product first').toBeTruthy();
  154 |     const branches = await api(page, '/branches');
  155 |     const main = branches.data.find(branch => branch.code === 'MAIN' && branch.active);
  156 |     state.branchId = main.id; await page.getByLabel('Active branch').selectOption(main.id);
  157 |     const postMovement = (movementType, quantity) => api(page, '/stock-movements', 'POST', {
  158 |       productId: state.productId, movementType, quantity,
  159 |       reference: `${runId}-${movementType}-${quantity}`, reason: 'Playwright verification workflow',
  160 |     });
  161 |     const inbound = await postMovement('STOCK_IN', 10);
  162 |     expect(inbound.status).toBe(201); expect(Number(inbound.data.quantityAfter)).toBe(10);
  163 |     expect(inbound.data.status).toBe('IN_STOCK');
  164 |     const low = await postMovement('STOCK_OUT', 6);
  165 |     expect(low.status).toBe(201); expect(Number(low.data.quantityAfter)).toBe(4);
  166 |     expect(low.data.status).toBe('LOW_STOCK');
  167 |     const out = await postMovement('STOCK_OUT', 4);
  168 |     expect(out.status).toBe(201); expect(Number(out.data.quantityAfter)).toBe(0);
  169 |     expect(out.data.status).toBe('OUT_OF_STOCK');
  170 |     await page.goto('/movements');
  171 |     await expect(page.getByText(state.sku).first()).toBeVisible();
  172 |   });
  173 | 
  174 |   test('TC-E2E-007 — observe outbox notification and mark read/resolved', async ({ page }) => {
  175 |     test.setTimeout(60_000);
  176 |     await requireCredentials(); await login(page);
  177 |     expect(state.productId, 'TC-E2E-005/006 must create and deplete a product first').toBeTruthy();
  178 |     await expect.poll(async () => {
  179 |       const result = await api(page, '/api/notifications');
  180 |       if (result.status !== 200) return false;
  181 |       const items = Array.isArray(result.data) ? result.data : result.data?.items || [];
  182 |       const match = items.find(item => JSON.stringify(item).includes(state.sku));
  183 |       if (match) state.notificationId = match.id;
  184 |       return Boolean(match);
  185 |     }, { timeout: 30_000 }).toBe(true);
  186 |     await page.goto('/notifications');
  187 |     await expect(page.getByText(state.sku).first()).toBeVisible();
  188 |     const read = await api(page, `/api/notifications/${state.notificationId}/read`, 'PATCH');
  189 |     expect([200, 204]).toContain(read.status);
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
  234 | test('BUG-WEB-001 — login page identifies the Apex Inventory product', async ({ page }, testInfo) => {
  235 |   await page.goto('/login');
  236 |   await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
  237 |   await page.screenshot({ path: testInfo.outputPath('login-product-brand.png'), fullPage: true });
> 238 |   await expect(page.locator('body')).toContainText('Apex Inventory');
      |                                      ^ Error: expect(locator).toContainText(expected) failed
  239 | });
  240 | 
  241 | test('BUG-API-001 — malformed JSON to public login should return HTTP 400', async ({ request }, testInfo) => {
  242 |   const response = await request.post(`${apiBaseUrl}/api/v1/auth/login`, {
  243 |     headers: { 'Content-Type': 'application/json' },
  244 |     data: '{"email":',
  245 |   });
  246 |   const result = {
  247 |     method: 'POST',
  248 |     path: '/api/v1/auth/login',
  249 |     requestContentType: 'application/json',
  250 |     requestBody: '{"email":',
  251 |     responseStatus: response.status(),
  252 |     responseHeaders: response.headers(),
  253 |     responseBody: await response.text(),
  254 |   };
  255 |   await testInfo.attach('malformed-login-json-response.json', {
  256 |     body: JSON.stringify(result, null, 2),
  257 |     contentType: 'application/json',
  258 |   });
  259 |   expect(response.status()).toBe(400);
  260 | });
  261 | 
```