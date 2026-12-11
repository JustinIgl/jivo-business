/** Erfundene Beispiel-Angebote (Stichtag 11.12.2026). Namen, Nummern und Beträge sind frei erfunden. */
import type { Angebot } from "./typen";

const k = (name: string, anrede?: string, telefon = "0170 0000000") => ({ name, anrede, email: `${name.split(" ")[0].toLowerCase()}@example.org`, telefon });

export const BEISPIEL_ANGEBOTE: Angebot[] = [
  { id: "ang-01", nummer: "AN-2026-311", titel: "Wärmepumpe Luft/Wasser inkl. Demontage Gaskessel", kunde: k("Petra Beispiel", "Frau"), betrag: 28400, versendetAm: "2026-12-08", gueltigBis: "2027-01-08", status: "offen", kontakte: [], verantwortlich: "M. Meister" },
  { id: "ang-02", nummer: "AN-2026-298", titel: "Badsanierung 7 m² mit bodengleicher Dusche", kunde: k("Murat Test", "Herr"), betrag: 14900, versendetAm: "2026-11-27", status: "offen", kontakte: [{ datum: "2026-12-01", art: "mail", stufe: 1 }], verantwortlich: "M. Meister" },
  {
    id: "ang-03", nummer: "AN-2026-287", titel: "Heizungstausch Gas-Brennwert auf Hybrid", kunde: k("Sabine Probe", "Frau"), betrag: 19800, versendetAm: "2026-11-20", ausfuehrungAb: "2027-03-01", status: "offen",
    kontakte: [
      { datum: "2026-11-23", art: "anruf", stufe: 1, ergebnis: "nicht_erreicht" },
      { datum: "2026-11-30", art: "anruf", stufe: 2, ergebnis: "erreicht", notiz: "Vergleicht noch mit einem zweiten Angebot, Entscheidung bis Mitte Dezember" },
    ],
    verantwortlich: "A. Büro",
  },
  { id: "ang-04", nummer: "AN-2026-318", titel: "Wartungsvertrag Gastherme (3 Jahre)", kunde: k("Laura Fiktiv", "Frau"), betrag: 480, versendetAm: "2026-12-09", status: "offen", kontakte: [], verantwortlich: "A. Büro" },
  { id: "ang-05", nummer: "AN-2026-312", titel: "Austausch Steigleitung Kaltwasser", kunde: k("Jonas Muster", "Herr"), betrag: 3200, versendetAm: "2026-12-08", ausfuehrungAb: "2026-12-18", status: "offen", kontakte: [], verantwortlich: "M. Meister" },
  { id: "ang-06", nummer: "AN-2026-305", titel: "Split-Klimagerät Dachgeschoss", kunde: k("Klaus Erfunden", "Herr"), betrag: 6750, versendetAm: "2026-12-03", gueltigBis: "2026-12-14", status: "offen", kontakte: [{ datum: "2026-12-08", art: "mail", stufe: 1 }], verantwortlich: "A. Büro" },
  { id: "ang-07", nummer: "AN-2026-276", titel: "Enthärtungsanlage", kunde: k("Nina Probe", "Frau"), betrag: 5100, versendetAm: "2026-11-12", status: "offen", nichtNachfassen: true, kontakte: [{ datum: "2026-11-16", art: "mail", stufe: 1 }], verantwortlich: "A. Büro" },
  { id: "ang-08", nummer: "AN-2026-281", titel: "Fußbodenheizung Anbau", kunde: k("Tobias Muster", "Herr"), betrag: 9300, versendetAm: "2026-11-17", status: "offen", kontakte: [{ datum: "2026-11-20", art: "mail", stufe: 1, ergebnis: "rueckmeldung", notiz: "Klärt Finanzierung, meldet sich bis 18.12." }], verantwortlich: "M. Meister" },
  {
    id: "ang-09", nummer: "AN-2026-262", titel: "Solarthermie Warmwasser", kunde: k("Heike Beispiel", "Frau"), betrag: 7400, versendetAm: "2026-10-28", status: "offen",
    kontakte: [
      { datum: "2026-10-31", art: "mail", stufe: 1 },
      { datum: "2026-11-09", art: "anruf", stufe: 2, ergebnis: "nicht_erreicht" },
      { datum: "2026-11-20", art: "mail", stufe: 3 },
    ],
    verantwortlich: "M. Meister",
  },
  // bereits entschieden (für die Auswertung)
  { id: "d-01", nummer: "AN-2026-201", titel: "Heizungstausch", kunde: k("Kunde A"), betrag: 12300, versendetAm: "2026-09-15", status: "angenommen", entschiedenAm: "2026-10-02", kontakte: [{ datum: "2026-09-18", art: "mail", stufe: 1 }, { datum: "2026-09-25", art: "anruf", stufe: 2, ergebnis: "erreicht" }], verantwortlich: "M. Meister" },
  { id: "d-02", nummer: "AN-2026-214", titel: "Gäste-WC", kunde: k("Kunde B"), betrag: 4200, versendetAm: "2026-09-22", status: "angenommen", entschiedenAm: "2026-09-30", kontakte: [{ datum: "2026-09-25", art: "mail", stufe: 1 }], verantwortlich: "A. Büro" },
  { id: "d-03", nummer: "AN-2026-219", titel: "Badmodernisierung", kunde: k("Kunde C"), betrag: 8800, versendetAm: "2026-10-01", status: "abgelehnt", absageGrund: "preis", entschiedenAm: "2026-10-20", kontakte: [{ datum: "2026-10-05", art: "mail", stufe: 1 }], verantwortlich: "A. Büro" },
  { id: "d-04", nummer: "AN-2026-226", titel: "Wärmepumpe", kunde: k("Kunde D"), betrag: 22000, versendetAm: "2026-10-06", status: "angenommen", entschiedenAm: "2026-10-28", kontakte: [{ datum: "2026-10-09", art: "anruf", stufe: 1, ergebnis: "nicht_erreicht" }, { datum: "2026-10-16", art: "mail", stufe: 2 }], verantwortlich: "M. Meister" },
  { id: "d-05", nummer: "AN-2026-231", titel: "Heizkörpertausch", kunde: k("Kunde E"), betrag: 3100, versendetAm: "2026-10-09", status: "abgelehnt", absageGrund: "keine_rueckmeldung", entschiedenAm: "2026-11-20", kontakte: [], verantwortlich: "A. Büro" },
  { id: "d-06", nummer: "AN-2026-240", titel: "Wärmepumpe", kunde: k("Kunde F"), betrag: 15600, versendetAm: "2026-10-14", status: "abgelehnt", absageGrund: "anderer_anbieter", entschiedenAm: "2026-11-04", kontakte: [], verantwortlich: "M. Meister" },
  { id: "d-07", nummer: "AN-2026-244", titel: "Armaturen", kunde: k("Kunde G"), betrag: 2900, versendetAm: "2026-10-19", status: "angenommen", entschiedenAm: "2026-10-21", kontakte: [], verantwortlich: "A. Büro" },
  { id: "d-08", nummer: "AN-2026-251", titel: "Badsanierung", kunde: k("Kunde H"), betrag: 6400, versendetAm: "2026-10-22", status: "abgelehnt", absageGrund: "termin", entschiedenAm: "2026-11-25", kontakte: [{ datum: "2026-10-26", art: "mail", stufe: 1 }, { datum: "2026-11-02", art: "anruf", stufe: 2, ergebnis: "erreicht" }, { datum: "2026-11-12", art: "mail", stufe: 3 }], verantwortlich: "A. Büro" },
  { id: "d-09", nummer: "AN-2026-257", titel: "Pelletheizung", kunde: k("Kunde I"), betrag: 11200, versendetAm: "2026-10-26", status: "abgelehnt", absageGrund: "keine_rueckmeldung", entschiedenAm: "2026-12-07", kontakte: [], verantwortlich: "M. Meister" },
];
