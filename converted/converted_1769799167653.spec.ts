import { test, expect } from '@playwright/test';

test('SimpleSelenium', async ({ page }) => {
  const driver = new ChromeDriver();
  await page.goto('https://www.google.com');
  console.log(await page.title());
  await driver.quit();
});