import { cssDeclarations, tokenScopes } from './registry-css.js';

const sourceName = (name: string) => `--eidova-source-${name.replace(/^--/, '')}`;
const semanticSources: Record<string, string> = {
  background: 'bg', foreground: 'fg', card: 'surface', 'card-foreground': 'fg',
  popover: 'surface', 'popover-foreground': 'fg', primary: 'accent', 'primary-foreground': 'accent-on',
  secondary: 'surface-warm', 'secondary-foreground': 'fg', muted: 'surface', 'muted-foreground': 'muted',
  accent: 'surface-warm', 'accent-foreground': 'fg', destructive: 'danger', 'destructive-foreground': 'accent-on',
  border: 'border', input: 'surface', ring: 'accent', radius: 'radius-md',
  'font-sans': 'font-body', 'font-display': 'font-display', 'font-mono': 'font-mono',
  'sidebar-background': 'surface', 'sidebar-foreground': 'fg', 'sidebar-primary': 'accent',
  'sidebar-primary-foreground': 'accent-on', 'sidebar-accent': 'surface-warm',
  'sidebar-accent-foreground': 'fg', 'sidebar-border': 'border', 'sidebar-ring': 'accent',
  'chart-1': 'accent', 'chart-2': 'success', 'chart-3': 'warn', 'chart-4': 'danger', 'chart-5': 'fg-2',
};

/** Resolve aliases for metadata only; delivered CSS keeps live, namespaced aliases. */
export function resolvedToken(tokens: Record<string, string>, name: string, fallback: string): string {
  let value = tokens[name] ?? fallback;
  for (let depth = 0; depth < 20 && value.includes('var('); depth++) {
    const next = value.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]+))?\)/g, (match, key: string, alternate: string) => tokens[key] ?? alternate ?? match);
    if (next === value) break;
    value = next;
  }
  return value;
}

/** Adapt a bundled palette to the checked-in React scaffold without token-name collisions. */
export function adaptThemeTokens(sourceCss: string, scaffoldCss: string) {
  const sourceScopes = tokenScopes(sourceCss);
  if (!sourceScopes.light['--bg'] || !sourceScopes.light['--fg'] || !sourceScopes.light['--accent']) throw new Error('Theme source needs background, foreground and accent tokens.');
  const vars = (source: Record<string, string>) => Object.fromEntries([
    ...Object.entries(source).map(([name, value]) => [sourceName(name), value.replace(/--[a-zA-Z_][\w-]*/g, sourceName)]),
    ...Object.entries(semanticSources).map(([name, source]) => [`--${name}`, `var(${sourceName(source)})`]),
  ]);
  const light = vars(sourceScopes.light);
  const dark = Object.keys(sourceScopes.dark).length ? vars({...sourceScopes.light, ...sourceScopes.dark}) : undefined;
  const start = scaffoldCss.indexOf(':root');
  if (start < 0) throw new Error('Shared component scaffold has no root tokens.');
  const scaffold = scaffoldCss.slice(start)
    .replace(/:root\s*\{[\s\S]*?\n\}/, `:root {\n${cssDeclarations(light)}\n}${dark ? `\n.dark {\n${cssDeclarations(dark)}\n}` : ''}`)
    .replace(/--radius-(sm|md|lg|xl)\s*:[^;]+;/g, (_match, size: string) => `--radius-${size}: var(${sourceName(`radius-${size === 'xl' ? 'lg' : size}`)});`)
    .replace(/(html\s*\{\s*)font-family\s*:[^;]+;/, '$1font-family: var(--font-sans);');
  // Keep imports before declarations. Original source files remain unchanged and separately retrievable.
  const css = scaffoldCss.slice(0, start) + sourceCss.replace(/--[a-zA-Z_][\w-]*/g, sourceName) + '\n\n' + scaffold;
  return {css, cssVars: {light, ...(dark ? {dark} : {})}, sourceTokens: sourceScopes.light};
}
