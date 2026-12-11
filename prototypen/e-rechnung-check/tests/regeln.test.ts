import { describe, expect, it } from "vitest";
import { BEISPIELE, pruefe, zusammenfassung, type Antworten } from "@/lib/regeln";

const HEUTE = "2026-12-11";
const basis: Antworten = { kleinunternehmer: false, umsatz2026: "ueber800", b2b: "ueberwiegend", oeffentlicheAuftraggeber: false, programm: "mit", empfangEingerichtet: "ja", steuerbuero: false };
const mit = (x: Partial<Antworten>) => pruefe({ ...basis, ...x }, HEUTE);

describe("Stichtag der Ausstellungspflicht", () => {
  it("über 800.000 € Vorjahresumsatz: ab 01.01.2027", () => {
    const e = mit({});
    expect(e.ausstellenAb).toBe("2027-01-01");
    expect(e.tageBisStichtag).toBe(21);
  });
  it("bis 800.000 €: ab 01.01.2028", () => expect(mit({ umsatz2026: "bis800" }).ausstellenAb).toBe("2028-01-01"));
  it("Umsatz unbekannt: vorsichtshalber 2027 mit Hinweis", () => {
    const e = mit({ umsatz2026: "unbekannt" });
    expect(e.ausstellenAb).toBe("2027-01-01");
    expect(e.hinweise.join(" ")).toContain("Umsatz 2026 mit Steuerbüro klären");
  });
  it("Kleinunternehmer: keine Ausstellungspflicht, aber Empfang", () => {
    const e = mit({ kleinunternehmer: true });
    expect(e.ausstellenAb).toBeNull();
    expect(e.empfangPflicht).toBe(true);
  });
  it("nur Privatkunden: keine Ausstellungspflicht", () => expect(mit({ b2b: "keine" }).ausstellenAb).toBeNull());
});

describe("Aufgaben", () => {
  it("fehlender Empfang → Einrichtung (Paket)", () => {
    const e = mit({ empfangEingerichtet: "unklar" });
    expect(e.aufgaben[0]).toMatchObject({ titel: expect.stringContaining("Eingang"), paket: true });
  });
  it("Word/Excel → Rechnungsprogramm einführen", () => {
    expect(mit({ programm: "keins" }).aufgaben.map((a) => a.titel)).toContain("Rechnungsprogramm mit E-Rechnung einführen");
  });
  it("Programm mit E-Rechnung → Testrechnung", () => {
    expect(mit({}).aufgaben.map((a) => a.titel)).toContain("Testrechnung erstellen und prüfen");
  });
  it("Kleinunternehmer bekommt keine Ausstell-Aufgaben", () => {
    const titel = mit({ kleinunternehmer: true, programm: "keins" }).aufgaben.map((a) => a.titel);
    expect(titel.some((t) => t.includes("Rechnungsprogramm"))).toBe(false);
    expect(titel).toContain("E-Rechnungen im Original aufbewahren");
  });
  it("Steuerbüro → Übergabeweg abstimmen", () => expect(mit({ steuerbuero: true }).aufgaben.map((a) => a.titel)).toContain("Übergabeweg mit dem Steuerbüro abstimmen"));
  it("B2B nur teilweise → Hinweis auf Ausnahmen", () => expect(mit({ b2b: "manche" }).hinweise.join(" ")).toContain("250 €"));
  it("öffentliche Auftraggeber → Hinweis", () => expect(mit({ oeffentlicheAuftraggeber: true }).hinweise.join(" ")).toContain("Leitweg-ID"));
});

describe("Dringlichkeit", () => {
  it("2027-Pflicht ohne fertiges Programm = hoch", () => expect(pruefe(BEISPIELE["handwerk-gross"], HEUTE).dringlichkeit).toBe("hoch"));
  it("2027-Pflicht, alles bereit = mittel", () => expect(mit({}).dringlichkeit).toBe("mittel"));
  it("2028 ohne Programm = mittel", () => expect(pruefe(BEISPIELE["handwerk-klein"], HEUTE).dringlichkeit).toBe("mittel"));
  it("nur Empfang offen = mittel, sonst niedrig", () => {
    expect(mit({ kleinunternehmer: true, empfangEingerichtet: "nein" }).dringlichkeit).toBe("mittel");
    expect(mit({ kleinunternehmer: true }).dringlichkeit).toBe("niedrig");
  });
});

describe("Zusammenfassung", () => {
  it("nennt Tage, Schritte und den Hinweis auf das Steuerbüro", () => {
    const t = zusammenfassung(pruefe(BEISPIELE["handwerk-gross"], HEUTE));
    expect(t).toContain("Noch 21 Tage");
    expect(t).toContain("1. Eingang für E-Rechnungen einrichten");
    expect(t).toContain("keine Steuerberatung");
    expect(t).not.toContain("\n\n\n");
  });
  it("nach dem Stichtag keine Tage-Zeile", () => {
    expect(zusammenfassung(pruefe(basis, "2027-02-01"))).not.toContain("Tage bis");
  });
});
