// ===== Feature 1: dark / light mode button =====
const themeBtn = document.getElementById('themeToggle');

function applyTheme(mode) {
  document.body.classList.toggle('dark', mode === 'dark');
  themeBtn.textContent = mode === 'dark' ? '☀️ Light' : '🌙 Dark';
}

applyTheme(localStorage.getItem('theme') || 'light');   // remember the last choice

themeBtn.addEventListener('click', function () {
  const newMode = document.body.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(newMode);
  localStorage.setItem('theme', newMode);
});

// ===== Feature 2: contact form email check =====
const form = document.getElementById('contactForm');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');
const formMessage = document.getElementById('formMessage');

function checkEmail(value) {
  const email = value.trim();
  if (email === '') return 'Email is required.';
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;          // text@text.text
  if (!pattern.test(email)) return 'Please enter a valid email address.';
  return '';                                              // empty string = no error
}

form.addEventListener('submit', function (event) {
  event.preventDefault();                                 // stop the page reloading
  const error = checkEmail(emailInput.value);
  emailError.textContent = error;
  emailInput.classList.toggle('invalid', error !== '');
  formMessage.textContent = error === '' ? 'Thank you! Your email looks good.' : '';
  if (error === '') form.reset();
});

emailInput.addEventListener('input', function () {        // clear error while typing
  emailError.textContent = '';
  emailInput.classList.remove('invalid');
});

// ===== Feature 3: back to top button =====
const topBtn = document.getElementById('backToTop');

window.addEventListener('scroll', function () {
  topBtn.classList.toggle('show', window.scrollY > 300);  // show after 300px
});

topBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
