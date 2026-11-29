import assert from 'node:assert/strict';
import test from 'node:test';
import {iconLibrary,iconNames,iconSvg} from '../src/icons.js';

test('icon search ranks exact names and aliases before ordered variants', async()=>{
  assert.ok((await iconLibrary()).iconCount>1000);
  const results=await iconNames('lucide:arrow right',6);
  assert.equal(results[0],'lucide:arrow-right');
  assert.equal(results.length,6);
  assert.deepEqual(results.slice(1),results.slice(1).sort((a,b)=>a.localeCompare(b)));
  assert.equal((await iconNames('home',1))[0],'lucide:house');
  assert.deepEqual(await iconNames('definitely-no-such-icon'),[]);
  assert.deepEqual(await iconNames('house',0),[]);
  assert.match((await iconSvg('house'))!,/^<svg .*viewBox="0 0 24 24">/);
  assert.equal(await iconSvg('../house'),null);
});
