import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { lstat, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = path.resolve(process.argv[2] || '../recent-review');
const content = path.join(root, 'content/eidova');
const catalogPath = path.join(content, 'index.json');
const reviewCatalog = JSON.parse(await readFile(path.join(source, 'catalog.json'), 'utf8'));
assert.equal(reviewCatalog.entries.filter(entry => entry.collection === 'recent').length, 165, 'Expected all 165 Recent designs.');
const mimeTypes = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.ttf':'font/ttf','.otf':'font/otf'};
const omitted = /^(?:original|reference|review[-.]|verified[-.]|check[-.]|build\.)/i;
const sourceLicenses = new Set(['MIT', 'Apache-2.0', 'OFL-1.1', 'CC-BY-4.0']);
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
function safeRelative(value) {
  assert.ok(typeof value === 'string' && !/[\\:\x00-\x1f]/.test(value) && !value.split('/').some(part => !part || part === '.' || part === '..'), `Unsafe path: ${value}`);
  return value;
}
async function filesIn(directory, prefix = '') {
  const result = [];
  for (const item of await readdir(directory, {withFileTypes:true})) {
    const relative = safeRelative(path.posix.join(prefix, item.name));
    if (omitted.test(item.name) || ['source','vendor','node_modules'].includes(item.name)) continue;
    if (item.isDirectory()) result.push(...await filesIn(path.join(directory,item.name),relative));
    else if (item.isFile() && (mimeTypes[path.extname(item.name).toLowerCase()] || /^licen[sc]e(?:\.|$)/i.test(item.name))) result.push(relative);
  }
  return result.sort();
}
function markdown(entry, analysis) {
  const list = value => Array.isArray(value) ? value.join(', ') : value && typeof value === 'object' ? Object.entries(value).map(([name,detail]) => `${name}: ${Array.isArray(detail) ? detail.join(', ') : detail}`).join('; ') : String(value || 'Not recorded.');
  const palette = Array.isArray(analysis.palette) ? analysis.palette.join(', ') : typeof analysis.palette === 'string' ? analysis.palette : Object.entries(analysis.palette || {}).map(([name,value]) => `${name} ${value}`).join('; ');
  const composition = analysis.spacingLayout || analysis.composition || analysis.layout;
  const responsive = analysis.motionResponsive || [analysis.motion, analysis.responsive, analysis.interactions].filter(Boolean);
  const art = analysis.artTreatment || analysis.colorAndTexture || analysis.signatureArt;
  return `# ${entry.title}\n\n${analysis.visualIdentity || entry.description}\n\n## Design direction\n\n- Palette: ${palette || 'See CSS declarations in the preview.'}\n- Typography: ${list(analysis.typography)}\n- Spacing and composition: ${list(composition)}\n- Artwork and surfaces: ${list(art)}\n- Interaction and responsive behavior: ${list(responsive)}\n\n## Reuse\n\n${analysis.reuse || 'Preserve the visible hierarchy and spacing; replace sample content and brand details with approved project material.'}\n\nThe complete runnable reconstruction is in \`index.html\` and its listed companion files. This guide documents the reconstruction's implemented styles; it does not claim to be the original creator's source.\n`;
}
function fallbackAnalysis(entry, metadata, html, styles) {
  const variables = [...styles.matchAll(/--([\w-]+)\s*:\s*(#[\da-f]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\))/gi)].slice(0,16);
  const palette = Object.fromEntries(variables.map(([,name,value]) => [name,value]));
  const fonts = [...styles.matchAll(/font-family\s*:\s*([^;}]+)/gi)].map(([,value])=>value.trim()).slice(0,3);
  const interactions = Array.isArray(metadata.interactions) ? metadata.interactions.join(' ') : '';
  return {
    visualIdentity:metadata.scope || entry.description,
    palette,
    typography:fonts.length ? `The preview CSS uses ${fonts.join('; ')}.` : 'Typography follows the font declarations in the preview CSS.',
    spacingLayout:'Preserve the preview’s implemented content widths, section spacing, and alignment when adapting it.',
    artTreatment:metadata.scope || 'Follow the preview’s original layout and visual treatment.',
    motionResponsive:interactions || `Keep the interactive behavior in ${html.match(/<script[^>]+src=["']([^"']+)/i)?.[1] || 'the preview script'} and retain its existing responsive CSS rules.`,
    reuse:'Replace sample content and brand identifiers with approved project material; preserve the composition, spacing, and working interactions.'
  };
}
const licenseText = `MIT License\n\nCopyright (c) 2026 Eidova contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n`;
const index = JSON.parse(await readFile(catalogPath, 'utf8'));
const existing = new Map(index.entries.map(entry => [`${entry.kind}/${entry.id}`,entry]));
const independentIds = new Set(index.entries.filter(entry => entry.origin === 'independent-rebuild').map(entry => entry.id));
const curatedIds = new Set(index.entries.filter(entry => entry.curated).map(entry => entry.id));
const imported = [];
for (const entry of reviewCatalog.entries.filter(item => item.collection === 'recent')) {
  if (curatedIds.has(`recent-${entry.id}`)) { imported.push(existing.get(`design-templates/recent-${entry.id}`)); continue; }
  if (entry.source?.status === 'license-required') continue;
  const folder = path.join(source,'previews',entry.id);
  let metadata;
  try { metadata = JSON.parse(await readFile(path.join(folder,'preview.json'),'utf8')); }
  catch (error) { if (error.code === 'ENOENT') continue; throw error; }
  if (!['reconstructed','source-adapted'].includes(metadata.status)) continue;
  if (/no redistribution|reference review only|not verified/i.test(metadata.license || metadata.licenseScope || '')) continue;
  if (metadata.license && !sourceLicenses.has(metadata.license)) continue;
  const relativeFiles = await filesIn(folder);
  if (!relativeFiles.includes('index.html')) continue;
  if (metadata.license && metadata.license !== 'MIT' && !relativeFiles.includes('LICENSE')) continue;
  const html = await readFile(path.join(folder,'index.html'),'utf8');
  const styles = relativeFiles.filter(file=>/\.css$/i.test(file)).map(async file=>readFile(path.join(folder,file),'utf8'));
  const analysis = metadata.designAnalysis || fallbackAnalysis(entry,metadata,html,(await Promise.all(styles)).join('\n'));
  const sourcePath = `design-templates/recent-${entry.id}`;
  const files = [];
  for (const relative of relativeFiles) {
    const bytes = await readFile(path.join(folder,relative));
    assert.ok(bytes.length <= 16 * 1024 * 1024, `Oversize file ${entry.id}/${relative}`);
    const extension = path.extname(relative).toLowerCase();
    files.push({path:relative,bytes:bytes.length,sha256:sha256(bytes),binary:['.png','.jpg','.jpeg','.webp','.woff2','.ttf','.otf'].includes(extension),mimeType:mimeTypes[extension] || 'text/plain'});
  }
  const license = relativeFiles.includes('LICENSE')
    ? await readFile(path.join(folder, 'LICENSE'))
    : Buffer.from(licenseText);
  if (!relativeFiles.includes('LICENSE')) files.push({path:'LICENSE',bytes:license.length,sha256:sha256(license),binary:false,mimeType:'text/plain'});
  const guide = Buffer.from(markdown(entry,analysis));
  files.push({path:'DESIGN.md',bytes:guide.length,sha256:sha256(guide),binary:false,mimeType:'text/markdown'});
  const skill = Buffer.from(`---\nname: recent-${entry.id}\ndescription: "Adapt this runnable website reconstruction: ${entry.title}."\nod:\n  mode: prototype\n  surface: web\n  preview:\n    type: html\n    entry: index.html\n---\n\n# ${entry.title}\n\nRead \`DESIGN.md\` for the visual direction, design analysis and adaptation guidance. The runnable reconstruction is \`index.html\`; inspect its companion CSS, scripts and assets in the manifest.\n\nThis is an independent reconstruction of the public reference, not its original source. Replace sample content and brand identifiers before reuse. See \`preview.json\` for attribution, implementation scope and known differences.\n`);
  files.push({path:'SKILL.md',bytes:skill.length,sha256:sha256(skill),binary:false,mimeType:'text/markdown'});
  const urls = [entry.recentUrl, entry.sourceUrl, ...(entry.liveUrls || [])].filter(Boolean);
  const item = {kind:'design-templates',id:`recent-${entry.id}`,sourcePath,name:`${entry.title} reconstruction`,description:metadata.scope || entry.description,category:'Website reconstructions',license:metadata.license || 'MIT',entrypoint:'SKILL.md',repository:'https://github.com/pranav256/eidova-mcp',revision:'main',sourceUrl:`https://github.com/pranav256/eidova-mcp/tree/main/${sourcePath}`,preview:{type:'html',path:'index.html'},attributionUris:[...new Set(urls)],licensePaths:[`${sourcePath}/LICENSE`],files};
  const target = path.join(content,sourcePath);
  await mkdir(target,{recursive:true});
  for (const relative of relativeFiles) {
    const output = path.join(target,relative);
    await mkdir(path.dirname(output),{recursive:true});
    await writeFile(output,await readFile(path.join(folder,relative)));
  }
  if (!relativeFiles.includes('LICENSE')) await writeFile(path.join(target,'LICENSE'),license);
  await writeFile(path.join(target,'DESIGN.md'),guide);
  await writeFile(path.join(target,'SKILL.md'),skill);
  imported.push(item);
  existing.set(`design-templates/recent-${entry.id}`,item);
}
const importedIds = new Set(imported.map(item => item.id));
const stalePaths = index.entries
  .filter(entry => entry.id.startsWith('recent-') && !importedIds.has(entry.id) && !independentIds.has(entry.id) && !curatedIds.has(entry.id))
  .map(entry => entry.sourcePath ?? `design-templates/${entry.id}`);
for (const id of stalePaths.map(sourcePath => path.posix.basename(sourcePath))) existing.delete(`design-templates/${id}`);
const all = [...existing.values()].sort((a,b)=>a.kind.localeCompare(b.kind)||a.id.localeCompare(b.id));
await writeFile(catalogPath,JSON.stringify({...index,entries:all},null,2)+'\n');
for (const stalePath of stalePaths) await rm(path.join(content, stalePath.replaceAll('/', path.sep)), { recursive: true, force: true });
console.log(JSON.stringify({imported:imported.length,restricted:reviewCatalog.entries.filter(entry=>entry.collection==='recent').length-imported.length,alreadyBundled:all.filter(entry=>entry.id.startsWith('recent-')).length}));
