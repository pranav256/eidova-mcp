import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { register } from 'tsx/esm/api';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { buildWebsiteThemePalettes } from './website-theme-palettes.mjs';

register();
const {catalog,designFamilies,sourceItem} = await import('../src/catalog.ts');
const {resolvedToken} = await import('../src/theme-adapter.ts');
const {findBundledEntry} = await import('../src/bundled-resources.ts');

// Public registry and integrity-checked bundled themes only. Never read the private capture archive.
const website = path.resolve(process.argv[2] || fileURLToPath(new URL('../../eidova-website', import.meta.url)));
const entries = await catalog();
const palettes = {};
const usedTokens = new Set(['--background','--foreground','--card','--card-foreground','--primary','--primary-foreground','--secondary','--secondary-foreground','--muted','--muted-foreground','--accent','--accent-foreground','--border','--input','--ring','--radius']);
for (const entry of entries) {
  const globals = await sourceItem(entry.id, 'globals');
  const values = globals.cssVars?.light || globals.cssVars?.dark;
  assert.ok(values, `No palette for ${entry.id}`);
  const normalized = Object.fromEntries(Object.entries(values).map(([name,value])=>[name.startsWith('--')?name:'--'+name,value]));
  const tokens = Object.fromEntries(Object.entries(normalized).filter(([name])=>usedTokens.has(name)).map(([name,value])=>[name,entry.source==='bundled'?resolvedToken(normalized,name,value):value]));
  const css = globals.files.map(file=>file.content).join('\n');
  const firstFont = css.match(/font-family\s*:\s*([^;]+)/)?.[1] || 'system-ui';
  tokens['--font-sans'] = entry.source==='bundled'?resolvedToken(normalized,'--font-sans','system-ui'):css.match(/--font-sans\s*:\s*([^;]+)/)?.[1] || css.match(/body\s*\{[^}]*font-family\s*:\s*([^;]+)/)?.[1] || firstFont;
  tokens['--font-display'] = entry.source==='bundled'?resolvedToken(normalized,'--font-display',tokens['--font-sans']):css.match(/--font-display\s*:\s*([^;]+)/)?.[1] || firstFont;
  tokens['--font-mono'] = entry.source==='bundled'?resolvedToken(normalized,'--font-mono','monospace'):css.match(/--font-mono\s*:\s*([^;]+)/)?.[1] || '"JetBrains Mono Variable", monospace';
  const alternate = globals.cssVars?.dark;
  const normalizedDark = alternate ? {...normalized,...Object.fromEntries(Object.entries(alternate).map(([name,value])=>[name.startsWith('--')?name:'--'+name,value]))} : undefined;
  const darkTokens = normalizedDark ? {...tokens,...Object.fromEntries(Object.entries(normalizedDark).filter(([name])=>usedTokens.has(name)).map(([name,value])=>[name,entry.source==='bundled'?resolvedToken(normalizedDark,name,value):value]))} : undefined;
  const {category,source,componentSource,targets,license,sourceUri,sourceTokenUri,sourcePreviewUrl}=entry;
  const original = await findBundledEntry('design-systems',entry.id);
  const preview=sourcePreviewUrl?new URL(sourcePreviewUrl):undefined;
  palettes[entry.id] = { title:entry.title, tokens, darkTokens, metadata:{category:original?.category??category,source,componentSource,targets,license:original?.license??license,...(sourceUri?{sourceUri}:{}),...(sourceTokenUri?{sourceTokenUri}:{}),...(preview?{sourcePreviewUrl:preview.pathname+preview.search}:{})} };
}
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || undefined, headless:true });
try {
  const page = await browser.newPage();
  const metadata = await page.evaluate(buildWebsiteThemePalettes,palettes);
  await writeFile(path.join(website,'src/catalog-themes.json'),JSON.stringify(metadata,null,2)+'\n');
  await writeFile(path.join(website,'src/design-families.json'),JSON.stringify(designFamilies,null,2)+'\n');
  console.log(`Synced ${entries.length} approved site themes and ${designFamilies.length} families in both appearances with readable text and actions.`);
} finally {await browser.close();}
