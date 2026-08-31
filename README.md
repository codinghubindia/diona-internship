# Diona Technologies Internship Assignment

## Projects

### Worker Progress Report
Path: `worker-progress-report/`
Deployed Link: [https://workerprogressreport.netlify.app/](https://workerprogressreport.netlify.app/)

A dynamic, web-based implementation of the Worker Progress Report PDF. It features pixel-perfect layout cloning, dynamic data-driven generation, and an automated semantic page pagination engine that ensures elements never break inappropriately across pages.

### Medical & Travel Expense Request
Path: `medical-travel-expense-request/`
Deployed Link: [https://medicaltravelexpenserequest.netlify.app/](https://medicaltravelexpenserequest.netlify.app/)

A dynamic, web-based implementation of the Medical & Travel Expense Request PDF. It utilizes the same scalable architecture as the Worker Progress Report, adapted seamlessly to dynamically populate extensive tables and automatically paginate the rows across required pages while meticulously adhering to the strict visual layout and typography guidelines of the original reference document.

## Tech Stack
- HTML
- CSS
- Vanilla JavaScript

## Features
- Data-driven document generation from JSON architectures.
- Dynamic datasets togglable via UI dropdowns.
- Advanced section-based layout pagination engine.
- Dynamic cross-page numbering and timestamps.
- Print-ready Letter-sized (8.5x11) pages.
- Native Browser PDF printing without clipping or layout breaking.
- Dynamic tables capable of expanding correctly.
- Strict visual fidelity leveraging the supplied WCB logo asset and custom CSS.

## Running the Projects
Since these applications are completely client-side and rely heavily on local data variable architectures rather than backend APIs, they can be tested incredibly easily:
1. Simply double-click the `index.html` file within either project folder to open it locally directly in your web browser.
2. Alternatively, if you have a local HTTP development server (e.g., using `npx serve`, Live Server extension, or Python's `http.server`), you can serve the directory. 

## Printing
To save the generated document securely as a PDF:
1. Use Google Chrome or Microsoft Edge.
2. Hit `CTRL+P` (or `CMD+P`).
3. Set the destination to **Save as PDF**.
4. Important: Set the Paper size to **Letter (8.5in x 11in)**.
5. Disable "Headers and Footers" in the print dialog since the app natively handles this.
6. The layout will perfectly map the multi-page document into the saved PDF format.

## AI Usage
The development of these applications was significantly supported by an AI assistant executing commands and iterative code reviews. A complete, unedited record of the AI interaction and iterative prompt engineering can be reviewed inside each project's respective directory:
- `worker-progress-report/prompts/ai-prompt-history.md`
- `medical-travel-expense-request/prompts/ai-prompt-history.md`

## Videos
The fully narrated walkthrough demonstration videos are located in the `videos/` directory:

### Worker Progress Report
<video src="https://raw.githubusercontent.com/codinghubindia/diona-internship/main/videos/vid1.mp4" controls autoplay loop muted playsinline width="100%"></video>

### Medical & Travel Expense Request
<video src="https://raw.githubusercontent.com/codinghubindia/diona-internship/main/videos/vid2.mp4" controls autoplay loop muted playsinline width="100%"></video>
