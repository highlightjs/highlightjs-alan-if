const fs = require('node:fs');
const path = require('node:path');
const { minify } = require('terser');
const alan = require('./alan');

async function build() {
  const source = "hljs.registerLanguage('alan', " + alan.toString() + ');';
  const { code } = await minify(source);
  const dist = path.join(__dirname, 'dist');
  fs.mkdirSync(dist, { recursive: true });
  const banner = '/*! Alan IF grammar for Highlight.js | Tristano Ajmone | MIT */';
  fs.writeFileSync(path.join(dist, 'alan.min.js'), banner + '\n' + code + '\n');
}

build().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
