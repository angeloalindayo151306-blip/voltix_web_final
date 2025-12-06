// js/auth.js
// Simple auth helpers using Supabase v2 + localStorage

const USERS_KEY = 'voltix_current_user';

// Save / load current user in localStorage
function saveCurrentUser(user) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(user));
  } catch (e) {
    console.error('Failed to save current user', e);
  }
}

function getCurrent() {
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse current user from localStorage', e);
    return null;
  }
}

function clearCurrent() {
  try {
    localStorage.removeItem(USERS_KEY);
  } catch (e) {
    console.error('Failed to clear current user', e);
  }
}

// Sign up a new user with Supabase
async function signUp({ firstName, lastName, email, password }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        first_name: firstName,
        last_name: lastName,
      },
    },
  });

  if (error) {
    console.error('Sign up error:', error);
    return false;
  }

  // Do NOT store the user or treat them as logged in here.
  // User will confirm email (if enabled) and then log in on the login page.
  return true;
}

// Sign in existing user with Supabase
async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error('Sign in error:', error);
    return false; // login.html will show "Invalid email or password."
  }

  const user = data.user;
  if (user) {
    const md = user.user_metadata || {};
    saveCurrentUser({
      id: user.id,
      email: user.email,
      firstName: md.first_name || '',
      lastName: md.last_name || '',
    });
  }

  return true;
}

// Log out the user
async function signOut() {
  try {
    await supabase.auth.signOut();
  } catch (e) {
    console.error('Error signing out from Supabase', e);
  }
  clearCurrent();
}

// For protected pages (dashboard, calculator, etc.)
function requireAuth() {
  const user = getCurrent();
  if (!user) {
    window.location.href = 'login.html';
    return null;
  }
  return user;
}