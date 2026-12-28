'use strict';

// Runs the real ESLint command the way a CI job does, and checks the exit code.

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.join(__dirname, '..');
const eslintBin = path.join(root, 'node_modules', 'eslint', 'bin', 'eslint.js');
const run = (...files) => spawnSync(
  process.execPath,
  [eslintBin, '--config', path.join(__dirname, 'fixtures', 'eslint.config.js'), ...files.map((f) => path.join('tests', 'fixtures', f))],
  { cwd: root, encoding: 'utf8' },
);

describe('eslint command', () => {
  it('fails the build on bad ARIA', () => {
    const result = run('bad.jsx');
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stdout, /Did you mean "aria-label"/);
  });
  it('passes accessible code', () => {
    const result = run('good.jsx');
    assert.equal(result.status, 0, result.stdout + result.stderr);
  });
  it('reads TypeScript through typescript-eslint', () => {
    const result = run('bad.tsx');
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stdout, /icon-button-name/);
  });
});
