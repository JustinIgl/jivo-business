/**
 * ERFUNDENE Beispielvorgänge. Personen, Firmen, Notariate, Banken und
 * Steuer-IDs sind ausgedacht (Steuer-IDs nur formal gültig berechnet).
 * v-01: fast vollständig, typische Hinweise. v-02: viele Fehler zum Vorführen.
 */
import type { Vorgang } from "./typen";

const MAKLER = { name: "Alex Beispiel", telefon: "01234 567890 (Beispiel)", email: "makler@example.org" };

export const BEISPIEL_VORGAENGE: Vorgang[] = [
  {
    id: "v-01",
    objektNr: "DEMO-108",
    bezeichnung: "4-Zimmer-Wohnung mit Tiefgarage",
    objekt: {
      art: "ETW",
      anschrift: { strasse: "Ringstraße 12 (erfunden)", plz: "00000", ort: "Beispielhausen" },
      amtsgericht: "Amtsgericht Musterstadt",
      grundbuchVon: "Beispielhausen",
      blatt: "4711",
      flurstuecke: [{ gemarkung: "Beispielhausen", flur: "3", flurstueck: "128/4", groesseQm: 2140 }],
      miteigentumsanteil: "85,40/1.000",
      sondereigentumNr: "7",
      sondernutzungsrechte: "Tiefgaragenstellplatz Nr. 7, Kellerraum Nr. 7",
      verwalterzustimmung: true,
      abteilung2: "lastenfrei",
      grundschulden: [{ glaeubiger: "Musterbank AG (erfunden)", betrag: 150000, loeschen: true }],
      vermietet: false,
    },
    verkaeufer: [
      {
        art: "person", vorname: "Erika", nachname: "Beispiel", geburtsdatum: "1961-04-18",
        anschrift: { strasse: "Lindenweg 3 (erfunden)", plz: "00000", ort: "Musterstadt" },
        staatsangehoerigkeit: "deutsch", familienstand: "verheiratet", gueterstand: "gesetzlich",
        steuerId: "57182394502", telefon: "01234 000001 (Beispiel)", email: "verkaeuferin@example.org",
      },
    ],
    kaeufer: [
      {
        art: "person", vorname: "Max", nachname: "Muster", geburtsdatum: "1990-09-02",
        anschrift: { strasse: "Bahnhofstraße 8 (erfunden)", plz: "00000", ort: "Musterstadt" },
        staatsangehoerigkeit: "deutsch", familienstand: "verheiratet", gueterstand: "gesetzlich",
        steuerId: "49271638459", email: "kaeufer@example.org",
      },
      {
        art: "person", vorname: "Mia", nachname: "Muster", geburtsname: "Probe", geburtsdatum: "1992-02-29",
        anschrift: { strasse: "Bahnhofstraße 8 (erfunden)", plz: "00000", ort: "Musterstadt" },
        staatsangehoerigkeit: "deutsch", familienstand: "verheiratet", gueterstand: "gesetzlich",
        steuerId: "",
      },
    ],
    kaeuferAnteile: ["1/2", "1/2"],
    kaufpreis: 349000,
    inventar: [{ bezeichnung: "Einbauküche", betrag: 9000 }],
    finanzierung: { art: "darlehen", bank: "Beispielbank eG (erfunden)", bestaetigungLiegtVor: true },
    uebergabe: "2027-03-01",
    notar: { kanzlei: "Notariat Beispiel (erfunden)", email: "notariat@example.org", termin: "2027-01-14" },
    provision: { kaeuferProzent: 3.57, verkaeuferProzent: 3.57 },
    besonderheiten: "Beschlossene Sonderumlage Dach (Beispiel) trägt laut Absprache der Verkäufer.",
    makler: MAKLER,
  },
  {
    id: "v-02",
    objektNr: "DEMO-112",
    bezeichnung: "Neubau-Doppelhaushälfte",
    objekt: {
      art: "EFH",
      anschrift: { strasse: "Am Feld 5 (erfunden)", plz: "00000", ort: "Musterstadt" },
      amtsgericht: "Amtsgericht Musterstadt",
      grundbuchVon: "",
      blatt: "9021",
      flurstuecke: [{ gemarkung: "Musterstadt", flur: "1", flurstueck: "", groesseQm: null }],
      abteilung2: "Leitungsrecht für Versorger (Beispiel)",
      grundschulden: [{ glaeubiger: "Bauträgerbank (erfunden)", betrag: 2000000, loeschen: false }],
      vermietet: false,
    },
    verkaeufer: [
      {
        art: "unternehmen", firma: "Beispiel Wohnbau GmbH (erfunden)", registergericht: "Amtsgericht Musterstadt",
        registernummer: "", vertreter: "Geschäftsführer Tom Probe",
        anschrift: { strasse: "Gewerbering 1 (erfunden)", plz: "00000", ort: "Musterstadt" },
      },
    ],
    kaeufer: [
      {
        art: "person", vorname: "Lena", nachname: "Probe", geburtsdatum: "2009-08-30",
        anschrift: { strasse: "Kirchgasse 2 (erfunden)", plz: "00000", ort: "Beispielhausen" },
        staatsangehoerigkeit: "deutsch", familienstand: "ledig", steuerId: "38162940375",
      },
    ],
    kaeuferAnteile: [],
    kaufpreis: 420000,
    inventar: [
      { bezeichnung: "Einbauküche", betrag: 25000 },
      { bezeichnung: "Gartenhaus", betrag: 12000 },
      { bezeichnung: "Markise", betrag: 30000 },
    ],
    finanzierung: { art: "darlehen", bank: "", bestaetigungLiegtVor: false },
    uebergabe: "2026-12-15",
    notar: { kanzlei: "Notariat Muster (erfunden)", email: "notariat-muster@example.org", termin: "2026-12-20" },
    provision: { kaeuferProzent: 3.57, verkaeuferProzent: 0 },
    besonderheiten: "",
    makler: MAKLER,
  },
];
