import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { syncBuiltinESMExports } from 'node:module';
import { EventEmitter } from 'node:events';
import { Readable } from 'node:stream';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { parseReferenceDocument, researchWebReferences } from '../src/web-reference.js';
import { createServer } from '../src/mcp.js';

test('web reference parsing returns useful design signals without executing markup', () => {
  const result = parseReferenceDocument(`<!doctype html><title>Signal Studio</title><meta property="og:description" content="A visual lab"><link rel="stylesheet" href="/site.css"><h1>Make it move</h1><a href="/work">See the work</a><button aria-label="Open menu">Menu</button><img src="/hero.jpg">`, [`.hero { display: grid; position: sticky; font-family: "Space Grotesk"; animation: reveal 1s; } @media (min-width: 40rem) {}`]);
  assert.equal(result.title, 'Signal Studio');
  assert.equal(result.description, 'A visual lab');
  assert.deepEqual(result.headings, ['Make it move']);
  assert.deepEqual(result.callsToAction, ['See the work', 'Menu', 'Open menu']);
  assert.deepEqual(result.stylesheets, ['/site.css']);
  assert.deepEqual(result.images, ['/hero.jpg']);
  assert.ok(result.fonts.includes('Space Grotesk'));
  assert.deepEqual(result.interactions, ['motion', 'responsive layout']);
  assert.deepEqual(result.layoutSignals, ['grid layout', 'sticky or fixed navigation']);
});

test('reference signals ignore scripts and comments, decode entities safely and preserve quoted attributes', () => {
  const result = parseReferenceDocument(`
    <!-- <h1>Fake heading</h1><img src="/fake.jpg"> webgl scroll animation display:grid -->
    <script type="application/json">{"html":"<button>Fake action</button>","css":"display:flex;font-family:Fake;"}</script>
    <title>&#x1f680; &amp;quot; &#999999999999999999999; &#x110000; &#xD800; &#0; &#xZZ; &constructor;</title>
    <meta content='A "quoted" > description &amp; example' data-name="description" property="og:description">
    <meta content="/cover?a=1&amp;b=2" property='og:image'>
    <link href='/theme.css?a=1&amp;b=2' REL='alternate stylesheet'>
    <h1>Build <em>better</em>&nbsp;sites</h1><h4>Do not include</h4>
    <button title='He said "hello" > today' aria-label="Explore's menu">Go</button>
    <img data-src="/not-src.jpg" src='/image"name.jpg'>
    <style>/* animation: fake; display:grid; font-family:Fake; */ .hero { display:flex; font-family: 'Real Font'; }</style>
    <script>globalThis.executed = true; <h1>Also fake</h1></script>`);
  assert.equal(result.title, '🚀 &quot; � � � � &#xZZ; &constructor;');
  assert.equal(result.description, 'A "quoted" > description & example');
  assert.deepEqual(result.headings, ['Build better sites']);
  assert.deepEqual(result.callsToAction, ['Go', "Explore's menu"]);
  assert.deepEqual(result.stylesheets, ['/theme.css?a=1&b=2']);
  assert.deepEqual(result.images, ['/cover?a=1&b=2', '/image"name.jpg']);
  assert.deepEqual(result.fonts, ['Real Font']);
  assert.deepEqual(result.interactions, []);
  assert.deepEqual(result.layoutSignals, ['flex layout']);
});

type Reply = { status?: number; headers?: Record<string, string>; body?: string; hang?: boolean };
async function withPublicHttp(replies: Record<string, Reply>, run: (observed: { paths: string[]; signals: AbortSignal[]; maximumActive: number }) => Promise<void>) {
  const original = http.request;
  const observed = { paths: [] as string[], signals: [] as AbortSignal[], maximumActive: 0 };
  let active = 0;
  http.request = ((options: { path: string; lookup: Function; signal: AbortSignal }, callback: Function) => {
    observed.paths.push(options.path);
    observed.signals.push(options.signal);
    const reply = replies[options.path];
    assert.ok(reply, `Unexpected network request ${options.path}`);
    options.lookup('ignored', {}, (_error: unknown, address: string) => assert.equal(address, '8.8.8.8'));
    const request = new EventEmitter() as EventEmitter & { end(): void; setTimeout(): void; destroy(error: Error): void };
    request.setTimeout = () => {};
    request.destroy = error => request.emit('error', error);
    request.end = () => {
      active++;
      observed.maximumActive = Math.max(observed.maximumActive, active);
      const abort = () => { active--; request.emit('error', options.signal.reason); };
      options.signal.addEventListener('abort', abort, { once: true });
      if (reply.hang) return;
      queueMicrotask(() => {
        const incoming = Readable.from([Buffer.from(reply.body ?? '')]) as Readable & { statusCode: number; headers: Record<string, string> };
        incoming.statusCode = reply.status ?? 200;
        incoming.headers = reply.headers ?? { 'content-type': 'text/html' };
        incoming.once('end', () => { active--; options.signal.removeEventListener('abort', abort); });
        callback(incoming);
      });
    };
    return request;
  }) as unknown as typeof http.request;
  syncBuiltinESMExports();
  try { await run(observed); } finally { http.request = original; syncBuiltinESMExports(); }
}

