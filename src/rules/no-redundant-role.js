'use strict';

const { findAttribute, intrinsicName, staticValue } = require('../lib/jsx');
const { implicitRole } = require('../lib/implicit-roles');

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow role attributes that repeat the element\'s implicit role',
    },
    fixable: 'code',
    schema: [],
    messages: {
      redundantRole:
        '<{{element}} role="{{role}}"> repeats the role the element already has. Remove the role attribute; use the native element instead of ARIA.',
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        const element = intrinsicName(node);
        if (!element) return;

        const roleAttr = findAttribute(node, 'role');
        if (!roleAttr) return;
        const value = staticValue(roleAttr);
        if (value === null) return;

        const implicit = implicitRole(element, node);
        if (!implicit) return;

        const tokens = value.trim().split(/\s+/).filter(Boolean);
        if (tokens.length !== 1 || tokens[0] !== implicit) return;

        context.report({
          node: roleAttr,
          messageId: 'redundantRole',
          data: { element, role: value },
          fix: (fixer) => fixer.remove(roleAttr),
        });
      },
    };
  },
};
