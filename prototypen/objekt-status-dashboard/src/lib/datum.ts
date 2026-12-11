/**
 * Datums-Helfer. Alle Daten sind ISO-Strings "JJJJ-MM-TT" und werden in UTC
 * gerechnet, damit Zeitzonen und Sommerzeit keine Rolle spielen.
 */
export type IsoDatum = string;

const TAG_MS = 24 * 60 * 60 * 1000;

function parse(d: IsoDatum): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) throw new Error(`Ungültiges Datum: ${d}`);
  const [j, m, t] = d.split("-").map(Number);
  return Date.UTC(j, m - 1, t);
}

function format(ms: number): IsoDatum {
  return new Date(ms).toISOString().slice(0, 10);
}

/** Tage von `von` bis `bis` (positiv, wenn `bis` später liegt). */
export function tageZwischen(von: IsoDatum, bis: IsoDatum): number {
  return Math.round((parse(bis) - parse(von)) / TAG_MS);
}

export function plusTage(d: IsoDatum, tage: number): IsoDatum {
  return format(parse(d) + tage * TAG_MS);
}

/** Addiert Kalendermonate; der Tag wird auf das Monatsende begrenzt (31.01. + 1 Monat = 28./29.02.). */
export function plusMonate(d: IsoDatum, monate: number): IsoDatum {
  const [j, m, t] = d.split("-").map(Number);
  const ziel = new Date(Date.UTC(j, m - 1 + monate, 1));
  const letzterTag = new Date(Date.UTC(ziel.getUTCFullYear(), ziel.getUTCMonth() + 1, 0)).getUTCDate();
  ziel.setUTCDate(Math.min(t, letzterTag));
  return format(ziel.getTime());
}

export function istVor(a: IsoDatum, b: IsoDatum): boolean {
  return parse(a) < parse(b);
}

/** 2026-12-11 → 11.12.2026 */
export function deutsch(d: IsoDatum): string {
  const [j, m, t] = d.split("-");
  return `${t}.${m}.${j}`;
}

/**
 * Stichtag für die Auswertung. Im Prototyp fest auf den Demo-Tag gesetzt,
 * damit die erfundenen Beispieldaten immer gleich aussehen.
 * Mit der Umgebungsvariable STICHTAG=JJJJ-MM-TT oder STICHTAG=heute änderbar.
 */
export const DEMO_STICHTAG: IsoDatum = "2026-12-11";

export function stichtag(): IsoDatum {
  const wert = process.env.STICHTAG;
  if (!wert) return DEMO_STICHTAG;
  if (wert === "heute") return new Date().toISOString().slice(0, 10);
  parse(wert);
  return wert;
}
