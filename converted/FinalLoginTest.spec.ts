import { test, expect, Page } from '@playwright/test';



test.describe('LoginTest', () => {
    let page: Page;
    // WebDriver driver; // Removed: Playwright uses 'page' fixture

    test.beforeEach(async ({ page }) => {
         await page.goto("https://example.com/login");
    });

    test('testValidLogin', async ({ page }) => {
        await page.locator("#username").fill("testuser");
        await page.locator("#password").fill("secret");
        await page.locator("#login-btn").click();
        
        const welcomeText = await page.locator("#welcome").textContent();
        expect(welcomeText).toBe("Welcome, testuser!");
    });
});