// settings.js – profile & preferences

const PREF_RATE_KEY = "voltix_default_rate";
const PREF_HOURS_KEY = "voltix_default_hours";

function loadSettings() {
  const user = getCurrent && getCurrent();
  if (user) {
    const firstNameEl = document.getElementById("set_firstName");
    const lastNameEl = document.getElementById("set_lastName");
    const emailEl = document.getElementById("set_email");

    if (firstNameEl) firstNameEl.value = user.firstName || "";
    if (lastNameEl) lastNameEl.value = user.lastName || "";
    if (emailEl) emailEl.value = user.email || "";
  }

  const rateEl = document.getElementById("set_rate");
  const hoursEl = document.getElementById("set_default_hours");

  const storedRate = parseFloat(localStorage.getItem(PREF_RATE_KEY) || "0");
  const storedHours = parseFloat(localStorage.getItem(PREF_HOURS_KEY) || "0");

  if (rateEl && !isNaN(storedRate) && storedRate > 0) {
    rateEl.value = storedRate;
  }
  if (hoursEl && !isNaN(storedHours) && storedHours > 0) {
    hoursEl.value = storedHours;
  }
}

async function updatePreferences({ rate, defaultHours }) {
  localStorage.setItem(PREF_RATE_KEY, String(rate || 0));
  localStorage.setItem(PREF_HOURS_KEY, String(defaultHours || 0));
  return true;
}

function getDefaultRate() {
  return parseFloat(localStorage.getItem(PREF_RATE_KEY) || "0") || 0;
}

function getDefaultHours() {
  return parseFloat(localStorage.getItem(PREF_HOURS_KEY) || "0") || 0;
}

window.loadSettings = loadSettings;
window.updatePreferences = updatePreferences;
window.getDefaultRate = getDefaultRate;
window.getDefaultHours = getDefaultHours;