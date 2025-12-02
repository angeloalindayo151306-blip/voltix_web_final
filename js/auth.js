// js/auth.js
// Simple auth helpers using Supabase v2 + localStorage

const USERS_KEY = 'voltix_current_user';

// Save / load current user in localStorage
function saveCurrentUser(user) {
  localStorage.setItem(USERS_KEY, JSON.stringify(user));
}

function getCurrent() {
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.error("Failed to parse current user from localStorage", e);
    return null;
  }
}

function clearCurrent() {
  localStorage.removeItem(USERS_KEY);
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
    console.error("Sign up error:", error);
    return false; // register.html will show a generic error message
  }

  const user = data.user;
  if (user) {
    saveCurrentUser({
      id: user.id,
      email: user.email,
      firstName,
      lastName,
    });
  }

  return true;
}

// Sign in existing user with Supabase
async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error("Sign in error:", error);
    return false; // login.html will show "Invalid email or password."
  }

  const user = data.user;
  if (user) {
    const md = user.user_metadata || {};
    saveCurrentUser({
      id: user.id,
      email: user.email,
      firstName: md.first_name || "",
      lastName: md.last_name || "",
    });
  }

  return true;
}

// Log out the user
async function signOut() {
  await supabase.auth.signOut();
  clearCurrent();
}

// For protected pages (dashboard, etc.)
function requireAuth() {
  const user = getCurrent();
  if (!user) {
    window.location.href = 'login.html';
    return null;
  }
  return user;
}