import { resourcePath } from './resources.js';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { inlineRegistryCss } from './registry-css.js';
import { entryUri, fileUri } from './bundled-resources.js';
import { adaptThemeTokens, resolvedToken } from './theme-adapter.js';
import { themeSources, type ThemeSource } from './theme-sources.js';
import { baseUrl } from './public-url.js';
import { z } from 'zod';

export { baseUrl } from './public-url.js';

export type RegistryItem = {
  name: string; type?: string; description?: string;
  dependencies?: string[]; registryDependencies?: string[];
  files?: { path: string; content: string; type?: string; target?: string }[];
  cssVars?: Record<string, Record<string, string>>;
  meta?: { globalsCss?: string; [key: string]: unknown };
  [key: string]: unknown;
};
export type CatalogSystem = {
  id: string; title: string; description: string; personality: string[]; industry: string[];
  componentCount: number; primaryColor: string; font: string; borderRadius: string;
  iconLibraryId: string; iconVariant: string; components: string[];
  family: {id:string;title:string;representative:string;description:string;axes:string[];useCases:string[];tradeoff:string};
  variant: boolean;
  category: string; source: 'registry' | 'bundled'; componentSource: string; targets: ('react' | 'html' | 'dtcg')[];
  license: string; sourceUri?: string; sourceTokenUri?:string; sourcePreviewUrl?: string;
};

const assetsDirectory = process.env.EIDOVA_ASSETS_DIR;
const REGISTRY_ROOT = assetsDirectory ? path.resolve(assetsDirectory) : resourcePath('assets/registry');
const registryIds = new Set((await readdir(REGISTRY_ROOT, {withFileTypes:true})).filter(entry => entry.isDirectory()).map(entry => entry.name));
const scaffoldId = 'minimal-light';
const slug = /^[a-z0-9][a-z0-9_-]{0,80}$/;
const selectedThemeIds = new Set(z.array(z.string().regex(slug)).min(1).parse(JSON.parse(await readFile(resourcePath('content/theme-selection.json'), 'utf8'))));
const bundledThemes = new Map((await themeSources(selectedThemeIds)).map(entry => [entry.id, entry]));
const adaptedThemes = [...bundledThemes.values()].filter(entry => !registryIds.has(entry.id));
const cache = new Map<string, RegistryItem>();
let catalogPromise: Promise<CatalogSystem[]> | undefined;
const familySchema=z.object({version:z.literal(1),families:z.array(z.object({id:z.string(),title:z.string(),representative:z.string(),description:z.string(),axes:z.array(z.string()).min(3),useCases:z.array(z.string().min(1)).min(1),tradeoff:z.string().min(1),members:z.array(z.string())})).min(6).max(8)});
const familyLibrary=familySchema.parse(JSON.parse(await readFile(resourcePath('content/design-families.json'),'utf8')));
const familyBySystem=new Map(familyLibrary.families.flatMap(family=>family.members.map(id=>[id,family] as const)));
if(familyBySystem.size!==familyLibrary.families.reduce((count,family)=>count+family.members.length,0)) throw new Error('A theme belongs to more than one family.');
const bundledFamilies = [...new Set(adaptedThemes.map(entry=>entry.category))].map(category => {
  const members = adaptedThemes.filter(entry=>entry.category===category).map(entry=>entry.id).sort();
  return {id:`bundled-${category.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')}`,title:category,representative:members[0],
    description:`${category} themes adapted from bundled source palettes, typography and corner geometry.`,
    axes:['source palette','source typography','source corner geometry'],useCases:[`${category} interfaces`],
    tradeoff:'React uses the shared Minimal Light scaffold with source tokens. Read the original source preview and DESIGN.md for distinctive composition, materials and font licensing.',members};
});
for(const family of bundledFamilies)for(const id of family.members)familyBySystem.set(id,family);
const selectedFamilies=[...familyLibrary.families,...bundledFamilies].map(family=>{
  const members=family.members.filter(id=>selectedThemeIds.has(id));
  return {...family,members,representative:members.includes(family.representative)?family.representative:members[0]};
}).filter(family=>family.representative);
for(const family of selectedFamilies)for(const id of family.members)familyBySystem.set(id,family);
export const designFamilies=selectedFamilies.map(({members,...family})=>({...family,variants:members.filter(id=>id!==family.representative)}));
const tags: Record<string, string> = {
  linear: 'minimal precise developer productivity', stripe: 'professional fintech payments clear',
  notion: 'minimal documents collaboration neutral', airbnb: 'warm travel marketplace friendly',
  apple: 'minimal consumer polished', supabase: 'developer technical database dark',
  'minimal-light': 'minimal neutral light professional', 'corporate-fintech': 'professional finance corporate',
  'editorial-dark': 'editorial expressive dark', 'light-marketplace': 'commerce warm light marketplace',
};

