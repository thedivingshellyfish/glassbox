---
title: "Badges & Checkliste"
translationKey: "badges"
description: "Prüfe dein Projekt gegen die Glass-Box-Kriterien und zeige die erreichte Stufe mit einem Badge."
---

Zeig, dass dein Projekt eine Glass Box ist: Prüfe es gegen die acht Kriterien,
belege jeden Punkt und setze das Badge für die erreichte Stufe.
{.lead}

## In drei Schritten

1. **Kopiere die Checkliste** als `GLASSBOX.md` in dein Repository:
   [GLASSBOX.de.md](/checklist/GLASSBOX.de.md) (Deutsch) oder [GLASSBOX.en.md](/checklist/GLASSBOX.en.md) (Englisch).
2. **Fülle sie aus.** Jeder Haken bekommt einen Link auf seinen Nachweis: das Impressum,
   die Lizenzdatei, die KI-Offenlegung, die Netzwerk-Erklärung. Die Stufen bauen aufeinander auf.
3. **Setze das Badge** deiner Stufe oben in deine README, verlinkt auf deine `GLASSBOX.md`.

> Ein Badge ist eine **Selbstauskunft, keine Zertifizierung**. Weil es auf die ausgefüllte
> Checkliste mit ihren Nachweisen verlinkt, kann jede:r die Angabe mit einem Klick prüfen.
> So bleibt auch das Badge selbst eine Glass Box.

## Die Badges

Die Punkte zeigen die Stufe, so hängt sie nicht allein an der Farbe.
Die Badges sind englisch, damit sie in jeder README gleich aussehen.

{{< badge "maxim" "Maxim" >}}
{{< badge "plus" "Plus" >}}
{{< badge "excellent" "Excellent" >}}

Die Badges kommen von dieser Website und laden nichts weiter nach. In einer README auf GitHub
laufen Bilder über GitHubs eigenen Bild-Proxy, diese Website erfährt also nicht, wer deine
README liest. Du kannst die SVG-Datei auch in dein eigenes Repository kopieren.

Beispiel: Glass Box prüft sich selbst in seiner eigenen
[GLASSBOX.md](https://github.com/thedivingshellyfish/glassbox/blob/main/GLASSBOX.md).

## Automatisch prüfen

Der Glass-Box-Check schaut sich dein Repository an und ermittelt die Stufe, die es belegt.
Er vergibt Badges nicht von selbst, sondern prüft, ob die Stufe in deiner `GLASSBOX.md`
vom Repository gedeckt ist. Behauptet die Datei mehr, schlägt der Check fehl und sagt, was fehlt.
Er braucht nur bash, git und grep.

Auf GitHub legst du die Datei `.github/workflows/glassbox.yml` an:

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

Das Ergebnis steht in der Zusammenfassung jedes Laufs. Sobald Glass Box ein Release hat,
nimm dessen Tag statt `main`, damit sich der Check nicht unbemerkt ändert.

Lokal, auf Codeberg, GitLab oder jedem anderen Server:

```sh
git clone https://github.com/thedivingshellyfish/glassbox
glassbox/tools/glassbox-check.sh path/to/your-project
```

Noch keine `GLASSBOX.md`? Hänge `--init de` (Deutsch) oder `--init` (Englisch) an, und der Check schreibt
einen Entwurf: die Checkliste mit Haken und Nachweis-Link für alles, was er gefunden hat. Datum, Name und
Stufe bleiben offen für dich, denn nur du kannst dafür einstehen. Eine vorhandene Datei wird nie überschrieben.

Eine Maschine sieht nur, ob ein Nachweis da ist, nicht, ob er stimmt.
Sie findet eine Lizenz, `CITATION.cff` mit ORCID, eine Zenodo-DOI, eine KI-Offenlegung,
eine Datenschutzerklärung, Tests. Für Kriterium 5 sucht sie eine öffentliche Aussage in deiner README:
dass die Software kostenlos ist und Nutzungsdaten nicht verkauft werden (oder gar nicht erst anfallen,
etwa weil sie offline läuft). Ob das stimmt, sieht sie nicht. Wo sie nichts findet,
zählen die Haken mit Nachweis-Links in der `GLASSBOX.md`.

## Die Checkliste

{{< checklist >}}
