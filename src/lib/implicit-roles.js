'use strict';

// Implicit roles that do not depend on where the element sits, so a match is certain.
// ul, ol and li are left out on purpose: role="list" is the usual workaround for Safari
// dropping list semantics when bullets are removed with CSS.

const { hasAttribute, findAttribute, staticValue } = require('./jsx');

const SIMPLE = {
  article: 'article', button: 'button', dialog: 'dialog', main: 'main', nav: 'navigation',
  table: 'table', textarea: 'textbox',
  h1: 'heading', h2: 'heading', h3: 'heading', h4: 'heading', h5: 'heading', h6: 'heading',
};

/** Implicit role of an HTML element, or null if there is none or it is uncertain. */
function implicitRole(name, opening) {
  if (Object.prototype.hasOwnProperty.call(SIMPLE, name)) return SIMPLE[name];
  if (name === 'a' && hasAttribute(opening, 'href')) return 'link';
  if (name === 'img') return staticValue(findAttribute(opening, 'alt')) ? 'img' : null;
  if (name === 'input') {
    const type = staticValue(findAttribute(opening, 'type'));
    return type === 'checkbox' || type === 'radio' ? type : null;
  }
  return null;
}

module.exports = { implicitRole };
