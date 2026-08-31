# Worker Progress Report Generator

## Overview
This project is an HTML/CSS/JavaScript application that generates a data-driven, pixel-accurate recreation of the "Worker Progress Report" PDF document for Diona Technologies. The goal is to provide a purely frontend solution that visually replicates the original form while allowing data to be dynamically populated and ensuring that it can be correctly printed or saved as a PDF.

## Features
- **Pixel-Accurate Layout:** Recreates the original 3-page PDF layout, typography, and spacing.
- **Dynamic Data Rendering:** Uses Vanilla JS to populate form fields, dates, and worker details without hardcoding values in the HTML.
- **Dynamic Checkboxes & Pain Scale:** Visually selects checkboxes and pain scale numbers based on the JS data state.
- **Print-Ready CSS:** Carefully crafted `@media print` rules ensure the layout perfectly breaks across 3 Letter-sized pages without UI elements clipping or distorting.
- **Multiple Datasets:** Includes 3 pre-configured datasets (Reference, Different Worker, Minimal Data) to demonstrate the dynamic nature of the architecture.

## Tech Stack
- **HTML5:** Semantic structure and layout definitions.
- **CSS3:** Flexbox, CSS Grid, and custom variables to achieve strict layout boundaries and print styling.
- **Vanilla JavaScript:** ES Modules used to manage state, define datasets, and manipulate the DOM directly. No frameworks or external dependencies were used.

## How to Run
This is a dependency-free frontend application.
1. Simply open `index.html` in any modern web browser (Google Chrome or Microsoft Edge recommended for best print fidelity).
2. Use the dropdown at the top to switch between datasets.

## How Dynamic Data Works
The application uses a simple JavaScript data model. Datasets are defined as plain JavaScript objects in `samples/dataset-*.js`. The `renderer.js` module takes a dataset object and directly mutates the DOM (updating `innerText` and toggling `checked` CSS classes) of the static template defined in `index.html`. 

## Printing
To generate the final PDF:
1. Open the application in Chrome.
2. Click the "Print / Save PDF" button (or press `Ctrl+P` / `Cmd+P`).
3. Set Paper Size to **Letter**.
4. Set Margins to **Default** or **None**.
5. Ensure "Headers and footers" is **unchecked**.
6. Select **Save as PDF**.

## Assumptions
- The standard page size is US Letter (8.5x11 inches).
- Checkboxes are styled as pure CSS squares with a Unicode checkmark rather than native HTML checkboxes to ensure print rendering consistency.
- Standard web safe fonts (Arial, Georgia, Century Gothic) closely approximate the original PDF fonts.
- Content that exceeds normal boundaries (like very long text) will wrap naturally. If it exceeds the strict page height, it may be clipped. For the scope of this assignment, the strict 3-page limit is preserved by using fixed box heights as seen in the reference form.

## AI Usage
AI assistance (Google Gemini via Antigravity IDE) was used during the development of this project. The AI was primarily used to construct the CSS grid layout, scaffold the boilerplate code, and implement the JavaScript rendering logic based on the user's detailed specifications.
The prompt history detailing the AI interactions can be found in `prompts/ai-prompt-history.md`.
