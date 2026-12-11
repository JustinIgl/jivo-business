/**
 * E-Rechnungs-Check: Wer muss ab wann was? Stand der Regeln: 11.12.2026.
 * Quellen: Deutsche Handwerks Zeitung (07./10.12.2026), IHK Frankfurt, Handwerksblatt (siehe README).
 * Vereinfachte Orientierung für das Erstgespräch – keine Steuerberatung.
 */
import { tageZwischen, type IsoDatum } from "./datum";

export type Umsatz = "bis800" | "ueber800" | "unbekannt";
export type Programm = "keins" | "ohne" | "mit" | "unbekannt";
export type JaNein = "ja" | "nein" | "unklar";

export interface Antworten {
  kleinunternehmer: boolean;
  /** Gesamtumsatz im Vorjahr 2026 */
  umsatz2026: Umsatz;
  /** Rechnungen an andere Unternehmen (B2B) im Inland */
  b2b: "keine" | "manche" | "ueberwiegend";
  oeffentlicheAuftraggeber: boolean;
  programm: Programm;
  empfangEingerichtet: JaNein;
  steuerbuero: boolean;
}

export const STICHTAG_GROSS: IsoDatum = "2027-01-01";
export const STICHTAG_ALLE: IsoDatum = "2028-01-01";

export interface Aufgabe {
  titel: string;
  warum: string;
  /** Kann Justin das als Einrichtungspaket übernehmen? */
  paket: boolean;
}

export interface Ergebnis {
  empfangPflicht: boolean;
  ausstellenAb: IsoDatum | null;
  ausstellenText: string;
  tageBisStichtag: number | null;
  dringlichkeit: "hoch" | "mittel" | "niedrig";
  aufgaben: Aufgabe[];
  hinweise: string[];
}

