import type { Konfiguration } from "./typen";

/** Beispielkanzlei (erfunden). */
export const KONFIGURATION: Konfiguration = {
  kanzlei: "Steuerkanzlei Muster",
  absender: "Ihr Team der Steuerkanzlei Muster",
  telefon: "0711 222222-0",
  veranlagungsjahr: 2026,
  saisonStart: "2027-01-15",
  erinnerungNachTagen: [21, 42],
  anrufNachTagen: 56,
  mindestAbstand: 7,
  planfrist: "2027-04-30",
  kritischTageVorFrist: 45,
  uploadWeg: "über Ihren gewohnten Upload-Weg (Upload-App oder Upload-E-Mail-Adresse der Kanzlei)",
};
