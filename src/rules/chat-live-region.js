'use strict';

const { attributeName, findAttribute, intrinsicName, jsxAncestors, staticValue, tagName } = require('../lib/jsx');
const { defineRule } = require('../lib/rule');

const LIVE_ROLES = new Set(['log', 'status', 'alert', 'feed']);

/** Name of the list in messages.map(), thread.messages?.map() or messages.filter(..).map(). */
function listName(node) {
  if (!node) return null;
  if (node.type === 'ChainExpression') return listName(node.expression);
  if (node.type === 'Identifier') return node.name;
  if (node.type === 'MemberExpression') return node.computed ? null : node.property.name;
  if (node.type === 'CallExpression' && node.callee.type === 'MemberExpression') return listName(node.callee.object);
  return null;
}

/** Validation messages (errors.messages) are not a conversation. */
function isErrorList(node) {
  return node.type === 'MemberExpression' && /err|valid/i.test(listName(node.object) || '');
}

function returnsJsx(fn) {
  if (!fn || !/FunctionExpression$/.test(fn.type)) return false;
  const isJsx = (node) => Boolean(node) && /^JSX(Element|Fragment)$/.test(node.type);
  if (fn.body.type !== 'BlockStatement') return isJsx(fn.body);
  return fn.body.body.some((statement) => statement.type === 'ReturnStatement' && isJsx(statement.argument));
}

module.exports = defineRule('chat-live-region', (context) => {
  const lists = [];
  let hasLiveRegion = false;

  return {
    JSXAttribute(node) {
      const name = attributeName(node);
      const value = staticValue(node);
      if (name === 'aria-live' && value !== 'off') hasLiveRegion = true;
      if (name === 'role' && intrinsicName(node.parent) && LIVE_ROLES.has(value)) hasLiveRegion = true;
    },
    JSXOpeningElement(node) {
      if (/live|announc|chatlog|messagelog/i.test(tagName(node) || '')) hasLiveRegion = true;
    },
    CallExpression(node) {
      const { callee } = node;
      if (callee.type !== 'MemberExpression' || callee.property.name !== 'map') return;
      if (!/messages$/i.test(listName(callee.object) || '') || isErrorList(callee.object)) return;
      if (returnsJsx(node.arguments[0])) lists.push(node);
    },
    'Program:exit'() {
      for (const node of lists) {
        const ancestors = [...jsxAncestors(node)].map((element) => element.openingElement);
        const assertive = ancestors.find((opening) => staticValue(findAttribute(opening, 'aria-live')) === 'assertive'
          || (staticValue(findAttribute(opening, 'role')) === 'alert' && !findAttribute(opening, 'aria-live')));
        if (assertive) context.report({ node: assertive, messageId: 'assertive' });
        else if (!hasLiveRegion && ancestors.length) context.report({ node: ancestors[0], messageId: 'missing' });
      }
    },
  };
});
