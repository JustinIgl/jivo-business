/** Erfundene Beispiel-Anfragen. Namen, Adressen und Nummern sind frei erfunden. */
import type { Anfrage } from "./typen";

export const BEISPIEL_ANFRAGEN: Record<string, Anfrage[]> = {
  handwerk: [
    {
      id: "a-01", eingang: "2026-12-11T07:42", quelle: "webseite", name: "Petra Beispiel", email: "petra.beispiel@example.org", telefon: "0170 0000001",
      plz: "70374", leistung: "heizung-tausch", beschreibung: "Unsere Gasheizung ist 24 Jahre alt, wir überlegen eine Wärmepumpe. Förderung wäre uns wichtig.",
      angaben: { baujahr: "2002", flaeche: "145", gebaeude: "Einfamilienhaus" }, fotos: 3, wunsch: "bald",
    },
    {
      id: "a-02", eingang: "2026-12-11T06:15", quelle: "webseite", name: "Jonas Muster", email: "j.muster@example.org", telefon: "0170 0000002",
      plz: "70193", leistung: "reparatur", beschreibung: "Im Keller ist ein Rohrbruch, Wasser läuft aus der Wand!", angaben: {}, fotos: 1, wunsch: "sofort",
    },
    {
      id: "a-03", eingang: "2026-12-10T21:03", quelle: "webseite", name: "Sabine Probe", email: "sabine.probe@example.org",
      plz: "71032", leistung: "heizung-tausch", beschreibung: "Heizung soll raus, was kostet eine Wärmepumpe?", angaben: { gebaeude: "Reihenhaus" }, fotos: 0, wunsch: "bald",
    },
    {
      id: "a-04", eingang: "2026-12-10T18:30", quelle: "portal", name: "Murat Test", email: "murat.test@example.org", telefon: "0170 0000004",
      plz: "70567", leistung: "bad", beschreibung: "Bad komplett neu, ca. 8 m², bodengleiche Dusche gewünscht.", angaben: { groesse: "8", umfang: "komplett" }, fotos: 4, wunsch: "bald",
    },
    {
      id: "a-05", eingang: "2026-12-10T16:12", quelle: "webseite", name: "Laura Fiktiv", email: "laura.fiktiv@example.org",
      plz: "80331", leistung: "wartung", beschreibung: "Jährliche Wartung Gastherme.", angaben: { hersteller: "Vaillant ecoTEC" }, fotos: 0, wunsch: "spaeter",
    },
    {
      id: "a-06", eingang: "2026-12-10T14:55", quelle: "telefonnotiz", name: "Klaus Erfunden", email: "", telefon: "0711 0000006",
      plz: "70178", leistung: "wartung", beschreibung: "Wartung Ölheizung, gern im Januar.", angaben: { hersteller: "Buderus Logano" }, fotos: 0, wunsch: "spaeter",
    },
    {
      id: "a-07", eingang: "2026-12-10T11:20", quelle: "webseite", name: "Max Platzhalter", email: "max.platzhalter@example.org",
      plz: "70199", leistung: "solar", beschreibung: "Wir möchten eine PV-Anlage aufs Dach.", angaben: {}, fotos: 0, wunsch: "unklar",
    },
    {
      id: "a-08", eingang: "2026-12-10T03:07", quelle: "webseite", name: "SEO Agentur", email: "angebot@example.net",
      plz: "70173", leistung: "wartung", beschreibung: "Mehr Kunden! https://spam.example.net https://spam.example.net/2", angaben: {}, fotos: 0, wunsch: "unklar", honigtopf: "x",
    },
  ],
  makler: [
    {
      id: "m-01", eingang: "2026-12-11T08:05", quelle: "webseite", name: "Heike Beispiel", email: "heike.beispiel@example.org", telefon: "0170 0000011",
      plz: "70597", leistung: "verkauf", beschreibung: "Wir möchten die Wohnung unserer Eltern verkaufen.", angaben: { objektart: "Wohnung", flaeche: "78", zeitpunkt: "Frühjahr 2027" }, fotos: 0, wunsch: "bald",
    },
    {
      id: "m-02", eingang: "2026-12-10T19:40", quelle: "portal", name: "Tobias Muster", email: "tobias.muster@example.org",
      plz: "71636", leistung: "verkauf", beschreibung: "Was ist mein Haus wert?", angaben: { objektart: "Haus" }, fotos: 0, wunsch: "unklar",
    },
    {
      id: "m-03", eingang: "2026-12-10T10:10", quelle: "webseite", name: "Nina Probe", email: "nina.probe@example.org",
      plz: "70176", leistung: "vermietung", beschreibung: "Suche Mieter für meine 2-Zimmer-Wohnung.", angaben: {}, fotos: 0, wunsch: "sofort",
    },
  ],
};
