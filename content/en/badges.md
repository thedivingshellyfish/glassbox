---
title: "Badges & checklist"
translationKey: "badges"
description: "Check your project against the Glass Box criteria and show the level it reaches with a badge."
---

Show that your project is a glass box: check it against the eight criteria,
give evidence for each point, and add the badge for the level it reaches.
{.lead}

## In three steps

1. **Copy the checklist** into your repository as `GLASSBOX.md`:
   [GLASSBOX.en.md](/checklist/GLASSBOX.en.md) (English) or [GLASSBOX.de.md](/checklist/GLASSBOX.de.md) (German).
2. **Fill it in.** Every tick gets a link to its evidence: the imprint, the licence file,
   the AI disclosure, the network statement. The levels build on each other.
3. **Add the badge** for your level to the top of your README, linked to your `GLASSBOX.md`.

> A badge is a **self-assessment, not a certification**. Because it links to the filled-in
> checklist with its evidence, anyone can check the claim with one click.
> So the badge itself stays a glass box.

## The badges

The dots show the level, so it does not depend on colour alone.

{{< badge "maxim" "Maxim" >}}
{{< badge "plus" "Plus" >}}
{{< badge "excellent" "Excellent" >}}

The badges are served from this website and load nothing else. In a README on GitHub,
images go through GitHub's own image proxy, so this website does not learn who reads
your README. You can also copy the SVG file into your own repository.

Example: Glass Box checks itself in its own
[GLASSBOX.md](https://github.com/thedivingshellyfish/glassbox/blob/main/GLASSBOX.md).

## Check automatically

The Glass Box check looks at your repository and works out the level it shows.
It does not hand out badges by itself: it checks that the level in your `GLASSBOX.md`
is backed by the repository. If the file claims more, the check fails and says what is missing.
It needs only bash, git and grep.

On GitHub, add the file `.github/workflows/glassbox.yml`:

```yaml
name: Glass Box check
on: [push, pull_request]
permissions:
  contents: read
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: thedivingshellyfish/glassbox@main
```

The result appears in the summary of each run. Once Glass Box has a release,
use its tag instead of `main`, so the check cannot change without you noticing.

Locally, on Codeberg, GitLab or any other server:

```sh
git clone https://github.com/thedivingshellyfish/glassbox
glassbox/tools/glassbox-check.sh path/to/your-project
```

No `GLASSBOX.md` yet? Add `--init` (English) or `--init de` (German), and the check writes a draft:
the checklist with a tick and an evidence link for everything it found. Date, name and level stay
open for you, because only you can vouch for them. An existing file is never overwritten.

A machine can only see whether evidence is there, not whether it is true.
It finds a licence, `CITATION.cff` with an ORCID, a Zenodo DOI, an AI disclosure,
a privacy statement, tests. For criterion 5 it looks for a public statement in your README:
that the software is free to use, and that usage data is not sold (or not collected at all,
for example because it runs offline). Whether that is true, it cannot see. Where it finds nothing,
the ticks with evidence links in `GLASSBOX.md` count.

## The checklist

{{< checklist >}}
