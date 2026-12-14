const profile = JSON.parse(localStorage.getItem('wellpathProfile') || 'null');

if (!profile) {
  window.location.href = 'signup.html';
} else {
  const nameInput = document.querySelector('#profileFullName');
  const emailInput = document.querySelector('#profileEmailInput');
  const profileName = document.querySelector('#profileName');
  const profileEmail = document.querySelector('#profileEmail');
  const profileInitials = document.querySelector('#profileInitials');
  const profileImage = document.querySelector('#profileImage');
  const removeAvatar = document.querySelector('#removeAvatar');

  nameInput.value = profile.name || '';
  emailInput.value = profile.email || '';
  profileName.textContent = profile.name || 'My account';
  profileEmail.textContent = profile.email || '';
  document.querySelector('#profileDob').value = profile.dateOfBirth || '';
  document.querySelector('#profilePhone').value = profile.phone || '';
  document.querySelector('#profileHeight').value = profile.height || '';
  document.querySelector('#profileWeight').value = profile.weight || '';
  document.querySelector('#profileEmergency').value = profile.emergency || '';

  function initials(name) {
    if (!name) return 'U';
    return name.trim().split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
  }

  function showProfilePicture() {
    if (profile.avatarImage) {
      profileImage.src = profile.avatarImage;
      profileImage.classList.remove('hidden');
      profileInitials.classList.add('hidden');
      removeAvatar.classList.remove('hidden');
    } else if (profile.avatarPreset) {
      const presets = { 'doodle-leaf': '🌿', 'doodle-heart': '💗', 'doodle-sun': '☀️', 'doodle-moon': '🌙' };
      profileInitials.textContent = presets[profile.avatarPreset] || initials(profile.name);
      profileInitials.classList.add('avatar-doodle');
      profileInitials.classList.remove('hidden');
      profileImage.classList.add('hidden');
      removeAvatar.classList.add('hidden');
    } else {
      profileInitials.textContent = initials(profile.name);
      profileInitials.classList.remove('avatar-doodle');
      profileInitials.classList.remove('hidden');
      profileImage.classList.add('hidden');
      removeAvatar.classList.add('hidden');
    }
  }

  showProfilePicture();

  function saveProfile(update, statusMessage) {
    const accounts = JSON.parse(localStorage.getItem('wellpathAccounts') || '[]');
    const oldEmail = profile.email ? profile.email.toLowerCase() : '';
    const accountIndex = accounts.findIndex((item) => item.email.toLowerCase() === oldEmail);
    if (accountIndex >= 0) {
      accounts[accountIndex] = { ...accounts[accountIndex], name: update.name, email: update.email };
      localStorage.setItem('wellpathAccounts', JSON.stringify(accounts));
    }
    localStorage.setItem('wellpathProfile', JSON.stringify(update));
    Object.assign(profile, update);
    profileName.textContent = update.name;
    profileEmail.textContent = update.email;
    document.querySelector('#profileStatus').textContent = statusMessage;
    showProfilePicture();
  }

  document.querySelector('#editProfileButton').addEventListener('click', () => nameInput.focus());

  document.querySelectorAll('.avatar-preset').forEach((button) => {
    button.addEventListener('click', () => {
      const update = { ...profile, avatarPreset: button.dataset.avatar, avatarImage: '' };
      saveProfile(update, 'Avatar updated.');
    });
  });

  document.querySelector('#profilePhoto').addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      saveProfile({ ...profile, avatarImage: reader.result, avatarPreset: '' }, 'Profile picture updated.');
    };
    reader.readAsDataURL(file);
  });

  removeAvatar.addEventListener('click', () => {
    saveProfile({ ...profile, avatarImage: '', avatarPreset: '' }, 'Profile picture removed.');
  });

  document.querySelector('#profileForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const updated = {
      ...profile,
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      dateOfBirth: document.querySelector('#profileDob').value,
      phone: document.querySelector('#profilePhone').value,
      height: document.querySelector('#profileHeight').value,
      weight: document.querySelector('#profileWeight').value,
      emergency: document.querySelector('#profileEmergency').value
    };
    saveProfile(updated, 'Profile changes saved.');
  });

  const logs = JSON.parse(localStorage.getItem('wellpathLogs') || '[]');
  const latest = logs[0];
  const tip = document.querySelector('#healthTip');
  if (!latest) {
    tip.textContent = 'Add your first health log to receive a personal health tip.';
  } else if (latest.water && Number(latest.water) < 2) {
    tip.textContent = 'Hydration tip: aim for at least 2 litres of water today.';
  } else if (latest.steps && Number(latest.steps) < 5000) {
    tip.textContent = 'Movement tip: try a short 10-minute walk.';
  } else if (latest.sleep && Number(latest.sleep) < 7) {
    tip.textContent = 'Rest tip: a consistent bedtime can improve sleep quality.';
  } else {
    tip.textContent = 'Great progress — keep maintaining your healthy routine.';
  }

  document.querySelector('#healthStatusDot').addEventListener('click', () => {
    const tip = document.querySelector('#healthTip');
    tip.scrollIntoView({ behavior: 'smooth', block: 'center' });
    tip.classList.remove('tip-highlight');
    void tip.offsetWidth;
    tip.classList.add('tip-highlight');
  });

  document.querySelector('#logoutButton').addEventListener('click', () => {
    localStorage.removeItem('wellpathProfile');
    window.location.href = 'index.html';
  });
}
