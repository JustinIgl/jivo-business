# Neue Prototypen zum Verkaufen – Vorstellung für Justin

Stand: 11.12.2026. Grundlage: [`recherche/06-weitere-maerkte-und-pakete.md`](recherche/06-weitere-maerkte-und-pakete.md). Alle Preise netto, als **Vorschlag** im Rahmen von [`ANGEBOTE.md`](ANGEBOTE.md) (S 490 € / M 990 € / L 1.900 €, Betreuung 49/99/179 €/Monat, Kalkulationssatz 70 €/h).

## In einem Satz

Ich habe fünf Automationen gebaut, die du **fast unverändert an viele Betriebe** verkaufen kannst. Drei davon ergeben zusammen die **„Auftrags-Strecke“ für Handwerksbetriebe** (Anfrage → Angebot → Bewertung). Dazu kommen ein Produkt für **Steuerbüros**, die gerade ihre Saison vorbereiten, und ein **E-Rechnungs-Check**, der mit dem Stichtag 01.01.2027 ein aktueller Gesprächsanlass ist.

## Die fünf Prototypen

| # | Prototyp | Für wen | Verkaufsargument in einem Satz | Preis (Vorschlag) | Aufwand je Kunde |
|---|---|---|---|---|---|
| 4 | [Anfrage-Assistent](../prototypen/anfrage-assistent/README.md) | Handwerk; Makler (Eigentümer-Anfragen) | „Jede Anfrage bekommt in Minuten eine ehrliche Antwort – auch wenn Sie auf der Baustelle sind.“ | **990 €** + 49 €/Monat | 12 h (erster), dann 6–8 h |
| 5 | [Angebots-Nachfass](../prototypen/angebots-nachfass/README.md) | Handwerk, Dienstleister; Makler (Akquise) | „Kein Angebot wird mehr vergessen – jeden Morgen eine Liste mit fertigen Entwürfen.“ | **990 €** + 49 €/Monat | 12 h, dann 6 h |
| 6 | [Bewertungs-Kit](../prototypen/bewertungs-kit/README.md) | alle mit Endkunden | „Mehr Google-Bewertungen ohne Abmahnrisiko.“ | **490 €** einmalig (+ 49 €/Monat optional) | 4–6 h |
| 7 | [Unterlagen-Erinnerer](../prototypen/unterlagen-erinnerer/README.md) | Steuerbüros, Lohnbüros | „Ihre Fachkräfte telefonieren keinen Unterlagen mehr hinterher.“ | **1.900 €** + 99 €/Monat (Saison) | 25 h, dann 10–12 h |
| 8 | [E-Rechnungs-Check](../prototypen/e-rechnung-check/README.md) | alle B2B-Firmen | „In 2 Minuten wissen, was Sie bis wann tun müssen.“ | Check **kostenlos**, Einrichtung **490 €** | 4–6 h |

**Bündel „Auftrags-Strecke Handwerk“ (4 + 5 + 6): 1.990 € statt 2.470 € + 99 €/Monat.** Leicht zu erklären, ein Ansprechpartner, ein Termin für die Einrichtung.

Laufende Kosten trägt der Kunde in eigenen Konten: Make ca. 10–20 €/Monat, Hosting des kleinen Dienstes ca. 0–20 €/Monat (oder in der Betreuung enthalten).

### Warum diese fünf (kurz)

- **Schnell verkaufbar:** Das Problem versteht jeder Inhaber sofort (verlorene Anfragen, vergessene Angebote, fehlende Bewertungen, Personalmangel, Stichtag E-Rechnung). Kein langes Erklären von „Automatisierung“.
- **Wiederholt verkaufbar:** Pro Kunde wird nur **eine Konfigurationsdatei** angepasst (Gebiet, Leistungen, Fristen, Texte). Datenquelle ist ein Formular, eine Tabelle oder ein CSV-Export – **keine teure Branchen-API nötig**.
- **Kurze Bauzeit:** Die Prototypen sind fertig und getestet (130 Tests). Zum Echtbetrieb fehlen jeweils Hosting, Make-Verdrahtung und Abstimmung der Texte.
- **Kein KI-Risiko:** alles regelbasiert, nachvollziehbar, testbar. Entwürfe statt automatischem Versand (Ausnahme nach Absprache: Eingangsbestätigung beim Anfrage-Assistenten).
- **Für BEG nicht doppelt:** Suchauftrag-Angebot, Absagen und HV-Nachforderung bleiben unberührt; Unterlagen-Scan wurde nicht angefasst.

### Rechenbeispiel für das Verkaufsgespräch (Annahmen, im Gespräch mit echten Zahlen ersetzen)

