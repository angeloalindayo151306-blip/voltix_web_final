/* dashboard.js */

/* -----------------------------------
   Compute Summary Stats
------------------------------------ */
function computeSummary() {
  ensureSetup();

  const monthsData = getMonths();
  const months = Object.keys(monthsData);

  // Compute totals per month
  const totals = months.map(month => {
    const sum = monthsData[month].reduce((s, e) => s + (e.cost || 0), 0);
    const count = monthsData[month].length;
    return { month, cost: sum, count };
  });

  // Months that have entries
  const filled = totals.filter(t => t.count > 0);

  // Current and previous month summary
  const curr = filled.length ? filled[filled.length - 1] : { cost: 0 };
  const prev = filled.length > 1 ? filled[filled.length - 2] : { cost: 0 };
  const diff = curr.cost - prev.cost;

  // Last 5 months average
  const lastFive = filled.slice(Math.max(0, filled.length - 5));
  const avg5 = lastFive.length
    ? lastFive.reduce((s, x) => s + x.cost, 0) / lastFive.length
    : 0;

  return {
    curr: curr.cost,
    prev: prev.cost,
    diff,
    avg5,
    totals
  };
}

/* -----------------------------------
   Update Dashboard UI
------------------------------------ */
function updateDashboard() {
  const s = computeSummary();

  // Main metric elements
  const curEl = document.getElementById('curr_month_cost');
  const prevEl = document.getElementById('prev_month_cost');
  const diffEl = document.getElementById('diff_cost');
  const avgEl = document.getElementById('avg_5_cost');

  if (curEl) curEl.textContent = '₱' + s.curr.toFixed(2);
  if (prevEl) prevEl.textContent = '₱' + s.prev.toFixed(2);

  if (diffEl) {
    diffEl.textContent =
      (s.diff >= 0 ? '+' : '-') + '₱' + Math.abs(s.diff).toFixed(2);

    diffEl.style.color =
      s.diff >= 0 ? 'var(--success)' : 'var(--danger)';
  }

  if (avgEl) avgEl.textContent = '₱' + s.avg5.toFixed(2);

  /* -----------------------------
     Additional Metrics
  ------------------------------ */

  const monthsData = getMonths();
  const all = [];

  Object.keys(monthsData).forEach(month => {
    monthsData[month].forEach(e => all.push(e));
  });

  const totalCost = all.reduce((s, e) => s + (e.cost || 0), 0);
  const totalKwhNum = all.reduce((s, e) => s + (e.kwh || 0), 0);

  // UI elements
  const curBill = document.getElementById('cur_bill');
  const totalKwh = document.getElementById('total_kwh');
  const avgCost = document.getElementById('avg_cost');
  const rateKwh = document.getElementById('rate_kwh');

  if (curBill) curBill.textContent = '₱' + s.curr.toFixed(2);
  if (totalKwh) totalKwh.textContent = totalKwhNum.toFixed(2) + ' kWh';

  if (avgCost) {
    avgCost.textContent = '₱' + (
      all.length ? (totalCost / all.length).toFixed(2) : '0.00'
    );
  }

  if (rateKwh) {
    rateKwh.textContent = '₱' + (
      all.length
        ? (all.reduce((s, e) => s + e.rate, 0) / all.length).toFixed(3)
        : '0.000'
    );
  }
}
