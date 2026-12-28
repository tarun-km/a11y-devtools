'use strict';

const { findAttribute, hasAttribute, hasSpread, intrinsicName, staticValue } = require('../lib/jsx');
const { defineRule } = require('../lib/rule');
const { rules, format } = require('../strings');

const text = rules['keyboard-button'].messages;
const ELEMENTS = new Set(['div', 'span', 'p', 'section']);
const KEY_HANDLERS = ['onKeyDown', 'onKeyUp', 'onKeyPress'];

/** onClick={(e) => e.stopPropagation()} is plumbing, not a control. */
function onlyStopsEvent(attr) {
  const fn = attr.value && attr.value.type === 'JSXExpressionContainer' && attr.value.expression;
  if (!fn || !/FunctionExpression$/.test(fn.type)) return false;
  const statements = fn.body.type === 'BlockStatement' ? fn.body.body : [fn.body];
  return statements.length > 0 && statements.every((statement) => {
    const call = statement.type === 'ExpressionStatement' ? statement.expression : statement;
    return call.type === 'CallExpression' && call.callee.type === 'MemberExpression'
      && ['stopPropagation', 'preventDefault'].includes(call.callee.property.name);
  });
}

/** A backdrop that closes on click only when the click is on itself. */
function isBackdrop(attr, sourceCode) {
  const code = sourceCode.text.slice(attr.range[0], attr.range[1]);
  return /\btarget\s*===?\s*\w+\.currentTarget|currentTarget\s*===?\s*\w+\.target/.test(code);
}

module.exports = defineRule('keyboard-button', (context) => ({
  JSXOpeningElement(node) {
    const element = intrinsicName(node);
    if (!element || !ELEMENTS.has(element) || hasSpread(node)) return;
    if (staticValue(findAttribute(node, 'aria-hidden')) === 'true') return;

    const roleAttr = findAttribute(node, 'role');
    const role = staticValue(roleAttr);
    if (role === 'button' || role === 'link') {
      const missing = [];
      if (!hasAttribute(node, 'tabIndex')) missing.push(text.tabIndex);
      if (!hasAttribute(node, ...KEY_HANDLERS)) {
        missing.push(format(text.keyHandler, { space: role === 'button' ? text.andSpace : '' }));
      }
      if (missing.length) {
        const native = role === 'button' ? '<button type="button">' : '<a href>';
        context.report({ node, messageId: 'incomplete', data: { role, element, missing: missing.join(text.joiner), native } });
      }
      return;
    }

    const click = findAttribute(node, 'onClick');
    if (!click || roleAttr || hasAttribute(node, ...KEY_HANDLERS)) return;
    if (onlyStopsEvent(click) || isBackdrop(click, context.sourceCode)) return;
    context.report({ node, messageId: 'useButton', data: { element } });
  },
}));
