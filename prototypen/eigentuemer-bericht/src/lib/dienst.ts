/** Zusammenspiel: Kennzahlen → Einordnung → Bericht. Wird von Seite und API genutzt. */
import { erzeugeBericht } from "./bericht";
import { letzteAbgeschlosseneWoche, woche as wocheVon, type IsoDatum } from "./datum";
import { RegelFormulierer, type Formulierer } from "./einordnung";
import { berechneKennzahlen } from "./kennzahlen";
import { BEISPIEL_AKTIVITAETEN, BEISPIEL_OBJEKTE } from "./mock-daten";
import type { Aktivitaet, Objekt } from "./typen";

export async function erstelleWochenbericht(
  objekt: Objekt,
  aktivitaeten: Aktivitaet[],
  optionen: { heute: IsoDatum; wocheTag?: IsoDatum; persoenlicherSatz?: string; formulierer?: Formulierer },
) {
  const w = optionen.wocheTag ? wocheVon(optionen.wocheTag) : letzteAbgeschlosseneWoche(optionen.heute);
  const kennzahlen = berechneKennzahlen(objekt, aktivitaeten, w);
  const saetze = await (optionen.formulierer ?? new RegelFormulierer()).formuliere(kennzahlen);
  const bericht = erzeugeBericht({ objekt, kennzahlen, saetze, persoenlicherSatz: optionen.persoenlicherSatz, aktivitaeten });
  return { kennzahlen, bericht };
}

/** CRM-Adapter (wie in Prototyp 1): im Prototyp nur Beispieldaten. */
export interface CrmAdapter {
  readonly name: string;
  listeObjekte(): Promise<Objekt[]>;
  aktivitaeten(objektId: string): Promise<Aktivitaet[]>;
}

export class MockOnOfficeAdapter implements CrmAdapter {
  readonly name = "Beispieldaten (Mock statt onOffice)";
  async listeObjekte() {
    return structuredClone(BEISPIEL_OBJEKTE);
  }
  async aktivitaeten(objektId: string) {
    return structuredClone(BEISPIEL_AKTIVITAETEN[objektId] ?? []);
  }
}
