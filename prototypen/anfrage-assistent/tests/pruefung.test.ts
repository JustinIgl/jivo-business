import { describe, expect, it } from "vitest";
import { pruefeAnfrage } from "@/lib/pruefung";
import { deutsch, naechsterWerktag, plusTage } from "@/lib/datum";

describe("Eingabeprüfung der Schnittstelle", () => {
  const gut = { name: "A B", email: "a@example.org", plz: "70173", leistung: "wartung", beschreibung: "x" };
  it("akzeptiert Minimalangaben und setzt Standardwerte", () => {
    const a = pruefeAnfrage(gut);
    expect(typeof a).toBe("object");
    if (typeof a === "string") return;
    expect(a.wunsch).toBe("unklar");
    expect(a.quelle).toBe("webseite");
    expect(a.fotos).toBe(0);
  });
  it("meldet fehlende Pflichtfelder", () => {
    expect(pruefeAnfrage({ ...gut, plz: "" })).toBe("plz fehlt.");
    expect(pruefeAnfrage(null)).toBe("JSON-Objekt erwartet.");
    expect(pruefeAnfrage({ ...gut, email: undefined })).toMatch(/email oder telefon/);
  });
  it("lehnt falsche Typen ab", () => {
    expect(pruefeAnfrage({ ...gut, angaben: [1, 2] })).toMatch(/angaben/);
    expect(pruefeAnfrage({ ...gut, beschreibung: "x".repeat(6000) })).toMatch(/zu lang/);
  });
  it("wandelt Angaben in Text um", () => {
    const a = pruefeAnfrage({ ...gut, angaben: { flaeche: 120 } });
    expect(typeof a !== "string" && a.angaben.flaeche).toBe("120");
  });
});

describe("Datum", () => {
  it("rechnet und formatiert", () => {
    expect(plusTage("2026-12-28", 7)).toBe("2027-01-04");
    expect(naechsterWerktag("2026-12-12")).toBe("2026-12-14");
    expect(deutsch("2027-01-08")).toBe("08.01.2027");
  });
  it("lehnt ungültige Daten ab", () => expect(() => plusTage("2026-02-30", 1)).toThrow());
});