export function pruefe(a: Antworten, heute: IsoDatum): Ergebnis {
  const hinweise: string[] = [];
  const aufgaben: Aufgabe[] = [];
  let ausstellenAb: IsoDatum | null;
  let ausstellenText: string;

  if (a.kleinunternehmer) {
    ausstellenAb = null;
    ausstellenText = "Als Kleinunternehmer (§ 19 UStG) müssen Sie keine E-Rechnungen ausstellen – empfangen können müssen Sie sie trotzdem.";
  } else if (a.b2b === "keine") {
    ausstellenAb = null;
    ausstellenText = "Rechnungen an Privatkunden (B2C) sind von der Pflicht ausgenommen – Sie können weiter wie bisher abrechnen.";
  } else if (a.umsatz2026 === "bis800") {
    ausstellenAb = STICHTAG_ALLE;
    ausstellenText = "Bei Vorjahresumsatz bis 800.000 € müssen Sie Geschäftskunden ab 01.01.2028 E-Rechnungen ausstellen; 2027 sind andere Rechnungsformen noch erlaubt.";
  } else {
    ausstellenAb = STICHTAG_GROSS;
    ausstellenText = "Bei mehr als 800.000 € Umsatz im Jahr 2026 müssen Sie Geschäftskunden ab 01.01.2027 E-Rechnungen ausstellen.";
    if (a.umsatz2026 === "unbekannt") hinweise.push("Umsatz 2026 mit Steuerbüro klären: Über 800.000 € gilt die Pflicht schon ab 01.01.2027, sonst ab 01.01.2028.");
    hinweise.push("Laut Deutscher Handwerks Zeitung (Redaktionshinweis) gibt es eine Übergangsregel für 2026 erbrachte, erst 2027 abgerechnete Leistungen – mit dem Steuerbüro prüfen.");
  }

  if (ausstellenAb && a.b2b === "manche") hinweise.push("Die Pflicht gilt nur für Rechnungen an Unternehmen. Privatkunden und Kleinbeträge bis 250 € brutto dürfen weiter als PDF oder Papier gehen.");
  if (a.oeffentlicheAuftraggeber) hinweise.push("Für Aufträge öffentlicher Auftraggeber (z. B. Bund) gelten eigene E-Rechnungs-Pflichten oft schon heute – Portal und Leitweg-ID prüfen.");

  if (a.empfangEingerichtet !== "ja") {
    aufgaben.push({
      titel: "Eingang für E-Rechnungen einrichten",
      warum: "Seit 01.01.2025 müssen alle Unternehmen E-Rechnungen empfangen und lesbar verarbeiten können. Eine feste Rechnungs-Mailadresse mit automatischer Weiterleitung an Buchhaltung bzw. Steuerbüro spart Suchen und verhindert Verluste.",
      paket: true,
    });
  }
  if (a.steuerbuero) {
    aufgaben.push({ titel: "Übergabeweg mit dem Steuerbüro abstimmen", warum: "Die XML-Datei ist das Original. Klären, ob sie per Upload-Weg des Steuerbüros (z. B. DATEV) automatisch übergeben wird.", paket: true });
  }
  if (ausstellenAb) {
    if (a.programm === "keins") {
      aufgaben.push({ titel: "Rechnungsprogramm mit E-Rechnung einführen", warum: "Word/Excel-Rechnungen erfüllen die Pflicht nicht. Nötig ist ein Programm, das XRechnung oder ZUGFeRD erzeugt.", paket: true });
    } else if (a.programm === "ohne" || a.programm === "unbekannt") {
      aufgaben.push({ titel: "Rechnungsprogramm prüfen und ggf. aktualisieren", warum: "Prüfen, ob Ihr Programm XRechnung/ZUGFeRD nach EN 16931 erzeugt – oft ist es ein Update oder Zusatzmodul.", paket: true });
    } else {
      aufgaben.push({ titel: "Testrechnung erstellen und prüfen", warum: "Eine E-Rechnung an einen bekannten Geschäftskunden oder das Steuerbüro senden und Rückmeldung einholen.", paket: true });
    }
    aufgaben.push({ titel: "Rechnungs-Mailadressen der Geschäftskunden sammeln", warum: "E-Rechnungen gehen an eine Eingangsadresse des Kunden – fehlende Adressen verzögern die Zahlung.", paket: true });
  }
  aufgaben.push({ titel: "E-Rechnungen im Original aufbewahren", warum: "Die XML-Datei muss revisionssicher archiviert werden; ein Ausdruck reicht nicht.", paket: false });

  const tageBisStichtag = ausstellenAb ? tageZwischen(heute, ausstellenAb) : null;
  let dringlichkeit: Ergebnis["dringlichkeit"] = "niedrig";
  if (ausstellenAb === STICHTAG_GROSS) dringlichkeit = a.programm === "mit" && a.empfangEingerichtet === "ja" ? "mittel" : "hoch";
  else if (ausstellenAb === STICHTAG_ALLE) dringlichkeit = a.programm === "mit" ? "niedrig" : "mittel";
  if (dringlichkeit === "niedrig" && a.empfangEingerichtet !== "ja") dringlichkeit = "mittel";

  return { empfangPflicht: true, ausstellenAb, ausstellenText, tageBisStichtag, dringlichkeit, aufgaben, hinweise };
}

/** Kurztext für die Ergebnis-Mail an den Interessenten (nur auf dessen Anfrage). */
export function zusammenfassung(e: Ergebnis): string {
  return [
    `Ihr Ergebnis: Dringlichkeit ${e.dringlichkeit}.`,
    e.ausstellenText,
    e.tageBisStichtag !== null && e.tageBisStichtag > 0 ? `Noch ${e.tageBisStichtag} Tage bis zum Stichtag.` : "",
    "",
    "Ihre nächsten Schritte:",
    ...e.aufgaben.map((x, i) => `${i + 1}. ${x.titel}`),
    ...(e.hinweise.length ? ["", "Hinweise:", ...e.hinweise.map((h) => `- ${h}`)] : []),
    "",
    "Orientierung, keine Steuerberatung. Bitte mit Ihrem Steuerbüro abstimmen.",
  ]
    .filter((z, i, l) => !(z === "" && (i === 0 || l[i - 1] === "")))
    .join("\n");
}

export const BEISPIELE: Record<string, Antworten> = {
  "handwerk-gross": { kleinunternehmer: false, umsatz2026: "ueber800", b2b: "manche", oeffentlicheAuftraggeber: false, programm: "ohne", empfangEingerichtet: "unklar", steuerbuero: true },
  "handwerk-klein": { kleinunternehmer: false, umsatz2026: "bis800", b2b: "manche", oeffentlicheAuftraggeber: false, programm: "keins", empfangEingerichtet: "nein", steuerbuero: true },
  kleinunternehmer: { kleinunternehmer: true, umsatz2026: "bis800", b2b: "manche", oeffentlicheAuftraggeber: false, programm: "keins", empfangEingerichtet: "nein", steuerbuero: false },
};
