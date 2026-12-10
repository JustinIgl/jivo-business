import { describe, expect, it } from "vitest";
import { woche } from "@/lib/datum";
import { berechneKennzahlen, zaehleThemen } from "@/lib/kennzahlen";
import { BEISPIEL_AKTIVITAETEN, BEISPIEL_OBJEKTE } from "@/lib/mock-daten";

const KW49 = woche("2026-12-02");
const obj = (id: string) => BEISPIEL_OBJEKTE.find((o) => o.id === id)!;

describe("Kennzahlen", () => {
  it("zählt Woche, Vorwoche und seit Start", () => {
    const k = berechneKennzahlen(obj("obj-01"), BEISPIEL_AKTIVITAETEN["obj-01"], KW49);
    expect(k.dieseWoche).toEqual({ anfragen: 6, exposes: 6, besichtigungen: 2, angebote: 1 });
    expect(k.vorwoche).toEqual({ anfragen: 4, exposes: 4, besichtigungen: 1, angebote: 0 });
    expect(k.seitStart.anfragen).toBe(16);
    expect(k.tageOnline).toBe(35);
  });
  it("abgesagte und geplante Besichtigungen zählen nicht als durchgeführt", () => {
    const k = berechneKennzahlen(obj("obj-01"), BEISPIEL_AKTIVITAETEN["obj-01"], KW49);
    expect(k.dieseWoche.besichtigungen).toBe(2);
    expect(k.geplanteBesichtigungen).toBe(2);
  });
  it("Kanäle nach Häufigkeit", () => {
    const k = berechneKennzahlen(obj("obj-01"), BEISPIEL_AKTIVITAETEN["obj-01"], KW49);
    expect(k.kanaele[0]).toEqual({ kanal: "ImmoScout24", anzahl: 4 });
    expect(k.kanaele.reduce((s, c) => s + c.anzahl, 0)).toBe(6);
  });
  it("Feedback nur aus der Berichtswoche", () => {
    const k = berechneKennzahlen(obj("obj-01"), BEISPIEL_AKTIVITAETEN["obj-01"], KW49);
    expect(k.feedback).toMatchObject({ anzahl: 2, positiv: 2, neutral: 0, negativ: 0 });
    expect(k.feedback.bedenken[0]).toEqual({ thema: "Hausgeld", anzahl: 2 });
  });
  it("neues Objekt: Tage online ab Start", () => {
    const k = berechneKennzahlen(obj("obj-03"), BEISPIEL_AKTIVITAETEN["obj-03"], KW49);
    expect(k.tageOnline).toBe(4);
    expect(k.vorwoche.anfragen).toBe(0);
  });
  it("Themen werden unabhängig von Groß-/Kleinschreibung zusammengefasst", () => {
    expect(zaehleThemen([["Balkon", "lage"], ["balkon "], ["Lage", ""]])).toEqual([
      { thema: "Balkon", anzahl: 2 },
      { thema: "lage", anzahl: 2 },
    ]);
  });
  it("Kennzahlen enthalten keine Personendaten", () => {
    const k = berechneKennzahlen(obj("obj-01"), BEISPIEL_AKTIVITAETEN["obj-01"], KW49);
    const json = JSON.stringify(k);
    expect(json).not.toMatch(/@|Winterberg|Sommerfeld|Finanzierung bis Freitag/);
  });
});
