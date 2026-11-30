import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { websiteBlueprint, websiteBlueprintSchema } from '../src/website-blueprint.js';
import { bundledFile } from '../src/bundled-resources.js';
import { createServer } from '../src/mcp.js';
import { LocalFileStore } from '../src/store.js';

const brief = { brief: 'An independent ceramics studio', audience: 'Collectors', primaryAction: 'Browse available work', direction: 'editorial' as const };

test('website directions retrieve distinct real composition sources and requested effects only', async () => {
  const uris = new Set<string>();
  for (const direction of ['editorial', 'cinematic', 'typographic', 'product'] as const) {
    const result = await websiteBlueprint(websiteBlueprintSchema.parse({ ...brief, direction }));
    assert.equal(result.resources.length, 1);
    const resource = result.resources[0];
    uris.add(resource.uri);
    const [, kind, id, file] = resource.next.arguments.uri.match(/^design:\/\/eidova\/([^/]+)\/([^/]+)\/files\/(.+)$/)!;
    assert.ok(await bundledFile(kind, id, decodeURIComponent(file)));
    assert.equal(result.status, 'needs-visual-research');
    assert.equal(result.audience, brief.audience);
    assert.equal(result.primaryAction, brief.primaryAction);
    assert.match(result.direction.composition, /opening|Open|Lead/);
    assert.match(result.execution, /does not generate or host/);
  }
  assert.equal(uris.size, 4, 'Directions must have different composition sources, beyond palette aliases.');
  const effects = await websiteBlueprint(websiteBlueprintSchema.parse({ ...brief, effects: ['scroll', '3d', 'shader'], references: [{ url: 'https://example.com', observations: 'Large image beside a compact title', evidence: 'supplied-screenshot' }] }));
  assert.equal(effects.status, 'direction-brief');
  assert.equal(effects.research.visualEvidenceMissing, false);
  assert.match(effects.research.coverage, /completion is not verified/);
  assert.match(effects.research.coverage, /Screenshots alone do not demonstrate interactions/);
  assert.equal(effects.resources.filter(resource => resource.uri.endsWith('/webgl-experience')).length, 1);
  assert.ok(effects.resources.some(resource => resource.uri.endsWith('/gsap-react')));
  assert.match(effects.referenceEvidence.source, /not independently verified/);
  const staticOnly = await websiteBlueprint(websiteBlueprintSchema.parse({ ...brief, references: [{ url: 'https://example.com', observations: 'A grid declaration', evidence: 'source-only' }] }));
  assert.equal(staticOnly.status, 'needs-visual-research');
  assert.equal(staticOnly.research.visualEvidenceMissing, true);
});

test('blueprint discovery and calls preserve validation and evidence limits', async () => {
  const directory = await mkdtemp(path.join(tmpdir(), 'eidova-blueprint-'));
  const server = createServer(new LocalFileStore(directory));
  const client = new Client({ name: 'blueprint-test', version: '1' });
  const [a, b] = InMemoryTransport.createLinkedPair();
  try {
    await server.connect(b); await client.connect(a);
    const tools = (await client.listTools()).tools;
    const tool = tools.find(item => item.name === 'get-website-blueprint')!;
    assert.equal(tool.annotations?.readOnlyHint, true);
    assert.equal(tool.annotations?.openWorldHint, false);
    const result = await client.callTool({ name: 'get-website-blueprint', arguments: brief });
    assert.ok(!result.isError, JSON.stringify(result));
    assert.equal((result.structuredContent as {status:string}).status, 'needs-visual-research');
    assert.equal((await client.callTool({ name: 'get-website-blueprint', arguments: { ...brief, audience: ' ' } })).isError, true);
    assert.equal((await client.callTool({ name: 'get-website-blueprint', arguments: { ...brief, direction: 'unknown' } })).isError, true);
    const response = await client.callTool({ name: 'get-capabilities', arguments: {} });
    const capabilities = JSON.parse((response.content as {text:string}[])[0].text);
    assert.deepEqual(capabilities.tools.sort(), tools.map(tool => tool.name).sort());
    assert.match(client.getInstructions() ?? '', /get-website-blueprint/);
  } finally {
    await client.close(); await server.close(); await rm(directory, { recursive: true, force: true });
  }
});
