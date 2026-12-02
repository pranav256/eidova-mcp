import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { LocalFileStore, MAX_DOCUMENT_BYTES, type JsonStore } from '../src/store.js';
import { createUsageTracker } from '../src/usage.js';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createServer } from '../src/mcp.js';

class BoundedMemoryStore implements JsonStore {
  readonly records = new Map<string, unknown>();
  async get<T>(key: string): Promise<T | null> { return structuredClone((this.records.get(key) as T | undefined) ?? null); }
  async set(key: string, value: unknown) {
    assert.ok(Buffer.byteLength(JSON.stringify(value)) <= MAX_DOCUMENT_BYTES);
    this.records.set(key, structuredClone(value));
  }
  async update<T>(key: string, update: (current: T | null) => T) {
    const value = update(await this.get<T>(key));
    await this.set(key, value);
    return value;
  }
}

test('usage keeps bounded aggregates and discards call arguments', async () => {
  const directory=await mkdtemp(path.join(os.tmpdir(),'eidova-usage-'));
  try {
    const store=new LocalFileStore(directory),tracker=createUsageTracker(store);
    tracker.record('find-design-system',{query:'private prompt text'},{clientName:'agent',clientVersion:'1.0',durationMs:19});
    tracker.record('get-design-system-kit',{brandCss:'secret styles'},{clientName:'agent',clientVersion:'1.0',durationMs:31,isError:true});
    const [today]=await tracker.read();
    assert.equal(today?.total,2);
    assert.equal(today?.errors,1);
    assert.equal(today?.durationMs,50);
    assert.equal(today?.tools['find-design-system'].calls,1);
    assert.equal(today?.tools['get-design-system-kit'].errors,1);
    assert.equal(today?.clients['agent@1.0'],2);
    const stored=await readFile(path.join(directory,'usage','aggregate.json'),'utf8');
    assert.doesNotMatch(stored,/private prompt text|secret styles/);
    tracker.record('bad name with input',{apiKey:'secret'},{clientName:'x'.repeat(100),durationMs:Infinity});
    const state=JSON.stringify(await tracker.read());
    assert.doesNotMatch(state,/apiKey|secret|x{65}/);
    assert.match(state,/"unknown"/);
  } finally { await rm(directory,{recursive:true,force:true}); }
});

test('MCP records successful and failed tool calls without their input', async () => {
  const directory=await mkdtemp(path.join(os.tmpdir(),'eidova-usage-mcp-'));
  try {
    const store=new LocalFileStore(directory),tracker=createUsageTracker(store);
    const server=createServer(store,undefined,undefined,tracker.record);
    const client=new Client({name:'usage-fixture',version:'1'});
    const [clientTransport,serverTransport]=InMemoryTransport.createLinkedPair();
    try {
      await server.connect(serverTransport); await client.connect(clientTransport);
      assert.ok(!(await client.callTool({name:'get-ui-principle',arguments:{topic:'spacing',context:'private context'}})).isError);
      assert.equal((await client.callTool({name:'get-design-system-kit',arguments:{target:'unsupported'}})).isError,true);
      for (const name of ['missing-tool-1', 'missing-tool-2', 'constructor']) assert.equal((await client.callTool({name,arguments:{}})).isError,true);
      const [today]=await tracker.read();
      assert.equal(today?.total,5);
      assert.equal(today?.errors,4);
      assert.equal(today?.clients['usage-fixture@1'],5);
      assert.equal(today?.tools.unknown.calls,3);
      assert.deepEqual(Object.keys(today.tools).sort(),['get-design-system-kit','get-ui-principle','unknown']);
      const stored=JSON.stringify(await tracker.read());
      assert.doesNotMatch(stored,/private context|target.*unsupported/);
    } finally { await client.close(); await server.close(); }
  } finally { await rm(directory,{recursive:true,force:true}); }
});

test('usage compacts existing poisoned counters and bounds new names and retained days', async () => {
  const store = new BoundedMemoryStore();
  const date = (daysAgo: number) => new Date(Date.now() - daysAgo * 86_400_000).toISOString().slice(0, 10);
  const history = Array.from({ length: 30 }, (_, index) => ({ date: date(index + 1), total: 1, errors: 0, durationMs: 1, tools: { 'find-design-system': { calls: 1, errors: 0, durationMs: 1 } } as Record<string, { calls: number; errors: number; durationMs: number }>, clients: {} }));
  for (let index = 0; index < 2000; index++) history[0].tools[`missing-${index}-${'x'.repeat(45)}`] = { calls: 1, errors: 1, durationMs: 1 };
  history[0].total += 2000; history[0].errors += 2000; history[0].durationMs += 2000;
  await store.set('usage/aggregate', { version: 1, days: history });
  const tracker = createUsageTracker(store);
  tracker.record('find-design-system', undefined);
  for (let index = 0; index < 2500; index++) tracker.record(`missing-${index}-${'x'.repeat(45)}`, undefined, { isError: true });
  tracker.record('find-design-system', undefined);
  const days = await tracker.read();
  assert.equal(days.length, 30);
  assert.equal(days[0].date, date(0)); assert.equal(days.at(-1)?.date, date(29));
  assert.equal(days[0].total, 2502); assert.equal(days[0].errors, 2500);
  assert.equal(days[0].tools['find-design-system'].calls, 2);
  assert.equal(days[1].total, 2001); assert.equal(days[1].tools['find-design-system'].calls, 1);
  for (const day of days) {
    assert.ok(Object.keys(day.tools).length <= 64);
    assert.equal(Object.values(day.tools).reduce((total, counts) => total + counts.calls, 0), day.total);
  }
  assert.ok(Buffer.byteLength(JSON.stringify(await store.get('usage/aggregate'))) <= MAX_DOCUMENT_BYTES);
});

test('usage reports storage failures without caller or error details and resumes later writes', async () => {
  const store = new BoundedMemoryStore();
  const update = store.update.bind(store);
  let fail = true;
  store.update = async (key, change) => { if (fail) throw new Error('SECRET_STORAGE_DETAILS'); return update(key, change); };
  const messages: string[] = [];
  const log = mock.method(process.stderr, 'write', (chunk: unknown) => { messages.push(String(chunk)); return true; });
  try {
    const tracker = createUsageTracker(store);
    tracker.record('find-design-system', { key: 'SECRET_CALLER_DATA' });
    assert.deepEqual(await tracker.read(), []);
    assert.deepEqual(messages.map(message => JSON.parse(message)), [{ operation: 'usage-write', errorClass: 'storage' }]);
    fail = false; tracker.record('find-design-system', undefined);
    assert.equal((await tracker.read())[0].total, 1);
    assert.doesNotMatch(messages.join(''), /SECRET/);
  } finally { log.mock.restore(); }
});

