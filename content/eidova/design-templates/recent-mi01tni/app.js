(() => {
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const specimen = document.querySelector('textarea');
  const sample = specimen.parentElement;
  const mirror = sample.querySelector('.QgkGPW_plainMirror');
  const presets = {
    Default: specimen.value,
    Code: 'const paper = "For the love of design.";\nif (a === b && c !== d) {\n  return (x) => x <= 42;\n}',
    Prose: 'A few nice words might make someone feel welcome. A blank canvas can take you anywhere.',
    Everything: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ\nabcdefghijklmnopqrstuvwxyz\n0123456789 !@#$%&*()[]{}\n\u2190 \u2191 \u2192 \u2193 \u250c\u2500\u2510 \u2514\u2500\u2518'
  };
  specimen.addEventListener('input', () => { mirror.textContent = specimen.value || ' '; });
  function pressed(button) {
    all(':scope > button', button.parentElement).forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
      item.toggleAttribute('data-pressed', item === button);
    });
  }
  const grid = document.querySelector('[role="grid"][aria-label="Glyph chooser"]');
  const originalGrid = grid.innerHTML;
  const template = grid.querySelector('button').cloneNode(true);
  const header = document.querySelector('button[aria-label="Fill"]').parentElement.parentElement;
  const svg = header.parentElement.parentElement.querySelectorAll('svg')[1];
  let selected = 'A';
  function draw(character) {
    selected = character; header.firstElementChild.textContent = character;
    const code = 'U+' + character.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
    all('div,span', header).filter(element => element.children.length === 0 && /^U\+[A-F0-9]+$/.test(element.textContent)).forEach(element => { element.textContent = code; });
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    for (const [name, value] of Object.entries({ x: 303, y: 845, 'text-anchor': 'middle', 'font-family': 'paperMono, monospace', 'font-size': 1000 })) text.setAttribute(name, value);
    text.textContent = character; svg.replaceChildren(text);
    const outline = document.querySelector('button[aria-label="Outline"]').getAttribute('aria-pressed') === 'true';
    text.setAttribute('fill', outline ? 'none' : '#222'); text.setAttribute('stroke', outline ? '#222' : 'none'); text.setAttribute('stroke-width', '1');
    all('[data-glyph-index]', grid).forEach(button => {
      const active = button.textContent === character;
      button.setAttribute('aria-pressed', String(active)); button.tabIndex = active ? 0 : -1;
      button.parentElement.setAttribute('aria-selected', String(active));
    });
  }
  function glyphSet(name) {
    if (name === 'letters') grid.innerHTML = originalGrid;
    else {
      const characters = name === 'symbols' ? [...'\u2190\u2191\u2192\u2193\u2196\u2197\u2198\u2199\u21e7\u2318\u2325\u232b\u2713\u00d7\u2260\u2264\u2265\u00b0\u00bd\u20ac\u00a3\u00a5\u00a9\u00ae\u2122\u2665\u2605\u25cf\u25cb\u25a0\u25a1\u25b2\u25bc\u2194\u2026\u2014\u2013'] : Array.from({ length: 160 }, (_, i) => String.fromCodePoint(0x2500 + i));
      grid.replaceChildren(...characters.map((character, index) => {
        const row = document.createElement('div'); row.className = 'contents'; row.setAttribute('role', 'row');
        const cell = document.createElement('div'); cell.className = 'shrink-0'; cell.setAttribute('role', 'gridcell');
        const button = template.cloneNode(true); button.textContent = character; button.dataset.glyphIndex = index;
        button.setAttribute('aria-label', `Select glyph ${character}, U+${character.codePointAt(0).toString(16).toUpperCase()}`);
        cell.append(button); row.append(cell); return row;
      }));
    }
    grid.setAttribute('aria-rowcount', grid.children.length); draw(grid.querySelector('button').textContent);
    all('button[aria-label="letters"],button[aria-label="symbols"],button[aria-label="drawing"]').forEach(button => { if (button.ariaLabel === name) pressed(button); });
  }
  grid.addEventListener('click', event => { const button = event.target.closest('[data-glyph-index]'); if (button) draw(button.textContent); });
  grid.addEventListener('keydown', event => {
    const buttons = all('[data-glyph-index]', grid); const index = buttons.indexOf(document.activeElement);
    const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -4, ArrowDown: 4 }[event.key];
    if (delta) { event.preventDefault(); buttons[Math.max(0, Math.min(buttons.length - 1, index + delta))].focus(); }
    if ((event.ctrlKey || event.metaKey) && event.key === 'c') navigator.clipboard?.writeText(selected).catch(() => {});
  });
  const featureNames = { 'Coding ligatures': 'ss01', 'Duospace glyphs': 'ss02', 'Narrow space': 'ss03', 'Small arrows': 'ss04', 'Single-story a': 'cv01', 'Slashed zero': 'zero' };
  const features = {};
  all('button').forEach(button => button.addEventListener('click', () => {
    const label = button.ariaLabel || button.textContent.trim(); const group = button.parentElement;
    if (['letters', 'symbols', 'drawing'].includes(label)) { glyphSet(label); return; }
    if (label === 'Fill' || label === 'Outline') { pressed(button); draw(selected); return; }
    if (presets[label]) { specimen.value = presets[label]; mirror.textContent = specimen.value; all('button').filter(item => item.textContent.trim() === label).forEach(pressed); return; }
    if (group.ariaLabel === 'Text alignment') { pressed(button); sample.style.textAlign = label.replace('Align ', ''); }
    if (group.ariaLabel === 'Text case') { pressed(button); sample.style.textTransform = { Normal: 'none', Uppercase: 'uppercase', Lowercase: 'lowercase', Capitalize: 'capitalize' }[label]; }
    if (label === 'On' || label === 'Off') {
      pressed(button); const tag = featureNames[group.ariaLabel];
      if (tag) { features[tag] = Number(label === 'On'); sample.style.fontFeatureSettings = Object.entries(features).map(([name, value]) => `"${name}" ${value}`).join(', '); }
      else { const row = group.parentElement.parentElement; const match = row.textContent.match(/SS0[1-4]|CV01|ZERO/i); if (match) row.style.fontFeatureSettings = `"${match[0].toLowerCase()}" ${Number(label === 'On')}`; }
    }
    if (label === 'IDE setup') {
      const panel = document.createElement('dialog'); panel.style.cssText = 'padding:28px;max-width:90vw;border:1px solid #81acec;background:#f6f6f3;color:#222;font:14px/1.7 monospace';
      panel.innerHTML = '<p>Install Paper Mono, then select it in your editor.</p><pre>"editor.fontFamily": "Paper Mono",\n"editor.fontLigatures": true</pre><button>Close</button>';
      panel.querySelector('button').addEventListener('click', () => panel.close());
      document.body.append(panel); panel.showModal(); panel.addEventListener('close', () => panel.remove());
    }
  }));
  all('input[type="range"]').forEach((input, index) => {
    const thumb = input.parentElement; const track = thumb.parentElement;
    input.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;z-index:2';
    track.append(input); thumb.style.pointerEvents = 'none';
    const update = () => {
      const percent = (input.value - input.min) / (input.max - input.min) * 100;
      thumb.style.setProperty('--position', percent + '%'); thumb.style.insetInlineStart = percent + '%'; thumb.style.visibility = 'visible';
      track.querySelector('[data-base-ui-slider-indicator]')?.style.setProperty('--start-position', percent + '%'); input.setAttribute('aria-valuenow', input.value);
      if (index === 0) svg.style.fontWeight = input.value;
      else if (index < 3) grid.style[input.ariaLabel === 'Font weight' ? 'fontWeight' : 'fontSize'] = input.value + (input.ariaLabel === 'Font size' ? 'px' : '');
      else { const property = { 'Font size': 'fontSize', 'Line height': 'lineHeight', 'Letter spacing': 'letterSpacing', 'Font weight': 'fontWeight' }[input.ariaLabel]; sample.style[property] = input.ariaLabel === 'Font size' ? input.value + 'px' : input.ariaLabel === 'Line height' ? input.value / 100 : input.ariaLabel === 'Letter spacing' ? input.value / 100 + 'em' : input.value; }
    };
    input.addEventListener('input', update); update();
  });
  let front = 20;
  all('[data-mono-card]').forEach(card => {
    card.querySelector('button[aria-label^="Close "]')?.addEventListener('click', () => { card.hidden = true; });
    let start;
    card.addEventListener('pointerdown', event => {
      if (event.target.closest('button,a,input,textarea')) return;
      start = { x: event.clientX, y: event.clientY, dx: Number(card.dataset.dx || 0), dy: Number(card.dataset.dy || 0) }; card.setPointerCapture(event.pointerId); card.style.zIndex = ++front;
    });
    card.addEventListener('pointermove', event => {
      if (!start) return;
      card.dataset.dx = start.dx + event.clientX - start.x; card.dataset.dy = start.dy + event.clientY - start.y; card.style.transform = `translate(${card.dataset.dx}px,${card.dataset.dy}px)`;
    });
    card.addEventListener('pointerup', () => { start = null; });
    card.addEventListener('keydown', event => {
      const direction = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[event.key];
      if (!direction || event.target !== card) return;
      event.preventDefault(); card.dataset.dx = Number(card.dataset.dx || 0) + direction[0]; card.dataset.dy = Number(card.dataset.dy || 0) + direction[1]; card.style.transform = `translate(${card.dataset.dx}px,${card.dataset.dy}px)`;
    });
  });
})();
