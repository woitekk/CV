const { test, expect } = require('@playwright/test');

test('homepage loads and shows header', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await expect(page).toHaveURL(/\/?$/);
  await expect(page.locator('header')).toBeVisible();
});

test('renders CV sections from markdown with nav links', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  const headings = page.locator('main h2');
  await expect(headings.first()).toBeVisible();

  const links = page.locator('header nav a');
  await expect(links).toHaveCount(await headings.count());

  const href = await links.first().getAttribute('href');
  await expect(page.locator(href)).toBeVisible();
});
