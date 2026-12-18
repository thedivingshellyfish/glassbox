---
title: "Glass Box"
tagline: "Keine doppelte Blackbox."
note: "Entwurf 0.1 · offen zur Diskussion"
lead: "Ein offener Kriterienkatalog für Software, die mit generativer KI entsteht, und ein Manifest dazu, warum solche Software offen, nachvollziehbar und gemeinwohlorientiert sein sollte."
actions:
  - text: "Zu den Kriterien"
    page: "/kriterien"
  - text: "Badges & Check"
    page: "/badges"
description: "Offene Kriterien und ein Manifest für Software, die mit generativer KI entsteht: offen, nachvollziehbar, gemeinwohlorientiert."
---

## Das Argument

KI ist bereits eine Blackbox. Ist der Code, der mit ihr entsteht, dazu noch proprietär,
entsteht eine **doppelte Blackbox**: Niemand kann nachvollziehen, was der Code tut und wie er funktioniert.
Das ist ein Einfallstor für Sicherheitslücken, Hacks und Datenmissbrauch.

Die Antwort ist eine Glass Box: Der Code ist offen, seine Geschichte öffentlich,
und der Einsatz von KI wird offengelegt.

> Offener Code ermöglicht ein Audit. Er garantiert keins.
> Deshalb fragen die Kriterien auch danach, wie ein Projekt geprüft wird.

## Drei Stufen

{{< levels >}}
{{< level badge="Maxime" title="Die Grundhaltung" >}}
Verantwortlichkeit, Open Source, ein öffentliches Repository mit offengelegter KI-Nutzung,
freie Lizenzen, keine Paywall, kein Datenhandel.
{{< /level >}}
{{< level badge="Plus" title="Privacy First" >}}
Die Software sendet nichts ins Netz, oder sie erklärt genau, was, wohin und warum.
{{< /level >}}
{{< level badge="Exzellent" title="Identifizierbar und zitierbar" >}}
ORCID für die Verantwortlichen, Zenodo-DOIs für Releases.
{{< /level >}}
{{< /levels >}}

[Alle acht Kriterien lesen]({{< relref "kriterien" >}})

## Warum es das gibt

Ein persönlicher Text über das Programmierenlernen im Dialog mit KI, über Open Source als Kultur
und darüber, diese Systeme im Geist der Allmende zu nutzen.

[Das Manifest lesen]({{< relref "manifest" >}})

## Schwesterprojekt: ClearFOSS

Glass Box fragt, ob Code offen ist. [ClearFOSS](https://thedivingshellyfish.github.io/clearfoss/) fragt, ob Menschen ihn verstehen können:
einfache Leitlinien für lesbaren Code, für Menschen und als Systemprompt für KI-Assistenten,
mit eigenen Badges. ClearFOSS selbst folgt den Glass-Box-Kriterien.

{{< share title="Teilen und speichern" alt="QR-Code, der thedivingshellyfish.github.io/glassbox/de öffnet" >}}
- Scanne den Code, um diese Seite auf einem anderen Gerät zu öffnen.
- [Alle Kapitel als PDF (A4) herunterladen](/pdf/glassbox-de.pdf), zum Offline-Lesen oder Drucken.
- Auf dem Smartphone im Browsermenü **„Zum Startbildschirm hinzufügen“** wählen,
  dann ist Glass Box wie eine App griffbereit.
{{< /share >}}

## Diese Seite hält sich an ihre eigenen Regeln

Kein Tracking, keine Cookies, keine externen Ressourcen, ein kleines Skript für Hell und Dunkel.
Der [Quellcode](https://github.com/thedivingshellyfish/glassbox) ist öffentlich, und
[wie diese Seite mit KI entstanden ist]({{< relref "ki-offenlegung" >}}), wird offengelegt.
Glass Box prüft sich selbst mit der eigenen [Checkliste](https://github.com/thedivingshellyfish/glassbox/blob/main/GLASSBOX.md).
