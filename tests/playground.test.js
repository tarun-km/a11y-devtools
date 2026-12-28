'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { build } = require('../scripts/build-playground');

const { rulesDoc } = require('../scripts/build-rules-doc');

const dir = path.join(__dirname, '..', 'playground');
const read = (file) => fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n');

describe('playground files', () => {
  it('has a bundle that matches the source (run "npm run build" if this fails)', () => {
    assert.ok(read('app.bundle.js') === build({ write: false }).replace(/\r\n/g, '\n'), 'bundle is out of date');
  });
  it('has a rule reference that matches the catalogue', () => {
    assert.equal(read('../docs/rules.md'), rulesDoc());
  });
  it('loads nothing from the network', () => {
    const page = read('index.html') + read('app.css') + read('src/app.js');
    assert.doesNotMatch(page, /(?:src|href)="(?:https?:)?\/\/|@import|url\(|fetch\(|XMLHttpRequest/);
  });
});
