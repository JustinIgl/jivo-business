/**
 * Unterlagen-Katalog je Merkmal (Beispiel für Einkommensteuer).
 * Die Kanzlei passt Liste und Hinweise an – fachlich verantwortet sie den Inhalt.
 */
import type { Merkmal, Unterlage } from "./typen";

export const KATALOG: Unterlage[] = [
  { id: "lohnsteuerbescheinigung", name: "Lohnsteuerbescheinigung", merkmal: "arbeitnehmer", elektronisch: true, hinweis: "liegt meist elektronisch vor – nur senden, wenn mehrere Arbeitgeber oder Abweichungen" },
  { id: "fahrten", name: "Arbeitstage im Büro und einfache Entfernung", merkmal: "arbeitnehmer", hinweis: "Anzahl Tage, km einfache Strecke" },
  { id: "homeoffice", name: "Anzahl Homeoffice-Tage", merkmal: "arbeitnehmer" },
  { id: "arbeitsmittel", name: "Belege für Arbeitsmittel und Fortbildungen", merkmal: "arbeitnehmer" },
  { id: "mieteinnahmen", name: "Aufstellung der Mieteinnahmen", merkmal: "vermietung", hinweis: "je Wohnung, inkl. Nebenkostenvorauszahlungen" },
  { id: "nebenkosten-vermietung", name: "Nebenkostenabrechnung der Hausverwaltung", merkmal: "vermietung" },
  { id: "darlehenszinsen", name: "Zinsbescheinigung des Darlehens", merkmal: "vermietung" },
  { id: "erhaltungsaufwand", name: "Rechnungen für Reparaturen und Instandhaltung", merkmal: "vermietung" },
  { id: "kinderbetreuung", name: "Kita-/Tagesmutter-Rechnungen mit Zahlungsnachweis", merkmal: "kinder", hinweis: "nur unbar bezahlte Beträge sind absetzbar" },
  { id: "schulgeld", name: "Schulgeldbescheinigung", merkmal: "kinder" },
  { id: "jahressteuerbescheinigung", name: "Jahressteuerbescheinigungen aller Banken/Depots", merkmal: "kapitalertraege" },
  { id: "rentenbezug", name: "Rentenbezugsmitteilung", merkmal: "rente", elektronisch: true, hinweis: "liegt meist elektronisch vor" },
  { id: "spenden", name: "Spendenquittungen und Mitgliedsbeiträge", merkmal: "spenden", hinweis: "bis 300 € je Spende genügt der Kontoauszug" },
  { id: "handwerker", name: "Handwerker- und Haushaltsrechnungen (Lohnanteil, unbar bezahlt)", merkmal: "haushaltsnahe" },
  { id: "nebenkosten-eigen", name: "Nebenkostenabrechnung der eigenen Wohnung (haushaltsnahe Anteile)", merkmal: "haushaltsnahe" },
  { id: "euer", name: "Einnahmen und Ausgaben (Buchhaltung oder Belege)", merkmal: "selbststaendig" },
];

export const MERKMAL_TEXT: Record<Merkmal, string> = {
  arbeitnehmer: "Arbeitnehmer",
  vermietung: "Vermietung",
  kinder: "Kinder",
  kapitalertraege: "Kapitalerträge",
  rente: "Rente",
  spenden: "Spenden",
  haushaltsnahe: "Haushaltsnahe Dienstleistungen",
  selbststaendig: "Selbstständig",
};
