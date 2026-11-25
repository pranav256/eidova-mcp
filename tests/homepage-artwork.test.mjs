import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { lstat, mkdir, mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { Script, runInNewContext } from 'node:vm';
import {
  adaptationDescription, chromeChunkPath, dataChunkPath, homepagePath,
  mainChunkPath, placeholderPath, posterPath, removedArtworkPaths,
  removeStaleHomepageArtwork, transformHomepageArtwork,
} from '../scripts/homepage-artwork.mjs';

const poster = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl6bSIAAAAASUVORK5CYII=', 'base64');
const digest = bytes => createHash('sha256').update(bytes).digest('hex');

async function bundledHomepage() {
  const root = new URL('../content/eidova/', import.meta.url);
  const index = JSON.parse(await readFile(new URL('index.json', root), 'utf8'));
  const entry = index.entries.find(entry => entry.id === 'examples-open-design-homepage');
  assert.ok(entry, 'The original catalog entry must remain available.');
  const files = new Map();
  for (const file of entry.files) {
    files.set(file.path, await readFile(new URL(file.storagePath ?? `${entry.sourcePath}/${file.path}`, root)));
  }
  return files;
}

test('homepage adaptation removes former artwork while retaining runnable sources and attribution', async () => {
  const input = await bundledHomepage();
  const before = new Map([...input].map(([name, bytes]) => [name, digest(bytes)]));
  const originalMetadata = JSON.parse(input.get('open-design.json'));
  const output = transformHomepageArtwork(input, { poster });
  assert.notEqual(output, input);
  assert.deepEqual(new Map([...input].map(([name, bytes]) => [name, digest(bytes)])), before);
  for (const file of [...removedArtworkPaths, 'example.webp']) assert.equal(output.has(file), false, file);
  assert.deepEqual(output.get(posterPath), poster);
  const metadata = JSON.parse(output.get('open-design.json'));
  for (const key of ['name', 'title', 'title_i18n', 'author', 'license', 'homepage', '$schema', 'version', 'publishedAt']) {
    assert.deepEqual(metadata[key], originalMetadata[key], key);
  }
  assert.equal(metadata.description, adaptationDescription);
  assert.equal(metadata.od.preview.entry, './example.html');
  assert.equal(metadata.od.preview.poster, './' + posterPath);
  assert.equal(new Set(metadata.od.context.assets).size, metadata.od.context.assets.length);
  for (const file of metadata.od.context.assets) assert.ok(output.has(file.replace(/^\.\//, '')), file);
  for (const file of [mainChunkPath, dataChunkPath, chromeChunkPath]) new Script(output.get(file).toString('utf8'), { filename: file });
  const main = output.get(mainChunkPath).toString('utf8');
  assert.match(main, /sC\.Canvas/);
  assert.match(main, /parallaxEnabled/);
  assert.match(main, /onTextureReady/);
  assert.match(main, /c\$=\[\];/);
  assert.doesNotMatch(main, /assets\/model\/|assets\/img\/m3\.png|svg-sign|OpenDesign turns|OpenDesign reads/);
  assert.match(output.get(chromeChunkPath).toString('utf8'), /text:"design reference"/);
  assert.ok(output.get(chromeChunkPath).toString('utf8').includes('"/"===t||t.endsWith("/example.html")'));
  const html = output.get('example.html').toString('utf8');
  assert.match(html, /<title>DESIGN REFERENCE<\/title>/);
  assert.doesNotMatch(html, /OPENDESIGN©2026|svg-sign|hi@open-design\.ai/);
  assert.equal(output.get(dataChunkPath).toString('utf8').split('./' + placeholderPath).length - 1, 8);
  assert.match(output.get('SKILL.md').toString('utf8'), /Original authorship remains OpenDesign \/ nexu-io/);
  for (const [file, bytes] of input) {
    if (/^assets\/(?:sticker_img\/|fonts\/)/.test(file)) assert.deepEqual(output.get(file), bytes, file);
  }
});

test('homepage adaptation is byte-idempotent and accepts only explicit PNG poster bytes', async () => {
  const first = transformHomepageArtwork(await bundledHomepage(), { poster });
  const second = transformHomepageArtwork(first, { poster });
  assert.deepEqual(second, first);
  assert.deepEqual(transformHomepageArtwork(first), first, 'An existing clean poster is retained.');
  assert.throws(() => transformHomepageArtwork(first, { poster: Buffer.from('unreviewed image') }), /captured PNG/);
  assert.throws(() => transformHomepageArtwork(first, { poster: 'image.png' }), /Buffer/);
  const restoredArtwork = new Map(first);
  restoredArtwork.set('assets/model/hello.gltf', Buffer.from('{}'));
  assert.throws(() => transformHomepageArtwork(restoredArtwork, { poster }), /Obsolete homepage artwork remains/);
  const unknownAdaptation = new Map(first);
  unknownAdaptation.set(chromeChunkPath, Buffer.from(first.get(chromeChunkPath).toString('utf8') + '\n'));
  assert.throws(() => transformHomepageArtwork(unknownAdaptation, { poster }), /Unsupported adapted homepage source version/);
});

test('Work and Contact scroll inside nested previews and retain routing from sibling pages', async () => {
  const files = transformHomepageArtwork(await bundledHomepage(), { poster });
  const source = files.get(chromeChunkPath).toString('utf8');
  const body = source.match(/let ti=(e=>\{[\s\S]*?\});\(0,i\.useEffect\)/)?.[1];
  assert.ok(body, 'The section handler remains inspectable.');
  for (const pathname of ['/', '/example.html', '/api/resource-previews/plugins/examples-open-design-homepage/example.html']) {
    for (const section of ['#selected-work', '#contact']) {
      const calls = [];
      const handler = runInNewContext('(' + body + ')', {
        t: pathname, O: value => calls.push(['menu', value]),
        g: { scrollEnv: { lenisScrollTo: (target, options) => calls.push(['scroll', target, options.lerp]) } },
        sessionStorage: { setItem: (...args) => calls.push(['storage', ...args]) }, E: 'pending-section',
        z: target => calls.push(['route', target]),
      });
      handler(section);
      assert.deepEqual(calls, [['menu', false], ['scroll', section, 0.1]], pathname + section);
    }
  }
  const calls = [];
  runInNewContext('(' + body + ')', {
    t: '/other-page', O: () => {}, g: { scrollEnv: { lenisScrollTo: () => assert.fail('Sibling routes must preserve navigation.') } },
    sessionStorage: { setItem: (...args) => calls.push(['storage', ...args]) }, E: 'pending-section',
    z: target => calls.push(['route', target]),
  })('#contact');
  assert.deepEqual(calls, [['storage', 'pending-section', '#contact'], ['route', '/']]);
});

test('unsupported homepage versions fail before mutating input', async () => {
  const input = await bundledHomepage();
  const metadata = JSON.parse(input.get('open-design.json'));
  metadata.description = 'An unreviewed homepage source revision.';
  input.set('open-design.json', Buffer.from(JSON.stringify(metadata)));
  input.set(mainChunkPath, Buffer.from(input.get(mainChunkPath).toString('utf8') + '\n/* unknown source */'));
  const before = new Map([...input].map(([name, bytes]) => [name, digest(bytes)]));
  assert.throws(() => transformHomepageArtwork(input, { poster }), /Unsupported homepage source version/);
  assert.deepEqual(new Map([...input].map(([name, bytes]) => [name, digest(bytes)])), before);
});

test('refresh removes stale artwork and physical aliases while preserving unrelated files', async () => {
  const directory = await realpath(await mkdtemp(path.join(os.tmpdir(), 'eidova-homepage-artwork-')));
  try {
    assert.equal(await removeStaleHomepageArtwork(path.join(directory, 'not-yet-imported')), 0);
    const packageRoot = path.join(directory, homepagePath);
    const stale = [...removedArtworkPaths, 'example.webp'];
    for (const file of [...stale, 'example.html', 'assets/work/keep.webp']) {
      const target = path.join(packageRoot, file);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, 'fixture bytes');
    }
    await mkdir(path.join(directory, 'other-package'), { recursive: true });
    await writeFile(path.join(directory, 'other-package/example.webp'), 'unrelated');
    assert.equal(await removeStaleHomepageArtwork(directory), stale.length);
    assert.equal(await removeStaleHomepageArtwork(directory), 0);
    for (const file of stale) await assert.rejects(lstat(path.join(packageRoot, file)), { code: 'ENOENT' });
    assert.equal(await readFile(path.join(packageRoot, 'example.html'), 'utf8'), 'fixture bytes');
    assert.equal(await readFile(path.join(packageRoot, 'assets/work/keep.webp'), 'utf8'), 'fixture bytes');
    assert.equal(await readFile(path.join(directory, 'other-package/example.webp'), 'utf8'), 'unrelated');
    await mkdir(path.join(packageRoot, 'example.webp'));
    await assert.rejects(removeStaleHomepageArtwork(directory), /Unexpected homepage artwork path/);
  } finally {
    assert.equal(path.dirname(directory), await realpath(os.tmpdir()));
    await rm(directory, { recursive: true, force: true });
  }
});
