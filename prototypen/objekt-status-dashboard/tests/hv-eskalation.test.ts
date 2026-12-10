import { describe, expect, it } from "vitest";
import { faelligeStufe, hvAnfrageBefund } from "@/lib/regeln/hv-eskalation";
import type { HvAnfrage } from "@/lib/typen";
import { HEUTE, objekt } from "./hilfe";

const anfrage = (angefordertAm: string, teil: Partial<HvAnfrage> = {}): HvAnfrage => ({
  id: "a", verwaltung: "HV Test", telefon: "0000", angefordertAm, unterlagen: ["weg_protokolle"], erinnerungen: [], ...teil,
});

describe("HV-Eskalation", () => {
  it("Stufen nach Tagen", () => {
    expect([0, 6, 7, 13, 14, 20, 21, 60].map(faelligeStufe)).toEqual([0, 0, 1, 1, 2, 2, 3, 3]);
  });
  it("Tag 7 ohne Erinnerung → Erinnerung senden", () => {
    const b = hvAnfrageBefund(objekt(), anfrage("2026-12-04"), HEUTE)!;
    expect(b.schwere).toBe("gelb");
    expect(b.titel).toContain("Erinnerung");
    expect(b.frist).toBe("2026-12-11");
  });
  it("Tag 14 mit Erinnerung → anrufen, Telefonnummer im nächsten Schritt", () => {
    const b = hvAnfrageBefund(objekt(), anfrage("2026-11-27", { erinnerungen: ["2026-12-04"], telefon: "0123" }), HEUTE)!;
    expect(b.titel).toContain("anrufen");
    expect(b.naechsterSchritt).toContain("0123");
  });
  it("Tag 21+ → rot, übersprungene Stufe wird erwähnt", () => {
    const b = hvAnfrageBefund(objekt(), anfrage("2026-11-15", { erinnerungen: ["2026-11-23"] }), HEUTE)!;
    expect(b.schwere).toBe("rot");
    expect(b.begruendung).toContain("übersprungen");
  });
  it("alles erledigt für die aktuelle Stufe → nur Hinweis mit nächstem Termin", () => {
    const b = hvAnfrageBefund(objekt(), anfrage("2026-12-01", { erinnerungen: ["2026-12-08"] }), HEUTE)!;
    expect(b.schwere).toBe("info");
    expect(b.frist).toBe("2026-12-15");
  });
  it("beantwortete Anfrage → kein Befund", () => {
    expect(hvAnfrageBefund(objekt(), anfrage("2026-10-01", { beantwortetAm: "2026-10-05" }), HEUTE)).toBeNull();
  });
});
