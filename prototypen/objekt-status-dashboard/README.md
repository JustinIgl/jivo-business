# Prototyp 1: Objekt-Status mit Fristen-Wächter

**Zweck:** Eine Seite, auf der das Büro für jedes Objekt sofort sieht, wo es steht und was als Nächstes zu tun ist. Eine Zeile pro Objekt, je eine Ampel für **Unterlagen, Pflichtangaben, Vermarktung, Finanzierung und Notar**. Ein Klick auf das Objekt zeigt die offenen Punkte mit Begründung und „nächstem Schritt“. Die Seite **Fristen** listet alle Fristen über alle Objekte nach Datum.

Umgesetzt sind die Ideen **#13** (Status-Übersicht), **#10** (Eskalationsstufen für Nachforderungen bei Hausverwaltungen) und **#4** (Pflichtangaben-Check nach § 87) aus `docs/IDEEN.md`.

> Prototyp mit **erfundenen Beispieldaten**. Keine echten Objekte, Personen, Verwaltungen oder Telefonnummern. Keine Verbindung zu onOffice, Make oder dem Unterlagen-Scan.

## Starten (ein Befehl)

```bash
npm install && npm run dev
```

Dann <http://localhost:3001> öffnen. Node.js 20 oder neuer wird benötigt.

| Befehl | Wirkung |
|---|---|
| `npm test` | 66 Tests der Prüf- und Fristregeln (Vitest) |
| `npm run typecheck` | TypeScript-Prüfung |
| `npm run build && npm start` | Produktions-Build lokal starten |
| `npm run screenshots` | Screenshots neu erzeugen (App muss laufen, Playwright nötig: `npm i -D playwright && npx playwright install chromium`) |

**Stichtag:** Damit die Beispieldaten immer gleich aussehen, rechnet die App mit dem festen Tag **11.12.2026**. Mit `STICHTAG=heute npm run dev` oder `STICHTAG=2027-01-05 npm run dev` lässt sich das ändern.

## Screenshots

| Smartphone (390 px) | Desktop |
|---|---|
| ![Übersicht 390 px](screenshots/start-390.png) | ![Übersicht Desktop](screenshots/start-desktop.png) |
| ![Objekt 390 px](screenshots/objekt-obj-03-390.png) | ![Objekt Desktop](screenshots/objekt-obj-03-desktop.png) |
| ![Fristen 390 px](screenshots/fristen-390.png) | ![Fristen Desktop](screenshots/fristen-desktop.png) |

## Die Regeln

Jede Regel liefert „Befunde“ mit Schwere **Dringend (rot)**, **Bald erledigen (gelb)** oder **Hinweis**. Der schlimmste Befund bestimmt die Ampel des Bereichs. Bereiche, die in der aktuellen Phase keine Rolle spielen, sind grau.

