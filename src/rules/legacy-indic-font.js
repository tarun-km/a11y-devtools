'use strict';

const { legacyFont } = require('../data/indic');
const { attributeName, propertyKey, staticString, staticValue } = require('../lib/jsx');
const { defineRule } = require('../lib/rule');

module.exports = defineRule('legacy-indic-font', (context) => {
  function check(node, value) {
    const font = value && legacyFont(value);
    if (font) context.report({ node, messageId: 'legacyFont', data: { font } });
  }
  return {
    Property(node) {
      if (['fontFamily', 'font-family'].includes(propertyKey(node))) check(node, staticString(node.value));
    },
    JSXAttribute(node) {
      const name = attributeName(node);
      if (name === 'face' || name === 'fontFamily') check(node, staticValue(node));
      if (name === 'className') {
        // Tailwind: font-['Kruti_Dev_010']
        const match = /\bfont-\[([^\]]+)\]/.exec(staticValue(node) || '');
        if (match) check(node, match[1].replace(/['"]/g, ''));
      }
    },
  };
});
