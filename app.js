/* ===== UNIQUE PROPERTIES — ADMIN PANEL LOGIC ===== */

/* ------- LOGIN ------- */
const loginScreen = document.getElementById('loginScreen');
const appShell = document.getElementById('app');

document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  if (!email) return;
  loginScreen.style.opacity = 0;
  loginScreen.style.transition = 'opacity .4s';
  setTimeout(() => {
    loginScreen.classList.add('hidden');
    appShell.classList.remove('hidden');
    toast(`Welcome back, Ahmad!`);
    initCharts();
    animateCounters();
  }, 400);
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  confirmAction('Log out?', 'You will be returned to the login screen.', () => {
    appShell.classList.add('hidden');
    loginScreen.classList.remove('hidden');
    loginScreen.style.opacity = 1;
  });
});

/* ------- NAVIGATION ------- */
const navItems = document.querySelectorAll('.nav-item[data-page]');
const pages = document.querySelectorAll('.page');

function goTo(pageId){
  navItems.forEach(n => n.classList.toggle('active', n.dataset.page === pageId));
  pages.forEach(p => p.classList.toggle('active', p.dataset.page === pageId));
  document.getElementById('sidebar').classList.remove('open');
  window.scrollTo({top:0, behavior:'smooth'});
}
navItems.forEach(n => n.addEventListener('click', () => n.dataset.page && goTo(n.dataset.page)));

/* ------- SIDEBAR (mobile) ------- */
document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});
document.getElementById('sidebarClose').addEventListener('click', () => {
  document.getElementById('sidebar').classList.remove('open');
});

/* ------- THEME ------- */
document.getElementById('themeBtn').addEventListener('click', () => {
  document.body.classList.toggle('light');
  document.body.classList.toggle('dark');
  const icon = document.querySelector('#themeBtn i');
  icon.className = document.body.classList.contains('light')
    ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
});

/* ------- COUNTERS ------- */
function animateCounters(){
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = +el.dataset.count;
    let cur = 0;
    const step = Math.max(1, Math.floor(target / 50));
    const tick = () => {
      cur += step;
      if (cur >= target){ el.textContent = target.toLocaleString(); return; }
      el.textContent = cur.toLocaleString();
      requestAnimationFrame(tick);
    };
    tick();
  });
}

/* ------- TOAST ------- */
function toast(msg, icon='fa-circle-check'){
  const t = document.getElementById('toast');
  t.innerHTML = `<i class="fa-solid ${icon}"></i> ${msg}`;
  t.classList.add('show');
  clearTimeout(window._tt);
  window._tt = setTimeout(() => t.classList.remove('show'), 3000);
}

/* ------- MODAL ------- */
function confirmAction(title, text, onYes){
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalText').textContent = text;
  document.getElementById('modal').classList.remove('hidden');
  const btn = document.getElementById('modalConfirm');
  const newBtn = btn.cloneNode(true);
  btn.replaceWith(newBtn);
  newBtn.addEventListener('click', () => { onYes(); closeModal(); });
}
function closeModal(){ document.getElementById('modal').classList.add('hidden'); }
document.getElementById('modal').addEventListener('click', e => {
  if (e.target.id === 'modal') closeModal();
});

