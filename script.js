document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('request-form');
  const status = form.querySelector('.form-status');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.textContent = 'Спасибо! Заявка подготовлена.';
    form.reset();
  });
});
