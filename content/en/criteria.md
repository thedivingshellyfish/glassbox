---
title: "Criteria"
translationKey: "criteria"
description: "Eight criteria in three levels – Maxim, Plus, Excellent – for open, traceable software built with AI."
---

Eight criteria in three levels. Every project that wants to carry the
Glass Box badge meets the **Maxim**. **Plus** and **Excellent** build on it.
{.lead}

## Maxim {#maxim}

The basic stance. All five criteria are required.

{{< criterion id="c1" title="1. Imprint and accountability" >}}
There is an imprint, or a clearly reachable person or organisation who is responsible.
{{< /criterion >}}

{{< criterion id="c2" title="2. Free Open source" >}}
The complete source code is open to read.

Open code is only truly open when people can understand it. For readable code, see the
sister project [ClearFOSS](https://thedivingshellyfish.github.io/clearfoss/).
{.note}
{{< /criterion >}}

{{< criterion id="c3" title="3. Public repository: audit and commit trail" >}}
The code lives in a public repository (for example on GitHub, GitLab, Gitea or Codeberg),
and its history of changes can be followed.

- **AI disclosure:** it is made transparent *that* and *how* AI was used,
  for example in the README, in an `AI_DISCLOSURE.md` or through a commit convention.
- **Ethics:** a short reflection on the use of AI in the project.
- **Why:** no double black box, AI *and* proprietary code.
  Without disclosure nobody can trace what the code does and how it works,
  and that is an open door for hacks and data misuse.
- **Note:** open code *makes* an audit possible but does not guarantee one.
  Projects should state how their code is checked: community, tests, audit routines, peer review.
{{< /criterion >}}

{{< criterion id="c4" title="4. Free licences" >}}
Code and content are under a free licence, for example MIT, GPL, CC0, CC BY or CC BY-SA.
{{< /criterion >}}

{{< criterion id="c5" title="5. No paywall, no data trading" >}}
The software can be used freely, without a paywall, and usage data is not sold or monetised.
Donations, research funding, grants and paid maintainer work are welcome,
as long as the software and the data stay free.
{{< /criterion >}}

## Plus {#plus}

{{< criterion id="c6" title="6. Privacy first" >}}
The project states explicitly that the software **sends nothing over the network**.
If it does, it explains *exactly* what is sent, where, when and why, and how to switch it off.
{{< /criterion >}}

## Excellent {#excellent}

{{< criterion id="c7" title="7. ORCID" >}}
The person responsible can be identified through [ORCID](https://orcid.org/),
an open, persistent identifier for people in research.
{{< /criterion >}}

{{< criterion id="c8" title="8. Zenodo" >}}
Releases are archived on [Zenodo](https://zenodo.org/) with a DOI.
This shows whether the project is actively maintained, and it makes the project citable.
{{< /criterion >}}

> **Why “Maxim” and not “Basic” or “Premium”?**
> The first level is not a minimum to tick off but a stance. And “Premium” would sound like
> a paid tier, which contradicts criterion 5.

Check your project with the [checklist and show its level with a badge]({{< relref "badges" >}}).
