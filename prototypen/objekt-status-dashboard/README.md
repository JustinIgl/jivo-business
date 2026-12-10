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
| `npm test` | 54 Tests der Prüf- und Fristregeln (Vitest) |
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
| `FW-EA` | Energieausweis fehlt, ist beantragt, abgelaufen oder läuft in ≤ 90 Tagen ab; Baudenkmäler ausgenommen | `src/lib/regeln/fristen.ts` |
| `FW-NO14` | Vertragsentwurf an Verbraucher spätestens 14 Tage vor dem Beurkundungstermin (§ 17 Abs. 2a BeurkG, „im Regelfall“). Ohne Verbrauchervertrag nur Hinweis | `src/lib/regeln/fristen.ts` |
| `FW-NO` | Kein Notar, kein Termin, Termin in der Vergangenheit | `src/lib/regeln/fristen.ts` |
| `FW-FI` | Finanzierungsbestätigung fehlt (rot, wenn der Termin ≤ 14 Tage entfernt ist) | `src/lib/regeln/fristen.ts` |
| `FW-HV` | Nachforderung bei der Hausverwaltung: Tag 7 Erinnerung, Tag 14 anrufen, Tag 21 Inhaber informieren; übersprungene Stufen werden genannt | `src/lib/regeln/hv-eskalation.ts` |
| `PA-87` | Pflichtangaben in der Anzeige: Ausweisart, Endenergie (bei Nichtwohngebäuden Wärme **und** Strom), Energieträger, bei Wohngebäuden Baujahr und Effizienzklasse | `src/lib/regeln/pflichtangaben.ts` |
| `PA-TYP` | Kennwert passt nicht zur Ausweisart (z. B. Verbrauchsausweis mit „Bedarf“-Wert) | `src/lib/regeln/pflichtangaben.ts` |
| `PA-KL` | Effizienzklasse passt nicht zum Kennwert (Klassengrenzen Anlage 10) – meist Tippfehler | `src/lib/regeln/pflichtangaben.ts` |
| `PA-PROV` | Provisionsangabe fehlt (keine § 87-Pflicht, aber üblich) | `src/lib/regeln/pflichtangaben.ts` |
| `UL-FEHLT`, `UL-ANGEF` | Fehlende bzw. angeforderte Pflichtunterlagen je Objektart (ETW mit WEG-Unterlagen) | `src/lib/regeln/unterlagen.ts` |
| `VM-*` | Lange online mit wenig Anfragen; in Vermarktung, aber nicht veröffentlicht | `src/lib/regeln/vermarktung.ts` |

Die Ampel-Logik und Sortierung liegt in `src/lib/auswertung.ts`. Alle Schwellen (3 Monate, 90 Tage, 14 Tage, 7/14/21 Tage) sind oben in den Regeldateien als Konstanten benannt und leicht anpassbar.

### Rechtsstand (keine Rechtsberatung)
- Das Gebäudeenergiegesetz heißt seit 29.07.2026 **Gebäudemodernisierungsgesetz (GModG)**; § 87 ist laut den geprüften Quellen inhaltlich unverändert ([gesetze-im-internet.de § 87](https://www.gesetze-im-internet.de/geg/__87.html), [lxgesetze.de § 87 GModG](https://lxgesetze.de/gmodg/87), Abruf 10.12.2026).
- **Zum 01.01.2027 sind Änderungen bei den Energieausweisen (§§ 80 ff.) angekündigt.** Vor dem Echtbetrieb die Regeln `FW-EA`, `PA-87` und `PA-KL` neu prüfen.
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
5. **Regeln fachlich abnehmen lassen** (BEG, ggf. Notar), Rechtsstand 01.01.2027 prüfen.
6. Optional: tägliche Zusammenfassung „rote Punkte“ per E-Mail-Entwurf an den Inhaber (über Make).

Geschätzter Aufwand bis produktiv laut `docs/IDEEN.md`: ca. 40 h (Prototyp-Logik ist davon schon ein guter Teil).
