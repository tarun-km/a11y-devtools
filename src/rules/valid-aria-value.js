'use strict';

const { ARIA_ATTRIBUTES } = require('../data/aria');
const { attributeName, staticValue } = require('../lib/jsx');
const { defineRule } = require('../lib/rule');
const { hints } = require('../strings');

function problem(type, value) {
  if (type === 'text') return null;
  if (type === 'label') return value.trim() ? null : 'emptyLabel';
  if (type === 'integer') return /^-?\d+$/.test(value) ? null : hints.wholeNumber;
  if (type === 'number') return value.trim() !== '' && Number.isFinite(Number(value)) ? null : hints.number;
  const allowed = type.one || type.many;
  const tokens = type.one ? [value] : value.trim().split(/\s+/);
  if (tokens.every((token) => allowed.includes(token))) return null;
  const shown = allowed.filter((item) => item !== 'undefined').map((item) => `"${item}"`);
  return shown.slice(0, -1).join(', ') + hints.or + shown[shown.length - 1];
}

module.exports = defineRule('valid-aria-value', (context) => ({
  JSXAttribute(node) {
    const name = attributeName(node);
    if (!name || !Object.prototype.hasOwnProperty.call(ARIA_ATTRIBUTES, name)) return;
    const value = staticValue(node);
    if (value === null) return;
    const expected = problem(ARIA_ATTRIBUTES[name], value);
    if (expected === 'emptyLabel') context.report({ node, messageId: 'emptyLabel', data: { name } });
    else if (expected) context.report({ node, messageId: 'invalidValue', data: { name, value, expected } });
  },
}));
