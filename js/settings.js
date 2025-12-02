// js/settings.js
// Profile + preferences helpers for the Settings page

// Uses helpers from auth.js:
// - getCurrent()
// - saveCurrentUser(user)

const PREFS_KEY = 'voltix_prefs';

// Load profile + preferences into the form
function loadSettings() {
  const cur = getCurrent();
  if (cur) {
    const fn = document.getElementById('set_firstName');
    const ln = document.getElementById('set_lastName');
    const em = document.getElementById('set_email');

    if (fn) fn.value = cur.firstName || '';
    if (ln) ln.value = cur.lastName || '';
    if (em) em.value = cur.email || '';
  }

  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return;

    const prefs = JSON.parse(raw);
    const rateInput = document.getElementById('set_rate');
    const hoursInput = document.getElementById('set_default_hours');

    if (rateInput && typeof prefs.rate === 'number') {
      rateInput.value = prefs.rate;
    }
    if (hoursInput && typeof prefs.defaultHours === 'number') {
      hoursInput.value = prefs.defaultHours;
    }
  } catch (e) {
    console.error('Failed to load preferences', e);
  }
}

// Update profile ONLY in localStorage (not in Supabase)
async function updateProfile({ firstName, lastName, email }) {
  const cur = getCurrent() || {};

  // Keep the login email as-is so authentication keeps working
  const safeEmail = cur.email || email;

  saveCurrentUser({
    ...cur,
    firstName,
    lastName,
    email: safeEmail,
  });

  // Nothing more to do; settings.html just awaits this
}

// Save preferences in localStorage
async function updatePreferences({ rate, defaultHours }) {
  const prefs = { rate, defaultHours };
  localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}