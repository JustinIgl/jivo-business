/**
 * Kern des Anfrage-Assistenten: eine Anfrage + die Regeln des Betriebs → Kategorie,
 * Priorität und ein fertiger Antwort-Entwurf. Rein regelbasiert (keine KI), damit jede
 * Entscheidung nachvollziehbar und testbar ist.
 */
import { deutsch, naechsterWerktag, plusTage, type IsoDatum } from "./datum";
import { antwortText } from "./texte";
import type { Anfrage, Betrieb, Ergebnis, Kategorie, Leistung, Prioritaet } from "./typen";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function istImGebiet(plz: string, betrieb: Betrieb): boolean {
  const p = plz.trim();
  if (!/^\d{5}$/.test(p)) return false;
  return betrieb.gebiet.some((anfang) => p.startsWith(anfang));
}

export function findeNotfallWort(text: string, betrieb: Betrieb): string | undefined {
  const t = text.toLowerCase();
  return betrieb.notfallWoerter.find((w) => t.includes(w));
}

export function istGasNotfall(text: string): boolean {
  const t = text.toLowerCase();
  return t.includes("gasgeruch") || t.includes("riecht nach gas") || t.includes("gas riecht");
}

/** Spam-Erkennung bewusst einfach: Honigtopf-Feld, viele Links, ungültige Adresse. */
export function spamGrund(a: Anfrage): string | undefined {
  if (a.honigtopf && a.honigtopf.trim() !== "") return "Unsichtbares Formularfeld ausgefüllt (Bot)";
  const links = (a.beschreibung.match(/https?:\/\//gi) ?? []).length;
  if (links >= 2) return `${links} Links in der Beschreibung`;
  if (!EMAIL.test(a.email.trim()) && !(a.telefon && a.telefon.replace(/\D/g, "").length >= 6)) return "Weder gültige E-Mail noch Telefonnummer";
  return undefined;
}

export function fehlendeAngaben(a: Anfrage, l: Leistung): string[] {
  const fehlt = l.pflichtfragen.filter((f) => !(a.angaben[f.id] ?? "").trim()).map((f) => f.text);
  if (l.fotosNoetig && a.fotos <= 0) fehlt.push("2–3 Fotos (z. B. vom Typenschild, vom Raum, von der Stelle)");
  return fehlt;
}

export function prioritaetFuer(kategorie: Kategorie, a: Anfrage, l?: Leistung): Prioritaet {
  if (kategorie === "notfall") return "sofort";
  if (kategorie !== "passt" && kategorie !== "rueckfrage") return "niedrig";
  if (!l) return "normal";
  if (l.wert === "gross") return "hoch";
  if (a.wunsch === "sofort" && l.wert === "mittel") return "hoch";
  if (l.wert === "klein" && (a.wunsch === "spaeter" || a.wunsch === "unklar")) return "niedrig";
  return "normal";
}

function kurzname(name: string): string {
  const teile = name.trim().split(/\s+/);
  if (teile.length < 2) return teile[0] ?? "";
  return `${teile[0]} ${teile[teile.length - 1][0]}.`;
}

export function bewerteAnfrage(a: Anfrage, betrieb: Betrieb, heute: IsoDatum): Ergebnis {
  const gruende: string[] = [];
  const leistung = betrieb.leistungen.find((l) => l.id === a.leistung);
  const datum = a.eingang.slice(0, 10);

  const ergebnis = (kategorie: Kategorie, extra: Partial<Ergebnis> = {}): Ergebnis => {
    const prioritaet = prioritaetFuer(kategorie, a, leistung);
    const fehlend = extra.fehlendeAngaben ?? [];
    const antwort = kategorie === "spam" ? null : antwortText({ kategorie, anfrage: a, betrieb, leistung, fehlend, fruehesterTermin: extra.fruehesterTermin, heute, gas: istGasNotfall(a.beschreibung) });
    const aktionen: Ergebnis["aktionen"] =
      kategorie === "spam" ? ["verwerfen"] : kategorie === "notfall" ? ["alarm", "entwurf", "tabelle"] : ["entwurf", "tabelle"];
    const intern = [
      `[${prioritaet.toUpperCase()}]`,
      leistung?.name ?? `unbekannte Leistung "${a.leistung}"`,
      a.plz,
      kurzname(a.name),
      `Wunsch: ${a.wunsch}`,
      `${a.fotos} Foto(s)`,
      `→ ${KATEGORIE_TEXT[kategorie]}`,
    ].join(" · ");
    return { kategorie, prioritaet, gruende, fehlendeAngaben: fehlend, antwort, intern, aktionen, ...extra };
  };

  const spam = spamGrund(a);
  if (spam) {
    gruende.push(spam);
    return ergebnis("spam");
  }

  if (!leistung) {
    gruende.push(`Leistung "${a.leistung}" bietet ${betrieb.name} nicht an`);
    return ergebnis("leistung_fehlt");
  }

  if (!istImGebiet(a.plz, betrieb)) {
    gruende.push(`PLZ ${a.plz} liegt außerhalb des Einzugsgebiets (${betrieb.gebietText})`);
    return ergebnis("ausserhalb_gebiet");
  }

  const notfallWort = findeNotfallWort(a.beschreibung, betrieb);
  if (notfallWort && (leistung.notfall || betrieb.notdienst)) {
    gruende.push(`Notfall-Hinweis in der Beschreibung: „${notfallWort}“`);
    return ergebnis("notfall");
  }

  if (leistung.annahmeStopp && leistung.annahmeStopp.bis >= heute) {
    gruende.push(`${leistung.annahmeStopp.grund} (bis ${deutsch(leistung.annahmeStopp.bis)})`);
    return ergebnis("ausgelastet");
  }

  const fruehesterTermin = naechsterWerktag(plusTage(heute, leistung.vorlaufWochen * 7));
  const fehlt = fehlendeAngaben(a, leistung);
  if (fehlt.length > 0) {
    gruende.push(`${fehlt.length} Angabe(n) fehlen für ein belastbares Angebot`);
    return ergebnis("rueckfrage", { fehlendeAngaben: fehlt, fruehesterTermin });
  }

  gruende.push(`Leistung und Gebiet passen, Vorlaufzeit ${leistung.vorlaufWochen} Woche(n)`);
  if (datum && a.wunsch === "sofort" && leistung.vorlaufWochen >= 3) gruende.push("Kunde wünscht schnellen Start – Vorlaufzeit offen ansprechen");
  return ergebnis("passt", { fruehesterTermin });
}

export const KATEGORIE_TEXT: Record<Kategorie, string> = {
  notfall: "Notfall – sofort anrufen",
  passt: "Passt – Rückruf/Termin",
  rueckfrage: "Rückfrage – Angaben fehlen",
  ausgelastet: "Ausgebucht – freundliche Absage",
  ausserhalb_gebiet: "Außerhalb Gebiet – Absage",
  leistung_fehlt: "Leistung nicht im Angebot – Absage",
  spam: "Spam – verwerfen",
};

export const KATEGORIE_FARBE: Record<Kategorie, "rot" | "gruen" | "gelb" | "grau" | "blau"> = {
  notfall: "rot",
  passt: "gruen",
  rueckfrage: "gelb",
  ausgelastet: "grau",
  ausserhalb_gebiet: "grau",
  leistung_fehlt: "grau",
  spam: "grau",
};
