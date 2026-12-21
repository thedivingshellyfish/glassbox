# AI disclosure

This project asks others to disclose how they use AI (criterion 3), so it does the same.
German version: <https://thedivingshellyfish.github.io/glassbox/de/ki-offenlegung/>

## What was made with AI

- **Code, layout and logo** were written with Claude Code (Anthropic), following the maintainer's concept and instructions.
- **Translations** between German and English were drafted with AI and reviewed by the maintainer.
- **The idea, the criteria and the manifesto** come from the maintainer.

## What stays with people

All decisions: what the criteria say, what is published and when. Every change is reviewed before it is pushed. The commit history is public.

## Commit convention

Commits that were written with AI assistance carry a `Co-Authored-By:` trailer naming the tool.

## How the project is checked

- Manual review of every change before it is published.
- Colour contrast checked against WCAG 2.2 level AA, in light and dark mode.
- Keyboard navigation and screen sizes from 320 px phones to desktop tested.
- Automated tests (`node --test tests/*.test.mjs`, on every push) for the self-check levels and the automatic check in the browser, which follows the same rules as `tools/glassbox-check.sh`.
- Accessibility checked with axe-core (WCAG 2.0 A and AA) in English and German, light and dark mode.
- Few moving parts: Hugo turns Markdown into plain HTML, small JavaScript modules without frameworks, no external resources.

## Reflection

In order to enable a form of expressing openness using AI systems, I myself face a conflict that should not be concealed. I use AI systems because they make this work possible in the first place. Form your own opinion! The ideas and the project are intended to belong to the public, to the commons: freely readable, freely reusable, freely improvable.
