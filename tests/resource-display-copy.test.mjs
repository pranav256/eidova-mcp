import test from 'node:test';
import assert from 'node:assert/strict';
import { transformResourceDisplayCopy } from '../scripts/resource-display-copy.mjs';

const notice = 'Modified by Eidova: updated bundle display wording and host guidance.';
const description = 'Bundled OpenDesign package for Agentic, derived from curated DESIGN.md, tokens.css, and components.html fixtures.';
const wrapper = 'This catalogue entry advertises the skill in OpenDesign so the agent';

test('display metadata changes retain upstream authorship and are idempotent for both newline styles', () => {
  for (const newline of ['\n', '\r\n']) {
    const original = Buffer.from([
      '{',
      '  "schemaVersion": "od-design-system-project/v1",',
      '  "id": "agentic",',
      '  "description": ' + JSON.stringify(description) + ',',
      '  "source": {"origin":"OpenDesign curated bundled fixture","repository":"https://github.com/nexu-io/open-design"},',
      '  "author": "OpenDesign contributors"',
      '}', ''
    ].join(newline));
    const result = transformResourceDisplayCopy('design-systems/agentic/manifest.json', original);
    const parsed = JSON.parse(result.toString('utf8'));
    assert.equal(parsed.description, description.replace('Bundled OpenDesign package', 'Bundled reference package'));
    assert.equal(parsed.modificationNotice, notice);
    const before = JSON.parse(original.toString('utf8'));
    delete parsed.modificationNotice;
    parsed.description = before.description;
    assert.deepEqual(parsed, before, 'Only display description and modification notice may change.');
    assert.ok(result.toString('utf8').startsWith('{' + newline + '  "modificationNotice": '));
    assert.ok(result.toString('utf8').endsWith(newline));
    assert.strictEqual(transformResourceDisplayCopy('design-systems/agentic/manifest.json', result), result);
  }
});

test('HTML and Markdown keep original notices and links while adding a single modification notice', () => {
  const html = Buffer.from('<!DOCTYPE html>\r\n<!-- Copyright OpenDesign contributors -->\r\n' +
    '        <p class="lead">' + description + '</p>\r\n' +
    '<a href="https://github.com/nexu-io/open-design">Upstream</a>\r\n');
  const changedHtml = transformResourceDisplayCopy('design-systems/agentic/system/kit.html', html);
  assert.ok(changedHtml.toString().startsWith('<!DOCTYPE html>\r\n<!-- ' + notice + ' -->\r\n'));
  assert.ok(changedHtml.includes(Buffer.from('<!-- Copyright OpenDesign contributors -->\r\n')));
  assert.ok(changedHtml.includes(Buffer.from('href="https://github.com/nexu-io/open-design"')));
  assert.strictEqual(transformResourceDisplayCopy('design-systems/agentic/system/kit.html', changedHtml), changedHtml);
  const artifact = Buffer.from('<!doctype html>\n        <p class="lead" style="font-size:16px">' + description + '</p>\n');
  const changedArtifact = transformResourceDisplayCopy('design-systems/agentic/system/artifacts/deck.html', artifact);
  assert.ok(changedArtifact.toString().includes('Bundled reference package for Agentic'));
  assert.ok(changedArtifact.toString().includes('<!-- ' + notice + ' -->'));
  assert.strictEqual(transformResourceDisplayCopy('design-systems/agentic/system/artifacts/deck.html', changedArtifact), changedArtifact);
  const typography = Buffer.from('<!doctype html>\n        <p class="body">The preview intentionally uses only schema tokens so reviewers can confirm the package remains portable across OpenDesign artifacts.</p>\n');
  const changedTypography = transformResourceDisplayCopy('design-systems/agentic/preview/typography.html', typography);
  assert.ok(changedTypography.toString().includes('portable across Eidova artifacts'));
  assert.ok(changedTypography.toString().includes('<!-- ' + notice + ' -->'));
  assert.strictEqual(transformResourceDisplayCopy('design-systems/agentic/preview/typography.html', changedTypography), changedTypography);
  const markdown = Buffer.from('---\nname: ad-creative\nupstream: https://github.com/nexu-io/open-design\n---\n\n# ad-creative\n\n> Curated from Original Author.\n\n' + wrapper + '\n');
  const changedMarkdown = transformResourceDisplayCopy('skills/ad-creative/SKILL.md', markdown);
  assert.ok(changedMarkdown.toString().includes('# ad-creative\n\n> ' + notice + '\n'));
  assert.ok(changedMarkdown.includes(Buffer.from('> Curated from Original Author.\n')));
  assert.ok(changedMarkdown.includes(Buffer.from('upstream: https://github.com/nexu-io/open-design\n')));
  assert.strictEqual(transformResourceDisplayCopy('skills/ad-creative/SKILL.md', changedMarkdown), changedMarkdown);
});

test('source evidence, licenses, original works and unreviewed paths are excluded even with matching display text', () => {
  const bytes = Buffer.from('# ad-creative\n\n' + wrapper + '\n');
  for (const resourcePath of [
    'skills/ad-creative/SOURCES.md', 'skills/ad-creative/LICENSE',
    'skills/ad-creative/original/SKILL.md', 'skills/unknown/SKILL.md',
    'skills/ad-creative/../ad-creative/SKILL.md', 'skills\\ad-creative\\SKILL.md',
    'content/eidova/skills/ad-creative/SKILL.md',
    'design-systems/agentic/source/evidence.md', 'design-systems/agentic/source/manifest.json',
    'design-systems/agentic/licenses/LICENSE', 'design-systems/agentic/original/manifest.json',
    'design-systems/agentic/DESIGN.md', 'design-systems/unknown/USAGE.md',
    'design-systems/agentic/system/artifacts/unreviewed.html',
    'plugins/_official/examples/open-design-homepage/example.html'
  ]) assert.strictEqual(transformResourceDisplayCopy(resourcePath, bytes), bytes, resourcePath);
});

test('unexpected provenance fields, ambiguous wording and invalid UTF-8 are never rewritten', () => {
  const nested = Buffer.from('{\n  "description": "Original authored work",\n  "source": {\n  "description": ' + JSON.stringify(description) + ',\n  "author": "OpenDesign"\n  }\n}\n');
  assert.strictEqual(transformResourceDisplayCopy('design-systems/agentic/manifest.json', nested), nested);
  const duplicated = Buffer.from('# ad-creative\n\n' + wrapper + '\n' + wrapper + '\n');
  assert.strictEqual(transformResourceDisplayCopy('skills/ad-creative/SKILL.md', duplicated), duplicated);
  const similar = Buffer.from('# ad-creative\n\nAuthor: ' + wrapper + '\n');
  assert.strictEqual(transformResourceDisplayCopy('skills/ad-creative/SKILL.md', similar), similar);
  const binary = Buffer.concat([Buffer.from('# ad-creative\n\n' + wrapper + '\n'), Buffer.from([0xff])]);
  assert.strictEqual(transformResourceDisplayCopy('skills/ad-creative/SKILL.md', binary), binary);
  const existingNotice = Buffer.from('{\n  "modificationNotice": "Existing upstream changes",\n  "description": ' + JSON.stringify(description) + ',\n  "id": "agentic"\n}\n');
  assert.strictEqual(transformResourceDisplayCopy('design-systems/agentic/manifest.json', existingNotice), existingNotice);
});
