/* dashboard.js */
function computeSummary(){
  ensureSetup();
  const monthsData = getMonths();
  const months = Object.keys(monthsData);
  const totals = months.map(m=>{ const sum = monthsData[m].reduce((s,e)=>s+(e.cost||0),0); const count = monthsData[m].length; return {month:m,cost:sum,count}; });
  const filled = totals.filter(t=>t.count>0);
  // compute previous and current (latest filled entries by month order)
  const curr = filled.length? filled[filled.length-1] : {cost:0};
  const prev = filled.length>1? filled[filled.length-2] : {cost:0};
  const diff = curr.cost - prev.cost;
  const lastFive = filled.slice(Math.max(0, filled.length-5));
  const avg5 = lastFive.length? (lastFive.reduce((s,x)=>s+x.cost,0)/lastFive.length) : 0;
  return {curr:curr.cost, prev:prev.cost, diff, avg5, totals};
}
function updateDashboard(){
  const s = computeSummary();
  const curEl = document.getElementById('curr_month_cost');
  const prevEl = document.getElementById('prev_month_cost');
  const diffEl = document.getElementById('diff_cost');
  const avgEl = document.getElementById('avg_5_cost');
  if(curEl) curEl.textContent = '₱'+s.curr.toFixed(2);
  if(prevEl) prevEl.textContent = '₱'+s.prev.toFixed(2);
  if(diffEl){ diffEl.textContent = (s.diff>=0?'+':'-') + '₱'+Math.abs(s.diff).toFixed(2); diffEl.style.color = s.diff>=0? 'var(--success)': 'var(--danger)'; }
  if(avgEl) avgEl.textContent = '₱'+s.avg5.toFixed(2);
  // metrics
  const curBill = document.getElementById('cur_bill');
  const totalKwh = document.getElementById('total_kwh');
  const avgCost = document.getElementById('avg_cost');
  const rateKwh = document.getElementById('rate_kwh');
  const monthsData = getMonths();
  const all = []; Object.keys(monthsData).forEach(m=> monthsData[m].forEach(e=> all.push(e)));
  const totalCost = all.reduce((s,e)=>s+(e.cost||0),0);
  const totalK = all.reduce((s,e)=>s+(e.kwh||0),0);
  if(curBill) curBill.textContent = '₱'+s.curr.toFixed(2);
  if(totalKwh) totalKwh.textContent = totalK.toFixed(2)+' kWh';
  if(avgCost) avgCost.textContent = '₱'+(all.length? (totalCost/all.length).toFixed(2) : '0.00');
  if(rateKwh) rateKwh.textContent = '₱'+(all.length? (all.reduce((s,e)=>s+e.rate,0)/all.length).toFixed(3) : '0.000');
}
