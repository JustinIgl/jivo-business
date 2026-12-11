import type { IsoDatum } from "./datum";

export interface Einwilligung {
  /** Datum, an dem der Kunde der Bewertungsanfrage per E-Mail zugestimmt hat */
  erteiltAm: IsoDatum;
  /** Wo die Einwilligung dokumentiert ist (Nachweis!) */
  quelle: "auftragsbestaetigung" | "abnahmeprotokoll" | "kontaktformular";
}

export interface Abschluss {
  id: string;
  kunde: { name: string; anrede?: string; email?: string };
  leistung: string;
  abgeschlossenAm: IsoDatum;
  einwilligung?: Einwilligung;
  widerrufenAm?: IsoDatum;
  anfragen: { datum: IsoDatum; art: "mail" | "erinnerung" | "karte" }[];
  bewertetAm?: IsoDatum;
}

export interface Konfiguration {
  betrieb: string;
  absender: string;
  telefon: string;
  /** Google Place ID des Unternehmensprofils */
  placeId: string;
  /** Tage nach Abschluss/Abnahme bis zur ersten Anfrage */
  wartezeitTage: number;
  /** Tage nach der ersten Anfrage bis zur (einzigen) Erinnerung */
  erinnerungNachTagen: number;
  /** Dieselbe Person frühestens nach so vielen Monaten wieder fragen */
  sperrfristMonate: number;
  /** Nach so vielen Tagen seit Abschluss wird gar nicht mehr gefragt (Bezug zum Auftrag muss frisch sein) */
  zeitfensterTage: number;
}

export type Aktion =
  | { typ: "mail" | "erinnerung"; faelligAm: IsoDatum; grund: string }
  | { typ: "persoenlich"; grund: string }
  | { typ: "keine"; grund: string };

export interface Bewertung {
  id: string;
  sterne: 1 | 2 | 3 | 4 | 5;
  /** Anzeigename des Bewertenden, so wie Google ihn zeigt */
  autor: string;
  text: string;
  datum: IsoDatum;
}

export interface Befund {
  regel: string;
  fundstelle: string;
  erklaerung: string;
}
