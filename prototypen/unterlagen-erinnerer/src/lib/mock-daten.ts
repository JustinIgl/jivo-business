/** Erfundene Beispiel-Mandanten (Demo-Stichtag 15.02.2027). Namen und Adressen sind frei erfunden. */
import type { Mandant } from "./typen";

const er = (datum: string) => ({ status: "erhalten" as const, datum });
const ent = (datum: string) => ({ status: "entfaellt" as const, datum });

export const BEISPIEL_MANDANTEN: Mandant[] = [
  {
    id: "m-01", name: "Petra Beispiel", anrede: "Frau", email: "petra@example.org", sachbearbeiter: "S. Fach", merkmale: ["arbeitnehmer", "kinder"],
    status: { fahrten: er("2027-01-20"), homeoffice: er("2027-01-20"), arbeitsmittel: er("2027-01-22"), kinderbetreuung: er("2027-01-22"), schulgeld: ent("2027-01-22") },
    anschreibenAm: "2027-01-15", erinnerungen: [],
  },
  {
    id: "m-02", name: "Jonas Muster", anrede: "Herr", email: "jonas@example.org", sachbearbeiter: "S. Fach", merkmale: ["arbeitnehmer", "vermietung", "spenden"],
    zusatz: [{ id: "grundsteuer", name: "Grundsteuerbescheid der vermieteten Wohnung" }],
    status: { fahrten: er("2027-01-28"), mieteinnahmen: er("2027-01-28"), homeoffice: er("2027-01-28") },
    anschreibenAm: "2027-01-15", erinnerungen: [],
  },
  {
    id: "m-03", name: "Sabine Probe", anrede: "Frau", email: "sabine@example.org", sachbearbeiter: "T. Kanzlei", merkmale: ["rente", "kapitalertraege", "haushaltsnahe"],
    status: { jahressteuerbescheinigung: er("2027-02-10") },
    anschreibenAm: "2027-01-15", erinnerungen: ["2027-02-05"],
  },
  {
    id: "m-04", name: "Murat Test", anrede: "Herr", email: "murat@example.org", sachbearbeiter: "T. Kanzlei", merkmale: ["selbststaendig", "vermietung"],
    status: { darlehenszinsen: er("2027-01-10") },
    anschreibenAm: "2026-12-15", erinnerungen: ["2027-01-05", "2027-01-26"],
  },
  {
    id: "m-05", name: "Laura Fiktiv", anrede: "Frau", email: "laura@example.org", sachbearbeiter: "S. Fach", merkmale: ["arbeitnehmer", "spenden"],
    status: {}, erinnerungen: [],
  },
  {
    id: "m-06", name: "Klaus Erfunden", anrede: "Herr", email: "klaus@example.org", sachbearbeiter: "T. Kanzlei", merkmale: ["arbeitnehmer"],
    status: { fahrten: ent("2027-01-18"), homeoffice: er("2027-01-18"), arbeitsmittel: er("2027-01-19") },
    anschreibenAm: "2027-01-15", erinnerungen: [],
  },
];
