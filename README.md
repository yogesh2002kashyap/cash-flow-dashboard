# Cash.Flow — Salary & Expense Tracker

A clean, responsive financial dashboard built with vanilla JavaScript as part of the **Week 2 Assignment** for the Full-Stack Developer Internship. The application allows users to set a monthly salary, log expenses, and monitor their remaining balance in real time — with live currency conversion, visual analytics, and PDF report generation.

---

## Features

**Core (Level 1)** — Input fields for salary and expenses, real-time balance calculation, and form validation that prevents empty or negative entries from being submitted.

**Intermediate (Level 2)** — Data persistence via `localStorage` ensures no data is lost on page refresh. Each expense entry includes a delete button that immediately recalculates the balance. A doughnut chart built with Chart.js visualises the split between remaining balance and total expenses.

**Advanced (Level 3)** — A one-click PDF report export powered by jsPDF generates a formatted financial summary. A live currency converter fetches real-time exchange rates from ExchangeRate-API, allowing values to be displayed in INR, USD, EUR, GBP, or JPY. A budget alert activates when the remaining balance drops below 10% of the declared salary.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 & CSS3 | Structure and styling |
| Vanilla JavaScript | Application logic and DOM manipulation |
| Chart.js | Doughnut chart visualisation |
| jsPDF | Client-side PDF generation |
| ExchangeRate-API | Live currency conversion |
| SweetAlert2 | Styled notification alerts |
| localStorage | Client-side data persistence |

---

## Project Structure

```
cash-flow-dashboard/
├── index.html           # Main HTML structure
├── style.css            # All styling and layout
├── script.js            # Application logic
├── config.example.js    # API key template (safe to commit)
├── config.js
├── Prompt.md            # Your actual API key (gitignored)
└── README.md

```

---

## Getting Started

**1. Clone the repository**
```
git clone https://github.com/yogesh2002kashyap/cash-flow-dashboard.git
cd cash-flow-dashboard
```

**2. Configure your API key**

Copy the example config file and add your own key from [exchangerate-api.com](https://www.exchangerate-api.com).
```
cp config.example.js config.js
```
Then open `config.js` and replace the placeholder with your actual API key.
```javascript
const API_KEY = "your_actual_key_here";
```

**3. Open in browser**

No build tools or local server are required. Simply open `index.html` directly in any modern browser.

---

## Usage

Set your monthly salary using the **Set Salary** form. Add individual expenses using the **Add Expense** form — each entry appears in the list below with a delete option. The three summary cards at the top update automatically to reflect your current salary, total expenses, and remaining balance. Use the currency dropdown to switch display currency in real time, and click **Download Report** to export a formatted PDF summary of your current session.

---

## Security Note

The `config.js` file containing your API key is listed in `.gitignore` and is never committed to version control. If you fork or clone this repository, you must create your own `config.js` from the provided `config.example.js` template before the currency converter will function.

---

## Assignment Context

This project was developed as the Week 2 assignment for a Full-Stack Developer Internship, with the theme of **JavaScript Logic, DOM Manipulation, and Data Persistence**. It serves as a practical foundation for the React concepts introduced in Week 5, demonstrating the same unidirectional data-flow pattern (`state → render → UI`) that underpins modern component-based frameworks.

---

## Author

**Yogesh Kashyap** — Full-Stack Developer Intern  
[github.com/yogesh2002kashyap](https://github.com/yogesh2002kashyap)