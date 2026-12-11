import type { IsoDatum } from "./datum";

export type Merkmal = "arbeitnehmer" | "vermietung" | "kinder" | "kapitalertraege" | "rente" | "spenden" | "haushaltsnahe" | "selbststaendig";

export interface Unterlage {
  id: string;
  name: string;
  merkmal: Merkmal;
  /** kurzer Hinweis für den Mandanten, was genau gebraucht wird */
  hinweis?: string;
  /** Daten liegen dem Finanzamt meist elektronisch vor – nur bei Abweichungen nötig */
  elektronisch?: boolean;
}

export type UnterlagenStatus = "offen" | "erhalten" | "entfaellt";

export interface Mandant {
  id: string;
  name: string;
  anrede?: string;
  email: string;
  sachbearbeiter: string;
  /** Merkmale aus dem Vorjahr – daraus entsteht die persönliche Checkliste */
  merkmale: Merkmal[];
  /** zusätzliche, individuell vereinbarte Unterlagen */
  zusatz?: { id: string; name: string; hinweis?: string }[];
  status: Record<string, { status: UnterlagenStatus; datum?: IsoDatum }>;
  anschreibenAm?: IsoDatum;
  erinnerungen: IsoDatum[];
}

export interface Konfiguration {
  kanzlei: string;
  absender: string;
  telefon: string;
  veranlagungsjahr: number;
  /** Ab wann die Jahresanschreiben verschickt werden */
  saisonStart: IsoDatum;
  /** Erinnerungen x Tage nach dem Anschreiben */
  erinnerungNachTagen: number[];
  /** danach: Anruf durch die Sachbearbeitung */
  anrufNachTagen: number;
  /** Mindestabstand zwischen zwei Nachrichten */
  mindestAbstand: number;
  /** interne Planfrist der Kanzlei, ab der es eng wird */
  planfrist: IsoDatum;
  kritischTageVorFrist: number;
  /** wie Unterlagen in die Kanzlei kommen */
  uploadWeg: string;
}

export interface Position {
  id: string;
  name: string;
  hinweis?: string;
  elektronisch: boolean;
  status: UnterlagenStatus;
  datum?: IsoDatum;
}

export type Aktion =
  | { typ: "anschreiben"; faelligAm: IsoDatum }
  | { typ: "erinnerung"; stufe: number; faelligAm: IsoDatum }
  | { typ: "anruf"; faelligAm: IsoDatum }
  | { typ: "bereit" };
