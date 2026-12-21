'use strict';

const { VALID_ARIA_ATTRIBUTES } = require('../data/aria');
const { attributeName } = require('../lib/jsx');
const { closestMatch } = require('../lib/similar');

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow unknown aria-* attributes, such as typos',
    },
    schema: [],
    messages: {
      unknownAttribute:
        '"{{name}}" is not a known ARIA attribute.{{hint}} Unknown attributes are ignored by assistive technology.',
    },
  },
  create(context) {
    return {
      JSXAttribute(node) {
        const name = attributeName(node);
        if (!name || !name.startsWith('aria-')) return;
        if (VALID_ARIA_ATTRIBUTES.has(name)) return;

        const suggestion = closestMatch(name, VALID_ARIA_ATTRIBUTES);
        context.report({
          node,
          messageId: 'unknownAttribute',
          data: {
            name,
            hint: suggestion ? ` Did you mean "${suggestion}"?` : '',
          },
        });
      },
    };
  },
};
