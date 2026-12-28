'use strict';

const { describe, it } = require('node:test');
const { RuleTester } = require('eslint');
const rules = require('../src/rules');

RuleTester.describe = describe;
RuleTester.it = it;

const tester = new RuleTester({
  languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
});

// invalid: [code, messageId, ...more messageIds]. A string means valid code.
function run(id, { valid, invalid }) {
  tester.run(id, rules[id], {
    valid,
    invalid: invalid.map(([code, ...ids]) => ({ code, errors: ids.map((messageId) => ({ messageId })) })),
  });
}

run('valid-role', {
  valid: [
    '<div role="tablist" />', '<div role={role} />', '<div role="none presentation" />', '<div />',
    '<section role="doc-chapter" />', '<svg role="graphics-symbol" />', // DPUB and Graphics ARIA
    '<Avatar role="admin" />', // a prop, not an ARIA role
  ],
  invalid: [
    ['<div role="buton" />', 'invalidRole'], ['<div role={"buton"} />', 'invalidRole'],
    ['<div role="widget" />', 'abstractRole'], ['<div role="" />', 'emptyRole'],
    ['<div role="toast modal" />', 'invalidRole', 'invalidRole'],
  ],
});

run('valid-aria-attribute', {
  valid: ['<div aria-label="Close" />', '<div aria-colindextext="A" />', '<div data-aria-x="1" />', '<svg xlink:href="#a" />'],
  invalid: [['<button aria-labell="Close" />', 'unknownAttribute'], ['<Field aria-banana="x" />', 'unknownAttribute']],
});

run('valid-aria-value', {
  valid: [
    '<div aria-hidden />', '<div aria-expanded={false} />', '<div aria-expanded={open} />', '<div aria-checked="mixed" />',
    '<div aria-relevant="additions text" />', '<div aria-rowcount={-1} />', '<div aria-valuenow="2.5" />',
    '<div aria-current="page" />', '<div aria-describedby="" />', '<div aria-pressed={undefined} />',
  ],
  invalid: [
    ['<div aria-expanded="yes" />', 'invalidValue'], ['<div aria-hidden="1" />', 'invalidValue'],
    ['<div aria-live="loud" />', 'invalidValue'], ['<div aria-level="two" />', 'invalidValue'],
    ['<div aria-valuenow="50%" />', 'invalidValue'], ['<div aria-relevant="additions words" />', 'invalidValue'],
    ['<button aria-label="" />', 'emptyLabel'],
  ],
});

run('required-aria-props', {
  valid: [
    '<div role="checkbox" aria-checked={on} />', '<div role="checkbox" {...props} />',
    '<input type="checkbox" role="switch" />', '<Box role="slider" />', '<div role="tab" />',
  ],
  invalid: [
    ['<div role="checkbox" />', 'missing'], ['<span role="heading">Hi</span>', 'missing'], ['<button role="switch" />', 'missing'],
  ],
});

run('no-aria-hidden-focusable', {
  valid: [
    '<svg aria-hidden="true" />', '<button aria-hidden="false" />', '<button aria-hidden="true" tabIndex={-1} />',
    '<button aria-hidden="true" disabled />', '<input type="hidden" aria-hidden="true" />', '<a aria-hidden="true" />',
    '<button aria-hidden={hidden} />',
  ],
  invalid: [
    ['<button aria-hidden="true" />', 'hiddenFocusable'], ['<a href="/" aria-hidden />', 'hiddenFocusable'],
    ['<div tabIndex={0} aria-hidden={true} />', 'hiddenFocusable'],
  ],
});

run('keyboard-button', {
  valid: [
    '<button onClick={go} />', '<Card onClick={go} />', '<div {...props} onClick={go} />',
    '<div onClick={(e) => e.stopPropagation()} />', '<div onClick={(e) => { e.preventDefault(); e.stopPropagation(); }} />',
    '<div onClick={(e) => e.target === e.currentTarget && close()} />', '<div aria-hidden="true" onClick={close} />',
    '<div role="button" tabIndex={0} onClick={go} onKeyDown={key} />', '<div role="presentation" onClick={go} />',
  ],
  invalid: [
    ['<div onClick={go}>Open</div>', 'useButton'], ['<span onClick={() => { e.stopPropagation(); go(); }} />', 'useButton'],
    ['<div role="button" onClick={go}>Open</div>', 'incomplete'], ['<div role="link" tabIndex={0} />', 'incomplete'],
  ],
});

run('icon-button-name', {
  valid: [
    '<button>Save</button>', '<button>{label}</button>', '<button aria-label="Close"><XIcon /></button>',
    '<button><XIcon /> Close</button>', '<button><XIcon /><span className="sr-only">Close</span></button>',
    '<button><svg><title>Close</title></svg></button>', '<button><img src="x" alt="Close" /></button>',
    '<button {...props}><XIcon /></button>', '<button><Label /></button>', '<Button />', '<Button><Label /></Button>',
    '<button>बंद करें</button>', '<button>2</button>', '<a id="top" />',
    'import { X } from "./labels"; <button><X /></button>',
    'import { X } from "lucide-react"; <button><X aria-label="Close" /></button>',
  ],
  invalid: [
    ['<button><XIcon /></button>', 'noName'], ['<button />', 'noName'], ['<button>{/* icon */}</button>', 'noName'],
    ['<a href="/"><img src="logo.png" alt="" /></a>', 'noName'], ['<button><span><svg /></span></button>', 'noName'],
    ['<div role="button"><svg /></div>', 'noName'], ['<button>×</button>', 'symbolName'],
    ['<button><span>{"✕"}</span></button>', 'symbolName'],
    ['import { X } from "lucide-react"; <button><X size={16} /></button>', 'noName'],
    ['import { X } from "lucide-react"; <Button size="icon"><X /></Button>', 'noName'],
    ['import * as Icons from "lucide-react"; <button><Icons.SendIcon /></button>', 'noName'],
  ],
});

