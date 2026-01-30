import { test, expect, Page } from '@playwright/test';


test.describe('SimpleSeleniumTest', () => {
    let page: Page;
    public static void main(String[] args) {

        // Set the path to ChromeDriver
        System.setProperty("webdriver.chrome.driver", "C:\\path\\to\\chromedriver.exe");

        // Create WebDriver object

        // Open a website
        await page.goto("https://www.google.com");

        // Print page title
        System.out.println("Page Title: " + driver.getTitle());

        // Close browser
        driver.quit();
    });
});
