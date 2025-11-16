/* calculator.js */
function initCalculator(){
  ensureSetup();
  const months = Object.keys(getMonths());
  const sel = document.getElementById('month_select');
  if(sel) sel.innerHTML = months.map(m=>`<option>${m}</option>`).join('');
  document.getElementById('btn_preview') && document.getElementById('btn_preview').addEventListener('click', ()=>{
    const w=Number(document.getElementById('inp_w').value)||0;
    const h=Number(document.getElementById('inp_h').value)||0;
    const rate=Number(document.getElementById('inp_price').value)||1;
    const kwh=(w/1000)*h;
    const cost=kwh*rate;
    document.getElementById('preview').textContent = kwh.toFixed(3) + ' kWh • ₱' + cost.toFixed(2);
  });
  document.getElementById('btn_calc') && document.getElementById('btn_calc').addEventListener('click', ()=>{
    const month=document.getElementById('month_select').value;
    const w=Number(document.getElementById('inp_w').value)||0;
    const h=Number(document.getElementById('inp_h').value)||0;
    const rate=Number(document.getElementById('inp_price').value)||1;
    if(!month){ alert('Choose month'); return; }
    const kwh=(w/1000)*h;
    const cost=kwh*rate;
    const entry = { id:Date.now(), date:new Date().toISOString(), kwh, cost, rate, watts:w, hours:h };
    const monthsData = getMonths(); monthsData[month].push(entry); saveMonths(monthsData);
    alert('Saved to '+month);
    // update UI if present
    if(typeof renderResults==='function') renderResults();
    if(typeof updateDashboard==='function') updateDashboard();
  });
  if(typeof renderResults==='function') renderResults();
}
function renderResults(){
  const tbody=document.getElementById('resultsBody');
  if(!tbody) return;
  const monthsData=getMonths(); const all=[];
  Object.keys(monthsData).forEach(m=> monthsData[m].forEach(e=> all.push(Object.assign({},e,{month:m}))));
  all.sort((a,b)=> new Date(b.date)-new Date(a.date));
  tbody.innerHTML = all.map(e=>`<tr><td>${e.month}</td><td>${e.kwh.toFixed(2)}</td><td>₱${e.rate.toFixed(2)}</td><td>₱${e.cost.toFixed(2)}</td><td>${new Date(e.date).toLocaleDateString()}</td><td><button class="del" data-id="${e.id}" data-month="${e.month}">Delete</button></td></tr>`).join('');
  tbody.querySelectorAll('.del').forEach(btn=> btn.addEventListener('click', ()=>{
    if(!confirm('Delete?')) return;
    const id = Number(btn.getAttribute('data-id')); const month = btn.getAttribute('data-month');
    const monthsData = getMonths(); const arr = monthsData[month]||[]; const ix = arr.findIndex(x=>x.id===id);
    if(ix>-1){ arr.splice(ix,1); saveMonths(monthsData); renderResults(); updateDashboard(); alert('Deleted'); }
  }));
}
