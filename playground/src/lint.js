'use strict';

// A small runner that executes the same ESLint rules without ESLint, so the playground
// stays small enough for a low-end phone. It supports only what our rules use: node-type
// visitors, Program:exit, report() with messageId, options, and removeRange fixes.
// tests/engine.test.js checks that it agrees with ESLint.

const espree = require('espree');
const rules = require('../../src/rules');
const catalog = require('../../src/catalog');
const { format } = require('../../src/strings');

const PARSER_OPTIONS = {
  ecmaVersion: 'latest', sourceType: 'module', ecmaFeatures: { jsx: true }, loc: true, range: true,
};

function parse(code) {
  try {
    return { ast: espree.parse(code, PARSER_OPTIONS) };
  } catch (error) {
    return { error: { line: error.lineNumber || 1, message: String(error.message).replace(/^Line \d+: /, '') } };
  }
}

function walk(node, parent, visit) {
  node.parent = parent;
  visit(node);
  for (const key of Object.keys(node)) {
    if (key === 'parent') continue;
    const value = node[key];
    if (Array.isArray(value)) value.forEach((item) => item && item.type && walk(item, node, visit));
    else if (value && typeof value.type === 'string') walk(value, node, visit);
  }
}

/** Check JSX. Returns { messages } or { messages: [], error: { line, message } }. */
function lint(code, { pageLang } = {}) {
  const { ast, error } = parse(code);
  if (error) return { messages: [], error };

  const messages = [];
  const visitors = catalog.map((entry) => rules[entry.id].create({
    options: entry.id === 'indic-lang' && pageLang ? [{ pageLang }] : [],
    sourceCode: { text: code },
    report({ node, messageId, data, fix }) {
      messages.push({
        ruleId: entry.id,
        severity: entry.severity,
        line: node.loc.start.line,
        column: node.loc.start.column + 1,
        message: format(rules[entry.id].meta.messages[messageId], data),
        fix: fix ? fix({ removeRange: (range) => ({ range, text: '' }) }) : null,
      });
    },
  }));

  walk(ast, null, (node) => visitors.forEach((visitor) => visitor[node.type] && visitor[node.type](node)));
  visitors.forEach((visitor) => visitor['Program:exit'] && visitor['Program:exit'](ast));
  messages.sort((a, b) => a.line - b.line || a.column - b.column);
  return { messages };
}

/** Apply every automatic fix, last first so earlier positions stay correct. */
function applyFixes(code, messages) {
  return messages.map((message) => message.fix).filter(Boolean)
    .sort((a, b) => b.range[0] - a.range[0])
    .reduce((text, fix) => text.slice(0, fix.range[0]) + fix.text + text.slice(fix.range[1]), code);
}

module.exports = { lint, applyFixes };
