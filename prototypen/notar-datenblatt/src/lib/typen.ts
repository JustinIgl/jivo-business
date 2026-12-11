import type { IsoDatum } from "./datum";

export interface Anschrift {
  strasse: string;
  plz: string;
  ort: string;
}

export interface NatuerlichePerson {
  art: "person";
  vorname: string;
  nachname: string;
  geburtsname?: string;
  geburtsdatum: IsoDatum | "";
  anschrift: Anschrift;
  staatsangehoerigkeit: string;
  familienstand: "" | "ledig" | "verheiratet" | "geschieden" | "verwitwet" | "eingetragene Lebenspartnerschaft";
  gueterstand?: "" | "gesetzlich" | "Gütertrennung" | "Gütergemeinschaft" | "ausländisches Recht";
  steuerId: string;
  telefon?: string;
  email?: string;
}

export interface Unternehmen {
  art: "unternehmen";
  firma: string;
  registergericht: string;
  registernummer: string;
  vertreter: string;
  anschrift: Anschrift;
  steuerId?: string;
}

export type Partei = NatuerlichePerson | Unternehmen;

export interface Flurstueck {
  gemarkung: string;
  flur: string;
  flurstueck: string;
  groesseQm: number | null;
}

export interface Grundschuld {
  glaeubiger: string;
  betrag: number | null;
  /** soll im Zuge des Verkaufs gelöscht werden */
  loeschen: boolean;
}

export interface InventarPosten {
  bezeichnung: string;
  betrag: number | null;
}

export type Objektart = "ETW" | "EFH" | "ZFH" | "MFH" | "Grundstück" | "Gewerbe";

export interface Vorgang {
  id: string;
  objektNr: string;
  bezeichnung: string;
  objekt: {
    art: Objektart;
    anschrift: Anschrift;
    amtsgericht: string;
    grundbuchVon: string;
    blatt: string;
    flurstuecke: Flurstueck[];
    /** nur ETW, Format z. B. "85,40/1.000" */
    miteigentumsanteil?: string;
    sondereigentumNr?: string;
    sondernutzungsrechte?: string;
    verwalterzustimmung?: boolean;
    abteilung2: string;
    grundschulden: Grundschuld[];
    vermietet: boolean;
  };
  verkaeufer: Partei[];
  kaeufer: Partei[];
  /** Erwerbsverhältnis bei mehreren Käufern, z. B. ["1/2", "1/2"] */
  kaeuferAnteile: string[];
  kaufpreis: number | null;
  inventar: InventarPosten[];
  finanzierung: { art: "bar" | "darlehen"; bank: string; bestaetigungLiegtVor: boolean };
  uebergabe: IsoDatum | "";
  notar: { kanzlei: string; email: string; termin: IsoDatum | "" };
  provision: { kaeuferProzent: number | null; verkaeuferProzent: number | null };
  besonderheiten: string;
  makler: { name: string; telefon: string; email: string };
}

export type Schwere = "fehler" | "warnung" | "hinweis";

export interface Meldung {
  /** Pfad zum Feld, z. B. "kaeufer.0.geburtsdatum"; leer = allgemein */
  feld: string;
  schwere: Schwere;
  text: string;
  /** Kennung der Regel für Tests und Doku */
  regel: string;
}
