'use strict';

const strings = require('../strings');
const catalog = require('../catalog');

/** Build an ESLint rule whose text comes from strings.js and whose facts come from catalog.js. */
function defineRule(id, create, extra = {}) {
  const entry = catalog.find((item) => item.id === id);
  return {
    meta: {
      type: 'problem',
      docs: {
        description: strings.rules[id].title,
        url: `https://github.com/tarun-km/a11y-devtools/blob/mvp-v1/docs/rules.md#${id}`,
      },
      schema: [],
      messages: strings.rules[id].messages,
      ...(entry.fixable ? { fixable: 'code' } : {}),
      ...extra,
    },
    create,
  };
}

module.exports = { defineRule };
