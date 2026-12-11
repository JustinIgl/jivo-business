import type { Konfiguration } from "./typen";

/** Standard-Konfiguration (Beispielbetrieb, erfunden). Für einen Kunden nur diese Werte anpassen. */
export const KONFIGURATION: Konfiguration = {
  betrieb: "Muster Haustechnik GmbH",
  absender: "Ihr Team der Muster Haustechnik",
  telefon: "0711 000000-0",
  stufen: [
    { stufe: 1, nachTagen: 3, art: "mail" },
    { stufe: 2, nachTagen: 10, art: "anruf" },
    { stufe: 3, nachTagen: 21, art: "mail" },
  ],
  eiligeStufen: [
    { stufe: 1, nachTagen: 2, art: "anruf" },
    { stufe: 2, nachTagen: 5, art: "mail" },
    { stufe: 3, nachTagen: 9, art: "anruf" },
  ],
  eiligTage: 21,
  anrufAbBetrag: 10000,
  abschlussNachTagen: 14,
  mindestAbstand: 2,
  gueltigkeitVorlauf: 5,
};
