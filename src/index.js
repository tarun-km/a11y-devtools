'use strict';

// eslint-plugin-a11y-devtools: ARIA rules that fail the build on invalid or redundant ARIA.
// Usage (flat config):
//   const a11y = require('eslint-plugin-a11y-devtools');
//   module.exports = [ a11y.configs.recommended ];

const validRole = require('./rules/valid-role');
const validAriaAttribute = require('./rules/valid-aria-attribute');
const noRedundantRole = require('./rules/no-redundant-role');

const plugin = {
  meta: { name: 'eslint-plugin-a11y-devtools', version: '0.1.0' },
  rules: {
    'valid-role': validRole,
    'valid-aria-attribute': validAriaAttribute,
    'no-redundant-role': noRedundantRole,
  },
};

plugin.configs = {
  recommended: {
    plugins: { 'a11y-devtools': plugin },
    rules: {
      'a11y-devtools/valid-role': 'error',
      'a11y-devtools/valid-aria-attribute': 'error',
      'a11y-devtools/no-redundant-role': 'error',
    },
  },
};

module.exports = plugin;
