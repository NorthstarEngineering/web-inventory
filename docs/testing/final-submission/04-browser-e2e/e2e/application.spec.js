import { test, expect } from '@playwright/test';

const email = process.env.E2E_EMAIL || 'admin@apexinventory.local';
const password = process.env.E2E_PASSWORD;

test('invalid login displays an error and leaves the user unauthenticated', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
  await page.getByLabel(/email/i).fill(email);
  await page.getByLabel(/password/i).fill('incorrect-password');
  await page.getByRole('button', { name: /sign in/i }).click();
  await expect(page.getByRole('alert')).toHaveText('Email or password is incorrect.');
  await expect(page).toHaveURL(/login/);
});

test('authenticated dashboard, navigation, refresh and logout', async ({ page }) => {
  const consoleErrors = [];
  const failedRequests = [];
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  page.on('requestfailed', request => failedRequests.push(`${request.method()} ${request.url()}: ${request.failure()?.errorText}`));

  test.skip(!password, 'Set E2E_PASSWORD to a documented local test account; do not embed credentials in source.');
  await page.goto('/login');
  await page.getByLabel(/email/i).fill(email);
  await page.getByLabel(/password/i).fill(password);
  await page.getByRole('button', { name: /sign in|login/i }).click();
  await expect(page).not.toHaveURL(/login/);
  await expect(page.getByRole('navigation')).toBeVisible();

  for (const route of ['/products', '/categories', '/stock', '/movements', '/branches', '/reports', '/notifications']) {
    await page.goto(route);
    await expect(page).not.toHaveURL(/login/);
    await expect(page.locator('body')).not.toContainText(/Unexpected application error/i);
  }
  await page.reload();
  await expect(page).not.toHaveURL(/login/);
  await page.getByRole('button', { name: /sign out|log out/i }).click();
  await expect(page).toHaveURL(/login/);
  await page.goto('/products');
  await expect(page).toHaveURL(/login/);

  expect(consoleErrors).toEqual([]);
  expect(failedRequests).toEqual([]);
});
