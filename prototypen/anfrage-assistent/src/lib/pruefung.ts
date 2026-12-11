/** Eingabeprüfung für die Schnittstelle (Make schickt die Formulardaten). */
import type { Anfrage } from "./typen";

const WUNSCH = ["sofort", "bald", "spaeter", "unklar"];
const QUELLE = ["webseite", "portal", "telefonnotiz"];

export function pruefeAnfrage(x: unknown): Anfrage | string {
  if (!x || typeof x !== "object") return "JSON-Objekt erwartet.";
  const b = x as Record<string, unknown>;
  for (const feld of ["name", "plz", "leistung", "beschreibung"]) {
    if (typeof b[feld] !== "string" || !(b[feld] as string).trim()) return `${feld} fehlt.`;
  }
  if (typeof b.email !== "string" && typeof b.telefon !== "string") return "email oder telefon ist Pflicht.";
  if ((b.beschreibung as string).length > 5000) return "beschreibung ist zu lang (max. 5000 Zeichen).";
  const angaben: Record<string, string> = {};
  if (b.angaben !== undefined) {
    if (typeof b.angaben !== "object" || b.angaben === null || Array.isArray(b.angaben)) return "angaben muss ein Objekt sein.";
    for (const [k, v] of Object.entries(b.angaben)) angaben[k] = String(v ?? "");
  }
  const wunsch = typeof b.wunsch === "string" && WUNSCH.includes(b.wunsch) ? b.wunsch : "unklar";
  const quelle = typeof b.quelle === "string" && QUELLE.includes(b.quelle) ? b.quelle : "webseite";
  const eingang = typeof b.eingang === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(b.eingang) ? b.eingang.slice(0, 16) : new Date().toISOString().slice(0, 16);
  return {
    id: typeof b.id === "string" ? b.id : `api-${Date.now()}`,
    eingang,
    quelle: quelle as Anfrage["quelle"],
    name: (b.name as string).trim(),
    email: typeof b.email === "string" ? b.email.trim() : "",
    telefon: typeof b.telefon === "string" ? b.telefon.trim() : undefined,
    plz: (b.plz as string).trim(),
    leistung: (b.leistung as string).trim(),
    beschreibung: b.beschreibung as string,
    angaben,
    fotos: typeof b.fotos === "number" && b.fotos >= 0 ? Math.floor(b.fotos) : 0,
    wunsch: wunsch as Anfrage["wunsch"],
    honigtopf: typeof b.honigtopf === "string" ? b.honigtopf : undefined,
  };
}
