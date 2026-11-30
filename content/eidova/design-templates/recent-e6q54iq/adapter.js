document.documentElement.classList.add('css-ready');
window.addEventListener('resize', () => {
  document.dispatchEvent(new Event('pointerdown'));
  document.querySelectorAll('.t-gen').forEach(layer => layer.remove());
});
function addVideoFallback(video) {
  if (video.dataset.previewFallback || !video.poster) return;
  video.dataset.previewFallback = 'true';
  const image = document.createElement('img');
  image.src = video.poster;
  image.alt = '';
  image.className = video.className;
  image.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;';
  video.before(image);
  video.style.position = 'relative';
  video.addEventListener('loadeddata', () => { image.hidden = true; });
  image.addEventListener('load', () => video.closest('.vid')?.setAttribute('data-ready', ''));
}
document.querySelectorAll('video').forEach(addVideoFallback);
new MutationObserver(records => {
  for (const record of records) for (const node of record.addedNodes) {
    if (!(node instanceof Element)) continue;
    if (node.matches('video')) addVideoFallback(node);
    node.querySelectorAll('video').forEach(addVideoFallback);
  }
}).observe(document.body, { childList: true, subtree: true });
const notice = document.createElement('div');
notice.className = 'preview-toast';
notice.setAttribute('role', 'status');
notice.hidden = true;
document.body.append(notice);
let noticeTimer;
document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!href.startsWith('/') && !href.startsWith('mailto:')) return;
  event.preventDefault();
  if (href === '/') { window.scrollTo({top: 0, behavior: 'smooth'}); return; }
  notice.textContent = 'Preview only. This route is available on the original Libraries.dev website.';
  notice.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.hidden = true; }, 3500);
});
document.addEventListener('submit', event => {
  event.preventDefault();
  notice.textContent = 'Preview only. Nothing was sent.';
  notice.hidden = false;
}, true);
