/* app.js utilities - serverless */

// --- Session Storage Helpers ---
function ssRead(key) {
  try {
    return JSON.parse(sessionStorage.getItem(key) || 'null');
  } catch (e) {
    return null;
  }
}

function ssWrite(key, value) {
  sessionStorage.setItem(key, JSON.stringify(value));
}

function ssClear() {
  sessionStorage.clear();
}

// --- User Data Helpers ---
function getUsers() {
  return ssRead('voltix_users') || [];
}

function setUsers(users) {
  ssWrite('voltix_users', users);
}

function getCurrent() {
  return ssRead('voltix_current');
}

function setCurrent(user) {
  ssWrite('voltix_current', user);
}

// --- Months Helpers ---
function getMonths() {
  return ssRead('voltix_months') || createEmptyMonths();
}

function saveMonths(months) {
  ssWrite('voltix_months', months);
}

function createEmptyMonths() {
  const names = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const output = {};
  names.forEach(name => output[name] = []);

  ssWrite('voltix_months', output);
  return output;
}

// --- Navigation / Auth ---
function ensureSetup() {
  if (!ssRead('voltix_months')) createEmptyMonths();
}

function requireAuth() {
  if (!getCurrent()) {
    alert('Please login');
    window.location.href = 'login.html';
    throw 'noauth';
  }
}
function signOut() {
    try {
        localStorage.removeItem('current');   // remove logged-in user
        window.location.href = "login.html";  // redirect to login
    } catch (e) {
        console.error("Sign out failed:", e);
        alert("Could not sign out.");
    }
}
function signOut() {
    try {
        localStorage.removeItem('current');   // remove the logged-in user
        window.location.href = "index.html";  // send user to landing page
    } catch (e) {
        console.error("Sign out failed:", e);
        alert("Could not sign out.");
    }
}