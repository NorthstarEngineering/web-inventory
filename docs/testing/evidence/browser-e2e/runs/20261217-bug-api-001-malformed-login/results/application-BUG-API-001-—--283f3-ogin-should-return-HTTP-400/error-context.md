# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: application.spec.js >> BUG-API-001 — malformed JSON to public login should return HTTP 400
- Location: e2e\application.spec.js:234:1

# Error details

```
TypeError: response.allHeaders is not a function
```

# Test source

```ts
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
  234 | test('BUG-API-001 — malformed JSON to public login should return HTTP 400', async ({ request }, testInfo) => {
  235 |   const response = await request.post(`${apiBaseUrl}/api/v1/auth/login`, {
  236 |     headers: { 'Content-Type': 'application/json' },
  237 |     data: '{"email":',
  238 |   });
  239 |   const result = {
  240 |     method: 'POST',
  241 |     path: '/api/v1/auth/login',
  242 |     requestContentType: 'application/json',
  243 |     requestBody: '{"email":',
  244 |     responseStatus: response.status(),
> 245 |     responseHeaders: await response.allHeaders(),
      |                                     ^ TypeError: response.allHeaders is not a function
  246 |     responseBody: await response.text(),
  247 |   };
  248 |   await testInfo.attach('malformed-login-json-response.json', {
  249 |     body: JSON.stringify(result, null, 2),
  250 |     contentType: 'application/json',
  251 |   });
  252 |   expect(response.status()).toBe(400);
  253 | });
  254 | 
```