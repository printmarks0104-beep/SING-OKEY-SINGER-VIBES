import { test, expect } from '@playwright/test';

const VIEWPORTS = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];

for (const width of VIEWPORTS) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);
  });
}

test('hero headline and primary navigation render cleanly', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('YOUR STAGE.');
  await expect(page.getByRole('navigation', { name: 'Primary Navigation' })).toBeVisible();
});
