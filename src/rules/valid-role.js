'use strict';

const { VALID_ROLES, ABSTRACT_ROLES } = require('../data/aria');
const { attributeName, staticValue } = require('../lib/jsx');
const { closestMatch } = require('../lib/similar');

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Require role values to be valid, non-abstract ARIA roles',
    },
    schema: [],
    messages: {
      invalidRole:
        '"{{role}}" is not a valid ARIA role.{{hint}} Check the ARIA 1.2 role list.',
      abstractRole:
        '"{{role}}" is an abstract ARIA role and cannot be used by authors. Pick a concrete role such as "{{hint}}".',
    },
  },
  create(context) {
    return {
      JSXAttribute(node) {
        if (attributeName(node) !== 'role') return;
        const value = staticValue(node);
        if (value === null) return; // dynamic value: cannot check at lint time

        const tokens = value.trim().split(/\s+/).filter(Boolean);
        if (tokens.length === 0) {
          context.report({
            node,
            messageId: 'invalidRole',
            data: { role: value, hint: ' An empty role does nothing; remove it.' },
          });
          return;
        }

        for (const token of tokens) {
          if (ABSTRACT_ROLES.has(token)) {
            context.report({
              node,
              messageId: 'abstractRole',
              data: { role: token, hint: 'button, link or region' },
            });
          } else if (!VALID_ROLES.has(token)) {
            const suggestion = closestMatch(token, VALID_ROLES);
            context.report({
              node,
              messageId: 'invalidRole',
              data: {
                role: token,
                hint: suggestion ? ` Did you mean "${suggestion}"?` : '',
              },
            });
          }
        }
      },
    };
  },
};
