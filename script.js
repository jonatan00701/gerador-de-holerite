(() => {
  const form = document.getElementById('dataForm');
  function updatePreview() {
    const values = Object.fromEntries(new FormData(form).entries());
    Object.entries(values).forEach(([key, value]) => {
      document.querySelectorAll(`[data-field="${key}"]`).forEach(el => {
        if (key === 'discounts' && el.closest('.first-row') && value === '0,00') el.textContent = '';
        else el.textContent = value;
      });
    });
  }
  form.addEventListener('input', updatePreview);
  document.getElementById('printBtn').addEventListener('click', () => window.print());
  document.getElementById('clearBtn').addEventListener('click', () => {
    form.reset();
    updatePreview();
  });
  updatePreview();
})();
