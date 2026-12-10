# Prototyp 2: Wöchentlicher Vermarktungsbericht an Eigentümer

**Zweck:** Eigentümer fragen regelmäßig „Wie läuft es?“. Dieser Prototyp erstellt jede Woche pro Objekt einen kurzen, freundlichen Bericht mit Kennzahlen (Anfragen, Exposés, Besichtigungen, Angebote, Vergleich zur Vorwoche, Kanäle, Feedback-Themen) und 1–5 Sätzen Einordnung – als **E-Mail-Entwurf**, den der Makler mit einem persönlichen Satz ergänzt und selbst abschickt.

Umgesetzt ist Idee **#1** aus `docs/IDEEN.md`. Teile:

1. **Berichtsgenerator** (TypeScript, getestet): Kennzahlen → Textbausteine → HTML- und Text-Mail.
2. **Vorschau-Seite** (Next.js): alle Objekte der Woche, Bericht je Objekt mit E-Mail- und Text-Ansicht, Wochenauswahl, Feld für den persönlichen Satz.
3. **Schnittstelle** `POST /api/bericht` für Make.
4. **Make-Blueprint-Entwurf** mit Anleitung: [`make/ANLEITUNG.md`](make/ANLEITUNG.md), [`make/blueprint-eigentuemer-bericht.json`](make/blueprint-eigentuemer-bericht.json).

> Prototyp mit **erfundenen Beispieldaten**. Es wird nichts versendet, nichts gespeichert und keine KI aufgerufen.

## Starten (ein Befehl)

```bash
npm install && npm run dev
```

Dann <http://localhost:3002> öffnen. Node.js 20 oder neuer.

| Befehl | Wirkung |
|---|---|
| `npm test` | 27 Tests (Wochen/KW, Kennzahlen, Textbausteine, Bericht, Datenschutz-Prüfung) |
| `npm run typecheck` | TypeScript-Prüfung |
| `npm run screenshots` | Screenshots neu erzeugen (App muss laufen, Playwright nötig) |

Stichtag im Demo: **11.12.2026** → Berichtswoche KW 49 (30.11.–06.12.2026). Änderbar mit `STICHTAG=heute npm run dev`.

## Screenshots

| Smartphone (390 px) | Desktop |
|---|---|
| ![Übersicht 390 px](screenshots/start-390.png) | ![Übersicht Desktop](screenshots/start-desktop.png) |
| ![Bericht 390 px](screenshots/bericht-obj-01-390.png) | ![Bericht Desktop](screenshots/bericht-obj-01-desktop.png) |
| ![Text 390 px](screenshots/bericht-obj-01-ansicht-text-390.png) | ![Text Desktop](screenshots/bericht-obj-01-ansicht-text-desktop.png) |

## Wie der Text entsteht

- **Kennzahlen** (`src/lib/kennzahlen.ts`): Woche Mo–So, Vorwoche, seit Vermarktungsstart; nur *durchgeführte* Besichtigungen zählen; Feedback-Themen werden gezählt und zusammengefasst; geplante Besichtigungen der Folgewoche.
- **Einordnung** (`src/lib/einordnung.ts`): feste Textbausteine für typische Lagen – guter Start, Zuwachs, Rückgang, Flaute nach > 6 Wochen (mit Gesprächsvorschlag), überwiegend positives Feedback, mehrfach genannte Bedenken, Angebot liegt vor (ohne Betrag), geplante Termine.
- **KI optional:** Über die Schnittstelle `Formulierer` kann später ein Sprachmodell angeschlossen werden. `kiPrompt()` zeigt, was es bekäme: **nur Zahlen und Themen**, keine Namen, keine Adresse, kein Objekttitel. Im Prototyp ist nur ein Platzhalter eingebaut, der nichts sendet.
- **Datenschutz-Sicherheitsnetz** (`src/lib/datenschutz.ts`): Der fertige Bericht wird gegen alle Interessentennamen, Nachnamen, E-Mail-Adressen, internen Notizen und Angebotsbeträge geprüft. Treffer erscheinen als Warnung – auch wenn der Makler im persönlichen Satz versehentlich einen Interessenten nennt. In Make stoppt ein Filter dann den Entwurf.

## Was für den Echtbetrieb fehlt

1. **onOffice-API-Zugang** (Lizenz mit API) und Abgleich, **wie BEG Anfragen, Besichtigungen, Feedback und Angebote erfasst**. Davon hängt ab, wie gut die Zahlen sind. Ggf. Feedback-Themen als Auswahlfeld in onOffice einführen.
2. **Make-Szenario** fertig verdrahten (siehe Anleitung, Abschnitt „Felder abgleichen“) und mit einem Objekt testen.
3. **Hosting des Bericht-Service in der EU** mit `BERICHT_SCHLUESSEL`; **AV-Vertrag** BEG ↔ Justin.
4. **Abstimmung der Textbausteine** mit BEG (Tonfall, was Eigentümer sehen sollen, z. B. Angebote ja/nein).
5. Optional: Eigentümer-Einwilligung/Abmeldung („Möchten Sie den Wochenbericht weiter erhalten?“).

Geschätzter Aufwand bis produktiv laut `docs/IDEEN.md`: ca. 20 h.
