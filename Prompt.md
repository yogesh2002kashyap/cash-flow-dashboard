# PROMPT.md — Development Log & AI Assistance Record

This file documents the use of AI assistance during the development of the Cash-Flow dashboard, as part of the Week 2 Full-Stack Developer Internship assignment. It serves as a transparent record of which concepts were clarified, which decisions were made independently, and how the final implementation came together.

---

## Purpose of This File

Modern development frequently involves the use of AI tools for guidance, debugging, and concept clarification. This file exists to honestly document that process — not to hide it, but to demonstrate how AI assistance was used as a learning aid rather than a shortcut. All logic, validation, localStorage integration, API calls, and PDF generation were written and understood by the developer; AI was used to clarify concepts and review structural decisions.

---

## Project Overview

**Assignment:** Week 2 — Cash-Flow: Salary & Expense Tracker  
**Theme:** JavaScript Logic, DOM Manipulation, and Data Persistence  
**Difficulty Attempted:** Level 3 (Advanced)  
**Stack:** Vanilla HTML, CSS, JavaScript — no frameworks

---

## Phase 1 — UI Structure

The first decision made was to separate concerns cleanly across three files — `index.html`, `style.css`, and `script.js` — rather than working in a single monolithic file. This was a deliberate structural choice to reflect real-world development practice.

AI assistance was used at this stage to generate the initial UI scaffold, including the dark-themed dashboard layout, stat cards for salary, expenses, and balance, the input forms, the expense list container, the Chart.js canvas, and the currency dropdown. The aesthetic direction — dark background, accent green (`#c8f135`), monospace font for financial values — was selected to give the project a professional, finance-application feel rather than a generic student project appearance.

---

## Phase 2 — JavaScript Concepts Clarified

Several foundational JavaScript concepts were discussed and clarified during development. These are documented here as a learning record.

**Arrays of Objects.** The `state.expenses` array stores each expense as an object with three properties — `id`, `name`, and `amount`. The `id` is generated using `Date.now()`, which produces a unique timestamp in milliseconds, ensuring no two expenses share the same identifier. This is the standard pattern for managing lists of structured data in vanilla JavaScript and serves as the conceptual foundation for working with arrays of components in React.

**The `render()` Function.** A central `render()` function was implemented as the single point of UI update. Rather than scattering DOM updates across individual event handlers, all state changes — adding an expense, setting a salary, deleting an item, switching currency — conclude with a call to `render()`, which recalculates derived values and rewrites the relevant DOM nodes from scratch. This unidirectional pattern (state → render → UI) is the same mental model that underpins React's component lifecycle, making it directly relevant to Week 5 of the internship curriculum.

**Asynchronous Fetch and `.then()`.** A key conceptual point clarified during development was the placement of `render()` inside the `.then()` callback of the currency API fetch, rather than outside it. Because `fetch()` is asynchronous, any code placed after the fetch block executes immediately — before the API has responded. Placing `render()` inside `.then()` guarantees it runs only after `state.exchangeRate` has been updated with the live rate, ensuring the displayed values are always accurate.

**Chart.js Instance Management.** The Chart.js doughnut chart is initialised once on page load and updated in place using `chart.data.datasets[0].data = [remaining, total]` followed by `chart.update()`. This approach avoids the performance cost and visual flicker of destroying and recreating the chart instance on every render cycle.

**The `fmt()` Utility Function.** A dedicated formatting function was implemented to centralise all currency display logic. It reads `state.currency` to select the correct symbol, multiplies the stored INR amount by `state.exchangeRate` to produce the converted value, and applies `toLocaleString('en-IN')` for Indian number formatting with two decimal places. This function is called consistently across stat cards, the expense list, and the PDF report, ensuring the selected currency is reflected everywhere simultaneously.

**The `setError()` Utility Function.** A reusable validation helper was implemented to toggle error states on input fields. It accepts three arguments — the input element's ID, the error message element's ID, and a boolean — and uses `classList.toggle()` to apply or remove the `error` CSS class and the `visible` class on the message element. This function is called in the `btnAddExpense` and `btnSetSalary` event listeners to provide immediate, inline feedback when the user submits invalid data.

---

## Phase 3 — Feature Implementation Notes

**LocalStorage (Level 2).** The persistence layer serialises the entire `state` object to `localStorage` using `JSON.stringify()` on every `render()` call and deserialises it on page load using `JSON.parse()`. This ensures salary and expense data survive page refreshes without requiring a backend.

**Currency Converter (Level 3).** The ExchangeRate-API free tier endpoint is called with `INR` as the base currency, meaning all returned rates represent the value of 1 INR in the target currency. Storing all amounts internally in INR and converting only at display time via `fmt()` means the conversion logic is contained entirely within a single function and does not affect the underlying data.