/* ------- DATA: PROPERTIES ------- */
const properties = [
  {title:'Luxury Villa DHA Phase 6', city:'Lahore', area:'DHA Phase 6', price:'Rs 4.5 Cr', beds:5, baths:4, size:'10 Marla', type:'House', tag:'Featured', tagClass:'gold',
   img:'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80'},
  {title:'Modern Apartment Bahria', city:'Lahore', area:'Bahria Town', price:'Rs 1.8 Cr', beds:2, baths:2, size:'1200 sqft', type:'Apartment', tag:'Active', tagClass:'green',
   img:'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80'},
  {title:'Commercial Plaza Gulberg', city:'Lahore', area:'Gulberg III', price:'Rs 12 Cr', beds:0, baths:4, size:'20 Marla', type:'Commercial', tag:'Pending', tagClass:'yellow',
   img:'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80'},
  {title:'Garden House Model Town', city:'Lahore', area:'Model Town', price:'Rs 8.5 Cr', beds:6, baths:5, size:'1 Kanal', type:'House', tag:'Active', tagClass:'green',
   img:'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=600&q=80'},
  {title:'Penthouse Emaar Karachi', city:'Karachi', area:'Emaar', price:'Rs 15 Cr', beds:4, baths:4, size:'3500 sqft', type:'Apartment', tag:'Featured', tagClass:'gold',
   img:'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80'},
  {title:'F-7 Islamabad Residence', city:'Islamabad', area:'F-7', price:'Rs 22 Cr', beds:7, baths:6, size:'1 Kanal', type:'House', tag:'Featured', tagClass:'gold',
   img:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80'},
  {title:'Beachfront Villa', city:'Karachi', area:'DHA Phase 8', price:'Rs 35 Cr', beds:6, baths:7, size:'2 Kanal', type:'House', tag:'Active', tagClass:'green',
   img:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80'},
  {title:'Studio Loft Lahore', city:'Lahore', area:'Cantt', price:'Rs 90 Lac', beds:1, baths:1, size:'650 sqft', type:'Apartment', tag:'Active', tagClass:'green',
   img:'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600&q=80'},
];

function renderProperties(){
  const grid = document.getElementById('propertyGrid');
  if (!grid) return;
  grid.innerHTML = properties.map(p => `
    <div class="property-card">
      <div class="property-img">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
        <div class="property-tags"><span class="badge ${p.tagClass}">${p.tag}</span></div>
        <button class="property-fav"><i class="fa-regular fa-heart"></i></button>
      </div>
      <div class="property-body">
        <h4>${p.title}</h4>
        <p class="loc"><i class="fa-solid fa-location-dot"></i> ${p.area}, ${p.city}</p>
        <div class="property-meta">
          <span><i class="fa-solid fa-bed"></i> ${p.beds} Beds</span>
          <span><i class="fa-solid fa-bath"></i> ${p.baths} Baths</span>
          <span><i class="fa-solid fa-ruler-combined"></i> ${p.size}</span>
        </div>
        <div class="property-foot">
          <div class="price">${p.price}</div>
          <div class="actions">
            <button title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button title="Feature"><i class="fa-solid fa-star"></i></button>
            <button class="del" title="Delete" onclick="deleteProperty('${p.title.replace(/'/g,"\\'")}')"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}
function deleteProperty(name){
  confirmAction('Delete property?', `"${name}" will be permanently removed.`, () => {
    toast('Property deleted');
  });
}

/* ------- DATA: AGENTS ------- */
const agents = [
  {name:'Ahmad Khan', role:'Senior Agent', img:12, sold:48, active:23, leads:120},
  {name:'Sara Mahmood', role:'Agent', img:25, sold:32, active:18, leads:88},
  {name:'Imran Sheikh', role:'Agent', img:33, sold:27, active:15, leads:72},
  {name:'Fatima Noor', role:'Senior Agent', img:45, sold:54, active:28, leads:140},
  {name:'Tariq Aziz', role:'Agent', img:52, sold:21, active:12, leads:64},
  {name:'Hina Malik', role:'Agent', img:36, sold:19, active:10, leads:55},
];
function renderAgents(){
  const grid = document.getElementById('agentGrid');
  if (!grid) return;
  grid.innerHTML = agents.map((a, i) => `
    <div class="agent-card">
      <img src="https://i.pravatar.cc/200?img=${a.img}" />
      <h4>${a.name}</h4>
      <div class="role">${a.role}</div>
      <div class="agent-stats">
        <div><p>${a.sold}</p><small>Sold</small></div>
        <div><p>${a.active}</p><small>Active</small></div>
        <div><p>${a.leads}</p><small>Leads</small></div>
      </div>
      <div class="agent-actions">
        <button><i class="fa-regular fa-eye"></i> View</button>
        <button><i class="fa-solid fa-pen"></i> Edit</button>
        <button onclick="deleteAgent(${i})" title="Remove"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>
  `).join('');
}

/* ------- ADD AGENT MODAL ------- */
const AVATAR_POOL = [1,5,8,12,15,18,22,25,28,33,36,42,45,47,51,52,55,58,60,63];
let selectedAvatar = 1;

function openAgentModal(){
  const modal = document.getElementById('agentModal');
  modal.classList.remove('hidden');
  document.getElementById('agentForm').reset();
  // pick a fresh avatar each open
  selectedAvatar = AVATAR_POOL[Math.floor(Math.random() * AVATAR_POOL.length)];
  document.getElementById('agentAvatarPreview').src = `https://i.pravatar.cc/200?img=${selectedAvatar}`;
  // build the avatar picker
  const picker = document.getElementById('avatarPicker');
  picker.innerHTML = AVATAR_POOL.map(id => `
    <img src="https://i.pravatar.cc/80?img=${id}" data-id="${id}" class="${id === selectedAvatar ? 'selected' : ''}" />
  `).join('');
  picker.querySelectorAll('img').forEach(img => {
    img.addEventListener('click', () => {
      selectedAvatar = +img.dataset.id;
      picker.querySelectorAll('img').forEach(i => i.classList.remove('selected'));
      img.classList.add('selected');
      document.getElementById('agentAvatarPreview').src = `https://i.pravatar.cc/200?img=${selectedAvatar}`;
    });
  });
}

function closeAgentModal(){
  document.getElementById('agentModal').classList.add('hidden');
}

function submitAgent(e){
  e.preventDefault();
  const name = document.getElementById('agentName').value.trim();
  const role = document.getElementById('agentRole').value;
  if (!name) return;
  agents.unshift({
    name, role, img: selectedAvatar,
    sold: 0, active: 0, leads: 0
  });
  renderAgents();
  closeAgentModal();
  toast(`${name} added to the team!`, 'fa-user-plus');
}

function deleteAgent(idx){
  const a = agents[idx];
  confirmAction('Remove agent?', `${a.name} will be removed from the team.`, () => {
    agents.splice(idx, 1);
    renderAgents();
    toast('Agent removed');
  });
}

// click outside / esc to close
document.getElementById('agentModal').addEventListener('click', e => {
  if (e.target.id === 'agentModal') closeAgentModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeAgentModal();
});

/* ------- CHARTS ------- */
let chartsInit = false;
function initCharts(){
  if (chartsInit) return;
  chartsInit = true;
  Chart.defaults.color = '#8a93a6';
  Chart.defaults.font.family = "'Inter',sans-serif";

  // Revenue chart
  const rev = document.getElementById('revenueChart');
  if (rev){
    const ctx = rev.getContext('2d');
    const grad = ctx.createLinearGradient(0,0,0,300);
    grad.addColorStop(0,'rgba(212,175,55,.4)');
    grad.addColorStop(1,'rgba(212,175,55,0)');
    new Chart(ctx, {
      type:'line',
      data:{
        labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets:[{
          label:'Revenue (Cr)',
          data:[12,18,15,25,32,28,35,42,38,48,52,58],
          borderColor:'#d4af37',
          backgroundColor:grad,
          fill:true,
          tension:.4,
          borderWidth:2,
          pointBackgroundColor:'#d4af37',
          pointRadius:2,
          pointHoverRadius:4,
        }]
      },
      options:{
        plugins:{legend:{display:false}},
        scales:{
          x:{grid:{display:false}, ticks:{font:{size:10}}},
          y:{grid:{color:'rgba(255,255,255,.05)'}, ticks:{font:{size:10}}, beginAtZero:true}
        },
        responsive:true,
        maintainAspectRatio:false,
      }
    });
  }

  // Property types
  const tc = document.getElementById('typeChart');
  if (tc){
    new Chart(tc, {
      type:'doughnut',
      data:{
        labels:['Houses','Apartments','Plots','Commercial'],
        datasets:[{
          data:[120,68,42,18],
          backgroundColor:['#d4af37','#8b5cf6','#3b82f6','#10b981'],
          borderWidth:0,
        }]
      },
      options:{
        plugins:{legend:{position:'bottom', labels:{padding:10, boxWidth:10, font:{size:11}}}},
        cutout:'65%',
        responsive:true,
        maintainAspectRatio:false,
      }
    });
  }

  // Build analytics charts from configs (reusable for zoom modal)
  buildAnalyticsCharts();
}

/* ------- ANALYTICS CHARTS (small + zoomable) ------- */
const chartConfigs = {
  trafficChart: {
    type:'bar',
    data:{
      labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      datasets:[
        {label:'Visitors', data:[4200,5100,4800,6200,7800,9200,8400], backgroundColor:'#d4af37', borderRadius:4, barThickness:6},
        {label:'Leads', data:[120,180,150,220,310,420,380], backgroundColor:'#8b5cf6', borderRadius:4, barThickness:6},
      ]
    },
    options:{
      plugins:{legend:{position:'top', labels:{boxWidth:12, font:{size:11}}}},
      scales:{
        x:{grid:{display:false}, ticks:{font:{size:11}}},
        y:{grid:{color:'rgba(255,255,255,.05)'}, ticks:{font:{size:11}}}
      },
      responsive:true,maintainAspectRatio:false,
    }
  },
  cityChart: {
    type:'bar',
    data:{
      labels:['Lahore','Karachi','Islamabad','Rawalpindi','Faisalabad'],
      datasets:[{
        label:'Searches',
        data:[58200,42100,38400,21800,14200],
        backgroundColor:['#d4af37','#f5d97a','#8b5cf6','#3b82f6','#10b981'],
        borderRadius:4, barThickness:8,
      }]
    },
    options:{
      indexAxis:'y',
      plugins:{legend:{display:false}, tooltip:{callbacks:{label:c => ` ${c.parsed.x.toLocaleString()} searches`}}},
      scales:{
        x:{grid:{color:'rgba(255,255,255,.05)'}, ticks:{font:{size:11}}},
        y:{grid:{display:false}, ticks:{font:{size:11}}}
      },
      responsive:true,maintainAspectRatio:false,
    }
  },
  typeSplitChart: {
    type:'doughnut',
    data:{
      labels:['Houses','Apartments','Plots','Commercial'],
      datasets:[{
        data:[120,68,42,18],
        backgroundColor:['#d4af37','#8b5cf6','#3b82f6','#10b981'],
        borderWidth:0,
      }]
    },
    options:{
      plugins:{legend:{position:'bottom', labels:{padding:12, boxWidth:10, font:{size:11}}}},
      cutout:'62%',
      responsive:true,maintainAspectRatio:false,
    }
  },
  conversionChart: {
    type:'line',
    data:{
      labels:['Jan','Feb','Mar','Apr','May','Jun'],
      datasets:[
        {label:'Inquiries', data:[420,510,480,620,780,920], borderColor:'#8b5cf6', backgroundColor:'rgba(139,92,246,.1)', fill:true, tension:.4, borderWidth:2, pointRadius:3},
        {label:'Conversions', data:[80,110,95,140,180,220], borderColor:'#d4af37', backgroundColor:'rgba(212,175,55,.15)', fill:true, tension:.4, borderWidth:2, pointRadius:3},
      ]
    },
    options:{
      plugins:{legend:{position:'top', labels:{boxWidth:12, font:{size:11}}}},
      scales:{
        x:{grid:{display:false}, ticks:{font:{size:11}}},
        y:{grid:{color:'rgba(255,255,255,.05)'}, ticks:{font:{size:11}}, beginAtZero:true}
      },
      responsive:true,maintainAspectRatio:false,
    }
  }
};

const chartInstances = {};
function buildAnalyticsCharts(){
  Object.entries(chartConfigs).forEach(([id, cfg]) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (chartInstances[id]) chartInstances[id].destroy();
    chartInstances[id] = new Chart(el, JSON.parse(JSON.stringify(cfg)));
  });
}

let zoomedInstance = null;
function zoomChart(id, title){
  const cfg = chartConfigs[id];
  if (!cfg) return;
  document.getElementById('chartModalTitle').textContent = title;
  document.getElementById('chartModal').classList.remove('hidden');
  // wait for modal to render so canvas has size
  requestAnimationFrame(() => {
    const canvas = document.getElementById('zoomedChart');
    if (zoomedInstance) zoomedInstance.destroy();
    // deep clone + bigger fonts for readability
    const big = JSON.parse(JSON.stringify(cfg));
    big.options = big.options || {};
    big.options.plugins = big.options.plugins || {};
    big.options.plugins.legend = {...(big.options.plugins.legend||{}), labels:{padding:16, boxWidth:14, font:{size:14}}};
    if (big.options.scales){
      Object.values(big.options.scales).forEach(s => { s.ticks = {...(s.ticks||{}), font:{size:13}}; });
    }
    if (big.data.datasets) big.data.datasets.forEach(d => { if (d.barThickness) d.barThickness = 28; if (d.pointRadius != null) d.pointRadius = 5; if (d.borderWidth != null) d.borderWidth = Math.max(d.borderWidth, 3); });
    zoomedInstance = new Chart(canvas, big);
  });
}
function closeChartZoom(){
  document.getElementById('chartModal').classList.add('hidden');
  if (zoomedInstance){ zoomedInstance.destroy(); zoomedInstance = null; }
}
document.addEventListener('click', e => {
  if (e.target.id === 'chartModal') closeChartZoom();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeChartZoom();
});

/* ------- UPLOADER ------- */
const uploader = document.getElementById('uploader');
const imgInput = document.getElementById('imgInput');
const previews = document.getElementById('imgPreviews');
if (uploader){
  uploader.addEventListener('click', () => imgInput.click());
  uploader.addEventListener('dragover', e => { e.preventDefault(); uploader.classList.add('drag'); });
  uploader.addEventListener('dragleave', () => uploader.classList.remove('drag'));
  uploader.addEventListener('drop', e => {
    e.preventDefault(); uploader.classList.remove('drag');
    handleFiles(e.dataTransfer.files);
  });
  imgInput.addEventListener('change', e => handleFiles(e.target.files));
}
function handleFiles(files){
  [...files].forEach(f => {
    if (!f.type.startsWith('image/')) return;
    const r = new FileReader();
    r.onload = e => {
      const div = document.createElement('div');
      div.className = 'prev';
      div.innerHTML = `<img src="${e.target.result}" /><button onclick="this.parentElement.remove()"><i class="fa-solid fa-xmark"></i></button>`;
      previews.appendChild(div);
    };
    r.readAsDataURL(f);
  });
  toast(`${files.length} image(s) added`);
}

/* ------- FORM SUBMIT ------- */
function submitProperty(e){
  e.preventDefault();
  toast('Property published successfully!');
  setTimeout(() => goTo('properties'), 600);
}

/* ------- KEYBOARD SHORTCUTS ------- */
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k'){
    e.preventDefault();
    document.querySelector('.search input')?.focus();
  }
});

