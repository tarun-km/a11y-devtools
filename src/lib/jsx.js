'use strict';

// Helpers for reading static information from JSX nodes.

/** Name of a JSX attribute, or null for namespaced names such as xlink:href. */
function attributeName(attr) {
  return attr.name && attr.name.type === 'JSXIdentifier' ? attr.name.name : null;
}

/** Find an attribute by name on a JSXOpeningElement. */
function findAttribute(openingElement, name) {
  return openingElement.attributes.find(
    (attr) => attr.type === 'JSXAttribute' && attributeName(attr) === name,
  ) || null;
}

/**
 * Static string value of an attribute, or null when it cannot be known at lint time.
 * A bare attribute (<input disabled />) has value null and returns ''.
 */
function staticValue(attr) {
  if (!attr || !attr.value) return attr ? '' : null;
  const value = attr.value;
  if (value.type === 'Literal' && typeof value.value === 'string') return value.value;
  if (value.type === 'JSXExpressionContainer') {
    const expr = value.expression;
    if (expr.type === 'Literal' && typeof expr.value === 'string') return expr.value;
    if (expr.type === 'TemplateLiteral' && expr.expressions.length === 0) {
      return expr.quasis[0].value.cooked;
    }
  }
  return null;
}

/** Lowercase intrinsic element name (<div>), or null for components (<Button>). */
function intrinsicName(openingElement) {
  const name = openingElement.name;
  if (name.type !== 'JSXIdentifier') return null;
  return /^[a-z]/.test(name.name) ? name.name : null;
}

module.exports = { attributeName, findAttribute, staticValue, intrinsicName };
