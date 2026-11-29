import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';
import { designFamilies, sourceItem } from '../src/catalog.js';

const website=path.resolve(process.argv[2]??fileURLToPath(new URL('../../eidova-website',import.meta.url)));
const componentExports={
  button:'Button',
  input:'Input',
  card:'Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter',
  dialog:'Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription',
  table:'Table, TableHeader, TableBody, TableRow, TableHead, TableCell',
  sidebar:'Sidebar, SidebarHeader, SidebarContent, SidebarGroup, SidebarItem, SidebarFooter',
};
const names=Object.keys(componentExports);
const manifest=[];
async function writeSource(destination:string,content:string) {
  const existing=await readFile(destination,'utf8').catch((error:NodeJS.ErrnoException)=>{if(error.code==='ENOENT')return '';throw error;});
  if(existing.replace(/\r\n/g,'\n')===content.replace(/\r\n/g,'\n'))return existing;
  const saved=content.replace(/\r?\n/g,existing.includes('\r\n')?'\r\n':'\n');
  if(existing!==saved)await writeFile(destination,saved);
  return saved;
}
// Native source specimens have identities independent of the selectable palette catalog.
const sources = JSON.parse(await readFile(path.join(website,'src/previews/source-catalog.json'),'utf8')) as {id:string;title:string;scheme:'light'|'dark';family:string;familyTitle:string}[];
assert.ok(sources.length > 0, 'No native source specimens.');
if(process.argv.includes('--catalog-only')) {
  await writeFile(path.join(website,'src/design-families.json'),JSON.stringify(designFamilies,null,2)+'\n');
  console.log(`Synced ${designFamilies.length} selectable families; preserved ${sources.length} native source specimens.`);
} else {
for(const source of sources) {
  const id=source.id;
  const index=await sourceItem(id,'index');
  const components=new Set((index.components as {name:string}[]).map(component=>component.name));
  const directory=path.join(website,'src/previews/kits',id);
  const hashes:Record<string,string>={};
  const queue=[...names,'globals'];const visited=new Set<string>();
  while(queue.length) {
    const name=queue.shift()!;if(visited.has(name))continue;visited.add(name);
    const item=await sourceItem(id,name);
    const localImports=(item.files??[]).flatMap(file=>[...file.content.matchAll(/from\s+["']\.\/([a-z0-9_-]+)(?:\.[tj]sx?)?["']/gi)].map(match=>match[1]));
    for(const dependency of [...(item.registryDependencies??[]),...localImports]) {
      const component=dependency.match(/\/registry\/[^/]+\/([a-z0-9_-]+)\.json$/i)?.[1]??dependency;
      if(components.has(component))queue.push(component);
    }
    for(const file of item.files??[]) {
      assert.ok(!file.path.includes('..')&&!path.isAbsolute(file.path));
      const destination=path.join(directory,file.path);
      await mkdir(path.dirname(destination),{recursive:true});
      const content=await writeSource(destination,file.content);
      assert.ok(!file.content.includes('@iconify/react'),`Preview requires a bundled icon: ${id}/${file.path}`);
      hashes[file.path]=createHash('sha256').update(content).digest('hex');
    }
  }
  const globals=await sourceItem(id,'globals');
  const cssFile=globals.files!.find(file=>file.path.endsWith('.css'))!;
  const headingFont=id==='monochrome-industrial'?'var(--font-display)':cssFile.content.match(/html\s*\{[^}]*font-family:\s*([^;]+)/)?.[1]?.replace(/\s+/g,' ')??'inherit';
  const fonts=id==='monochrome-industrial'?['@fontsource/space-grotesk/latin-400.css','@fontsource/space-grotesk/latin-500.css','@fontsource/space-mono/latin-400.css','@fontsource/space-mono/latin-700.css','@fontsource/doto/latin-400.css','@fontsource/doto/latin-500.css','@fontsource/doto/latin-700.css']:['editorial-dark','vibrant-dark'].includes(id)?['@fontsource/inter/latin-400.css','@fontsource/inter/latin-500.css']:[];
  const sidebar=await sourceItem(id,'sidebar');
  const sidebarUsesLabel=(sidebar.files??[]).some(file=>/label:\s*string/.test(file.content));
  await writeSource(path.join(directory,'index.ts'),fonts.map(font=>`import '${font}';`).join('\n')+'\n'+Object.entries(componentExports).map(([name,exports])=>`export { ${exports} } from './components/ui/${name}';`).join('\n')+`\nimport css from './${cssFile.path}?inline';\nexport { css };\nexport const headingFont=${JSON.stringify(headingFont)};\nexport const sidebarUsesLabel=${sidebarUsesLabel};\n`);
  manifest.push({id,family:source.family,hashes});
}
await writeSource(path.join(website,'src/previews/manifest.json'),JSON.stringify(manifest,null,2)+'\n');
await writeFile(path.join(website,'src/design-families.json'),JSON.stringify(designFamilies,null,2)+'\n');
assert.equal(manifest.length,sources.length);
const notices=[['registry-MIT.txt',fileURLToPath(new URL('../assets/LICENSE',import.meta.url))],['tabler-MIT.txt',fileURLToPath(new URL('../assets/TABLER-LICENSE',import.meta.url))],...['geist','inter','space-grotesk','space-mono','doto'].map(font=>[font+'-OFL.txt',path.join(website,'node_modules/@fontsource',font,'LICENSE')])];
const licenseDirectory=path.join(website,'public/licenses');
await mkdir(licenseDirectory,{recursive:true});
for(const[name,source]of notices)await copyFile(source,path.join(licenseDirectory,name));
// Verify synchronization without altering any public registry source.
for(const entry of manifest) for(const [file,hash] of Object.entries(entry.hashes)) assert.equal(createHash('sha256').update(await readFile(path.join(website,'src/previews/kits',entry.id,file))).digest('hex'),hash);
console.log(`Synced ${manifest.length} isolated specimens from exact public React registry files.`);
}
