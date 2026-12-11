# Prototyp 6: Bewertungs-Kit – mehr Google-Bewertungen, rechtssicher

**Problem:** Jeder Betrieb will Bewertungen, aber viele fragen falsch: Bitte per E-Mail ohne Einwilligung (laut BGH, Urt. v. 10.07.2018 – VI ZR 225/17, Werbung), Gutscheine für Sterne, „wenn Sie zufrieden waren …“ (Review-Gating). Das ist abmahnfähig bzw. verstößt gegen Google-Richtlinien.

**Lösung:**

- **Per Mail nur mit dokumentierter Einwilligung** (Häkchen in Auftragsbestätigung, Abnahmeprotokoll oder Kontaktformular). Alle anderen: **persönlich fragen + QR-Karte** bei der Abnahme.
- Bitte 3 Tage nach Abschluss, **höchstens eine Erinnerung** nach 7 Tagen, Zeitfenster 45 Tage, **Sperrfrist 12 Monate** je Person, Stopp nach Widerruf oder Bewertung.
- **Textprüfung** für eigene Bitten (Anreiz, Sternevorgabe, Vorfilterung, Druck, fehlender Widerrufshinweis) – auch als Werkzeug im Erstgespräch.
- **Antwort-Entwürfe** auf neue Bewertungen je Sternezahl; Prüfung gegen Namen, Beträge, Adressen und Termine in öffentlichen Antworten.
- **Druckfertige QR-Karte** (A6) mit direktem Link zum Google-Bewertungsfenster.

Branchenübergreifend: Handwerk, Makler, Dienstleister. (Arztpraxen bewusst nicht – Heilmittelwerberecht und Schweigepflicht.)

> Prototyp mit **erfundenen Beispieldaten**. Nichts wird versendet oder gespeichert, keine KI. Keine Rechtsberatung – Einwilligungstext und Vorlagen vor dem Einsatz anwaltlich prüfen lassen.

## Starten

```bash
npm install && npm run dev
```

<http://localhost:3006> – Heute · `/karte` – QR-Karte · `/antworten` – Antwort-Entwürfe · `/vorlagen` – Text prüfen.

| Befehl | Wirkung |
|---|---|
| `npm test` | 25 Tests (Einwilligung, Zeitplan, Sperrfrist, Zeitfenster, Textprüfung, Antworten) |

## Screenshots

| Smartphone (390 px) | Desktop |
|---|---|
| ![Heute](screenshots/start-390.png) | ![Heute](screenshots/start-desktop.png) |
| ![QR-Karte](screenshots/karte-390.png) | ![QR-Karte](screenshots/karte-desktop.png) |
| ![Antworten](screenshots/antworten-390.png) | ![Antworten](screenshots/antworten-desktop.png) |

## Aufbau

- `src/lib/regeln.ts` – wann wer wie gefragt wird; `src/lib/textpruefung.ts`; `src/lib/texte.ts`; `src/lib/konfiguration.ts` (Place ID, Fristen).
- `POST /api/faellig` mit `{ "abschluesse": [...] }` → fällige Bitten mit Entwurf. Schutz: `BEWERTUNG_SCHLUESSEL`.
- Abhängigkeit `qrcode` (MIT-Lizenz) für die Karte.

## Make-Szenario (Entwurf)

[`make/blueprint-bewertungs-kit.json`](make/blueprint-bewertungs-kit.json) – nicht importiert oder ausgeführt.

```
[Zeitplan täglich 09:00] → Google Sheets: Abschlüsse → Aggregator → HTTP /api/faellig
   → Iterator → Filter „nicht persönlich“ → Outlook-ENTWURF
```

## Für den Echtbetrieb fehlt

1. Einwilligungstext für Auftragsbestätigung/Abnahmeprotokoll (anwaltlich prüfen lassen) und Nachweis-Spalte in der Tabelle.
2. Place ID des Google-Unternehmensprofils; Karten drucken lassen.
3. Neue Bewertungen abrufen: über die Google Business Profile API (Zugang muss beantragt werden) oder manuell per Mail-Benachrichtigung von Google → Entwurf.
4. Bei Maklern mit onOffice all-in: zuerst prüfen, ob der Prozessmanager die Strecke abbildet (siehe `docs/IDEEN.md` #19) – dann nur Konfiguration + Karte + Textprüfung verkaufen.

Aufwand je Kunde: ca. 4–6 h.
