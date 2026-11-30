(() => {
  const collections = [...document.querySelectorAll('[data-collection]')];
  function showCollection(name) { collections.forEach(collection => { collection.style.display = collection.dataset.collection === name ? 'flex' : 'none'; }); }
  document.querySelectorAll('input[name="collection"]').forEach(input => input.addEventListener('change', () => showCollection(input.id.replace('col-', ''))));
  showCollection('all-screens');
  const form = document.querySelector('form.waitlist'); const email = document.querySelector('#waitlist-email'); const status = document.querySelector('#waitlist-said');
  email.type = 'email';
  form.querySelector('button').type = 'submit';
  email.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); showLocalResult(); } });
  function showLocalResult() {
    const valid = email.checkValidity(); email.setAttribute('aria-invalid', String(!valid));
    status.textContent = valid ? 'Preview only. Your email was not submitted.' : 'Enter a valid email:';
    if (!valid) email.focus();
  }
  form.addEventListener('submit', event => { event.preventDefault(); showLocalResult(); });
  form.addEventListener('click', event => {
    if (event.target.closest('button')) {
      event.preventDefault(); showLocalResult();
    }
  });
  document.querySelector('button[aria-label^="Boardwalk"]')?.addEventListener('click', () => { form.scrollIntoView({ behavior: 'smooth', block: 'center' }); email.focus({ preventScroll: true }); });
})();
