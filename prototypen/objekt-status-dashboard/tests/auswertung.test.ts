import { describe, expect, it } from "vitest";
import { MockOnOfficeAdapter } from "@/lib/adapter";
import { fristenliste, werteAlleAus, werteAus } from "@/lib/auswertung";
import { unterlagenRegel } from "@/lib/regeln/unterlagen";
import { HEUTE, objekt } from "./hilfe";

describe("Unterlagen", () => {
  it("ETW braucht WEG-Unterlagen; fehlende vor dem Notar → rot", () => {
    const o = objekt({ objektart: "ETW", phase: "notar", unterlagen: [{ typ: "grundbuchauszug", status: "vorhanden" }] });
    const [b] = unterlagenRegel(o, HEUTE);
    expect(b.schwere).toBe("rot");
    expect(b.begruendung).toContain("Teilungserklärung");
    expect(b.naechsterSchritt).toContain("Hausverwaltung");
  });
  it("angeforderte Unterlagen mit laufender HV-Anfrage werden nicht doppelt gemeldet", () => {
    const o = objekt({
      unterlagen: [...objekt().unterlagen.filter((u) => u.typ !== "flurkarte"), { typ: "flurkarte", status: "angefordert" }],
      hvAnfragen: [{ id: "x", verwaltung: "V", telefon: "0", angefordertAm: HEUTE, unterlagen: ["flurkarte"], erinnerungen: [] }],
    });
    expect(unterlagenRegel(o, HEUTE)).toEqual([]);
  });
});

describe("Ampeln und Übersicht", () => {
  it("sauberes Objekt ist überall grün oder grau", () => {
    const a = werteAus(objekt(), HEUTE);
    expect(a.befunde).toEqual([]);
    expect(a.gesamt).toBe("gruen");
    expect(a.ampeln.finanzierung).toBe("grau");
  });
  it("rote Befunde machen den Bereich und das Objekt rot", () => {
    const a = werteAus(objekt({ energieausweisStatus: "fehlt", energieausweis: undefined }), HEUTE);
    expect(a.ampeln.pflichtangaben).toBe("rot");
    expect(a.gesamt).toBe("rot");
  });

  it("Beispieldaten ergeben die erwarteten Ampeln", async () => {
    const objekte = await new MockOnOfficeAdapter().listeObjekte();
    const ergebnis = Object.fromEntries(werteAlleAus(objekte, HEUTE).map((a) => [a.objekt.id, a.gesamt]));
    expect(ergebnis).toEqual({
      "obj-01": "gelb", // HV-Erinnerung fällig
      "obj-02": "rot", // Effizienzklasse fehlt in Anzeige
      "obj-03": "rot", // Notarfrist, Grundbuch, HV, Finanzierung
      "obj-04": "gelb", // Energieausweis läuft ab
      "obj-05": "rot", // Strom-Kennwert fehlt (Nichtwohngebäude)
      "obj-06": "gruen", // Aufnahme, alles im Plan
      "obj-07": "gelb", // Kennwert-Typ, Klasse, Baulastenauskunft
      "obj-08": "gruen",
      "obj-09": "gruen", // Baudenkmal
      "obj-10": "grau", // abgeschlossen
    });
  });

  it("Übersicht sortiert rot vor gelb vor grün", async () => {
    const liste = werteAlleAus(await new MockOnOfficeAdapter().listeObjekte(), HEUTE).map((a) => a.gesamt);
    expect(liste.indexOf("gelb")).toBeGreaterThan(liste.lastIndexOf("rot"));
    expect(liste.indexOf("gruen")).toBeGreaterThan(liste.lastIndexOf("gelb"));
  });

  it("Fristenliste ist nach Datum sortiert und enthält Info nur im Horizont", async () => {
    const aus = werteAlleAus(await new MockOnOfficeAdapter().listeObjekte(), HEUTE);
    const fristen = fristenliste(aus, HEUTE);
    const daten = fristen.map((f) => f.frist!);
    expect([...daten].sort()).toEqual(daten);
    expect(fristen.filter((f) => f.schwere === "info").every((f) => f.frist! <= "2027-01-01")).toBe(true);
    expect(fristen.length).toBeGreaterThan(3);
  });
});

describe("Mock-Adapter", () => {
  it("gibt Kopien zurück, damit die Beispieldaten nicht verändert werden", async () => {
    const a = new MockOnOfficeAdapter();
    const o = (await a.holeObjekt("obj-01"))!;
    o.titel = "geändert";
    expect((await a.holeObjekt("obj-01"))!.titel).not.toBe("geändert");
  });
  it("enthält nur als erfunden gekennzeichnete Orte", async () => {
    const objekte = await new MockOnOfficeAdapter().listeObjekte();
    expect(objekte.every((o) => o.ort.includes("erfunden"))).toBe(true);
  });
});
