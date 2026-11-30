import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { lstat, readFile, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../content/eidova/', import.meta.url));
export const sha256Hex = bytes => createHash('sha256').update(bytes).digest('hex');
const sourcePath = entry => entry.sourcePath ?? `${entry.kind}/${entry.id}`;
function diskPath(relative) {
  assert.ok(!/[\\:\x00-\x1f]/.test(relative) && !relative.split('/').some(part => !part || part === '.' || part === '..'));
  const resolved = path.resolve(root, relative);
  assert.ok(resolved.startsWith(root), 'Resource paths must stay inside the bundle.');
  return resolved;
}

export async function preserveLocalResources(entries, previous) {
  const local = previous.filter(entry => entry.repository || String(entry.id).startsWith('recent-') || String(entry.sourcePath).startsWith('design-templates/recent-'));
  const identities = new Set(entries.map(entry => `${entry.kind}/${entry.id}`));
  for (const entry of local) {
    assert.equal(entry.repository, 'https://github.com/pranav256/eidova-mcp', 'Review the local resource repository.');
    assert.equal(entry.kind, 'design-templates');
    assert.match(entry.id, /^recent-[a-z0-9]{7}$/);
    assert.equal(entry.sourcePath, `design-templates/${entry.id}`);
    const identity = `${entry.kind}/${entry.id}`;
    assert.ok(!identities.has(identity), `Duplicate resource: ${identity}`);
    identities.add(identity);
    assert.ok(Array.isArray(entry.files) && entry.files.length > 0 && entry.files.length <= 500);
    assert.equal(new Set(entry.files.map(file => file.path)).size, entry.files.length);
    assert.ok(entry.files.some(file => file.path === entry.entrypoint), `Missing local entrypoint: ${identity}`);
    for (const file of entry.files) {
      diskPath(`${entry.sourcePath}/${file.path}`);
      assert.ok(Number.isInteger(file.bytes) && file.bytes >= 0 && file.bytes <= 16 * 1024 * 1024);
      assert.match(file.sha256, /^[a-f0-9]{64}$/);
      const current = diskPath(file.storagePath ?? `${entry.sourcePath}/${file.path}`);
      assert.ok((await lstat(current)).isFile(), `Only regular local files: ${current}`);
      const bytes = await readFile(current);
      assert.equal(bytes.length, file.bytes, `Integrity: ${current}`);
      assert.equal(sha256Hex(bytes), file.sha256, `Integrity: ${current}`);
    }
  }
  return [...entries, ...local];
}

const sentences = new Intl.Segmenter('en', {granularity:'sentence'});
function concisePurpose(text, limit = 1) {
  const plain = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*_]/g, '').replace(/\bUI\b/g, 'interface').replace(/,(?=\p{L})/gu, ', ').replace(/\s+/g, ' ').trim();
  const parts = [...sentences.segment(plain)].map(part => part.segment.trim());
  return parts.slice(0, limit).join(' ').length <= 320 ? parts.slice(0, limit).join(' ') : parts[0];
}

