const form = document.querySelector('#loginForm');
const email = document.querySelector('#email');
const password = document.querySelector('#password');
const emailError = document.querySelector('#emailError');
const passwordError = document.querySelector('#passwordError');
const status = document.querySelector('#status');
const togglePassword = document.querySelector('.toggle-password');

togglePassword.addEventListener('click', () => {
  const isHidden = password.type === 'password';
  password.type = isHidden ? 'text' : 'password';
  togglePassword.setAttribute('aria-pressed', String(isHidden));
  togglePassword.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
});

function validateEmail() {
  const value = email.value.trim();
  if (!value) {
    emailError.textContent = 'Please enter your email address.';
  } else if (!email.validity.valid) {
    emailError.textContent = 'Please enter a valid email address.';
  } else {
    emailError.textContent = '';
  }
  email.classList.toggle('invalid', Boolean(emailError.textContent));
  return !emailError.textContent;
}

function validatePassword() {
  if (!password.value) {
    passwordError.textContent = 'Please enter your password.';
  } else if (password.value.length < 8) {
    passwordError.textContent = 'Password must be at least 8 characters.';
  } else {
    passwordError.textContent = '';
  }
  password.classList.toggle('invalid', Boolean(passwordError.textContent));
  return !passwordError.textContent;
}

email.addEventListener('blur', validateEmail);
password.addEventListener('blur', validatePassword);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.textContent = '';

  if (validateEmail() && validatePassword()) {
    const accounts = JSON.parse(localStorage.getItem('wellpathAccounts') || '[]');
    const account = accounts.find((item) => item.email.toLowerCase() === email.value.trim().toLowerCase());
    const lockKey = `wellpathLock_${email.value.trim().toLowerCase()}`;
    const lockedUntil = Number(localStorage.getItem(lockKey) || 0);

    if (lockedUntil > Date.now()) {
      passwordError.textContent = `Too many attempts. Try again in ${Math.ceil((lockedUntil - Date.now()) / 1000)} seconds.`;
      password.classList.add('invalid');
      return;
    }

    if (account && account.password !== password.value) {
      const attemptsKey = `wellpathAttempts_${email.value.trim().toLowerCase()}`;
      const attempts = Number(localStorage.getItem(attemptsKey) || 0) + 1;
      localStorage.setItem(attemptsKey, String(attempts));
      passwordError.textContent = attempts >= 5 ? 'Too many failed attempts.' : 'The password is incorrect.';
      if (attempts >= 5) localStorage.setItem(lockKey, String(Date.now() + 30000));
      password.classList.add('invalid');
      return;
    }

    if (account) localStorage.removeItem(`wellpathAttempts_${email.value.trim().toLowerCase()}`);

    if (accounts.length && !account) {
      emailError.textContent = 'No account was found with this email.';
      email.classList.add('invalid');
      status.innerHTML = 'Please <a href="signup.html">create an account</a> first.';
      return;
    }

    if (!account) {
      emailError.textContent = 'Please create an account first.';
      email.classList.add('invalid');
      status.innerHTML = 'New here? <a href="signup.html">Create an account</a>.';
      return;
    }

    const activeProfile = account;
    localStorage.setItem('wellpathProfile', JSON.stringify(activeProfile));
    status.textContent = 'Sign-in details accepted.';
    form.querySelector('.sign-in').textContent = 'Signed in';
    setTimeout(() => window.location.href = 'dashboard.html', 450);
  }
});
