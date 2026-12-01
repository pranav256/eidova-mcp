import { baseUrl } from './public-url.js';
import { bundledEntries, bundledFile, entryUri, fileUri, type BundledEntry } from './bundled-resources.js';

type ThemePreview = { status?: string; referenceTitle?: string; deviations?: string; assetNote?: string; license?: string; designAnalysis?: Record<string, unknown> };
type WebsiteTheme = { entry: BundledEntry; name: string; referenceTitle?: string; preview: ThemePreview; searchText: string };

let themesPromise: Promise<WebsiteTheme[]> | undefined;
const textFiles = /\.(?:html|css|js|mjs|json|md|svg|txt)$/i;
const inlineBudget = 96_000;
const inlineFileLimit = 24_000;

function websiteThemes(): Promise<WebsiteTheme[]> {
  if (!themesPromise) {
    const pending: Promise<WebsiteTheme[]> = (async () => {
      const entries = (await bundledEntries()).filter(entry => entry.kind === 'design-templates' && entry.id.startsWith('recent-'));
      const themes = await Promise.all(entries.map(async entry => {
        const [skill, previewFile] = await Promise.all([
          bundledFile(entry.kind, entry.id, 'SKILL.md'),
          bundledFile(entry.kind, entry.id, 'preview.json'),
        ]);
        const skillText = skill?.bytes.toString('utf8') ?? '';
        const preview: ThemePreview = previewFile ? JSON.parse(previewFile.bytes.toString('utf8')) as ThemePreview : {};
        const name = skillText.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? entry.name.replace(/\s+reconstruction$/i, '');
        const description = `${entry.id} ${name} ${preview.referenceTitle ?? ''} ${entry.description} ${entry.category} ${entry.license} ${skillText} ${JSON.stringify(preview)}`;
        return { entry, name, ...(preview.referenceTitle ? { referenceTitle: preview.referenceTitle } : {}), preview, searchText: description.toLowerCase() };
      }));
      return themes.sort((a, b) => a.entry.id.localeCompare(b.entry.id));
    })();
    themesPromise = pending;
  }
  return themesPromise!;
}

const websiteEntrypoint = (entry: BundledEntry) => entry.preview?.type === 'html' ? entry.preview.path : entry.entrypoint;
const previewUrl = (entry: BundledEntry) => `${baseUrl()}/api/resources/${entry.kind}/${entry.id}/preview?path=${encodeURIComponent(websiteEntrypoint(entry))}`;

export async function websiteThemeCount() {
  return (await websiteThemes()).length;
}

export async function findWebsiteThemes(query = '', limit = 10, offset = 0) {
  const themes = await websiteThemes();
  const terms = query.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const exact = query.trim().toLowerCase();
  const matches = themes.filter(theme => terms.every(term => theme.searchText.includes(term)))
    .map(theme => ({ theme, score: terms.reduce((sum, term) => sum + (theme.name.toLowerCase().includes(term) ? 3 : 1), 0) }))
    .sort((a, b) => Number(b.theme.entry.id === exact) - Number(a.theme.entry.id === exact)
      || Number(b.theme.name.toLowerCase() === exact) - Number(a.theme.name.toLowerCase() === exact)
      || b.score - a.score || a.theme.entry.id.localeCompare(b.theme.entry.id));
  return {
    status: 'ready', query, totalThemes: themes.length, totalMatches: matches.length, offset,
    nextOffset: offset + limit < matches.length ? offset + limit : null,
    matches: matches.slice(offset, offset + limit).map(({ theme }) => ({
      id: theme.entry.id,
      name: theme.name,
      ...(theme.referenceTitle ? { referenceTitle: theme.referenceTitle } : {}),
      description: theme.entry.description,
      license: theme.entry.license,
      sourceUri: entryUri(theme.entry),
      entrypointUri: fileUri(theme.entry, websiteEntrypoint(theme.entry)),
      previewUrl: previewUrl(theme.entry),
      fileCount: theme.entry.files.length,
      fontFiles: theme.entry.files.filter(file => /\.(?:woff2?|ttf|otf)$/i.test(file.path)).map(file => ({ path: file.path, uri: fileUri(theme.entry, file.path) })),
      next: { tool: 'get-website-theme', arguments: { themeId: theme.entry.id } },
    })),
  };
}

