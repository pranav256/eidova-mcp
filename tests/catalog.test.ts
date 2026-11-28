import { test } from 'node:test';
import assert from 'node:assert/strict';
import { baseUrl, catalog, designFamilies, registryItem, searchCatalog, sourceItem, systemWithComponents, tokensCss } from '../src/catalog.js';
import { bundledEntries, bundledFile } from '../src/bundled-resources.js';
import { publicFetch } from '../src/public-fetch.js';
import { themeConsolidations } from '../src/theme-consolidations.js';
import { themeSources } from '../src/theme-sources.js';
import { readFile } from 'node:fs/promises';

const selectedIds = JSON.parse(await readFile(new URL('../content/theme-selection.json', import.meta.url), 'utf8')) as string[];
const selected = new Set(selectedIds);

test('Eidova public origin uses current settings and ignores old names',async()=>{
  const names=['EIDOVA_BASE_URL',['OPEN','DESIGN','BASE','URL'].join('_'),'VERCEL_PROJECT_PRODUCTION_URL'] as const;
  const previous=names.map(name=>process.env[name]);
  try {
    for(const name of names)delete process.env[name];
    assert.equal(baseUrl(),'http://localhost:3000');
    process.env.VERCEL_PROJECT_PRODUCTION_URL='old-project.vercel.app';
    assert.equal(baseUrl(),'https://old-project.vercel.app');
    assert.equal((await publicFetch(baseUrl()+'/registry/linear/button.json')).status,200);
    assert.equal((await publicFetch('https://another-project.vercel.app/registry/linear/button.json')).status,403);
    process.env[['OPEN','DESIGN','BASE','URL'].join('_')]='https://legacy.example/';
    assert.equal(baseUrl(),'https://old-project.vercel.app');
    process.env.EIDOVA_BASE_URL='https://eidova.vercel.app/';
    assert.equal(baseUrl(),'https://eidova.vercel.app');
  } finally {
    names.forEach((name,index)=>{if(previous[index]===undefined)delete process.env[name];else process.env[name]=previous[index];});
  }
});
test('retained systems can be searched and produce real component source',async()=> {
  const systems=await catalog();assert.equal(systems.length,110);
  assert.equal(selectedIds.length,selected.size);
  assert.deepEqual(systems.map(system=>system.id).sort(),[...selectedIds].sort());
  assert.ok(!systems.some(system=>['airtable','minimal-light','linear'].includes(system.id)));
  assert.equal(new Set(systems.map(system=>system.title.toLowerCase())).size,systems.length);
  assert.equal(systems.find(system=>system.id==='precision-light')!.title,'Precision Light');
  const result=await searchCatalog('precision-light',3);assert.ok(result.some(s=>s.id==='precision-light'));
  const system=await systemWithComponents('precision-light',{componentNames:['button']});
  assert.match(system!.components[0].code,/React/);
  await assert.rejects(systemWithComponents('precision-light',{componentNames:['button','missing-component']}),/Unknown components/);
});
test('font searches rank systems using that font ahead of unrelated themes',async()=> {
  const result=await searchCatalog('geist',20);
  const matches=result.filter(system=>system.matchScore>0);
  assert.ok(matches.length>0);
  assert.ok(matches.every(system=>selected.has(system.id)));
  assert.ok(matches.every(system=>/geist/i.test(system.font)));
  assert.ok(!matches.some(system=>system.id==='airbnb'));
});
test('registry aggregates and dependencies resolve locally instead of to vendor',async()=> {
  const all=await registryItem('airbnb','all');assert.ok(all.registryDependencies!.length>90);
  const dialog=await registryItem('airbnb','alert-dialog');
  assert.ok(dialog.registryDependencies!.every(dep=>!dep.includes('better-design.com')));
  const deps=dialog.registryDependencies!.filter(dep=>dep.startsWith('http://localhost:3000'));
  for (const dependency of deps) assert.equal((await publicFetch(dependency)).status,200);
  assert.equal((await publicFetch('http://localhost:3000/registry/beam-custom/_shared.json')).status,200);
  const themed=await registryItem('minimal-light','button');
  assert.ok(themed.cssVars?.light?.primary);
  assert.ok(Object.keys(themed.cssVars!.light).every(key=>!key.startsWith('--')));
});
test('registry identifiers cannot escape assets and responses are mutation-isolated',async()=> {
  await assert.rejects(registryItem('../..','index'));
  await assert.rejects(registryItem('minimal-light','../../.env'));
  const first=await registryItem('minimal-light','button');first.files![0].content='changed';
  assert.notEqual((await registryItem('minimal-light','button')).files![0].content,'changed');
  assert.equal((await publicFetch('https://better-design.com/registry/linear/button.json')).status,403);
});

