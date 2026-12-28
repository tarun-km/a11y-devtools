'use strict';

const { findAttribute, hasSpread, intrinsicName, staticValue } = require('../lib/jsx');
const { defineRule } = require('../lib/rule');

module.exports = defineRule('motion-control', (context) => ({
  JSXOpeningElement(node) {
    const element = intrinsicName(node);
    if (element === 'marquee' || element === 'blink') {
      context.report({ node, messageId: 'movingElement', data: { element } });
      return;
    }
    if ((element !== 'video' && element !== 'audio') || hasSpread(node)) return;
    const controls = findAttribute(node, 'controls');
    if (staticValue(findAttribute(node, 'autoPlay')) !== 'true') return; // absent, off or decided at run time
    if (controls && staticValue(controls) !== 'false') return;
    context.report({ node, messageId: 'autoplay', data: { element } });
  },
}));
