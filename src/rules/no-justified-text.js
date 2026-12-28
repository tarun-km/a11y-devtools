'use strict';

const { attributeName, propertyKey, staticString, staticValue } = require('../lib/jsx');
const { defineRule } = require('../lib/rule');

module.exports = defineRule('no-justified-text', (context) => ({
  Property(node) {
    if (['textAlign', 'text-align'].includes(propertyKey(node)) && staticString(node.value) === 'justify') {
      context.report({ node, messageId: 'justified' });
    }
  },
  JSXAttribute(node) {
    if (attributeName(node) !== 'className') return;
    const classes = (staticValue(node) || '').split(/\s+/);
    if (classes.some((item) => /^(?:[\w-]+:)*text-justify$/.test(item))) context.report({ node, messageId: 'justified' });
  },
}));