test('curated families and source categories retain valid choices and exact ID selection',async()=>{
  const systems=await catalog();assert.equal(systems.filter(system=>!system.variant).length,designFamilies.length);
  assert.equal(new Set(systems.map(system=>system.family.id)).size,designFamilies.length);
  const ids=new Set(systems.map(system=>system.id));
  for(const family of designFamilies) {
    assert.ok(ids.has(family.representative),family.id);
    assert.ok(family.variants.every(id=>ids.has(id)),family.id);
  }
  assert.equal((await searchCatalog('metal-fx-chromatic',1))[0].id,'metal-fx-chromatic');
  const result=await searchCatalog('professional',5);assert.equal(new Set(result.map(system=>system.family.id)).size,result.length);
});

test('consolidated theme choices have retained targets and keep their original source material',async()=>{
  const ids=new Set((await catalog()).map(system=>system.id));
  assert.equal(ids.size,110);assert.ok(Object.keys(themeConsolidations).length>0);
  for(const [retired,target] of Object.entries(themeConsolidations)) {
    assert.ok(!ids.has(retired),retired);
    assert.ok(ids.has(target),target);
    assert.ok(!Object.hasOwn(themeConsolidations,target),target);
    assert.equal(await systemWithComponents(retired,{includeComponents:false}),null);
    await assert.rejects(registryItem(retired,'index'),/Design system not found/);
    assert.ok((await sourceItem(retired,'globals')).files?.length,retired);
  }
  const presenter=(await themeSources()).find(theme=>theme.id==='template-html-ppt-presenter-mode-reveal');
  assert.ok(presenter);
  assert.ok(await bundledFile(presenter.entry.kind,presenter.entry.id,presenter.tokenFile));
  assert.ok(ids.has('plugin-examples-html-ppt-presenter-mode-reveal'));
});

test('brief matching ignores filler and explains actual use-case matches',async()=>{
  const result=await searchCatalog('Please build me a dashboard',5);
  assert.ok(result.some(system=>system.id==='dashboard'||system.family.id==='precision'));
  assert.deepEqual(result[0].matchedTerms,['dashboard']);
  assert.ok(result[0].family.tradeoff);
  assert.ok((await searchCatalog('a the please',5)).every(item=>item.matchScore===0));
  assert.ok((await searchCatalog('linear nonexistentword',5)).every(item=>!item.matchedTerms.includes('nonexistentword')));
  assert.ok((await searchCatalog('ear',5)).every(item=>item.matchScore===0),'partial words must not match clear or linear');
});

test('bundled systems retain their source packages while selectable themes deliver the shared scaffold',async()=>{
  const systems=await catalog();
  for(const entry of (await bundledEntries()).filter(entry=>entry.kind==='design-systems')) {
    const system=systems.find(system=>system.id===entry.id);
    if(!selected.has(entry.id)) {
      assert.equal(system,undefined,entry.id);
      assert.ok(await bundledFile(entry.kind,entry.id,'tokens.css'),entry.id);
      continue;
    }
    assert.ok(system,entry.id);
    assert.ok(system.sourceUri?.endsWith('/'+entry.id),entry.id);
    assert.ok(system.sourcePreviewUrl?.includes('/'+entry.id+'/preview?'),entry.id);
    assert.deepEqual(system.targets,['react','html','dtcg']);
    assert.equal((await searchCatalog(entry.id,1))[0].id,entry.id);
  }
  for(const id of ['bmw','lamborghini','brutalism']) {
    const system=systems.find(system=>system.id===id)!;
    assert.equal(system.source,'bundled');assert.equal(system.componentSource,'minimal-light');
    assert.equal(system.license,'Apache-2.0');
    const kit=await systemWithComponents(id,{componentNames:['button']});
    assert.match(kit!.components[0].code,/React/);
    assert.match(kit!.components[0].description,/shared minimal-light React scaffold/);
    const response=await publicFetch(baseUrl()+`/registry/${id}/globals.json`);
    assert.equal(response.status,200,id);
  }
});

