import { describe, expect, it } from "vitest";
import { KONFIGURATION as K, bewertungsLink } from "@/lib/konfiguration";
import { BEISPIEL_ABSCHLUESSE as ALLE } from "@/lib/mock-daten";
import { faellig, kennzahlen, naechsteAktion, plusMonate } from "@/lib/regeln";
import type { Abschluss } from "@/lib/typen";

const HEUTE = "2026-12-11";
const bsp = (id: string) => ALLE.find((a) => a.id === id)!;
const aktion = (a: Abschluss, alle = [a]) => naechsteAktion(a, alle, K, HEUTE);
const basis: Abschluss = { id: "x", kunde: { name: "Erika Beispiel", email: "erika@example.org" }, leistung: "Wartung", abgeschlossenAm: "2026-12-01", einwilligung: { erteiltAm: "2026-12-01", quelle: "abnahmeprotokoll" }, anfragen: [] };

describe("Einwilligung (BGH VI ZR 225/17)", () => {
  it("ohne Einwilligung keine Mail, sondern persönlich fragen", () => {
    expect(aktion({ ...basis, einwilligung: undefined }).typ).toBe("persoenlich");
  });
  it("ohne E-Mail-Adresse ebenfalls persönlich", () => {
    expect(aktion({ ...basis, kunde: { name: "X" } }).typ).toBe("persoenlich");
  });
  it("nach Übergabe der QR-Karte keine weitere Aktion", () => {
    expect(aktion(bsp("b-07")).typ).toBe("keine");
  });
  it("Widerruf beendet alles", () => {
    expect(aktion(bsp("b-06"))).toMatchObject({ typ: "keine", grund: expect.stringContaining("widerrufen") });
  });
  it("Einwilligung mit Datum in der Zukunft wird nicht genutzt", () => {
    expect(aktion({ ...basis, einwilligung: { erteiltAm: "2027-01-01", quelle: "abnahmeprotokoll" } }).typ).toBe("keine");
  });
});

describe("Zeitplan", () => {
  it("erste Mail 3 Tage nach Abschluss (Werktag)", () => {
    expect(aktion(basis)).toMatchObject({ typ: "mail", faelligAm: "2026-12-04" });
    expect(aktion({ ...basis, abgeschlossenAm: "2026-12-10" })).toMatchObject({ faelligAm: "2026-12-14" }); // So → Mo
  });
  it("genau eine Erinnerung nach 7 Tagen", () => {
    expect(aktion(bsp("b-02"))).toMatchObject({ typ: "erinnerung", faelligAm: "2026-12-09" });
    expect(aktion(bsp("b-04")).typ).toBe("keine");
  });
  it("nach dem Zeitfenster wird nicht mehr gefragt (keine Erinnerung nach Monaten)", () => {
    expect(aktion(bsp("b-08"))).toMatchObject({ typ: "keine", grund: expect.stringContaining("45 Tage") });
    expect(naechsteAktion(basis, [basis], K, "2027-01-15").typ).toBe("mail");
    expect(naechsteAktion(basis, [basis], K, "2027-01-16").typ).toBe("keine");
  });
  it("wer bewertet hat, wird nicht mehr gefragt", () => {
    expect(aktion(bsp("b-05")).typ).toBe("keine");
  });
  it("Sperrfrist: dieselbe Person nicht zweimal in 12 Monaten", () => {
    expect(naechsteAktion(bsp("b-01"), ALLE, K, HEUTE)).toMatchObject({ typ: "keine", grund: expect.stringContaining("Sperrfrist") });
    const spaet = { ...bsp("b-01"), abgeschlossenAm: "2027-03-01" };
    expect(naechsteAktion(spaet, ALLE, K, "2027-03-05").typ).toBe("mail");
  });
  it("Sperrfrist ignoriert Groß-/Kleinschreibung der Adresse", () => {
    const a = { ...basis, id: "a" };
    const b = { ...basis, id: "b", kunde: { name: "E", email: "ERIKA@example.org" }, anfragen: [{ datum: "2026-10-01", art: "mail" as const }] };
    expect(naechsteAktion(a, [a, b], K, HEUTE).typ).toBe("keine");
  });
});

describe("Heute fällig und Kennzahlen", () => {
  it("Liste für den Stichtag", () => {
    expect(faellig(ALLE, K, HEUTE).map((x) => `${x.abschluss.id}:${x.aktion.typ}`)).toEqual(["b-02:erinnerung", "b-03:persoenlich", "b-09:mail"]);
  });
  it("Kennzahlen", () => {
    const k = kennzahlen(ALLE);
    expect(k.abschluesse).toBe(9);
    expect(k.einwilligungsquote).toBeCloseTo(6 / 9);
    expect(k.bewertet).toBe(1);
    expect(k.gefragt).toBe(6);
  });
});

describe("Hilfen", () => {
  it("Monate addieren mit Monatsende", () => {
    expect(plusMonate("2026-01-31", 1)).toBe("2026-02-28");
    expect(plusMonate("2026-03-05", 12)).toBe("2027-03-05");
  });
  it("Google-Link", () => {
    expect(bewertungsLink("ABC 1")).toBe("https://search.google.com/local/writereview?placeid=ABC%201");
  });
});
