import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {InMemoryTransport} from '@modelcontextprotocol/sdk/inMemory.js';
import {createServer} from '../src/mcp.js';
import {LocalFileStore} from '../src/store.js';
import {getReviewRules} from '../src/guidance.js';

test('default discovery includes all public tools and matches capabilities',async()=>{
  const directory=await mkdtemp(path.join(os.tmpdir(),'eidova-default-discovery-'));
  const server=createServer(new LocalFileStore(directory));
  const client=new Client({name:'default-discovery-test',version:'1'});const[a,b]=InMemoryTransport.createLinkedPair();
  try {
    await server.connect(b);await client.connect(a);
    const tools=(await client.listTools()).tools;
    assert.equal(tools.length,43);
    const result=await client.callTool({name:'get-capabilities',arguments:{}});
    const capabilities=JSON.parse((result.content as {text:string}[])[0].text);
    assert.equal(Object.hasOwn(capabilities,'profile'),false);
    assert.deepEqual(capabilities.tools.sort(),tools.map(tool=>tool.name).sort());
    assert.match(capabilities.endpoint,/\/mcp$/);
    assert.equal(Object.hasOwn(capabilities,'fullEndpoint'),false);assert.equal(Object.hasOwn(capabilities,'coreEndpoint'),false);
  } finally {await client.close();await server.close();assert.equal(path.dirname(directory),os.tmpdir());await rm(directory,{recursive:true,force:true});}
});

test('public discovery stays compact and typed while preserving executable validation',async()=>{
  const directory=await mkdtemp(path.join(os.tmpdir(),'eidova-discovery-'));
  const server=createServer(new LocalFileStore(directory));
  const client=new Client({name:'plain-mcp-client',version:'1'});const[a,b]=InMemoryTransport.createLinkedPair();
  try {
    await server.connect(b);await client.connect(a);
    const list=await client.listTools();assert.equal(list.tools.length,43);assert.ok(Buffer.byteLength(JSON.stringify(list))<=70*1024);
    assert.ok(list.tools.filter(tool=>!['create-design-system','set-design-config'].includes(tool.name)).every(tool=>tool.annotations?.readOnlyHint));
    assert.ok(list.tools.filter(tool=>['create-design-system','set-design-config'].includes(tool.name)).every(tool=>tool.annotations?.readOnlyHint===false));
    assert.ok(!list.tools.some(tool=>tool.name==='set-team-rules'));
    const review=list.tools.find(tool=>tool.name==='review-ui-code')!;
    assert.equal((review.inputSchema.properties!.files as {maxItems:number}).maxItems,24);
    assert.equal((await client.callTool({name:'review-ui-code',arguments:{files:[{path:'server.ts'}]}})).isError,true);
    assert.equal((await client.callTool({name:'get-design-system-kit',arguments:{target:'react',designSystemId:'unknown'}})).isError,true);
    const search=await client.callTool({name:'find-design-system',arguments:{query:'minimal SaaS dashboard'}});assert.ok(!search.isError);assert.ok(Buffer.byteLength(JSON.stringify(search))<=8*1024);
    const data=search.structuredContent as {matches:{id:string;family:string}[]};assert.ok(data.matches.length>0);assert.equal(new Set(data.matches.map(item=>item.family)).size,data.matches.length);
    const kit=await client.callTool({name:'get-design-system-kit',arguments:{target:'react',designSystemId:'vercel',component:'button'}});
    const details=kit.structuredContent as Record<string,unknown>;
    assert.ok(!kit.isError);assert.match(JSON.stringify(details.componentFiles),/buttonVariants/);
    assert.equal((details.iconLibrary as {id:string}).id,'lucide');
    assert.match(String(details.viewUrl),/\/registry\/vercel\/globals\.json$/);
    assert.doesNotMatch(String(details.installCommand),/ -o\b/);
    assert.equal((await client.callTool({name:'get-design-system-kit',arguments:{target:'react',designSystemId:'vercel',component:'missing-component'}})).isError,true);
    const table=await client.callTool({name:'get-design-system-kit',arguments:{target:'react',designSystemId:'lumen-dark',component:['table']}});
    assert.ok(!table.isError);
    const tableKit=table.structuredContent as {componentFiles:{path:string;content:string}[];installCommand:string};
    assert.ok(tableKit.componentFiles.some(file=>file.path.endsWith('/table.tsx')));
    assert.match(tableKit.installCommand,/\/table\.json/);
    assert.doesNotMatch(tableKit.installCommand,/\/all\.json/);
    assert.ok(!Object.hasOwn(list.tools.find(tool=>tool.name==='get-design-system-kit')!.inputSchema.properties!,'components'));
    for (const selection of [{component:[]},{component:['button','missing-component']}]) {
      assert.equal((await client.callTool({name:'get-design-system-kit',arguments:{target:'react',designSystemId:'vercel',...selection}})).isError,true);
    }
    assert.equal((await client.callTool({name:'find-design-system',arguments:{query:' ',limit:99}})).isError,true);
    const resource=await client.readResource({uri:'design://principles/ux/forms'});assert.match(JSON.stringify(resource),/label/i);
    const rules=await getReviewRules();const rule=await client.readResource({uri:'design://review-rules/'+encodeURIComponent(rules[0].id)});assert.match(JSON.stringify(rule),/content/);
    await assert.rejects(client.readResource({uri:'design://review-rules/'+encodeURIComponent(rules[0].id.replace(/^rule\/eidova\//,'rule/'+['open','design'].join('-')+'/'))}),/not found/);
    const workflow=await client.readResource({uri:'design://workflow/v1'});
    const workflowText=JSON.stringify(workflow);
    assert.match(workflowText,/version 1/);
    assert.match(workflowText,/Choosing a theme is optional/);
    assert.match(workflowText,/the agent compares distinct families/);
    for(const route of ['get-three-js-guide','gsap-scrolltrigger','gsap-react','motion-brief','get-motion-guide'])assert.ok(workflowText.includes(route),route);
    assert.match(workflowText,/upstream pointers rather than complete local workflows/);
    assert.match(workflowText,/without hosted project execution, GPU rendering/);
    assert.doesNotMatch(workflowText,/unslop/i);
    const instructions=client.getInstructions()??'';
    assert.ok(instructions.length<1000);
    assert.match(instructions,/Theme choice is optional/);
    assert.match(instructions,/animation, scroll\/parallax or 3D effects/);
    assert.match(instructions,/coding host implements and runs/);
    assert.equal((await client.listPrompts()).prompts.length,3);
    assert.match(JSON.stringify(await client.getPrompt({name:'choose-theme'})),/existing product design/);
  } finally {await client.close();await server.close();assert.equal(path.dirname(directory),os.tmpdir());await rm(directory,{recursive:true,force:true});}
});

test('owner discovery adds private rule storage and stays within the size budget',async()=>{
  const directory=await mkdtemp(path.join(os.tmpdir(),'eidova-owner-discovery-'));
  const server=createServer(new LocalFileStore(directory),'owner');const client=new Client({name:'owner-client',version:'1'});const[a,b]=InMemoryTransport.createLinkedPair();
  try {await server.connect(b);await client.connect(a);const list=await client.listTools();assert.equal(list.tools.length,44);assert.ok(Buffer.byteLength(JSON.stringify(list))<=70*1024);assert.ok(list.tools.some(tool=>tool.name==='set-team-rules'));assert.ok((client.getInstructions()??'').length<1000);}
  finally {await client.close();await server.close();assert.equal(path.dirname(directory),os.tmpdir());await rm(directory,{recursive:true,force:true});}
});
