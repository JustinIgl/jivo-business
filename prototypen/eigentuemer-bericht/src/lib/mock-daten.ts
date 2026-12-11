/**
 * ERFUNDENE Beispieldaten. Interessenten-Namen sind absichtlich enthalten,
 * damit die Tests zeigen, dass sie NICHT im Bericht landen.
 * Berichtswoche im Demo: KW 49/2026 (30.11.–06.12.2026), Stichtag 11.12.2026.
 */
import type { Aktivitaet, Kanal, Objekt } from "./typen";

export const BEISPIEL_OBJEKTE: Objekt[] = [
  {
    id: "obj-01",
    objektNr: "DEMO-101",
    titel: "3-Zimmer-Wohnung mit Südbalkon",
    ort: "Musterstadt (erfunden)",
    angebotspreis: 289000,
    onlineSeit: "2026-11-02",
    eigentuemer: { anrede: "Frau", nachname: "Mustermann", email: "eigentuemerin@example.org" },
    makler: { name: "Alex Beispiel", telefon: "01234 567890 (Beispiel)", email: "makler@example.org" },
  },
  {
    id: "obj-02",
    objektNr: "DEMO-102",
    titel: "Einfamilienhaus am Ortsrand",
    ort: "Beispielhausen (erfunden)",
    angebotspreis: 465000,
    onlineSeit: "2026-08-24",
    eigentuemer: { anrede: "Herr", nachname: "Beispiel", email: "eigentuemer@example.org" },
    makler: { name: "Chris Muster", telefon: "01234 567891 (Beispiel)", email: "makler2@example.org" },
  },
  {
    id: "obj-03",
    objektNr: "DEMO-103",
    titel: "Reihenhaus mit Garten",
    ort: "Musterstadt (erfunden)",
    angebotspreis: 379000,
    onlineSeit: "2026-12-03",
    eigentuemer: { anrede: "Familie", nachname: "Testmann", email: "familie@example.org" },
    makler: { name: "Alex Beispiel", telefon: "01234 567890 (Beispiel)", email: "makler@example.org" },
  },
];

const NAMEN = [
  "Lena Sommerfeld", "Tom Winterberg", "Mira Kranich", "Jonas Lindgruen", "Sara Feldkamp", "Paul Brunnhuber",
  "Nina Wolkenstein", "Ben Kastanie", "Lea Morgentau", "Finn Ahornblatt", "Ida Sonnwend", "Emil Talgrund",
];
const person = (i: number) => {
  const name = NAMEN[i % NAMEN.length];
  return { name, email: `${name.toLowerCase().replace(" ", ".")}@example.org` };
};

function anfragen(start: number, daten: string[], kanaele: Kanal[]): Aktivitaet[] {
  return daten.flatMap((datum, i) => [
    { typ: "anfrage" as const, datum, kanal: kanaele[i % kanaele.length], interessent: person(start + i) },
    { typ: "expose" as const, datum, interessent: person(start + i) },
  ]);
}

export const BEISPIEL_AKTIVITAETEN: Record<string, Aktivitaet[]> = {
  // Läuft gut: mehr Anfragen als Vorwoche, positive Besichtigungen, ein Angebot
  "obj-01": [
    ...anfragen(0, ["2026-11-03", "2026-11-05", "2026-11-10", "2026-11-12", "2026-11-17", "2026-11-19"], ["ImmoScout24", "Website"]),
    ...anfragen(6, ["2026-11-23", "2026-11-24", "2026-11-26", "2026-11-28"], ["ImmoScout24", "Immowelt", "Website"]),
    ...anfragen(10, ["2026-11-30", "2026-12-01", "2026-12-01", "2026-12-02", "2026-12-04", "2026-12-05"], ["ImmoScout24", "ImmoScout24", "Website", "Immowelt"]),
    {
      typ: "besichtigung", datum: "2026-11-27", status: "durchgefuehrt", interessent: person(6),
      feedback: { stimmung: "neutral", gefallen: ["Lage"], bedenken: ["Hausgeld"] },
    },
    {
      typ: "besichtigung", datum: "2026-12-02", status: "durchgefuehrt", interessent: person(7),
      feedback: { stimmung: "positiv", gefallen: ["Balkon", "Lage", "Helligkeit"], bedenken: ["Hausgeld"], interneNotiz: "Herr Winterberg will Finanzierung bis Freitag klären" },
    },
    {
      typ: "besichtigung", datum: "2026-12-04", status: "durchgefuehrt", interessent: person(8),
      feedback: { stimmung: "positiv", gefallen: ["Balkon", "Grundriss"], bedenken: ["Hausgeld", "Kein Aufzug"] },
    },
    { typ: "besichtigung", datum: "2026-12-05", status: "abgesagt", interessent: person(9) },
    { typ: "angebot", datum: "2026-12-05", interessent: person(7), betrag: 275000 },
    { typ: "besichtigung", datum: "2026-12-08", status: "geplant", interessent: person(10) },
    { typ: "besichtigung", datum: "2026-12-10", status: "geplant", interessent: person(11) },
  ],
  // Läuft schleppend: lange online, kaum Anfragen
  "obj-02": [
    ...anfragen(0, ["2026-09-02", "2026-09-15", "2026-10-06", "2026-10-21", "2026-11-11"], ["ImmoScout24", "Kleinanzeigen"]),
    ...anfragen(5, ["2026-11-24", "2026-11-27"], ["ImmoScout24"]),
    {
      typ: "besichtigung", datum: "2026-10-10", status: "durchgefuehrt", interessent: person(2),
      feedback: { stimmung: "negativ", gefallen: ["Grundstück"], bedenken: ["Heizung", "Preis"] },
    },
  ],
  // Neu online: guter Start
  "obj-03": [
    ...anfragen(0, ["2026-12-03", "2026-12-03", "2026-12-04", "2026-12-04", "2026-12-04", "2026-12-05", "2026-12-05", "2026-12-06", "2026-12-06"], [
      "ImmoScout24", "Website", "ImmoScout24", "Empfehlung", "Immowelt",
    ]),
    { typ: "besichtigung", datum: "2026-12-09", status: "geplant", interessent: person(0) },
    { typ: "besichtigung", datum: "2026-12-11", status: "geplant", interessent: person(3) },
    { typ: "besichtigung", datum: "2026-12-12", status: "geplant", interessent: person(5) },
  ],
};
