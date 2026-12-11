# ENTSCHEIDUNGEN – was Justin wählen muss (und was danach automatisch folgt)

Stand: 11.12.2026. Jede Entscheidung hat Optionen, eine Empfehlung und genau die Stelle, die danach geändert wird. Nichts davon ist schon entschieden. Keine Rechts- oder Steuerberatung.

**Reihenfolge:** 1 → 2 → 3 sind Voraussetzung für alles, was öffentlich wird. 4 und 5 hängen von BEG ab. 6 und 7 kannst du jederzeit treffen.

| Nr. | Entscheidung | Empfehlung | Dauer für dich | Danach ändere ich |
|---|---|---|---|---|
| 1 | Nebentätigkeit beim Ausbildungsbetrieb anzeigen | Ja, schriftlich, **vor** allem anderen | 15 Min. | nichts im Code; Fahrplan Woche 1 abhaken |
| 2 | Firmenname | „Ablaufwerk“ oder „Klarlauf“, nach eigener Markenprüfung | 1 h Prüfung | `website/lib/inhalte.ts` → `marke.name` (1 Zeile), Hinweis „Arbeitstitel“ entfernen |
| 3 | Kleinunternehmerregelung | Mit Steuerberatung/Finanzamt klären; für Makler-Kunden praktisch neutral | 30 Min. Gespräch | `website/lib/inhalte.ts` → `kleinunternehmer` auf `true` oder `false` (Text wird automatisch erzeugt, Test vorhanden) |
| 4 | Preise bestätigen | Vorschlag übernehmen, nach 3 Projekten nachkalkulieren | 10 Min. | `docs/ANGEBOTE.md` und `website/lib/inhalte.ts` (Test prüft, dass beide gleich sind) |
| 5 | onOffice-Version und AV-Vertrag bei BEG | Fragen aus `docs/vorlagen/beg-fragen-onoffice-avv.md` stellen | 10 Min. Gespräch | Prototypen-Adapter, Make-Blueprint-Feldnamen |
| 6 | Welchen Prototyp BEG zuerst sieht | Objekt-Status-Übersicht | – | nichts; Demo vorbereiten |
| 7 | Pflichtangaben-Prüfer ab 2027 als Produkt | Ja, als kleines Einstiegsprodukt (Rechtslage neu, viele Makler unsicher) | – | eigenes Mini-Produkt aus `prototypen/objekt-status-dashboard/src/lib/regeln/pflichtangaben.ts` |

---

## 1. Nebentätigkeit beim Ausbildungsbetrieb
- **Optionen:** (a) schriftlich anzeigen bzw. Zustimmung einholen, (b) erst nach der Ausbildung starten.
- **Empfehlung:** (a). Ohne Klärung nichts veröffentlichen (Webseite, LinkedIn, Google-Profil). Begründung und Quellen: `docs/recherche/05-rechtliches.md` Abschnitt 1.
- **Vorlage:** `docs/vorlagen/nebentaetigkeit-anfrage.md` – nur Platzhalter ausfüllen.

## 2. Firmenname
- **Optionen:** Ablaufwerk · Klarlauf · [Nachname] Digital · Jivo Automation behalten.
- **Empfehlung:** Ablaufwerk (1. Wahl) oder Klarlauf. „Jivo“ ist wegen **JivoChat** (Chat-Software mit eigener Make- und Zapier-Integration) riskant.
- **Was du prüfst:** Checkliste in `docs/NAMEN.md` (DPMA, EUIPO, Domain, Handelsregister).
- **Sag mir nur:** „Name = …“. Ich tausche ihn auf der Webseite, in den Texten und aktualisiere die Screenshots.

## 3. Kleinunternehmerregelung (§ 19 UStG)
| | Kleinunternehmer | Regelbesteuerung |
|---|---|---|
| Rechnung | ohne USt, Hinweis auf § 19 UStG | netto + 19 % USt |
| Für Makler-Kunden (vorsteuerabzugsberechtigt) | praktisch gleich teuer | praktisch gleich teuer |
| Dein Aufwand | keine USt-Voranmeldung | USt-Voranmeldungen (anfangs i. d. R. monatlich) |
| Vorsteuer aus deinen Käufen (Laptop, Software) | nicht abziehbar | abziehbar |
| Grenzen | Vorjahr ≤ 25.000 €, laufendes Jahr ≤ 100.000 € | keine |
| Bindung | – | Verzicht bindet 5 Jahre |
- **Empfehlung:** Bei kleinen Anfangsumsätzen und wenig Anschaffungen ist Kleinunternehmer einfacher. Wenn du bald größere Anschaffungen planst, kann Regelbesteuerung günstiger sein. Mit Steuerberatung oder Finanzamt bestätigen.
- **Sag mir nur:** „Kleinunternehmer ja/nein“. Ich setze `kleinunternehmer` in `website/lib/inhalte.ts`, ergänze `docs/ANGEBOTE.md` und den Rechnungshinweis.

## 4. Preise
Vorschlag (Kalkulationssatz 70 €/h, Herleitung in `docs/ANGEBOTE.md`):

| Paket | Preis |
|---|---|
| Erstgespräch | kostenlos |
| Prozess-Check | 390 € (angerechnet ab 1.500 € Auftrag) |
| Automatisierung S / M / L | 490 / 990 / 1.900 € |
| Web-App | ab 2.900 € |
| Betreuung Basis / Standard / Plus | 49 / 99 / 179 € pro Monat |
- **Optionen:** (a) so übernehmen, (b) alles +15 % (näher am Markt-Median 95 €/h), (c) einzelne Preise ändern.
- **Empfehlung:** (a) für die ersten 3 Projekte, dann mit echten Stunden nachkalkulieren.

## 5. onOffice-Version und AV-Vertrag bei BEG
- Davon hängt ab, ob Prozessmanager und API verfügbar sind (nur „enterprise all-in“) und ob du personenbezogene Daten überhaupt verarbeiten darfst.
- **Vorlage:** `docs/vorlagen/beg-fragen-onoffice-avv.md` (6 Fragen, im Gespräch abhakbar) und `docs/vorlagen/avv-geruest.md` (Gliederung und Unterauftragsverarbeiter-Liste für den AV-Vertrag).

## 6. Erster Prototyp für BEG
- **Empfehlung:** Objekt-Status-Übersicht. Sie ist seit heute auf dem Rechtsstand ab 01.01.2027 (GModG): Pflichtangaben richten sich nach dem Ausstellungsdatum des Energieausweises, Baudenkmal-Ausnahme endet. Das ist ein guter, aktueller Gesprächsaufhänger.

## 7. Pflichtangaben-Prüfer als Produkt
- Ab 01.01.2027 gelten für neue Energieausweise andere Pflichtangaben in Anzeigen (Primärenergie, Ausstellungsdatum, Klasse auch für Gewerbe), alte Ausweise laufen parallel weiter. Diese Doppelregel ist fehleranfällig und abmahngefährdet (Bußgeld bis 10.000 €).
- Die Prüflogik existiert schon mit Tests. Entscheidung offen: als eigenes kleines Produkt (z. B. Prüfung per CSV-Export aus onOffice) anbieten – ja/nein.
