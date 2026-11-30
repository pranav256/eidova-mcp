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

const profiles = {
  'tadao-ando': { discipline: 'Architecture', years: '1941–present', overview: 'Tadao Ando is a self-taught Japanese architect from Osaka. His buildings bring together simple geometric forms, exposed concrete, natural light and carefully framed views of the landscape.', work: 'The Church of the Light and the Water Temple show how a small set of materials can create a powerful spatial experience. Ando received the Pritzker Architecture Prize in 1995.', timeline: [['1941','Born in Osaka, Japan.'],['1969','Established Tadao Ando Architect & Associates.'],['1989','Church of the Light completed.'],['1995','Awarded the Pritzker Architecture Prize.']] },
  'massimo-vignelli': { discipline: 'Graphic Design', years: '1931–2014', overview: 'Massimo Vignelli was an Italian designer whose modernist practice crossed graphics, products, furniture and interiors. Together with Lella Vignelli, he developed a clear visual language grounded in grids, typography and reduction.', work: 'His New York City subway diagram, identities and book designs shaped modern graphic design. The Vignelli Canon collected the principles behind his work, while the Vignelli Center for Design Studies preserves the couple’s archive.', timeline: [['1931','Born in Milan, Italy.'],['1960','Opened a design studio with Lella Vignelli.'],['1972','New York City subway map introduced.'],['2010','The Vignelli Canon published.'],['2014','Died in New York City.']] },
  'isamu-noguchi': { discipline: 'Art & Industrial Design', years: '1904–1988', overview: 'Isamu Noguchi was an American sculptor and designer. His work moved between sculpture, furniture, lighting, gardens and public spaces, bringing an interest in material and landscape to objects of everyday life.', work: 'His Akari light sculptures and the Noguchi table remain widely recognized. The Noguchi Museum in New York offers a lasting account of the range and continuity of his practice.', timeline: [['1904','Born in Los Angeles.'],['1927','Studied with Constantin Brâncuși in Paris.'],['1951','Began the Akari series.'],['1985','Opened the Noguchi Museum.'],['1988','Died in New York.']] },
  'saul-bass': { discipline: 'Graphic Design & Film', years: '1920–1996', overview: 'Saul Bass was an American graphic designer and filmmaker. His striking film posters and title sequences used bold shapes, economical color and expressive type to establish the character of a story before it began.', work: 'Bass worked with leading film directors and created enduring corporate identities. His title sequences helped define a new role for graphic design in cinema.', timeline: [['1920','Born in New York City.'],['1955','Created titles for The Man with the Golden Arm.'],['1958','Designed the title sequence for Vertigo.'],['1968','Won an Academy Award for Why Man Creates.']] }
};

function bookMarkup(designer, image = true) {
  const picture = image && designer.localImage ? `<img class="book-image" src="${designer.localImage}" alt="" loading="lazy">` : '<span class="globe" aria-hidden="true">◎</span>';
  return `<span class="book" style="--book:${designer.color}"><span class="book-header"><span>Deimos</span><span>Nº ${designer.number || '01'}</span></span>${picture}<span class="book-kind">Profile</span><span class="book-title">${designer.name}</span><span class="book-bottom"><span>~2 min read</span><span>Read ↗</span></span></span>`;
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
  const matches = query ? designers.filter(designer => designer.name.toLowerCase().includes(query)) : designers.filter(d => ['massimo-vignelli','isamu-noguchi','tadao-ando','saul-bass'].includes(d.slug));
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
  const profile = profiles[designer.slug] || { discipline: 'Design', years: 'A life in design', overview: `${designer.name} is part of a generation of designers whose ideas continue to shape the objects, images and spaces around us. This local profile gathers an introduction to their practice and a visual plate from the reference collection.`, work: 'Explore the forms, materials and visual systems in the selected image plate. The original Deimos article includes a more extensive research record, supporting sources and related work.', timeline: [['Practice','A career of design exploration.'],['Ideas','A distinct approach to form and communication.'],['Legacy','An influence on the visual culture around us.']] };
  article.innerHTML = `<div class="article-layout"><aside class="contents"><strong>Contents</strong>${['Overview','Notable works','Design philosophy','Image plates','Sources','Lifeline'].map(title=>`<a href="#section-${title.replaceAll(' ','-').toLowerCase()}">${title}</a>`).join('')}</aside><div class="article-body"><a class="back-link" href="#">← All designers</a><h1>${designer.name}</h1><div class="article-meta">${profile.discipline} &nbsp; · &nbsp; ${profile.years}</div><h2 id="section-overview">Overview</h2><p>${profile.overview}</p><h2 id="section-notable-works">Notable works</h2><p>${profile.work}</p><h2 id="section-design-philosophy">Design philosophy</h2><p>Design can be read through the relationship between an idea and its expression. ${designer.name}’s place in this collection invites a closer look at how that relationship takes shape across a creative practice.</p><h2 id="section-image-plates">Image plates</h2>${designer.localImage ? `<img class="profile-plate" src="${designer.localImage}" alt="${designer.name}"><span class="caption">Plate I · Wikimedia Commons · Image used in the original Deimos collection</span>` : '<p>No local image plate is available for this profile.</p>'}<h2 id="section-sources">Sources</h2><p><a href="https://deimos.evilrabbit.com/t/${designer.slug}" target="_blank" rel="noreferrer">Original Deimos research and sources ↗</a></p>${designer.img ? `<p><a href="${designer.img}" target="_blank" rel="noreferrer">Image source · Wikimedia Commons ↗</a></p>` : ''}<h2 id="section-lifeline">Lifeline</h2><p>${profile.years}</p><div class="lifeline">${profile.timeline.map(([year,event])=>`<div class="year"><strong>${year}</strong><p>${event}</p></div>`).join('')}</div><a class="back-link" href="#">← Return to the collection</a></div><aside class="article-aside">${designer.localImage ? `<img class="profile-plate" src="${designer.localImage}" alt=""><span class="caption">Plate I · Wikimedia Commons</span>` : ''}<h2>At a glance</h2><p>${profile.discipline}</p><p>${profile.years}</p><p>Design Zeitgeist<br>A collection of our favorite designers.</p></aside></div>`;
}
function route() {
  const slug = location.hash.slice(1);
  if (slug.startsWith('section-')) return;
  const designer = designers.find(item => item.slug === slug);
  home.hidden = Boolean(designer); article.hidden = !designer; document.body.classList.toggle('reading', Boolean(designer));
  if (designer) renderArticle(designer);
  document.title = designer ? `${designer.name} — Deimos` : 'Deimos — Design Zeitgeist';
  scrollTo(0, 0);
}
heroBooks.addEventListener('mouseenter', () => { hoverOrbit = true; }); heroBooks.addEventListener('mouseleave', () => { hoverOrbit = false; });
heroBooks.addEventListener('wheel', event => { if (innerWidth > 700 && scrollY < 150 && Math.abs(event.deltaY) < 50 && performance.now() - lastWheel > 180) { event.preventDefault(); activeIndex = (activeIndex + Math.sign(event.deltaY) + designers.length) % designers.length; lastWheel = performance.now(); renderOrbit(); } }, { passive: false });
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => { if (!document.hidden && !hoverOrbit && !home.hidden) { activeIndex = (activeIndex + 1) % designers.length; renderOrbit(); } }, 6000);
addEventListener('resize', renderOrbit); addEventListener('hashchange', route); renderOrbit(); route();
