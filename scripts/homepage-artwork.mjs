import { createHash } from 'node:crypto';
import { lstat, realpath, unlink } from 'node:fs/promises';
import path from 'node:path';

export const homepagePath = 'plugins/_official/examples/open-design-homepage';
export const mainChunkPath = 'assets/_next/static/chunks/7758f29a8aeb1c60.js';
export const dataChunkPath = 'assets/_next/static/chunks/d59f7a97fb1c563f.js';
export const chromeChunkPath = 'assets/_next/static/chunks/1ed7a178f7acd3df.js';
export const posterPath = 'example.png';
export const placeholderPath = 'assets/work/reference-placeholder.svg';
export const adaptationDescription = 'A modified homepage reference from OpenDesign, retaining the original Next.js / React Three Fiber canvas, sticker collage, custom fonts, cursor parallax and scroll-driven motion. This Eidova adaptation removes the former identity artwork, including the hero and footer models, cursor mesh, signature paths, about image and branded work screenshots. Original neutral thumbnails replace the removed screenshots. It is an adapted interactive reference, not a pixel-faithful mirror of the upstream homepage.';
export const removedArtworkPaths = [
  'assets/model/hello.gltf',
  'assets/model/cnt.gltf',
  'assets/model/cursor.glb',
  'assets/img/m3.png',
  'assets/work/ali01.webp',
  'assets/work/ali02.webp',
  'assets/work/ds01.webp',
  'assets/work/ds02.webp',
  'assets/work/reunimos01.webp',
  'assets/work/reunimos02.webp',
  'assets/work/inspire_mono_01.webp',
  'assets/work/inspire_mono_02.webp',
];

const placeholder = '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="#e7e8ea"/><rect x="80" y="80" width="1040" height="640" rx="12" fill="#f6f6f6" stroke="#c4c6ca" stroke-width="2"/><path d="M80 160h1040M340 160v560" fill="none" stroke="#c4c6ca" stroke-width="2"/><g fill="#d4d6d9"><rect x="120" y="204" width="160" height="12"/><rect x="120" y="244" width="120" height="12"/><rect x="120" y="284" width="140" height="12"/><rect x="390" y="214" width="300" height="24"/><rect x="390" y="264" width="620" height="10"/><rect x="390" y="292" width="540" height="10"/><rect x="390" y="356" width="300" height="268"/><rect x="730" y="356" width="300" height="268"/></g></svg>\n';

const sourceHashes = {
  [mainChunkPath]: new Set(['bd6692588c1447d2f549fee6a4f7080e9e1d3434ac388447d91adbc4773daa02']),
  [dataChunkPath]: new Set(['8fdfaa7023b080ba140718189ee1a60fee802f2e0aaa530db73b089ac04aa069']),
  [chromeChunkPath]: new Set(['43f1d2497157bc9ecdaecabc2831504ab25654acd8f6882f217e0325dd9f3810']),
  'example.html': new Set(['dfc86141bc036cf8d463ee14b6989ec302b291689a3cf4d6755cc540416bbc6b']),
};
const adaptedSourceHashes = {
  [mainChunkPath]: 'fdf77bfb67f9305d18f261fa89186ef9e5137677581c055920012b9801f373a5',
  [dataChunkPath]: 'b10eea81b3d2f326b401b48d32923a0e265652d206249cda9d47db5a8e1ceb2a',
  [chromeChunkPath]: 'cb48f9609c8452abc595fbb68368ee158fe55dc2f1b0c150212514d050aab38f',
  'example.html': '25402b15810c3a015358761aaacbb81abe4c3ee9494314514f4a20612378d176',
};

const upstreamSource = 'https://github.com/nexu-io/open-design/tree/b4ec310921f49ae512de1f0a1f3a4e7ce3d05f2f/plugins/_official/examples/open-design-homepage';
const upstreamLicense = 'https://github.com/nexu-io/open-design/blob/b4ec310921f49ae512de1f0a1f3a4e7ce3d05f2f/LICENSE';
const heroBefore = 'OpenDesign turns coding agents into a design engine across ';
const heroAfter = 'Reference studio explores typography, layout and motion across ';
const aboutBefore = 'OpenDesign reads your brand from a DESIGN.md and ships real HTML/CSS artifacts that any coding agent can build.';
const aboutAfter = 'Study a canvas-driven page with expressive type, layered images, cursor parallax and a scroll-led work index.';

