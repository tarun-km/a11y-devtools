'use strict';

const {
  findAttribute, hasAttribute, hasSpread, intrinsicName, staticString, staticValue, tagName,
} = require('../lib/jsx');
const { defineRule } = require('../lib/rule');
const { rules } = require('../strings');

const text = rules['icon-button-name'].messages;
const NAME_ATTRIBUTES = ['aria-label', 'aria-labelledby', 'title'];
const ICON_PACKAGES = /^(lucide-react|react-icons|@heroicons\/|@radix-ui\/react-icons|@tabler\/icons|@mui\/icons-material|@phosphor-icons\/|phosphor-react|react-feather|@ant-design\/icons|@fortawesome\/)/;
const BUTTON_COMPONENTS = new Set(['Button', 'IconButton']);

module.exports = defineRule('icon-button-name', (context) => {
  const icons = new Set();

  // Sort children into: a name (or something that may be one), an icon, or a bare symbol.
  function describe(children) {
    const found = { named: false, icon: false, symbol: '' };
    const merge = (part) => {
      found.named = found.named || part.named;
      found.icon = found.icon || part.icon;
      found.symbol += part.symbol;
    };
    const readText = (value) => {
      if (/[\p{L}\p{N}]/u.test(value)) found.named = true;
      else found.symbol += value.trim();
    };
    for (const child of children) {
      if (child.type === 'JSXText') readText(child.value);
      else if (child.type === 'JSXFragment') merge(describe(child.children));
      else if (child.type === 'JSXExpressionContainer') {
        if (child.expression.type === 'JSXEmptyExpression') continue;
        const value = staticString(child.expression);
        if (value === null) found.named = true; // unknown: assume it is text
        else readText(value);
      } else if (child.type === 'JSXElement') merge(describeElement(child));
      else found.named = true;
    }
    return found;
  }

  function describeElement(node) {
    const opening = node.openingElement;
    const tag = tagName(opening);
    const element = intrinsicName(opening);
    const named = { named: true, icon: false, symbol: '' };
    const icon = { named: false, icon: true, symbol: '' };
    if (staticValue(findAttribute(opening, 'aria-hidden')) === 'true') return icon;
    if (hasAttribute(opening, ...NAME_ATTRIBUTES)) return named;
    if (element === 'svg') {
      return node.children.some((child) => child.type === 'JSXElement' && tagName(child.openingElement) === 'title') ? named : icon;
    }
    if (element === 'img') {
      const alt = findAttribute(opening, 'alt');
      return alt && staticValue(alt) !== '' ? named : icon;
    }
    if (element) return hasSpread(opening) ? named : describe(node.children);
    const looksLikeIcon = icons.has(tag) || /(^Icon|Icon$)/.test(tag || '');
    return looksLikeIcon && !hasAttribute(opening, 'label', 'alt', 'titleAccess') ? icon : named;
  }

  return {
    ImportDeclaration(node) {
      if (!ICON_PACKAGES.test(node.source.value)) return;
      node.specifiers.forEach((specifier) => icons.add(specifier.local.name));
    },
    JSXElement(node) {
      const opening = node.openingElement;
      const element = intrinsicName(opening);
      const role = staticValue(findAttribute(opening, 'role'));
      const isLink = (element === 'a' && hasAttribute(opening, 'href')) || (element && role === 'link');
      const isButton = element === 'button' || (element && role === 'button');
      const isComponent = !element && BUTTON_COMPONENTS.has(tagName(opening));
      if (!isLink && !isButton && !isComponent) return;
      if (hasSpread(opening) || hasAttribute(opening, ...NAME_ATTRIBUTES, 'children', 'dangerouslySetInnerHTML')) return;
      if (staticValue(findAttribute(opening, 'aria-hidden')) === 'true') return;

      const found = describe(node.children);
      if (found.named || (isComponent && !found.icon)) return;
      if (found.symbol) {
        context.report({ node: opening, messageId: 'symbolName', data: { symbol: found.symbol } });
      } else {
        context.report({ node: opening, messageId: 'noName', data: { kind: isLink ? text.link : text.button } });
      }
    },
  };
});
