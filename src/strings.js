'use strict';

// Every piece of user-facing text lives in this file, so it can be translated.
// {{name}} marks a value filled in at run time: keep it unchanged in translations.

const rules = {
  'valid-role': {
    title: 'Use real ARIA roles',
    who: 'Screen reader users',
    why: 'A made-up role is ignored, so people hear nothing about what the element is.',
    messages: {
      invalidRole: '"{{role}}" is not an ARIA role, so it is ignored.{{hint}}',
      abstractRole: '"{{role}}" is an abstract role that pages must not use. Pick a specific role, or a native HTML element.',
      emptyRole: 'This role is empty and does nothing. Remove it.',
    },
  },
  'valid-aria-attribute': {
    title: 'Spell ARIA attributes correctly',
    who: 'Screen reader users',
    why: 'A misspelt attribute fails silently. The page looks fine, but the label or state is lost.',
    messages: {
      unknownAttribute: '"{{name}}" is not an ARIA attribute, so it is ignored.{{hint}}',
    },
  },
  'valid-aria-value': {
    title: 'Give ARIA attributes valid values',
    who: 'Screen reader users',
    why: 'With a wrong value, the state may be announced wrongly or not at all.',
    messages: {
      invalidValue: '{{name}}="{{value}}" is not valid. Use {{expected}}.',
      emptyLabel: '{{name}} is empty, so it gives no name. Add text or remove it.',
    },
  },
  'required-aria-props': {
    title: 'Give each role the state it needs',
    who: 'Screen reader users',
    why: 'A custom checkbox that never says "checked" or "not checked" cannot be used by ear.',
    messages: {
      missing: 'role="{{role}}" also needs {{props}}. A native element such as {{native}} does this for you.',
    },
  },
  'no-redundant-role': {
    title: 'Do not repeat built-in roles',
    who: 'Developers',
    why: 'It adds nothing for users, and it can become wrong when the element changes.',
    messages: {
      redundantRole: '<{{element}}> already has the role "{{role}}". Remove the role attribute.',
    },
  },
  'no-aria-hidden-focusable': {
    title: 'Do not hide things people can focus',
    who: 'Screen reader and keyboard users',
    why: 'Focus lands on something that is announced as nothing. People do not know where they are.',
    messages: {
      hiddenFocusable: '<{{element}}> can get keyboard focus but is hidden from screen readers. Remove aria-hidden, or make it impossible to focus.',
    },
  },
  'keyboard-button': {
    title: 'Make buttons work from the keyboard',
    who: 'Keyboard, switch and screen reader users',
    why: 'A clickable <div> only works with a mouse or touch.',
    messages: {
      useButton: 'This <{{element}}> can be clicked but not used from a keyboard. Use <button type="button">.',
      incomplete: 'role="{{role}}" on <{{element}}> is missing {{missing}}. Use {{native}}, which does this for you.',
      tabIndex: 'tabIndex={0}',
      keyHandler: 'a key handler for Enter{{space}}',
      andSpace: ' and Space',
      joiner: ' and ',
    },
  },
  'icon-button-name': {
    title: 'Name icon-only buttons',
    who: 'Screen reader and voice control users',
    why: 'A screen reader just says "button". Voice control users have no name to say.',
    messages: {
      noName: 'This {{kind}} has no name. Add aria-label with the action, such as "Close".',
      symbolName: '"{{symbol}}" may be read as a symbol, or skipped. Add aria-label with the action, such as "Close".',
      button: 'button',
      link: 'link',
    },
  },
  'chat-live-region': {
    title: 'Announce new chat messages',
    who: 'Screen reader users',
    why: 'Without a live region, a reply appears on screen and nothing is said.',
    messages: {
      missing: 'New messages here may not be announced. Put them in role="log", or announce each finished reply in role="status".',
      assertive: 'This interrupts the user on every update, which is unusable while a reply streams in. Use role="log" (polite) instead.',
    },
  },
  'indic-lang': {
    title: 'Match lang to the script',
    who: 'Screen reader users who read Indian languages',
    why: 'lang picks the voice. Hindi read by an English voice is noise or silence.',
    messages: {
      missing: 'This {{script}} text has no lang in this file. Add one, such as lang="{{example}}", or set the pageLang option if the whole page is in that language.',
      mismatch: 'This is {{script}} text but lang is "{{lang}}". Use the language it is written in, such as lang="{{example}}".',
    },
  },
  'legacy-indic-font': {
    title: 'Do not use legacy Indian fonts',
    who: 'Screen reader, search and translation users',
    why: 'These fonts draw Indian letters over English codes. A screen reader reads the codes, which is gibberish.',
    messages: {
      legacyFont: '"{{font}}" looks like a legacy, non-Unicode font. Convert the text to Unicode and use a Unicode font such as Noto Sans.',
    },
  },
  'motion-control': {
    title: 'Let people stop movement and sound',
    who: 'People with ADHD, vestibular conditions or low vision, and screen reader users',
    why: 'Movement pulls attention away from the task. Sound covers up the screen reader.',
    messages: {
      autoplay: '<{{element}}> plays by itself with no controls. Add controls, or remove autoPlay.',
      movingElement: '<{{element}}> moves or flashes and cannot be stopped. Use plain text.',
    },
  },
  'no-justified-text': {
    title: 'Do not justify text',
    who: 'People with dyslexia or low vision',
    why: 'Justified text has uneven gaps between words, which makes lines harder to follow.',
    messages: {
      justified: 'Justified text is harder to read. Align it to the start instead.',
    },
  },
};

