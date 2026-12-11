import { describe, expect, it } from "vitest";
import { KONFIGURATION as K } from "@/lib/konfiguration";
import { kennzahlen } from "@/lib/kennzahlen";
import { BEISPIEL_ANGEBOTE } from "@/lib/mock-daten";
import { naechsterSchritt } from "@/lib/plan";
import { entwurf } from "@/lib/texte";
import type { Angebot } from "@/lib/typen";

const HEUTE = "2026-12-11";
const bsp = (id: string) => BEISPIEL_ANGEBOTE.find((a) => a.id === id)!;
const entwurfFuer = (a: Angebot) => {
  const s = naechsterSchritt(a, K, HEUTE);
  if (s.typ === "keiner") throw new Error("kein Schritt");
  return entwurf(a, s, K);
};

describe("Entwürfe", () => {
  it("Stufe 3: letzte Mail mit Wunschtermin und Abmeldesatz", () => {
    const e = entwurfFuer(bsp("ang-03"));
    expect(e.art).toBe("mail");
    expect(e.text).toContain("Guten Tag Frau Probe,");
    expect(e.text).toContain("ein letztes Mal zu unserem Angebot AN-2026-287");
    expect(e.text).toContain("01.03.2027");
    expect(e.text).toContain("dann melden wir uns nicht mehr");
  });
  it("Anruf-Leitfaden für große Angebote", () => {
    const e = entwurfFuer(bsp("ang-01"));
    expect(e.art).toBe("anruf");
    expect(e.betreff).toContain("0170");
    expect(e.text).toContain("28.400 €");
    expect(e.text).toContain("Leitfaden");
  });
  it("Gültigkeits-Mail nennt das Ablaufdatum", () => {
    const e = entwurfFuer(bsp("ang-06"));
    expect(e.betreff).toContain("14.12.2026");
  });
  it("Abschließen erzeugt nur eine interne Notiz", () => {
    const e = entwurfFuer(bsp("ang-09"));
    expect(e.art).toBe("notiz");
    expect(e.text).toContain("keine weitere Nachricht");
  });
  it("ohne Anrede: voller Name", () => {
    const a: Angebot = { ...bsp("ang-04"), kunde: { name: "Erika Beispiel" } };
    expect(entwurfFuer(a).text).toContain("Guten Tag Erika Beispiel,");
  });
});

describe("Kennzahlen", () => {
  const k = kennzahlen(BEISPIEL_ANGEBOTE, HEUTE);
  it("offene Angebote", () => {
    expect(k.offenAnzahl).toBe(9);
    expect(k.offenSumme).toBe(28400 + 14900 + 19800 + 480 + 3200 + 6750 + 5100 + 9300 + 7400);
  });
  it("Quote nach Anzahl und Wert", () => {
    expect(k.entschieden).toBe(9);
    expect(k.angenommen).toBe(4);
    expect(k.quoteAnzahl).toBeCloseTo(4 / 9);
    expect(k.quoteWert).toBeCloseTo((12300 + 4200 + 22000 + 2900) / (12300 + 4200 + 8800 + 22000 + 3100 + 15600 + 2900 + 6400 + 11200));
  });
  it("Vergleich mit/ohne Nachfassen", () => {
    expect(k.quoteMitNachfassen).toBeCloseTo(3 / 5);
    expect(k.quoteOhneNachfassen).toBeCloseTo(1 / 4);
  });
  it("Absagegründe", () => {
    expect(k.gruende.keine_rueckmeldung).toBe(2);
    expect(k.gruende.preis).toBe(1);
  });
  it("Zeitraum begrenzt die Auswertung", () => {
    expect(kennzahlen(BEISPIEL_ANGEBOTE, HEUTE, 10).entschieden).toBe(1);
    expect(kennzahlen([], HEUTE).quoteMitNachfassen).toBeNull();
  });
});
