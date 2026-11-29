const { test, expect } = require('@playwright/test');

test('homepage loads and shows header', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await expect(page).toHaveURL(/\/?$/);
  await expect(page.locator('header')).toBeVisible();
});