| Kennung | Regel | Datei |
|---|---|---|
| `FW-GB` | Grundbuchauszug älter als 3 Monate: kurz vor dem Notar rot, in der Vermarktung nur Hinweis; gelb, wenn er bis zum Notartermin veraltet | `src/lib/regeln/fristen.ts` |
| `FW-EA` | Energieausweis fehlt, ist beantragt, abgelaufen oder läuft in ≤ 90 Tagen ab; bei Ablauf ab 2027 Hinweis auf neue Pflichtangaben | `src/lib/regeln/fristen.ts` |
| `FW-EA-DM` | Baudenkmal: bis 31.12.2026 nur Hinweis, dass die Ausnahme endet; ab 01.01.2027 gelb, wenn kein Ausweis vorliegt | `src/lib/regeln/fristen.ts` |
| `FW-NO14` | Vertragsentwurf an Verbraucher spätestens 14 Tage vor dem Beurkundungstermin (§ 17 Abs. 2a BeurkG, „im Regelfall“). Ohne Verbrauchervertrag nur Hinweis | `src/lib/regeln/fristen.ts` |
| `FW-NO` | Kein Notar, kein Termin, Termin in der Vergangenheit | `src/lib/regeln/fristen.ts` |
| `FW-FI` | Finanzierungsbestätigung fehlt (rot, wenn der Termin ≤ 14 Tage entfernt ist) | `src/lib/regeln/fristen.ts` |
| `FW-HV` | Nachforderung bei der Hausverwaltung: Tag 7 Erinnerung, Tag 14 anrufen, Tag 21 Inhaber informieren; übersprungene Stufen werden genannt | `src/lib/regeln/hv-eskalation.ts` |
| `PA-87` | Pflichtangaben in der Anzeige, abhängig vom **Ausstellungsdatum** des Ausweises. Vor 2027: Ausweisart, Endenergie (bei Nichtwohngebäuden Wärme **und** Strom), Energieträger, bei Wohngebäuden Baujahr und Klasse. Ab 01.01.2027: Ausweisart, Ausstellungsdatum, Primärenergie, Energieträger, Baujahr und Klasse für **alle** Gebäude | `src/lib/regeln/pflichtangaben.ts` |
| `PA-ART` | Ab 2027 ausgestellter Verbrauchsausweis für ein Nichtwohngebäude (nicht mehr vorgesehen) | `src/lib/regeln/pflichtangaben.ts` |
| `PA-PE` | Hinweis: Primärenergie beim Verbrauchsausweis, Rechtslage noch offen | `src/lib/regeln/pflichtangaben.ts` |
| `PA-TYP` | Kennwert passt nicht zur Ausweisart (z. B. Verbrauchsausweis mit „Bedarf“-Wert) | `src/lib/regeln/pflichtangaben.ts` |
| `PA-KL` | Effizienzklasse passt nicht zum Kennwert (Wohngebäude, Klassengrenzen Anlage 10) – meist Tippfehler. Nichtwohngebäude ab 2027: „A+“ gibt es nicht (Skala A–G) | `src/lib/regeln/pflichtangaben.ts` |
| `PA-PROV` | Provisionsangabe fehlt (keine § 87-Pflicht, aber üblich) | `src/lib/regeln/pflichtangaben.ts` |
| `UL-FEHLT`, `UL-ANGEF` | Fehlende bzw. angeforderte Pflichtunterlagen je Objektart (ETW mit WEG-Unterlagen) | `src/lib/regeln/unterlagen.ts` |
| `VM-*` | Lange online mit wenig Anfragen; in Vermarktung, aber nicht veröffentlicht | `src/lib/regeln/vermarktung.ts` |

Die Ampel-Logik und Sortierung liegt in `src/lib/auswertung.ts`. Alle Schwellen (3 Monate, 90 Tage, 14 Tage, 7/14/21 Tage) sind oben in den Regeldateien als Konstanten benannt und leicht anpassbar.

