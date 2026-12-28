'use strict';

// Helpers for reading what can be known from JSX without running it.

/** Name of a JSX attribute, or null for spreads and namespaced names such as xlink:href. */
function attributeName(attr) {
  return attr.type === 'JSXAttribute' && attr.name.type === 'JSXIdentifier' ? attr.name.name : null;
}

function findAttribute(opening, name) {
  return opening.attributes.find((attr) => attributeName(attr) === name) || null;
}

const hasAttribute = (opening, ...names) => names.some((name) => findAttribute(opening, name));

/** True when {...props} may add attributes we cannot see. */
const hasSpread = (opening) => opening.attributes.some((attr) => attr.type === 'JSXSpreadAttribute');

/** Static string for an expression, or null when it is only known at run time. */
function staticString(node) {
  if (!node) return null;
  if (node.type === 'Literal') {
    return ['string', 'boolean', 'number'].includes(typeof node.value) ? String(node.value) : null;
  }
  if (node.type === 'TemplateLiteral' && node.expressions.length === 0) return node.quasis[0].value.cooked;
  if (node.type === 'UnaryExpression' && node.operator === '-') {
    const value = staticString(node.argument);
    return value === null ? null : `-${value}`;
  }
  return null;
}

/** Static value of an attribute as text, or null if missing or dynamic. React treats a bare attribute as true. */
function staticValue(attr) {
  if (!attr) return null;
  if (!attr.value) return 'true';
  return staticString(attr.value.type === 'JSXExpressionContainer' ? attr.value.expression : attr.value);
}

/** Lowercase HTML element name, or null for components such as <Button>. */
function intrinsicName(opening) {
  const { name } = opening;
  return name.type === 'JSXIdentifier' && /^[a-z]/.test(name.name) ? name.name : null;
}

/** Last part of the element name: Icon for <Lucide.Icon>. */
function tagName(opening) {
  const { name } = opening;
  if (name.type === 'JSXIdentifier') return name.name;
  return name.type === 'JSXMemberExpression' ? name.property.name : null;
}

/** JSX elements around a node, nearest first. */
function* jsxAncestors(node) {
  for (let current = node.parent; current; current = current.parent) {
    if (current.type === 'JSXElement') yield current;
  }
}

/** Key of an object property, for { fontFamily: x } and { 'font-family': x }. */
function propertyKey(node) {
  if (node.computed) return null;
  return node.key.type === 'Identifier' ? node.key.name : staticString(node.key);
}

module.exports = {
  attributeName, findAttribute, hasAttribute, hasSpread, staticString, staticValue,
  intrinsicName, tagName, jsxAncestors, propertyKey,
};