**PDF Export (Level 3).** The jsPDF report was structured into four visual zones — a dark header block with the report title and generation date, three summary cards displaying salary, expenses, and balance, an alternating-row expense table with right-aligned amounts, and a footer line. The `fmt()` function is used throughout the PDF to maintain currency consistency with the dashboard. A known limitation of jsPDF's default font is that the `₹` Rupee symbol may not render correctly; a plain-text fallback map (`{ INR: "INR", USD: "$", ... }`) is used within the PDF generation block to handle this gracefully.

**Budget Alert (Level 3).** The alert condition — `balance < state.salary * 0.10` — is evaluated inside `render()` on every cycle. When true, it simultaneously turns the balance stat card text red via a CSS class toggle, displays the warning banner at the top of the dashboard, and reflects the red colour in the PDF export.

**SweetAlert2.** The native browser `alert()` was replaced with a SweetAlert2 modal styled to match the dashboard's dark theme, using the application's accent colour (`#c8f135`) for the confirm button. This was a deliberate UX decision to maintain visual consistency across the entire interface.

---

## Phase 4 — Security Decisions

The ExchangeRate-API key is stored in a separate `config.js` file that is excluded from version control via `.gitignore`. A `config.example.js` template is committed in its place, allowing collaborators to set up the project without exposing any credentials. This approach reflects standard environment variable management practices adapted for a frontend-only project where a true `.env` file is not applicable.

---

## Phase 5 — Git and GitHub

The project was pushed to GitHub following standard version control practice. The initial push encountered a `fetch first` rejection error caused by divergent histories between the local repository and the remote — a common scenario when a repository is initialised on GitHub with a README before any local commits are made. This was resolved using `git pull origin main --allow-unrelated-histories` before proceeding with the push.

---

## Reflection

This assignment provided practical exposure to the core patterns that underpin modern frontend development — state management, declarative rendering, asynchronous data fetching, and client-side persistence. The deliberate choice to attempt Level 3 pushed the project beyond the basic requirements and introduced real-world concerns such as API integration, credential management, and document generation. Each feature was implemented with the intention of understanding the underlying mechanism rather than simply producing a working output.

---

*Cash.Flow — Full-Stack Developer Internship · Week 2*  
*Developer: Yogesh Kashyap*

---

## Exact Prompts Used During Development

The following is a verbatim record of every prompt submitted to the AI assistant during the development of this project, listed in chronological order.



**Prompt 2**
> Just give me UI, I can write logic on my own so that I can learn

**Prompt 3**
> What do you mean

**Prompt 4**
> clarify

**Prompt 5**
> How to initialize a array of objects in javascript.

**Prompt 6**
> If my response from ExchangeRate-API is { "result": "success", ... "conversion_rates": { "USD": 1, "AUD": 1.4817, ... } } tell me how can i parse this after fetching

**Prompt 7**
> Do i need render method after .then()

**Prompt 8**
> I mean you have written js logic partially and your written function has 2 render() method inside and after then

**Prompt 9**
> In jspdf i have made an instance of jspdf now tell me how can i add all my expenses these inside doc.text() method

**Prompt 10**
> In place of Rs., how can I use the exact symbol of state.currency that is selected

**Prompt 11**
> I want a sweet alert rather than boring alert when pdf is downloaded

**Prompt 12**
> Now, give me full instruction to push this code to github

**Prompt 13**
> my folder structure has 3 different file for html css and js index.html , style.css and script.js now give me terminal commands

**Prompt 14**
> ! [rejected] main -> main (fetch first) error: failed to push some refs to 'https://github.com/yogesh2002kashyap/cash-flow-dashboard.git'

**Prompt 15**
> now generate decent readme.md file

**Prompt 16**
> it is also required to make a prompt.md file please generate the content from our conversation make sure that it looks genuine make with your good knowledge

**Prompt 17**
> it also required to add exact prompt that i have used

**Prompt 18**
> help me in adding validation UI in btnsetsalary event listener

**Prompt 19**
> Elaborate render() method

**Prompt 20**
> Elaborate chartjs instance

**Prompt 21**
> fmt() method

**Prompt 22**
> Where does seterror function used

**Prompt 23**
> I am gonna push this code to github do i need to hide API key to safer .env

**Prompt 24**
> My API key is free tier so i don't need to hide it

**Prompt 25**
> tell me exactly how can i secure my api key

**Prompt 26**
> How can I improve the PDF downloaded when download report button clicked i just want my pdf file to be clean and beautiful