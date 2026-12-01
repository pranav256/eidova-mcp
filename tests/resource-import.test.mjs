import test from 'node:test';
import assert from 'node:assert/strict';
import { copyFile, mkdir, mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

test('resource refresh preserves verified local packages and refuses invalid input before writes', async () => {
  const directory = await realpath(await mkdtemp(path.join(os.tmpdir(), 'eidova-resource-import-')));
  const root = path.join(directory, 'content/eidova');
  try {
    await mkdir(path.join(directory, 'scripts'), { recursive: true });
    await mkdir(root, { recursive: true });
    const script = path.join(directory, 'scripts/curate-resources.mjs');
    await copyFile(new URL('../scripts/curate-resources.mjs', import.meta.url), script);
    const { curateResources, preserveLocalResources, sha256Hex } = await import(pathToFileURL(script));
    const shared = Buffer.from('Shared upstream bytes.');
    const html = Buffer.from('<!doctype html><title>Local preview</title>');
    const metadata = (file, bytes, extra = {}) => ({ path: file, bytes: bytes.length, sha256: sha256Hex(bytes), binary: false, mimeType: 'text/plain', ...extra });
    await writeFile(path.join(root, 'shared.txt'), shared);
    const upstream = Array.from({ length: 783 }, (_, index) => ({
      kind: 'design-templates', id: `fixture-${index}`, name: `Fixture ${index}`, description: 'Upstream reference.',
      category: 'Design templates', license: 'MIT', entrypoint: 'index.html',
      files: [metadata('index.html', shared, { storagePath: 'shared.txt' })],
    }));
    const local = {
      kind: 'design-templates', id: 'recent-abcdef1', sourcePath: 'design-templates/recent-abcdef1',
      repository: 'https://github.com/pranav256/eidova-mcp', name: 'Local preview', description: 'Interactive local preview.',
      category: 'Design templates', license: 'MIT', entrypoint: 'index.html',
      preview: { type: 'html', path: 'index.html' },
      files: [metadata('index.html', html, { mimeType: 'text/html' }), metadata('shared.txt', shared)],
    };
    await mkdir(path.join(root, local.sourcePath), { recursive: true });
    await writeFile(path.join(root, local.sourcePath, 'index.html'), html);
    await writeFile(path.join(root, local.sourcePath, 'shared.txt'), shared);
    const indexPath = path.join(root, 'index.json');
    const merged = await preserveLocalResources(upstream, [local]);
    assert.equal(merged.length, 784);
    assert.deepEqual(merged.at(-1), local);
    await writeFile(indexPath, JSON.stringify({ entries: merged }));
    const first = await curateResources();
    assert.equal(first.packages, 784);
    assert.equal(first.removedCopies, 1);
    const saved = JSON.parse(await readFile(indexPath, 'utf8'));
    assert.equal(saved.entries.at(-1).files[1].storagePath, 'shared.txt');
    assert.deepEqual(await readFile(path.join(root, local.sourcePath, 'index.html')), html);

    // A second upstream refresh must retain the deduplicated local asset reference.
    const refreshed = await preserveLocalResources(upstream, saved.entries);
    await writeFile(indexPath, JSON.stringify({ entries: refreshed }));
    assert.equal((await curateResources()).removedCopies, 0);
    const before = await readFile(indexPath, 'utf8');
    await writeFile(path.join(root, local.sourcePath, 'index.html'), 'tampered');
    await assert.rejects(preserveLocalResources(upstream, saved.entries), /Integrity/);
    await assert.rejects(curateResources(), /Integrity/);
    assert.equal(await readFile(indexPath, 'utf8'), before);
    await writeFile(path.join(root, local.sourcePath, 'index.html'), html);
    assert.equal((await curateResources()).packages, 784, 'Restoring valid bytes recovers curation.');

    await assert.rejects(preserveLocalResources(upstream, [{ ...local, repository: 'https://example.com' }]), /repository/);
    await assert.rejects(preserveLocalResources(upstream, [{ ...local, sourcePath: 'design-templates/../outside' }]));
    await assert.rejects(preserveLocalResources(upstream, [{ ...local, files: [{ ...local.files[0], storagePath: '../outside' }] }]));
    await assert.rejects(preserveLocalResources([...upstream, local], [local]), /Duplicate/);
    await writeFile(indexPath, JSON.stringify({ entries: refreshed.slice(1) }));
    const incomplete = await readFile(indexPath, 'utf8');
    await assert.rejects(curateResources(), /upstream package count/);
    assert.equal(await readFile(indexPath, 'utf8'), incomplete);
  } finally {
    assert.equal(path.dirname(directory), await realpath(os.tmpdir()));
    await rm(directory, { recursive: true, force: true });
  }
});

test('Recent theme import excludes unlicensed source adaptations and commercial templates', async () => {
  const directory = await realpath(await mkdtemp(path.join(os.tmpdir(), 'eidova-recent-import-')));
  try {
    const scriptDir = path.join(directory, 'scripts');
    const content = path.join(directory, 'content/eidova');
    const source = path.join(directory, 'review');
    await mkdir(scriptDir, { recursive: true });
    await mkdir(path.join(content, 'design-templates'), { recursive: true });
    await mkdir(path.join(content, 'design-templates/recent-independent'), { recursive: true });
    await mkdir(path.join(content, 'design-templates/recent-curated'), { recursive: true });
    await mkdir(path.join(source, 'previews/allowed'), { recursive: true });
    await mkdir(path.join(source, 'previews/commercial'), { recursive: true });
    await mkdir(path.join(source, 'previews/no-redistribution'), { recursive: true });
    await mkdir(path.join(source, 'previews/apache'), { recursive: true });
    await copyFile(new URL('../scripts/import-recent-themes.mjs', import.meta.url), path.join(scriptDir, 'import-recent-themes.mjs'));
    await writeFile(path.join(content, 'design-templates/recent-independent/index.html'), '<!doctype html><title>Independent</title>');
    const curatedHtml = '<!doctype html><title>Eidova curated theme</title>';
    const curated = { kind: 'design-templates', id: 'recent-curated', curated: true,
      sourcePath: 'design-templates/recent-curated', name: 'Eidova curated theme', files: [] };
    await writeFile(path.join(content, curated.sourcePath, 'index.html'), curatedHtml);
    await writeFile(path.join(content, 'index.json'), JSON.stringify({ entries: [{
      kind: 'design-templates', id: 'recent-independent', origin: 'independent-rebuild',
      sourcePath: 'design-templates/recent-independent', name: 'Independent theme', files: [],
    }, curated] }));
    await writeFile(path.join(source, 'catalog.json'), JSON.stringify({ entries: [
      { id: 'allowed', title: 'Allowed', description: 'Independent reconstruction.', source: { status: 'reference-only' }, collection: 'recent' },
      { id: 'commercial', title: 'Commercial', description: 'Paid template.', source: { status: 'license-required' }, collection: 'recent' },
      { id: 'no-redistribution', title: 'Restricted', description: 'Public capture.', source: { status: 'reference-only' }, collection: 'recent' },
      { id: 'apache', title: 'Apache', description: 'Licensed source adaptation.', source: { status: 'partial-source' }, collection: 'recent' },
      { id: 'curated', title: 'Old reference', source: { status: 'license-required' }, collection: 'recent' },
      ...Array.from({ length: 160 }, (_, index) => ({ id: `unused-${index}`, title: `Unused ${index}`, description: 'Unused.', source: { status: 'reference-only' }, collection: 'recent' })),
    ] }));
    await writeFile(path.join(source, 'choices.json'), JSON.stringify({ decisions: { allowed: 'reject', commercial: 'accept', 'no-redistribution': 'accept' } }));
    for (const id of ['allowed', 'commercial', 'no-redistribution', 'apache']) {
      const folder = path.join(source, 'previews', id);
      await mkdir(folder, { recursive: true });
      await writeFile(path.join(folder, 'index.html'), '<!doctype html><title>Preview</title>');
      if (id === 'apache') await writeFile(path.join(folder, 'LICENSE'), 'Apache License Version 2.0\n');
      await writeFile(path.join(folder, 'preview.json'), JSON.stringify({
        status: 'reconstructed', scope: 'An independent, responsive reconstruction.',
        ...(id === 'apache' ? { license: 'Apache-2.0' } : {}),
        ...(id === 'no-redistribution' ? { license: 'No redistribution license verified; local reference review only' } : {}),
      }));
    }
    const run = spawnSync(process.execPath, [path.join(scriptDir, 'import-recent-themes.mjs'), source], { encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    const index = JSON.parse(await readFile(path.join(content, 'index.json'), 'utf8'));
    assert.deepEqual(index.entries.map(entry => entry.id), ['recent-allowed', 'recent-apache', 'recent-curated', 'recent-independent']);
    assert.deepEqual(index.entries.find(entry => entry.id === 'recent-curated'), curated);
    assert.equal(await readFile(path.join(content, curated.sourcePath, 'index.html'), 'utf8'), curatedHtml);
    assert.equal(index.entries.find(entry => entry.id === 'recent-independent').origin, 'independent-rebuild');
    assert.equal(await readFile(path.join(content, 'design-templates/recent-independent/index.html'), 'utf8'), '<!doctype html><title>Independent</title>');
    assert.equal(index.entries[1].license, 'Apache-2.0');
    assert.equal((await readFile(path.join(content, 'design-templates/recent-allowed/index.html'), 'utf8')).includes('<title>Preview</title>'), true);
    await assert.rejects(readFile(path.join(content, 'design-templates/recent-commercial/index.html')));
    await assert.rejects(readFile(path.join(content, 'design-templates/recent-no-redistribution/index.html')));
    assert.equal(await readFile(path.join(content, 'design-templates/recent-apache/LICENSE'), 'utf8'), 'Apache License Version 2.0\n');
  } finally {
    assert.equal(path.dirname(directory), await realpath(os.tmpdir()));
    await rm(directory, { recursive: true, force: true });
  }
});
