import type { IsoDatum } from "./datum";

export type Kontaktart = "mail" | "anruf";
export type Status = "offen" | "angenommen" | "abgelehnt";

export interface Kontakt {
  datum: IsoDatum;
  art: Kontaktart;
  stufe: number;
  ergebnis?: "erreicht" | "nicht_erreicht" | "rueckmeldung";
  notiz?: string;
}

export interface Angebot {
  id: string;
  nummer: string;
  titel: string;
  kunde: { name: string; anrede?: string; email?: string; telefon?: string };
  /** Nettobetrag in Euro */
  betrag: number;
  versendetAm: IsoDatum;
  gueltigBis?: IsoDatum;
  /** Wunschtermin des Kunden für den Start der Arbeiten */
  ausfuehrungAb?: IsoDatum;
  status: Status;
  entschiedenAm?: IsoDatum;
  absageGrund?: Absagegrund;
  kontakte: Kontakt[];
  /** Kunde hat gesagt: bitte nicht mehr nachfragen */
  nichtNachfassen?: boolean;
  verantwortlich: string;
}

export type Absagegrund = "preis" | "termin" | "anderer_anbieter" | "projekt_verschoben" | "keine_rueckmeldung" | "sonstiges";

export interface Stufe {
  stufe: number;
  /** Tage nach Versand */
  nachTagen: number;
  art: Kontaktart;
}

export interface Konfiguration {
  betrieb: string;
  absender: string;
  telefon: string;
  stufen: Stufe[];
  /** Stufen, wenn der Kunde bald starten will (Ausführung innerhalb `eiligTage` nach Versand) */
  eiligeStufen: Stufe[];
  eiligTage: number;
  /** Ab diesem Betrag wird bei Stufe 1 angerufen statt gemailt */
  anrufAbBetrag: number;
  /** Tage nach dem letzten Kontakt, bis ein Angebot ohne Antwort abgeschlossen wird */
  abschlussNachTagen: number;
  /** Mindestabstand zwischen zwei Kontakten in Tagen */
  mindestAbstand: number;
  /** Erinnerung so viele Tage vor Ablauf der Gültigkeit */
  gueltigkeitVorlauf: number;
}

export type Schritt =
  | { typ: "nachfassen"; stufe: number; art: Kontaktart; faelligAm: IsoDatum; grund: string }
  | { typ: "gueltigkeit"; art: Kontaktart; faelligAm: IsoDatum; grund: string }
  | { typ: "abschliessen"; faelligAm: IsoDatum; grund: string }
  | { typ: "keiner"; grund: string };