/* ------- SETTINGS ------- */
const SETTINGS_KEY = 'up_admin_settings_v1';
const DEFAULT_PROFILE = {
  name: 'Ahmad Khan',
  email: 'admin@unique.com',
  phone: '+92 300 1234567',
  bio: 'Real estate professional with 10+ years in Lahore property market.',
  avatar: 'https://i.pravatar.cc/120?img=12'
};

function loadSettings(){
  try { return JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'); }
  catch { return {}; }
}
function saveSettings(obj){
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(obj));
}

function applySavedSettings(){
  const s = loadSettings();
  // profile
  const p = {...DEFAULT_PROFILE, ...(s.profile || {})};
  document.getElementById('profileName').value = p.name;
  document.getElementById('profileEmail').value = p.email;
  document.getElementById('profilePhone').value = p.phone;
  document.getElementById('profileBio').value = p.bio;
  document.getElementById('settingsAvatar').src = p.avatar;
  updateTopbarProfile(p);

  // toggles
  const t = s.toggles || {};
  document.querySelectorAll('[id^="set-"]').forEach(el => {
    if (t[el.id] !== undefined) el.checked = t[el.id];
  });

  // theme sync
  if (t['set-darkMode'] === false){
    document.body.classList.remove('dark');
    document.body.classList.add('light');
    const icon = document.querySelector('#themeBtn i');
    if (icon) icon.className = 'fa-solid fa-sun';
  }
}

