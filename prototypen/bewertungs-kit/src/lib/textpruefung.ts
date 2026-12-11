/**
 * Prüft Bitten um Bewertungen und Antworten auf Bewertungen auf typische Fehler:
 * Anreize (Google-Richtlinie, UWG), Vorfilterung zufriedener Kunden ("Review-Gating"),
 * Sternevorgaben und – bei Antworten – Personen- und Auftragsdetails.
 */
import type { Befund } from "./typen";

const REGELN_BITTE: { regel: string; muster: RegExp; erklaerung: string }[] = [
  { regel: "Anreiz", muster: /\b(gutschein\w*|rabatt\w*|prämie\w*|praemie\w*|gewinnspiel\w*|verlos\w*|geschenk\w*|belohn\w*|dankeschön-?\w* von uns)\b/i, erklaerung: "Keine Gegenleistung für Bewertungen anbieten (Google-Richtlinie, Irreführungsgefahr)." },
  { regel: "Sternevorgabe", muster: /\b(5|fünf|fuenf)\s*sterne\b/i, erklaerung: "Keine bestimmte Sternezahl erbitten – nur um eine ehrliche Bewertung bitten." },
  { regel: "Vorfilterung", muster: /\b(nur\s+(wenn|falls)\s+sie\s+zufrieden|wenn\s+sie\s+zufrieden\s+waren|falls\s+sie\s+zufrieden|positive\s+bewertung|gute\s+bewertung)\b/i, erklaerung: "Alle Kunden gleich fragen, nicht nur zufriedene, und nicht um eine positive Bewertung bitten (Review-Gating)." },
  { regel: "Druck", muster: /\b(verpflichtet|unbedingt|müssen sie|muessen sie|bis spätestens)\b/i, erklaerung: "Freiwilligkeit deutlich machen, keinen Druck aufbauen." },
];

function befunde(text: string, regeln: typeof REGELN_BITTE): Befund[] {
  const liste: Befund[] = [];
  for (const r of regeln) {
    const m = text.match(r.muster);
    if (m) liste.push({ regel: r.regel, fundstelle: m[0], erklaerung: r.erklaerung });
  }
  return liste;
}

export function pruefeBitte(text: string): Befund[] {
  const liste = befunde(text, REGELN_BITTE);
  if (!/(abmelden|nicht mehr|widerruf|widersprechen)/i.test(text)) {
    liste.push({ regel: "Widerrufshinweis", fundstelle: "–", erklaerung: "Hinweis fehlt, wie man der weiteren Ansprache widersprechen bzw. die Einwilligung widerrufen kann." });
  }
  return liste;
}

/** Antworten auf öffentliche Bewertungen: keine Auftragsdetails, keine Beträge, kein voller Name. */
export function pruefeAntwort(text: string, autor: string): Befund[] {
  const liste: Befund[] = [];
  const euro = text.match(/\d[\d.,]*\s*(€|euro)/i);
  if (euro) liste.push({ regel: "Betrag", fundstelle: euro[0], erklaerung: "Keine Preise oder Rechnungsbeträge öffentlich nennen." });
  const adresse = text.match(/\b[A-ZÄÖÜ][a-zäöüß]+(straße|str\.|weg|gasse|platz)\s*\d+/);
  if (adresse) liste.push({ regel: "Adresse", fundstelle: adresse[0], erklaerung: "Keine Adressen oder Auftragsorte öffentlich nennen." });
  const nachname = autor.trim().split(/\s+/).at(-1) ?? "";
  if (nachname.length > 2 && autor.trim().includes(" ") && new RegExp(`\\b${nachname}\\b`, "i").test(text)) {
    liste.push({ regel: "Name", fundstelle: nachname, erklaerung: "Den Nachnamen der bewertenden Person nicht wiederholen." });
  }
  const datum = text.match(/\b\d{1,2}\.\d{1,2}\.(\d{2}|\d{4})\b/);
  if (datum) liste.push({ regel: "Auftragsdetail", fundstelle: datum[0], erklaerung: "Keine Termine oder Auftragsdaten öffentlich nennen." });
  return liste;
}
