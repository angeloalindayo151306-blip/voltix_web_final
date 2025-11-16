/* auth.js */
function registerUser(first,last,email,password){
  let users = getUsers();
  if(users.find(u=>u.email===email)) throw new Error('Email already used');
  const u = { id: Date.now(), firstName:first, lastName:last, email:email, password:password, phone:'' };
  users.push(u); setUsers(users); setCurrent(u); return u;
}
function loginUser(email,password){
  const users = getUsers();
  const found = users.find(u=>u.email===email && u.password===password);
  if(!found) throw new Error('Invalid credentials');
  setCurrent(found); return found;
}
function signOut(){ ssClear(); window.location.href='index.html'; }