function updateTopbarProfile(p){
  const info = document.querySelector('.profile-info');
  if (info){
    info.querySelector('strong').textContent = p.name;
  }
  const img = document.querySelector('.profile img');
  if (img) img.src = p.avatar;
}

/* Settings tabs */
document.querySelectorAll('#settingsTabs .tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    document.querySelectorAll('#settingsTabs .tab').forEach(t => t.classList.toggle('active', t === tab));
    document.querySelectorAll('.settings-pane').forEach(p => p.classList.toggle('active', p.dataset.tab === target));
  });
});

/* Profile save */
function saveProfile(e){
  e.preventDefault();
  const s = loadSettings();
  s.profile = {
    name: document.getElementById('profileName').value.trim(),
    email: document.getElementById('profileEmail').value.trim(),
    phone: document.getElementById('profilePhone').value.trim(),
    bio: document.getElementById('profileBio').value.trim(),
    avatar: document.getElementById('settingsAvatar').src
  };
  saveSettings(s);
  updateTopbarProfile(s.profile);
  toast('Profile saved!', 'fa-circle-check');
}
function resetProfile(){
  confirmAction('Reset profile?', 'All fields will revert to defaults.', () => {
    const s = loadSettings(); delete s.profile; saveSettings(s);
    applySavedSettings();
    toast('Profile reset');
  });
}

