'use strict';

const { REQUIRED_PROPS } = require('../data/aria');
const { findAttribute, hasAttribute, hasSpread, intrinsicName, staticValue } = require('../lib/jsx');
const { defineRule } = require('../lib/rule');

// These elements already carry the state natively.
const NATIVE = new Set(['input', 'select', 'option', 'meter', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

module.exports = defineRule('required-aria-props', (context) => ({
  JSXOpeningElement(node) {
    const element = intrinsicName(node);
    if (!element || NATIVE.has(element) || hasSpread(node)) return;
    const role = staticValue(findAttribute(node, 'role'));
    if (role === null || !Object.prototype.hasOwnProperty.call(REQUIRED_PROPS, role)) return;
    const { props, native } = REQUIRED_PROPS[role];
    const missing = props.filter((prop) => !hasAttribute(node, prop));
    if (missing.length) {
      context.report({ node, messageId: 'missing', data: { role, props: missing.join(', '), native } });
    }
  },
}));
