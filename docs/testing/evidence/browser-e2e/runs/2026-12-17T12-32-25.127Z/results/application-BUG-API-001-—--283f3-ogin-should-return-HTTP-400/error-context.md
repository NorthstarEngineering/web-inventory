# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: application.spec.js >> BUG-API-001 — malformed JSON to public login should return HTTP 400
- Location: e2e\application.spec.js:243:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 400
Received: 401
```

# Test source

```ts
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
> 261 |   expect(response.status()).toBe(400);
      |                             ^ Error: expect(received).toBe(expected) // Object.is equality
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
  290 |     expect(main).toBeTruthy();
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