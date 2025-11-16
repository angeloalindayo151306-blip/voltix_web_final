/* app.js utilities - serverless */
function ssRead(k){ try{return JSON.parse(sessionStorage.getItem(k)||'null')}catch(e){return null} }
function ssWrite(k,v){ sessionStorage.setItem(k, JSON.stringify(v)) }
function ssClear(){ sessionStorage.clear(); }
function getUsers(){ return ssRead('voltix_users') || [] }
function setUsers(u){ ssWrite('voltix_users', u) }
function getCurrent(){ return ssRead('voltix_current') }
function setCurrent(u){ ssWrite('voltix_current', u) }
function getMonths(){ return ssRead('voltix_months') || createEmptyMonths() }
function saveMonths(m){ ssWrite('voltix_months', m) }
function createEmptyMonths(){ const names=['January','February','March','April','May','June','July','August','September','October','November','December']; const o={}; names.forEach(n=>o[n]=[]); ssWrite('voltix_months', o); return o; }
/* navigation helpers */
function ensureSetup(){ if(!ssRead('voltix_months')) createEmptyMonths(); }
function requireAuth(){ if(!getCurrent()){ alert('Please login'); window.location.href='login.html'; throw 'noauth'; } }
