'use strict';

const { findAttribute, hasAttribute, intrinsicName, staticValue } = require('../lib/jsx');
const { defineRule } = require('../lib/rule');

const NATIVE = new Set(['button', 'input', 'select', 'textarea']);

function isFocusable(element, node) {
  const tabIndex = findAttribute(node, 'tabIndex');
  if (tabIndex) {
    const value = staticValue(tabIndex);
    return value !== null && Number(value) >= 0;
  }
  if (hasAttribute(node, 'disabled')) return false;
  if (element === 'a') return hasAttribute(node, 'href');
  if (element === 'input' && staticValue(findAttribute(node, 'type')) === 'hidden') return false;
  return NATIVE.has(element);
}

module.exports = defineRule('no-aria-hidden-focusable', (context) => ({
  JSXOpeningElement(node) {
    const element = intrinsicName(node);
    if (!element || staticValue(findAttribute(node, 'aria-hidden')) !== 'true') return;
    if (isFocusable(element, node)) context.report({ node, messageId: 'hiddenFocusable', data: { element } });
  },
}));
