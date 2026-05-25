import { expect, test } from '@playwright/test';

/**
 * End-to-end login coverage.
 *
 * Requires the dev server to be running with AUTH_DEV_MODE=true and the seed
 * fixtures from `prisma/seed.ts` (gabe.s@fulcrum.test, reviewer@fulcrum.test,
 * admin@fulcrum.test).
 */

test.describe('Login page', () => {
  test('shows the sign-in heading and dev login when AUTH_DEV_MODE=true', async ({
    page,
  }) => {
    await page.goto('/login');
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    await expect(page.getByText(/development login/i)).toBeVisible();
  });

  test('preserves callbackUrl when redirected from a protected route', async ({
    page,
  }) => {
    await page.goto('/measurement');
    await expect(page).toHaveURL(/\/login\?callbackUrl=/);
  });

  test('dev sign-in lands the employee on /dashboard', async ({ page }) => {
    test.skip(
      !process.env.PLAYWRIGHT_DEV_AUTH,
      'Set PLAYWRIGHT_DEV_AUTH=1 with seeded DB to run this end-to-end'
    );
    await page.goto('/login');
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: /gabe \(employee\)/i }).click();
    await page.getByRole('button', { name: /dev sign in/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test('logged-in user sees the portal navbar after sign-in', async ({
    page,
  }) => {
    test.skip(
      !process.env.PLAYWRIGHT_DEV_AUTH,
      'Set PLAYWRIGHT_DEV_AUTH=1 with seeded DB to run this end-to-end'
    );
    await page.goto('/login');
    await page.getByRole('button', { name: /dev sign in/i }).click();
    await expect(page.getByRole('link', { name: 'Catalog' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Build' })).toBeVisible();
  });
});
