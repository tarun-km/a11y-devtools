'use strict';

// Runs the recommended preset over a small corpus of real-looking JSX,
// the way a CI job would, and checks the build would fail on bad files only.

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { Linter } = require('eslint');
const plugin = require('../src');

const FIXTURES = path.join(__dirname, 'fixtures');

const config = [
  {
    files: ['**/*.jsx'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { 'a11y-devtools': plugin },
    rules: plugin.configs.recommended.rules,
  },
];

function lint(file) {
  const linter = new Linter({ configType: 'flat' });
  const code = fs.readFileSync(path.join(FIXTURES, file), 'utf8');
  return linter.verify(code, config, { filename: file });
}

describe('recommended preset on fixtures', () => {
  it('reports no errors for accessible JSX', () => {
    const messages = lint('good.jsx');
    assert.deepEqual(messages.map((m) => m.message), []);
  });

  it('reports every problem in the bad fixture, with fix hints', () => {
    const messages = lint('bad.jsx');
    const errors = messages.filter((m) => m.severity === 2);
    assert.equal(errors.length, 5);
    assert.ok(errors.some((m) => m.message.includes('Did you mean "aria-label"')));
    assert.ok(errors.some((m) => m.message.includes('abstract ARIA role')));
    assert.ok(errors.some((m) => m.message.includes('repeats the role')));
  });
});
