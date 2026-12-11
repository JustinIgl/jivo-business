import type { IsoDatum } from "./datum";

/** Phasen eines Objekts von der Aufnahme bis zum Abschluss. */
export type Objektphase = "aufnahme" | "vermarktung" | "reserviert" | "notar" | "abgeschlossen";

export type Objektart = "ETW" | "EFH" | "ZFH" | "MFH" | "Gewerbe";

export type UnterlagenTyp =
  | "grundbuchauszug"
  | "flurkarte"
  | "grundriss"
  | "wohnflaechenberechnung"
  | "baulastenauskunft"
  | "teilungserklaerung"
  | "weg_protokolle"
  | "wirtschaftsplan"
  | "hausgeldabrechnung"
  | "energieausweis";

export interface Unterlage {
  typ: UnterlagenTyp;
  status: "vorhanden" | "angefordert" | "fehlt";
  /** Datum des Dokuments (z. B. Ausdruckdatum Grundbuchauszug) */
  stand?: IsoDatum;
}

/** Nachforderung bei einer Hausverwaltung (kommt im Echtbetrieb aus dem Make-Datenspeicher). */
export interface HvAnfrage {
  id: string;
  verwaltung: string;
  telefon: string;
  angefordertAm: IsoDatum;
  unterlagen: UnterlagenTyp[];
  beantwortetAm?: IsoDatum;
  /** Daten bereits verschickter Erinnerungen */
  erinnerungen: IsoDatum[];
  /** Datum, an dem die Verwaltung angerufen wurde */
  angerufenAm?: IsoDatum;
  /** Datum, an dem der Inhaber informiert wurde */
  inhaberInformiertAm?: IsoDatum;
}

export interface Energieausweis {
  art: "bedarf" | "verbrauch";
  /** Welche Kennzahl im Datensatz steht – muss zur Ausweisart passen */
  kennwertTyp?: "bedarf" | "verbrauch";
  /** Endenergie in kWh/(m²·a); bei Nichtwohngebäuden: Wärme */
  endenergieKwh?: number;
  /** Nur Nichtwohngebäude: Endenergie Strom in kWh/(m²·a) */
  endenergieStromKwh?: number;
  energietraeger?: string;
  /** Baujahr laut Energieausweis */
  baujahr?: number;
  effizienzklasse?: Effizienzklasse;
  /**
   * Jahres-Primärenergie in kWh/(m²·a) bezogen auf die Nutzfläche.
   * Pflichtangabe in Anzeigen für Ausweise, die ab 01.01.2027 ausgestellt sind (§ 87 GModG n. F.).
   */
  primaerenergieKwh?: number;
  /** Ausstellungsdatum. Entscheidet, ob altes oder neues Recht für die Anzeige gilt. */
  ausgestelltAm: IsoDatum;
  gueltigBis: IsoDatum;
}

export type Effizienzklasse = "A+" | "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H";

export interface Objekt {
  id: string;
  /** Externe Objektnummer wie im CRM (erfunden) */
  objektNr: string;
  titel: string;
  ort: string;
  objektart: Objektart;
  gebaeude: "wohn" | "nichtwohn";
  phase: Objektphase;
  /** Kürzel des zuständigen Maklers */
  betreuer: string;
  eigentuemer: string;
  denkmalschutz?: boolean;
  /** Steht die Anzeige auf Portalen/Website? */
  veroeffentlicht: boolean;
  energieausweisStatus: "liegt_vor" | "beantragt" | "fehlt" | "nicht_erforderlich";
  energieausweis?: Energieausweis;
  provisionsangabe?: string;
  unterlagen: Unterlage[];
  hvAnfragen: HvAnfrage[];
  vermarktung?: { onlineSeit?: IsoDatum; anfragen30Tage: number; besichtigungen30Tage: number };
  finanzierung?: { art: "bar" | "darlehen"; status: "offen" | "in_pruefung" | "bestaetigt"; bank?: string };
  notar?: {
    kanzlei: string;
    termin?: IsoDatum;
    entwurfVersendetAm?: IsoDatum;
    /** true = Verbrauchervertrag (eine Seite Unternehmer, andere Verbraucher) */
    verbrauchervertrag: boolean;
  };
}

/** Bereiche, für die das Dashboard je eine Ampel zeigt. */
export type Bereich = "unterlagen" | "pflichtangaben" | "vermarktung" | "finanzierung" | "notar";

export const BEREICHE: { id: Bereich; name: string }[] = [
  { id: "unterlagen", name: "Unterlagen" },
  { id: "pflichtangaben", name: "Pflichtangaben" },
  { id: "vermarktung", name: "Vermarktung" },
  { id: "finanzierung", name: "Finanzierung" },
  { id: "notar", name: "Notar" },
];

export type Schwere = "rot" | "gelb" | "info";

/** Ein Befund ist ein offener Punkt mit Begründung und nächstem Schritt. */
export interface Befund {
  /** Kennung der Regel, z. B. "FW-GB" */
  regel: string;
  objektId: string;
  bereich: Bereich;
  schwere: Schwere;
  titel: string;
  begruendung: string;
  naechsterSchritt: string;
  /** Datum, bis wann gehandelt werden sollte (für die Fristenliste) */
  frist?: IsoDatum;
}

export type Ampel = "gruen" | "gelb" | "rot" | "grau";
