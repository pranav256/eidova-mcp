import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { assertWebsiteSourceReview } from './website-source-review-gate.mjs';

const endpoint = process.argv[2] ?? 'http://localhost:3000/mcp';
const website = resolve(process.argv[3] ?? '../eidova-website');
const output = resolve('.work/verification');
await mkdir(output, { recursive: true });
const client = new Client({ name: 'eidova-website-source-review', version: '0.1.0' });
await client.connect(process.env.MCP_PRIVATE_ARCHIVE
  ? new StdioClientTransport({command:process.execPath,args:[resolve('scripts/start-private.mjs'),resolve(process.env.MCP_PRIVATE_ARCHIVE)]})
  : new StreamableHTTPClientTransport(new URL(endpoint)));
try {
  const rules = await client.callTool({ name: 'get-review-rules', arguments: { category: 'all' } });
  assert.ok(!rules.isError, 'Review rules failed');
  const paths = ['App.tsx', 'SiteLayout.tsx', 'PlaygroundPage.tsx', 'Playground.tsx', 'QuickStart.tsx', 'ResourceLibrary.tsx', 'Docs.tsx', 'PageThemePicker.tsx', 'styles.css', 'theme.css', 'home.css', 'playground.css', 'quick-start.css', 'resources.css', 'docs.css', 'page-theme-picker.css', 'theme.ts', 'components/CopyButton.tsx', 'components/ui/button.tsx', 'components/ui/input.tsx', 'components/ui/textarea.tsx', 'main.tsx', 'previews/Specimen.tsx', 'previews/specimen.css'];
  const files = await Promise.all(paths.map(async path => ({ path, content: await readFile(join(website, 'src', path), 'utf8') })));
  const source = await client.callTool({ name: 'review-ui-code', arguments: { files } });
  await writeFile(join(output, 'website-source-review.json'), JSON.stringify({ rules, source }, null, 2));
  assertWebsiteSourceReview(source);
  const report = source.content.filter(item => item.type === 'text').map(item => item.text).join('\n');
  console.log(report.split('\n')[0]);
} finally {
  await client.close();
}
