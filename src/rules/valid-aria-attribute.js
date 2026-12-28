'use strict';

const { VALID_ARIA_ATTRIBUTES } = require('../data/aria');
const { attributeName } = require('../lib/jsx');
const { closestMatch } = require('../lib/similar');
const { defineRule } = require('../lib/rule');
const { hints, format } = require('../strings');

module.exports = defineRule('valid-aria-attribute', (context) => ({
  JSXAttribute(node) {
    const name = attributeName(node);
    if (!name || !name.startsWith('aria-') || VALID_ARIA_ATTRIBUTES.has(name)) return;
    const suggestion = closestMatch(name, VALID_ARIA_ATTRIBUTES);
    const hint = suggestion ? format(hints.didYouMean, { suggestion }) : '';
    context.report({ node, messageId: 'unknownAttribute', data: { name, hint } });
  },
}));
