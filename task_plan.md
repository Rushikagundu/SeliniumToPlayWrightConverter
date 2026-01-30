# Task Plan: Selenium Java to Playwright JS/TS Converter

## Phase 0: Initialization [COMPLETED]
- [x] Read BLAST.md
- [x] Initialize Project Memory (`task_plan.md`, `findings.md`, `progress.md`, `gemini.md`)
- [x] User answers Discovery Questions

## Phase 1: Blueprint (Vision & Logic) [CURRENT]
- [x] Define Data Schema in `gemini.md`
- [ ] Research Selenium -> Playwright mapping patterns
- [ ] Create `mapping_strategy.md` (The "Brain" of the converter)

## Phase 2: Link (Connectivity) [COMPLETED]
- [x] Initialize Node.js project (`package.json`)
- [x] Create `server.js` (Express) for the Backend API (Layer 2)
- [x] Create `index.html` (Vanilla JS/CSS) for the Frontend UI
- [x] Verify Frontend <-> Backend connection (Handshake)

## Phase 3: Architect (3-Layer Build) [COMPLETED (Regex)] -> [REVISION: LLM]
- [x] Layer 1: Architecture
    - [x] Create `architecture/SOP_selenium_to_playwright.md`
- [x] Layer 2: Navigation
    - [x] `server.js` routes requests to Tools
- [x] Layer 3: Tools (Switch to Ollama)
    - [x] Create `tools/ollama_converter.js`
    - [x] Implement System Prompt construction (SOP + Rules)
    - [x] Connect to local Ollama API (`model: codellama`)
    - [x] Update `server.js` to use `ollama_converter.js`
    - [ ] **Pending**: Model `codellama` is pulling (3.8GB)...



## Phase 4: Stylize (Refinement & UI)
- [ ] Style the UI (Glassmorphism, Dark Mode as requested)
- [ ] Add "Copy to Clipboard" and "Save to File" features
- [ ] Run Manual Verification with sample Java code

