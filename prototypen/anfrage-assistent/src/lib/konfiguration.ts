/**
 * Beispiel-Konfigurationen. Für einen neuen Kunden wird NUR diese Datei angepasst
 * (Gebiet, Leistungen, Fragen, Vorlaufzeiten, Texte) – das ist der Kern des Pakets.
 * Alle Namen, Nummern und Adressen sind erfunden.
 */
import type { Betrieb } from "./typen";

export const SHK_BETRIEB: Betrieb = {
  schluessel: "handwerk",
  name: "Muster Haustechnik GmbH",
  branche: "Sanitär, Heizung, Klima",
  absender: "Ihr Team der Muster Haustechnik",
  telefon: "0711 000000-0",
  gebiet: ["701", "703", "705", "707", "710", "711", "712"],
  gebietText: "Stuttgart und 25 km Umkreis",
  leistungen: [
    {
      id: "heizung-tausch",
      name: "Heizungstausch / Wärmepumpe",
      pflichtfragen: [
        { id: "baujahr", text: "Baujahr der jetzigen Heizung (ungefähr)" },
        { id: "flaeche", text: "Beheizte Wohnfläche in m²" },
        { id: "gebaeude", text: "Gebäudeart (Einfamilienhaus, Reihenhaus, Wohnung …)" },
      ],
      fotosNoetig: true,
      vorlaufWochen: 4,
      wert: "gross",
    },
    {
      id: "bad",
      name: "Badsanierung",
      pflichtfragen: [
        { id: "groesse", text: "Größe des Bads in m²" },
        { id: "umfang", text: "Was soll erneuert werden (komplett, nur Dusche, nur Fliesen …)?" },
      ],
      fotosNoetig: true,
      vorlaufWochen: 3,
      wert: "gross",
      annahmeStopp: { bis: "2027-03-31", grund: "Badsanierungen sind bis Ende März ausgebucht" },
    },
    {
      id: "wartung",
      name: "Heizungswartung",
      pflichtfragen: [{ id: "hersteller", text: "Hersteller und Typ der Heizung (steht auf dem Typenschild)" }],
      fotosNoetig: false,
      vorlaufWochen: 2,
      wert: "klein",
    },
    {
      id: "reparatur",
      name: "Reparatur / Störung",
      pflichtfragen: [],
      fotosNoetig: false,
      vorlaufWochen: 1,
      wert: "mittel",
      notfall: true,
    },
  ],
  notfallWoerter: ["rohrbruch", "wasserrohrbruch", "läuft aus", "wasser läuft", "überschwemm", "heizung aus", "kein warmwasser", "gasgeruch", "riecht nach gas"],
  notdienst: { telefon: "0711 000000-9", text: "Unser Notdienst ist rund um die Uhr erreichbar" },
  rueckmeldungText: "Wir melden uns innerhalb von einem Werktag telefonisch bei Ihnen",
  terminLink: "https://termine.example.org/muster-haustechnik",
  absageHinweis: "Fachbetriebe in Ihrer Nähe finden Sie zum Beispiel über die Betriebssuche Ihrer Handwerkskammer oder Innung.",
};

/** Dieselbe Logik für ein Maklerbüro: Eigentümer-Anfragen ("Was ist meine Immobilie wert?"). */
export const MAKLER_BUERO: Betrieb = {
  schluessel: "makler",
  name: "Muster Immobilien",
  branche: "Immobilienmakler",
  absender: "Ihr Team von Muster Immobilien",
  telefon: "0711 111111-0",
  gebiet: ["70", "71"],
  gebietText: "Stuttgart und Region",
  leistungen: [
    {
      id: "verkauf",
      name: "Immobilie verkaufen / Wert einschätzen",
      pflichtfragen: [
        { id: "objektart", text: "Art der Immobilie (Wohnung, Haus, Grundstück …)" },
        { id: "flaeche", text: "Wohnfläche in m² (ungefähr)" },
        { id: "zeitpunkt", text: "Wann möchten Sie verkaufen?" },
      ],
      fotosNoetig: false,
      vorlaufWochen: 1,
      wert: "gross",
    },
    {
      id: "vermietung",
      name: "Vermietung",
      pflichtfragen: [],
      fotosNoetig: false,
      vorlaufWochen: 1,
      wert: "klein",
      annahmeStopp: { bis: "2099-12-31", grund: "Vermietungen bieten wir derzeit nicht an" },
    },
  ],
  notfallWoerter: [],
  rueckmeldungText: "Ihr persönlicher Ansprechpartner ruft Sie innerhalb von 24 Stunden an",
  terminLink: "https://termine.example.org/muster-immobilien",
  absageHinweis: "Gern nennen wir Ihnen auf Nachfrage Kolleginnen und Kollegen in Ihrer Region.",
};

export const BETRIEBE = [SHK_BETRIEB, MAKLER_BUERO];
export function betriebNach(schluessel: string | undefined): Betrieb {
  return BETRIEBE.find((b) => b.schluessel === schluessel) ?? SHK_BETRIEB;
}
