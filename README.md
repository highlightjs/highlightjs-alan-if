# Highlight.js Alan-IF

[![ALAN version][alan badge]][ALAN]&nbsp;&nbsp;
[![MIT License][license badge]][MIT License]

Syntax highlighting for [Alan] Interactive Fiction language.

- https://github.com/highlightjs/highlightjs-alan-if

## Browser

Load the browser build **after** Highlight.js. It registers the language as
`alan` (alias `i`); no second call to `registerLanguage` is needed.

```html
<link rel="stylesheet" href="/path/to/styles/github.min.css">
<pre><code class="language-alan">THE library ISA LOCATION END THE library.</code></pre>
<script src="/path/to/highlight.min.js"></script>
<script src="/path/to/dist/alan.min.js"></script>
<script>hljs.highlightAll();</script>
```

## Node.js

Install `highlight.js` and this repository, then register the factory once:

```js
const hljs = require('highlight.js/lib/core');
hljs.registerLanguage('alan', require('highlightjs-alan-if'));
const code = 'THE library ISA LOCATION END THE library.';
console.log(hljs.highlight(code, { language: 'alan' }).value);
```

## Development

Run `npm install`, then `npm run build` to regenerate `dist/alan.min.js` from
`alan.js`. Run `npm test` to compare both entry points with the fixtures.

# License

```
MIT License

Copyright (c) 2018 Tristano Ajmone
https://github.com/highlightjs/highlightjs-alan-if

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

<!-----------------------------------------------------------------------------
                               REFERENCE LINKS
------------------------------------------------------------------------------>

[ALAN]: https://www.alanif.se "Visit ALAN website"

[MIT License]: ./LICENSE "View MIT License text"

<!-- badges -->

[alan badge]: https://img.shields.io/badge/Alan-3.0beta7-yellow
[license badge]: https://img.shields.io/badge/license-MIT-00b5da

<!-- EOF -->
