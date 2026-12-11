/**
 * Import aus dem CSV-Export der vorhandenen Handwerker- oder Rechnungssoftware.
 * Deutsches Format: Semikolon, Dezimalkomma, TT.MM.JJJJ. Spaltennamen werden tolerant erkannt,
 * damit der Export der meisten Programme ohne Umbau passt.
 */
import type { IsoDatum } from "./datum";
import { istDatum } from "./datum";
import type { Angebot, Status } from "./typen";

const SPALTEN: Record<string, string[]> = {
  nummer: ["angebotsnr", "angebotsnummer", "nr", "belegnr", "nummer"],
  kunde: ["kunde", "kundenname", "name"],
  email: ["e-mail", "email", "mail"],
  telefon: ["telefon", "tel", "telefonnummer"],
  titel: ["betreff", "titel", "bezeichnung", "projekt"],
  betrag: ["netto", "betrag netto", "summe netto", "nettobetrag", "betrag"],
  datum: ["datum", "angebotsdatum", "versendet", "erstellt"],
  gueltig: ["gültig bis", "gueltig bis", "gültigkeit"],
  status: ["status"],
  stufe: ["nachfass-stufe", "nachfassstufe"],
  letzter: ["letzter kontakt"],
};

function zerlegeZeile(z: string): string[] {
  const felder: string[] = [];
  let feld = "";
  let inAnf = false;
  for (let i = 0; i < z.length; i++) {
    const c = z[i];
    if (c === '"') {
      if (inAnf && z[i + 1] === '"') {
        feld += '"';
        i++;
      } else inAnf = !inAnf;
    } else if (c === ";" && !inAnf) {
      felder.push(feld);
      feld = "";
    } else feld += c;
  }
  felder.push(feld);
  return felder.map((f) => f.trim());
}

export function deutscheZahl(s: string): number {
  const t = s.replace(/[€\s]/g, "").replace(/\./g, "").replace(",", ".");
  const n = Number(t);
  if (!Number.isFinite(n)) throw new Error(`Keine Zahl: "${s}"`);
  return n;
}

export function deutschesDatum(s: string): IsoDatum {
  const m = s.trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{2}|\d{4})$/);
  if (!m) throw new Error(`Kein Datum: "${s}"`);
  const jahr = m[3].length === 2 ? `20${m[3]}` : m[3];
  const d = `${jahr}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  if (!istDatum(d)) throw new Error(`Kein Datum: "${s}"`);
  return d;
}

function status(s: string): Status {
  const t = s.toLowerCase();
  if (/(angenommen|beauftragt|auftrag|gewonnen)/.test(t)) return "angenommen";
  if (/(abgelehnt|verloren|storniert)/.test(t)) return "abgelehnt";
  return "offen";
}

export interface ImportErgebnis {
  angebote: Angebot[];
  fehler: string[];
}

export function importiereCsv(text: string, verantwortlich = "Büro"): ImportErgebnis {
  const zeilen = text.replace(/^﻿/, "").split(/\r?\n/).filter((z) => z.trim() !== "");
  if (zeilen.length === 0) return { angebote: [], fehler: ["Datei ist leer."] };
  const kopf = zerlegeZeile(zeilen[0]).map((k) => k.toLowerCase());
  const index: Record<string, number> = {};
  for (const [feld, namen] of Object.entries(SPALTEN)) index[feld] = kopf.findIndex((k) => namen.includes(k));
  const pflicht = ["nummer", "kunde", "betrag", "datum"].filter((f) => index[f] < 0);
  if (pflicht.length) return { angebote: [], fehler: [`Spalten fehlen: ${pflicht.join(", ")}`] };

  const angebote: Angebot[] = [];
  const fehler: string[] = [];
  zeilen.slice(1).forEach((z, i) => {
    const f = zerlegeZeile(z);
    const wert = (feld: string) => (index[feld] >= 0 ? (f[index[feld]] ?? "").trim() : "");
    try {
      const nummer = wert("nummer");
      if (!nummer) throw new Error("Angebotsnummer fehlt");
      const stufe = wert("stufe") ? Number(wert("stufe")) : 0;
      const letzter = wert("letzter") ? deutschesDatum(wert("letzter")) : undefined;
      angebote.push({
        id: nummer.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        nummer,
        titel: wert("titel") || "Angebot",
        kunde: { name: wert("kunde"), email: wert("email") || undefined, telefon: wert("telefon") || undefined },
        betrag: deutscheZahl(wert("betrag")),
        versendetAm: deutschesDatum(wert("datum")),
        gueltigBis: wert("gueltig") ? deutschesDatum(wert("gueltig")) : undefined,
        status: status(wert("status")),
        kontakte: stufe > 0 && letzter ? Array.from({ length: stufe }, (_, s) => ({ datum: letzter, art: "mail" as const, stufe: s + 1 })) : [],
        verantwortlich,
      });
    } catch (e) {
      fehler.push(`Zeile ${i + 2}: ${(e as Error).message}`);
    }
  });
  return { angebote, fehler };
}
