'use strict';

const catalog = require('../../src/catalog');
const strings = require('../../src/strings');
const samples = require('./samples');
const { lint, applyFixes } = require('./lint');

const { ui, format } = strings;
const VIEWS = ['check', 'rules', 'setup'];
const LANGUAGES = ['en', 'hi', 'bn', 'ta', 'te', 'mr', 'gu', 'kn', 'ml', 'pa', 'or', 'as', 'sa'];

/** Build an element. Text always goes in as text, so pasted code can never run. */
function h(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'value') node.value = value;
    else if (value === true) node.setAttribute(key, '');
    else if (value !== false && value !== null) node.setAttribute(key, value);
  }
  node.append(...children.flat().filter((child) => child !== null && child !== undefined));
  return node;
}

// Preferences. Storage can be blocked, so failures are ignored. Code is never stored.
const prefs = {
  read(key) { try { return localStorage.getItem(`a11y-devtools:${key}`); } catch { return null; } },
  write(key, value) { try { localStorage.setItem(`a11y-devtools:${key}`, value); } catch { /* not saved */ } },
};
const root = document.documentElement;
const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
root.dataset.theme = prefs.read('theme') || (systemDark ? 'dark' : 'light');
root.dataset.text = prefs.read('text') || 'normal';

const status = h('p', { class: 'sr', role: 'status' });
function announce(text) {
  status.textContent = '';
  setTimeout(() => { status.textContent = text; }, 50); // so a repeated message is read again
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function toggle(label, key, on, off) {
  return h('label', {},
    h('input', {
      type: 'checkbox',
      checked: root.dataset[key] === on,
      onchange: (event) => {
        root.dataset[key] = event.target.checked ? on : off;
        prefs.write(key, root.dataset[key]);
      },
    }),
    label);
}

const severityTag = (severity) => h('span', { class: `tag ${severity}` }, severity === 'error' ? ui.check.error : ui.check.warning);

/* ---------- Check ---------- */

function checkView() {
  const t = ui.check;
  let checked = null; // { code, messages, error }

  const sample = h('select', { id: 'sample', onchange: () => loadSample(sample.value) },
    samples.map((item) => h('option', { value: item.id }, item.label)),
    h('option', { value: '' }, t.ownCode));
  const names = new Intl.DisplayNames(['en'], { type: 'language' });
  const lang = h('select', { id: 'page-lang', 'aria-describedby': 'page-lang-help', onchange: () => run() },
    h('option', { value: '' }, t.langUnknown),
    LANGUAGES.map((code) => h('option', { value: code }, `${names.of(code)} (${code})`)));
  const code = h('textarea', {
    id: 'code', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-describedby': 'code-help',
    oninput: () => { sample.value = ''; stale.hidden = !checked || checked.code === code.value; },
  });
  const stale = h('p', { class: 'note stale', hidden: true }, t.stale);
  const output = h('div', { class: 'results' });

  function loadSample(id) {
    const item = samples.find((entry) => entry.id === id);
    code.value = item ? item.code : '';
    lang.value = item ? item.pageLang : lang.value;
    run();
    if (!item) code.focus();
  }

  function setCode(text) {
    sample.value = '';
    code.value = text;
    run();
  }

  const count = (severity) => checked.messages.filter((message) => message.severity === severity).length;

  function run(template = t.statusFound) {
    checked = { code: code.value, ...lint(code.value, { pageLang: lang.value }) };
    stale.hidden = true;
    render();
    if (checked.error) announce(t.parseError);
    else if (!checked.code.trim()) announce(t.empty);
    else if (!checked.messages.length) announce(t.clean);
    else announce(format(template, { errors: count('error'), warnings: count('warn') }));
  }

  function goToLine(line) {
    const lines = code.value.split('\n');
    const start = lines.slice(0, line - 1).join('\n').length + (line > 1 ? 1 : 0);
    code.focus();
    code.setSelectionRange(start, start + lines[line - 1].length);
    const height = parseFloat(getComputedStyle(code).lineHeight);
    code.scrollTop = Math.max(0, (line - 4) * height);
    code.scrollLeft = 0;
  }

  function reportText() {
    const r = strings.ui.report;
    return [
      r.heading, '',
      format(r.summary, { errors: count('error'), warnings: count('warn') }), '',
      ...checked.messages.map((message) => format(r.item, {
        severity: message.severity === 'error' ? t.error : t.warning,
        line: message.line,
        message: message.message,
        who: strings.rules[message.ruleId].who,
        rule: message.ruleId,
      })),
      '', r.footer,
    ].join('\n');
  }

  function finding(message) {
    const text = strings.rules[message.ruleId];
    return h('li', {},
      h('div', { class: 'meta' },
        severityTag(message.severity),
        h('button', {
          type: 'button', class: 'linkish', 'aria-label': format(t.goToLine, { line: message.line }), onclick: () => goToLine(message.line),
        }, format(t.line, { line: message.line }))),
      h('h3', {}, text.title),
      h('p', {}, message.message),
      h('p', { class: 'soft' }, `${format(t.affects, { who: text.who })}. ${text.why}`));
  }

  function render() {
    const { messages, error } = checked;
    if (error) {
      output.replaceChildren(h('div', { class: 'note bad' },
        h('h3', {}, t.parseError), h('p', {}, format(t.parseNote, error))));
      return;
    }
    if (!checked.code.trim()) {
      output.replaceChildren(h('div', { class: 'note' }, h('h3', {}, t.empty), h('p', {}, t.emptyNote)));
      return;
    }
    if (!messages.length) {
      output.replaceChildren(h('div', { class: 'note ok' }, h('h3', {}, t.clean), h('p', {}, t.cleanNote)));
      return;
    }
    const fixes = messages.filter((message) => message.fix).length;
    const report = h('textarea', { id: 'report', readonly: true });
    const reportField = h('div', { class: 'field', hidden: true }, h('label', { for: 'report' }, t.reportLabel), report);
    output.replaceChildren(
      h('dl', { class: 'totals' },
        h('div', {}, h('dt', {}, t.errors), h('dd', {}, String(count('error')))),
        h('div', {}, h('dt', {}, t.warnings), h('dd', {}, String(count('warn'))))),
      h('div', { class: 'actions' },
        fixes ? h('button', {
          type: 'button', class: 'btn', onclick: () => {
            // Fix the code that was checked: positions would be wrong for newer edits.
            code.value = applyFixes(checked.code, messages);
            sample.value = '';
            run(t.statusFixed);
            heading.focus();
          },
        }, format(t.fix, { count: fixes })) : null,
        h('button', {
          type: 'button', class: 'btn', onclick: async () => {
            const text = reportText();
            const done = await copyText(text);
            if (!done) { report.value = text; reportField.hidden = false; report.select(); }
            announce(done ? t.copied : t.copyFailed);
          },
        }, t.copy)),
      reportField,
      h('ol', { class: 'findings' }, messages.map(finding)));
  }

  const heading = h('h2', { tabindex: '-1' }, t.results);
  const results = h('section', { class: 'card results', 'aria-label': t.results }, heading, stale, output);
  const view = h('div', { class: 'view' },
    h('header', {}, h('h1', { tabindex: '-1' }, t.heading), h('p', { class: 'soft' }, t.intro)),
    h('div', { class: 'bench' },
      h('div', { class: 'card editor' },
        h('div', { class: 'pair' },
          h('div', { class: 'field' }, h('label', { for: 'sample' }, t.sampleLabel), sample),
          h('div', { class: 'field' }, h('label', { for: 'page-lang' }, t.langLabel), lang, h('small', { id: 'page-lang-help' }, t.langHelp))),
        h('div', { class: 'field' }, h('label', { for: 'code' }, t.codeLabel), code, h('small', { id: 'code-help' }, t.codeHelp)),
        h('div', { class: 'actions' }, h('button', {
          type: 'button', class: 'btn solid', onclick: () => {
            run();
            if (window.matchMedia('(max-width: 63.99rem)').matches) results.scrollIntoView();
          },
        }, t.run))),
      results));

  loadSample(samples[0].id);
  return { view, setCode };
}

/* ---------- Rules ---------- */

function rulesView(tryExample) {
  const t = ui.rules;
  const list = h('ul', { class: 'rules' });
  const filter = h('select', { id: 'filter', onchange: () => { render(); announce(format(t.count, { count: list.children.length })); } },
    h('option', { value: 'all' }, t.filterAll), h('option', { value: 'gaps' }, t.filterGaps));
  const example = (label, code) => h('div', { class: 'example' }, h('span', { class: 'label' }, label), h('pre', {}, h('code', {}, code)));

  function render() {
    list.replaceChildren(...catalog.filter((entry) => filter.value === 'all' || entry.gap).map((entry) => {
      const text = strings.rules[entry.id];
      return h('li', { class: 'card rule' },
        h('div', { class: 'meta' }, severityTag(entry.severity),
          h('span', { class: 'tag plain' }, entry.wcag ? format(t.wcag, { ref: entry.wcag }) : t.noWcag),
          entry.fixable ? h('span', { class: 'tag plain' }, t.fixable) : null),
        h('h2', {}, text.title),
        h('p', {}, text.why),
        h('p', { class: 'soft' }, `${format(ui.check.affects, { who: text.who })}. `, h('code', {}, entry.id)),
        example(t.bad, entry.bad),
        example(t.good, entry.good),
        h('button', {
          type: 'button', class: 'btn', 'aria-label': format(t.tryIt, { title: text.title }), onclick: () => tryExample(entry.bad),
        }, t.tryShort));
    }));
  }
  render();

  return h('div', { class: 'view' },
    h('header', {}, h('h1', { tabindex: '-1' }, t.heading), h('p', { class: 'soft' }, format(t.intro, { count: catalog.length }))),
    h('div', { class: 'filter' }, h('label', { class: 'label', for: 'filter' }, t.filterLabel), filter),
    list);
}

/* ---------- Set up ---------- */

function setupView() {
  const t = ui.setup;
  const step = (title, code, note) => h('section', { class: 'card step' },
    h('h2', {}, title),
    note ? h('p', {}, note) : null,
    h('pre', {}, h('code', {}, code)),
    h('button', {
      type: 'button', class: 'btn', 'aria-label': format(t.copy, { title }),
      onclick: async () => announce((await copyText(code)) ? t.copied : t.copyFailed),
    }, t.copyShort));

  return h('div', { class: 'view' },
    h('header', {}, h('h1', { tabindex: '-1' }, t.heading), h('p', { class: 'soft' }, t.intro)),
    h('div', { class: 'steps' },
      step(t.install, 'npm install --save-dev eslint@9 github:tarun-km/a11y-devtools#mvp-v1'),
      step(t.configure, "const a11y = require('eslint-plugin-a11y-devtools');\n\nmodule.exports = [a11y.configs.recommended];", t.configureNote),
      step(t.run, 'npx eslint .', t.runNote),
      h('section', { class: 'card step' }, h('h2', {}, t.limitsHeading), h('ul', { class: 'limits' }, t.limits.map((item) => h('li', {}, item))))));
}

/* ---------- Shell ---------- */

const check = checkView();
const views = {
  check: check.view,
  rules: rulesView((code) => { check.setCode(code); location.hash = 'check'; }),
  setup: setupView(),
};
const links = Object.fromEntries(VIEWS.map((id) => [id, h('a', { href: `#${id}` }, ui.nav[id])]));
const main = h('main', { class: 'main', id: 'main', tabindex: '-1' }, VIEWS.map((id) => views[id]));

function show(moveFocus) {
  const current = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'check';
  for (const id of VIEWS) {
    views[id].hidden = id !== current;
    if (id === current) links[id].setAttribute('aria-current', 'page');
    else links[id].removeAttribute('aria-current');
  }
  document.title = `${ui.nav[current]} - ${ui.title}`;
  if (moveFocus) {
    window.scrollTo(0, 0);
    views[current].querySelector('h1').focus();
  }
}

document.getElementById('app').replaceChildren(
  h('a', { class: 'skip', href: '#main', onclick: (event) => { event.preventDefault(); main.focus(); } }, ui.skip),
  h('div', { class: 'shell' },
    h('header', { class: 'rail' },
      h('div', { class: 'brand' }, h('span', { class: 'mark', 'aria-hidden': 'true' }, 'A11'), ui.brand),
      h('nav', { class: 'nav', 'aria-label': ui.navLabel }, h('ul', {}, VIEWS.map((id) => h('li', {}, links[id])))),
      h('div', { class: 'prefs' },
        toggle(ui.largeText, 'text', 'large', 'normal'),
        toggle(ui.theme, 'theme', 'dark', 'light'),
        h('p', { class: 'soft' }, ui.offline))),
    main),
  status);
window.addEventListener('hashchange', () => show(true));
show(false);
