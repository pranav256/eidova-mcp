(() => {
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const editor = one('.lp-editor');
  const sampleText = { headline: 'Good things\nstart with a little\ncuriosity.', body: 'A letter can hold a whole personality. Give your words a little warmth, a clear rhythm and enough room to breathe. The best ideas often begin with a small experiment.', numbers: '0123456789\n$1,234.56 + 78\n09:41 / 2026' };
  const settings = { size: 100, weight: 650, round: 50, space: 0 };
  const initial = { ...settings };
  function press(group, active) { group.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button === active))); }
  function renderType() {
    editor.style.setProperty('--type-size', settings.size + 'px');
    editor.style.fontWeight = settings.weight;
    editor.style.fontVariationSettings = '"ROND" ' + settings.round;
    editor.style.letterSpacing = settings.space / 100 + 'em';
    editor.style.fontFeatureSettings = all('[data-feature]').map(input => '"' + input.dataset.feature + '" ' + Number(input.checked)).join(', ');
    all('[data-setting]').forEach(input => { input.value = settings[input.dataset.setting]; input.previousElementSibling.value = input.value + (input.dataset.setting === 'size' ? ' px' : ''); if (input.dataset.setting === 'space') input.previousElementSibling.value = settings.space / 100 + ' em'; });
  }
  all('[data-setting]').forEach(input => input.addEventListener('input', () => { settings[input.dataset.setting] = Number(input.value); renderType(); }));
  all('[data-feature]').forEach(input => input.addEventListener('change', renderType));
  all('[data-sample]').forEach(button => button.addEventListener('click', () => { editor.textContent = sampleText[button.dataset.sample]; settings.size = button.dataset.sample === 'body' ? 36 : button.dataset.sample === 'numbers' ? 70 : 100; press(button.parentElement, button); renderType(); }));
  all('[data-align]').forEach(button => button.addEventListener('click', () => { editor.style.textAlign = button.dataset.align; press(button.parentElement, button); }));
  one('#reset-type').addEventListener('click', () => { Object.assign(settings, initial); editor.textContent = sampleText.headline; editor.style.textAlign = 'left'; all('[data-feature]').forEach(input => input.checked = false); press(one('[data-sample]').parentElement, one('[data-sample]')); press(one('[data-align]').parentElement, one('[data-align]')); renderType(); });
  all('[data-axis]').forEach(input => input.addEventListener('input', () => { input.previousElementSibling.value = input.value; one('.lp-axis-sample').style.fontVariationSettings = all('[data-axis]').map(slider => '"' + slider.dataset.axis + '" ' + slider.value).join(', '); }));
  all('.lp-sticker').forEach(button => button.addEventListener('click', () => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; button.animate([{ transform: 'rotate(0) scale(1)' }, { transform: 'rotate(-12deg) scale(1.08)' }, { transform: 'rotate(8deg) scale(.98)' }, { transform: 'rotate(0) scale(1)' }], { duration: 550, easing: 'ease-out' }); }));
  const grid = one('.lp-glyph-grid');
  const characters = Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789&@!?$%+→★♥éåñ');
  characters.forEach((character, index) => { const button = document.createElement('button'); button.type = 'button'; button.textContent = character; button.setAttribute('aria-label', 'Inspect ' + character); button.setAttribute('aria-pressed', String(index === 0)); button.addEventListener('click', () => { press(grid, button); one('#glyph-display').textContent = character; one('#glyph-code').value = character + ' / U+' + character.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'); }); grid.append(button); });
  one('#glyph-search').addEventListener('input', event => { const search = event.target.value.toLocaleLowerCase().trim(); let count = 0; [...grid.children].forEach(button => { button.hidden = Boolean(search) && !search.includes(button.textContent.toLocaleLowerCase()); if (!button.hidden) count++; }); one('.lp-glyph-empty').hidden = count > 0; });
  const dialog = one('.lp-dialog');
  all('[data-example]').forEach(button => button.addEventListener('click', () => { one('#dialog-title').textContent = button.dataset.example; one('.lp-dialog-content').replaceChildren(button.firstElementChild.cloneNode(true)); dialog.showModal(); }));
  dialog.addEventListener('click', event => { if (event.target === dialog) { const box = dialog.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close(); } });
  one('#copy-type').addEventListener('click', async () => { const css = '.your-heading {\n  font-family: Allo, system-ui, sans-serif;\n  font-size: ' + settings.size + 'px;\n  font-weight: ' + settings.weight + ';\n  font-variation-settings: "ROND" ' + settings.round + ';\n  letter-spacing: ' + settings.space / 100 + 'em;\n}'; try { if (!navigator.clipboard) throw new Error('Clipboard unavailable'); await navigator.clipboard.writeText(css); one('#copy-status').value = 'Type settings copied.'; } catch { const blob = new Blob([css], { type: 'text/css' }); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = 'letterplay-type.css'; link.click(); URL.revokeObjectURL(url); one('#copy-status').value = 'Type settings saved as CSS.'; } });
  renderType();
})();