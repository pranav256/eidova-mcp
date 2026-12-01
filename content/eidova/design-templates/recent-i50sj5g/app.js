const designers = window.DESIGNERS;
const heroBooks = document.querySelector('#book-orbit');
const bookGrid = document.querySelector('#book-grid');
const shelf = document.querySelector('#shelf');
const input = document.querySelector('#search');
const results = document.querySelector('#results');
const home = document.querySelector('#home');
const article = document.querySelector('#article');
let activeIndex = 0;
let hoverOrbit = false;
let lastWheel = 0;

const profiles = Object.fromEntries(designers.map((designer,index)=>[designer.slug,{discipline:['Visual systems','Objects & materials','Editorial design','Spaces & light'][index%4],years:'2022 - 2026',overview:designer.name+' explores the everyday through clear shapes, useful systems and small material experiments. This collection follows a self-directed practice from an early sketch to a finished study.',work:['A modular wayfinding study joins bold markers, quiet typography and a repeatable grid.','A series of paper objects tests how folding and color can turn simple material into a useful form.','An editorial series uses rhythm, scale and a restrained palette to give each idea room.','A spatial study frames light with a small set of planes, curves and inviting thresholds.'][index%4],timeline:[['2022','A first collection of form studies.'],['2024','A new direction in materials and scale.'],['2026','The current series takes shape.']]}]));

function bookMarkup(designer, image = true) {
  const picture = image && designer.localImage ? `<img class="book-image" src="${designer.localImage}" alt="" loading="lazy">` : '<span class="globe" aria-hidden="true">◎</span>';
  return `<span class="book" style="--book:${designer.color}"><span class="book-header"><span>Form Atlas</span><span>Nº ${designer.number || '01'}</span></span>${picture}<span class="book-kind">Profile</span><span class="book-title">${designer.name}</span><span class="book-bottom"><span>~2 min read</span><span>Read ↗</span></span></span>`;
}

designers.forEach((designer, index) => {
  const gridBook = document.createElement('a'); gridBook.className = 'grid-book'; gridBook.href = `#${designer.slug}`; gridBook.setAttribute('aria-label', `Read about ${designer.name}`); gridBook.innerHTML = bookMarkup(designer); bookGrid.append(gridBook);
  if (index < 20) { const spine = document.createElement('a'); spine.className = 'spine'; spine.href = `#${designer.slug}`; spine.style.setProperty('--height', `${270 + index % 3 * 11}px`); spine.innerHTML = `<small>${designer.number || index + 1}</small><span>${designer.name}</span>`; shelf.append(spine); }
});
document.querySelector('#entry-count').textContent = `${designers.length} entries`;

function renderOrbit() {
  heroBooks.replaceChildren();
  const mobile = innerWidth <= 700;
  const count = mobile ? 5 : 16;
  const midpoint = mobile ? 2 : 3;
  for (let slot = 0; slot < count; slot++) {
    const designer = designers[(activeIndex + slot - midpoint + designers.length) % designers.length];
    const book = document.createElement('a'); book.href = `#${designer.slug}`; book.className = 'orbit-book'; book.setAttribute('aria-label', `Read about ${designer.name}`);
    book.innerHTML = bookMarkup(designer, mobile || slot < 4);
    if (mobile) {
      const offset = slot - 2;
      book.style.left = '50%'; book.style.top = '420px'; book.style.zIndex = 6 - Math.abs(offset);
      book.style.transform = `translateX(calc(-50% + ${offset * 21}px)) translateY(${Math.abs(offset) * 11}px) rotate(${offset * 6}deg) scale(${1 - Math.abs(offset) * .03})`;
    } else {
      const scale = Math.max(.28, 2.8 / (slot + 1.25));
      const x = -210 + slot * 104;
      const y = 535 + Math.sin(slot * .32) * 135 - slot * 18;
      book.style.zIndex = 30 - slot; book.style.transformOrigin = 'left center';
      book.style.transform = `translate(${x}px,${y}px) scale(${scale}) rotateY(-9deg)`;
      book.style.filter = slot < 3 ? `blur(${(3 - slot) * 5}px)` : 'none';
    }
    heroBooks.append(book);
  }
}

