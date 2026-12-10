/**
 * Prüfung der steuerlichen Identifikationsnummer (11 Ziffern).
 * Prüfziffer nach ISO 7064 MOD 11,10; dazu die Ziffernregeln des BZSt:
 * erste Ziffer ≠ 0, in den ersten 10 Ziffern kommt genau eine Ziffer
 * doppelt oder dreifach vor (dreifach nicht direkt hintereinander).
 * Erkennt Tippfehler – nicht, ob die Nummer wirklich vergeben ist.
 */
export function pruefzifferSteuerId(erste10: string): number {
  let produkt = 10;
  for (const z of erste10) {
    let summe = (Number(z) + produkt) % 10;
    if (summe === 0) summe = 10;
    produkt = (summe * 2) % 11;
  }
  const p = 11 - produkt;
  return p === 10 ? 0 : p;
}

export type SteuerIdErgebnis = { gueltig: true } | { gueltig: false; grund: string };

export function pruefeSteuerId(eingabe: string): SteuerIdErgebnis {
  const id = eingabe.replace(/\s/g, "");
  if (!/^\d{11}$/.test(id)) return { gueltig: false, grund: "muss aus genau 11 Ziffern bestehen" };
  if (id[0] === "0") return { gueltig: false, grund: "darf nicht mit 0 beginnen" };
  const erste10 = id.slice(0, 10);
  const anzahl = new Map<string, number>();
  for (const z of erste10) anzahl.set(z, (anzahl.get(z) ?? 0) + 1);
  const mehrfach = [...anzahl.entries()].filter(([, n]) => n > 1);
  if (mehrfach.length !== 1 || mehrfach[0][1] > 3) return { gueltig: false, grund: "Ziffernfolge ist nicht zulässig" };
  if (mehrfach[0][1] === 3 && erste10.includes(mehrfach[0][0].repeat(3))) return { gueltig: false, grund: "Ziffernfolge ist nicht zulässig" };
  if (pruefzifferSteuerId(erste10) !== Number(id[10])) return { gueltig: false, grund: "Prüfziffer stimmt nicht (Tippfehler?)" };
  return { gueltig: true };
}