test('reference requests retain public network and MIME boundaries without discarding other URLs', async () => {
  await withPublicHttp({
    '/wrong': { headers: { 'content-type': 'application/json' }, body: '{"title":"Not HTML"}' },
    '/redirect': { status: 302, headers: { location: 'http://127.0.0.1/private' } },
    '/good': { body: '<title>Good</title><style>:root{--primary:#123456;}</style>' },
  }, async observed => {
    for (const url of ['file:///secret', 'http://127.0.0.1/private', 'http://8.8.8.8:8080/custom']) {
      const result = await researchWebReferences([url]);
      assert.equal(result.status, 'error');
      assert.equal(result.references[0].status, 'error');
    }
    assert.equal(observed.paths.length, 0);
    const result = await researchWebReferences(['http://8.8.8.8/wrong', 'http://8.8.8.8/redirect', 'http://8.8.8.8/good']);
    assert.equal(result.status, 'partial');
    assert.match(JSON.stringify(result.references[0]), /unsupported content type application\/json/);
    assert.match(JSON.stringify(result.references[1]), /Private, local and reserved/);
    const good = result.references[2];
    assert.equal(good.status, 'complete');
    assert.ok('page' in good && good.page.title === 'Good');
    assert.ok('tokens' in good && good.tokens?.summary.tokenCount === 1);
    assert.ok(!observed.paths.includes('/private'));
  });
});

test('five linked stylesheets load concurrently, keep redirect bases and report partial CSS evidence', async () => {
  const cssHeaders = { 'content-type': 'text/css; charset=utf-8' };
  await withPublicHttp({
    '/start': { status: 302, headers: { location: '/site/page' } },
    '/site/page': { body: '<title>Partial</title>' + ['one', 'two', 'three', 'four', 'five', 'six'].map(name => `<link href="./${name}.css" rel="stylesheet">`).join('') + '<style>:root{--background:#fff;}</style>' },
    '/site/one.css': { headers: cssHeaders, body: ':root{--primary:#123456;} .hero{display:grid}' },
    '/site/two.css': { headers: { 'content-type': 'application/javascript' }, body: 'throw new Error("never executed")' },
    '/site/three.css': { status: 404, headers: cssHeaders },
    '/site/four.css': { headers: cssHeaders, body: 'h1{font-family:"Space Grotesk"}' },
    '/site/five.css': { headers: cssHeaders, body: '@media(min-width:50rem){.hero{display:flex}}' },
  }, async observed => {
    const result = (await researchWebReferences(['http://8.8.8.8/start'])).references[0];
    assert.equal(result.status, 'partial');
    assert.ok('page' in result);
    if (!('page' in result)) return;
    assert.equal(result.finalUrl, 'http://8.8.8.8/site/page');
    assert.equal(result.page.title, 'Partial');
    assert.deepEqual(result.page.fonts, ['Space Grotesk']);
    assert.equal(result.stylesheetErrors.length, 2);
    assert.match(result.stylesheetErrors[0].error, /unsupported content type/);
    assert.match(result.stylesheetErrors[1].error, /404/);
    assert.ok(result.warnings.some(warning => warning.includes('first five')));
    assert.equal(result.provenance.linkedStylesheetsAttempted, 5);
    assert.equal(result.provenance.stylesheetCount, 4);
    assert.equal(result.provenance.scriptsExecuted, false);
    assert.equal(observed.maximumActive, 5);
    assert.ok(!observed.paths.includes('/site/six.css'));
  });
});

