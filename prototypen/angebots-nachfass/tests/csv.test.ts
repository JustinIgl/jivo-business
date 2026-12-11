import { describe, expect, it } from "vitest";
import { deutscheZahl, deutschesDatum, importiereCsv } from "@/lib/csv";

const CSV = `﻿Angebotsnr;Kunde;E-Mail;Telefon;Betreff;Netto;Datum;Gültig bis;Status;Nachfass-Stufe;Letzter Kontakt
AN-1;Erika Beispiel;erika@example.org;0170 1;"Bad; komplett";12.345,67;01.12.2026;31.12.2026;offen;;
AN-2;Max Muster;;;Wartung;480,00;5.12.26;;beauftragt;;
AN-3;Firma Test;x@example.org;;Heizung;9.000;20.11.2026;;offen;1;24.11.2026
AN-4;Kaputt;;;;abc;01.12.2026;;offen;;`;

describe("CSV-Import", () => {
  const r = importiereCsv(CSV);
  it("liest gültige Zeilen", () => {
    expect(r.angebote).toHaveLength(3);
    expect(r.angebote[0]).toMatchObject({ nummer: "AN-1", betrag: 12345.67, versendetAm: "2026-12-01", gueltigBis: "2026-12-31", titel: "Bad; komplett", status: "offen" });
  });
  it("erkennt Status und kurze Jahreszahlen", () => {
    expect(r.angebote[1]).toMatchObject({ status: "angenommen", versendetAm: "2026-12-05" });
  });
  it("übernimmt bisherige Nachfass-Stufe", () => {
    expect(r.angebote[2].kontakte).toHaveLength(1);
    expect(r.angebote[2].kontakte[0]).toMatchObject({ stufe: 1, datum: "2026-11-24" });
  });
  it("meldet fehlerhafte Zeilen mit Zeilennummer", () => {
    expect(r.fehler).toEqual(['Zeile 5: Keine Zahl: "abc"']);
  });
  it("meldet fehlende Pflichtspalten", () => {
    expect(importiereCsv("Kunde;Netto\nA;1").fehler[0]).toMatch(/nummer.*datum/);
  });
  it("Hilfsfunktionen", () => {
    expect(deutscheZahl("1.234,50 €")).toBe(1234.5);
    expect(() => deutschesDatum("31.02.2026")).toThrow();
  });
});
