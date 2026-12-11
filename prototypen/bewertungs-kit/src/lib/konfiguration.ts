import type { Konfiguration } from "./typen";

/** Beispielbetrieb (erfunden). Place ID ist ein Platzhalter. */
export const KONFIGURATION: Konfiguration = {
  betrieb: "Muster Haustechnik GmbH",
  absender: "Ihr Team der Muster Haustechnik",
  telefon: "0711 000000-0",
  placeId: "PLATZHALTER_PLACE_ID",
  wartezeitTage: 3,
  erinnerungNachTagen: 7,
  sperrfristMonate: 12,
  zeitfensterTage: 45,
};

/** Direkter Link auf das Bewertungsfenster des Google-Unternehmensprofils. */
export function bewertungsLink(placeId: string): string {
  return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`;
}
