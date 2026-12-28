'use strict';

// Listed by hand, not read from disk, so the same file can be bundled for the browser.
module.exports = {
  'valid-role': require('./valid-role'),
  'valid-aria-attribute': require('./valid-aria-attribute'),
  'valid-aria-value': require('./valid-aria-value'),
  'required-aria-props': require('./required-aria-props'),
  'no-redundant-role': require('./no-redundant-role'),
  'no-aria-hidden-focusable': require('./no-aria-hidden-focusable'),
  'keyboard-button': require('./keyboard-button'),
  'icon-button-name': require('./icon-button-name'),
  'chat-live-region': require('./chat-live-region'),
  'indic-lang': require('./indic-lang'),
  'legacy-indic-font': require('./legacy-indic-font'),
  'motion-control': require('./motion-control'),
  'no-justified-text': require('./no-justified-text'),
};
