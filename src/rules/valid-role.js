'use strict';

const { VALID_ROLES, ABSTRACT_ROLES, isKnownRole } = require('../data/aria');
const { attributeName, intrinsicName, staticValue } = require('../lib/jsx');
const { closestMatch } = require('../lib/similar');
const { defineRule } = require('../lib/rule');
const { hints, format } = require('../strings');

module.exports = defineRule('valid-role', (context) => ({
  JSXAttribute(node) {
    // On a component, "role" may be any prop: <Avatar role="admin">.
    if (attributeName(node) !== 'role' || !intrinsicName(node.parent)) return;
    const value = staticValue(node);
    if (value === null) return;

    const tokens = value.trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) context.report({ node, messageId: 'emptyRole' });

    for (const role of tokens) {
      if (ABSTRACT_ROLES.has(role)) {
        context.report({ node, messageId: 'abstractRole', data: { role } });
      } else if (!isKnownRole(role)) {
        const suggestion = closestMatch(role, VALID_ROLES);
        const hint = suggestion ? format(hints.didYouMean, { suggestion }) : '';
        context.report({ node, messageId: 'invalidRole', data: { role, hint } });
      }
    }
  },
}));
