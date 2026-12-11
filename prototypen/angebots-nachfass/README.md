# Prototyp 5: Angebots-Nachfass – offene Angebote werden nicht mehr vergessen

**Problem:** Handwerksbetriebe schreiben Angebote mit viel Aufwand und fassen dann „ungern oder gar nicht“ nach (Deutsche Handwerks Zeitung). Jedes vergessene Angebot ist Umsatz, der beim Wettbewerber landet.

**Lösung:** Jeden Morgen eine **Heute-Liste**: welche Angebote heute dran sind, mit fertigem Mail-Entwurf oder Anruf-Leitfaden. Größte Beträge zuerst. Regeln:

- Standard: Mail an Tag 3, Anruf an Tag 10, letzte Mail an Tag 21 – **höchstens drei Kontakte**, danach „abschließen und Grund notieren“.
- Ab 10.000 € wird bei Stufe 1 angerufen statt gemailt.
- Will der Kunde bald starten (Ausführung innerhalb 21 Tagen), wird enger getaktet (Tag 2/5/9).
- Läuft die Gültigkeit ab, kommt vorher ein Hinweis.
- Mindestabstand 2 Tage, Wochenende → Montag. Stopp bei Rückmeldung des Kunden oder „bitte nicht mehr nachfragen“.
- **Auswertung:** offener Auftragswert, Auftragsquote nach Anzahl und Wert, Quote mit vs. ohne Nachfassen, Absagegründe.

**Kein Softwarewechsel:** Datenquelle ist der CSV-Export oder eine Tabelle der vorhandenen Software (deutsches Format, Spalten werden tolerant erkannt).

> Prototyp mit **erfundenen Beispieldaten**. Nichts wird versendet oder gespeichert, keine KI.

## Starten

```bash
npm install && npm run dev
```

<http://localhost:3005> – Heute-Liste · `/angebot/ang-03` – Angebot mit Plan und Entwurf · `/auswertung`.

| Befehl | Wirkung |
|---|---|
| `npm test` | 32 Tests (Stufenplan, Sonderfälle, Heute-Liste, Entwürfe, Kennzahlen, CSV-Import) |
| `npm run typecheck` / `npm run screenshots` | wie bei den anderen Prototypen |

## Screenshots

| Smartphone (390 px) | Desktop |
|---|---|
| ![Heute](screenshots/start-390.png) | ![Heute](screenshots/start-desktop.png) |
| ![Angebot](screenshots/angebot-ang-03-390.png) | ![Angebot](screenshots/angebot-ang-03-desktop.png) |
| ![Auswertung](screenshots/auswertung-390.png) | ![Auswertung](screenshots/auswertung-desktop.png) |

## Aufbau

- `src/lib/konfiguration.ts` – Stufen, Schwellen, Absender (pro Kunde anpassen).
- `src/lib/plan.ts` – nächster Schritt und Heute-Liste; `src/lib/texte.ts` – Entwürfe; `src/lib/kennzahlen.ts`; `src/lib/csv.ts` – Import.
- `POST /api/heute` mit `{ "csv": "…" }` oder `{ "angebote": [...] }` → Heute-Liste mit Entwürfen. Schutz: `NACHFASS_SCHLUESSEL` / `x-nachfass-schluessel`.

## Make-Szenario (Entwurf)

[`make/blueprint-angebots-nachfass.json`](make/blueprint-angebots-nachfass.json) – nicht importiert oder ausgeführt.

```
[Zeitplan werktags 07:00] → Google Sheets: offene Angebote → Aggregator → HTTP /api/heute
   → Iterator je Aufgabe → Outlook-ENTWURF (Mail an Kunden; Anruf/Notiz an TEAM_EMAIL)
```

Offen beim Einrichten: Zuordnung der Tabellenspalten im Aggregator (`angebote_gemappt`), Rückschreiben von Stufe und Datum in die Tabelle nach Versand (zweites kleines Szenario oder Spalte, die das Büro pflegt).

## Für den Echtbetrieb fehlt

1. Exportweg aus der Software des Kunden klären (CSV, Tabelle oder API – z. B. bei HERO/ToolTime/sevdesk prüfen).
2. Rückmeldung „Kontakt erledigt / Kunde hat geantwortet / bitte nicht mehr“ – im Prototyp Daten, im Echtbetrieb eine Spalte in der Tabelle.
3. Texte und Stufen mit dem Inhaber abstimmen; Nachfassen bezieht sich nur auf das angefragte Angebot – Formulierung vor Start rechtlich prüfen lassen.
4. EU-Hosting, AV-Vertrag.

Aufwand je Kunde: erster Kunde ca. 12 h, danach ca. 6 h.
