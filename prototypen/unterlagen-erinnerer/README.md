# Prototyp 7: Unterlagen-Erinnerer für Steuerbüros

**Problem:** Steuerkanzleien finden kaum Personal (STAX 2024: Einzelkanzleien konnten 59,1 % ihrer offenen Stellen nicht besetzen). Gleichzeitig verbringen Fachkräfte in der Saison viel Zeit damit, Mandanten fehlenden Unterlagen hinterherzutelefonieren. DATEV nimmt Belege entgegen, beschreibt aber kein Nachhalten fehlender Unterlagen.

**Lösung:** Gleiche Logik wie die Hausverwaltungs-Nachforderung bei Maklern – in einem Markt mit höherer Zahlungsbereitschaft:

- **Persönliche Checkliste je Mandant** aus den Merkmalen des Vorjahres (Arbeitnehmer, Vermietung, Kinder, Rente …) plus individuelle Zusätze. Elektronisch vorliegende Daten (z. B. Lohnsteuerbescheinigung) werden nur als Hinweis genannt.
- **Stufen:** Anschreiben zum Saisonstart → Erinnerung nach 21 und 42 Tagen (nur das, was noch fehlt, mit Dank für Erhaltenes) → **Anruf-Aufgabe** für die Sachbearbeitung. Stoppt automatisch, wenn alles da ist; „entfällt“ zählt als erledigt.
- **Kanzlei-Übersicht:** Ampel, Vollständigkeit in %, heute fällige Nachrichten, Anrufe, „bereit zur Bearbeitung“ (älteste zuerst) – hilft, die Saison gleichmäßig zu verteilen. Planfrist der Kanzlei macht kritische Fälle rot.

> Prototyp mit **erfundenen Beispieldaten**, Demo-Stichtag **15.02.2027** (mitten in der Saison). Nichts wird versendet oder gespeichert, keine KI, keine Dokumente – nur Namen von Unterlagen.

## Starten

```bash
npm install && npm run dev
```

<http://localhost:3007> – Übersicht · `/mandant/m-02` – Mandant mit Checkliste und Erinnerung.

| Befehl | Wirkung |
|---|---|
| `npm test` | 21 Tests (Checkliste, elektronische Daten, Stufen, Mindestabstand, Ampel, Planfrist, Texte) |

## Screenshots

| Smartphone (390 px) | Desktop |
|---|---|
| ![Übersicht](screenshots/start-390.png) | ![Übersicht](screenshots/start-desktop.png) |
| ![Mandant](screenshots/mandant-m-02-390.png) | ![Mandant](screenshots/mandant-m-02-desktop.png) |

## Aufbau

- `src/lib/katalog.ts` – Unterlagen je Merkmal (**fachlich verantwortet die Kanzlei**); `src/lib/konfiguration.ts` – Saisonstart, Stufen, Planfrist, Upload-Weg.
- `src/lib/regeln.ts` – Checkliste, Stufen, Ampel; `src/lib/texte.ts` – Anschreiben, Erinnerungen, Anruf-Notiz.
- `POST /api/erinnerungen` mit `{ "mandanten": [...] }` → fällige Nachrichten. Schutz: `ERINNERER_SCHLUESSEL`.

## Make-Szenario (Entwurf)

[`make/blueprint-unterlagen-erinnerer.json`](make/blueprint-unterlagen-erinnerer.json) – nicht importiert oder ausgeführt.

```
[Zeitplan werktags 07:30] → Tabelle: Mandanten-Status → Aggregator → HTTP /api/erinnerungen
   → Iterator → Filter „Mail“ → Outlook-ENTWURF im Kanzlei-Postfach (Anrufe als Aufgabe)
```

## Für den Echtbetrieb fehlt

1. Datenquelle: Tabelle (Excel/SharePoint/Google) oder Export aus dem Kanzleiprogramm; Status „erhalten“ pflegt die Kanzlei (Häkchen) – später ggf. automatisch aus dem Upload-Eingang.
2. **Berufsgeheimnis:** zusätzlich zum AV-Vertrag Verschwiegenheitsverpflichtung nach § 62a StBerG; Mandantennamen und E-Mail-Adressen laufen durch Make → EU-Region, Datensparsamkeit, ggf. nur Mandantennummern in Make und Adressen erst im Postfach.
3. Katalog und Texte mit der Kanzlei abstimmen (Fachsprache, Upload-Weg, Planfrist).
4. Pilot mit 10–20 Mandanten vor der ganzen Saison.

Aufwand je Kanzlei: erste Kanzlei ca. 25 h, danach ca. 10–12 h.
