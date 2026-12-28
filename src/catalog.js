'use strict';

// One entry per rule. Drives the presets, the playground rule list and the tests.
// `gap: true` means neither jsx-a11y (recommended/strict) nor Biome defaults reported it
// in docs/mvp/02-landscape.md. `severity` is the level used by the presets.

module.exports = [
  { id: 'valid-role', severity: 'error', gap: false, wcag: '4.1.2',
    bad: '<div role="buton">Save</div>', good: '<button type="button">Save</button>' },
  { id: 'valid-aria-attribute', severity: 'error', gap: false, wcag: '4.1.2',
    bad: '<input aria-labell="Phone" />', good: '<input aria-label="Phone" />' },
  { id: 'valid-aria-value', severity: 'error', gap: false, wcag: '4.1.2',
    bad: '<button aria-expanded="yes">Menu</button>', good: '<button aria-expanded="true">Menu</button>' },
  { id: 'required-aria-props', severity: 'error', gap: false, wcag: '4.1.2',
    bad: '<li role="checkbox">I agree</li>', good: '<label><input type="checkbox" /> I agree</label>' },
  { id: 'no-redundant-role', severity: 'error', gap: false, wcag: null, fixable: true,
    bad: '<button role="button">Save</button>', good: '<button>Save</button>' },
  { id: 'no-aria-hidden-focusable', severity: 'error', gap: false, wcag: '4.1.2',
    bad: '<button aria-hidden="true">Next</button>', good: '<button>Next</button>' },
  { id: 'keyboard-button', severity: 'error', gap: false, wcag: '2.1.1',
    bad: '<div onClick={open}>Open</div>', good: '<button type="button" onClick={open}>Open</button>' },
  { id: 'icon-button-name', severity: 'error', gap: true, wcag: '4.1.2',
    bad: '<button><CloseIcon /></button>', good: '<button aria-label="Close"><CloseIcon /></button>' },
  { id: 'chat-live-region', severity: 'warn', gap: true, wcag: '4.1.3',
    bad: '<div>{messages.map((m) => <p key={m.id}>{m.text}</p>)}</div>',
    good: '<div role="log">{messages.map((m) => <p key={m.id}>{m.text}</p>)}</div>' },
  { id: 'indic-lang', severity: 'warn', gap: true, wcag: '3.1.2',
    bad: '<p lang="ta">नमस्ते</p>', good: '<p lang="hi">नमस्ते</p>' },
  { id: 'legacy-indic-font', severity: 'error', gap: true, wcag: '1.3.1',
    bad: "<p style={{ fontFamily: 'Kruti Dev 010' }}>ueLrs</p>",
    good: "<p lang=\"hi\" style={{ fontFamily: 'Noto Sans Devanagari' }}>नमस्ते</p>" },
  { id: 'motion-control', severity: 'warn', gap: true, wcag: '2.2.2',
    bad: '<video autoPlay src="intro.mp4" />', good: '<video controls src="intro.mp4" />' },
  { id: 'no-justified-text', severity: 'warn', gap: true, wcag: '1.4.8',
    bad: "<p style={{ textAlign: 'justify' }}>Long text</p>",
    good: "<p style={{ textAlign: 'start' }}>Long text</p>" },
];
