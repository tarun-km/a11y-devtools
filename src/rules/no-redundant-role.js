'use strict';

const { findAttribute, intrinsicName, staticValue } = require('../lib/jsx');
const { implicitRole } = require('../lib/implicit-roles');
const { defineRule } = require('../lib/rule');

module.exports = defineRule('no-redundant-role', (context) => ({
  JSXOpeningElement(node) {
    const element = intrinsicName(node);
    const attr = findAttribute(node, 'role');
    if (!element || !attr) return;
    const role = staticValue(attr);
    if (role === null || role !== implicitRole(element, node)) return;
    context.report({
      node: attr,
      messageId: 'redundantRole',
      data: { element, role },
      fix(fixer) {
        // Take the space before the attribute too, so no double space is left behind.
        const { text } = context.sourceCode;
        let start = attr.range[0];
        while (/\s/.test(text[start - 1])) start -= 1;
        return fixer.removeRange([start, attr.range[1]]);
      },
    });
  },
}));
