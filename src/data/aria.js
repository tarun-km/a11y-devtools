'use strict';

// ARIA vocabulary. Sources: WAI-ARIA 1.2, plus names added in the 1.3 draft, DPUB-ARIA
// and Graphics-ARIA, so that newer but legitimate markup is not reported.

const words = (text) => text.trim().split(/\s+/);

const VALID_ROLES = new Set(words(`
  alert alertdialog application article banner blockquote button caption cell checkbox code
  columnheader combobox complementary contentinfo definition deletion dialog directory document
  emphasis feed figure form generic grid gridcell group heading img insertion link list listbox
  listitem log main marquee math menu menubar menuitem menuitemcheckbox menuitemradio meter
  navigation none note option paragraph presentation progressbar radio radiogroup region row
  rowgroup rowheader scrollbar search searchbox separator slider spinbutton status strong
  subscript superscript switch tab table tablist tabpanel term textbox time timer toolbar tooltip
  tree treegrid treeitem
  comment image mark sectionfooter sectionheader suggestion
  graphics-document graphics-object graphics-symbol
`));

const ABSTRACT_ROLES = new Set(words(`
  command composite input landmark range roletype section sectionhead select structure widget window
`));

const isKnownRole = (role) => VALID_ROLES.has(role) || /^doc-[a-z]+$/.test(role);

const BOOLEAN = ['true', 'false'];
const OPTIONAL_BOOLEAN = ['true', 'false', 'undefined'];
const TRISTATE = ['true', 'false', 'mixed', 'undefined'];

// name -> { one: [...] } a single token, { many: [...] } a token list,
//         'integer', 'number', 'label' (must not be empty) or 'text' (anything)
const ARIA_ATTRIBUTES = {
  'aria-activedescendant': 'text',
  'aria-atomic': { one: BOOLEAN },
  'aria-autocomplete': { one: ['inline', 'list', 'both', 'none'] },
  'aria-braillelabel': 'text',
  'aria-brailleroledescription': 'text',
  'aria-busy': { one: BOOLEAN },
  'aria-checked': { one: TRISTATE },
  'aria-colcount': 'integer',
  'aria-colindex': 'integer',
  'aria-colindextext': 'text',
  'aria-colspan': 'integer',
  'aria-controls': 'text',
  'aria-current': { one: ['page', 'step', 'location', 'date', 'time', 'true', 'false'] },
  'aria-describedby': 'text',
  'aria-description': 'text',
  'aria-details': 'text',
  'aria-disabled': { one: BOOLEAN },
  'aria-dropeffect': { many: ['copy', 'execute', 'link', 'move', 'none', 'popup'] },
  'aria-errormessage': 'text',
  'aria-expanded': { one: OPTIONAL_BOOLEAN },
  'aria-flowto': 'text',
  'aria-grabbed': { one: OPTIONAL_BOOLEAN },
  'aria-haspopup': { one: ['false', 'true', 'menu', 'listbox', 'tree', 'grid', 'dialog'] },
  'aria-hidden': { one: OPTIONAL_BOOLEAN },
  'aria-invalid': { one: ['grammar', 'false', 'spelling', 'true'] },
  'aria-keyshortcuts': 'text',
  'aria-label': 'label',
  'aria-labelledby': 'label',
  'aria-level': 'integer',
  'aria-live': { one: ['assertive', 'off', 'polite'] },
  'aria-modal': { one: BOOLEAN },
  'aria-multiline': { one: BOOLEAN },
  'aria-multiselectable': { one: BOOLEAN },
  'aria-orientation': { one: ['horizontal', 'vertical', 'undefined'] },
  'aria-owns': 'text',
  'aria-placeholder': 'text',
  'aria-posinset': 'integer',
  'aria-pressed': { one: TRISTATE },
  'aria-readonly': { one: BOOLEAN },
  'aria-relevant': { many: ['additions', 'all', 'removals', 'text'] },
  'aria-required': { one: BOOLEAN },
  'aria-roledescription': 'text',
  'aria-rowcount': 'integer',
  'aria-rowindex': 'integer',
  'aria-rowindextext': 'text',
  'aria-rowspan': 'integer',
  'aria-selected': { one: OPTIONAL_BOOLEAN },
  'aria-setsize': 'integer',
  'aria-sort': { one: ['ascending', 'descending', 'none', 'other'] },
  'aria-valuemax': 'number',
  'aria-valuemin': 'number',
  'aria-valuenow': 'number',
  'aria-valuetext': 'text',
};

const VALID_ARIA_ATTRIBUTES = new Set(Object.keys(ARIA_ATTRIBUTES));

// States an author must supply, with the native element that supplies them for free.
const REQUIRED_PROPS = {
  checkbox: { props: ['aria-checked'], native: '<input type="checkbox">' },
  combobox: { props: ['aria-expanded'], native: '<select>' },
  heading: { props: ['aria-level'], native: '<h2>' },
  menuitemcheckbox: { props: ['aria-checked'], native: '<input type="checkbox">' },
  menuitemradio: { props: ['aria-checked'], native: '<input type="radio">' },
  meter: { props: ['aria-valuenow'], native: '<meter>' },
  radio: { props: ['aria-checked'], native: '<input type="radio">' },
  slider: { props: ['aria-valuenow'], native: '<input type="range">' },
  switch: { props: ['aria-checked'], native: '<input type="checkbox" role="switch">' },
};

module.exports = {
  VALID_ROLES, ABSTRACT_ROLES, isKnownRole, ARIA_ATTRIBUTES, VALID_ARIA_ATTRIBUTES, REQUIRED_PROPS,
};
