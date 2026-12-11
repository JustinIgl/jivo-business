# Fragen an BEG: onOffice-Version, Zugänge, AV-Vertrag

Für das nächste Gespräch mit dem Inhaber (10 Minuten). Antworten direkt hier eintragen. Diese Datei bleibt intern (enthält das Kürzel des Kunden, nicht für Marketing verwenden).

| Nr. | Frage | Warum wichtig | Antwort |
|---|---|---|---|
| 1 | Welche onOffice-Version habt ihr: **enterprise basic, enterprise, enterprise all-in** oder smart? (Steht in der Rechnung bzw. im Vertrag von onOffice.) | Prozessmanager und API gibt es laut Recherche nur bei „all-in“. Ohne sie: CSV-Export statt Live-Anbindung. | |
| 2 | Wie viele Nutzer hat die Lizenz, und wer ist Administrator? | Kosten bei einem Upgrade, wer Zugänge anlegen darf | |
| 3 | Ist das **API-Modul** freigeschaltet, oder gibt es schon einen API-Benutzer (Token/Secret)? | Voraussetzung für Dashboard und Eigentümer-Bericht | |
| 4 | Gibt es bereits einen **AV-Vertrag** zwischen BEG und mir (für den Unterlagen-Scan)? | Pflicht nach Art. 28 DSGVO, sobald ich Daten im Auftrag verarbeite | |
| 5 | Wer ist bei BEG für Datenschutz zuständig (Inhaber oder externer Datenschutzbeauftragter)? | Ansprechpartner für den AV-Vertrag | |
| 6 | Sind die Annahmen richtig: 2–5 Personen, ca. 10 aktive Objekte, ca. 60 Anfragen pro Monat? | Grundlage der Zeitersparnis-Schätzung in `docs/IDEEN.md` | |
| 7 | Wie werden Energieausweise heute in onOffice erfasst (welche Felder)? Gibt es schon ein Feld für **Primärenergie** und **Ausstellungsdatum**? | Ab 01.01.2027 Pflichtangaben für neue Ausweise | |

**Danach:** Antworten mir geben. Ich passe dann `prototypen/objekt-status-dashboard/src/lib/adapter.ts`, die Feldnamen im Make-Blueprint (`prototypen/eigentuemer-bericht/make/`) und den AV-Vertrag (`docs/vorlagen/avv-geruest.md`) an.
