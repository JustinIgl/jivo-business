/**
 * Einordnung in 1–5 Sätzen. Standard: feste Textbausteine (keine KI).
 * Eine KI kann über die Schnittstelle `Formulierer` angeschlossen werden;
 * sie bekommt nur die Kennzahlen (Zahlen und Themen, keine Personendaten).
 */
import type { Kennzahlen } from "./typen";

export interface Formulierer {
  readonly name: string;
  formuliere(k: Kennzahlen): Promise<string[]>;
}

const zahlwort = (n: number, einzahl: string, mehrzahl: string) => `${n === 1 ? "eine" : n} ${n === 1 ? einzahl : mehrzahl}`;

export function regelSaetze(k: Kennzahlen): string[] {
  const s: string[] = [];
  const a = k.dieseWoche.anfragen;
  const v = k.vorwoche.anfragen;

  if (a === 0 && k.tageOnline > 42) {
    s.push("In dieser Woche kamen keine neuen Anfragen. Das ist nach mehreren Wochen am Markt nicht ungewöhnlich, sollte aber nicht so bleiben.");
  } else if (a === 0) {
    s.push("In dieser Woche kamen keine neuen Anfragen.");
  } else if (k.tageOnline <= 7) {
    s.push(`Ihre Immobilie ist seit ${k.tageOnline} Tagen online und hat bereits ${zahlwort(a, "Anfrage", "Anfragen")} erhalten – ein guter Start.`);
  } else if (a > v) {
    s.push(`Die Nachfrage hat zugelegt: ${zahlwort(a, "Anfrage", "Anfragen")} nach ${v} in der Vorwoche.`);
  } else if (a < v) {
    s.push(`Diese Woche gab es ${zahlwort(a, "Anfrage", "Anfragen")} (Vorwoche: ${v}). Schwankungen von Woche zu Woche sind normal.`);
  } else {
    s.push(`Die Nachfrage ist stabil: wie in der Vorwoche ${zahlwort(a, "Anfrage", "Anfragen")}.`);
  }

  const f = k.feedback;
  if (f.anzahl > 0) {
    const top = f.gefallen.slice(0, 2).map((t) => t.thema);
    if (f.positiv > f.negativ) {
      s.push(`Die Rückmeldungen aus den Besichtigungen waren überwiegend positiv${top.length ? `, besonders zu ${top.join(" und ")}` : ""}.`);
    } else if (f.negativ > f.positiv) {
      s.push("Die Rückmeldungen aus den Besichtigungen waren eher zurückhaltend.");
    } else {
      s.push("Die Rückmeldungen aus den Besichtigungen waren gemischt.");
    }
    const mehrfach = f.bedenken.filter((b) => b.anzahl >= 2).map((b) => b.thema);
    if (mehrfach.length > 0) {
      s.push(`Mehrfach angesprochen wurde: ${mehrfach.join(", ")}. Das würde ich gern kurz mit Ihnen besprechen.`);
    }
  }

  if (k.dieseWoche.angebote > 0) {
    s.push(
      k.dieseWoche.angebote === 1
        ? "Es liegt ein Kaufpreisangebot vor. Die Einzelheiten bespreche ich gern persönlich mit Ihnen."
        : `Es liegen ${k.dieseWoche.angebote} Kaufpreisangebote vor. Die Einzelheiten bespreche ich gern persönlich mit Ihnen.`,
    );
  } else if (a === 0 && k.tageOnline > 42 && k.dieseWoche.besichtigungen === 0) {
    s.push("Ich schlage vor, dass wir in einem kurzen Gespräch über Präsentation und Angebotspreis sprechen.");
  }

  if (k.geplanteBesichtigungen > 0) {
    s.push(`Für die kommende Woche ${k.geplanteBesichtigungen === 1 ? "ist eine Besichtigung" : `sind ${k.geplanteBesichtigungen} Besichtigungen`} geplant.`);
  }
  return s.slice(0, 5);
}

export class RegelFormulierer implements Formulierer {
  readonly name = "Textbausteine (ohne KI)";
  async formuliere(k: Kennzahlen) {
    return regelSaetze(k);
  }
}

/**
 * Prompt, den eine KI bekäme. Nur Kennzahlen, keine Namen, keine E-Mail-Adressen,
 * kein Objekttitel, keine Adresse. So bleibt die Datenweitergabe minimal.
 */
export function kiPrompt(k: Kennzahlen): string {
  return [
    "Formuliere 2 bis 4 kurze, freundliche, sachliche Sätze für einen Wochenbericht eines Immobilienmaklers an den Eigentümer.",
    "Keine Übertreibungen, keine Versprechen zum Verkaufspreis oder -zeitpunkt, Sie-Form, Deutsch.",
    "Daten der Woche (JSON):",
    JSON.stringify({
      tageOnline: k.tageOnline,
      dieseWoche: k.dieseWoche,
      vorwoche: k.vorwoche,
      seitStart: k.seitStart,
      feedback: k.feedback,
      geplanteBesichtigungen: k.geplanteBesichtigungen,
    }),
  ].join("\n");
}

/**
 * Platzhalter für eine KI-Anbindung (z. B. ein EU-gehostetes Sprachmodell).
 * Im Prototyp wird NICHTS gesendet: Es kommen die Textbausteine zurück.
 */
export class KiPlatzhalterFormulierer implements Formulierer {
  readonly name = "KI (Platzhalter – nicht angebunden)";
  async formuliere(k: Kennzahlen) {
    kiPrompt(k); // würde im Echtbetrieb an die KI gehen
    return regelSaetze(k);
  }
}