test('page and CSS requests share one deadline and retain inline evidence when it expires', async () => {
  const original = AbortSignal.timeout;
  const deadline = new AbortController();
  let deadlines = 0;
  AbortSignal.timeout = milliseconds => milliseconds === 20_000 ? (++deadlines, deadline.signal) : original(milliseconds);
  try {
    await withPublicHttp({
      '/deadline': { body: '<title>Retained</title><link rel="stylesheet" href="/slow.css"><style>:root{--primary:#123456;}</style>' },
      '/slow.css': { hang: true },
    }, async observed => {
      const pending = researchWebReferences(['http://8.8.8.8/deadline']);
      await new Promise(resolve => setImmediate(resolve));
      assert.deepEqual(observed.paths, ['/deadline', '/slow.css']);
      assert.equal(deadlines, 1);
      deadline.abort(new Error('Shared deadline expired.'));
      const result = (await pending).references[0];
      assert.equal(result.status, 'partial');
      assert.ok('page' in result && result.page.title === 'Retained');
      assert.ok('tokens' in result && result.tokens?.summary.tokenCount === 1);
      assert.ok('stylesheetErrors' in result && result.stylesheetErrors[0].error.includes('Shared deadline'));
      assert.ok(observed.signals.every(signal => signal.aborted));
    });
  } finally { AbortSignal.timeout = original; }
});

test('CSS and returned token evidence have explicit size limits', async () => {
  const largeCss = ':root{' + Array.from({ length: 1800 }, (_, index) => `--tone-${index}:#123456;`).join('') + '} ' + ' '.repeat(200_000);
  await withPublicHttp({ '/large': { body: `<title>${'x'.repeat(1000)}</title><h1>${'y'.repeat(1000)}</h1><style>${largeCss}</style>` } }, async () => {
    const result = (await researchWebReferences(['http://8.8.8.8/large'])).references[0];
    assert.equal(result.status, 'partial');
    assert.ok('page' in result && result.page.title.length <= 300 && result.page.headings[0].length <= 300);
    assert.ok('provenance' in result && result.provenance.cssCharacters <= 200_000);
    assert.ok('tokens' in result && result.tokens);
    if (!('tokens' in result) || !result.tokens) return;
    assert.equal(result.tokens.truncated, true);
    assert.ok(result.tokens.markdown.length <= 12_000);
    assert.ok(String(result.tokens.summary.tokensCss).length <= 12_000);
  });
});

test('MCP reference calls flag complete refusal, retain partial results and validate URL count', async () => {
  const store = { get: async () => null, set: async () => { throw new Error('Read-only test'); }, update: async () => { throw new Error('Read-only test'); } };
  const server = createServer(store);
  const client = new Client({ name: 'reference-boundaries', version: '1' });
  const [a, b] = InMemoryTransport.createLinkedPair();
  try {
    await server.connect(b); await client.connect(a);
    const tool = (await client.listTools()).tools.find(item => item.name === 'research-web-reference')!;
    assert.equal(tool.annotations?.readOnlyHint, true);
    assert.equal(tool.annotations?.openWorldHint, true);
    const refused = await client.callTool({ name: 'research-web-reference', arguments: { urls: ['http://127.0.0.1/private'] } });
    assert.equal(refused.isError, true);
    assert.equal((refused.structuredContent as { status: string }).status, 'error');
    assert.match(JSON.stringify(refused), /Private, local and reserved/);
    for (const urls of [[], Array(4).fill('https://example.com'), ['invalid-url']]) {
      assert.equal((await client.callTool({ name: 'research-web-reference', arguments: { urls } })).isError, true);
    }
    await withPublicHttp({
      '/partial': { body: '<title>Useful evidence</title><link rel="stylesheet" href="http://127.0.0.1/private.css"><style>:root{--primary:#123456;}</style>' },
    }, async observed => {
      const result = await client.callTool({ name: 'research-web-reference', arguments: { urls: ['http://127.0.0.1/refused', 'http://8.8.8.8/partial'] } });
      assert.ok(!result.isError, JSON.stringify(result));
      assert.equal((result.structuredContent as { status: string }).status, 'partial');
      const body = JSON.parse((result.content as { text: string }[])[0].text);
      assert.equal(body.references[0].status, 'error');
      assert.equal(body.references[1].status, 'partial');
      assert.equal(body.references[1].page.title, 'Useful evidence');
      assert.equal(body.references[1].tokens.summary.tokenCount, 1);
      assert.equal(body.references[1].provenance.evidence, 'static-source-hints');
      assert.match(body.references[1].stylesheetErrors[0].error, /Private, local and reserved/);
      assert.match(body.next, /get-website-blueprint/);
      assert.deepEqual(observed.paths, ['/partial']);
    });
  } finally { await client.close(); await server.close(); }
});