export async function getWebsiteTheme(themeId: string, paths?: string[]) {
  const theme = (await websiteThemes()).find(item => item.entry.id === themeId);
  if (!theme) return null;

  const { entry } = theme;
  const chosen = paths ? [...new Set(paths)] : entry.files
    .filter(file => !file.binary && textFiles.test(file.path))
    .sort((a, b) => Number(b.path === websiteEntrypoint(entry)) - Number(a.path === websiteEntrypoint(entry))
      || Number(/^(?:DESIGN|SKILL|preview)\.md?$/i.test(b.path)) - Number(/^(?:DESIGN|SKILL|preview)\.md?$/i.test(a.path))
      || a.path.localeCompare(b.path))
    .map(file => file.path);
  const sourceFiles: { path: string; uri: string; bytes: number; mimeType: string; content?: string; readMore?: { tool: string; arguments: { uri: string; offset: number; limit: number } } }[] = [];
  let used = 0;
  for (const path of chosen) {
    const metadata = entry.files.find(file => file.path === path);
    if (!metadata) throw new Error(`Unknown theme file: ${path}`);
    const uri = fileUri(entry, path);
    const file = await bundledFile(entry.kind, entry.id, path);
    if (!file) throw new Error(`Theme file is unavailable: ${path}`);
    const characters = metadata.binary ? 0 : Array.from(file.bytes.toString('utf8')).length;
    const mayInline = !metadata.binary && characters <= inlineFileLimit && used + characters <= inlineBudget;
    sourceFiles.push({
      path, uri, bytes: metadata.bytes, mimeType: metadata.mimeType ?? 'text/plain',
      ...(mayInline ? { content: file.bytes.toString('utf8') } : {}),
      ...(!mayInline && !metadata.binary ? { readMore: { tool: 'read-resource', arguments: { uri, offset: 0, limit: 12000 } } } : {}),
    });
    if (mayInline) used += characters;
  }
  const files = entry.files.map(file => ({
    path: file.path, uri: fileUri(entry, file.path), bytes: file.bytes,
    sha256: file.sha256, binary: file.binary, mimeType: file.mimeType ?? 'application/octet-stream',
  }));
  const license = await bundledFile(entry.kind, entry.id, 'LICENSE');
  return {
    status: 'ready',
    id: entry.id,
    name: theme.name,
    ...(theme.referenceTitle ? { referenceTitle: theme.referenceTitle } : {}),
    description: entry.description,
    license: entry.license,
    licenseScope: 'The package license does not establish redistribution rights for third-party fonts, images or trademarks. Verify their notices or replace them before publishing a derived site.',
    previewStatus: theme.preview.status ?? 'not-recorded',
    deviations: theme.preview.deviations,
    ...(theme.preview.assetNote ? { assetNote: theme.preview.assetNote } : {}),
    sourceUri: entryUri(entry),
    previewUrl: previewUrl(entry),
    entrypoint: websiteEntrypoint(entry),
    sourceFiles,
    files,
    ...(license ? { licenseText: license.bytes.toString('utf8') } : {}),
    attributionUris: entry.attributionUris ?? [],
    fontFiles: entry.files.filter(file => /\.(?:woff2?|ttf|otf)$/i.test(file.path)).map(file => ({ path: file.path, uri: fileUri(entry, file.path), bytes: file.bytes })),
    fontLoading: 'Keep this theme’s declared typography. Load its font files only when this theme is selected; review the package license before redistributing font binaries.',
    use: 'Start from the complete HTML entrypoint and companion styles/scripts. Replace sample copy and product details, preserve the responsive composition and working interactions, and retrieve any source file by its listed read-resource URI. Binary assets are linked, not embedded in this response.',
  };
}
