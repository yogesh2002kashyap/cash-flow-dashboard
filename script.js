
  /* ─────────────────────────────────────────
     STATE
     Keep all your data in one object.
     For Level 2: read this from localStorage on page load.
  ───────────────────────────────────────── */
  let state = {
    salary: 0,
    expenses: [],   // [ { id, name, amount } ]
    currency: 'USD',
    exchangeRate: 1  // Level 3: update via API
  };

  /* ─────────────────────────────────────────
     DOM REFERENCES — grab elements once
  ───────────────────────────────────────── */
  const inputSalary    = document.getElementById('input-salary');
  const inputExpName   = document.getElementById('input-exp-name');
  const inputExpAmount = document.getElementById('input-exp-amount');

  const displaySalary   = document.getElementById('display-salary');
  const displayExpenses = document.getElementById('display-expenses');
  const displayBalance  = document.getElementById('display-balance');

  const expenseList  = document.getElementById('expense-list');
  const expenseCount = document.getElementById('expense-count');
  const alertBanner  = document.getElementById('alert-banner');
  const pieChartCtx  = document.getElementById('pie-chart').getContext('2d');

  const btnSetSalary   = document.getElementById('btn-set-salary');
  const btnAddExpense  = document.getElementById('btn-add-expense');
  const btnReset       = document.getElementById('btn-reset');
  const btnPDF         = document.getElementById('btn-pdf');
  const currencySelect = document.getElementById('currency-select');

  /* ─────────────────────────────────────────
     CHART — initialise once, update in place
  ───────────────────────────────────────── */
  let chart = new Chart(pieChartCtx, {
    type: 'doughnut',
    data: {
      labels: ['Remaining', 'Expenses'],
      datasets: [{
        data: [1, 0],
        backgroundColor: ['#c8f135', '#ff4d6d'],
        borderColor: '#1e2230',
        borderWidth: 3,
        hoverOffset: 6
      }]
    },
    options: {
      cutout: '68%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#6b7094',
            font: { family: 'DM Mono', size: 11 },
            padding: 16
          }
        }
      }
    }
  });

  /* ─────────────────────────────────────────
     HELPERS
  ───────────────────────────────────────── */

  /** Format a number with the active currency symbol */
  function fmt(amount) {
    const symbols = { INR:'₹', USD:'$', EUR:'€', GBP:'£', JPY:'¥' };
    const sym = symbols[state.currency] || '';
    // Level 3: multiply by state.exchangeRate before formatting
    const converted = amount * state.exchangeRate;
    return `${sym} ${converted.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  /** Compute total expenses */
  function totalExpenses() {
    return state.expenses.reduce((sum, e) => sum + e.amount, 0);
  }

  /** Show/hide validation error */
  function setError(fieldId, msgId, show) {
    document.getElementById(fieldId).classList.toggle('error', show);
    document.getElementById(msgId).classList.toggle('visible', show);
  }

  /* ─────────────────────────────────────────
     RENDER — call after every state change
  ───────────────────────────────────────── */
  function render() {
    const total    = totalExpenses();
    const balance  = state.salary - total;
    const isAlert  = state.salary > 0 && balance < state.salary * 0.10;

    // ── Stat cards ──
    displaySalary.textContent   = fmt(state.salary);
    displayExpenses.textContent = fmt(total);
    displayBalance.textContent  = fmt(balance);
    displayBalance.classList.toggle('alert', isAlert);  // turns text red

    // ── Alert banner (Level 3) ──
    alertBanner.classList.toggle('visible', isAlert);

    // ── Expense count ──
    expenseCount.textContent = `${state.expenses.length} item${state.expenses.length !== 1 ? 's' : ''}`;

    // ── Expense list ──
    if (state.expenses.length === 0) {
      expenseList.innerHTML = `
        <li class="empty-state">
          <i class="fa-regular fa-folder-open" style="display:block;font-size:1.5rem;margin-bottom:0.5rem;"></i>
          No expenses added yet.
        </li>`;
    } else {
      expenseList.innerHTML = state.expenses.map(e => `
        <li class="expense-item" data-id="${e.id}">
          <span class="exp-name">${e.name}</span>
          <span class="exp-amount">- ${fmt(e.amount)}</span>
          <button class="btn btn-danger btn-delete" data-id="${e.id}" title="Delete">
            <i class="fa-solid fa-trash"></i>
          </button>
        </li>`
      ).join('');
    }

    // ── Chart ──
    const remaining = Math.max(balance, 0);
    chart.data.datasets[0].data = [remaining, total];
    chart.update();

    // ── Level 2: Persist ──
     localStorage.setItem('cashflow', JSON.stringify(state));
  }

  /* ─────────────────────────────────────────
     EVENT: Set Salary
  ───────────────────────────────────────── */
  btnSetSalary.addEventListener('click', () => {
    const val = parseFloat(inputSalary.value);
    if (isNaN(val) || val <= 0) {
    setError('input-salary', 'err-salary', true);
    return;
     }
    setError('input-salary', 'err-salary', false);
    state.salary = val;
    inputSalary.value = '';
    render();
  });

  /* ─────────────────────────────────────────
     EVENT: Add Expense
  ───────────────────────────────────────── */
  btnAddExpense.addEventListener('click', () => {
    const name   = inputExpName.value.trim();
    const amount = parseFloat(inputExpAmount.value);

    // ── Validation (Level 1) ──
    let valid = true;
    if (!name) { setError('input-exp-name', 'err-name', true); valid = false; }
    else        { setError('input-exp-name', 'err-name', false); }
    if (!amount || amount <= 0) { setError('input-exp-amount', 'err-amount', true); valid = false; }
    else                        { setError('input-exp-amount', 'err-amount', false); }
    if (!valid) return;

    state.expenses.push({ id: Date.now(), name, amount });
    inputExpName.value   = '';
    inputExpAmount.value = '';
    render();
  });

  /* ─────────────────────────────────────────
     EVENT: Delete Expense (Level 2)
     Using event delegation on the list
  ───────────────────────────────────────── */
  expenseList.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-delete');
    if (!btn) return;
    const id = parseInt(btn.dataset.id);
    state.expenses = state.expenses.filter(ex => ex.id !== id);
    render();
  });

  /* ─────────────────────────────────────────
     EVENT: Reset
  ───────────────────────────────────────── */
  btnReset.addEventListener('click', () => {
    if (!confirm('Reset everything?')) return;
    state.salary   = 0;
    state.expenses = [];
    localStorage.removeItem('cashflow');  // Level 2
    render();
  });

  /* ─────────────────────────────────────────
     EVENT: Currency change (Level 3)
     You'll call a fetch() here to get the exchange rate.
  ───────────────────────────────────────── */
  currencySelect.addEventListener('change', () => {
    state.currency = currencySelect.value;
    console.log(state.currency)
    // TODO Level 3:
     fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`)
       .then(r => r.json())
       .then(data => { state.exchangeRate = data.conversion_rates[state.currency]; render(); });
    render();
  });   

  /* ─────────────────────────────────────────
     EVENT: Download PDF (Level 3)
  ───────────────────────────────────────── */
  btnPDF.addEventListener('click', () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Title
    doc.setFontSize(18);
    doc.text("Cash-Flow Report", 10, 15);

    // Column headers
    doc.setFontSize(12);
    doc.text("Expense", 10, 30);
    doc.text("Amount", 150, 30);

    // Loop over expenses
    let y = 40; // starting Y position

    state.expenses.forEach(expense => {
    doc.text(expense.name, 10, y);
    doc.text(fmt(expense.amount), 150, y);
        y += 10; // move down 10 units for the next row
        });
 
    // Summary at the bottom
    doc.text(`Total Expenses: ${fmt(totalExpenses())}`, 10, y + 10);
    doc.text(`Remaining Balance: ${fmt(state.salary - totalExpenses())}`, 10, y + 20);

    doc.save("cashflow-report.pdf");
    Swal.fire({
    icon: "success",
    title: "Report Downloaded!",
    text: "Your Cash-Flow report has been saved successfully.",
    confirmButtonText: "Great!",
    confirmButtonColor: "#c8f135",
    background: "#161922",
    color: "#e8eaf2",
    });
    });

  /* ─────────────────────────────────────────
     INIT — Level 2: load from localStorage
  ───────────────────────────────────────── */
   const saved = localStorage.getItem('cashflow');
   if (saved) state = JSON.parse(saved);
  render();
