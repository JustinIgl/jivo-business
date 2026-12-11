/** Erfundene Beispieldaten (Stichtag 11.12.2026). */
import type { Abschluss, Bewertung } from "./typen";

const ew = (erteiltAm: string, quelle: "auftragsbestaetigung" | "abnahmeprotokoll" | "kontaktformular" = "abnahmeprotokoll") => ({ erteiltAm, quelle });

export const BEISPIEL_ABSCHLUESSE: Abschluss[] = [
  { id: "b-01", kunde: { name: "Petra Beispiel", anrede: "Frau", email: "petra@example.org" }, leistung: "Heizungswartung", abgeschlossenAm: "2026-12-08", einwilligung: ew("2026-12-08"), anfragen: [] },
  { id: "b-02", kunde: { name: "Jonas Muster", anrede: "Herr", email: "jonas@example.org" }, leistung: "Badsanierung", abgeschlossenAm: "2026-11-27", einwilligung: ew("2026-11-27"), anfragen: [{ datum: "2026-12-02", art: "mail" }] },
  { id: "b-03", kunde: { name: "Sabine Probe", anrede: "Frau" }, leistung: "Wärmepumpe", abgeschlossenAm: "2026-12-11", anfragen: [] },
  { id: "b-04", kunde: { name: "Murat Test", anrede: "Herr", email: "murat@example.org" }, leistung: "Rohrsanierung", abgeschlossenAm: "2026-11-10", einwilligung: ew("2026-11-10"), anfragen: [{ datum: "2026-11-13", art: "mail" }, { datum: "2026-11-20", art: "erinnerung" }] },
  { id: "b-05", kunde: { name: "Laura Fiktiv", anrede: "Frau", email: "laura@example.org" }, leistung: "Gäste-WC", abgeschlossenAm: "2026-11-18", einwilligung: ew("2026-11-18", "auftragsbestaetigung"), anfragen: [{ datum: "2026-11-23", art: "mail" }], bewertetAm: "2026-11-24" },
  { id: "b-06", kunde: { name: "Klaus Erfunden", anrede: "Herr", email: "klaus@example.org" }, leistung: "Thermostat-Tausch", abgeschlossenAm: "2026-12-01", einwilligung: ew("2026-12-01"), widerrufenAm: "2026-12-05", anfragen: [{ datum: "2026-12-04", art: "mail" }] },
  { id: "b-07", kunde: { name: "Nina Probe", anrede: "Frau", email: "nina@example.org" }, leistung: "Heizungswartung", abgeschlossenAm: "2026-12-04", anfragen: [{ datum: "2026-12-04", art: "karte" }] },
  { id: "b-08", kunde: { name: "Petra Beispiel", anrede: "Frau", email: "petra@example.org" }, leistung: "Armaturentausch", abgeschlossenAm: "2026-03-02", einwilligung: ew("2026-03-02"), anfragen: [{ datum: "2026-03-05", art: "mail" }] },
  { id: "b-09", kunde: { name: "Tobias Muster", anrede: "Herr", email: "tobias@example.org" }, leistung: "Fußbodenheizung", abgeschlossenAm: "2026-12-07", einwilligung: ew("2026-12-07", "kontaktformular"), anfragen: [] },
];

export const BEISPIEL_BEWERTUNGEN: Bewertung[] = [
  { id: "g-1", sterne: 5, autor: "Laura F.", text: "Schnell, sauber, freundlich. Gäste-WC sieht super aus.", datum: "2026-11-24" },
  { id: "g-2", sterne: 3, autor: "Martin Beispielmann", text: "Arbeit gut, aber der Termin wurde zweimal verschoben.", datum: "2026-11-30" },
  { id: "g-3", sterne: 1, autor: "Anonym Test", text: "Niemand hat zurückgerufen.", datum: "2026-12-06" },
  { id: "g-4", sterne: 4, autor: "Sandra K.", text: "Kompetente Beratung zur Wärmepumpe.", datum: "2026-12-09" },
];
