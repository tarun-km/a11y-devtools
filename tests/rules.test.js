'use strict';

const { describe, it } = require('node:test');
const { RuleTester } = require('eslint');

const validRole = require('../src/rules/valid-role');
const validAriaAttribute = require('../src/rules/valid-aria-attribute');
const noRedundantRole = require('../src/rules/no-redundant-role');

// Let ESLint's RuleTester report through node:test.
RuleTester.describe = describe;
RuleTester.it = it;

const tester = new RuleTester({
  languageOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
});

tester.run('valid-role', validRole, {
  valid: [
    '<div role="button" />',
    '<div role="dialog" aria-modal="true" />',
    '<div role={"tablist"} />',
    '<div role={dynamicRole} />', // dynamic values cannot be checked statically
    '<div role="checkbox switch" />', // fallback tokens are allowed when each is valid
    '<div />',
  ],
  invalid: [
    {
      code: '<div role="buton" />',
      errors: [{ messageId: 'invalidRole' }],
      output: null,
    },
    {
      code: '<div role="widget" />',
      errors: [{ messageId: 'abstractRole' }],
    },
    {
      code: '<div role="" />',
      errors: [{ messageId: 'invalidRole' }],
    },
  ],
});

tester.run('valid-aria-attribute', validAriaAttribute, {
  valid: [
    '<div aria-label="Close" />',
    '<input aria-invalid="true" aria-describedby="hint" />',
    '<div data-aria-x="1" />',
    '<div className="aria-foo" />',
  ],
  invalid: [
    {
      code: '<button aria-labell="Close" />',
      errors: [{ messageId: 'unknownAttribute' }],
    },
    {
      code: '<div aria-checkd="true" />',
      errors: [{ messageId: 'unknownAttribute' }],
    },
    {
      code: '<div aria-banana="x" />',
      errors: [{ messageId: 'unknownAttribute' }],
    },
  ],
});

tester.run('no-redundant-role', noRedundantRole, {
  valid: [
    '<button />',
    '<div role="button" />', // div has no implicit role
    '<button role="link" />', // a different role is not redundant (it may be a mistake, flagged elsewhere)
    '<a role="button" href="/x" />',
    '<a role="link" />', // <a> without href has no implicit role
    '<img role="img" />', // no alt: role img is not implicit here
    '<Button role="button" />', // components are not intrinsic elements
  ],
  invalid: [
    {
      code: '<button role="button">Save</button>',
      errors: [{ messageId: 'redundantRole' }],
      output: '<button >Save</button>',
    },
    {
      code: '<a href="/home" role="link">Home</a>',
      errors: [{ messageId: 'redundantRole' }],
      output: '<a href="/home" >Home</a>',
    },
    {
      code: '<nav role="navigation"><ul role="list"><li role="listitem">x</li></ul></nav>',
      errors: [{ messageId: 'redundantRole' }, { messageId: 'redundantRole' }, { messageId: 'redundantRole' }],
      output: '<nav ><ul ><li >x</li></ul></nav>',
    },
    {
      code: '<input type="checkbox" role="checkbox" />',
      errors: [{ messageId: 'redundantRole' }],
      output: '<input type="checkbox"  />',
    },
    {
      code: '<img alt="Logo" role="img" />',
      errors: [{ messageId: 'redundantRole' }],
      output: '<img alt="Logo"  />',
    },
    {
      code: '<h2 role="heading">Title</h2>',
      errors: [{ messageId: 'redundantRole' }],
      output: '<h2 >Title</h2>',
    },
  ],
});
