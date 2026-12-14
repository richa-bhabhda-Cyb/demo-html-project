const form = document.querySelector('#signupForm');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.querySelector('#fullName');
  const email = document.querySelector('#signupEmail');
  const password = document.querySelector('#signupPassword');
  const terms = document.querySelector('#terms');
  const nameError = document.querySelector('#nameError');
  const emailError = document.querySelector('#signupEmailError');
  const passwordError = document.querySelector('#signupPasswordError');
  const confirmPassword = document.querySelector('#confirmPassword');
  const confirmPasswordError = document.querySelector('#confirmPasswordError');
  const status = document.querySelector('#signupStatus');
  let valid = true;

  nameError.textContent = name.value.trim() ? '' : 'Please enter your name.';
  emailError.textContent = email.validity.valid ? '' : 'Please enter a valid email address.';
  passwordError.textContent = isStrongPassword(password.value) ? '' : 'Use 8+ characters with uppercase, lowercase, a number, and a symbol.';
  confirmPasswordError.textContent = confirmPassword.value === password.value && confirmPassword.value ? '' : 'Passwords do not match.';
  valid = !nameError.textContent && !emailError.textContent && !passwordError.textContent && !confirmPasswordError.textContent;
  if (!terms.checked) { status.textContent = 'Please accept the Terms and Privacy Policy.'; valid = false; }

  if (valid) {
    const accounts = JSON.parse(localStorage.getItem('wellpathAccounts') || '[]');
    if (accounts.some((item) => item.email.toLowerCase() === email.value.trim().toLowerCase())) {
      emailError.textContent = 'An account already exists with this email.';
      return;
    }
    const account = { name: name.value.trim(), email: email.value.trim(), password: password.value };
    accounts.push(account);
    localStorage.setItem('wellpathAccounts', JSON.stringify(accounts));
    localStorage.removeItem('wellpathProfile');
    status.textContent = 'Account created successfully. Please sign in.';
    setTimeout(() => window.location.href = 'index.html', 650);
  }
});

function isStrongPassword(value) {
  return value.length >= 8 &&
    /[a-z]/.test(value) &&
    /[A-Z]/.test(value) &&
    /\d/.test(value) &&
    /[^A-Za-z0-9]/.test(value);
}

const password = document.querySelector('#signupPassword');
const strength = document.querySelector('#passwordStrength');
password.addEventListener('input', () => {
  const value = password.value;
  const checks = [value.length >= 8, /[a-z]/.test(value) && /[A-Z]/.test(value), /\d/.test(value), /[^A-Za-z0-9]/.test(value)];
  const score = checks.filter(Boolean).length;
  strength.className = `password-strength strength-${score}`;
  if (!value) strength.textContent = 'Use 8+ characters with upper & lower case, a number, and a symbol.';
  else if (score < 4) strength.textContent = `Password strength: ${['Very weak', 'Weak', 'Fair', 'Good'][score]}`;
  else strength.textContent = 'Password strength: Strong';
});

confirmPassword.addEventListener('input', () => {
  confirmPasswordError.textContent = confirmPassword.value === password.value && confirmPassword.value ? '' : 'Passwords do not match.';
});