const themeAdapters = new Map<string, Promise<ReturnType<typeof adaptThemeTokens>>>();
function themeAdapter(entry: ThemeSource) {
  if(!themeAdapters.has(entry.id))themeAdapters.set(entry.id,(async()=>{
    const scaffold=await sourceItem(scaffoldId,'globals');
    return adaptThemeTokens(entry.css,scaffold.files?.find(file=>file.path.endsWith('.css'))?.content??'');
  })());
  return themeAdapters.get(entry.id)!;
}

export async function sourceItem(system: string, component: string): Promise<RegistryItem> {
  if (!slug.test(system) || (!slug.test(component) && component !== '_shared')) throw new Error('Invalid registry identifier');
  const key = `${system}/${component}`;
  const cached = cache.get(key);
  if (cached) return structuredClone(cached);
  const entry = !registryIds.has(system) ? bundledThemes.get(system) ?? (await themeSources()).find(theme => theme.id === system) : undefined;
  if(entry) {
    const [scaffold,adapter]=await Promise.all([sourceItem(scaffoldId,component),themeAdapter(entry)]);
    const item:RegistryItem={...scaffold,description:`${entry.name} source tokens on the shared ${scaffoldId} React scaffold. Original materials: ${entryUri(entry.entry)}.`,cssVars:structuredClone(adapter.cssVars)};
    if(component==='globals')item.files=[{path:'globals.css',type:'registry:style',content:adapter.css}];
    item.registryDependencies=item.registryDependencies?.map(dependency=>dependency.replace(`/registry/${scaffoldId}/`,`/registry/${system}/`));
    cache.set(key,item);
    return structuredClone(item);
  }
  const item = JSON.parse(await readFile(path.join(REGISTRY_ROOT, system, `${component}.json`), 'utf8')) as RegistryItem;
  cache.set(key, item);
  return structuredClone(item);
}

async function sourceCatalog(): Promise<CatalogSystem[]> {
  catalogPromise ??= (async () => {
    const systems = await Promise.all([...registryIds].filter(id => selectedThemeIds.has(id) || id === scaffoldId).map(async id => {
      const entries = (await readdir(path.join(REGISTRY_ROOT, id)))
        .filter(f => f.endsWith('.json') && !['index.json', 'all.json'].includes(f))
        .map(f => f.slice(0, -5)).sort();
      const globals = await sourceItem(id, 'globals');
      const vars = globals.cssVars?.light ?? globals.cssVars?.dark ?? {};
      const css = globals.files?.find(f => f.path.endsWith('.css'))?.content ?? '';
      const title = id.split('-').map(s => s[0].toUpperCase() + s.slice(1)).join(' ');
      const style = tags[id] ?? id.replaceAll('-', ' ');
      const family=familyBySystem.get(id);
      if(!family) throw new Error(`Theme ${id} has no design family.`);
      return {
        id, title, description: `${title}: reusable React components and CSS tokens from the MIT licensed upstream registry.`,
        personality: style.split(' '), industry: style.split(' ').filter(t => ['developer', 'finance', 'commerce', 'travel', 'consumer'].includes(t)),
        componentCount: entries.filter(e => !/^(globals|_shared|use-|.*-utils)/.test(e)).length,
        primaryColor: vars.primary ?? vars['--primary'] ?? css.match(/--primary\s*:\s*([^;]+)/)?.[1] ?? '#171717',
        borderRadius: vars.radius ?? vars['--radius'] ?? css.match(/--radius\s*:\s*([^;]+)/)?.[1] ?? '0.75rem',
        font: css.match(/--font-sans\s*:\s*([^;]+)/)?.[1] ?? css.match(/font-family\s*:\s*([^;]+)/)?.[1] ?? 'system-ui',
        iconLibraryId: 'lucide', iconVariant: 'outline', components: entries,
        family:{id:family.id,title:family.title,representative:family.representative,description:family.description,axes:[...family.axes],useCases:[...family.useCases],tradeoff:family.tradeoff},variant:id!==family.representative,
        category:family.title,source:'registry' as const,componentSource:id,targets:['react','html','dtcg'] as CatalogSystem['targets'],license:'MIT',
        ...(bundledThemes.has(id)?{sourceUri:entryUri(bundledThemes.get(id)!.entry),sourceTokenUri:fileUri(bundledThemes.get(id)!.entry,'tokens.css'),sourcePreviewUrl:`${baseUrl()}/api/resources/design-systems/${id}/preview?path=components.html`}:{}),
      };
    }));
    const scaffold = systems.find(system=>system.id===scaffoldId);
    if(!scaffold)throw new Error('Shared theme scaffold is missing.');
    const additional = await Promise.all(adaptedThemes.map(async entry=>{
      const adapter=await themeAdapter(entry),family=familyBySystem.get(entry.id)!;
      return {...scaffold,id:entry.id,title:entry.name,description:`${entry.name}: bundled ${entry.category} theme. React uses the shared ${scaffoldId} scaffold with its source tokens; original design materials remain available.`,
        personality:[entry.id.replaceAll('-',' '),entry.category.toLowerCase()],industry:[entry.category],
        primaryColor:resolvedToken(adapter.sourceTokens,'--accent','#171717'),font:resolvedToken(adapter.sourceTokens,'--font-body','system-ui'),borderRadius:resolvedToken(adapter.sourceTokens,'--radius-md','0.75rem'),
        family:{id:family.id,title:family.title,representative:family.representative,description:family.description,axes:[...family.axes],useCases:[...family.useCases],tradeoff:family.tradeoff},variant:entry.id!==family.representative,
        category:entry.category,source:'bundled' as const,componentSource:scaffoldId,license:entry.entry.license,sourceUri:entryUri(entry.entry),sourceTokenUri:fileUri(entry.entry,entry.tokenFile),
        ...(entry.previewPath?{sourcePreviewUrl:`${baseUrl()}/api/resources/${entry.entry.kind}/${entry.entry.id}/preview?path=${encodeURIComponent(entry.previewPath)}`}:{sourcePreviewUrl:undefined})};
    }));
    const combined=[...systems,...additional].sort((a,b)=>a.id.localeCompare(b.id));
    const titleCounts=new Map<string,number>();
    for(const system of combined)titleCounts.set(system.title.toLowerCase(),(titleCounts.get(system.title.toLowerCase())??0)+1);
    return combined.map(system=>{
      if(system.source!=='bundled'||titleCounts.get(system.title.toLowerCase())===1)return system;
      const kind=system.sourceUri?.split('/')[3];
      const label=kind==='design-systems'?system.category:kind==='design-templates'?'template':kind==='templates'?'artifact':kind?.replace(/s$/,'')??system.category;
      return {...system,title:`${system.title} (${label})`};
    });
  })();
  return catalogPromise;
}

