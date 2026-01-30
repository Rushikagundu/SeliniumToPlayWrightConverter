import { test, expect, Page } from '@playwright/test';



test.describe('LoginTest', () => {
    let page: Page;
    WebDriver driver;

    test('setUp', async ({ page }) => {
         driver = new ChromeDriver();
         await page.goto("https://example.com/login");
    });

    test('testValidLogin', async ({ page }) => {
        await page.locator("#username").fill("testuser");
        await page.locator("#password").fill("secret");
        await page.locator("#login-btn").click();
        
        await String welcomeText = page.locator("#welcome").textContent();
        expect(welcomeText, "Welcome).toBe(testuser!");
    });
});