# Step 2: Existing products

Surveyed December 2026. "Measured" means we ran the tool. Everything else comes from the linked pages or general
knowledge of the tool, and should be re-checked before being quoted.

## What we measured

We gave 14 one-line JSX snippets, each with one deliberate problem, to the two linters React developers are most likely
to have. The snippets were written by us to probe for gaps, so this shows **which kinds** of problem are missed. It is
not a score, and it says nothing about how often each problem occurs.

| Snippet | jsx-a11y 6.10.2 (recommended and strict) | Biome 2.6.12 (defaults) |
|---|---|---|
| `aria-expanded="yes"` | Caught | Caught |
| `role="checkbox"` without `aria-checked` | Caught | Caught |
| Misspelt `aria-labell` | Caught | Caught |
| Misspelt `role="buton"` | Caught | Caught |
| `<button role="button">` | Caught | Caught |
| `<div onClick>` | Caught | Caught |
| `aria-hidden` on a button | Missed (optional rule, off) | Caught |
| Icon-only button with no name | Missed (optional rule, off) | Missed |
| Chat messages with no live region | Missed | Missed |
| Hindi text with no `lang` | Missed | Missed |
| Hindi text marked `lang="ta"` | Missed | Missed |
| Kruti Dev font | Missed | Missed |
| Autoplaying video with no controls | Missed (reports captions only) | Missed (reports captions only) |
| Justified text | Missed | Missed |

**What this changed.** Basic ARIA checking is already solved for JSX. Our value is the bottom half of the table, so we
ship a `gaps` preset that adds only those rules next to an existing linter.

## The products

| Product | Features | Does well | Falls short for this user |
|---|---|---|---|
| [eslint-plugin-jsx-a11y](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y) (open source) | JSX rules, `recommended` and `strict` presets, flat config | Widely used, mature ARIA checks | See table. Messages say what is wrong, rarely who it hurts |
| [Biome](https://biomejs.dev/linter/) (open source) | Fast linter and formatter with an accessibility group ([example rule](https://biomejs.dev/linter/rules/use-aria-props-for-role)) | Fast, on by default, some fixes | See table |
| [axe-core](https://github.com/dequelabs/axe-core) (open source) | Tests a rendered page: names, roles, contrast, structure | Sees the real result, including contrast | Needs a running page. [`valid-lang`](https://dequeuniversity.com/rules/axe/4.9/valid-lang) checks that a code is valid, not that it matches the text |
| [Axe MCP Server](https://www.deque.com/axe/mcp-server/) (commercial, [free plan announced](https://www.deque.com/blog/axe-mcp-server-now-has-a-free-plan/)) | Connects AI coding agents to axe scans and suggested fixes | Reaches AI-written code directly | Vendor service. We did not test it |
| [Lighthouse](https://github.com/GoogleChrome/lighthouse) (open source) | Page audit with an accessibility score, built into Chrome | Easy to start | Uses a subset of axe rules. A high score is easily mistaken for "accessible" |
| [Accessibility Insights](https://accessibilityinsights.io/) (open source) | Axe-based quick checks plus guided manual tests | Best at teaching manual testing | A person has to run it |
| [Pa11y CI](https://github.com/pa11y/pa11y-ci) (open source) | Command-line checks over many URLs, using HTML_CodeSniffer or axe | Good for whole-site regression | Needs a deployed or running site |

## What we take from this

1. Do not build another page scanner. axe-core does that job.
2. Source checks run earlier and need no server, but they cannot see contrast, focus order or real speech. We say so.
3. Nobody in this list checked script against `lang`, or found legacy Indian fonts. The
   [W3C Devanagari Gap Analysis](https://www.w3.org/TR/deva-gap) records wider problems with Hindi and Marathi on the web.
4. We could not find the exact Unicode or `lang` wording in India's GIGW website guidelines, so we make no claim about it.
