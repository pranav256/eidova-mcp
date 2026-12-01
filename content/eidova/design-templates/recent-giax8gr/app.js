const root = document.documentElement;
const modeButton = document.querySelector('#mode-toggle');
const themeStatus = document.querySelector('#theme-status');
modeButton.addEventListener('click', () => {
  const light = root.dataset.theme !== 'day';
  root.dataset.theme = light ? 'day' : 'night';
  modeButton.setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} theme`);
  modeButton.querySelector('.mode-label').textContent = light ? 'DARK' : 'LIGHT';
  modeButton.querySelector('.mode-icon').textContent = light ? '☼' : '◐';
  document.querySelector('meta[name="theme-color"]').content = light ? '#f2eee6' : '#10100f';
  themeStatus.textContent = `${light ? 'Light' : 'Dark'} theme selected.`;
});

const replay = document.querySelector('#replay');
const signal = document.querySelector('#signal-ghost');
replay.addEventListener('click', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    themeStatus.textContent = 'Reduced motion is on. The headline remains readable without animation.';
    return;
  }
  signal.classList.remove('play');
  void signal.offsetWidth;
  signal.classList.add('play');
  themeStatus.textContent = 'Headline signal replayed.';
});
signal.addEventListener('animationend', () => signal.classList.remove('play'));
