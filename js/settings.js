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

// Update profile in Supabase metadata + localStorage
async function updateProfile({ firstName, lastName, email }) {
  const cur = getCurrent();
  if (!cur) {
    throw new Error('No logged in user.');
  }

  // 1) Update Supabase user metadata (first_name, last_name)
  const { data, error } = await supabase.auth.updateUser({
    // We keep the email as-is for login; only update metadata here.
    data: {
      first_name: firstName,
      last_name: lastName,
    },
  });

  if (error) {
    console.error('Supabase profile update error:', error);
    throw new Error(error.message || 'Failed to update profile in Supabase.');
  }

  // 2) Update local copy used by the UI
  const safeEmail = cur.email || email;

  const updatedUser = {
    ...cur,
    firstName,
    lastName,
    email: safeEmail,
  };

  saveCurrentUser(updatedUser);
}

// Save preferences in localStorage
async function updatePreferences({ rate, defaultHours }) {
  const prefs = { rate, defaultHours };
  localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}

// Helpers used by the calculator for defaults
function getDefaultRate() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return 0;
    const prefs = JSON.parse(raw);
    return typeof prefs.rate === 'number' ? prefs.rate : 0;
  } catch (e) {
    console.error('Failed to read default rate', e);
    return 0;
  }
}

function getDefaultHours() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return 0;
    const prefs = JSON.parse(raw);
    return typeof prefs.defaultHours === 'number' ? prefs.defaultHours : 0;
  } catch (e) {
    console.error('Failed to read default hours', e);
    return 0;
  }
}

// Expose functions globally (optional, but explicit)
window.loadSettings = loadSettings;
window.updateProfile = updateProfile;
window.updatePreferences = updatePreferences;
window.getDefaultRate = getDefaultRate;
window.getDefaultHours = getDefaultHours;