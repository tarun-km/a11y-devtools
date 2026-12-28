'use strict';

const a11y = require('../../src');

module.exports = [
  a11y.configs.recommended,
  { files: ['**/*.tsx'], languageOptions: { parser: require('@typescript-eslint/parser') } },
];
