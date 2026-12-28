'use strict';

const { scriptsIn, langFitsScript } = require('../data/indic');
const { attributeName, findAttribute, hasSpread, jsxAncestors, staticString, staticValue } = require('../lib/jsx');
const { defineRule } = require('../lib/rule');

const TEXT_ATTRIBUTES = new Set(['alt', 'aria-label', 'aria-description', 'aria-placeholder', 'aria-roledescription', 'placeholder', 'title']);

const schema = [{
  type: 'object',
  properties: { pageLang: { type: 'string' } },
  additionalProperties: false,
}];

module.exports = defineRule('indic-lang', (context) => {
  const pageLang = (context.options[0] && context.options[0].pageLang) || null;
  const reported = new Set();

  /** The lang set around a node: a string, null when none is set, or undefined when unknown. */
  function langFor(node) {
    for (const element of jsxAncestors(node)) {
      const attr = findAttribute(element.openingElement, 'lang');
      if (attr) return staticValue(attr) === null ? undefined : staticValue(attr);
      if (hasSpread(element.openingElement)) return undefined;
    }
    return null;
  }

  function check(node, text) {
    for (const script of scriptsIn(text)) {
      const ownLang = langFor(node);
      const lang = ownLang === null ? pageLang : ownLang;
      if (lang === undefined || (lang && langFitsScript(lang, script))) continue;
      const ancestors = [...jsxAncestors(node)];
      // No lang in this file: one report for the whole component, not one for each line of text.
      const target = ownLang ? node : ancestors[ancestors.length - 1] || node;
      const key = `${target.range[0]}:${script.code}`;
      if (reported.has(key)) continue;
      reported.add(key);
      context.report({
        node: target.type === 'JSXElement' ? target.openingElement : target,
        messageId: lang ? 'mismatch' : 'missing',
        data: { script: script.name, lang, example: script.example },
      });
    }
  }

  return {
    JSXText(node) { check(node, node.value); },
    JSXExpressionContainer(node) {
      if (node.parent.type === 'JSXAttribute') return;
      const text = staticString(node.expression);
      if (text) check(node, text);
    },
    JSXAttribute(node) {
      if (!TEXT_ATTRIBUTES.has(attributeName(node))) return;
      const text = staticValue(node);
      if (text) check(node, text);
    },
  };
}, { schema });
