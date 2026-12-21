---
title: "KI-Offenlegung"
translationKey: "ai-disclosure"
description: "Wie diese Website mit KI entstanden ist und wie sie geprüft wird."
---

Diese Seite fordert von Projekten, ihre KI-Nutzung offenzulegen. Hier ist unsere.
{.lead}

## Was mit KI entstanden ist

- **Code, Layout und Logo** wurden mit **Claude Code** (Anthropic) geschrieben,
  nach dem Konzept und den Vorgaben der Maintainer:in.
- **Übersetzungen** zwischen Deutsch und Englisch wurden mit KI entworfen und gegengelesen.
- **Idee, Kriterien und Manifest** stammen von der Maintainer:in.

## Was bei Menschen bleibt

Alle Entscheidungen: was in den Kriterien steht, was veröffentlicht wird und wann.
Jede Änderung wird vor dem Push geprüft, und die gesamte Geschichte ist öffentlich im
[Commit-Log](https://github.com/thedivingshellyfish/glassbox/commits/main).

## Wie diese Seite geprüft wird

- Manuelle Durchsicht jeder Änderung vor der Veröffentlichung.
- Farbkontraste geprüft nach WCAG 2.2, Stufe AA, im hellen und dunklen Modus.
- Tastaturbedienung und Bildschirmgrößen vom Smartphone bis zum Desktop von Hand getestet.
- Automatische Tests bei jedem Push für den Selbstcheck und den automatischen Check im Browser,
  der dieselben Regeln nutzt wie `tools/glassbox-check.sh`.
- Barrierefreiheit mit axe-core geprüft (WCAG 2.0 A und AA), auf Deutsch und Englisch, hell und dunkel.
- Wenige bewegliche Teile: Hugo macht aus Markdown einfaches HTML, kleine JavaScript-Module ohne Frameworks,
  keine externen Ressourcen.

## Reflexion

Um eine Form des Ausdrucks von Offenheit mithilfe von KI-Systemen zu ermöglichen, stehe ich selbst vor einem Konflikt, der nicht verschleiert werden sollte. Ich nutze KI-Systeme, weil sie diese Arbeit überhaupt erst möglich machen. Bilde dir selbst eine eigene Meinung! Die Ideen und das Projekt sollen der Öffentlichkeit, den Commons gehören: frei lesbar, frei wiederverwendbar, frei verbesserbar.
