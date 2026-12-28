'use strict';

const rules = require('./rules');
const catalog = require('./catalog');
const { name, version } = require('../package.json');

const plugin = { meta: { name, version }, rules, configs: {} };

function preset(id, entries) {
  return {
    name: `a11y-devtools/${id}`,
    // ESLint 9 only looks at .js files unless a config names others, so .jsx and .tsx are listed.
    files: ['**/*.{js,jsx,ts,tsx,mjs,cjs}'],
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: { 'a11y-devtools': plugin },
    rules: Object.fromEntries(entries.map((entry) => [`a11y-devtools/${entry.id}`, entry.severity])),
  };
}

// recommended: every rule. gaps: only what jsx-a11y and Biome do not report by default.
plugin.configs.recommended = preset('recommended', catalog);
plugin.configs.gaps = preset('gaps', catalog.filter((entry) => entry.gap));

module.exports = plugin;
