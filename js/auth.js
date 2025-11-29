// auth.js – simple localStorage-based auth for Voltix

const USERS_KEY = "voltix_users";
const CURRENT_USER_KEY = "voltix_current_user";

/**
 * Load all users from storage.
 * Shape: [{ id, firstName, lastName, email, password }]
 */
function getUsers() {
  const raw = localStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/**
 * Returns the currently signed-in user object, or null.
 */
function getCurrent() {
  const raw = localStorage.getItem(CURRENT_USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

/**
 * Internal helper: set current user.
 */
function setCurrent(user) {
  if (!user) {
    localStorage.removeItem(CURRENT_USER_KEY);
    return;
  }
  const clean = {
    id: user.id,
    firstName: user.firstName || "",
    lastName: user.lastName || "",
    email: user.email || ""
  };
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(clean));
}

/**
 * Create a new user.
 * signUp({ firstName, lastName, email, password }) -> true / throws
 */
async function signUp({ firstName, lastName, email, password }) {
  email = (email || "").trim().toLowerCase();
  if (!email || !password) throw new Error("Missing email or password");

  const users = getUsers();
  if (users.find(u => u.email === email)) {
    throw new Error("Email already registered");
  }

  const user = {
    id: Date.now().toString(36),
    firstName: firstName || "",
    lastName: lastName || "",
    email,
    password   // NOTE: plain text – fine for a demo, not for production
  };

  users.push(user);
  saveUsers(users);
  setCurrent(user);
  return true;
}

/**
 * Sign in with email and password.
 * signIn(email, password) -> true / false
 */
async function signIn(email, password) {
  email = (email || "").trim().toLowerCase();
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return false;
  setCurrent(user);
  return true;
}

/**
 * Sign out current user.
 */
function signOut() {
  setCurrent(null);
  // You can redirect in HTML (onclick handler) if desired
}

/**
 * Update profile for current user.
 * updateProfile({ firstName, lastName, email })
 */
async function updateProfile({ firstName, lastName, email }) {
  const cur = getCurrent();
  if (!cur) throw new Error("Not logged in");

  const users = getUsers();
  const idx = users.findIndex(u => u.id === cur.id);
  if (idx === -1) throw new Error("User not found");

  const newEmail = (email || "").trim().toLowerCase();

  // Ensure email unique if changed
  if (
    newEmail &&
    newEmail !== users[idx].email &&
    users.some(u => u.email === newEmail)
  ) {
    throw new Error("Email already in use");
  }

  users[idx].firstName = firstName || "";
  users[idx].lastName = lastName || "";
  users[idx].email = newEmail || users[idx].email;

  saveUsers(users);

  // update current session object
  setCurrent(users[idx]);
  return true;
}

// For convenience in console
window.getCurrent = getCurrent;
window.signIn = signIn;
window.signUp = signUp;
window.signOut = signOut;
window.updateProfile = updateProfile;