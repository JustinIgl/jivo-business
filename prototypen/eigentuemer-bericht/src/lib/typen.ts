import type { IsoDatum } from "./datum";

/** Personendaten von Interessenten: werden NIE in den Bericht übernommen. */
export interface Interessent {
  name: string;
  email?: string;
}

export interface Objekt {
  id: string;
  objektNr: string;
  titel: string;
  ort: string;
  angebotspreis: number;
  onlineSeit: IsoDatum;
  eigentuemer: { anrede: "Frau" | "Herr" | "Familie"; nachname: string; email: string };
  makler: { name: string; telefon: string; email: string };
}

export type Kanal = "ImmoScout24" | "Immowelt" | "Kleinanzeigen" | "Website" | "Telefon" | "Empfehlung";

export interface Feedback {
  stimmung: "positiv" | "neutral" | "negativ";
  /** Kurze Themen ohne Personenbezug, z. B. "Balkon", "Lage" */
  gefallen: string[];
  bedenken: string[];
  /** Freitext nur für das Büro – wird nie in den Bericht übernommen */
  interneNotiz?: string;
}

export type Aktivitaet =
  | { typ: "anfrage"; datum: IsoDatum; kanal: Kanal; interessent: Interessent }
  | { typ: "expose"; datum: IsoDatum; interessent: Interessent }
  | {
      typ: "besichtigung";
      datum: IsoDatum;
      status: "geplant" | "durchgefuehrt" | "abgesagt";
      interessent: Interessent;
      feedback?: Feedback;
    }
  | { typ: "angebot"; datum: IsoDatum; interessent: Interessent; betrag: number };

export interface Zahlen {
  anfragen: number;
  exposes: number;
  besichtigungen: number;
  angebote: number;
}

export interface ThemaAnzahl {
  thema: string;
  anzahl: number;
}

/**
 * Kennzahlen für eine Woche. Enthält bewusst KEINE Personendaten und
 * ist damit das Einzige, was an eine (optionale) KI gehen dürfte.
 */
export interface Kennzahlen {
  woche: { von: IsoDatum; bis: IsoDatum; kw: number; jahr: number };
  dieseWoche: Zahlen;
  vorwoche: Zahlen;
  seitStart: Zahlen;
  tageOnline: number;
  kanaele: { kanal: Kanal; anzahl: number }[];
  feedback: { anzahl: number; positiv: number; neutral: number; negativ: number; gefallen: ThemaAnzahl[]; bedenken: ThemaAnzahl[] };
  geplanteBesichtigungen: number;
}

export interface Bericht {
  an: { name: string; email: string };
  betreff: string;
  text: string;
  html: string;
  /** Hinweise für den Makler vor dem Versand */
  warnungen: string[];
}
