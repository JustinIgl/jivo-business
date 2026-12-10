import { describe, expect, it } from "vitest";
import { fehlendePflichtangaben, klasseFuerKennwert, pflichtangabenRegel, pflichtangabenText } from "@/lib/regeln/pflichtangaben";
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
