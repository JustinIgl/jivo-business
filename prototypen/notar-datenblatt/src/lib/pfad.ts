/** Lesen/Schreiben verschachtelter Werte über einen Pfad wie "kaeufer.0.anschrift.ort" (unveränderlich). */
export function lies(obj: unknown, pfad: string): unknown {
  return pfad.split(".").reduce<unknown>((o, k) => (o == null ? undefined : (o as Record<string, unknown>)[k]), obj);
}

export function setze<T>(obj: T, pfad: string, wert: unknown): T {
  const kopie = structuredClone(obj);
  const teile = pfad.split(".");
  let ziel = kopie as unknown as Record<string, unknown>;
  for (const k of teile.slice(0, -1)) ziel = ziel[k] as Record<string, unknown>;
  ziel[teile[teile.length - 1]] = wert;
  return kopie;
}
