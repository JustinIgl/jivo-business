# Prototyp 3: Notar-Datenblatt (Kaufvertragsvorbereitung)

**Zweck:** Für den Kaufvertragsentwurf braucht der Notar Parteien, Grundbuch- und Flurstücksdaten, Kaufpreis, Inventar, Übergabe, Finanzierung und Besonderheiten. Heute tippt der Makler das aus mehreren Quellen zusammen, und Rückfragen verschieben Termine. Dieser Prototyp zeigt ein Formular, das aus dem CRM **vorbefüllt** wird, **fehlende und unplausible Angaben sofort markiert**, die **Zwei-Wochen-Frist** berechnet und daraus ein **druckfertiges Datenblatt** (Drucken/PDF über den Browser) und einen **Mail-Entwurf an das Notariat** erzeugt.

Umgesetzt ist Idee **#16** aus `docs/IDEEN.md`.

> Prototyp mit **erfundenen Beispieldaten** (Personen, Firmen, Notariate, Banken; Steuer-IDs nur formal gültig berechnet). Es wird nichts gespeichert und nichts versendet. **Keine Rechtsberatung** – die Hinweise ersetzen nicht die Prüfung durch den Notar.

## Starten (ein Befehl)

```bash
npm install && npm run dev
```

Dann <http://localhost:3003> öffnen. Oben zwischen zwei Vorgängen wählen: **DEMO-108** (fast vollständig) und **DEMO-112** (absichtlich viele Fehler zum Vorführen). Ein Klick auf eine Meldung in der Prüfliste springt zum Feld.

| Befehl | Wirkung |
|---|---|
| `npm test` | 42 Tests (Steuer-ID, Brüche, Alter, alle Prüfregeln, Datenblatt, Mail) |
| `npm run typecheck` | TypeScript-Prüfung |
| `npm run screenshots` | Screenshots neu erzeugen (App muss laufen, Playwright nötig) |

Stichtag im Demo: **11.12.2026** (`STICHTAG=heute npm run dev` für das echte Datum).

## Screenshots

| Smartphone (390 px) | Desktop |
|---|---|
| ![Erfassen 390 px](screenshots/vorgang-v-02-390.png) | ![Erfassen Desktop](screenshots/vorgang-v-02-desktop.png) |
| ![Datenblatt 390 px](screenshots/vorgang-v-01-reiter-datenblatt-390.png) | ![Datenblatt Desktop](screenshots/vorgang-v-01-reiter-datenblatt-desktop.png) |
| ![Mail 390 px](screenshots/vorgang-v-01-reiter-mail-390.png) | ![Mail Desktop](screenshots/vorgang-v-01-reiter-mail-desktop.png) |

## Prüfregeln (`src/lib/pruefung.ts`)

| Kennung | Prüfung | Schwere |
|---|---|---|
| `PFLICHT` | Grundbuch (Amtsgericht, „Grundbuch von“, Blatt), Flurstück, Objektanschrift, Parteien (Name, Geburtsdatum, Anschrift, Staatsangehörigkeit; bei Firmen Register, HRB, Vertreter), Kaufpreis, Übergabe, Notariat; bei ETW Miteigentumsanteil und Sondereigentums-Nr. | Fehler |
| `MINDERJ` | Partei ist **am Notartermin** jünger als 18 → gesetzliche Vertreter/Familiengericht | Fehler |
| `STEUERID` | Steuer-ID fehlt (Warnung) oder ist formal falsch: 11 Ziffern, keine führende 0, Ziffernregel, Prüfziffer ISO 7064 (Fehler) | Warnung/Fehler |
| `MEA` | Miteigentumsanteil ist kein gültiger Bruch ≤ 1 im deutschen Format (z. B. `85,40/1.000`) | Fehler |
| `ANTEILE` | Bei mehreren Käufern müssen die Erwerbsanteile zusammen 1 ergeben | Fehler |
| `FRIST14` | Verbrauchervertrag (Unternehmen ↔ Privatperson): Entwurf im Regelfall 2 Wochen vor Beurkundung (§ 17 Abs. 2a BeurkG); verstrichen = Fehler, ≤ 5 Tage = Warnung | Fehler/Warnung/Hinweis |
| `INVENTAR` | Inventar > 15 % des Kaufpreises (Praxis-Faustwert, Finanzamt prüft dann oft) oder Posten ohne Betrag | Warnung |
| `UEBERGABE` | Übergabe vor dem Notartermin | Warnung |
| `FINANZ` | Darlehen ohne Bank oder ohne Finanzierungsbestätigung | Warnung |
| `GRUNDSCHULD` | Grundschuld soll nicht gelöscht werden | Warnung |
| `PROVISION` | Wohnung/EFH, privater Käufer, Käuferprovision höher als Verkäuferprovision → Halbteilung (§§ 656c, 656d BGB) prüfen | Warnung |
| `EHEGATTE` | Verkäufer verheiratet im gesetzlichen Güterstand → ggf. Zustimmung nach § 1365 BGB | Hinweis |
| `VERWALTER`, `MIETE` | Verwalterzustimmung (§ 12 WEG); vermietetes Objekt → Mietunterlagen | Hinweis |

Quellen (Abruf 10.12.2026): [§ 17 BeurkG](https://www.gesetze-im-internet.de/beurkg/__17.html). Die 15-%-Grenze beim Inventar ist ein Praxiswert, keine Rechtsnorm. Alle Regeln vor dem Echtbetrieb mit BEG und einem Notar abstimmen.

## Aufbau

```
src/lib/typen.ts       Datenmodell (Vorgang, Partei, Flurstück …)
src/lib/mock-daten.ts  2 erfundene Vorgänge
src/lib/pruefung.ts    Prüfregeln, Fristberechnung
src/lib/steuer-id.ts   Formale Prüfung der Steuer-ID
src/lib/ausgabe.ts     Datenblatt-Abschnitte und Mail-Text
src/komponenten/       Formular (Client), Prüfliste, Datenblatt, Mail
```

## Was für den Echtbetrieb fehlt

1. **Vorbefüllung aus onOffice** über einen CRM-Adapter (Immobilie, verknüpfte Eigentümer- und Käuferadressen; API-Zugang nötig). Felder, die onOffice nicht hat (Güterstand, Steuer-ID, Erwerbsanteile), fragt man beim Käufer per Formular ab.
2. **Datenschutz:** Enthält besonders schutzwürdige Daten (Geburtsdaten, Steuer-IDs). Daher: **keine KI**, Login, Hosting in der EU, **keine dauerhafte Speicherung** in der App (Daten nach Versand verwerfen oder nur in onOffice ablegen), AV-Vertrag.
3. **Übermittlung an den Notar** über den Weg, den das Notariat vorgibt (viele haben eigene Upload-Formulare oder verschlüsselte Mail). Ausgabe ggf. an das Formular des jeweiligen Notars anpassen.
4. **PDF serverseitig** erzeugen, falls die Browser-Druckfunktion nicht reicht.
5. **Fachliche Abnahme** der Regeln durch BEG und einen Notar; Wiedervorlage „Entwurf erhalten?“ an den Objekt-Status (Prototyp 1) anbinden.

Geschätzter Aufwand bis produktiv laut `docs/IDEEN.md`: ca. 25 h.