test('adapted themes keep source aliases, brand geometry and original assets intact',async()=>{
  const original=(await bundledFile('design-systems','bmw','tokens.css'))!.bytes.toString('utf8');
  const globals=await sourceItem('bmw','globals');
  const vars=globals.cssVars!.light;
  assert.equal(vars['--primary'],'var(--eidova-source-accent)');
  assert.equal(vars['--eidova-source-accent'],'#1c69d4');
  assert.equal(vars['--accent'],'var(--eidova-source-surface-warm)');
  assert.equal(vars['--muted-foreground'],'var(--eidova-source-muted)');
  assert.equal(vars['--eidova-source-radius-md'],'0');
  const css=await tokensCss('bmw');
  assert.match(css,/--radius-sm: var\(--eidova-source-radius-sm\)/);
  assert.ok(css.indexOf('@import "tailwindcss"')<css.indexOf(':root'));
  assert.match(css,/font-family: var\(--font-sans\)/);
  assert.equal((await bundledFile('design-systems','bmw','tokens.css'))!.bytes.toString('utf8'),original);
  globals.files![0].content='changed';
  assert.notEqual((await sourceItem('bmw','globals')).files![0].content,'changed');
  assert.equal((await sourceItem('bmw','button')).files![0].content,(await sourceItem('minimal-light','button')).files![0].content);
});

test('required components constrain every result without silently falling back',async()=>{
  const matching=await searchCatalog('forms',8,['button','input','dialog']);
  assert.ok(matching.length>0);
  assert.ok(matching.every(item=>['button','input','dialog'].every(name=>item.components.includes(name))));
  assert.deepEqual(await searchCatalog('linear',5,['not-a-component']),[]);
});

test('relative source helpers are included in registry dependency closure',async()=>{
  const button=await registryItem('tactile-minimal','button');assert.ok(button.registryDependencies!.some(dependency=>dependency.endsWith('/sound-provider.json')));
  const input=await registryItem('tactile-minimal','input');assert.ok(input.registryDependencies!.some(dependency=>dependency.endsWith('/_shared.json')));
});

test('Dialog close icons are embedded without an Iconify runtime or changed geometry',async()=>{
  for(const system of await catalog()) {
    const item=await registryItem(system.id,'dialog');const code=item.files![0].content;
    assert.ok(!code.includes('@iconify/react'),system.id);
    assert.ok(!item.dependencies?.includes('@iconify/react'),system.id);
    assert.match(code,/min-h-11 min-w-11/,system.id);
    if(code.includes('<svg'))assert.match(code,/d="M18 6L6 18M6 6l12 12"/,system.id);
  }
});

test('Tactile keeps one field style and provides its promoted material recipe',async()=>{
  const button=await registryItem('tactile-minimal','button'),card=await registryItem('tactile-minimal','card'),field=await registryItem('tactile-minimal','_shared');
  assert.match(button.files![0].content,/default: "h-11/);assert.match(button.files![0].content,/rounded-\[12px\].*shadow-/);
  assert.match(card.files![0].content,/rounded-\[20px\].*shadow-/);assert.match(field.files![0].content,/inset_0_2px_4px/);
  for(const name of ['input','textarea'])assert.match((await registryItem('tactile-minimal',name)).files![0].content,/formFieldBase/);
});
