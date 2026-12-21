'use strict';

// Implicit ARIA roles for common HTML elements (HTML-AAM / ARIA in HTML).
// Only cases that do not depend on surrounding context are listed, so a role
// is reported as redundant only when it is certainly redundant.

const { findAttribute, staticValue } = require('./jsx');

const SIMPLE = {
  button: 'button',
  nav: 'navigation',
  main: 'main',
  aside: 'complementary',
  ul: 'list',
  ol: 'list',
  li: 'listitem',
  table: 'table',
  article: 'article',
  dialog: 'dialog',
  textarea: 'textbox',
  h1: 'heading',
  h2: 'heading',
  h3: 'heading',
  h4: 'heading',
  h5: 'heading',
  h6: 'heading',
};

const INPUT_TYPES = { checkbox: 'checkbox', radio: 'radio' };

/** Returns the implicit role of an intrinsic element, or null if none applies. */
function implicitRole(name, openingElement) {
  if (Object.prototype.hasOwnProperty.call(SIMPLE, name)) return SIMPLE[name];

  if (name === 'a' && findAttribute(openingElement, 'href')) return 'link';

  if (name === 'img') {
    const alt = findAttribute(openingElement, 'alt');
    if (alt && staticValue(alt) && staticValue(alt).trim() !== '') return 'img';
    return null;
  }

  if (name === 'input') {
    const type = staticValue(findAttribute(openingElement, 'type'));
    if (type && Object.prototype.hasOwnProperty.call(INPUT_TYPES, type.toLowerCase())) {
      return INPUT_TYPES[type.toLowerCase()];
    }
  }

  return null;
}

module.exports = { implicitRole };
