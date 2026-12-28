# Step 1: Understand the problem

Problem IDs: XCT-121 (core), with XCT-123, XCT-125, COG-118, XCT-002, XCT-127 and LRN-111 touched by the MVP.

## The problem, in plain language

I build web pages in React at a small company. Nobody on my team is an accessibility specialist, and an AI assistant
writes much of my code. The code looks right and the page looks right, so I ship it. But a blind person hears "button"
with no name, a keyboard user cannot open the menu, and a Hindi page is read out by an English voice. I only find out
if somebody complains, and most people just leave.

What I need is a check that runs where I already work, tells me exactly which line is wrong, says who it hurts, and
shows the fix. It has to be right nearly every time, or I will switch it off.

**Who feels the harm:** disabled people using the page. **Who can prevent it:** the developer. The tool talks to the
developer, but it is judged by what the disabled person gets.

**Evidence and its limits.** WebAIM's survey reports that pages with ARIA average more detected errors than pages
without it ([WebAIM Million](https://webaim.org/projects/million/)). That is a correlation, not proof that ARIA causes
the errors. The repo's statements for XCT-123, XCT-125, XCT-002 and XCT-127 rest on domain knowledge, with no source.

## Related problems (diverge)

| # | Problem for the same people | ID | In the MVP? |
|---:|---|---|---|
| 1 | Invalid ARIA: made-up roles, misspelt attributes, wrong values | XCT-121 | **Yes** |
| 2 | Redundant ARIA that repeats what the HTML already says | XCT-121 | **Yes** |
| 3 | `<div>` elements that act as buttons but ignore the keyboard | XCT-121, XCT-127 | **Yes** |
| 4 | Icon-only buttons with no name | XCT-123, XCT-127 | **Yes** |
| 5 | AI chat replies that a screen reader never announces | XCT-123 | **Yes** (static check and one reference component) |
| 6 | Indian-language text with a missing or wrong `lang` | XCT-125 | **Yes** |
| 7 | Text set in legacy fonts such as Kruti Dev | XCT-125 | **Yes** (detects, does not convert) |
| 8 | Video or text that moves by itself with no way to stop it | COG-118, XCT-002 | **Partly** (autoplay only, no flash analysis) |
| 9 | Justified text that is harder to read | LRN-111 | **Partly** (justification only) |
| 10 | Session timeouts with no warning | COG-118 | No |
| 11 | CAPTCHA as the only way to sign in | COG-118 | No |
| 12 | Charts with no text alternative | MKT-049 | No |
| 13 | Flashing video that can trigger seizures | XCT-002 | No, needs frame analysis |
| 14 | Touch targets that are too small or need dragging | ULM-105 | No, needs a rendered page |
| 15 | Android controls that TalkBack cannot reach | MKT-014, MKT-087 | No, needs a device |
| 16 | Scanned or untagged Indian-language PDFs | XCT-128 | No, a different kind of tool |

Rows 13 to 16 cannot be solved by reading source code, so they do not belong in a linter.
