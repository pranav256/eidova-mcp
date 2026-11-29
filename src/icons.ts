import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
type IconSet = { width?: number; height?: number; icons: Record<string, {body: string; width?: number; height?: number}>; aliases?: Record<string, {parent: string}> };
let catalogPromise: Promise<{data:IconSet;names:string[]}> | undefined;
function iconCatalog() {
  return catalogPromise ??= readFile(require.resolve('@iconify-json/lucide/icons.json'), 'utf8').then(text => {
    const data:IconSet=JSON.parse(text);
    return {data,names:Object.keys(data.icons).sort((a,b)=>a.localeCompare(b))};
  });
}
export async function iconLibrary() {
  const {names} = await iconCatalog();
  return { id: 'lucide', name: 'Lucide', prefix: 'lucide', variants: ['outline'], defaultVariant: 'outline', variantFormat: null, iconCount: names.length, matchScore: 1 };
}
export async function iconNames(query: string, limit = 15) {
  const {data,names} = await iconCatalog();
  const raw = query.toLowerCase().replace(/^lucide:/, '').replaceAll(' ', '-');
  const q = ({home:'house',close:'x',delete:'trash',warning:'triangle-alert'} as Record<string,string>)[raw] ?? raw;
  return [...(data.icons[q]?[q]:[]),...names.filter(name=>name!==q&&name.includes(q))].slice(0, limit).map(name => `lucide:${name}`);
}
export async function iconSvg(name: string) {
  if (!/^[a-z0-9-]{1,100}$/.test(name)) return null;
  const {data} = await iconCatalog();
  const icon = data.icons[name] ?? data.icons[data.aliases?.[name]?.parent ?? ''];
  if (!icon) return null;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${icon.width ?? data.width ?? 24} ${icon.height ?? data.height ?? 24}">${icon.body}</svg>`;
}
