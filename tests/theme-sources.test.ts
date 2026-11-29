import test from 'node:test';
import assert from 'node:assert/strict';
import { paletteFromCss, themeSources } from '../src/theme-sources.js';
import { catalog, registryItem, searchCatalog } from '../src/catalog.js';

const palette=':root {--paper:#fff;--ink:#123;--brand:#369;--panel:#eee;--line:#ccc;--sans:Arial,sans-serif;--radius:4px;}';
test('resource palettes need explicit reusable colors, typography and geometry',()=>{
  const source=paletteFromCss(palette);
  assert.ok(source);
  assert.match(source.css,/--bg: var\(--paper\)/);
  assert.match(source.css,/--fg: var\(--ink\)/);
  assert.match(source.css,/--font-body: var\(--sans\)/);
  assert.match(source.css,/--radius-md: var\(--radius\)/);
  assert.equal(paletteFromCss(palette.replace('--radius:4px;','')),null);
  assert.equal(paletteFromCss(palette.replace('--sans:Arial,sans-serif;','')),null);
  assert.equal(paletteFromCss(palette.replace(':root','.component')),null);
  assert.equal(paletteFromCss(':root{--tw-scale-x:1;--tw-scale-y:1;}'),null);
});

test('explicit body-text tokens outrank faint decorative ink in resource palettes',()=>{
  const source=paletteFromCss(palette.replace('--ink:#123;','--ink:rgba(190,220,255,.45);--text-1:#e8f3ff;'))!;
  assert.match(source.css,/--fg: var\(--text-1\)/);
  assert.match(source.css,/--ink: rgba\(190,220,255,.45\)/);
});

test('standalone template palettes join the same catalog with exact file provenance',async()=>{
  const sources=await themeSources();
  assert.equal(sources.filter(source=>source.entry.kind==='design-systems').length,152);
  assert.equal(new Set(sources.map(source=>source.id)).size,sources.length);
  for(const id of ['template-html-ppt-blueprint','template-html-ppt-catppuccin-mocha','template-html-ppt-soft-pastel','template-html-ppt-solarized-light']) {
    const source=sources.find(source=>source.id===id);
    assert.ok(source,id);
    const theme=(await catalog()).find(theme=>theme.id===id)!;
    assert.equal(theme.source,'bundled');
    assert.ok(theme.sourceUri?.includes('/'+source.entry.kind+'/'));
    assert.ok(theme.sourceTokenUri?.includes('/files/'+source.tokenFile));
    assert.equal((await searchCatalog(id,1))[0].id,id);
    assert.ok((await registryItem(id,'globals')).css);
    assert.ok((await registryItem(id,'button')).files?.length);
  }
});

test('approved source loading matches complete discovery without scanning discarded palettes',async()=>{
  const approved = new Set((await catalog()).map(theme=>theme.id));
  const complete = (await themeSources()).filter(theme=>approved.has(theme.id));
  assert.deepEqual(await themeSources(approved),complete);
});
