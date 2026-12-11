# Prototyp 4: Anfrage-Assistent – jede Anfrage in Minuten beantwortet

**Problem:** Viele Betriebe antworten auf Anfragen spät oder gar nicht. Bei 100 Testanfragen je Gewerk antworteten Dachdecker auf 37, Heizungsbauer auf 57 (Aroundhome, Mai 2026). Kunden fragen bei mehreren Betrieben an – wer zuerst ehrlich antwortet, bekommt den Termin.

**Lösung:** Jede Anfrage aus Webformular, Portal oder Telefonnotiz wird nach den Regeln des Betriebs eingeordnet und bekommt sofort einen fertigen Antwort-Entwurf:

| Einordnung | Antwort |
|---|---|
| Notfall (z. B. „Rohrbruch“, „Gasgeruch“) | Notdienst-Nummer, bei Gas zuerst Sicherheitshinweis; **Sofort-Nachricht an die Bereitschaft** |
| Passt | Bestätigung, Rückruf-Zusage, realistischer frühester Termin (aus der gepflegten Vorlaufzeit), Terminlink |
| Rückfrage | genau die fehlenden Angaben (z. B. Baujahr, Fläche, Fotos) |
| Ausgebucht | ehrliche Absage mit Datum und Warteliste |
| Außerhalb Gebiet / Leistung fehlt | freundliche Absage mit Hinweis, wo man sonst sucht |
| Spam | keine Antwort, nur Protokoll |

Dazu Priorität (große Aufträge zuerst) und eine gekürzte Zeile fürs Team (nur Vorname + Initial). **Gleiche Logik, andere Konfiguration:** Variante Makler für Eigentümer-Anfragen („Was ist meine Immobilie wert?“) ist eingebaut (`/?betrieb=makler`).

> Prototyp mit **erfundenen Beispieldaten**. Nichts wird versendet oder gespeichert, keine KI.

## Starten

```bash
npm install && npm run dev
```

<http://localhost:3004> – Posteingang · `/?betrieb=makler` – Makler-Variante · `/testen` – Formular zum Selbstausprobieren (gut für das Verkaufsgespräch).

| Befehl | Wirkung |
|---|---|
| `npm test` | 34 Tests (Gebiet, Spam, alle Kategorien, Notfall/Gas, Priorität, Datensparsamkeit, Makler-Variante, Schnittstelle) |
| `npm run typecheck` | TypeScript-Prüfung |
| `npm run screenshots` | Screenshots (App muss laufen) |

Stichtag im Demo: 11.12.2026 (`STICHTAG=heute npm run dev` für das echte Datum).

## Screenshots

| Smartphone (390 px) | Desktop |
|---|---|
| ![Posteingang](screenshots/start-390.png) | ![Posteingang](screenshots/start-desktop.png) |
| ![Anfrage passt](screenshots/anfrage-a-01-390.png) | ![Anfrage passt](screenshots/anfrage-a-01-desktop.png) |
| ![Ausgebucht](screenshots/anfrage-a-04-390.png) | ![Ausgebucht](screenshots/anfrage-a-04-desktop.png) |
| ![Selbst testen](screenshots/testen-390.png) | ![Selbst testen](screenshots/testen-desktop.png) |

## Aufbau

- `src/lib/konfiguration.ts` – **die einzige Datei, die pro Kunde angepasst wird:** Gebiet (PLZ-Anfänge), Leistungen mit Pflichtfragen, Vorlaufzeit, Annahmestopp, Notfallwörter, Texte.
- `src/lib/bewertung.ts` – Einordnung und Priorität; `src/lib/texte.ts` – Antwort-Vorlagen; `src/lib/pruefung.ts` – Eingabeprüfung der Schnittstelle.
- `POST /api/anfrage[?betrieb=makler]` – Formulardaten rein, Einordnung + Entwurf raus. Schutz über `ANFRAGE_SCHLUESSEL` / Header `x-anfrage-schluessel`.

## Make-Szenario (Entwurf)

[`make/blueprint-anfrage-assistent.json`](make/blueprint-anfrage-assistent.json) – Struktur gegen das Make-Blueprint-Schema geprüft, **nicht importiert oder ausgeführt**.

```
[Webhook: Formular] → [HTTP: /api/anfrage] → Router
   ├─ Filter „notfall“ → HTTP an ALARM_WEBHOOK_URL (z. B. Teams/Signal-Gateway/Pushover)
   ├─ Filter „nicht spam“ → Outlook: Antwort als ENTWURF
   └─ Google Sheets: Zeile „Anfragen“ (Datum, Kategorie, Priorität, Kurzzeile)
```

Einrichtung: Service in der EU hosten, Variablen `ANFRAGE_SCHLUESSEL`, `ALARM_WEBHOOK_URL` in Make anlegen, Webhook-URL ins Formular der Webseite eintragen, Outlook-/Google-Verbindung wählen, mit 5 Testanfragen prüfen. Option nach der Testphase: Bestätigungen und Rückfragen direkt senden statt als Entwurf (Kunde entscheidet; Absagen bleiben Entwurf).

## Für den Echtbetrieb fehlt

1. Formular auf der Webseite des Kunden (Felder = Pflichtfragen) mit Datenschutzhinweis und Honigtopf-Feld.
2. Gebiet, Leistungen, Vorlaufzeiten und Texte mit dem Inhaber abstimmen (1 Stunde); Vorlaufzeit pflegt der Betrieb selbst (eine Zahl je Leistung).
3. EU-Hosting, AV-Vertrag, Löschfrist für Anfragen ohne Auftrag (z. B. 6 Monate).
4. Feiertage bei der Terminberechnung (Prototyp: nur Wochenenden).

Aufwand je Kunde: erster Kunde ca. 12 h, danach ca. 6–8 h (nur Konfiguration, Formular, Make, Test).
