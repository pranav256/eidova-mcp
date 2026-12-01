const canvas = document.querySelector('#city');
const ctx = canvas.getContext('2d');
const world = document.querySelector('.map-world');
let scene;
let pointer = { x: 0, y: 0 };
let target = { x: 0, y: 0 };

function tracePoints(context, values, mapPoint, close = true) {
  if (values.length < 4) return;
  context.beginPath();
  const first = mapPoint(values[0], values[1]);
  context.moveTo(first.x, first.y);
  for (let i = 2; i + 1 < values.length; i += 2) {
    const point = mapPoint(values[i], values[i + 1]);
    context.lineTo(point.x, point.y);
  }
  if (close) context.closePath();
}

function renderMap() {
  if (!scene) return;
  const pixelRatio = Math.min(devicePixelRatio || 1, 1.6);
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  if (canvas.width !== Math.round(rect.width * pixelRatio) || canvas.height !== Math.round(rect.height * pixelRatio)) {
    canvas.width = Math.round(rect.width * pixelRatio);
    canvas.height = Math.round(rect.height * pixelRatio);
  }
  const width = scene.size[0];
  const height = scene.size[1];
  const scale = Math.max(canvas.width / width, canvas.height / height) * 2.05;
  const offsetX = (canvas.width - width * scale) / 2;
  const offsetY = (canvas.height - height * scale) / 2;
  const mapPoint = (x, y) => ({ x: offsetX + (x + width / 2) * scale, y: offsetY + (y + height / 2) * scale });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  const localPoint = (x, y, altitude = 0) => {
    const relativeX = x + 80;
    const relativeY = y + 280;
    const angle = -.15;
    const rotatedX = relativeX * Math.cos(angle) - relativeY * Math.sin(angle);
    const rotatedY = relativeX * Math.sin(angle) + relativeY * Math.cos(angle);
    return { x: canvas.width / pixelRatio / 2 + rotatedX * scale / pixelRatio, y: canvas.height / pixelRatio * .43 + (rotatedY * .63 - altitude) * scale / pixelRatio };
  };
  const localScale = scale / pixelRatio;
  const colors = { green: '#9dc67f', wood: '#82b774', pitch: '#57b5d0', track: '#c7bcad', water: '#57c3df', plaza: '#d1d7c6' };
  for (const [kind, polygons] of Object.entries(scene.areas)) {
    ctx.fillStyle = colors[kind] || '#a9c98c';
    for (const polygon of polygons) { tracePoints(ctx, polygon, localPoint); ctx.fill(); }
  }
  for (const [kind, lines] of Object.entries(scene.roads)) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = kind === 'major' ? '#fff8df' : kind === 'minor' ? '#f8f4db' : '#e9eecf';
    ctx.lineWidth = (kind === 'major' ? 7 : kind === 'minor' ? 4 : 1.5) * localScale;
    for (const line of lines) {
      const points = line.length % 2 ? line.slice(1) : line;
      if (points.length < 4) continue;
      tracePoints(ctx, points, localPoint, false); ctx.stroke();
    }
  }
  ctx.lineJoin = 'round';
  for (const building of [...scene.buildings].sort((a, b) => a[2] - b[2])) {
    const heightValue = building[0];
    const polygon = building.slice(1);
    if (polygon.length < 6) continue;
    const lift = Math.max(6, Math.min(heightValue, 75)) * localScale * 1.3;
    tracePoints(ctx, polygon, localPoint);
    const topPoint = (x, y) => localPoint(x, y, lift / localScale);
    ctx.save(); ctx.shadowColor = '#5b6b6570'; ctx.shadowBlur = 7 * localScale; ctx.shadowOffsetY = 4 * localScale;
    ctx.fillStyle = '#eeeeec'; ctx.fill(); ctx.restore();
    for (let i = 0; i + 1 < polygon.length; i += 2) {
      const next = (i + 2) % polygon.length;
      const a = localPoint(polygon[i], polygon[i + 1]);
      const b = localPoint(polygon[next], polygon[next + 1]);
      const c = topPoint(polygon[next], polygon[next + 1]);
      const d = topPoint(polygon[i], polygon[i + 1]);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.closePath();
      ctx.fillStyle = b.x > a.x ? '#9caaa7' : '#c1c6c1'; ctx.fill();
    }
    tracePoints(ctx, polygon, topPoint); ctx.fillStyle = '#fbfaf7'; ctx.fill();
    ctx.strokeStyle = '#d7dad5'; ctx.lineWidth = .65 * localScale; ctx.stroke();
  }
  const trees = scene.trees;
  for (let i = 0; i + 1 < trees.length; i += 2) {
    const point = localPoint(trees[i], trees[i + 1]);
    const size = (i % 8 === 0 ? 3.8 : 2.8) * localScale;
    ctx.beginPath(); ctx.ellipse(point.x + size * .3, point.y + size * 1.25, size * 1.2, size * .65, -.3, 0, Math.PI * 2); ctx.fillStyle = '#61784b55'; ctx.fill();
    const gradient = ctx.createRadialGradient(point.x - size * .3, point.y - size * .4, .2, point.x, point.y, size);
    gradient.addColorStop(0, '#b6d98b'); gradient.addColorStop(1, '#527b3a'); ctx.beginPath(); ctx.ellipse(point.x, point.y - size, size * .85, size * 1.2, -.12, 0, Math.PI * 2); ctx.fillStyle = gradient; ctx.fill();
  }
  ctx.restore();
}

function animate() {
  pointer.x += (target.x - pointer.x) * 0.045;
  pointer.y += (target.y - pointer.y) * 0.045;
  canvas.style.transform = `scale(1.1) rotate(-6deg) translate(${pointer.x * -8}px, ${pointer.y * -7}px)`;
  requestAnimationFrame(animate);
}

world.addEventListener('pointermove', event => {
  target.x = event.clientX / innerWidth - 0.5;
  target.y = event.clientY / innerHeight - 0.5;
});
new ResizeObserver(renderMap).observe(canvas);
scene = window.WAYPOINT_SCENE;
renderMap();
animate();

const about = document.querySelector('#about');
document.querySelector('#learn').addEventListener('click', () => about.showModal());
document.querySelector('.info-button').addEventListener('click', () => about.showModal());
document.querySelector('.dialog-close').addEventListener('click', () => about.close());
document.querySelector('.dialog-cta').addEventListener('click', () => about.close());
document.querySelectorAll('.spot').forEach((spot, index) => spot.addEventListener('click', () => {
  const destinations = [{ x: -.16, y: .02 }, { x: .17, y: -.12 }, { x: .24, y: .17 }];
  target = destinations[index];
}));

const form = document.querySelector('#waitlist');
function submitWaitlist(event) {
  event.preventDefault();
  if (!form.reportValidity()) return;
  document.querySelector('#status').textContent = 'Thanks! This local preview doesn’t send emails.';
  form.reset();
}
form.addEventListener('submit', submitWaitlist);
document.querySelector('#join').addEventListener('click', submitWaitlist);
