# Selenium Java to Playwright TS Converter (BLAST Protocol)

A robust tool to convert **Selenium Java (TestNG)** test scripts into **Playwright TypeScript** tests. Built using the **BLAST** protocol (Blueprint, Link, Architect, Stylize, Trigger) and powered by **Ollama (CodeLlama/Gemma)**.

## 🚀 Features

- **Automated Conversion**: Transforms Java syntax, TestNG annotations, and Selenium locators to their Playwright equivalents.
- **AI-Powered**: Uses a local LLM (CodeLlama, falling back to Gemma) for intelligent code migration.
- **Smart Mapping**:
    - `@Test` -> `test()`
    - `@BeforeMethod` -> `test.beforeEach()`
    - `driver.findElement(By.id("..."))` -> `page.locator("#...")`
- **Web Interface**: Clean, glassmorphism-style UI for easy "paste-and-convert" operations.
- **Architecture**: Follows a strict 3-Layer Architecture (SOPs, Navigation, Tools).

## 🛠️ Prerequisites

- **Node.js** (v16+)
- **Ollama**: Installed and running (`ollama serve`).
- **Models**: `codellama` (recommended) or `gemma3:1b`.

## 📦 Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/RushikaGundu/SeliniumToPlayWrightConverter.git
    cd SeliniumToPlayWrightConverter
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Ensure Ollama is running:
    ```bash
    ollama pull codellama
    # or
    ollama pull gemma3:1b
    ```

## 🏃‍♂️ Usage

1.  Start the server:
    ```bash
    node server.js
    ```

2.  Open the UI:
    Navigate to `http://localhost:3000`.

3.  **Convert**:
    - Paste your Selenium Java code on the left.
    - Click **"Convert to Playwright"**.
    - View and copy the TypeScript output on the right.

## 🏗️ Project Structure

- `architecture/`: Contains the Standard Operating Procedures (SOPs) and mapping strategies.
- `tools/`: Contains the core conversion logic (`ollama_converter.js`).
- `public/`: Frontend assets (`index.html`).
- `server.js`: Backend API gateway.

## 🛡️ License

MIT