### Rechtsstand Pflichtangaben (geprüft 11.12.2026, keine Rechtsberatung)
- Das Gebäudeenergiegesetz heißt seit 29.07.2026 **Gebäudemodernisierungsgesetz (GModG)**. Grundlage ist das Gesetz vom 23.07.2026, BGBl. 2026 I Nr. 226. Artikel 2 fasst die Vorschriften zum Energieausweis (§§ 79–88) und die Übergangsregel § 112 neu; diese Fassung gilt **ab 01.01.2027**.
- **Maßgeblich ist das Ausstellungsdatum des Ausweises**, nicht das Datum der Anzeige. Vor 2027 ausgestellte Ausweise gelten bis zum Ende ihrer 10 Jahre weiter, und für die Anzeige gelten dann die alten Angaben (§ 112 n. F.). Die App wählt den Regelsatz deshalb pro Ausweis (`rechtsstandFuer`).
- **Neue Pflichtangaben** für Ausweise ab 01.01.2027 (§ 87 n. F.): Art des Ausweises, Ausstellungsdatum, Jahres-Primärenergie in kWh/(m²·a) Nutzfläche, wesentliche Energieträger der Heizung, Baujahr und Energieeffizienzklasse, jetzt auch für Nichtwohngebäude.
- **Klassen:** Wohngebäude bleiben bei A+ bis H (Anlage 10, Grenzen unverändert). Nichtwohngebäude bekommen eine eigene Skala A bis G (Anlage 10a); deren Grenzwerte sind hier **nicht** hinterlegt.
- **Verbrauchsausweis** ab 2027 nur noch für reine Wohngebäude (§ 82 Abs. 1 n. F.). Neuer Ausweis ist digital (§ 79 Abs. 2 n. F.), Bußgeld bis 10.000 € (§ 108).
- **Baudenkmäler:** Die Ausnahme (§ 79 Abs. 4 a. F.) entfällt nach dem Wortlaut ab 2027. Das ist in der Fachpresse so beschrieben, aber noch nicht gerichtlich geklärt.
- **Noch offen:** Wie die Primärenergie bei Verbrauchsausweisen in der Anzeige anzugeben ist, ist laut Fachpresse ungeklärt. Das amtliche Muster des neuen Ausweises war am 24.11.2026 noch ein Entwurf und soll bis Ende 2026 im Bundesanzeiger erscheinen. **Vor dem Echtbetrieb gegen den Gesetzestext im BGBl. und das endgültige Muster prüfen.**
- Quellen (Abruf 11.12.2026): [Haufe: Energieausweis 2027 – neue Pflichten für Makler](https://www.haufe.de/immobilien/verwaltung/rechtsprechung-energieausweis-und-maklerpflichten_258_443284.html), [Haus & Grund Infoblatt W16 Pflichtangaben](https://www.hausundgrund.de/sites/default/files/secure_downloads/W16%20-%20GModG%20%E2%80%93%20Geb%C3%A4udemodernisierungsgesetz%20-%20Pflichtangaben%20in%20Immobilienanzeigen.pdf), [energieausweis.de: Neuer Energieausweis 2027](https://energieausweis.de/blog/neuer-energieausweis-2027-muster-makler/), [buzer.de § 87 GModG mit Änderungshistorie](https://www.buzer.de/87_GModG.htm), [buzer.de § 112 GModG](https://www.buzer.de/112_GModG.htm). Die Volltexte der Neufassung waren in den frei zugänglichen Quellen nur auszugsweise lesbar; die Liste oben stützt sich auf die übereinstimmenden Fachbeiträge.
- Zwei-Wochen-Frist: [§ 17 BeurkG](https://www.gesetze-im-internet.de/beurkg/__17.html) – gilt für Verbraucherverträge (Unternehmer ↔ Verbraucher), ist eine Soll-Vorschrift. Bei privat ↔ privat zeigt die App nur einen Hinweis.
- „Grundbuchauszug nicht älter als 3 Monate“ ist ein Praxiswert (Notare/Banken), keine gesetzliche Frist.

## Aufbau

```
src/lib/typen.ts          Datenmodell (Objekt, Unterlage, HV-Anfrage, Befund …)
src/lib/adapter.ts        CRM-Adapter: MockOnOfficeAdapter (aktiv), OnOfficeApiAdapter (Skizze)
src/lib/mock-daten.ts     10 erfundene Objekte, die alle Regeln einmal auslösen
src/lib/regeln/*.ts       Prüfregeln, reine Funktionen (gut testbar)
src/lib/auswertung.ts     Ampeln, Sortierung, Fristenliste
src/app/                  Next.js-Seiten: Übersicht, Fristen, Objekt-Detail
tests/                    Vitest-Tests
```

Die App liest nur. Sie schreibt nichts nach onOffice und versendet nichts.

## Was für den Echtbetrieb fehlt

1. **Datenquelle:** onOffice-API-Zugang (Lizenz mit API, Token/Secret im Server-Secret, nie im Code). `OnOfficeApiAdapter` ausprogrammieren; Feldnamen (Energieausweis, Status, Betreuer, Notartermin) gegen die API-Doku und die Feldkonfiguration von BEG abgleichen. Ohne API: nächtlicher CSV-Export als Quelle.
2. **HV-Anfragen:** Lesezugriff auf den Make-Datenspeicher des bestehenden Nachforderungs-Szenarios; dort Felder für Erinnerung/Anruf/Inhaber ergänzen. Den Unterlagen-Scan **nicht** ändern – höchstens später eine Lese-Schnittstelle, wenn BEG das möchte.
3. **Login** (z. B. Microsoft-Konto des Büros) – die Seite zeigt Eigentümernamen.
4. **Hosting in der EU** und **AV-Vertrag** zwischen BEG und Justin.
5. **Regeln fachlich abnehmen lassen** (BEG, ggf. Notar). Rechtsstand ab 01.01.2027 ist eingebaut, aber gegen den BGBl.-Text und das endgültige Ausweis-Muster prüfen; Feld für Primärenergie in onOffice anlegen bzw. zuordnen.
6. Optional: tägliche Zusammenfassung „rote Punkte“ per E-Mail-Entwurf an den Inhaber (über Make).

Geschätzter Aufwand bis produktiv laut `docs/IDEEN.md`: ca. 40 h (Prototyp-Logik ist davon schon ein guter Teil).
