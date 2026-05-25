import { expect, test } from '@playwright/test';

test('health endpoint responds', async ({ request }) => {
  const res = await request.get('/api/health');
  expect(res.status()).toBeLessThan(500);
  const body = await res.json();
  expect(['ok', 'degraded']).toContain(body.status);
});

test('login page renders the sign-in heading', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
});

test('unauthenticated dashboard request redirects to /login', async ({
  page,
}) => {
  await page.goto('/dashboard');
  await expect(page).toHaveURL(/\/login(\?|$)/);
});

test('unauthenticated /api/assets is auth-gated', async ({ request }) => {
  // The Auth.js middleware (middleware.ts) intercepts protected paths and
  // 307-redirects to /login. The route handler also returns 401 if reached
  // directly. Either response proves the endpoint is gated — both are
  // accepted here so the test is robust to middleware vs handler behaviour.
  const res = await request.get('/api/assets', { maxRedirects: 0 });
  expect([302, 307, 401]).toContain(res.status());
  if (res.status() !== 401) {
    expect(res.headers().location ?? '').toMatch(/\/login/);
  }
});