function neutralPresentation(main, data, chrome, html) {
  main = replaceExact(main, heroBefore, heroAfter, 1, 'Client hero copy');
  main = replaceExact(main, ' brand systems — prototypes, decks, dashboards, and motion, generated locally.', ' reference studies — composition, typography, image layers and scroll effects.', 1, 'Client hero ending');
  main = replaceExact(main, aboutBefore, aboutAfter, 1, 'Client about copy');
  main = replaceExact(main, '"Built by"', '"Original source by"', 1, 'Client attribution');
  main = replaceExact(main, '", — runs locally, plugging into"', '", adapted to study"', 1, 'Client attribution ending');
  main = replaceExact(main, 'children:"Claude Code"', 'children:"layout"', 1, 'Client reference link');
  main = replaceExact(main, 'children:"Cursor"', 'children:"motion"', 1, 'Client motion link');
  main = replaceExact(main, '", and 20+ agents."', '" and interaction."', 1, 'Client interaction copy');
  main = replaceExact(main, 'https://open-design.ai/', upstreamSource, 2, 'Client source links');
  data = replaceExact(data, 'name:"OpenDesign 0.10"', 'name:"Reference studio"', 1, 'Work study title');
  data = replaceExact(data, 'https://open-design.ai/', upstreamSource, 1, 'Work source link');
  chrome = replaceExact(chrome, 'text:"open design"', 'text:"design reference"', 1, 'Masthead');
  chrome = replaceExact(chrome, '(0,e.jsx)(c.default,{text:"-ai",startDelayMs:300,scrambleColors:!1})', 'null', 1, 'Masthead suffix');
  chrome = replaceExact(chrome, 'mailto:hi@open-design.ai', upstreamSource, 1, 'Footer source link');
  chrome = replaceExact(chrome, 'text:"hi@open-design.ai"', 'text:"Original source"', 1, 'Footer source label');
  chrome = replaceExact(chrome, 'https://x.com/OpenDesignHQ', upstreamLicense, 1, 'Footer license link');
  chrome = replaceExact(chrome, 'label:"Twitter/X"', 'label:"License"', 1, 'Footer license label');
  chrome = replaceExact(chrome, 'https://discord.gg/mHAjSMV6gz', upstreamSource, 1, 'Footer reference link');
  chrome = replaceExact(chrome, 'label:"Discord"', 'label:"Reference"', 1, 'Footer reference label');
  chrome = replaceExact(chrome, 'let ti=e=>{(O(!1),"/"===t)?g.scrollEnv.lenisScrollTo(e,{lerp:.1})', 'let ti=e=>{(O(!1),"/"===t||t.endsWith("/example.html"))?g.scrollEnv.lenisScrollTo(e,{lerp:.1})', 1, 'Nested preview section navigation');
  html = replaceExact(html, '>open design<', '>design reference<', 1, 'Server masthead');
  html = replaceExact(html, '<span style="opacity:0"><span>-ai</span></span>', '', 1, 'Server masthead suffix');
  html = replaceExact(html, 'OPENDESIGN©2026', 'DESIGN REFERENCE', 2, 'Server and Flight title');
  html = replaceExact(html, 'Digital Product Designer &amp; Builder © 2026', 'Adapted interactive design reference', 1, 'Server description');
  html = replaceExact(html, 'Digital Product Designer \\u0026 Builder © 2026', 'Adapted interactive design reference', 1, 'Flight description');
  html = replaceExact(html, heroBefore, heroAfter, 1, 'Server hero copy');
  html = replaceExact(html, ' brand systems — prototypes, decks, dashboards, and motion, generated locally.', ' reference studies — composition, typography, image layers and scroll effects.', 1, 'Server hero ending');
  html = replaceExact(html, aboutBefore, aboutAfter, 1, 'Server about copy');
  html = replaceExact(html, 'OpenDesign 0.10', 'Reference studio', 2, 'Server work study title');
  html = replaceExact(html, '>Built by<!-- -->', '>Original source by<!-- -->', 1, 'Server attribution');
  html = replaceExact(html, ', — runs locally, plugging into<!-- -->', ', adapted to study<!-- -->', 1, 'Server attribution ending');
  html = replaceExact(html, '>Claude Code</a>', '>layout</a>', 1, 'Server reference label');
  html = replaceExact(html, '>Cursor</a>', '>motion</a>', 1, 'Server motion label');
  html = replaceExact(html, ', and 20+ agents.</span>', ' and interaction.</span>', 1, 'Server interaction copy');
  html = replaceExact(html, 'https://open-design.ai/', upstreamSource, 3, 'Server source links');
  html = replaceExact(html, 'mailto:hi@open-design.ai', upstreamSource, 1, 'Server footer source link');
  html = replaceExact(html, '>hi@open-design.ai<', '>Original source<', 1, 'Server footer source label');
  html = replaceExact(html, 'https://x.com/OpenDesignHQ', upstreamLicense, 1, 'Server license link');
  html = replaceExact(html, '>Twitter/X<', '>License<', 1, 'Server license label');
  html = replaceExact(html, 'href="https://discord.gg/mHAjSMV6gz"><span style="opacity:0"><span>Discord', 'href="' + upstreamSource + '"><span style="opacity:0"><span>Reference', 1, 'Server footer reference');
  return { main, data, chrome, html };
}

