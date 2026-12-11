import { describe, expect, it } from "vitest";
import { preisHinweis, umsatzsteuerHinweis } from "../lib/inhalte";

describe("Umsatzsteuer-Hinweis (Entscheidung Kleinunternehmer)", () => {
  it("offen → Platzhalter bleibt sichtbar", () => {
    expect(umsatzsteuerHinweis(null)).toContain("[Hinweis zur Umsatzsteuer");
  });
  it("Kleinunternehmer → § 19 UStG, keine Angabe „netto“", () => {
    const t = umsatzsteuerHinweis(true);
    expect(t).toContain("§ 19 UStG");
    expect(t).not.toContain("netto");
  });
  it("Regelbesteuerung → netto zzgl. USt", () => {
    expect(umsatzsteuerHinweis(false)).toContain("zzgl. gesetzlicher Umsatzsteuer");
  });
  it("Preis-Hinweis nennt weiter die Werkzeugkosten", () => {
    expect(preisHinweis).toContain("Laufende Kosten für Werkzeuge");
  });
});
