import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { LocalFileStore } from '../src/store.js';
import { createUsageTracker } from '../src/usage.js';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createServer } from '../src/mcp.js';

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
      const [today]=await tracker.read();
      assert.equal(today?.total,2);
      assert.equal(today?.errors,1);
      assert.equal(today?.clients['usage-fixture@1'],2);
      const stored=JSON.stringify(await tracker.read());
      assert.doesNotMatch(stored,/private context|target.*unsupported/);
    } finally { await client.close(); await server.close(); }
  } finally { await rm(directory,{recursive:true,force:true}); }
});


