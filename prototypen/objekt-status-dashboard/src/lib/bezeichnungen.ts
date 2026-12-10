import type { Objektphase, UnterlagenTyp } from "./typen";

export const UNTERLAGEN_NAME: Record<UnterlagenTyp, string> = {
  grundbuchauszug: "Grundbuchauszug",
  flurkarte: "Flurkarte",
  grundriss: "Grundrisse",
  wohnflaechenberechnung: "Wohnflächenberechnung",
  baulastenauskunft: "Baulastenauskunft",
  teilungserklaerung: "Teilungserklärung",
  weg_protokolle: "WEG-Protokolle (3 Jahre)",
  wirtschaftsplan: "Wirtschaftsplan",
  hausgeldabrechnung: "Hausgeldabrechnung",
  energieausweis: "Energieausweis",
};

export const PHASE_NAME: Record<Objektphase, string> = {
  aufnahme: "Aufnahme",
  vermarktung: "Vermarktung",
  reserviert: "Reserviert",
  notar: "Beim Notar",
  abgeschlossen: "Abgeschlossen",
};

export function liste(namen: string[]): string {
  if (namen.length <= 1) return namen.join("");
  return `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}`;
}
