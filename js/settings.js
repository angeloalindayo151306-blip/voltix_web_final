/* settings.js */

function initSettings() {
  const cur = getCurrent();
  if (!cur) return;

  /* -------------------- PROFILE DISPLAY -------------------- */
  const profInitial = document.getElementById('profile_initial');
  const profName = document.getElementById('profile_name');
  const profEmail = document.getElementById('profile_email');

  if (profInitial) profInitial.textContent = cur.firstName ? cur.firstName.charAt(0) : 'V';
  if (profName) profName.textContent = `${cur.firstName || ''} ${cur.lastName || ''}`;
  if (profEmail) profEmail.textContent = cur.email || '';

  /* -------------------- INPUT FIELDS -------------------- */
  const fFirst = document.getElementById('s_first');
  const fMiddle = document.getElementById('s_middle');
  const fLast = document.getElementById('s_last');
  const fEmail = document.getElementById('s_email');
  const fPhone = document.getElementById('s_phone');

  if (fFirst) fFirst.value = cur.firstName || '';
  if (fMiddle) fMiddle.value = cur.middleName || '';
  if (fLast) fLast.value = cur.lastName || '';
  if (fEmail) fEmail.value = cur.email || '';
  if (fPhone) fPhone.value = cur.phone || '';

  /* -------------------- SAVE PROFILE -------------------- */
  const saveBtn = document.getElementById('saveProfile');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const curu = getCurrent() || {};

      curu.firstName = fFirst.value;
      curu.middleName = fMiddle.value;
      curu.lastName = fLast.value;
      curu.email = fEmail.value;
      curu.phone = fPhone.value;

      let users = getUsers();
      users = users.map(u => (u.id === curu.id ? curu : u));

      setUsers(users);
      setCurrent(curu);

      alert('Profile saved');

      // Update sidebar
      const sideAvatar = document.getElementById('sidebar_avatar');
      const sideName = document.getElementById('sidebar_name');

      if (sideAvatar) sideAvatar.textContent = curu.firstName ? curu.firstName.charAt(0) : 'V';
      if (sideName) sideName.textContent = `${curu.firstName || ''} ${curu.lastName || ''}`;
    });
  }

  /* -------------------- CHANGE PASSWORD -------------------- */
  const chgBtn = document.getElementById('chgPassBtn');
  if (chgBtn) {
    chgBtn.addEventListener('click', () => {
      const curu = getCurrent() || {};

      const curPass = document.getElementById('cur_pass').value || '';
      const newPass = document.getElementById('new_pass').value || '';
      const confPass = document.getElementById('confirm_pass').value || '';

      if (!curu.password) {
        alert('No password set');
        return;
      }

      if (curPass !== curu.password) {
        alert('Current password incorrect');
        return;
      }

      if (newPass.length < 4) {
        alert('Password too short');
        return;
      }

      if (newPass !== confPass) {
        alert('Passwords do not match');
        return;
      }

      curu.password = newPass;

      let users = getUsers();
      users = users.map(u => (u.id === curu.id ? curu : u));

      setUsers(users);
      setCurrent(curu);

      alert('Password changed');
    });
  }
}
