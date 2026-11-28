import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { catalog, designFamilies, sourceItem } from '../src/catalog.js';

const themes=[];
for(const system of await catalog()) {
  const globals=await sourceItem(system.id,'globals');
  const css=(globals.files??[]).map(file=>file.content).join('\n');
  const components:Record<string,unknown>={};
  for(const name of ['button','input','card','dialog','table','sidebar']) {
    const item=await sourceItem(system.id,name);
    const source=(item.files??[]).map(file=>file.content).join('\n');
    components[name]={sourceHash:createHash('sha256').update(source).digest('hex'),shapes:[...new Set(source.match(/rounded-[\w[\].-]+/g)??[])],spacing:[...new Set(source.match(/\b(?:p[xy]?|gap|space-[xy])-\d+/g)??[])],shadows:[...new Set(source.match(/shadow[-\w[\].:/]+/g)??[])]};
  }
  themes.push({id:system.id,family:system.family.id,representative:!system.variant,source:system.source,componentSource:system.componentSource,sourceUri:system.sourceUri,sourceTokenUri:system.sourceTokenUri,font:system.font,radius:system.borderRadius,modes:Object.keys(globals.cssVars??{}),fontRules:[...css.matchAll(/(?:--font-[\w-]+|font-family)\s*:\s*([^;]+)/g)].map(match=>match[0]),components});
}
const selectedIds=JSON.parse(await readFile(new URL('../content/theme-selection.json',import.meta.url),'utf8')) as string[];
assert.deepEqual(themes.map(theme=>theme.id).sort(),[...selectedIds].sort());
assert.deepEqual([...new Set(themes.map(theme=>theme.family))].sort(),designFamilies.map(family=>family.id).sort());
assert.equal(themes.filter(theme=>theme.representative).length,designFamilies.length);
const report={scope:'Static registry audit, including shared-scaffold token adapters; source hashes are not a visual quality score.',families:designFamilies,themes};
await writeFile(process.argv[2]??'docs/THEME-AUDIT.json',JSON.stringify(report,null,2)+'\n');
console.log(`Audited ${themes.length} retained themes in ${designFamilies.length} families.`);