const hints = { didYouMean: ' Did you mean "{{suggestion}}"?', or: ' or ', wholeNumber: 'a whole number', number: 'a number' };

const ui = {
  title: 'A11y Devtools playground',
  brand: 'A11y Devtools',
  skip: 'Skip to main content',
  navLabel: 'Main',
  nav: { check: 'Check code', rules: 'Rules', setup: 'Set up' },
  largeText: 'Large text',
  theme: 'Dark mode',
  offline: 'Works offline. Your code stays on this device.',
  check: {
    heading: 'Find accessibility problems in your React code',
    intro: 'Paste a component, or try a sample.',
    sampleLabel: 'Sample',
    ownCode: 'My own code',
    codeLabel: 'JSX code',
    codeHelp: 'JavaScript JSX only. For TypeScript, use the ESLint plugin.',
    langLabel: 'Page language',
    langHelp: 'What <html lang> is set to on your site.',
    langUnknown: 'Not set',
    run: 'Check code',
    results: 'Results',
    errors: 'Errors',
    warnings: 'Warnings',
    error: 'Error',
    warning: 'Warning',
    fix: 'Fix {{count}} automatically',
    copy: 'Copy report',
    copied: 'Report copied.',
    copyFailed: 'Could not copy. The report is shown below, ready to select.',
    reportLabel: 'Report text',
    line: 'Line {{line}}',
    goToLine: 'Go to line {{line}} in the code',
    affects: 'Affects: {{who}}',
    statusFound: 'Errors: {{errors}}. Warnings: {{warnings}}.',
    statusFixed: 'Automatic fixes applied. Errors left: {{errors}}. Warnings left: {{warnings}}.',
    clean: 'No problems found by these rules',
    cleanNote: 'This does not prove the page is accessible. Test it with a keyboard and a screen reader too.',
    empty: 'Nothing to check yet',
    emptyNote: 'Paste some JSX, then choose Check code.',
    stale: 'The code has changed. Check it again to update these results.',
    parseError: 'This code could not be read',
    parseNote: 'Line {{line}}: {{message}}. Check for a missing closing tag. TypeScript is not supported here.',
  },
  rules: {
    heading: 'What the rules look for',
    intro: '{{count}} rules. Errors stop a build. Warnings need a person to decide.',
    filterLabel: 'Show',
    filterAll: 'All rules',
    filterGaps: 'Only what common linters miss',
    count: '{{count}} rules shown.',
    bad: 'Problem',
    good: 'Better',
    wcag: 'WCAG {{ref}}',
    noWcag: 'Good practice',
    tryIt: 'Try it: {{title}}',
    tryShort: 'Try it',
    fixable: 'Fixes itself',
  },
  setup: {
    heading: 'Add it to your project',
    intro: 'You need Node 18.18 or later and ESLint 9. It is not on npm yet, so install it from GitHub.',
    install: '1. Install',
    configure: '2. Add to eslint.config.js',
    configureNote: 'Already using jsx-a11y or Biome? Use configs.gaps instead of configs.recommended, so nothing is reported twice.',
    run: '3. Run it, here and in CI',
    runNote: 'Errors make the command fail, which stops the build.',
    copy: 'Copy: {{title}}',
    copyShort: 'Copy',
    copied: 'Copied.',
    copyFailed: 'Could not copy. Select the text and copy it yourself.',
    limitsHeading: 'What it cannot do',
    limits: [
      'It reads source code. It cannot see colour contrast, focus order or how a screen reader really sounds.',
      'It stays quiet when a value is only known at run time.',
      'It has not been tested with disabled users yet.',
    ],
  },
  report: {
    heading: '# Accessibility check',
    summary: 'Errors: {{errors}}. Warnings: {{warnings}}.',
    item: '- **{{severity}}**, line {{line}}: {{message}} Affects: {{who}}. ({{rule}})',
    footer: 'Automated rules find only some problems. Test with a keyboard and a screen reader too.',
  },
};

/** Fill {{name}} placeholders. */
function format(template, data = {}) {
  return template.replace(/\{\{(\w+)\}\}/g, (whole, key) => (key in data ? String(data[key]) : whole));
}

module.exports = { rules, hints, ui, format };
