const { test, expect } = require('@playwright/test');

test('clicking the button shows the greeting text', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('#greeting')).toBeEmpty();

  await page.click('#greet-btn');

  await expect(page.locator('#greeting')).toHaveText('Hi, I am Yareeha!');
});
