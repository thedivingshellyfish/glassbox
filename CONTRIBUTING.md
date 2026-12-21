# Contributing

Thank you for wanting to help! Glass Box is a draft, and criticism is as welcome as code.

## Ways to contribute

- **Discuss the criteria:** open an issue. Is a criterion unclear, too strict, too weak, missing?
- **Improve texts or translations:** German and English pages are Markdown files in `content/de/` and `content/en/`; the start page and its tools take their texts from `data/texts/`, `data/criteria/` and `data/demo/`. Please change both languages, or say in the pull request that the other one still needs updating.
- **Fix bugs or accessibility issues:** describe how to reproduce them (device, browser, assistive technology).

## Principles for changes

- **Follow the project rules** in [CLAUDE.md](CLAUDE.md) and [READABILITY.md](READABILITY.md), and run `node --test tests/*.test.mjs`.
- **Keep it simple.** Hugo turns Markdown into plain HTML; CSS and JavaScript live in their own files in `static/`. No frameworks, no extra build tools beyond the pinned Hugo version.
- **No external resources.** No CDNs, web fonts, analytics, trackers or embeds.
- **Accessible.** Semantic HTML, WCAG 2.2 AA contrast in both modes, everything usable by keyboard, works from 320 px wide.
- **Disclose AI use.** If you used AI for a contribution, say so in the pull request or with a `Co-Authored-By:` trailer, see [AI_DISCLOSURE.md](AI_DISCLOSURE.md).

## Licence of contributions

By contributing you agree that code is published under the [MIT licence](LICENSE) and content under [CC0 1.0](LICENSE-CONTENT.md) (public domain).