run('chat-live-region', {
  valid: [
    '<div role="log">{messages.map((m) => <p>{m}</p>)}</div>',
    '<><div>{messages.map((m) => <p>{m}</p>)}</div><p role="status">{last}</p></>', // separate announcer
    '<ChatLog>{messages.map((m) => <p>{m}</p>)}</ChatLog>',
    '<ul>{errors.messages.map((m) => <li>{m}</li>)}</ul>', '<ul>{items.map((m) => <li>{m}</li>)}</ul>',
    'const texts = messages.map((m) => m.text);',
  ],
  invalid: [
    ['<div>{messages.map((m) => <p>{m}</p>)}</div>', 'missing'],
    ['<div>{thread?.messages?.filter(Boolean).map((m) => { return <p>{m}</p>; })}</div>', 'missing'],
    ['<div aria-live="off">{messages.map((m) => <p>{m}</p>)}</div>', 'missing'],
    ['<div aria-live="assertive">{chatMessages.map((m) => <p>{m}</p>)}</div>', 'assertive'],
    ['<div role="alert">{messages.map((m) => <p>{m}</p>)}</div>', 'assertive'],
  ],
});

tester.run('indic-lang', rules['indic-lang'], {
  valid: [
    '<p lang="hi">नमस्ते</p>', '<p lang="mr-IN">नमस्कार</p>', '<div lang="ta"><p>வணக்கம்</p></div>',
    '<p lang="sa-Knda">ನಮಸ್ಕಾರ</p>', '<p lang="as">নমস্কাৰ</p>', '<p lang={locale}>नमस्ते</p>', '<p {...props}>नमस्ते</p>',
    '<p>Hello</p>', '<p lang="bn">নমস্কার।</p>', // the danda belongs to no single script
    { code: '<p>नमस्ते</p>', options: [{ pageLang: 'hi' }] },
  ],
  invalid: [
    { code: '<p lang="ta">नमस्ते</p>', errors: [{ messageId: 'mismatch' }] },
    { code: '<p lang="hi-Latn">नमस्ते</p>', errors: [{ messageId: 'mismatch' }] },
    { code: '<p>{"नमस्ते"}</p>', errors: [{ messageId: 'missing' }] },
    { code: '<input placeholder="अपना नाम" />', errors: [{ messageId: 'missing' }] },
    { code: '<div><p>नमस्ते</p><p>धन्यवाद</p></div>', errors: [{ messageId: 'missing' }] }, // one report, not two
    { code: '<div><p>नमस्ते</p><p>धन्यवाद</p></div>', options: [{ pageLang: 'en' }], errors: [{ messageId: 'mismatch' }] },
    { code: '<p>வணக்கம்</p>', options: [{ pageLang: 'hi' }], errors: [{ messageId: 'mismatch' }] },
  ],
});

run('legacy-indic-font', {
  valid: [
    "<p style={{ fontFamily: 'Noto Sans Devanagari' }} />", "<p style={{ fontFamily: 'Kruti Dev Unicode' }} />",
    '<p style={{ fontFamily: font }} />', '<p>Convert Kruti Dev text</p>', '<p className="font-[600]" />',
  ],
  invalid: [
    ["<p style={{ fontFamily: 'Kruti Dev 010, sans-serif' }} />", 'legacyFont'], ['<font face="DevLys 010" />', 'legacyFont'],
    ["<p className=\"font-['Kruti_Dev_010']\" />", 'legacyFont'], ["const theme = { fontFamily: 'Shusha' };", 'legacyFont'],
  ],
});

run('motion-control', {
  valid: [
    '<video autoPlay controls />', '<video autoPlay={false} />', '<video autoPlay={!reduceMotion} />', '<video {...props} autoPlay />', '<video />',
  ],
  invalid: [
    ['<video autoPlay loop muted />', 'autoplay'], ['<audio autoPlay controls={false} />', 'autoplay'], ['<marquee>News</marquee>', 'movingElement'],
  ],
});

run('no-justified-text', {
  valid: ["<p style={{ textAlign: 'start' }} />", "<p style={{ justifyContent: 'center' }} />", '<p className="justify-between" />'],
  invalid: [["<p style={{ textAlign: 'justify' }} />", 'justified'], ['<p className="mt-2 md:text-justify" />', 'justified']],
});

const redundant = (code, output) => ({ code, output, errors: [{ messageId: 'redundantRole' }] });
tester.run('no-redundant-role', rules['no-redundant-role'], {
  valid: [
    '<div role="button" />', '<a role="link" />', '<img role="img" />', '<Button role="button" />',
    '<ul role="list"><li role="listitem">x</li></ul>', // workaround for Safari, must stay
  ],
  invalid: [
    redundant('<button role="button">Save</button>', '<button>Save</button>'),
    redundant('<a href="/" role="link">Home</a>', '<a href="/">Home</a>'),
    redundant('<input type="checkbox" role="checkbox" />', '<input type="checkbox" />'),
    redundant('<img alt="Logo" role="img" />', '<img alt="Logo" />'),
    redundant('<h2 role="heading">Title</h2>', '<h2>Title</h2>'),
    redundant('<nav\n  role="navigation"\n  id="a"\n/>', '<nav\n  id="a"\n/>'),
  ],
});
