// dashboard.js – metrics & summaries based on voltix_months

const MONTHS_KEY = "voltix_months";

function getMonths() {
  const raw = localStorage.getItem(MONTHS_KEY);
  return raw ? JSON.parse(raw) : {};
}

function updateDashboard() {
  const monthsMap = getMonths();
  const all = [];
  Object.keys(monthsMap).forEach(key => {
    monthsMap[key].forEach(e => all.push(e));
  });

  if (!all.length) {
    document.getElementById("cur_bill").textContent = "₱0.00";
    document.getElementById("total_kwh").textContent = "0.00 kWh";
    document.getElementById("avg_cost").textContent = "₱0.00";
    document.getElementById("rate_kwh").textContent = "₱0.000";
    document.getElementById("prev_month_cost").textContent = "₱0.00";
    document.getElementById("curr_month_cost").textContent = "₱0.00";
    document.getElementById("diff_cost").textContent = "₱0.00";
    document.getElementById("avg_5_cost").textContent = "₱0.00";
    return;
  }

  all.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  const latest = all[all.length - 1];

  const totalKwh = all.reduce((s, e) => s + (e.kwh || 0), 0);
  const totalCost = all.reduce((s, e) => s + (e.cost || 0), 0);
  const days = 30;
  const avgDaily = totalCost / days;
  const lastRate = latest.rate || 0;

  document.getElementById("cur_bill").textContent =
    "₱" + (latest.cost || 0).toFixed(2);
  document.getElementById("total_kwh").textContent =
    totalKwh.toFixed(2) + " kWh";
  document.getElementById("avg_cost").textContent =
    "₱" + avgDaily.toFixed(2);
  document.getElementById("rate_kwh").textContent =
    "₱" + lastRate.toFixed(3);

  const byMonthName = {};
  all.forEach(e => {
    if (!byMonthName[e.month]) byMonthName[e.month] = 0;
    byMonthName[e.month] += e.cost || 0;
  });

  const monthsOrdered = Object.entries(byMonthName).sort(
    (a, b) => (a[0] > b[0] ? 1 : -1)
  );
  const currentMonthName = latest.month;
  const currentCost = byMonthName[currentMonthName] || 0;

  let prevCost = 0;
  for (let i = 0; i < monthsOrdered.length; i++) {
    if (monthsOrdered[i][0] === currentMonthName && i > 0) {
      prevCost = monthsOrdered[i - 1][1];
      break;
    }
  }

  const diff = currentCost - prevCost;

  document.getElementById("prev_month_cost").textContent =
    "₱" + prevCost.toFixed(2);
  document.getElementById("curr_month_cost").textContent =
    "₱" + currentCost.toFixed(2);
  document.getElementById("diff_cost").textContent =
    (diff >= 0 ? "₱" : "-₱") + Math.abs(diff).toFixed(2);

  const lastFive = monthsOrdered.slice(-5).map(x => x[1]);
  const avg5 =
    lastFive.length
      ? lastFive.reduce((s, v) => s + v, 0) / lastFive.length
      : 0;
  document.getElementById("avg_5_cost").textContent =
    "₱" + avg5.toFixed(2);
}

function renderRecentMonths(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;

  const monthsMap = getMonths();
  const flat = [];

  Object.keys(monthsMap).forEach(key => {
    monthsMap[key].forEach(e => flat.push(e));
  });

  if (!flat.length) {
    el.innerHTML =
      '<div class="small" style="color:#9ca3af;">No records yet. Add some in the calculator.</div>';
    return;
  }

  flat.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const last6 = flat.slice(0, 6);

  el.innerHTML = last6
    .map(
      e => `
      <div style="display:flex;justify-content:space-between;
                  padding:6px 8px;border-radius:8px;
                  border:1px solid rgba(75,85,99,0.7);
                  background:rgba(15,23,42,0.96);font-size:0.84rem;
                  margin-bottom:4px;">
        <div>
          <div>${e.month}</div>
          <div class="small" style="color:#9ca3af;">
            ${new Date(e.createdAt).toLocaleDateString()}
          </div>
        </div>
        <div style="text-align:right">
          <div>₱${(e.cost || 0).toFixed(2)}</div>
          <div class="small" style="color:#9ca3af;">
            ${e.kwh.toFixed(2)} kWh
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function renderMonthsCalendar() {
  const monthsMap = getMonths();
  const el = document.getElementById("month_list");
  if (!el) return;

  const keys = Object.keys(monthsMap);
  if (!keys.length) {
    el.innerHTML =
      '<div class="small" style="color:#9ca3af;">No entries yet.</div>';
    return;
  }

  el.innerHTML = keys
    .map(m => {
      const count = monthsMap[m].length;
      return `
        <div>
          <div>${m}</div>
          <div>${count} entries</div>
        </div>
      `;
    })
    .join("");
}

window.updateDashboard = updateDashboard;
window.renderRecentMonths = renderRecentMonths;
window.renderMonthsCalendar = renderMonthsCalendar;
window.getMonths = getMonths;