# Mapping Strategy: Selenium Java -> Playwright TS

## 1. Core Concepts

| Concept | Selenium (Java) | Playwright (TS) | Notes |
| :--- | :--- | :--- | :--- |
| **Driver/Page** | `WebDriver driver` | `page` (Fixture) | Playwright tests usually inject `page`. |
| **Navigation** | `driver.get(url)` | `await page.goto(url)` | Async is crucial. |
| **Locators** | `By.id("id")` | `page.locator("#id")` | Prefer CSS selectors or Role. |
| **Locators** | `By.xpath("//div")` | `page.locator("xpath=//div")` | |
| **Locators** | `By.cssSelector(".class")` | `page.locator(".class")` | |
| **Interaction** | `element.click()` | `await element.click()` | |
| **Interaction** | `element.sendKeys(text)` | `await element.fill(text)` | `fill` clears and types. |
| **Text** | `element.getText()` | `await element.textContent()` | |
| **Waits** | `WebDriverWait` / `ExpectedConditions` | Auto-waiting / `await expect(locator).toBeVisible()` | |

## 2. TestNG Annotations to Playwright

| Annotation | Playwright Equivalent | Structure |
| :--- | :--- | :--- |
| `@Test` | `test('name', async ({ page }) => { ... })` | Wraps the method body. |
| `@BeforeMethod` | `test.beforeEach(async ({ page }) => { ... })` | |
| `@AfterMethod` | `test.afterEach(async ({ page }) => { ... })` | |
| `@BeforeClass` | `test.beforeAll(async () => { ... })` | Note: `page` might not be available in `beforeAll` context easily without extra setup. |
| `@AfterClass` | `test.afterAll(async () => { ... })` | |

## 3. Assertions

| Java (TestNG/JUnit) | Playwright (Jest/Expect) |
| :--- | :--- |
| `Assert.assertEquals(a, b)` | `expect(a).toBe(b)` |
| `Assert.assertTrue(cond)` | `expect(cond).toBeTruthy()` |
| `Assert.assertFalse(cond)` | `expect(cond).toBeFalsy()` |
| `driver.findElement(...).isDisplayed()` | `await expect(locator).toBeVisible()` | Web-first assertion preferred. |

## 4. Conversion Logic (Heuristics)

1.  **Imports**: Strip all Java imports. add `import { test, expect } from '@playwright/test';`
2.  **Class Wrapper**:
    *   Selenium: Classes wrap methods.
    *   Playwright: `test.describe('ClassName', () => { ... })` can wrap tests, but top-level `test()` calls are standard.
    *   *Decision*: Wrap converted methods in a `test.describe` block matching the class name to keep structure.
3.  **Variables**: Convert `String` -> `const`, `int` -> `const`. roughly.
    *   *Simplification*: Try to detect assignments and use `const` or `let`.
4.  **Async/Await Injection**:
    *   Almost all Playwright interaction methods need `await`.
    *   We must identify lines with `.click()`, `.get()`, `.getText()`, etc., and prepend `await`.
5.  **Selector Cleanup**:
    *   Regex to transform `By.id("foo")` -> `'#foo'`.
    *   `By.className("bar")` -> `'.bar'`.

## 5. Edge Cases
- **Page Object Model**: If the input is a Page Object (no `@Test`), output a class: `export class LoginPage { ... }`.
    - Detect constructs: `public class Foo { ... }` without `@Test` methods -> Likely a POM.
    - Constructor needs to take `page: Page`.
