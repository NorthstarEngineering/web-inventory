import { test, expect } from '@playwright/test';

// Credentials are supplied only through the process environment. Use a dedicated
// local manager/admin test account because cases 5–8 create test inventory data.
const email = process.env.E2E_EMAIL;
const password = process.env.E2E_PASSWORD;
const apiBaseUrl = process.env.E2E_API_BASE_URL || 'http://127.0.0.1:8081';
const runId = `pw-${Date.now()}`;
const state = { branchId: '', productId: '', sku: '', notificationId: '' };

async function requireCredentials() {
  test.skip(!email || !password, 'Set E2E_EMAIL and E2E_PASSWORD for an authorized local manager/admin test account.');
}

async function login(page) {
  await page.goto('/login');
  await page.getByLabel(/email address/i).fill(email);
  await page.getByLabel(/^password$/i).fill(password);
  await page.getByRole('button', { name: /sign in to workspace/i }).click();
  await expect(page).not.toHaveURL(/\/login(?:$|\?)/);
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
}

async function api(page, path, method = 'GET', body) {
  return page.evaluate(async ({ path, method, body }) => {
    const token = sessionStorage.getItem('apex.accessToken');
    const branchId = sessionStorage.getItem('apex.branchId');
    const response = await fetch(path.startsWith('/api/notifications') ? path : `/api/v1${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(branchId ? { 'X-Branch-Id': branchId } : {}),
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    const text = await response.text();
    let data;
    try { data = text ? JSON.parse(text) : null; } catch { data = text; }
    return { status: response.status, data };
  }, { path, method, body });
}

test.describe('TC-E2E-001..008 — authenticated browser workflows', () => {
  test.describe.configure({ mode: 'serial' });

  test('TC-E2E-001 — login through Vite proxy and render dashboard', async ({ page }) => {
    await requireCredentials();
    await login(page);
    await expect(page.getByRole('heading', { name: /dashboard/i }).first()).toBeVisible();
    expect(await page.evaluate(() => Boolean(sessionStorage.getItem('apex.accessToken')))).toBe(true);
  });

  test('TC-E2E-002 — update profile name and restore original value', async ({ page }) => {
    await requireCredentials(); await login(page); await page.goto('/profile');
    const name = page.getByLabel('Display name');
    const original = await name.inputValue();
    await name.fill(`${original} ${runId}`);
    await page.getByRole('button', { name: /save profile/i }).click();
    await expect(page.getByRole('status')).toContainText('Profile updated.');
    const saved = await api(page, '/auth/me');
    expect(saved.status).toBe(200);
    expect(saved.data.displayName).toBe(`${original} ${runId}`);
    await name.fill(original);
    await page.getByRole('button', { name: /save profile/i }).click();
    await expect(page.getByRole('status')).toContainText('Profile updated.');
    const restored = await api(page, '/auth/me');
    expect(restored.status).toBe(200);
    expect(restored.data.displayName).toBe(original);
  });

  test('TC-E2E-003 — change password, reject old password, re-login and restore', async ({ page }) => {
    await requireCredentials(); await login(page); await page.goto('/profile');
    const temporary = `Pw-${Date.now()}-Local!`;
    let restorationRequired = false;
    try {
      await page.getByLabel('Current password').fill(password);
      await page.getByLabel('New password', { exact: true }).fill(temporary);
      await page.getByLabel('Confirm new password').fill(temporary);
      restorationRequired = true;
      await page.getByRole('button', { name: /update password/i }).click();
      await expect(page.getByRole('status')).toContainText('Password changed successfully.');
      const oldLogin = await page.request.post(`${apiBaseUrl}/api/v1/auth/login`, { data: { email, password } });
      expect(oldLogin.status()).toBe(401);
      await page.getByRole('button', { name: 'Sign out' }).click();
      await page.getByLabel(/email address/i).fill(email);
      await page.getByLabel(/^password$/i).fill(temporary);
      await page.getByRole('button', { name: /sign in to workspace/i }).click();
      await expect(page).not.toHaveURL(/\/login(?:$|\?)/);
      await page.goto('/profile');
      await page.getByLabel('Current password').fill(temporary);
      await page.getByLabel('New password', { exact: true }).fill(password);
      await page.getByLabel('Confirm new password').fill(password);
      await page.getByRole('button', { name: /update password/i }).click();
      await expect(page.getByRole('status')).toContainText('Password changed successfully.');
      const restoredLogin = await page.request.post(`${apiBaseUrl}/api/v1/auth/login`, { data: { email, password } });
      expect(restoredLogin.status()).toBe(200);
      restorationRequired = false;
    } finally {
      if (restorationRequired) {
        const loginResult = await page.request.post(`${apiBaseUrl}/api/v1/auth/login`, { data: { email, password: temporary } });
        if (loginResult.ok()) {
          const session = await loginResult.json();
          const restore = await page.request.post(`${apiBaseUrl}/api/v1/auth/change-password`, {
            headers: { Authorization: `Bearer ${session.accessToken}` },
            data: { currentPassword: temporary, newPassword: password },
          });
          if (!restore.ok()) throw new Error('Password restoration failed; authorized account owner recovery is required.');
        } else {
          const originalStillWorks = await page.request.post(`${apiBaseUrl}/api/v1/auth/login`, { data: { email, password } });
          if (!originalStillWorks.ok()) throw new Error('Could not verify or restore the original account password.');
        }
      }
    }
  });

  test('TC-E2E-004 — select MAIN branch and verify branch scope persists', async ({ page }) => {
    await requireCredentials(); await login(page);
    const branches = await api(page, '/branches');
    expect(branches.status).toBe(200);
    const main = branches.data.find(branch => branch.code === 'MAIN' && branch.active);
    expect(main, 'An active MAIN branch is required by this test case').toBeTruthy();
    state.branchId = main.id;
    await page.getByLabel('Active branch').selectOption(main.id);
    await expect.poll(() => page.evaluate(() => sessionStorage.getItem('apex.branchId'))).toBe(main.id);
    const products = await api(page, '/products');
    expect(products.status).toBe(200);
  });

  test('TC-E2E-005 — create category/product with threshold and verify it in UI', async ({ page }) => {
    await requireCredentials(); await login(page);
    const branches = await api(page, '/branches');
    const main = branches.data.find(branch => branch.code === 'MAIN' && branch.active);
    expect(main).toBeTruthy(); state.branchId = main.id;
    await page.getByLabel('Active branch').selectOption(main.id);
    const category = await api(page, '/categories', 'POST', { name: `PW ${runId}`, description: 'Playwright verification data' });
    expect(category.status).toBe(201);
    state.sku = `PW-${Date.now()}`;
    const product = await api(page, '/products', 'POST', {
      categoryId: category.data.id, sku: state.sku, name: `Playwright Product ${runId}`,
      description: 'Automated verification record', unitPrice: 24.5, minimumQuantity: 5,
    });
    expect(product.status).toBe(201);
    expect(Number(product.data.unitPrice)).toBe(24.5);
    expect(Number(product.data.minimumQuantity)).toBe(5);
    state.productId = product.data.id;
    await page.goto('/products');
    await expect(page.getByText(state.sku)).toBeVisible();
  });

  test('TC-E2E-006 — execute stock-in/out transitions and verify movement history', async ({ page }) => {
    await requireCredentials(); await login(page);
    expect(state.productId, 'TC-E2E-005 must create the product first').toBeTruthy();
    const branches = await api(page, '/branches');
    const main = branches.data.find(branch => branch.code === 'MAIN' && branch.active);
    state.branchId = main.id; await page.getByLabel('Active branch').selectOption(main.id);
    const postMovement = (movementType, quantity) => api(page, '/stock-movements', 'POST', {
      productId: state.productId, movementType, quantity,
      reference: `${runId}-${movementType}-${quantity}`, reason: 'Playwright verification workflow',
    });
    const inbound = await postMovement('STOCK_IN', 10);
    expect(inbound.status).toBe(201); expect(Number(inbound.data.quantityAfter)).toBe(10);
    expect(inbound.data.status).toBe('IN_STOCK');
    const low = await postMovement('STOCK_OUT', 6);
    expect(low.status).toBe(201); expect(Number(low.data.quantityAfter)).toBe(4);
    expect(low.data.status).toBe('LOW_STOCK');
    const out = await postMovement('STOCK_OUT', 4);
    expect(out.status).toBe(201); expect(Number(out.data.quantityAfter)).toBe(0);
    expect(out.data.status).toBe('OUT_OF_STOCK');
    await page.goto('/movements');
    await expect(page.getByText(state.sku).first()).toBeVisible();
  });

  test('TC-E2E-007 — observe outbox notification and mark read/resolved', async ({ page }) => {
    test.setTimeout(60_000);
    await requireCredentials(); await login(page);
    expect(state.productId, 'TC-E2E-005/006 must create and deplete a product first').toBeTruthy();
    await expect.poll(async () => {
      const result = await api(page, '/api/notifications');
      if (result.status !== 200) return false;
      const items = Array.isArray(result.data) ? result.data : result.data?.items || [];
      const match = items.find(item => JSON.stringify(item).includes(state.sku));
      if (match) state.notificationId = match.id;
      return Boolean(match);
    }, { timeout: 30_000 }).toBe(true);
    await page.goto('/notifications');
    await expect(page.getByText(state.sku).first()).toBeVisible();
    const read = await api(page, `/api/notifications/${state.notificationId}/read`, 'PATCH');
    expect([200, 204]).toContain(read.status);
    const resolved = await api(page, `/api/notifications/${state.notificationId}/resolve`, 'PATCH');
    expect([200, 204]).toContain(resolved.status);
  });

  test('TC-E2E-008 — dashboard and reports reflect the depleted product', async ({ page }) => {
    await requireCredentials(); await login(page);
    expect(state.sku, 'TC-E2E-005/006 must create and deplete a product first').toBeTruthy();
    const dashboard = await api(page, '/dashboard/summary');
    expect(dashboard.status).toBe(200);
    expect(Number(dashboard.data.outOfStockProducts)).toBeGreaterThanOrEqual(1);
    const reports = await api(page, '/reports?days=30&bucket=day&deadStockDays=60');
    expect(reports.status).toBe(200);
    expect(JSON.stringify(reports.data)).toContain(state.sku);
    await page.goto('/');
    await expect(page.locator('body')).toContainText(/out of stock/i);
    await page.goto('/reports');
    await expect(page.locator('body')).toContainText(state.sku);
    await page.reload();
    await expect(page.locator('body')).toContainText(state.sku);
  });
});

test('invalid login displays an error and leaves the user unauthenticated', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
  await page.getByLabel(/email address/i).fill('invalid@example.test');
  await page.getByLabel(/^password$/i).fill('deliberately-invalid-test-value');
  await page.getByRole('button', { name: /sign in to workspace/i }).click();
  await expect(page.getByRole('alert')).toHaveText('Email or password is incorrect.');
  await expect(page).toHaveURL(/\/login(?:$|\?)/);
  await page.screenshot({ path: test.info().outputPath('invalid-login-error.png'), fullPage: true });
});

test('anonymous protected-page navigation redirects to login and API access is rejected', async ({ page }) => {
  for (const path of ['/products', '/profile', '/users']) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/login(?:$|\?)/);
  }
  expect(await page.evaluate(() => sessionStorage.getItem('apex.accessToken'))).toBeNull();
  const response = await page.request.get(`${apiBaseUrl}/api/v1/branches`);
  expect(response.status()).toBe(401);
  await page.screenshot({ path: test.info().outputPath('anonymous-login-redirect.png'), fullPage: true });
});

test('login page renders its unauthenticated sign-in form', async ({ page }, testInfo) => {
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
  await expect(page.getByLabel(/^email address$/i)).toBeVisible();
  await expect(page.getByLabel(/^password$/i)).toBeVisible();
  await expect(page.getByRole('button', { name: /sign in to workspace/i })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('login-sign-in-form.png'), fullPage: true });
});

test('BUG-API-001 — malformed JSON to public login should return HTTP 400', async ({ request }, testInfo) => {
  const response = await request.post(`${apiBaseUrl}/api/v1/auth/login`, {
    headers: { 'Content-Type': 'application/json' },
    data: '{"email":',
  });
  const result = {
    method: 'POST',
    path: '/api/v1/auth/login',
    requestContentType: 'application/json',
    requestBody: '{"email":',
    responseStatus: response.status(),
    responseHeaders: response.headers(),
    responseBody: await response.text(),
  };
  await testInfo.attach('malformed-login-json-response.json', {
    body: JSON.stringify(result, null, 2),
    contentType: 'application/json',
  });
  expect(response.status()).toBe(400);
});

test.describe('Description field validation — authenticated catalogue workflows', () => {
  test('TC-DESC-001 — blank optional category description saves and persists', async ({ page }, testInfo) => {
    await requireCredentials();
    await login(page);
    const categoryName = `PW empty description ${runId}`;
    await page.goto('/categories');
    const name = page.getByLabel('Category name');
    const description = page.getByRole('textbox', { name: 'Description' });
    await name.fill(categoryName);
    await expect(description).toHaveValue('');
    await page.screenshot({ path: testInfo.outputPath('TC-DESC-001-empty-description-before-save.png'), fullPage: true });
    await page.getByRole('button', { name: 'Create category' }).click();
    const row = page.locator('article').filter({ hasText: categoryName });
    await expect(row).toBeVisible();
    await expect(row).toContainText('No description');
    await page.screenshot({ path: testInfo.outputPath('TC-DESC-001-category-saved-without-description.png'), fullPage: true });
    await page.reload();
    await expect(page.locator('article').filter({ hasText: categoryName })).toContainText('No description');
  });

  test('TC-DESC-002 — blank optional product description saves and persists', async ({ page }, testInfo) => {
    await requireCredentials();
    await login(page);
    const branches = await api(page, '/branches');
    expect(branches.status).toBe(200);
    const main = branches.data.find(branch => branch.code === 'MAIN' && branch.active);
    expect(main).toBeTruthy();
    await page.getByLabel('Active branch').selectOption(main.id);
    const category = await api(page, '/categories', 'POST', { name: `PW empty product description ${runId}`, description: 'Description boundary test' });
    expect(category.status).toBe(201);

    const productName = `PW Empty Description ${runId}`;
    const sku = `PW-ED-${Date.now()}`;
    await page.goto('/products');
    await page.getByRole('button', { name: 'Add product' }).click();
    await page.getByLabel('Product name').fill(productName);
    await page.getByLabel('SKU').fill(sku);
    await page.getByLabel('Category').selectOption(category.data.id);
    await page.getByLabel('Unit price ($)').fill('1.25');
    await page.getByLabel('Low-stock threshold (branch minimum)').fill('0');
    const description = page.getByRole('textbox', { name: 'Description' });
    await expect(description).toHaveValue('');
    await page.screenshot({ path: testInfo.outputPath('TC-DESC-002-empty-description-before-save.png'), fullPage: true });
    await page.getByRole('button', { name: 'Create product' }).click();
    await expect(page.getByRole('dialog')).toBeHidden();
    const productRow = page.locator('tr').filter({ hasText: sku });
    await expect(productRow).toBeVisible();
    await expect(productRow).toContainText('—');
    await page.screenshot({ path: testInfo.outputPath('TC-DESC-002-product-saved-without-description.png'), fullPage: true });
    await page.reload();
    await expect(page.locator('tr').filter({ hasText: sku })).toContainText('—');
  });

  test('TC-DESC-003 — product description enforces the documented 4000-character UI boundary', async ({ page }, testInfo) => {
    await requireCredentials();
    await login(page);
    await page.goto('/products');
    await page.getByRole('button', { name: 'Add product' }).click();
    const description = page.getByRole('textbox', { name: 'Description' });
    await expect(description).toHaveAttribute('maxLength', '4000');
    await description.fill('x'.repeat(4000));
    await description.pressSequentially('x');
    const actual = await description.inputValue();
    await page.screenshot({ path: testInfo.outputPath('TC-DESC-003-description-limit-boundary.png'), fullPage: true });
    expect(actual).toHaveLength(4000);
    await expect(description).toBeFocused();
  });
});
