import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createServer } from '../src/mcp.js';
import { findWebsiteThemes, getWebsiteTheme, websiteThemeCount } from '../src/website-themes.js';

const store = { get: async () => null, set: async () => { throw new Error('Read-only test'); }, update: async () => { throw new Error('Read-only test'); } };

test('all Recent website directions are searchable as complete themes', async () => {
  assert.equal(await websiteThemeCount(), 165);
  const page = await findWebsiteThemes('', 20, 160);
  assert.equal(page.totalThemes, 165);
  assert.equal(page.matches.length, 5);
  assert.equal(page.nextOffset, null);
  const result = await findWebsiteThemes('Shopify Expo Mode', 5);
  assert.equal(result.matches[0].id, 'recent-0l89gp5');
  assert.ok(result.matches[0].previewUrl.includes('/preview?path=index.html'));
  assert.ok(result.matches[0].entrypointUri.endsWith('/files/index.html'));
});

test('selected website themes return full source and exact file URIs', async () => {
  const theme = await getWebsiteTheme('recent-0l89gp5');
  assert.ok(theme);
  assert.equal(theme.status, 'ready');
  assert.equal(theme.entrypoint, 'index.html');
  assert.equal(theme.sourceFiles[0].path, 'index.html');
  assert.ok(theme.sourceFiles.some(file => file.path === 'index.html' && file.content?.includes('<!doctype html>')));
  assert.ok(theme.sourceFiles.some(file => file.path.endsWith('.css') && file.content));
  assert.ok(theme.sourceFiles.some(file => file.path.endsWith('.js') && file.content));
  assert.ok(theme.files.every(file => file.uri.startsWith('design://eidova/design-templates/recent-0l89gp5/files/')));
  assert.match(theme.licenseText!, /MIT License/);
  assert.match(theme.licenseScope, /third-party fonts/);
  const reference = await getWebsiteTheme('recent-3lhe3e6', ['preview.json']);
  assert.match(reference!.assetNote!, /Check source and license/);
  const fonts = (await findWebsiteThemes('recent-3lhe3e6')).matches[0].fontFiles;
  assert.ok(fonts.length > 0);
  assert.ok(fonts.every(file => !Object.hasOwn(file, 'license')));
  assert.equal(await getWebsiteTheme('not-a-theme'), null);
});

test('agents can browse and retrieve a website theme through MCP tools', async () => {
  const server = createServer(store);
  const client = new Client({ name: 'website-theme-test', version: '1' });
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  try {
    await server.connect(serverTransport);
    await client.connect(clientTransport);
    const found = await client.callTool({ name: 'find-website-theme', arguments: { query: 'radar', limit: 5 } });
    assert.notEqual(found.isError, true);
    const match = JSON.parse((found.content as { text: string }[])[0].text).matches[0];
    assert.equal(match.id, 'recent-0flzv7d');
    assert.equal(match.next.tool, 'get-website-theme');
    const selected = await client.callTool({ name: 'get-website-theme', arguments: { themeId: 'recent-0l89gp5', paths: ['index.html', 'styles.css'] } });
    assert.notEqual(selected.isError, true);
    assert.match((selected.content as { text: string }[])[0].text, /index\.html/);
    assert.ok((selected.structuredContent as { sourceFiles: { path: string; content?: string }[] }).sourceFiles.some(file => file.path === 'styles.css' && file.content));
  } finally {
    await client.close();
    await server.close();
  }
});
