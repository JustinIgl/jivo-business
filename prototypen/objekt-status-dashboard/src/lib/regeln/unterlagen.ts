/** Welche Unterlagen fehlen je Objektart (Energieausweis prüft die Fristen-Regel). */
import { UNTERLAGEN_NAME, liste } from "../bezeichnungen";
import type { IsoDatum } from "../datum";
import type { Befund, Objekt, Objektart, UnterlagenTyp } from "../typen";

export const PFLICHT_UNTERLAGEN: Record<Objektart, UnterlagenTyp[]> = {
  ETW: ["grundbuchauszug", "grundriss", "wohnflaechenberechnung", "teilungserklaerung", "weg_protokolle", "wirtschaftsplan", "hausgeldabrechnung"],
  EFH: ["grundbuchauszug", "flurkarte", "grundriss", "wohnflaechenberechnung", "baulastenauskunft"],
  ZFH: ["grundbuchauszug", "flurkarte", "grundriss", "wohnflaechenberechnung", "baulastenauskunft"],
  MFH: ["grundbuchauszug", "flurkarte", "grundriss", "wohnflaechenberechnung", "baulastenauskunft"],
  Gewerbe: ["grundbuchauszug", "flurkarte", "grundriss", "baulastenauskunft"],
};

export function offeneUnterlagen(o: Objekt): { fehlt: UnterlagenTyp[]; angefordert: UnterlagenTyp[] } {
  const fehlt: UnterlagenTyp[] = [];
  const angefordert: UnterlagenTyp[] = [];
  for (const typ of PFLICHT_UNTERLAGEN[o.objektart]) {
    const u = o.unterlagen.find((x) => x.typ === typ);
    if (!u || u.status === "fehlt") fehlt.push(typ);
    else if (u.status === "angefordert") angefordert.push(typ);
  }
  return { fehlt, angefordert };
}

export function unterlagenRegel(o: Objekt, _heute: IsoDatum): Befund[] {
  if (o.phase === "abgeschlossen") return [];
  const { fehlt, angefordert } = offeneUnterlagen(o);
  const befunde: Befund[] = [];
  const kurzVorNotar = o.phase === "reserviert" || o.phase === "notar";

  if (fehlt.length > 0) {
    befunde.push({
      regel: "UL-FEHLT",
      objektId: o.id,
      bereich: "unterlagen",
      schwere: kurzVorNotar ? "rot" : o.phase === "aufnahme" ? "info" : "gelb",
      titel: `${fehlt.length} Unterlage${fehlt.length > 1 ? "n fehlen" : " fehlt"}`,
      begruendung: `${liste(fehlt.map((t) => UNTERLAGEN_NAME[t]))}.`,
      naechsterSchritt:
        o.objektart === "ETW" && fehlt.some((t) => ["teilungserklaerung", "weg_protokolle", "wirtschaftsplan", "hausgeldabrechnung"].includes(t))
          ? "WEG-Unterlagen per Nachforderung bei der Hausverwaltung anfordern (bestehendes Make-Szenario)."
          : "Beim Eigentümer bzw. bei der zuständigen Stelle anfordern.",
    });
  }

  // Angeforderte Unterlagen ohne laufende HV-Anfrage (z. B. beim Amt angefordert)
  const inHvAnfrage = new Set(o.hvAnfragen.filter((a) => !a.beantwortetAm).flatMap((a) => a.unterlagen));
  const ohneVerfolgung = angefordert.filter((t) => !inHvAnfrage.has(t));
  if (ohneVerfolgung.length > 0) {
    befunde.push({
      regel: "UL-ANGEF",
      objektId: o.id,
      bereich: "unterlagen",
      schwere: kurzVorNotar ? "gelb" : "info",
      titel: "Angeforderte Unterlagen ohne Wiedervorlage",
      begruendung: `${liste(ohneVerfolgung.map((t) => UNTERLAGEN_NAME[t]))} angefordert, aber keine Frist hinterlegt.`,
      naechsterSchritt: "Wiedervorlage im CRM setzen oder Eingang prüfen.",
    });
  }
  return befunde;
}
