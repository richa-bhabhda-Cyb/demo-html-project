const storedLogs = JSON.parse(localStorage.getItem('wellpathLogs') || '[]');
const storedCalories = JSON.parse(localStorage.getItem('wellpathCalories') || '{"total":1680,"protein":86,"carbs":210,"fat":52}');

const calorieForm = document.querySelector('#calorieForm');
document.querySelector('#openCalorieForm').addEventListener('click', () => {
  calorieForm.classList.toggle('hidden');
  if (!calorieForm.classList.contains('hidden')) document.querySelector('#mealName').focus();
});

document.querySelector('#quickAdd').addEventListener('click', () => window.location.href = 'health-log.html');

function updateCalories(data) {
  document.querySelector('#calorieTotal').textContent = data.total.toLocaleString();
  document.querySelector('#proteinTotal').textContent = data.protein + 'g';
  document.querySelector('#carbsTotal').textContent = data.carbs + 'g';
  document.querySelector('#fatTotal').textContent = data.fat + 'g';
}
updateCalories(storedCalories);

calorieForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const calories = Number(document.querySelector('#calorieAmount').value);
  storedCalories.total += calories;
  storedCalories.protein += Math.round(calories * 0.05);
  storedCalories.carbs += Math.round(calories * 0.12);
  storedCalories.fat += Math.round(calories * 0.02);
  localStorage.setItem('wellpathCalories', JSON.stringify(storedCalories));
  updateCalories(storedCalories);
  calorieForm.reset();
  calorieForm.classList.add('hidden');
});

const dashboardLogs = document.querySelector('#dashboardLogs');
storedLogs.slice(0, 3).forEach((log) => {
  const row = document.createElement('div');
  row.innerHTML = `<span class="log-icon">◷</span><p><strong>${log.calories || 0} kcal logged</strong><small>${log.notes || 'Daily health record'}</small></p><time>${log.date}</time>`;
  dashboardLogs.appendChild(row);
});

const latestLog = storedLogs[0];
if (latestLog) {
  if (latestLog.steps) document.querySelector('#stepsMetric').textContent = Number(latestLog.steps).toLocaleString();
  if (latestLog.sleep) document.querySelector('#sleepMetric').textContent = `${latestLog.sleep}h`;
}

const profile = JSON.parse(localStorage.getItem('wellpathProfile') || 'null');
if (!profile) {
  window.location.href = 'index.html';
} else {
  const name = profile.name || 'My account';
  const firstName = name.trim().split(/\s+/)[0];
  const initials = name.trim().split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
  document.querySelector('#dashboardGreeting').textContent = `Good morning, ${firstName}`;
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

const notesForm = document.querySelector('#notesForm');
const noteText = document.querySelector('#noteText');
const notesList = document.querySelector('#notesList');
const notesCount = document.querySelector('#notesCount');
let personalNotes = JSON.parse(localStorage.getItem('wellpathNotes') || '[]');

function escapeNote(value) {
  const element = document.createElement('span');
  element.textContent = value;
  return element.innerHTML;
}

function renderNotes() {
  notesCount.textContent = `${personalNotes.length} ${personalNotes.length === 1 ? 'note' : 'notes'}`;
  if (!personalNotes.length) {
    notesList.innerHTML = '<p class="empty-notes">No personal notes yet.</p>';
    return;
  }

  notesList.innerHTML = personalNotes.map((note, index) => `
    <article class="note-item">
      <p>${escapeNote(note.text)}</p>
      <div><time>${escapeNote(note.date)}</time><button type="button" data-note-index="${index}" aria-label="Delete note">Delete</button></div>
    </article>
  `).join('');
}

notesForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = noteText.value.trim();
  if (!text) return;
  personalNotes.unshift({
    text,
    date: new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date())
  });
  localStorage.setItem('wellpathNotes', JSON.stringify(personalNotes));
  noteText.value = '';
  renderNotes();
});

notesList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-note-index]');
  if (!button) return;
  personalNotes.splice(Number(button.dataset.noteIndex), 1);
  localStorage.setItem('wellpathNotes', JSON.stringify(personalNotes));
  renderNotes();
});

renderNotes();
