const a11y = require('eslint-plugin-a11y-devtools');

module.exports = [
  a11y.configs.recommended,
  // If your whole site is in one Indian language, name it here:
  // { rules: { 'a11y-devtools/indic-lang': ['warn', { pageLang: 'hi' }] } },
];
