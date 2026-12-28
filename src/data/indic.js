'use strict';

// Unicode blocks for Indian scripts and the languages usually written in them.
// The danda marks U+0964-0965 sit in the Devanagari block but are shared, so they are skipped.

const SCRIPTS = [
  { name: 'Devanagari', code: 'Deva', re: /[\u0900-\u0963\u0966-\u097F\uA8E0-\uA8FF]/g, example: 'hi',
    langs: 'hi mr ne sa kok gom mai doi dgo brx bho mag awa bgc raj mwr hne new ks sd sat bhb gon' },
  { name: 'Bengali-Assamese', code: 'Beng', re: /[\u0980-\u09FF]/g, example: 'bn', langs: 'bn as mni bpy syl' },
  { name: 'Gurmukhi', code: 'Guru', re: /[\u0A00-\u0A7F]/g, example: 'pa', langs: 'pa' },
  { name: 'Gujarati', code: 'Gujr', re: /[\u0A80-\u0AFF]/g, example: 'gu', langs: 'gu kfr' },
  { name: 'Odia', code: 'Orya', re: /[\u0B00-\u0B7F]/g, example: 'or', langs: 'or ory spv' },
  { name: 'Tamil', code: 'Taml', re: /[\u0B80-\u0BFF]/g, example: 'ta', langs: 'ta' },
  { name: 'Telugu', code: 'Telu', re: /[\u0C00-\u0C7F]/g, example: 'te', langs: 'te gon' },
  { name: 'Kannada', code: 'Knda', re: /[\u0C80-\u0CFF]/g, example: 'kn', langs: 'kn tcy kok gom kfa' },
  { name: 'Malayalam', code: 'Mlym', re: /[\u0D00-\u0D7F]/g, example: 'ml', langs: 'ml' },
  { name: 'Ol Chiki', code: 'Olck', re: /[\u1C50-\u1C7F]/g, example: 'sat', langs: 'sat' },
  { name: 'Meetei Mayek', code: 'Mtei', re: /[\uABC0-\uABFF]/g, example: 'mni', langs: 'mni' },
].map((script) => ({ ...script, langs: new Set(script.langs.split(' ')) }));

/** Indian scripts with at least two characters in the text (one may be a stray symbol). */
function scriptsIn(text) {
  return SCRIPTS.filter((script) => (text.match(script.re) || []).length >= 2);
}

/** Whether a language tag such as "hi", "hi-IN" or "sa-Knda" can label this script. */
function langFitsScript(lang, script) {
  const [primary, ...rest] = lang.toLowerCase().split('-');
  const subtag = rest.find((part) => /^[a-z]{4}$/.test(part));
  if (subtag) return subtag === script.code.toLowerCase();
  return primary === 'sa' || script.langs.has(primary); // Sanskrit is written in many scripts
}

// Fonts that place Indian glyphs on Latin codes. Deliberately short: some families
// (Nudi, Baraha and others) also have Unicode versions, so they are left out.
const LEGACY_FONT = /\b(?:kruti[ _-]?dev|dev[ _-]?lys|shusha|(?:walkman[ _-]?)?chanakya|bamini|akruti|4c[ _-]?gandhi|shree[ _-]?dev|dv[ _-]?tt)[\w -]*/i;

/** Name of the legacy font mentioned in a font list, or null. */
function legacyFont(text) {
  const match = LEGACY_FONT.exec(text.replace(/_/g, ' '));
  if (!match || /unicode|\buni\b/i.test(match[0])) return null;
  return match[0].trim();
}

module.exports = { SCRIPTS, scriptsIn, langFitsScript, legacyFont };
