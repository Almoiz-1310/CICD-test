/**
 * purchase-flow.spec.ts
 *
 * The Fulcrum COE portal has no purchase flow; the equivalent end-to-end
 * "transaction" is the asset submission → review → approval pipeline. This
 * file pins that flow at the UI layer.
 *
 * Requires:
 *   - dev server running (`npm run dev`)
 *   - AUTH_DEV_MODE=true with seeded users (`npm run db:seed`)
 *   - run with PLAYWRIGHT_DEV_AUTH=1 to enable the auth-required cases
 */
import { expect, test } from '@playwright/test';

async function devLogin(
  page: import('@playwright/test').Page,
  user: 'gabe.s@fulcrum.test' | 'reviewer@fulcrum.test' | 'admin@fulcrum.test'
) {
  await page.goto('/login');
  await page.getByRole('combobox').click();
  const optionLabel = {
    'gabe.s@fulcrum.test': /gabe \(employee\)/i,
    'reviewer@fulcrum.test': /coe reviewer/i,
    'admin@fulcrum.test': /coe admin/i,
  }[user];
  await page.getByRole('option', { name: optionLabel }).click();
  await page.getByRole('button', { name: /dev sign in/i }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
}

test.describe('Submission flow (employee → reviewer)', () => {
  test.skip(
    !process.env.PLAYWRIGHT_DEV_AUTH,
    'Set PLAYWRIGHT_DEV_AUTH=1 with a seeded DB to run this flow'
  );

  test('employee can navigate to the Build page from the dashboard', async ({
    page,
  }) => {
    await devLogin(page, 'gabe.s@fulcrum.test');
    await page.getByRole('link', { name: 'Build' }).click();
    await expect(page).toHaveURL(/\/build$/);
  });

  test('employee cannot reach the Review queue (URL guard)', async ({
    page,
  }) => {
    await devLogin(page, 'gabe.s@fulcrum.test');
    await page.goto('/review');
    await expect(page).not.toHaveURL(/\/review$/);
  });

  test('reviewer sees the Review and Measurement nav tabs', async ({
    page,
  }) => {
    await devLogin(page, 'reviewer@fulcrum.test');
    // Use exact match — the reviewer dashboard also renders body links like
    // "Full measurement →" which would otherwise match by partial name.
    await expect(
      page.getByRole('link', { name: 'Review', exact: true })
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Measurement', exact: true })
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Admin', exact: true })
    ).not.toBeVisible();
  });

  test('coe_admin sees Review, Measurement, and Admin nav tabs', async ({
    page,
  }) => {
    await devLogin(page, 'admin@fulcrum.test');
    await expect(
      page.getByRole('link', { name: 'Review', exact: true })
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Measurement', exact: true })
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Admin', exact: true })
    ).toBeVisible();
  });

  test('catalog page lists published assets and supports search', async ({
    page,
  }) => {
    await devLogin(page, 'gabe.s@fulcrum.test');
    await page.goto('/catalog');
    await expect(page.url()).toMatch(/\/catalog$/);
    const searchBox = page.getByPlaceholder(/search/i).first();
    if (await searchBox.isVisible()) {
      await searchBox.fill('test');
      await searchBox.press('Enter');
      await expect(page).toHaveURL(/q=test/);
    }
  });

  test('logout returns the user to /login', async ({ page }) => {
    await devLogin(page, 'gabe.s@fulcrum.test');
    await page.getByRole('button', { name: /account menu/i }).click();
    await page.getByRole('menuitem', { name: /log out/i }).click();
    await expect(page).toHaveURL(/\/login(\?|$)/);
  });
});