/* Avatar upload */
document.getElementById('avatarUpload').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024){
    toast('Image too large. Max 2MB.', 'fa-triangle-exclamation');
    return;
  }
  const r = new FileReader();
  r.onload = ev => {
    document.getElementById('settingsAvatar').src = ev.target.result;
    toast('Photo updated. Click Save Changes to apply.', 'fa-image');
  };
  r.readAsDataURL(file);
});

/* Password */
function savePassword(e){
  e.preventDefault();
  const cur = document.getElementById('curPass').value;
  const np = document.getElementById('newPass').value;
  const cp = document.getElementById('confPass').value;
  if (np !== cp){
    toast('Passwords do not match', 'fa-triangle-exclamation');
    return;
  }
  if (np.length < 6){
    toast('Password too short (min 6)', 'fa-triangle-exclamation');
    return;
  }
  document.getElementById('passwordForm').reset();
  document.getElementById('pwdStrength').innerHTML = 'Password strength: <span>—</span>';
  toast('Password updated successfully', 'fa-shield-halved');
}
document.getElementById('newPass')?.addEventListener('input', e => {
  const v = e.target.value;
  let level = 'weak', label = 'Weak';
  if (v.length >= 10 && /[A-Z]/.test(v) && /[0-9]/.test(v) && /[^A-Za-z0-9]/.test(v)){ level='strong'; label='Strong'; }
  else if (v.length >= 6 && /[0-9]/.test(v)){ level='med'; label='Medium'; }
  document.getElementById('pwdStrength').innerHTML = `Password strength: <span class="${level}">${label}</span>`;
});

