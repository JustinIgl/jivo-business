import type { Objekt } from "@/lib/typen";

/** Minimal gültiges Objekt für Tests; Felder per Überschreibung anpassen. */
export function objekt(teil: Partial<Objekt> = {}): Objekt {
  return {
    id: "t-1",
    objektNr: "TEST-1",
    titel: "Testobjekt",
    ort: "Teststadt",
    objektart: "EFH",
    gebaeude: "wohn",
    phase: "vermarktung",
    betreuer: "XY",
    eigentuemer: "Test Person",
    veroeffentlicht: true,
    energieausweisStatus: "liegt_vor",
    energieausweis: {
      art: "verbrauch", kennwertTyp: "verbrauch", endenergieKwh: 110, energietraeger: "Erdgas",
      baujahr: 1990, effizienzklasse: "D", ausgestelltAm: "2020-01-01", gueltigBis: "2030-01-01",
    },
    provisionsangabe: "3,57 %",
    unterlagen: [
      { typ: "grundbuchauszug", status: "vorhanden", stand: "2026-12-01" },
      { typ: "flurkarte", status: "vorhanden" },
      { typ: "grundriss", status: "vorhanden" },
      { typ: "wohnflaechenberechnung", status: "vorhanden" },
      { typ: "baulastenauskunft", status: "vorhanden" },
    ],
    hvAnfragen: [],
    vermarktung: { onlineSeit: "2026-12-01", anfragen30Tage: 10, besichtigungen30Tage: 2 },
    ...teil,
  };
}

export const HEUTE = "2026-12-11";
