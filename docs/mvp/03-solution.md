# Step 3: The solution

One set of rules, used in two places: as an ESLint plugin that fails the build, and in an offline page where anyone can
paste code and see what is wrong. Both run the same rule files, so they cannot disagree.

## Features

| Feature | From | New? | Rank |
|---|---|---|---|
| Valid roles, attributes and values, with "did you mean" | jsx-a11y, Biome | | **Must** |
| Required ARIA states, hidden-but-focusable, redundant roles | jsx-a11y, Biome | | **Must** |
| Fake buttons that ignore the keyboard | jsx-a11y, Biome | | **Must** |
| Icon-only buttons, recognising common icon packages | jsx-a11y (optional rule) | Better | **Must** |
| Chat messages need a live region | None surveyed | Yes | **Must** |
| Indian-language text must match its `lang` | None surveyed | Yes | **Must** |
| Legacy Indian font detector | None surveyed | Yes | **Must** |
| Autoplay without controls, justified text | None surveyed | Yes | **Must** |
| Every finding says who is affected and how to fix it | Accessibility Insights | Better | **Must** |
| `gaps` preset to use beside jsx-a11y or Biome | None surveyed | Yes | **Must** |
| Offline playground with samples, safe fixes and a report | axe, Accessibility Insights | | **Must** |
| CI example, starter config, accessible chat example | jsx-a11y, Pa11y | | **Must** |
| Ready-made GitHub Action | Pa11y ecosystem | | Next |
| TypeScript in the playground (ESLint already handles it) | | | Next |
| Vue, Svelte and plain HTML | Biome, axe | | Next |
| Rules offered upstream to jsx-a11y and axe-core | | | Next |
| Interface and messages in Indian languages | | Yes | Next |
| Session timeout and CAPTCHA-only checks | | Yes | Later |
| Legacy font to Unicode conversion | | Yes | Later |
| Plain-language check for error messages | | Yes | Later |

## Decisions

- **The playground is a demo and learning page, not the "standalone scanner" the README rules out.** It has no accounts,
  no server and no scoring, and it reads pasted code, not websites.
- **Guesses are warnings, certainties are errors.** Rules that cannot be sure from source alone (chat, language, motion,
  justified text) only warn. When a value is dynamic or props are spread, rules stay quiet.
- **We do not report `role="list"` on lists.** Safari can drop list semantics when bullets are removed with CSS, and
  that role is the usual workaround.
- **English only for now.** All text is in `src/strings.js`, ready to translate. We did not add machine-made
  translations, because developers would act on them.
