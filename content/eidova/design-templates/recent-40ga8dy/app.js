(() => {
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const type = document.querySelector('.al-type');
  const mobileWall = document.createElement('h1');
  mobileWall.className = 'local-mobile-wall'; mobileWall.setAttribute('aria-label', 'Greetings from Allo');
  mobileWall.innerHTML = '<span><b>Hello</b><i>\u2605</i><em>Hola</em></span><span><strong>Ciao</strong><em>\u232b</em><i>Hallo</i></span><span><em>Ol\u00e1</em><strong>\u2665</strong><b>Hei</b></span><span><i>Aloha</i><b>\u00d7</b><em>Salut</em></span>';
  document.querySelector('.wl-box').append(mobileWall);
  const values = { Weight: 640, Roundness: 50, Size: 104, 'Line height': 98, Spacing: 0 };
  function updateType() {
    Object.assign(type.style, { fontWeight: values.Weight, fontVariationSettings: `"ROND" ${values.Roundness}`, fontSize: values.Size + 'px', lineHeight: values['Line height'] / 100, letterSpacing: values.Spacing / 100 + 'em' });
  }
  all('[role="slider"]').forEach(slider => {
    const min = Number(slider.getAttribute('aria-valuemin')); const max = Number(slider.getAttribute('aria-valuemax'));
    function update(value) {
      value = Math.round(Math.max(min, Math.min(max, value)) * 10) / 10;
      slider.setAttribute('aria-valuenow', value); slider.setAttribute('aria-valuetext', value);
      const percent = (value - min) / (max - min);
      if (slider.classList.contains('tk-gauge')) {
        const meter = slider.closest('.tk-meter'); const axis = meter.dataset.axis;
        meter.querySelector('.tk-sample span').style.fontVariationSettings = `"${axis}" ${value}`;
        meter.querySelector('.tk-val').textContent = value; slider.querySelector('i').style.transform = `translateX(${percent * 100}%)`;
      } else {
        slider.style.setProperty('--a', percent * 270 - 135 + 'deg');
        const output = slider.querySelector('.al-knob-face') || slider.parentElement.querySelector('output,.al-knob-val'); if (output) output.textContent = value;
        values[slider.ariaLabel] = value; updateType();
      }
    }
    let drag;
    slider.addEventListener('pointerdown', event => { drag = { x: event.clientX, y: event.clientY, value: Number(slider.getAttribute('aria-valuenow')) }; slider.setPointerCapture(event.pointerId); if (slider.classList.contains('tk-gauge')) { const box = slider.getBoundingClientRect(); update(min + (event.clientX - box.left) / box.width * (max - min)); } });
    slider.addEventListener('pointermove', event => { if (!drag) return; if (slider.classList.contains('tk-gauge')) { const box = slider.getBoundingClientRect(); update(min + (event.clientX - box.left) / box.width * (max - min)); } else update(drag.value + (event.clientX - drag.x - event.clientY + drag.y) / 200 * (max - min)); });
    slider.addEventListener('pointerup', () => { drag = null; });
    slider.addEventListener('keydown', event => { const delta = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key]; if (!delta && !['Home', 'End'].includes(event.key)) return; event.preventDefault(); update(event.key === 'Home' ? min : event.key === 'End' ? max : Number(slider.getAttribute('aria-valuenow')) + delta * (event.shiftKey ? 10 : 1)); });
  });
  all('.lb-sw7').forEach(button => button.addEventListener('click', () => {
    const enabled = button.getAttribute('aria-checked') !== 'true'; button.setAttribute('aria-checked', enabled);
    const row = button.closest('.lb-ss'); row.classList.toggle('on', enabled); const feature = button.id.replace('ss-', '');
    all('.lb-sssample,.lb-sssample em', row).forEach(sample => { sample.style.fontFeatureSettings = `"${feature}" ${Number(enabled)}`; });
  }));
  all('.lb-icon').forEach(button => button.addEventListener('click', () => {
    const face = document.querySelector('.lb-jface'); face.querySelector('b').textContent = button.querySelector('b,span')?.textContent || button.textContent[0];
    face.querySelector('span').textContent = button.ariaLabel?.replace(/ \(U\+.*$/, '') || button.textContent;
    all('.lb-icon').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));
  const samples = { Headline: 'Good news travels in round letters.', Pangram: 'The quick brown fox jumps over the lazy dog.', Numbers: '0123456789\n$1,234.56 + 789 = 2,023.56', Body: 'Allo is your friendly neighborhood typeface. A little warmth and a clear voice for the things you make every day.' };
  all('.al-seg button').forEach(button => button.addEventListener('click', () => {
    const group = button.parentElement;
    all('button', group).forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    group.style.setProperty('--x', button.offsetLeft + 'px'); group.style.setProperty('--w', button.offsetWidth + 'px');
    if (samples[button.textContent]) { type.textContent = samples[button.textContent]; values.Size = button.textContent === 'Body' ? 40 : button.textContent === 'Numbers' ? 72 : 104; updateType(); }
    else if (button.ariaLabel?.startsWith('Align ')) type.style.textAlign = button.ariaLabel.replace('Align ', '');
  }));
  const glyph = document.querySelector('.al-giglyph');
  all('.al-gigrid span').forEach(button => {
    button.setAttribute('role', 'button'); button.tabIndex = 0; button.setAttribute('aria-label', 'Inspect glyph ' + button.textContent);
    const select = () => { all('.al-gigrid span.on').forEach(item => item.classList.remove('on')); button.classList.add('on'); glyph.textContent = button.textContent; const code = document.querySelector('.al-gicode'); if (code) code.textContent = 'U+' + button.textContent.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'); };
    button.addEventListener('click', select); button.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(); } });
  });
  all('.al-gi input[type="range"]').forEach((input, index) => input.addEventListener('input', () => {
    input.parentElement.querySelector('output').value = input.value; input.style.setProperty('--p', (input.value - input.min) / (input.max - input.min) * 100 + '%');
    const panel = document.querySelector('.al-gipanel'); panel.style.setProperty(index === 0 ? '--gw' : '--gr', input.value);
    if (index === 2) glyph.style.fontVariationSettings = `"opsz" ${input.value}, "ROND" ${document.querySelectorAll('.al-gi input')[1].value}`;
  }));
  document.querySelector('.wl-logo-button')?.addEventListener('click', event => { event.currentTarget.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-12deg) scale(1.2)', fontVariationSettings: '"ROND" 100, "wght" 900' }, { transform: 'rotate(0)' }], { duration: 650, easing: 'ease-in-out' }); });
  all('.ev-nrow').forEach(row => {
    row.tabIndex = 0; row.setAttribute('aria-label', 'Allo examples. Scroll horizontally to browse.');
    row.addEventListener('keydown', event => { if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return; event.preventDefault(); row.scrollBy({ left: event.key === 'ArrowRight' ? 320 : -320, behavior: 'smooth' }); });
  });
  all('.type-example').forEach(tile => tile.addEventListener('click', () => {
    if (document.querySelector('dialog')) return;
    const dialog = document.createElement('dialog'); dialog.className = 'local-example-dialog';
    const close = document.createElement('button'); close.textContent = 'Close'; close.className = 'local-example-close';
    const clone = tile.cloneNode(true); clone.style.cssText = 'width:min(500px,80vw);height:min(500px,80vw);border-radius:20px;overflow:hidden;position:relative;background:' + getComputedStyle(tile).backgroundColor;
    dialog.append(close, clone); document.body.append(dialog); close.addEventListener('click', () => dialog.close()); dialog.addEventListener('close', () => dialog.remove()); dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); }); dialog.showModal();
  }));
  const install = document.querySelector('button[aria-label^="Install:"]');
  install?.addEventListener('click', () => { navigator.clipboard?.writeText('npm i allo-font').then(() => { install.setAttribute('aria-label', 'Copied npm i allo-font'); install.querySelector('span')?.replaceChildren(document.createTextNode('Copied')); }).catch(() => { window.prompt('Copy the install command', 'npm i allo-font'); }); });
})();
