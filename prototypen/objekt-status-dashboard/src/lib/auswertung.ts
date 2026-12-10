import type { IsoDatum } from "./datum";
import { energieausweisRegel, finanzierungRegel, grundbuchRegel, notarRegel } from "./regeln/fristen";
import { hvEskalationRegel } from "./regeln/hv-eskalation";
import { pflichtangabenRegel } from "./regeln/pflichtangaben";
import { unterlagenRegel } from "./regeln/unterlagen";
import { vermarktungRegel } from "./regeln/vermarktung";
import { BEREICHE, type Ampel, type Befund, type Bereich, type Objekt, type Schwere } from "./typen";

type Regel = (o: Objekt, heute: IsoDatum) => Befund[];

export const ALLE_REGELN: Regel[] = [
  unterlagenRegel,
  hvEskalationRegel,
  grundbuchRegel,
  energieausweisRegel,
  pflichtangabenRegel,
  vermarktungRegel,
  finanzierungRegel,
  notarRegel,
];

const RANG: Record<Schwere, number> = { rot: 0, gelb: 1, info: 2 };

export function sortiereBefunde(befunde: Befund[]): Befund[] {
  return [...befunde].sort((a, b) => {
    const s = RANG[a.schwere] - RANG[b.schwere];
    if (s !== 0) return s;
    if (a.frist && b.frist) return a.frist.localeCompare(b.frist);
    if (a.frist) return -1;
    if (b.frist) return 1;
    return 0;
  });
}

export function befundeFuer(o: Objekt, heute: IsoDatum): Befund[] {
  return sortiereBefunde(ALLE_REGELN.flatMap((r) => r(o, heute)));
}

/** Ist der Bereich in der aktuellen Phase überhaupt relevant? Sonst Ampel grau. */
export function bereichRelevant(o: Objekt, b: Bereich): boolean {
  switch (b) {
    case "unterlagen":
      return o.phase !== "abgeschlossen";
    case "pflichtangaben":
      return o.phase !== "abgeschlossen" && (o.veroeffentlicht || o.phase === "vermarktung");
    case "vermarktung":
      return o.phase === "vermarktung";
    case "finanzierung":
    case "notar":
      return o.phase === "reserviert" || o.phase === "notar";
  }
}

export function ampeln(o: Objekt, befunde: Befund[]): Record<Bereich, Ampel> {
  const ergebnis = {} as Record<Bereich, Ampel>;
  for (const { id } of BEREICHE) {
    const eigene = befunde.filter((b) => b.bereich === id);
    if (eigene.some((b) => b.schwere === "rot")) ergebnis[id] = "rot";
    else if (eigene.some((b) => b.schwere === "gelb")) ergebnis[id] = "gelb";
    else ergebnis[id] = bereichRelevant(o, id) ? "gruen" : "grau";
  }
  return ergebnis;
}

export interface ObjektAuswertung {
  objekt: Objekt;
  befunde: Befund[];
  ampeln: Record<Bereich, Ampel>;
  gesamt: Ampel;
  /** Wichtigster offener Punkt für die Übersicht */
  naechsterSchritt?: string;
}

export function werteAus(o: Objekt, heute: IsoDatum): ObjektAuswertung {
  const befunde = befundeFuer(o, heute);
  const a = ampeln(o, befunde);
  const werte = Object.values(a);
  const gesamt: Ampel = werte.includes("rot") ? "rot" : werte.includes("gelb") ? "gelb" : o.phase === "abgeschlossen" ? "grau" : "gruen";
  const wichtig = befunde.find((b) => b.schwere !== "info") ?? befunde[0];
  return { objekt: o, befunde, ampeln: a, gesamt, naechsterSchritt: wichtig?.naechsterSchritt };
}

/** Übersicht: rote Objekte zuerst, dann gelbe, dann grüne. */
export function werteAlleAus(objekte: Objekt[], heute: IsoDatum): ObjektAuswertung[] {
  const rang: Record<Ampel, number> = { rot: 0, gelb: 1, gruen: 2, grau: 3 };
  return objekte
    .map((o) => werteAus(o, heute))
    .sort((a, b) => rang[a.gesamt] - rang[b.gesamt] || a.objekt.objektNr.localeCompare(b.objekt.objektNr));
}

/** Fristenliste über alle Objekte: alles mit Datum, rot/gelb immer, Info nur innerhalb von 21 Tagen. */
export function fristenliste(auswertungen: ObjektAuswertung[], heute: IsoDatum, horizontTage = 21): (Befund & { objekt: Objekt })[] {
  const grenze = new Date(Date.parse(heute) + horizontTage * 864e5).toISOString().slice(0, 10);
  return auswertungen
    .flatMap((a) => a.befunde.map((b) => ({ ...b, objekt: a.objekt })))
    .filter((b) => b.frist && (b.schwere !== "info" || b.frist <= grenze))
    .sort((a, b) => a.frist!.localeCompare(b.frist!) || RANG[a.schwere] - RANG[b.schwere]);
}