function digest(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function requireText(files, file) {
  const value = files.get(file);
  if (!Buffer.isBuffer(value)) throw new Error('Missing homepage source: ' + file);
  return value.toString('utf8');
}

function replaceExact(text, needle, replacement, count, label) {
  const actual = text.split(needle).length - 1;
  if (actual !== count) throw new Error(label + ': expected ' + count + ' occurrences, got ' + actual);
  return text.split(needle).join(replacement);
}

function removeSpan(text, start, end, label) {
  const from = text.indexOf(start);
  const to = text.indexOf(end, from + start.length);
  if (from < 0 || to < 0 || text.indexOf(start, from + 1) >= 0 || text.indexOf(end, to + 1) >= 0) {
    throw new Error('Unknown homepage ' + label + ' boundary');
  }
  return text.slice(0, from) + text.slice(to);
}

function assertSanitized(files) {
  for (const [file, expected] of Object.entries(adaptedSourceHashes)) {
    requireText(files, file);
    if (digest(files.get(file)) !== expected) throw new Error('Unsupported adapted homepage source version: ' + file);
  }
  for (const file of removedArtworkPaths) {
    if (files.has(file)) throw new Error('Obsolete homepage artwork remains: ' + file);
  }
  const main = requireText(files, mainChunkPath);
  const html = requireText(files, 'example.html');
  const data = requireText(files, dataChunkPath);
  const chrome = requireText(files, chromeChunkPath);
  for (const needle of ['assets/model/', 'assets/img/m3.png', 'svg-sign', 'M25.9 39.95L20.93']) {
    if (main.includes(needle) || html.includes(needle)) throw new Error('Obsolete homepage source remains: ' + needle);
  }
  if (!main.includes('c$=[];')) throw new Error('Homepage readiness still waits for removed models');
  for (const text of [main, data, chrome, html]) {
    for (const needle of ['OPENDESIGN©2026', heroBefore, aboutBefore, 'OpenDesign 0.10', 'hi@open-design.ai', 'https://x.com/OpenDesignHQ']) {
      if (text.includes(needle)) throw new Error('Obsolete homepage presentation remains: ' + needle);
    }
  }
  if (!html.includes('<title>DESIGN REFERENCE</title>') || !chrome.includes('text:"design reference"')) {
    throw new Error('Unknown neutral homepage presentation');
  }
  if (!chrome.includes('"/"===t||t.endsWith("/example.html")')) throw new Error('Homepage section navigation omits nested previews');
  for (const file of removedArtworkPaths.filter(file => file.startsWith('assets/work/'))) {
    if (data.includes(file)) throw new Error('Obsolete homepage work image remains: ' + file);
  }
  if (!files.get(placeholderPath)?.equals(Buffer.from(placeholder))) throw new Error('Unknown homepage placeholder source');
  const manifest = JSON.parse(requireText(files, 'open-design.json'));
  if (manifest.description !== adaptationDescription) throw new Error('Homepage adaptation is not accurately described');
  for (const file of removedArtworkPaths) {
    if (manifest.od.context.assets.includes('./' + file)) throw new Error('Obsolete homepage asset declaration remains: ' + file);
  }
}

function updateManifest(text, posterPresent) {
  const manifest = JSON.parse(text);
  if (manifest.name !== 'example-open-design-homepage' || manifest.license !== 'MIT' || manifest.author?.name !== 'OpenDesign') {
    throw new Error('Unknown homepage identity or attribution contract');
  }
  manifest.description = adaptationDescription;
  manifest.description_i18n = {
    ...manifest.description_i18n,
    en: adaptationDescription,
    'zh-CN': '源自 OpenDesign 的修改版主页参考，保留原有 Next.js / React Three Fiber 画布、贴纸拼贴、本地字体、光标视差和滚动动效。Eidova 改编版移除了旧身份图形、首屏及页脚模型、光标网格、签名字形、关于图像和带旧品牌的作品截图，并以原创中性缩略图替代相关截图。这是经过改编的交互参考，不是上游主页的像素级镜像。',
  };
  manifest.od.useCase.query.en = 'Study an adapted Next.js / React Three Fiber marketing page with a sticker collage, custom fonts, cursor parallax and scroll-driven motion. Former identity artwork is removed and the affected work images use original neutral placeholders.';
  if ('zh-CN' in manifest.od.useCase.query) {
    manifest.od.useCase.query['zh-CN'] = '研究经过改编的 Next.js / React Three Fiber 营销页面：贴纸拼贴、本地字体、光标视差和滚动动效。旧身份图形已移除，相关作品图像使用原创中性占位图。';
  }
  manifest.od.context.assets = manifest.od.context.assets.filter(file => !removedArtworkPaths.includes(file.replace(/^\.\//, '')) && file !== './example.webp');
  if (!manifest.od.context.assets.includes('./' + placeholderPath)) manifest.od.context.assets.push('./' + placeholderPath);
  if (posterPresent) {
    manifest.od.preview.poster = './' + posterPath;
    manifest.od.preview.galleryPosterOnly = true;
    manifest.od.context.assets = manifest.od.context.assets.filter(file => file !== './' + posterPath);
    manifest.od.context.assets.push('./' + posterPath);
  } else {
    delete manifest.od.preview.poster;
    delete manifest.od.preview.galleryPosterOnly;
  }
  return JSON.stringify(manifest, null, 2) + '\n';
}

function updateSkill(text) {
  const loaderStart = text.indexOf('The exported Turbopack loader');
  const loaderEnd = text.indexOf('## Using it');
  if (loaderStart < 0 || loaderEnd <= loaderStart) throw new Error('Unknown homepage source guidance');
  const guidance = text.slice(loaderStart, loaderEnd).trimEnd();
  return [
    '---',
    'name: open-design-homepage',
    'title: OpenDesign Homepage',
    'description: Modified interactive homepage reference from OpenDesign with former identity artwork removed; retains the original canvas, sticker collage, fonts, cursor parallax and scroll motion.',
    'license: MIT',
    '---',
    '',
    '# OpenDesign Homepage',
    '',
    'This is an Eidova adaptation of the [OpenDesign homepage source](https://github.com/nexu-io/open-design/tree/b4ec310921f49ae512de1f0a1f3a4e7ce3d05f2f/plugins/_official/examples/open-design-homepage). Original authorship remains OpenDesign / nexu-io under the bundled MIT notice. The source name and coordinates identify its provenance; this modified page is not an unchanged upstream mirror.',
    '',
    '## Retained behavior',
    '',
    '- The original Next.js / React Three Fiber canvas, cursor parallax, sticker collage, work grid and scroll-driven motion remain.',
    '- The original custom fonts, theme toggle, optional ambient soundtrack, clock and cursor-coordinate controls remain.',
    '- Assets load relative to the entry file for nested, sandboxed previews.',
    '',
    '## Artwork adaptation',
    '',
    'The former hero and footer models, cursor mesh, animated signature paths, about image and four branded work screenshots were removed. A locally authored neutral SVG replaces the affected work images and their hover images. The readiness list no longer waits for deleted models. The original brand screenshot poster must not be reused; any poster supplied with this adaptation is captured from the adapted page.',
    '',
    '## Preview compatibility',
    '',
    guidance,
    '',
    '## Using it',
    '',
    'Open `example.html` in the preview to study the retained layout and interactions. The source metadata, upstream URL and original notices identify the original author. Preserve those notices when adapting the remaining code. The removed identity artwork is not part of this bundle.',
    '',
  ].join('\n');
}

export function transformHomepageArtwork(input, { poster } = {}) {
  if (!(input instanceof Map)) throw new TypeError('Homepage input must be a Map of relative paths to Buffer values');
  if (poster !== undefined && !Buffer.isBuffer(poster)) throw new TypeError('Homepage poster must be a Buffer');
  if (poster !== undefined && digest(poster) === '143d18a00bcf4dc8db619fad790260c812eda63f505bd6f4eb7dcde630f3fd02') {
    throw new Error('The former branded homepage poster cannot be reused');
  }
  if (poster !== undefined && !poster.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    throw new Error('Homepage poster must contain captured PNG bytes');
  }
  const files = new Map(input);
  const manifestText = requireText(files, 'open-design.json');
  if (JSON.parse(manifestText).description === adaptationDescription) {
    assertSanitized(files);
    if (poster !== undefined && !files.get(posterPath)?.equals(poster)) {
      files.set(posterPath, poster);
      files.set('open-design.json', Buffer.from(updateManifest(manifestText, true)));
    }
    return files;
  }
  for (const [file, allowed] of Object.entries(sourceHashes)) {
    requireText(files, file);
    const actual = digest(files.get(file));
    if (!allowed.has(actual)) throw new Error('Unsupported homepage source version: ' + file + ' sha256=' + actual);
  }
  let main = requireText(files, mainChunkPath);
  const models = main.match(/\(0,s\.jsx\)\(cp,\{model:"assets\/model\/(?:hello\.gltf|cursor\.glb|cnt\.gltf)"[\s\S]*?\}\),/g) ?? [];
  if (models.length !== 3) throw new Error('Unknown homepage model mounts: ' + models.length);
  for (const model of models) main = replaceExact(main, model, '', 1, 'Model mount');
  main = replaceExact(main, 'c$=["hello","h_star","cnt"];', 'c$=[];', 1, 'Model readiness');
  main = replaceExact(main, 'y&&b&&(0,s.jsx)(cC,{targetRef:y,getTargetRect:()=>B("hyper-space"),scaleSpinDegrees:180}),', '', 1, 'Hover cursor mount');
  main = removeSpan(main, 'function cx({model:e="assets/model/cursor.glb"', 'function cB(', 'cursor component');
  main = replaceExact(main, '{key:"about",imageUrl:"./assets/img/m3.png",targetRef:f},...', '...', 1, 'About image layer');
  main = replaceExact(main, '(0,s.jsx)(fy,{className:"-top-1/32 -left-1/12 absolute w-3/4 pointer-events-none"}),', '', 1, 'Signature mount');
  main = removeSpan(main, 'let fA=[{order:0,d:"M25.9 39.95', 'function fb(', 'signature geometry and component');
  let data = requireText(files, dataChunkPath);
  for (const file of removedArtworkPaths.filter(file => file.startsWith('assets/work/'))) {
    data = replaceExact(data, './' + file, './' + placeholderPath, 1, 'Work image ' + file);
  }
  let html = requireText(files, 'example.html');
  const signatures = html.match(/<svg\b[^>]*\bclass="svg-sign\b[\s\S]*?<\/svg>/g) ?? [];
  if (signatures.length !== 1) throw new Error('Unknown homepage server signature count: ' + signatures.length);
  html = replaceExact(html, signatures[0], '', 1, 'Server signature');
  const signatureStyles = html.match(/<style>\s*\.svg-sign__path[\s\S]*?<\/style>/g) ?? [];
  if (signatureStyles.length !== 1) throw new Error('Unknown homepage signature style count: ' + signatureStyles.length);
  html = replaceExact(html, signatureStyles[0], '', 1, 'Server signature style');
  const neutral = neutralPresentation(main, data, requireText(files, chromeChunkPath), html);
  files.set(mainChunkPath, Buffer.from(neutral.main));
  files.set(dataChunkPath, Buffer.from(neutral.data));
  files.set(chromeChunkPath, Buffer.from(neutral.chrome));
  files.set('example.html', Buffer.from(neutral.html));
  files.set('SKILL.md', Buffer.from(updateSkill(requireText(files, 'SKILL.md'))));
  for (const file of removedArtworkPaths) files.delete(file);
  files.delete('example.webp');
  files.set(placeholderPath, Buffer.from(placeholder));
  if (poster !== undefined) files.set(posterPath, poster);
  files.set('open-design.json', Buffer.from(updateManifest(manifestText, poster !== undefined)));
  assertSanitized(files);
  return files;
}

export async function removeStaleHomepageArtwork(destination) {
  let root;
  try { root = await realpath(destination); }
  catch (error) { if (error.code === 'ENOENT') return 0; throw error; }
  const stale = [];
  for (const file of [...removedArtworkPaths, 'example.webp']) {
    const target = path.resolve(root, homepagePath, file);
    if (!target.startsWith(root + path.sep)) throw new Error('Homepage artwork path escaped the bundle');
    let info;
    try { info = await lstat(target); }
    catch (error) { if (error.code === 'ENOENT') continue; throw error; }
    const parent = await realpath(path.dirname(target));
    if (!parent.startsWith(root + path.sep) || !info.isFile()) throw new Error('Unexpected homepage artwork path: ' + target);
    stale.push(target);
  }
  for (const target of stale) await unlink(target);
  return stale.length;
}