function copySystem(system: CatalogSystem): CatalogSystem {
  const copy = structuredClone(system);
  if (copy.sourcePreviewUrl) {
    const preview = new URL(copy.sourcePreviewUrl);
    copy.sourcePreviewUrl = baseUrl() + preview.pathname + preview.search;
  }
  return copy;
}

async function selectedCatalog(): Promise<CatalogSystem[]> {
  const systems = (await sourceCatalog()).filter(system=>selectedThemeIds.has(system.id));
  if(systems.length !== selectedThemeIds.size)throw new Error('Approved theme selection contains missing source IDs.');
  return systems;
}

export async function catalog(): Promise<CatalogSystem[]> {
  return (await selectedCatalog()).map(copySystem);
}

const queryStopWords = new Set('a an and are as at be build create design for from give i in is it make me my of on or our please system that the this to use want with'.split(' '));
let searchIndexPromise: Promise<{system: CatalogSystem; terms: Set<string>; components: Set<string>}[]> | undefined;
function catalogSearchIndex() {
  return searchIndexPromise ??= selectedCatalog().then(systems => systems.map(system => {
    const text = `${system.id} ${system.title} ${system.font} ${system.family.title} ${system.family.description} ${system.family.useCases.join(' ')} ${system.personality.join(' ')} ${system.industry.join(' ')}`.toLowerCase();
    return {system, terms: new Set(text.match(/[a-z0-9]+/g)), components: new Set(system.components)};
  }));
}

export async function searchCatalog(query: string, limit = 5, requiredComponents: string[] = []) {
  const words = [...new Set(query.toLowerCase().match(/[a-z0-9]+/g) ?? [])].filter(word => !queryStopWords.has(word));
  const exactId = query.trim().toLowerCase();
  const ranked=(await catalogSearchIndex()).filter(entry => requiredComponents.every(name => entry.components.has(name))).map(({system,terms}) => {
    const matchedTerms = words.filter(word => terms.has(word));
    const matchScore = matchedTerms.length / Math.max(words.length, 1);
    return { system, matchScore, matchedTerms };
  }).sort((a,b)=>Number(b.system.id===exactId)-Number(a.system.id===exactId) || b.matchScore-a.matchScore || Number(a.system.variant)-Number(b.system.variant) || a.system.id.localeCompare(b.system.id));
  const seen=new Set<string>();
  const diverse=ranked.filter(({system})=>{if(seen.has(system.family.id))return false;seen.add(system.family.id);return true;});
  return [...diverse,...ranked.filter(entry=>!diverse.includes(entry))]
    .slice(0,Number.isFinite(limit)?Math.max(0,Math.min(Math.floor(limit),20)):5)
    .map(({system,matchScore,matchedTerms})=>({...copySystem(system),matchScore,matchedTerms}));
}

