import { describe, expect, it } from "vitest";
import { fehlendePflichtangaben, klasseFuerKennwert, pflichtangabenRegel, pflichtangabenText, rechtsstandFuer } from "@/lib/regeln/pflichtangaben";
import type { Energieausweis } from "@/lib/typen";
import { HEUTE, objekt } from "./hilfe";

const ea = (teil: Partial<Energieausweis> = {}): Energieausweis => ({ ...objekt().energieausweis!, ...teil });

describe("§ 87 Pflichtangaben", () => {
  it("vollständiger Wohngebäude-Ausweis → nichts fehlt", () => {
    expect(fehlendePflichtangaben(ea(), "wohn")).toEqual([]);
  });
  it("Wohngebäude: Baujahr und Klasse sind Pflicht", () => {
    const fehlt = fehlendePflichtangaben(ea({ baujahr: undefined, effizienzklasse: undefined }), "wohn").map((f) => f.feld);
    expect(fehlt).toEqual(["baujahr", "klasse"]);
  });
  it("Nichtwohngebäude: Strom getrennt Pflicht, Baujahr/Klasse nicht", () => {
    const fehlt = fehlendePflichtangaben(ea({ baujahr: undefined, effizienzklasse: undefined }), "nichtwohn").map((f) => f.feld);
    expect(fehlt).toEqual(["strom"]);
  });
  it("leerer Energieträger zählt als fehlend", () => {
    expect(fehlendePflichtangaben(ea({ energietraeger: "  " }), "wohn")[0].feld).toBe("energietraeger");
  });
  it("Klassengrenzen", () => {
    expect([29, 30, 49.9, 50, 99, 100, 130, 249, 250, 400].map(klasseFuerKennwert)).toEqual(["A+", "A", "A", "B", "C", "D", "E", "G", "H", "H"]);
  });
  it("veröffentlichte Anzeige mit Lücke → rot", () => {
    const [b] = pflichtangabenRegel(objekt({ energieausweis: ea({ effizienzklasse: undefined }) }), HEUTE);
    expect(b.schwere).toBe("rot");
    expect(b.regel).toBe("PA-87");
  });
  it("noch nicht veröffentlicht → gelb", () => {
    const [b] = pflichtangabenRegel(objekt({ veroeffentlicht: false, energieausweis: ea({ baujahr: undefined }) }), HEUTE);
    expect(b.schwere).toBe("gelb");
  });
  it("Kennwert-Typ passt nicht zur Ausweisart", () => {
    const regeln = pflichtangabenRegel(objekt({ energieausweis: ea({ art: "verbrauch", kennwertTyp: "bedarf" }) }), HEUTE).map((b) => b.regel);
    expect(regeln).toContain("PA-TYP");
  });
  it("Klasse passt nicht zum Kennwert → gelb", () => {
    const [b] = pflichtangabenRegel(objekt({ energieausweis: ea({ endenergieKwh: 142, effizienzklasse: "B" }) }), HEUTE);
    expect(b.regel).toBe("PA-KL");
    expect(b.begruendung).toContain("Klasse E");
  });
  it("fehlende Provisionsangabe bei veröffentlichter Anzeige", () => {
    expect(pflichtangabenRegel(objekt({ provisionsangabe: "" }), HEUTE)[0].regel).toBe("PA-PROV");
  });
  it("reserviertes, nicht veröffentlichtes Objekt wird nicht geprüft", () => {
    expect(pflichtangabenRegel(objekt({ phase: "reserviert", veroeffentlicht: false, energieausweis: ea({ baujahr: undefined }) }), HEUTE)).toEqual([]);
  });
  it("erzeugt den Anzeigentext", () => {
    expect(pflichtangabenText(ea(), "wohn")).toBe(
      "Energieverbrauchsausweis, Endenergieverbrauch 110 kWh/(m²·a), wesentlicher Energieträger: Erdgas, Baujahr 1990, Energieeffizienzklasse D",
    );
  });
});

