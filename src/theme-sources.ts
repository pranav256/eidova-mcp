import path from 'node:path';
import { bundledEntries, bundledFile, fileUri, type BundledEntry } from './bundled-resources.js';
import { cssDeclarations, tokenScopes } from './registry-css.js';
import { resolvedToken } from './theme-adapter.js';
import { sha256Hex } from './hash.js';

export type ThemeSource = {id:string;name:string;category:string;entry:BundledEntry;tokenFile:string;css:string;previewPath?:string};
const roles:Record<string,string[]>={
  bg:['bg','background','paper','canvas','page','color-canvas','stage','backdrop'],
  fg:['fg','foreground','text-primary','text-1','color-text-primary','ink','text'],
  accent:['accent','brand','primary','color-accent-crimson'],
  surface:['surface','panel','paper','paper-2','color-surface','shell','surface-warm'],
  border:['border','rule','line','color-border'],
  'font-body':['font-body','font-sans','sans','body','serif-body','font-family'],
  'radius-md':['radius-md','radius','radius-card','rounded-md'],
};
const optionalRoles:Record<string,string[]>={
  'surface-warm':['surface-warm','surface-2','panel-2','paper-2','surface'],
  'fg-2':['fg-2','text-2','text-secondary','color-text-secondary','fg'],
  muted:['muted','mute','text-3','text-secondary','ink-soft','color-text-secondary','fg'],
  'accent-on':['accent-on','primary-foreground','bg'],
  'font-display':['font-display','display','serif-display','serif','font-serif','font-body'],
  'font-mono':['font-mono','mono'],
  'radius-sm':['radius-sm','rounded-sm','radius-md'],
  'radius-lg':['radius-lg','rounded-lg','radius-md'],
  'radius-pill':['radius-pill','radius-lg','radius-md'],
  danger:['danger','bad','error','negative','accent'],success:['success','good','positive','fg'],warn:['warn','warning','accent'],
};
const titleCase=(text:string)=>text.split('-').map(word=>word[0]?.toUpperCase()+word.slice(1)).join(' ');

/** Only explicit reusable token palettes qualify; never execute bundled HTML or scripts. */
export function paletteFromCss(css:string):{css:string;signature:string}|null {
  const scopes=tokenScopes(css),values={...scopes.light};
  const bind=(name:string,candidates:string[])=>{
    const source=candidates.map(candidate=>'--'+candidate).find(candidate=>values[candidate]);
    if(!source)return false;
    if(source!=='--'+name)values['--'+name]=`var(${source})`;
    return true;
  };
  if(!Object.entries(roles).every(([name,candidates])=>bind(name,candidates)))return null;
  for(const[name,candidates]of Object.entries(optionalRoles))if(!bind(name,candidates)&&name==='font-mono')values['--font-mono']='monospace';
  const signature=sha256Hex(JSON.stringify(Object.keys({...roles,...optionalRoles}).sort().map(name=>[name,resolvedToken(values,'--'+name,'')])));
  return {css:`:root {\n${cssDeclarations(values)}\n}\n`,signature};
}

let completeSources: Promise<ThemeSource[]> | undefined;

export function themeSources(selectedIds?: ReadonlySet<string>): Promise<ThemeSource[]> {
  if (selectedIds) return loadThemeSources(selectedIds);
  return completeSources ??= loadThemeSources();
}

async function loadThemeSources(selectedIds?: ReadonlySet<string>) {
  const entries=await bundledEntries();
  const themes:ThemeSource[]=[];
  const signatures=new Set<string>();
  for(const entry of entries.filter(entry=>entry.kind==='design-systems')) {
    if (selectedIds && !selectedIds.has(entry.id)) continue;
    const source=await bundledFile(entry.kind,entry.id,'tokens.css');
    if(!source)continue;
    const css=source.bytes.toString('utf8');
    const palette=paletteFromCss(css);
    if(palette)signatures.add(palette.signature);
    themes.push({id:entry.id,name:entry.name,category:entry.category,entry,tokenFile:'tokens.css',css,...(entry.preview?.type==='html'?{previewPath:entry.preview.path}:{})});
  }
  for(const entry of entries.filter(entry=>entry.kind!=='design-systems')) {
    const files=entry.files.filter(file=>!file.binary&&file.bytes<=500000&&/\.(?:css|html)$/.test(file.path)&&!/tailwind\.css$/.test(file.path));
    for(const metadata of files) {
      const prefix=entry.kind==='design-templates'||entry.kind==='templates'?'template':entry.kind.replace(/s$/,'');
      const variant=metadata.path.includes('/themes/')?path.posix.basename(metadata.path,'.css'):'';
      const fullId=`${prefix}-${entry.id}${variant?'-'+variant:''}`;
      const id=fullId.length<=81?fullId:fullId.slice(0,68)+'-'+sha256Hex(fileUri(entry,metadata.path)).slice(0,12);
      if (selectedIds && !selectedIds.has(id)) continue;
      const source=await bundledFile(entry.kind,entry.id,metadata.path);
      if(!source)continue;
      const text=source.bytes.toString('utf8');
      const css=metadata.path.endsWith('.css')?text:[...text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(match=>match[1]).join('\n');
      const palette=paletteFromCss(css);
      if(!palette||signatures.has(palette.signature))continue;
      signatures.add(palette.signature);
      const name=variant||entry.id.replace(/^examples-/,'').replace(/^html-ppt-?/,'')||entry.id;
      themes.push({id,name:titleCase(name),category:entry.category||'Resource palettes',entry,tokenFile:metadata.path,css:palette.css,
        ...(metadata.path.endsWith('.html')?{previewPath:metadata.path}:{})});
    }
  }
  return themes;
}