async function resourcePurpose(entry) {
  const referencePurposes = {
    'templates/deck-framework':'Build an HTML slide deck with an editable theme, a scaled slide stage and keyboard navigation.',
    'templates/kami-deck':'Build paper-style HTML slide decks with warm parchment surfaces and ink-blue accents.',
    'templates/otd-operations-brief':'Create an on-time-delivery or supplier-performance brief with KPI comparisons and an account breakdown.',
    'catalogs/plugin-previews':'Look up preview videos, poster images and timings used by the plugin catalog.',
    'catalogs/video-attributions':'Find sources, licenses and attribution notices for the bundled HyperFrames video templates.',
    'skills/motion-lab':'Choose and adapt motion effects for a webpage or component, with HTML, CSS and JavaScript examples.',
    'skills/web-clone':'Recreate a website from its source, structure and interactions, then replace its content for your project.',
  };
  const reference = referencePurposes[`${entry.kind}/${entry.id}`];
  if (reference) return reference;
  if (!/^Bundled\b/i.test(entry.description)) return concisePurpose(entry.description, entry.kind === 'skills' || entry.category === 'design systems' ? 2 : 1);
  const document = entry.files.find(file => !file.binary && /(?:^|\/)(?:DESIGN|README|SKILL)\.md$/i.test(file.path));
  if (document) {
    const text = await readFile(diskPath(document.storagePath ?? `${sourcePath(entry)}/${document.path}`), 'utf8');
    const opening = text.replace(/^---\r?\n[\s\S]*?\r?\n---\s*\r?\n/, '').split(/\r?\n##?\s/)[0];
    const prose = opening.split(/\r?\n\s*\r?\n/).map(block => block.split(/\r?\n/)
      .filter(line => !/^\s*(?:#{1,6}\s|---+$|>\s*(?:Category|Family|Style|Source|License):)/i.test(line))
      .map(line => line.replace(/^>\s?/, '')).join(' ').trim()).find(block => block && !/^(?:[-*]\s|\||```)/.test(block));
    if (prose) return concisePurpose(prose, 2);
  }
  if (entry.kind === 'design-systems') return `Use ${entry.name}'s design tokens and component examples for ${entry.category.toLowerCase()} interfaces.`;
  return `Use the ${entry.name} ${entry.category.toLowerCase()} reference and its original project files.`;
}

export async function websiteResourceCatalog(entries) {
  return {entries:await Promise.all(entries.map(async entry => {
    const {kind,id,name,description,category,license,entrypoint,preview,files} = entry;
    return {kind,id,name,description,purpose:await resourcePurpose(entry),category,license,entrypoint,...preview?{preview,previewFingerprint:sha256Hex(JSON.stringify([preview.type,preview.path,files.filter(file=>!/\.(?:md|mdx)$/i.test(file.path)&&file.path!=='open-design.json').map(file=>[file.path,file.sha256]).sort((a,b)=>a[0].localeCompare(b[0]))]))}:{},fileCount:files.length};
  }))};
}

export async function curateResources(website) {
  const catalog = JSON.parse(await readFile(diskPath('index.json'), 'utf8'));
  const all = catalog.entries;
  const systems = new Map(all.filter(entry => entry.kind === 'design-systems').map(entry => [entry.id, entry]));
  const excluded = new Set(all.filter(entry => {
    if (entry.kind === 'skills' && ['ui-ux-pro-max','unslop'].includes(entry.id)) return true;
    if (entry.kind !== 'plugins' || !entry.id.startsWith('design-systems-')) return false;
    const system = systems.get(entry.id.slice('design-systems-'.length));
    const payload = entry.files.filter(file => !['README.md','open-design.json'].includes(file.path));
    return system && payload.length && payload.every(file => system.files.some(original => original.path === file.path && original.sha256 === file.sha256 && original.bytes === file.bytes));
  }));
  const entries = all.filter(entry => !excluded.has(entry));
  const local = new Set(await preserveLocalResources([], entries));
  assert.equal(entries.filter(entry => !local.has(entry)).length, 783, 'Keep the reviewed upstream package count.');
  const storage = new Map(), remove = new Map();
  for (const entry of all) for (const file of entry.files) {
    const logicalPath = `${sourcePath(entry)}/${file.path}`;
    const current = file.storagePath ?? logicalPath;
    const bytes = await readFile(diskPath(current));
    assert.equal(bytes.length, file.bytes);
    assert.equal(sha256Hex(bytes), file.sha256, `Integrity: ${current}`);
    if (excluded.has(entry)) { remove.set(current, file.bytes); continue; }
    const key = `${file.sha256}:${file.bytes}`;
    const retained = storage.get(key) ?? current;
    storage.set(key, retained);
    if (retained !== logicalPath) file.storagePath = retained;
    else delete file.storagePath;
    if (current !== retained) remove.set(current, file.bytes);
  }
  for (const retained of storage.values()) remove.delete(retained);
  await writeFile(diskPath('index.json'), JSON.stringify({...catalog,entries}, null, 2) + '\n');
  if (website) await writeFile(path.resolve(website,'src/resource-catalog.json'), JSON.stringify(await websiteResourceCatalog(entries), null, 2) + '\n');
  for (const relative of remove.keys()) await unlink(diskPath(relative));
  return {packages:entries.length,removedEntries:excluded.size,removedCopies:remove.size,savedBytes:[...remove.values()].reduce((sum,bytes) => sum + bytes, 0)};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) console.log(JSON.stringify(await curateResources(process.argv[2])));
