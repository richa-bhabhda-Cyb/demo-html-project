const form = document.querySelector('#healthLogForm');
const dateInput = document.querySelector('#logDate');
const historyList = document.querySelector('#historyList');
const today = new Date().toISOString().split('T')[0];
dateInput.value = today;
dateInput.max = today;

function escapeHtml(value) {
  const div = document.createElement('div');
  div.textContent = value;
  return div.innerHTML;
}

function getLogs() {
  return JSON.parse(localStorage.getItem('wellpathLogs') || '[]');
}

function renderLogs() {
  const logs = getLogs();
  if (!logs.length) {
    historyList.innerHTML = '<div class="empty-history"><span>◷</span><h3>No logs yet</h3><p>Add your first daily health record.</p></div>';
    return;
  }

  historyList.innerHTML = logs.map((log) => `
    <article class="history-entry">
      <header><strong>${escapeHtml(log.date)}</strong><span>${log.calories ? log.calories + ' kcal' : 'Daily log'}</span></header>
      <div class="history-metrics">
        <div><small>Weight</small><strong>${log.weight ? log.weight + ' kg' : '—'}</strong></div>
        <div><small>Steps</small><strong>${log.steps ? Number(log.steps).toLocaleString() : '—'}</strong></div>
        <div><small>Sleep</small><strong>${log.sleep ? log.sleep + ' h' : '—'}</strong></div>
        <div><small>Water</small><strong>${log.water ? log.water + ' L' : '—'}</strong></div>
      </div>
      ${log.notes ? `<p class="history-note">${escapeHtml(log.notes)}</p>` : ''}
    </article>`).join('');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const log = {
    date: dateInput.value,
    weight: document.querySelector('#logWeight').value,
    water: document.querySelector('#logWater').value,
    steps: document.querySelector('#logSteps').value,
    sleep: document.querySelector('#logSleep').value,
    calories: document.querySelector('#logCalories').value,
    notes: document.querySelector('#logNotes').value.trim()
  };

  const logs = getLogs().filter((item) => item.date !== log.date);
  logs.unshift(log);
  localStorage.setItem('wellpathLogs', JSON.stringify(logs));
  form.reset();
  dateInput.value = today;
  renderLogs();
  document.querySelector('#historyList').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.querySelector('#focusLogForm').addEventListener('click', () => document.querySelector('#logDate').focus());
renderLogs();

const profile = JSON.parse(localStorage.getItem('wellpathProfile') || 'null');
if (!profile) {
  window.location.href = 'index.html';
} else {
  const name = profile.name || 'My account';
  const initials = name.trim().split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
  document.querySelector('#sidebarProfileName').textContent = name;
  const avatar = document.querySelector('#sidebarAvatar');
  const image = document.querySelector('#sidebarProfileImage');
  if (profile.avatarImage) {
    image.src = profile.avatarImage;
    image.classList.remove('hidden');
    avatar.classList.add('hidden');
  } else if (profile.avatarPreset) {
    const presets = { 'doodle-leaf': '🌿', 'doodle-heart': '💗', 'doodle-sun': '☀️', 'doodle-moon': '🌙' };
    avatar.textContent = presets[profile.avatarPreset] || initials;
  } else {
    avatar.textContent = initials;
  }
}

const logout = document.querySelector('#logoutButton');
if (logout) logout.addEventListener('click', () => { localStorage.removeItem('wellpathProfile'); window.location.href = 'index.html'; });
