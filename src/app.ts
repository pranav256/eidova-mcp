import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import { catalog, registryItem, baseUrl, systemWithComponents } from './catalog.js';
import { iconSvg } from './icons.js';
import { workspaceId } from './workspace.js';
import { createStore } from './store.js';
import { Projects } from './projects.js';
import { apiDispatcher } from './local-api.js';
import { ProjectRulesStore } from './project-rules-store.js';
import { designContext } from './design-context.js';
import { readFile } from 'node:fs/promises';
import { resourcePath } from './resources.js';
import { bundledFile, bundledKinds, bundledManifest, bundledPreviewFile, findBundledEntry, searchResources } from './bundled-resources.js';
import { createUsageTracker } from './usage.js';

export const app = express();
app.disable('x-powered-by');
const mcpPath='/mcp';
const normalizedPath=(req:Request)=>req.path.toLowerCase().replace(/\/$/,'');
const operations=new Set(['initialize','tools/list','tools/call','resources/list','resources/read','resources/templates/list','prompts/list','prompts/get','notifications/initialized']);
let inFlight=0;
app.use((req,res,next)=> {
  const path=normalizedPath(req);
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
  if(path.startsWith('/mcp')||path.startsWith('/api/'))res.setHeader('Cache-Control','no-store');
  if(path===mcpPath||path==='/api/v1/brand-extract/from-url') {
    const requestId=randomUUID(),started=Date.now();res.setHeader('X-Request-Id',requestId);
    res.once('close',()=>process.stderr.write(JSON.stringify({requestId,operation:operations.has(req.body?.method)?req.body.method:path==='/api/v1/brand-extract/from-url'?'extract-from-url':'protocol',durationMs:Date.now()-started,requestBytes:res.locals.requestBytes??0,status:res.statusCode,errorClass:res.locals.errorClass??(!res.writableFinished?'aborted':res.statusCode>=500?'server':res.statusCode>=400?'request':'none')})+'\n'));
  }
  if (path.startsWith('/mcp') || path.startsWith('/api/') || path.startsWith('/registry/')) {
    res.setHeader('Access-Control-Allow-Origin','*');
    res.setHeader('Access-Control-Allow-Headers','Content-Type, Authorization, MCP-Protocol-Version, Mcp-Session-Id');
    res.setHeader('Access-Control-Allow-Methods','GET, POST, PATCH, PUT, OPTIONS');
    if (req.method === 'OPTIONS') {res.status(204).end();return;}
  }
  next();
});
app.use((req,res,next)=> {
  const path=normalizedPath(req);
  if(path!==mcpPath&&path!=='/api/v1/brand-extract/from-url'){next();return;}
  // This is a process memory cap, not a global rate limit; retire rejected connections after the retry response.
  if(inFlight>=16){res.setHeader('Retry-After','2');res.setHeader('Connection','close');res.status(429).json({error:'Server is busy. Retry in two seconds; nothing was changed.'});return;}
  inFlight++;res.once('close',()=>{inFlight--;});next();
});
app.use(express.json({limit:'4mb',strict:true,verify:(_req,res,buffer)=>{(res as Response).locals.requestBytes=buffer.byteLength;}}));
const store=createStore();
const usage=createUsageTracker(store);
app.get('/health',(_req,res)=>res.json({status:'ok',name:'Eidova MCP',version:'0.2.0'}));
app.get('/api/usage',async(req,res)=>{
  const expected=process.env.EIDOVA_USAGE_KEY;
  const supplied=req.headers.authorization?.match(/^Bearer (.+)$/)?.[1]??'';
  if(!expected||expected.length<32){res.status(503).json({error:'Usage reports are not configured. Set a dedicated EIDOVA_USAGE_KEY.'});return;}
  const expectedBytes=Buffer.from(expected),suppliedBytes=Buffer.from(supplied);
  if(expectedBytes.length!==suppliedBytes.length||!timingSafeEqual(expectedBytes,suppliedBytes)){res.status(401).json({error:'A valid usage-report key is required.'});return;}
  res.setHeader('Cache-Control','no-store');
  res.json({retentionDays:30,privacy:'Aggregated tool calls, client names, errors and durations only. Prompts, arguments, outputs and workspace keys are not stored.',days:await usage.read()});
});
app.get('/api/catalog',async (_req,res)=>{res.setHeader('Cache-Control','public,max-age=300');res.json(await catalog());});
app.get('/api/resources',async (req,res)=>{
  const {query='',kind,offset='0'}=req.query;
  if(typeof query!=='string'||query.length>500||kind!==undefined&&!(bundledKinds as readonly string[]).includes(String(kind))||typeof kind==='object'||typeof offset!=='string'||!/^\d{1,4}$/.test(offset)||Number(offset)>1000){res.status(400).json({error:'Use query text, a resource kind from the catalog, and an offset from 0 to 1000.'});return;}
  res.setHeader('Cache-Control','public,max-age=300');res.json(await searchResources(query,kind as string|undefined,20,Number(offset)));
});
app.get('/api/resources/:kind/:id',async (req,res)=>{
  const entry=await findBundledEntry(req.params.kind,req.params.id);
  if(!entry){res.status(404).json({error:'Bundled resource not found'});return;}
  res.setHeader('Cache-Control','public,max-age=300');res.json(await bundledManifest(entry));
});
app.get('/api/resources/license',async (_req,res)=>{
  res.setHeader('Cache-Control','public,max-age=300');
  res.attachment('LICENSE');res.type('text/plain').send(await readFile(resourcePath('content/eidova/LICENSE')));
});
app.get('/api/resources/:kind/:id/file',async (req,res)=>{
  if(typeof req.query.path!=='string'){res.status(400).json({error:'Supply the path listed in the resource manifest'});return;}
  const file=await bundledFile(req.params.kind,req.params.id,req.query.path);
  if(!file){res.status(404).json({error:'Bundled file not found'});return;}
  res.setHeader('Cache-Control','public,max-age=300');
  res.setHeader('Content-Security-Policy',"sandbox; default-src 'none'");
  res.attachment(req.query.path.split('/').at(-1)!);
  res.type('application/octet-stream').send(file.bytes);
});
app.get('/api/resources/:kind/:id/preview',async (req,res)=>{
  if(typeof req.query.path!=='string'){res.status(400).json({error:'Choose an HTML file from the resource manifest'});return;}
  const entry=await findBundledEntry(req.params.kind,req.params.id);
  const file=entry?.files.find(file=>file.path===req.query.path&&file.mimeType==='text/html');
  if(!entry||!file){res.status(404).json({error:'HTML preview not found'});return;}
  const path=`${entry.sourcePath??entry.kind+'/'+entry.id}/${file.path}`;
  res.redirect('/api/resource-previews/'+path.split('/').map(encodeURIComponent).join('/'));
});
app.get('/api/resource-previews/*file',async (req,res)=>{
  const path=Array.isArray(req.params.file)?req.params.file.join('/'):req.params.file;
  const file=await bundledPreviewFile(path);
  if(!file){res.status(404).json({error:'Preview asset not found'});return;}
  // Opaque previews cannot read the host's workspace keys or submit network actions.
  res.setHeader('Content-Security-Policy',"sandbox allow-scripts; default-src 'none'; script-src 'self' 'unsafe-inline' https:; style-src 'self' 'unsafe-inline' https:; img-src 'self' data: blob: https:; font-src 'self' data: https:; media-src 'self' data: blob: https:; connect-src 'none'; form-action 'none'; object-src 'none'; frame-src 'none'; base-uri 'self'");
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Cache-Control','public,max-age=300');
  const mimeType=file.metadata.mimeType??'application/octet-stream';
  if(mimeType==='text/html') {
    const directory=path.split('/').slice(0,-1).map(encodeURIComponent).join('/');
    const base=`<base href="/api/resource-previews/${directory}/">`;
    const bridge='<script>addEventListener("DOMContentLoaded",()=>parent.postMessage({type:"eidova-preview-ready"},"*"));addEventListener("keydown",event=>{if(event.key==="Escape"&&!document.querySelector("dialog[open]"))setTimeout(()=>{if(!event.defaultPrevented)parent.postMessage({type:"eidova-preview-escape"},"*");},0);});</script>';
    const html=file.bytes.toString('utf8').replace(/<base\b[^>]*>/gi,'');
    res.type(mimeType).send(/<head\b[^>]*>/i.test(html)?html.replace(/<head\b[^>]*>/i,head=>head+base+bridge):base+bridge+html);
  } else res.type(mimeType).send(file.bytes);
});
app.get('/api/design-systems/:id/design.md',async (req,res)=> {
  const markdown=await designContext(req.params.id);
  if(markdown===null){res.status(404).json({error:'Design system not found'});return;}
  res.setHeader('Cache-Control','public,max-age=300');
  res.setHeader('Content-Disposition','attachment; filename="DESIGN.md"');
  res.type('text/markdown').send(markdown);
});
app.post('/api/workspace-key',(_req,res)=> {
  res.json({key:randomBytes(32).toString('base64url'),note:'Keep this workspace capability key private. It is not recoverable by an email account.'});
});
app.get('/registry/:system/:component.json',async (req,res)=> {
  try {res.setHeader('Cache-Control','public,max-age=300');res.json(await registryItem(req.params.system,req.params.component));}
  catch {res.status(404).json({error:'Registry item not found'});}
});
app.get('/icons/lucide/:name.svg',async (req,res)=> {
  const svg=await iconSvg(req.params.name);
  if (!svg) {res.status(404).end();return;}
  res.type('image/svg+xml').send(svg);
});
function identity(req:Request) {
  const bearer=req.headers.authorization?.match(/^Bearer ([A-Za-z0-9_-]+)$/)?.[1];
  if (req.headers.authorization && !bearer) throw new Error('Use Authorization: Bearer <workspace-key>.');
  return workspaceId(bearer);
}
app.all(mcpPath,async (req,res)=> {
  if (req.method !== 'POST') {res.status(405).json({jsonrpc:'2.0',error:{code:-32000,message:'Use MCP Streamable HTTP POST requests.'},id:null});return;}
  let owner:string|undefined;
  try {owner=identity(req);} catch {res.status(401).json({error:'Invalid workspace key format'});return;}
  const [{createServer},{StreamableHTTPServerTransport}]=await Promise.all([
    import('./mcp.js'),import('@modelcontextprotocol/sdk/server/streamableHttp.js'),
  ]);
  const server=createServer(store,owner,undefined,usage.record);
  const transport=new StreamableHTTPServerTransport({sessionIdGenerator:undefined,enableJsonResponse:true});
  const close=()=> {void transport.close();void server.close();};
  res.on('close',close);
  try {await server.connect(transport);await transport.handleRequest(req,res,req.body);}
  catch {res.locals.errorClass='transport';if (!res.headersSent) res.status(500).json({error:'MCP request failed'});close();}
});
app.all(/^\/api\/(?:projects|fragments|v1)\//,async (req,res)=> {
  let owner:string|undefined;
  try {owner=identity(req);} catch {res.status(401).json({error:'Invalid workspace key format'});return;}
  const response=await apiDispatcher(new Projects(store,owner),new ProjectRulesStore(store,owner))(baseUrl()+req.originalUrl,{method:req.method,body:['GET','HEAD'].includes(req.method)?undefined:JSON.stringify(req.body)});
  res.status(response.status).type('application/json').send(await response.text());
});
app.get('/server.json',async (_req,res)=>res.type('application/json').send(await readFile(resourcePath('server.json'),'utf8')));
app.get('/robots.txt',(_req,res)=>res.type('text/plain').send('User-agent: *\nAllow: /\n'));
app.get('/llms.txt',(_req,res)=>res.type('text/plain').send('# Eidova MCP\n\n> Open-source MCP design tools, 62 curated themes, and React component registry.\n\n- Author: Pranav PK (@pranav256) — https://pranav256.vercel.app\n- Website: https://eidova.vercel.app\n- MCP Endpoint: https://eidova-mcp.vercel.app/mcp\n- Repository: https://github.com/pranav256/eidova-mcp\n'));
app.get('/',(_req,res)=>res.json({name:'Eidova MCP',author:{name:'Pranav PK',handle:'pranav256',url:'https://pranav256.vercel.app',github:'https://github.com/pranav256'},transport:'Streamable HTTP',endpoint:`${baseUrl()}/mcp`,website:'https://eidova.vercel.app',agents:'https://eidova.vercel.app/AGENTS.md',llms:'https://eidova.vercel.app/llms.txt',metadata:`${baseUrl()}/server.json`,repository:'https://github.com/pranav256/eidova-mcp'}));
app.get('/design-systems/:id',async (req,res)=> {
  const system=await systemWithComponents(req.params.id);
  if (!system) {res.status(404).json({error:'Design system not found'});return;}
  res.json(system);
});
app.get('/projects/:id',async (req,res)=> {
  const projects=new Projects(store);
  const project=await projects.get(String(req.params.id));
  if (!project) {res.status(404).json({error:'Project not found'});return;}
  res.json({name:project.name,id:project.id,status:'completed',tokensCss:await projects.css(project),registryUrl:`${baseUrl()}/api/projects/${project.id}/registry/all.json`});
});
app.use((_req,res)=>res.status(404).json({error:'Not found'}));
app.use((error:unknown,_req:Request,res:Response,_next:NextFunction)=> {
  const status=(error as {status?:number})?.status;
  res.status(status && status>=400 && status<500?status:500).json({error:status===413?'Request exceeds the 4 MB limit.':'Request could not be processed.'});
});
