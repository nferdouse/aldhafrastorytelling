const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav a').forEach((link) => link.addEventListener('click', () => nav.classList.remove('open')));

const fileInput = document.querySelector('#file-input');
const fileName = document.querySelector('#file-name');
fileInput?.addEventListener('change', () => {
  const file = fileInput.files?.[0];
  if (!file) { fileName.textContent = 'Choose file'; return; }
  if (file.size > 10 * 1024 * 1024) {
    fileInput.value = '';
    fileName.textContent = 'File is over 10 MB';
    return;
  }
  fileName.textContent = file.name;
});

const form = document.querySelector('#story-form');
const status = document.querySelector('#form-status');
form?.addEventListener('submit', (event) => {
  if (form.action.includes('REPLACE_WITH_YOUR_FORM_ID')) {
    event.preventDefault();
    status.textContent = 'Form setup needed: replace the Formspree placeholder in index.html before publishing.';
    status.style.color = '#ee694f';
  }
});
