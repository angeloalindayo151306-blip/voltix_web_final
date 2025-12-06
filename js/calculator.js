// calculator.js – month-based electricity calculator

const MONTHS_KEY = "voltix_months";

function getMonths() {
  const raw = localStorage.getItem(MONTHS_KEY);
  return raw ? JSON.parse(raw) : {};
}

function setMonths(months) {
  localStorage.setItem(MONTHS_KEY, JSON.stringify(months));
}

// Save a calculation row into Supabase
async function saveCalculationToSupabase({ monthIndex, monthName, kwh, rate, cost, createdAt }) {
  try {
    console.log("saveCalculationToSupabase called with:", {
      monthIndex,
      monthName,
      kwh,
      rate,
      cost,
      createdAt,
    });

    if (typeof getCurrent !== "function") {
      console.warn("getCurrent is not a function");
      return;
    }
    if (typeof supabase === "undefined") {
      console.warn("supabase is undefined");
      return;
    }

    const user = getCurrent();
    console.log("Current user from getCurrent():", user);

    if (!user || !user.id) {
      console.warn("No user or user.id missing; skipping Supabase insert");
      return;
    }

    const { data, error } = await supabase
      .from("calculations")
      .insert([
        {
          user_id: user.id,
          month_index: monthIndex,
          month_name: monthName,
          kwh,
          rate,
          cost,
          created_at: createdAt,
        },
      ])
      .select();

    console.log("Supabase insert result:", { data, error });

    if (error) {
      console.error("Supabase insert error:", error);
    }
  } catch (err) {
    console.error("Unexpected error saving to Supabase:", err);
  }
}

function initCalculator() {
  const monthSelect = document.getElementById("month_select");
  const inpW = document.getElementById("inp_w");
  const inpH = document.getElementById("inp_h");
  const inpPrice = document.getElementById("inp_price");
  const btnCalc = document.getElementById("btn_calc");
  const btnPreview = document.getElementById("btn_preview");

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  monthSelect.innerHTML = "";
  months.forEach((m, i) => {
    const opt = document.createElement("option");
    opt.value = i + 1;
    opt.textContent = m;
    monthSelect.appendChild(opt);
  });
  const now = new Date();
  monthSelect.value = String(now.getMonth() + 1);

  // defaults from settings (if you have them)
  const defaultRate = typeof getDefaultRate === "function" ? getDefaultRate() : 0;
  const defaultHours = typeof getDefaultHours === "function" ? getDefaultHours() : 0;
  if (defaultRate > 0 && !inpPrice.value) inpPrice.value = defaultRate;
  if (defaultHours > 0 && !inpH.value) inpH.value = defaultHours;

  btnPreview.addEventListener("click", () => {
    const res = computeCurrent();
    if (!res) return;
    const { kwh, cost, rate, monthName } = res;
    showPreview({ kwh, cost, rate, monthName, saved: false });
  });

  // Make this async so we can await Supabase insert
  btnCalc.addEventListener("click", async () => {
    const res = computeCurrent();
    if (!res) return;
    const { kwh, cost, rate, monthName, monthIndex } = res;

    const monthsMap = getMonths();
    const key = String(monthIndex);
    if (!monthsMap[key]) monthsMap[key] = [];

    const createdAt = new Date().toISOString();

    // Save locally
    monthsMap[key].push({
      kwh,
      rate,
      cost,
      month: monthName,
      createdAt
    });

    setMonths(monthsMap);
    renderResults();

    if (typeof window.refreshCalculatorTotals === "function") {
      window.refreshCalculatorTotals();
    }

    // Save to Supabase
    await saveCalculationToSupabase({
      monthIndex,
      monthName,
      kwh,
      rate,
      cost,
      createdAt,
    });

    // Show result text
    showPreview({ kwh, cost, rate, monthName, saved: true });

    // Clear form after calculation (per checklist)
    inpW.value = "";
    inpH.value = "";
    // Keep the rate & month if you want; or clear price too:
    // inpPrice.value = "";
  });

  function computeCurrent() {
    const monthIndex = parseInt(monthSelect.value, 10);
    const monthName = months[monthIndex - 1];

    const w = parseFloat(inpW.value);
    const h = parseFloat(inpH.value);
    const rate = parseFloat(inpPrice.value);

    if (!w || !h || !rate) {
      alert("Please enter power (W), daily hours, and price per kWh.");
      return null;
    }

    const days = 30;
    const kwh = (w * h * days) / 1000;
    const cost = kwh * rate;

    return { kwh, cost, rate, monthName, monthIndex };
  }
}

function renderResults() {
  const body = document.getElementById("resultsBody");
  if (!body) return;

  const months = getMonths();
  const entries = [];
  Object.keys(months).forEach(key => {
    months[key].forEach(e => entries.push(e));
  });

  // Most recent first
  entries.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  body.innerHTML = "";
  entries.forEach((e, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${e.month}</td>
      <td>${e.kwh.toFixed(2)}</td>
      <td>₱${e.rate.toFixed(2)}</td>
      <td>₱${e.cost.toFixed(2)}</td>
      <td>${new Date(e.createdAt).toLocaleString()}</td>
      <td><button class="btn-primary btn-secondary" data-idx="${idx}">Delete</button></td>
    `;
    body.appendChild(tr);
  });

  body.onclick = function (ev) {
    const btn = ev.target.closest("button[data-idx]");
    if (!btn) return;

    const index = parseInt(btn.dataset.idx, 10);
    const flat = [];
    Object.keys(months).forEach(mKey => {
      months[mKey].forEach((e, i) => {
        flat.push({ mKey, i, e });
      });
    });

    const target = flat[index];
    if (!target) return;

    months[target.mKey].splice(target.i, 1);
    if (!months[target.mKey].length) delete months[target.mKey];

    setMonths(months);
    renderResults();

    if (typeof window.refreshCalculatorTotals === "function") {
      window.refreshCalculatorTotals();
    }
  };
}

function showPreview({ kwh, cost, rate, monthName, saved }) {
  const box = document.getElementById("preview");
  if (!box) return;

  box.innerHTML = `
    <div><strong>${monthName}</strong></div>
    <div style="margin-top:4px">
      <!-- Checklist text -->
      Your electric bill is: <strong>₱ ${cost.toFixed(2)}</strong><br>
      Estimated usage: <strong>${kwh.toFixed(2)} kWh</strong><br>
      Rate: <strong>₱${rate.toFixed(2)} / kWh</strong>
    </div>
    ${saved
      ? '<div style="margin-top:4px;color:#4ade80;font-size:0.8rem;">Saved to your records.</div>'
      : ''}
  `;
}

window.getMonths = getMonths;
window.initCalculator = initCalculator;
window.renderResults = renderResults;