export async function registryItem(system: string, component: string, origin = baseUrl()): Promise<RegistryItem> {
  if (system === 'video') {
    const { VIDEO_COMPONENT_CATALOG, VIDEO_COMPONENT_FILES } = await import('../vendor/upstream/runtime.mjs');
    const item = VIDEO_COMPONENT_CATALOG.find(item=>item.name===component);
    if (!item) throw new Error('Video component not found');
    return {
      $schema:'https://ui.shadcn.com/schema/registry-item.json',name:item.name,type:item.type,
      description:item.description,dependencies:item.dependencies,
      registryDependencies:[...item.registryDependencies.map(dep=>`${origin}/registry/video/${dep}.json`),...item.externalRegistryDependencies],
      files:item.files.map(file=>({path:file.path,target:file.target,type:file.type,content:VIDEO_COMPONENT_FILES[file.path]})),
    };
  }
  // The shared scaffold also serves custom projects; source downloads use sourceItem.
  if (!selectedThemeIds.has(system) && system !== scaffoldId) throw new Error('Design system not found');
  const info = (await sourceCatalog()).find(s => s.id === system);
  if (!info) throw new Error('Design system not found');
  if (component === 'all' || component === 'all-base') {
    if (component === 'all-base') throw new Error('This registry ships Radix components. Use library radix.');
    return {
      $schema: 'https://ui.shadcn.com/schema/registry-item.json', name: `${system}-all`, type: 'registry:block',
      description: `Complete ${info.title} theme and component install.`, files: [],
      registryDependencies: info.components.map(c => `${origin}/registry/${system}/${c}.json`),
    };
  }
  if (component === 'index') return { name: system, type: 'registry:index', components: [...info.components] };
  const item = await sourceItem(system, component);
  const localImports=(item.files??[]).flatMap(file=>[...file.content.matchAll(/from\s+["']\.\/([a-z0-9_-]+)(?:\.[tj]sx?)?["']/gi)].map(match=>match[1])).filter(name=>info.components.includes(name)&&name!==component);
  item.registryDependencies=[...new Set([...(item.registryDependencies??[]),...localImports])];
  item.registryDependencies = item.registryDependencies.map(dep => {
    const match = dep.match(/\/registry\/([^/]+)\/([^/]+)\.json$/);
    if (match) return `${origin}/registry/${match[1]}/${match[2]}.json`;
    return info.components.includes(dep) ? `${origin}/registry/${system}/${dep}.json` : dep;
  });
  if (item.cssVars) item.cssVars = Object.fromEntries(Object.entries(item.cssVars).map(([scope,vars])=>[
    scope,Object.fromEntries(Object.entries(vars).map(([name,value])=>[name.replace(/^--/,''),value])),
  ]));
  if (component === 'globals') {
    const css = item.files?.filter(file => file.path.endsWith('.css')).map(file => file.content).join('\n') ?? '';
    item.meta = {...item.meta, globalsCss: css};
    inlineRegistryCss(item, css, true);
  }
  return item;
}

export async function tokensCss(system: string) {
  const item = await sourceItem(system, 'globals');
  return item.files?.find(f => f.path.endsWith('.css'))?.content ?? '';
}

export async function systemWithComponents(id: string, options: {includeComponents?: boolean; componentNames?: string[]; includeComponentCode?: boolean} = {}) {
  if (!selectedThemeIds.has(id)) return null;
  const metadata = (await selectedCatalog()).find(s => s.id === id);
  if (!metadata) return null;
  const names = options.componentNames ?? metadata.components;
  const unknown = options.componentNames?.filter(name => !metadata.components.includes(name)) ?? [];
  if (unknown.length) throw new Error(`Unknown components in ${id}: ${unknown.join(', ')}. Read this theme's designContext for available names.`);
  const components = options.includeComponents === false ? [] : await Promise.all(names.map(async name => {
    const item = await sourceItem(id, name);
    return { id: `${id}/${name}`, name, description: item.description ?? `${metadata.title} ${name}`, code: options.includeComponentCode === false ? '' : (item.files ?? []).map(f => f.content).join('\n') };
  }));
  return { metadata: copySystem(metadata), components };
}
