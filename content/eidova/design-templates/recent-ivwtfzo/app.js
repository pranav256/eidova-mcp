(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  function setTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', dark ? 'Switch to light appearance' : 'Switch to dark appearance');
  }
  try { setTheme(localStorage.getItem('eidova-studio-appearance') === 'dark'); } catch { setTheme(false); }
  themeButton.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    setTheme(dark);
    try { localStorage.setItem('eidova-studio-appearance', dark ? 'dark' : 'light'); } catch { /* Storage is optional for embedded previews. */ }
  });

  const cards = [...document.querySelectorAll('.idea-card')];
  const filters = [...document.querySelectorAll('[data-collection]')];
  const search = document.querySelector('#collection-search');
  const resultCount = document.querySelector('#result-count');
  let selectedCollection = 'all';
  function filterIdeas() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const matchesCollection = selectedCollection === 'all' || card.dataset.category === selectedCollection;
      const matchesSearch = (card.dataset.title + ' ' + card.dataset.description).toLowerCase().includes(query);
      card.hidden = !(matchesCollection && matchesSearch);
      if (!card.hidden) visible += 1;
    });
    resultCount.textContent = visible + (visible === 1 ? ' thing worth keeping' : ' things worth keeping');
    document.querySelector('.empty-state').hidden = visible > 0;
  }
  filters.forEach(button => button.addEventListener('click', () => {
    selectedCollection = button.dataset.collection;
    filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
    document.querySelector('#collection-title').textContent = button.childNodes[0].textContent.trim();
    filterIdeas();
  }));
  search.addEventListener('input', filterIdeas);

  const dialog = document.querySelector('.idea-dialog');
  const dialogArt = dialog.querySelector('.dialog-art');
  const closeButton = dialog.querySelector('.dialog-close');
  let activeCard;
  cards.forEach(card => card.addEventListener('click', () => {
    activeCard = card;
    dialog.querySelector('#idea-title').textContent = card.dataset.title;
    dialog.querySelector('#idea-description').textContent = card.dataset.description;
    dialogArt.replaceChildren(card.querySelector('.art').cloneNode(true));
    dialog.showModal();
    closeButton.focus();
  }));
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => { if (activeCard) activeCard.focus(); });

  const form = document.querySelector('.newsletter-form');
  const email = document.querySelector('#studio-email');
  const status = document.querySelector('#newsletter-status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const valid = email.checkValidity();
    email.setAttribute('aria-invalid', String(!valid));
    status.textContent = valid ? 'You are all set for this demo. No email was sent or saved.' : 'Please enter a valid email address.';
    if (!valid) email.focus();
  });

  const phrase = document.querySelector('.typed-phrase');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const phrases = ['your best ideas.', 'a fresh perspective.', 'what comes next.'];
  let phraseIndex = 0;
  let timer;
  let deleting = false;
  function typeNext() {
    if (motion.matches || document.hidden) return;
    const target = phrases[phraseIndex];
    const length = phrase.textContent.length;
    if (deleting) {
      phrase.textContent = target.slice(0, Math.max(0, length - 1));
      if (!phrase.textContent) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; }
      timer = setTimeout(typeNext, deleting ? 38 : 350);
    } else {
      phrase.textContent = target.slice(0, length + 1);
      if (phrase.textContent === target) { deleting = true; timer = setTimeout(typeNext, 3600); }
      else timer = setTimeout(typeNext, 75);
    }
  }
  function syncMotion() {
    clearTimeout(timer);
    if (motion.matches) { phrase.textContent = phrases[0]; phraseIndex = 0; deleting = false; }
    else if (!document.hidden) timer = setTimeout(typeNext, 3600);
  }
  motion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  syncMotion();
})();
