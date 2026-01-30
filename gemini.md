# gemini.md - Project Constitution

## 1. Data Schemas
- **Input Payload**:
  - Source: User Input via UI (Text Area or File Upload).
  - Format: Java String (TestNG + Selenium).
- **Output Payload**:
  - Destination: UI Display + `converted/` directory.
  - Format: TypeScript/JavaScript String (Playwright Test).
  - Structure:
    ```json
    {
      "source_java": "string",
      "converted_ts": "string",
      "status": "success|error",
      "logs": ["conversion steps..."]
    }
    ```

## 2. Behavioral Rules
- **North Star**: Create a reliable Selenium Java (TestNG) to Playwright JS/TS converter with a user interface.
- **Conversion Philosophy**:
    - **Readability > 1:1 Mapping**: Generate clean, idiomatic Playwright code (e.g., use `await expect()` instead of raw assertions where possible).
    - **TestNG Mapping**:
        - `@Test` -> `test('name', async ({ page }) => { ... })`
        - `@BeforeMethod` -> `test.beforeEach(...)`
        - `@AfterMethod` -> `test.afterEach(...)`
        - `@BeforeClass` -> `test.beforeAll(...)`
        - `@AfterClass` -> `test.afterAll(...)`
    - **Selenium Locators**: Convert `By.id`, `By.xpath`, etc. to `page.locator(...)`.
- **UI Experience**:
    - Clean, modern interface for pasting Java code and seeing the side-by-side or tabbed output.
    - "Convert" button triggers the backend process.

## 3. Architectural Invariants
- **Layer 1**: Architecture - SOPs (Mapping Logic to be used as System Prompt)
- **Layer 2**: Navigation - Express/Node Server handles UI and delegates to LLM.
- **Layer 3**: Tools - **Ollama Client** (Model: `codellama`).
    - **Note**: Replaced regex logic with LLM as per user request (30-01-2026).
    - **Prompting**: Must feed the "Behavioral Rules" and "SOP" into the context window to ensure reliability.
