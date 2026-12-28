# A11y Devtools

> Rules and lint presets that catch ARIA misuse including in AI-generated code.

Part of the **[Open-Source Arena](https://github.com/tarun-km/opensource-arena)**: free, open-source tools that help disabled people live independently. Read [why this exists](ABOUT.md).

Status: **Build**: a real gap remains, and this project designs and builds the answer.

## At a glance

| Metric | Value |
|---|---|
| Problems solved | 12 |
| Highest priority | 80/125 |
| Average severity / reach / feasibility | 3.8 / 4.2 / 3.8 (out of 5) |
| How well existing tools cover it | 2.6/5 on average (lower = bigger gap) |
| People it serves | Developers, Blind and low vision, All disabilities, Intellectual disability, Blind, Epilepsy, Document authors, Limited hand function, Dyslexia |
| India-specific problems | 1 of 12 |
| Estimated effort for v1 | S (weeks) |
| Problems backed by published sources | 6 of 12 (8 citations) |

## Who it is for

A front-end developer at a small Indian startup or NGO shipping React/Next.js apps with no accessibility specialist

## The one job it must do flawlessly

Fail builds on invalid or redundant ARIA before it ships

## Version 1

- Rules and presets contributed upstream
- Test fixtures and docs
- Indic-language checks
- CI example and GitHub Action
- Starter templates

**Also proposed for related problems** (candidates for later versions):

- Audit of assistant-ui, Open WebUI, LibreChat
- Fix PRs for live regions, focus and message navigation
- Accessible streaming component reference
- Test scripts for NVDA, VoiceOver and TalkBack
- axe-core rule proposals for script/lang mismatch
- Legacy-font (Kruti Dev etc.) detector
- Noto Sans Indic font accessibility guidance
- Test corpus for NVDA and TalkBack on Indic text
- Rule: session-timeout warning detection
- Plain-language readability check for errors and labels
- CAPTCHA-only auth detector
- Reduced-motion and auto-play checks

**Deliberately not in v1:**

- New standalone scanner
- SaaS dashboard
- Overlay widgets

## Usability bar (non-negotiable)

- Free and open source
- Fast in CI
- Actionable messages with fix suggestions
- No false-positive floods

## How we will know it works

Success is measured with real users, not demos:

- Merged upstream PRs in at least 2 projects
- False-positive rate under 10 percent on 20 sample sites
- Adoption by 20 projects within 6 months

## Why people will use it

No switch needed: improvements land in tools developers already use.

## What exists today, and the gap

| Problem | Best existing solution | Covers it | What is still missing |
|---|---|---:|---|
| XCT-121 ARIA misuse increases accessibility errors | axe-core and eslint-plugin-jsx-a11y include ARIA rules; Lighthouse | 3/5 | ARIA misuse in AI-generated code |
| XCT-123 Inaccessible AI chat interfaces | ChatGPT, Claude, assistant-ui, Open WebUI, LibreChat; patchy screen reader support | 2/5 | Streaming and focus issues |
| XCT-125 Accessibility of Indian-language content and fonts | axe-core valid-lang, Noto fonts | 2/5 | No Indic content checks |
| COG-118 Developer tooling for cognitive accessibility | axe-core, Lighthouse, COGA patterns | 2/5 | Few automated cognitive checks |
| MKT-049 Charts and data visualizations are inaccessible | Olli (open source), Highcharts sonification (paid), Apple Audio Graphs, Excel sonification | 3/5 | Accessible output defaults in common chart libraries. |
| XCT-002 Photosensitive epilepsy safety on web and video | PEAT (Trace Center, free, Windows-only, aging); Harding FPA (paid, broadcast); CSS prefers-reduced-motion | 2/5 | No free open cross-platform checker for creators; web animation not covered |
| XCT-127 Inaccessible design systems and component libraries | React Aria, Radix, Material, Ant Design, MUI | 3/5 | Popular libraries inaccessible |
| XCT-128 PDF remediation is costly and slow | Adobe Acrobat Pro (paid), PAC (free), veraPDF, LibreOffice tagged PDF | 2/5 | No free auto-remediation for Indic PDFs |
| MKT-014 TalkBack cannot focus on some app elements | Google Accessibility Scanner and Accessibility Test Framework (free); axe DevTools Mobile (paid) | 3/5 | A TalkBack traversal test that catches unfocusable elements and dynamic changes in CI. |
| MKT-087 Automated checkers miss mobile app barriers | Accessibility Scanner, ATF, Espresso checks, axe Mobile (paid) | 3/5 | Real TalkBack traversal tests. |
| ULM-105 Android and iOS accessibility testing for motor impairment | Google Accessibility Scanner, axe, Xcode Accessibility Inspector | 3/5 | Motor checks sparse |
| LRN-111 Dyslexic users cannot easily test content readability | Hemingway Editor, axe, WAVE, Lighthouse, Word readability scores | 3/5 | None test dyslexia-specific layout barriers (justification, spacing, line length). |

We only build where a real gap remains. If you know a free, working solution we missed, please open an issue: we would rather point people to it than duplicate it.

## Problems this project solves

Each row is also an open issue you can pick up.

| ID | Problem | Group | Severity | Reach | Feasibility | Priority | Existing solution covers it | Verdict |
|---|---|---|---:|---:|---:|---:|---:|---|
| [XCT-121](docs/problems/XCT-121.md) | ARIA misuse increases accessibility errors | Developers | 4/5 | 5/5 | 4/5 | **80**/125 | 3/5 | Upstream contribution |
| [XCT-123](docs/problems/XCT-123.md) | Inaccessible AI chat interfaces | Blind and low vision | 4/5 | 4/5 | 5/5 | **80**/125 | 2/5 | Upstream contribution |
| [XCT-125](docs/problems/XCT-125.md) | Accessibility of Indian-language content and fonts | All disabilities | 5/5 | 5/5 | 3/5 | **75**/125 | 2/5 | Upstream contribution |
| [COG-118](docs/problems/COG-118.md) | Developer tooling for cognitive accessibility | Intellectual disability | 3/5 | 5/5 | 4/5 | **60**/125 | 2/5 | Upstream contribution |
| [MKT-049](docs/problems/MKT-049.md) | Charts and data visualizations are inaccessible | Blind | 3/5 | 4/5 | 5/5 | **60**/125 | 3/5 | Upstream contribution |
| [XCT-002](docs/problems/XCT-002.md) | Photosensitive epilepsy safety on web and video | Epilepsy | 5/5 | 3/5 | 4/5 | **60**/125 | 2/5 | Build |
| [XCT-127](docs/problems/XCT-127.md) | Inaccessible design systems and component libraries | Developers | 4/5 | 5/5 | 3/5 | **60**/125 | 3/5 | Upstream contribution |
| [XCT-128](docs/problems/XCT-128.md) | PDF remediation is costly and slow | Document authors | 4/5 | 5/5 | 3/5 | **60**/125 | 2/5 | Upstream contribution |
| [MKT-014](docs/problems/MKT-014.md) | TalkBack cannot focus on some app elements | Blind | 4/5 | 4/5 | 3/5 | **48**/125 | 3/5 | Build |
| [MKT-087](docs/problems/MKT-087.md) | Automated checkers miss mobile app barriers | Blind | 4/5 | 4/5 | 3/5 | **48**/125 | 3/5 | Build |
| [ULM-105](docs/problems/ULM-105.md) | Android and iOS accessibility testing for motor impairment | Limited hand function | 3/5 | 4/5 | 4/5 | **48**/125 | 3/5 | Upstream contribution |
| [LRN-111](docs/problems/LRN-111.md) | Dyslexic users cannot easily test content readability | Dyslexia | 2/5 | 3/5 | 5/5 | **30**/125 | 3/5 | Upstream contribution |

Scores are 1 to 5 and are researcher judgements, not measurements. Priority = severity x reach x feasibility (max 125).

## How it reaches people

Upstream releases of axe-core, eslint-plugin-jsx-a11y, Accessibility Insights; blog posts and talks in India

## Technical direction

JavaScript/TypeScript; axe-core rule API; ESLint plugin; Playwright/Cypress integration

**Builds on or contributes to:**

- axe-core
- eslint-plugin-jsx-a11y
- Accessibility Insights
- Pa11y
- Lighthouse
- assistant-ui
- Open WebUI
- LibreChat
- NVDA
- Noto fonts
- W3C COGA task force
- Olli
- Highcharts sonification (reference)
- matplotlib
- ffmpeg
- Trace Center PEAT (reference)
- Ant Design
- MUI
- Bootstrap
- React Aria
- Radix
- LibreOffice
- veraPDF
- OCRmyPDF
- Accessibility Test Framework for Android
- Espresso
- Appium
- Android Accessibility Test Framework
- Maestro

## Risks

Upstream maintainers may decline; review latency

## Validate with

Maintainers; 10 developers testing on their repos

## Citations

1. <https://webaim.org/projects/million/>
2. <https://www.w3.org/WAI/cognitive>
3. <https://www.w3.org/TR/coga-usable/Overview-mutiple-pages.html>
4. <https://seal.ics.uci.edu/publications/2023_CHI_A11yPuppetry.pdf>
5. <https://seal.ics.uci.edu/projects/timestump/2025_ICSE_TIMESTUMP.pdf>
6. <https://ar5iv.arxiv.org/html/1909.09078>
7. <https://accessibility.blog.gov.uk/2016/11/15/accessibility-and-me-dealing-with-dyslexia/>
8. <https://gov.uk/government/publications/understanding-disabilities-and-impairments-user-profiles/simone-dyslexic-user>

Market context for assistive technology (prices, market sizes, WHO access figures) is in the hub: [market-context.md](https://github.com/tarun-km/opensource-arena/blob/main/research/market-context.md).

## Run the MVP

Needs Node 18.18 or later. The page itself needs only a browser.

**See it now, with no install:** open `playground/index.html` in a browser. It starts with a sample AI chat window that has
seven problems. It works offline, and your code is never sent or saved.

| Check code | Rules |
|---|---|
| ![Check code screen: a JSX editor beside a list of errors, each with its line, fix and who it affects](docs/screenshots/check.png) | ![Rules screen: cards showing a problem and a better version for each rule](docs/screenshots/rules.png) |
| **Set up** | **Dark mode** |
| ![Set up screen: three steps to add the plugin to a project](docs/screenshots/setup.png) | ![Check code screen in dark mode](docs/screenshots/check-dark.png) |

[Phone with large text](docs/screenshots/check-mobile-large.png)

**Work on it:**

```bash
npm install
npm test
npm run build
```

`npm run build` is needed after changing `src/` or `playground/src/`. It rebuilds the page and [docs/rules.md](docs/rules.md).

**Use it in your project:**

```bash
npm install --save-dev eslint@9 github:tarun-km/a11y-devtools#mvp-v1
```

```js
// eslint.config.js
const a11y = require('eslint-plugin-a11y-devtools');
module.exports = [a11y.configs.recommended];
```

Then run `npx eslint .`. Errors make it fail, so it stops a CI build.

- **Already using jsx-a11y or Biome?** Use `a11y.configs.gaps`. It adds only the six rules they do not cover by default.
- **TypeScript?** Also set `typescript-eslint` as the parser, as you would for any ESLint rule.
- **Whole site in one Indian language?** Set it once: `'a11y-devtools/indic-lang': ['warn', { pageLang: 'hi' }]`.

Examples to copy: [starter project](examples/starter), [GitHub Actions workflow](examples/ci/github-actions.yml),
[chat window that announces replies](examples/accessible-chat.jsx).

### What works, what is mock, what is not built

| | |
|---|---|
| **Works** | 13 rules in ESLint and in the playground, automatic fix for redundant roles, two presets, JSX and (through `typescript-eslint`) TSX |
| **Mock** | The four samples in the playground are invented components, not real products |
| **Draft** | The chat example has not been tried with a screen reader. The Hindi sample text has not been checked by a Hindi reviewer |
| **Not built** | Ready-made GitHub Action, npm release, upstream pull requests, translated interface, TypeScript in the playground, session-timeout and CAPTCHA checks, flash analysis, legacy font conversion |

**Not tested with disabled users, or with real developers.** The goal of under 10 percent false positives on 20 sites has
not been measured. Source checks find only some problems, so test with a keyboard and a screen reader too.

Why it is built this way: [problem](docs/mvp/01-problem.md), [existing tools](docs/mvp/02-landscape.md),
[solution](docs/mvp/03-solution.md).

## Contributing

Everyone is welcome: fork this repo, create your own branch, and send a pull request. I am open to changes to anything here, including the scope and the design, as long as it serves the people this is for. If you live with the disability this project serves, your feedback matters most. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

## Disclaimer

This project is at the research and design stage. The problem statements were researched with AI-assisted web research; unsourced entries and verdicts about existing tools are researcher judgement and may be wrong. It is not a medical device or an emergency service, and nothing here should be relied on for health or safety until it has been tested with real users and qualified professionals. Product names mentioned belong to their owners. Full disclaimer: [ABOUT.md](ABOUT.md#disclaimer-these-projects-belong-to-everyone).

## Licence

[MIT](LICENSE). Free for everyone, forever.
