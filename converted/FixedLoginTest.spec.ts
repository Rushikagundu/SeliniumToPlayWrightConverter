import { test, expect, Page } from '@playwright/test';



test.describe('LoginTest', () => {
    let page: Page;
    // WebDriver driver; // Removed: Playwright uses 'page' fixture

    test('setUp', async ({ page }) => {
         await page.goto("https://example.com/login");
    });

    test('testValidLogin', async ({ page }) => {
        await page.locator("#username").fill("testuser");
        await page.locator("#password").fill("secret");
        await page.locator("#login-btn").click();
        
        await const welcomeText = page.locator("#welcome").textContent();
        expect(welcomeText, "Welcome).toBe(testuser!");
    });
});