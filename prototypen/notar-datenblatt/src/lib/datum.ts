/** Datums-Helfer, alle Daten als "JJJJ-MM-TT", gerechnet in UTC. */
export type IsoDatum = string;
const TAG = 864e5;

function ms(d: IsoDatum): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) throw new Error(`Ungültiges Datum: ${d}`);
  const [j, m, t] = d.split("-").map(Number);
  return Date.UTC(j, m - 1, t);
}
const iso = (n: number): IsoDatum => new Date(n).toISOString().slice(0, 10);

export const plusTage = (d: IsoDatum, n: number) => iso(ms(d) + n * TAG);
export const tageZwischen = (a: IsoDatum, b: IsoDatum) => Math.round((ms(b) - ms(a)) / TAG);
export const imBereich = (d: IsoDatum, von: IsoDatum, bis: IsoDatum) => ms(d) >= ms(von) && ms(d) <= ms(bis);

export function deutsch(d: IsoDatum): string {
  const [j, m, t] = d.split("-");
  return `${t}.${m}.${j}`;
}
export function deutschKurz(d: IsoDatum): string {
  const [, m, t] = d.split("-");
  return `${t}.${m}.`;
}

/** Montag der Woche, in der `d` liegt. */
export function montag(d: IsoDatum): IsoDatum {
  const wt = (new Date(ms(d)).getUTCDay() + 6) % 7; // Mo=0 … So=6
  return plusTage(d, -wt);
}

/** ISO-Kalenderwoche (Woche mit dem ersten Donnerstag = KW 1). */
export function kalenderwoche(d: IsoDatum): number {
  const donnerstag = plusTage(montag(d), 3);
  const jahr = donnerstag.slice(0, 4);
  return Math.floor(tageZwischen(`${jahr}-01-01`, donnerstag) / 7) + 1;
}

export interface Woche {
  von: IsoDatum;
  bis: IsoDatum;
  kw: number;
  jahr: number;
}

export function woche(beliebigerTag: IsoDatum): Woche {
  const von = montag(beliebigerTag);
  const donnerstag = plusTage(von, 3);
  return { von, bis: plusTage(von, 6), kw: kalenderwoche(von), jahr: Number(donnerstag.slice(0, 4)) };
}

/** Die zuletzt vollständig abgeschlossene Woche vor `heute` (Bericht läuft montags für die Vorwoche). */
export function letzteAbgeschlosseneWoche(heute: IsoDatum): Woche {
  return woche(plusTage(montag(heute), -7));
}

export const DEMO_STICHTAG: IsoDatum = "2026-12-11";
export function stichtag(): IsoDatum {
  const w = process.env.STICHTAG;
  if (!w) return DEMO_STICHTAG;
  if (w === "heute") return new Date().toISOString().slice(0, 10);
  ms(w);
  return w;
}

/** a liegt am selben Tag wie b oder davor. */
export const istVorOderGleich = (a: IsoDatum, b: IsoDatum) => tageZwischen(a, b) >= 0;
