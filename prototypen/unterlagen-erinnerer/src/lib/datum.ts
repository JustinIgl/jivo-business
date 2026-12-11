/** Datums-Helfer, alle Daten als "JJJJ-MM-TT", gerechnet in UTC. */
export type IsoDatum = string;
const TAG = 864e5;

function ms(d: IsoDatum): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) throw new Error(`Ungültiges Datum: ${d}`);
  const [j, m, t] = d.split("-").map(Number);
  const n = Date.UTC(j, m - 1, t);
  if (new Date(n).getUTCDate() !== t) throw new Error(`Ungültiges Datum: ${d}`);
  return n;
}
const iso = (n: number): IsoDatum => new Date(n).toISOString().slice(0, 10);

export const istDatum = (d: unknown): d is IsoDatum => {
  if (typeof d !== "string") return false;
  try {
    ms(d);
    return true;
  } catch {
    return false;
  }
};
export const plusTage = (d: IsoDatum, n: number) => iso(ms(d) + n * TAG);
export const tageZwischen = (a: IsoDatum, b: IsoDatum) => Math.round((ms(b) - ms(a)) / TAG);
/** Wochentag 0 = Montag … 6 = Sonntag */
export const wochentag = (d: IsoDatum) => (new Date(ms(d)).getUTCDay() + 6) % 7;
export const istWochenende = (d: IsoDatum) => wochentag(d) >= 5;
/** Nächster Werktag (Mo–Fr) ab `d` einschließlich. Feiertage bewusst nicht berücksichtigt (Prototyp). */
export function naechsterWerktag(d: IsoDatum): IsoDatum {
  let x = d;
  while (istWochenende(x)) x = plusTage(x, 1);
  return x;
}

export function deutsch(d: IsoDatum): string {
  const [j, m, t] = d.split("-");
  return `${t}.${m}.${j}`;
}

/** Demo-Stichtag mitten in der Einkommensteuer-Saison (Anschreiben gehen im Januar raus). */
export const DEMO_STICHTAG: IsoDatum = "2027-02-15";
export function stichtag(): IsoDatum {
  const w = process.env.STICHTAG;
  if (!w) return DEMO_STICHTAG;
  if (w === "heute") return new Date().toISOString().slice(0, 10);
  ms(w);
  return w;
}
