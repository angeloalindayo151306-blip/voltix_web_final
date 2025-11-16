/* settings.js */
function initSettings(){
  const cur = getCurrent();
  if(!cur) return;
  document.getElementById('profile_initial') && (document.getElementById('profile_initial').textContent = cur.firstName?cur.firstName.charAt(0):'V');
  document.getElementById('profile_name') && (document.getElementById('profile_name').textContent = (cur.firstName||'')+' '+(cur.lastName||''));
  document.getElementById('profile_email') && (document.getElementById('profile_email').textContent = cur.email||'');
  document.getElementById('s_first') && (document.getElementById('s_first').value = cur.firstName||'');
  document.getElementById('s_middle') && (document.getElementById('s_middle').value = cur.middleName||'');
  document.getElementById('s_last') && (document.getElementById('s_last').value = cur.lastName||'');
  document.getElementById('s_email') && (document.getElementById('s_email').value = cur.email||'');
  document.getElementById('s_phone') && (document.getElementById('s_phone').value = cur.phone||'');
  document.getElementById('saveProfile') && document.getElementById('saveProfile').addEventListener('click', ()=>{
    const curu = getCurrent() || {};
    curu.firstName = document.getElementById('s_first').value;
    curu.middleName = document.getElementById('s_middle').value;
    curu.lastName = document.getElementById('s_last').value;
    curu.email = document.getElementById('s_email').value;
    curu.phone = document.getElementById('s_phone').value;
    let users = getUsers(); users = users.map(u=> u.id===curu.id ? curu : u); setUsers(users); setCurrent(curu); alert('Profile saved'); // update header UI if present
    const initials = document.getElementById('sidebar_avatar'); const nameEl = document.getElementById('sidebar_name');
    if(initials) initials.textContent = curu.firstName?curu.firstName.charAt(0):'V'; if(nameEl) nameEl.textContent = (curu.firstName||'')+' '+(curu.lastName||'');
  });
  document.getElementById('chgPassBtn') && document.getElementById('chgPassBtn').addEventListener('click', ()=>{
    const curu = getCurrent()||{}; const curp = document.getElementById('cur_pass').value||''; const np = document.getElementById('new_pass').value||''; const conf = document.getElementById('confirm_pass').value||'';
    if(!curu.password){ alert('No password set'); return; } if(curp!==curu.password){ alert('Current password incorrect'); return; } if(np.length<4){ alert('Password too short'); return; } if(np!==conf){ alert('Passwords do not match'); return; }
    curu.password = np; let users = getUsers(); users = users.map(u=> u.id===curu.id ? curu : u); setUsers(users); setCurrent(curu); alert('Password changed');
  });
}