- **Angebots-Nachfass:** Ein Betrieb mit 15 Angeboten à 8.000 € im Monat gewinnt durch Nachfassen **ein** zusätzliches Angebot pro Quartal → 8.000 € Umsatz für 990 € Einrichtung.
- **Anfrage-Assistent:** Eine Wärmepumpen-Anfrage, die sonst unbeantwortet bliebe, ist ein Auftrag im fünfstelligen Bereich.
- **Unterlagen-Erinnerer:** 150 Mandanten × 20 Minuten Nachtelefonieren = 50 Stunden Fachkraft-Zeit pro Saison.

Diese Rechnungen sind Beispiele, keine Zusagen – im Angebot nur mit Zahlen des Kunden arbeiten.

## Empfehlung: Was du zuerst wem anbietest

**Vorher klären (aus [`ENTSCHEIDUNGEN.md`](ENTSCHEIDUNGEN.md)):** Nebentätigkeit mit dem Ausbildungsbetrieb, Gewerbe, Name. Ohne diese drei Punkte keine Rechnung schreiben.

1. **Diese Woche – BEG (bestehender Kunde, kürzester Weg zu Geld):**
   Anfrage-Assistent in der **Makler-Variante** für Eigentümer-Anfragen („Was ist meine Immobilie wert?“) zeigen – `/testen` live im Gespräch – plus Bewertungs-Kit. Vorher fragen, ob Eigentümer-Anfragen heute im onOffice-Anfragenmanager schon automatisch beantwortet werden; wenn ja, nur das Bewertungs-Kit anbieten.
   *Angebot:* 990 € + 490 € oder als kleines Paket 1.290 €.
2. **Vor Weihnachten – ein Steuerbüro (Saison startet im Januar):**
   Am besten über eine Empfehlung (Steuerbüro von BEG, eigenes Steuerbüro, Familie). Pilot mit 10–20 Mandanten zum **Pilotpreis 950 €** gegen Fallstudie, danach regulär 1.900 €.
   *Gesprächseinstieg:* „Wie viele Stunden telefoniert Ihr Team im Februar Unterlagen hinterher?“
3. **Januar – zwei Handwerksbetriebe aus dem persönlichen Umfeld (SHK, Elektro, Dach):**
   Einstieg mit dem **E-Rechnungs-Check** (kostenlos, aktueller Anlass), dann die **Auftrags-Strecke** anbieten. Für die ersten zwei Betriebe Pilotpreis **1.490 €** gegen Referenz/Fallstudie.
4. **Danach:** Aus den drei Fallstudien LinkedIn-Beiträge (Plan in [`MARKETING.md`](MARKETING.md)) und das Bündel auf der Webseite als Festpreis-Paket zeigen.

**Szenario für die ersten 90 Tage (keine Prognose):** BEG 1.290 € + Steuerbüro 950 € + 2 × Handwerk 1.490 € = **5.220 € einmalig** und ca. **250–350 €/Monat** Betreuung. Zeitbedarf ca. 50–60 Stunden – passt zu 4–5 h/Woche aus dem [`FAHRPLAN.md`](FAHRPLAN.md) nur, wenn die Einrichtungen nacheinander laufen, nicht parallel.

## Was vor dem ersten Einsatz noch fehlt (für alle)

- EU-Hosting der kleinen Dienste (je ein Next.js-Projekt, Schlüssel per Umgebungsvariable), AV-Vertrag ([`vorlagen/avv-geruest.md`](vorlagen/avv-geruest.md)), bei Steuerbüros zusätzlich Verschwiegenheitsverpflichtung.
- Make-Szenarien aus den Blueprint-Entwürfen bauen (Struktur geprüft, nicht importiert) und je Kunde mit 5 Testfällen abnehmen.
- Texte mit dem Kunden abstimmen; Einwilligungstext (Bewertungs-Kit) und Nachfass-Formulierungen anwaltlich prüfen lassen.
- Feiertage in der Terminberechnung (bisher nur Wochenenden).

## Bewusst nicht gebaut

Termin-Erinnerung für Praxen (Gesundheitsdaten, Praxissoftware hat es), KI-Telefonassistent (Wettbewerb ab 99 €/Monat, Transparenzpflichten), Mahnwesen und E-Rechnungs-Viewer (in Rechnungsprogrammen bzw. kostenlos vorhanden) – Details in der Recherche.

## So probierst du es aus

```bash
cd prototypen/anfrage-assistent && npm install && npm run dev   # http://localhost:3004/testen
```

Ports: Anfrage 3004 · Nachfass 3005 · Bewertung 3006 · Steuerbüro 3007 · E-Rechnung 3008. Screenshots liegen in jedem Ordner unter `screenshots/`.
