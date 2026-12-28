'use strict';

// The playground must agree with ESLint, or its advice would differ from what fails the build.

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { Linter } = require('eslint');
const plugin = require('../src');
const catalog = require('../src/catalog');
const strings = require('../src/strings');
const samples = require('../playground/src/samples');
const { lint, applyFixes } = require('../playground/src/lint');

const fixture = (name) => fs.readFileSync(path.join(__dirname, 'fixtures', name), 'utf8');

function eslint(code, { pageLang, preset = 'recommended' } = {}) {
  const config = plugin.configs[preset];
  const rules = { ...config.rules };
  if (pageLang) rules['a11y-devtools/indic-lang'] = ['warn', { pageLang }];
  return new Linter({ configType: 'flat' }).verify(code, [{ ...config, rules }], { filename: 'test.jsx' });
}

const compact = (list) => list
  .map((m) => `${m.line}:${m.column} ${m.ruleId.replace('a11y-devtools/', '')} ${m.severity === 2 || m.severity === 'error' ? 'error' : 'warn'} ${m.message}`)
  .sort();

describe('playground engine', () => {
  const cases = [
    ...samples.map((s) => [`sample ${s.id}`, s.code, s.pageLang]),
    ...catalog.flatMap((c) => [[`${c.id} bad`, c.bad], [`${c.id} good`, c.good]]),
    ['accessible chat example', fs.readFileSync(path.join(__dirname, '..', 'examples', 'accessible-chat.jsx'), 'utf8')],
    ['bad.jsx', fixture('bad.jsx')], ['good.jsx', fixture('good.jsx')],
  ];
  for (const [name, code, pageLang] of cases) {
    it(`agrees with ESLint: ${name}`, () => {
      const result = lint(code, { pageLang });
      assert.equal(result.error, undefined);
      assert.deepEqual(compact(result.messages), compact(eslint(code, { pageLang })));
    });
  }

  it('applies fixes that leave nothing to fix', () => {
    const { code } = samples.find((s) => s.id === 'hindi-form');
    const fixed = applyFixes(code, lint(code).messages);
    assert.ok(fixed.includes('<h1>'));
    assert.equal(lint(fixed).messages.filter((m) => m.fix).length, 0);
  });

  it('reports unreadable code with its line, instead of throwing', () => {
    const { error, messages } = lint('<div>\n<p>\n</div>');
    assert.equal(error.line, 3);
    assert.deepEqual(messages, []);
  });

  it('finds nothing wrong in the accessible examples', () => {
    for (const [name, code, pageLang] of cases.filter(([label]) => /accessible|clean|good\.jsx/.test(label))) {
      assert.deepEqual(lint(code, { pageLang }).messages, [], name);
    }
  });

  it('accepts empty code', () => assert.deepEqual(lint('').messages, []));
});

describe('catalogue', () => {
  it('lists every rule once, with text', () => {
    assert.deepEqual(catalog.map((c) => c.id).sort(), Object.keys(plugin.rules).sort());
    assert.deepEqual(catalog.map((c) => c.id).sort(), Object.keys(strings.rules).sort());
  });
  for (const entry of catalog) {
    it(`${entry.id}: the bad example triggers only this rule, the good one none`, () => {
      assert.deepEqual([...new Set(lint(entry.bad).messages.map((m) => m.ruleId))], [entry.id]);
      assert.deepEqual(lint(entry.good).messages, []);
    });
  }
  it('leaves no unfilled placeholders in messages', () => {
    const all = [...samples.map((s) => s.code), ...catalog.map((c) => c.bad)].flatMap((code) => lint(code).messages);
    assert.ok(all.length > 20);
    for (const { message } of all) assert.doesNotMatch(message, /\{\{/);
  });
});

describe('presets', () => {
  it('gaps leaves basic ARIA checks to other linters', () => {
    assert.deepEqual(eslint('<button role="button">Save</button>', { preset: 'gaps' }), []);
    assert.equal(eslint('<button><XIcon /></button>', { preset: 'gaps' }).length, 1);
  });
});