/* Revoke session */
function revokeSession(btn){
  const li = btn.closest('li');
  const name = li.querySelector('strong').textContent;
  confirmAction('Revoke session?', `${name} will be signed out.`, () => {
    li.style.transition = 'all .3s';
    li.style.opacity = 0; li.style.transform = 'translateX(-20px)';
    setTimeout(() => li.remove(), 300);
    toast('Session revoked');
  });
}

/* Toggle persistence — auto-save on change */
document.addEventListener('change', e => {
  const el = e.target;
  if (el.id && el.id.startsWith('set-') && el.type === 'checkbox'){
    const s = loadSettings();
    s.toggles = s.toggles || {};
    s.toggles[el.id] = el.checked;
    saveSettings(s);

    // sync dark mode toggle <-> theme button
    if (el.id === 'set-darkMode'){
      document.body.classList.toggle('dark', el.checked);
      document.body.classList.toggle('light', !el.checked);
      const icon = document.querySelector('#themeBtn i');
      if (icon) icon.className = el.checked ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    }
  }
});

/* Sync theme button -> settings toggle */
const themeBtnEl = document.getElementById('themeBtn');
if (themeBtnEl){
  themeBtnEl.addEventListener('click', () => {
    const cb = document.getElementById('set-darkMode');
    if (cb){
      cb.checked = document.body.classList.contains('dark');
      const s = loadSettings();
      s.toggles = s.toggles || {};
      s.toggles['set-darkMode'] = cb.checked;
      saveSettings(s);
    }
  });
}

function savePrefs(group){
  toast(`${group.charAt(0).toUpperCase()+group.slice(1)} preferences saved`, 'fa-circle-check');
}

function confirmDelete(){
  confirmAction('Delete your account?', 'This permanently removes your account and all data. This cannot be undone.', () => {
    toast('Account deletion is disabled in demo mode', 'fa-circle-info');
  });
}

/* ------- INIT ------- */
renderProperties();
renderAgents();
applySavedSettings();
