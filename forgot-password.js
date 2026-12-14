const sendButton = document.querySelector('#sendOtp');
const emailStep = document.querySelector('#emailStep');
const otpStep = document.querySelector('#otpStep');
const passwordStep = document.querySelector('#passwordStep');
const recoverForm = document.querySelector('#recoverForm');
const email = document.querySelector('#recoverEmail');
const otpInput = document.querySelector('#otpInput');
const timer = document.querySelector('#otpTimer');
const demoOtp = document.querySelector('#demoOtp');
const status = document.querySelector('#recoverStatus');
let generatedOtp = '';
let countdown;
let otpVerified = false;

sendButton.addEventListener('click', () => {
  const error = document.querySelector('#recoverEmailError');
  const normalizedEmail = email.value.trim().toLowerCase();
  if (!email.validity.valid) { error.textContent = 'Please enter a valid email address.'; return; }

  const accounts = JSON.parse(localStorage.getItem('wellpathAccounts') || '[]');
  const accountExists = accounts.some((account) => account.email.toLowerCase() === normalizedEmail);
  if (!accountExists) {
    error.textContent = 'No account exists with this email.';
    status.innerHTML = 'Create an account first. <a href="signup.html">Create account</a>';
    return;
  }

  error.textContent = '';
  status.textContent = '';
  generatedOtp = String(Math.floor(100000 + Math.random() * 900000));
  demoOtp.textContent = generatedOtp;
  emailStep.classList.add('hidden');
  otpStep.classList.remove('hidden');
  otpInput.focus();
  let seconds = 30;
  timer.textContent = 'Expires in 30s';
  clearInterval(countdown);
  countdown = setInterval(() => {
    seconds -= 1;
    timer.textContent = `Expires in ${seconds}s`;
    if (seconds <= 0) {
      clearInterval(countdown);
      generatedOtp = '';
      timer.textContent = 'Code expired. Send a new code.';
    }
  }, 1000);
});

const verifyButton = document.querySelector('#verifyOtp');
verifyButton.addEventListener('click', () => {
  const otpError = document.querySelector('#otpError');
  if (!generatedOtp) {
    otpError.textContent = 'The verification code has expired.';
    status.textContent = '';
    return;
  }
  if (otpInput.value !== generatedOtp) {
    otpError.textContent = 'The verification code is incorrect.';
    status.textContent = '';
    return;
  }

  otpError.textContent = '';
  otpVerified = true;
  otpStep.classList.add('hidden');
  passwordStep.classList.remove('hidden');
  clearInterval(countdown);
  document.querySelector('#newPassword').focus();
});

recoverForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const passwordError = document.querySelector('#newPasswordError');
  const confirmError = document.querySelector('#confirmNewPasswordError');
  const newPassword = document.querySelector('#newPassword').value;
  const confirmPassword = document.querySelector('#confirmNewPassword').value;
  if (!otpVerified) { status.textContent = 'Please verify the code first.'; return; }
  if (!generatedOtp) { status.textContent = 'The verification code has expired.'; return; }
  const strongPassword = newPassword.length >= 8 && /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword) && /\d/.test(newPassword) && /[^A-Za-z0-9]/.test(newPassword);
  if (!strongPassword) { passwordError.textContent = 'Use 8+ characters with uppercase, lowercase, a number, and a symbol.'; return; }
  if (confirmPassword !== newPassword) { confirmError.textContent = 'Passwords do not match.'; return; }
  passwordError.textContent = '';
  confirmError.textContent = '';

  const accounts = JSON.parse(localStorage.getItem('wellpathAccounts') || '[]');
  let found = false;
  const updated = accounts.map((item) => {
    if (item.email.toLowerCase() === email.value.trim().toLowerCase()) { found = true; return { ...item, password: newPassword }; }
    return item;
  });
  if (!found) { status.textContent = 'No account exists for this email.'; return; }
  localStorage.setItem('wellpathAccounts', JSON.stringify(updated));
  clearInterval(countdown);
  status.textContent = 'Password updated successfully.';
  setTimeout(() => window.location.href = 'index.html', 700);
});

const newPassword = document.querySelector('#newPassword');
const confirmNewPassword = document.querySelector('#confirmNewPassword');
const passwordStrength = document.querySelector('#resetPasswordStrength');

newPassword.addEventListener('input', () => {
  const value = newPassword.value;
  const checks = [value.length >= 8, /[a-z]/.test(value) && /[A-Z]/.test(value), /\d/.test(value), /[^A-Za-z0-9]/.test(value)];
  const score = checks.filter(Boolean).length;
  passwordStrength.className = `password-strength strength-${score}`;
  if (!value) passwordStrength.textContent = 'Use 8+ characters with upper & lower case, a number, and a symbol.';
  else if (score < 4) passwordStrength.textContent = `Password strength: ${['Very weak', 'Weak', 'Fair', 'Good'][score]}`;
  else passwordStrength.textContent = 'Password strength: Strong';
});

confirmNewPassword.addEventListener('input', () => {
  document.querySelector('#confirmNewPasswordError').textContent = confirmNewPassword.value === newPassword.value && confirmNewPassword.value ? '' : 'Passwords do not match.';
});
