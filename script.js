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
  } else if (password.value.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters.';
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
    status.textContent = 'Sign-in details accepted.';
    form.querySelector('.sign-in').textContent = 'Signed in';
  }
});
