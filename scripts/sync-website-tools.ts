import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {InMemoryTransport} from '@modelcontextprotocol/sdk/inMemory.js';
import {createServer} from '../src/mcp.js';
import {LocalFileStore} from '../src/store.js';

const file=path.resolve(process.argv[2]??'../eidova-website/src/showcase-data.json');
const data=JSON.parse(await readFile(file,'utf8'));
const directory=await mkdtemp(path.join(tmpdir(),'eidova-tool-directory-'));
try {
  const server=createServer(new LocalFileStore(directory));
  const client=new Client({name:'website-tool-sync',version:'1'});
  const[a,b]=InMemoryTransport.createLinkedPair();
  let tools;
  try {
    await server.connect(b);await client.connect(a);
    tools=(await client.listTools()).tools;
  } finally {await client.close();await server.close();}
  data.tools=tools.map(tool=>({
    name:tool.name,description:tool.description,
    category:data.tools.find((entry:any)=>entry.name===tool.name)?.category??'Tools',
    parameters:Object.entries(tool.inputSchema.properties??{}).map(([name,value])=>{
      const schema=value as any;
      return {name,type:schema.type??(schema.anyOf?'union':'object'),required:(tool.inputSchema.required??[]).includes(name),choices:schema.enum??[]};
    }),
  }));
  data.publicTools=data.tools.length;
  await writeFile(file,JSON.stringify({publicTools:data.publicTools,tools:data.tools},null,2)+'\n');
  console.log(`Synced ${data.tools.length} tools to ${file}`);
} finally {await rm(directory,{recursive:true,force:true});}