function search() {
  const query = input.value.trim().toLowerCase();
  const matches = query ? designers.filter(designer => designer.name.toLowerCase().includes(query)) : designers.slice(0,4);
  results.replaceChildren();
  results.hidden = false;
  if (!matches.length) { const empty = document.createElement('p'); empty.textContent = 'No designers found. Try another name.'; results.append(empty); }
  matches.slice(0, 10).forEach(designer => { const button = document.createElement('button'); button.type = 'button'; button.textContent = designer.name; button.addEventListener('click', () => { location.hash = designer.slug; results.hidden = true; }); results.append(button); });
  return matches;
}
input.addEventListener('input', search); input.addEventListener('focus', search);
input.addEventListener('keydown', event => { if (event.key === 'Escape') results.hidden = true; if (event.key === 'ArrowDown') { event.preventDefault(); results.querySelector('button')?.focus(); } });
document.querySelector('.search').addEventListener('submit', event => { event.preventDefault(); const matches = search(); if (matches[0]) { location.hash = matches[0].slug; results.hidden = true; } });
document.addEventListener('click', event => { if (!event.target.closest('.hero-copy')) results.hidden = true; });
document.querySelector('#search-open').addEventListener('click', () => { location.hash = ''; requestAnimationFrame(() => input.focus()); });

function setTheme(dark) { document.documentElement.classList.toggle('dark', dark); document.querySelector('#dark').setAttribute('aria-pressed', String(dark)); document.querySelector('#light').setAttribute('aria-pressed', String(!dark)); }
document.querySelector('#light').addEventListener('click', () => setTheme(false)); document.querySelector('#dark').addEventListener('click', () => setTheme(true));

function renderArticle(designer) {
  const profile = profiles[designer.slug];
  article.innerHTML = `<div class="article-layout"><aside class="contents"><strong>Contents</strong>${['Overview','Notable works','Design philosophy','Image plates','Studio notes','Lifeline'].map(title=>`<a href="#section-${title.replaceAll(' ','-').toLowerCase()}">${title}</a>`).join('')}</aside><div class="article-body"><a class="back-link" href="#">← All designers</a><h1>${designer.name}</h1><div class="article-meta">${profile.discipline} &nbsp; · &nbsp; ${profile.years}</div><h2 id="section-overview">Overview</h2><p>${profile.overview}</p><h2 id="section-notable-works">Notable works</h2><p>${profile.work}</p><h2 id="section-design-philosophy">Design philosophy</h2><p>Design can be read through the relationship between an idea and its expression. ${designer.name}’s place in this collection invites a closer look at how that relationship takes shape across a creative practice.</p><h2 id="section-image-plates">Image plates</h2>${designer.localImage ? `<img class="profile-plate" src="${designer.localImage}" alt="${designer.name}"><span class="caption">Plate I · Original geometric illustration</span>` : '<p>No local image plate is available for this profile.</p>'}<h2 id="section-studio-notes">Studio notes</h2><p>Begin with a simple question. Make a few things, compare them, and keep the clearest idea.</p><h2 id="section-lifeline">Lifeline</h2><p>${profile.years}</p><div class="lifeline">${profile.timeline.map(([year,event])=>`<div class="year"><strong>${year}</strong><p>${event}</p></div>`).join('')}</div><a class="back-link" href="#">← Return to the collection</a></div><aside class="article-aside">${designer.localImage ? `<img class="profile-plate" src="${designer.localImage}" alt=""><span class="caption">Plate I · Original illustration</span>` : ''}<h2>At a glance</h2><p>${profile.discipline}</p><p>${profile.years}</p><p>Form Atlas<br>Ideas, objects and creative practice.</p></aside></div>`;
}
function route() {
  const slug = location.hash.slice(1);
  if (slug.startsWith('section-')) return;
  const designer = designers.find(item => item.slug === slug);
  home.hidden = Boolean(designer); article.hidden = !designer; document.body.classList.toggle('reading', Boolean(designer));
  if (designer) renderArticle(designer);
  document.title = designer ? `${designer.name} — Form Atlas` : 'Form Atlas — Creative Practice';
  scrollTo(0, 0);
}
heroBooks.addEventListener('mouseenter', () => { hoverOrbit = true; }); heroBooks.addEventListener('mouseleave', () => { hoverOrbit = false; });
heroBooks.addEventListener('wheel', event => { if (innerWidth > 700 && scrollY < 150 && Math.abs(event.deltaY) < 50 && performance.now() - lastWheel > 180) { event.preventDefault(); activeIndex = (activeIndex + Math.sign(event.deltaY) + designers.length) % designers.length; lastWheel = performance.now(); renderOrbit(); } }, { passive: false });
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => { if (!document.hidden && !hoverOrbit && !home.hidden) { activeIndex = (activeIndex + 1) % designers.length; renderOrbit(); } }, 6000);
addEventListener('resize', renderOrbit); addEventListener('hashchange', route); renderOrbit(); route();
