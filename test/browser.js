const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const core = require('highlight.js/lib/core');
const node = core.newInstance();
const browser = core.newInstance();

node.registerLanguage('alan', require('..'));
vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, '../dist/alan.min.js'), 'utf8'),
  { hljs: browser }
);

for (const hljs of [node, browser]) {
  assert.ok(hljs.getLanguage('alan'));
  assert.equal(hljs.getLanguage('i'), hljs.getLanguage('alan'));
  const samples = path.join(__dirname, 'markup');
  for (const filename of fs.readdirSync(samples).filter(f => f.endsWith('.expect.txt'))) {
    const read = name => fs.readFileSync(path.join(samples, name), 'utf8').trim();
    const input = read(filename.replace('.expect.txt', '.txt'));
    const markup = hljs.highlight(input, { language: 'alan' }).value;
    // The v10 fixtures contain literal quotes. v11 escapes them in text.
    const normalized = markup.replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
    assert.equal(normalized, read(filename), filename);
  }
  const sample = fs.readFileSync(path.join(__dirname, 'detect.txt'), 'utf8');
  assert.equal(hljs.highlightAuto(sample).language, 'alan');
}
