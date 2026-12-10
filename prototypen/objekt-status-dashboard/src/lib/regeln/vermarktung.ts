import { deutsch, tageZwischen, type IsoDatum } from "../datum";
import type { Befund, Objekt } from "../typen";

/** Ab wann ein Objekt als „lange online“ gilt und wie viele Anfragen in 30 Tagen zu wenig sind. */
export const LANGE_ONLINE_TAGE = 60;
export const WENIG_ANFRAGEN = 3;

export function vermarktungRegel(o: Objekt, heute: IsoDatum): Befund[] {
  if (o.phase !== "vermarktung") return [];
  if (!o.veroeffentlicht) {
    return [
      {
        regel: "VM-ONLINE",
        objektId: o.id,
        bereich: "vermarktung",
        schwere: "info",
        titel: "Noch nicht veröffentlicht",
        begruendung: "Objekt ist in der Vermarktung, aber nicht online.",
        naechsterSchritt: "Pflichtangaben prüfen, dann Anzeige freischalten.",
      },
    ];
  }
  const v = o.vermarktung;
  if (v?.onlineSeit) {
    const tage = tageZwischen(v.onlineSeit, heute);
    if (tage >= LANGE_ONLINE_TAGE && v.anfragen30Tage < WENIG_ANFRAGEN) {
      return [
        {
          regel: "VM-NACHFRAGE",
          objektId: o.id,
          bereich: "vermarktung",
          schwere: "gelb",
          titel: "Wenig Nachfrage",
          begruendung: `Seit ${deutsch(v.onlineSeit)} online (${tage} Tage), nur ${v.anfragen30Tage} Anfragen in 30 Tagen.`,
          naechsterSchritt: "Preis, Bilder und Exposé-Text mit dem Eigentümer besprechen.",
        },
      ];
    }
  }
  return [];
}
