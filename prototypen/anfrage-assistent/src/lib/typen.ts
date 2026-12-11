import type { IsoDatum } from "./datum";

export type Wunschzeitraum = "sofort" | "bald" | "spaeter" | "unklar";
export type Quelle = "webseite" | "portal" | "telefonnotiz";

/** Eine eingehende Anfrage – so, wie sie aus dem Webformular (oder einer Telefonnotiz) kommt. */
export interface Anfrage {
  id: string;
  /** Eingang als "JJJJ-MM-TTTHH:MM" (Ortszeit des Betriebs) */
  eingang: string;
  quelle: Quelle;
  name: string;
  email: string;
  telefon?: string;
  plz: string;
  leistung: string;
  beschreibung: string;
  /** Antworten auf die Pflichtfragen der gewählten Leistung, Schlüssel = Frage-ID */
  angaben: Record<string, string>;
  fotos: number;
  wunsch: Wunschzeitraum;
  /** Unsichtbares Formularfeld gegen Bots: Menschen lassen es leer. */
  honigtopf?: string;
}

export interface Frage {
  id: string;
  text: string;
}

export interface Leistung {
  id: string;
  name: string;
  /** Fragen, ohne deren Antwort kein sinnvolles Angebot oder kein Termin möglich ist */
  pflichtfragen: Frage[];
  fotosNoetig: boolean;
  /** Aktuelle Vorlaufzeit bis zum ersten Termin vor Ort, in Wochen (pflegt der Betrieb selbst) */
  vorlaufWochen: number;
  /** grobe Auftragsgröße für die Sortierung */
  wert: "klein" | "mittel" | "gross";
  /** Leistung wird derzeit nicht angenommen (z. B. ausgebucht bis Frühjahr) */
  annahmeStopp?: { bis: IsoDatum; grund: string };
  notfall?: boolean;
}

export interface Betrieb {
  schluessel: string;
  name: string;
  branche: string;
  /** Unterschrift unter den Antworten */
  absender: string;
  telefon: string;
  /** Einzugsgebiet als PLZ-Anfänge, z. B. "701" für 70100–70199 */
  gebiet: string[];
  gebietText: string;
  leistungen: Leistung[];
  /** Wörter, die auf einen Notfall hindeuten (Kleinschreibung) */
  notfallWoerter: string[];
  notdienst?: { telefon: string; text: string };
  /** Wie schnell der Betrieb sich bei passenden Anfragen meldet */
  rueckmeldungText: string;
  /** Link für Terminwunsch (z. B. Buchungsseite) – optional */
  terminLink?: string;
  /** Hinweis bei Absagen (wo man sonst suchen kann) */
  absageHinweis: string;
}

export type Kategorie =
  | "notfall"
  | "passt"
  | "rueckfrage"
  | "ausgelastet"
  | "ausserhalb_gebiet"
  | "leistung_fehlt"
  | "spam";

export type Prioritaet = "sofort" | "hoch" | "normal" | "niedrig";

export interface Ergebnis {
  kategorie: Kategorie;
  prioritaet: Prioritaet;
  gruende: string[];
  fehlendeAngaben: string[];
  /** frühester realistischer Termin vor Ort (nur bei "passt"/"rueckfrage") */
  fruehesterTermin?: IsoDatum;
  antwort: { betreff: string; text: string } | null;
  /** Kurzfassung für das Team (Tabelle, Teams/Slack, Aufgabe) */
  intern: string;
  /** Was Make danach tun soll */
  aktionen: ("entwurf" | "alarm" | "tabelle" | "verwerfen")[];
}
