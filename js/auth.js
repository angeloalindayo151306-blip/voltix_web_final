/* auth.js */

// --- Register User ---
function registerUser(first, last, email, password) {
  let users = getUsers();

  // check if email already exists
  if (users.find(u => u.email === email)) {
    throw new Error('Email already used');
  }

  // create new user
  const user = {
    id: Date.now(),
    firstName: first,
    lastName: last,
    email: email,
    password: password,
    phone: ''
  };

  users.push(user);
  setUsers(users);
  setCurrent(user);

  return user;
}

// --- Login User ---
function loginUser(email, password) {
  const users = getUsers();
  const found = users.find(
    u => u.email === email && u.password === password
  );

  if (!found) {
    throw new Error('Invalid credentials');
  }

  setCurrent(found);
  return found;
}

// --- Sign Out ---
function signOut() {
  ssClear();
  window.location.href = 'index.html';
}