describe("§ 87 GModG ab 01.01.2027 (Ausweis ab Stichtag ausgestellt)", () => {
  const neu = (teil: Partial<Energieausweis> = {}) =>
    ea({ art: "bedarf", kennwertTyp: "bedarf", ausgestelltAm: "2027-01-15", gueltigBis: "2037-01-14", primaerenergieKwh: 95, ...teil });

  it("Stichtag entscheidet nach Ausstellungsdatum", () => {
    expect(rechtsstandFuer({ ausgestelltAm: "2026-12-31" })).toBe("alt");
    expect(rechtsstandFuer({ ausgestelltAm: "2027-01-01" })).toBe("neu");
  });
  it("Altausweis: Primärenergie wird nicht verlangt", () => {
    expect(fehlendePflichtangaben(ea({ primaerenergieKwh: undefined }), "wohn")).toEqual([]);
  });
  it("Neuausweis: Primärenergie ist Pflicht, Endenergie nicht mehr", () => {
    const fehlt = fehlendePflichtangaben(neu({ primaerenergieKwh: undefined, endenergieKwh: undefined }), "wohn").map((f) => f.feld);
    expect(fehlt).toEqual(["primaerenergie"]);
  });
  it("Neuausweis Nichtwohngebäude: Baujahr und Klasse jetzt Pflicht, Strom nicht mehr getrennt", () => {
    const fehlt = fehlendePflichtangaben(
      neu({ baujahr: undefined, effizienzklasse: undefined, endenergieStromKwh: undefined }),
      "nichtwohn",
    ).map((f) => f.feld);
    expect(fehlt).toEqual(["baujahr", "klasse"]);
  });
  it("Befund nennt die Rechtsgrundlage", () => {
    const [b] = pflichtangabenRegel(objekt({ energieausweis: neu({ primaerenergieKwh: undefined }) }), HEUTE);
    expect(b.regel).toBe("PA-87");
    expect(b.begruendung).toContain("ab 01.01.2027");
  });
  it("Anzeigentext enthält Ausstellungsdatum und Primärenergie", () => {
    expect(pflichtangabenText(neu({ effizienzklasse: "C", endenergieKwh: 90 }), "wohn")).toBe(
      "Energiebedarfsausweis, ausgestellt am 15.01.2027, Primärenergiebedarf 95 kWh/(m²·a), wesentlicher Energieträger: Erdgas, Baujahr 1990, Energieeffizienzklasse C",
    );
  });
  it("Verbrauchsausweis für Nichtwohngebäude ab 2027 → Hinweis PA-ART", () => {
    const o = objekt({ gebaeude: "nichtwohn", energieausweis: neu({ art: "verbrauch", kennwertTyp: "verbrauch" }) });
    expect(pflichtangabenRegel(o, HEUTE).map((b) => b.regel)).toContain("PA-ART");
  });
  it("Verbrauchsausweis mit Primärenergie → nur Info zur offenen Rechtslage", () => {
    const o = objekt({ energieausweis: neu({ art: "verbrauch", kennwertTyp: "verbrauch", endenergieKwh: 110, effizienzklasse: "D" }) });
    const befunde = pflichtangabenRegel(o, HEUTE);
    expect(befunde.map((b) => [b.regel, b.schwere])).toEqual([["PA-PE", "info"]]);
  });
  it("Nichtwohngebäude ab 2027: Klasse A+ gibt es nicht", () => {
    const o = objekt({ gebaeude: "nichtwohn", energieausweis: neu({ effizienzklasse: "A+" }) });
    expect(pflichtangabenRegel(o, HEUTE).map((b) => b.regel)).toContain("PA-KL");
  });
  it("Altausweis Nichtwohngebäude bleibt bei altem Recht (Strom getrennt)", () => {
    const fehlt = fehlendePflichtangaben(ea({ endenergieStromKwh: undefined }), "nichtwohn").map((f) => f.feld);
    expect(fehlt).toEqual(["strom"]);
  });
});
