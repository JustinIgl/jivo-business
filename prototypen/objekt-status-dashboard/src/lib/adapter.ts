/**
 * CRM-Adapter: Das Dashboard kennt nur diese Schnittstelle. So kann später
 * statt onOffice auch Propstack, FLOWFACT oder ein CSV-Export angeschlossen werden.
 */
import type { Objekt } from "./typen";
import { BEISPIEL_OBJEKTE } from "./mock-daten";

export interface CrmAdapter {
  readonly name: string;
  listeObjekte(): Promise<Objekt[]>;
  holeObjekt(id: string): Promise<Objekt | undefined>;
}

/** Liefert erfundene Beispieldaten. Kein Netzwerkzugriff. */
export class MockOnOfficeAdapter implements CrmAdapter {
  readonly name = "Beispieldaten (Mock statt onOffice)";
  constructor(private readonly objekte: Objekt[] = BEISPIEL_OBJEKTE) {}
  async listeObjekte() {
    return structuredClone(this.objekte);
  }
  async holeObjekt(id: string) {
    const o = this.objekte.find((x) => x.id === id);
    return o ? structuredClone(o) : undefined;
  }
}

/**
 * Skizze für den Echtbetrieb – bewusst NICHT implementiert.
 * Benötigt: onOffice-API-Zugang (Token + Secret, nur mit passender Lizenz),
 * Lesezugriff auf Immobilien (Felder Energieausweis, Status, Betreuer),
 * Adressen (Eigentümer), Termine (Notar) und den Make-Datenspeicher der
 * HV-Nachforderung. Feldnamen müssen gegen die onOffice-API-Doku und die
 * Feldkonfiguration von BEG abgeglichen werden (Annahme, nicht geprüft).
 */
export class OnOfficeApiAdapter implements CrmAdapter {
  readonly name = "onOffice-API (nicht angebunden)";
  async listeObjekte(): Promise<Objekt[]> {
    throw new Error("onOffice-API ist im Prototyp nicht angebunden. Bitte MockOnOfficeAdapter verwenden.");
  }
  async holeObjekt(_id: string): Promise<Objekt | undefined> {
    throw new Error("onOffice-API ist im Prototyp nicht angebunden.");
  }
}

export function adapter(): CrmAdapter {
  return new MockOnOfficeAdapter();
}
