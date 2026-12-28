'use strict';

// Bundles the playground into one file, so index.html opens from disk with no server.

const path = require('node:path');
const esbuild = require('esbuild');

const root = path.join(__dirname, '..');

/** Returns the bundle text. Writes it too unless write is false. */
function build({ write = true } = {}) {
  const result = esbuild.buildSync({
    entryPoints: [path.join(root, 'playground/src/app.js')],
    outfile: path.join(root, 'playground/app.bundle.js'),
    absWorkingDir: root,
    bundle: true,
    minify: true,
    platform: 'browser',
    target: 'es2020',
    charset: 'utf8',
    legalComments: 'eof',
    write: false,
  });
  const { text } = result.outputFiles[0];
  if (write) require('node:fs').writeFileSync(path.join(root, 'playground/app.bundle.js'), text);
  return text;
}

module.exports = { build };

if (require.main === module) console.log(`playground/app.bundle.js: ${Math.round(build().length / 1024)} KB`);
