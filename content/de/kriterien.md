---
title: "Kriterien"
translationKey: "criteria"
description: "Acht Kriterien in drei Stufen – Maxime, Plus, Exzellent – für offene, nachvollziehbare Software, die mit KI entsteht."
---

Acht Kriterien in drei Stufen. Jedes Projekt, das das Glass-Box-Badge tragen möchte,
erfüllt die **Maxime**. **Plus** und **Exzellent** bauen darauf auf.
{.lead}

## Maxime {#maxime}

Die Grundhaltung. Alle fünf Kriterien sind erforderlich.

{{< criterion id="k1" title="1. Impressum und Verantwortlichkeit" >}}
Es gibt ein Impressum bzw. eine klar erreichbare, verantwortliche Person oder Organisation.
{{< /criterion >}}

{{< criterion id="k2" title="2. Free Open Source" >}}
Der vollständige Quellcode ist offen einsehbar.

Freier Code ist erst wirklich offen, wenn Menschen ihn verstehen. Für lesbaren Code gibt es das
Schwesterprojekt [ClearFOSS](https://thedivingshellyfish.github.io/clearfoss/).
{.note}
{{< /criterion >}}

{{< criterion id="k3" title="3. Öffentliches Repository: Audit- und Commit-Trail" >}}
Der Code liegt in einem öffentlichen Repository (z. B. GitHub, GitLab, Gitea, Codeberg),
die Änderungsgeschichte ist nachvollziehbar.

- **Offenlegung der KI-Nutzung:** Es wird transparent gemacht, *dass* und *wie*
  mit KI gearbeitet wurde (z. B. in der README, einer `AI_DISCLOSURE.md` oder per Commit-Konvention).
- **Ethikteil:** eine kurze Reflexion zum Einsatz von KI im Projekt.
- **Begründung:** keine doppelte Blackbox, also KI *und* Proprietarität.
  Ohne Offenlegung ist nicht nachvollziehbar, was der Code tut und wie er funktioniert,
  und das ist ein Einfallstor für Hacks und Datenmissbrauch.
- **Hinweis:** Offener Code *ermöglicht* ein Audit, garantiert aber keins.
  Projekte sollten angeben, wie geprüft wird: Community, Tests, Audit-Routinen, Peer Review.
{{< /criterion >}}

{{< criterion id="k4" title="4. Freie Lizenzen" >}}
Code und Inhalte stehen unter einer freien Lizenz, z. B. MIT, GPL, CC0, CC BY oder CC BY-SA.
{{< /criterion >}}

{{< criterion id="k5" title="5. Keine Paywall, kein Datenhandel" >}}
Die Software ist frei nutzbar, ohne Bezahlschranke, und Nutzungsdaten werden nicht verkauft
oder monetarisiert. Erlaubt sind z. B. Spenden, Forschungsförderung, Stipendien und bezahlte
Maintainer-Arbeit, solange Software und Daten frei bleiben.
{{< /criterion >}}

## Plus {#plus}

{{< criterion id="k6" title="6. Privacy First" >}}
Es wird explizit erklärt, dass die Software **nichts ins Netzwerk sendet**.
Falls doch, wird *genau* erklärt: was, wohin, wann, warum, und wie man es abschaltet.
{{< /criterion >}}

## Exzellent {#exzellent}

{{< criterion id="k7" title="7. ORCID" >}}
Die verantwortliche Person ist über [ORCID](https://orcid.org/) identifizierbar,
eine offene, dauerhafte Kennung für Menschen in der Forschung.
{{< /criterion >}}

{{< criterion id="k8" title="8. Zenodo" >}}
Releases werden auf [Zenodo](https://zenodo.org/) mit DOI archiviert.
Das macht sichtbar, ob das Projekt aktiv gepflegt wird, und macht es zitierbar.
{{< /criterion >}}

> **Warum „Maxime“ und nicht „Basis“ oder „Premium“?**
> Die erste Stufe ist kein Minimum zum Abhaken, sondern eine Haltung. Und „Premium“ klänge
> nach Bezahlstufe, das widerspräche Kriterium 5.

Prüfe dein Projekt mit der [Checkliste und zeige seine Stufe mit einem Badge]({{< relref "badges" >}}).
