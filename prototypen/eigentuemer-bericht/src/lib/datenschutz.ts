import type { Aktivitaet } from "./typen";

/**
 * Sicherheitsnetz: sucht Namen, Nachnamen und E-Mail-Adressen von Interessenten
 * sowie interne Notizen im fertigen Bericht. Treffer = Bericht nicht verwenden.
 */
export function findePersonendaten(ausgabe: string, aktivitaeten: Aktivitaet[]): string[] {
  const text = ausgabe.toLocaleLowerCase("de-DE");
  const treffer = new Set<string>();
  for (const a of aktivitaeten) {
    const { name, email } = a.interessent;
    const kandidaten = [name, ...name.split(/\s+/).filter((teil) => teil.length >= 4)];
    if (email) kandidaten.push(email);
    for (const k of kandidaten) {
      const muster = new RegExp(`(^|[^\\p{L}])${k.toLocaleLowerCase("de-DE").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^\\p{L}])`, "u");
      if (muster.test(text)) treffer.add(k);
    }
    if (a.typ === "besichtigung" && a.feedback?.interneNotiz && text.includes(a.feedback.interneNotiz.toLocaleLowerCase("de-DE"))) {
      treffer.add("interne Notiz");
    }
    if (a.typ === "angebot") {
      const betrag = a.betrag.toLocaleString("de-DE");
      if (text.includes(betrag)) treffer.add(`Angebotsbetrag ${betrag} €`);
    }
  }
  return [...treffer];
}

export function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
