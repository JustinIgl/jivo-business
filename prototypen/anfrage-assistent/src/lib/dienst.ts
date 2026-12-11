/** Zusammenspiel für Seiten und Schnittstelle. */
import { bewerteAnfrage } from "./bewertung";
import type { IsoDatum } from "./datum";
import { BEISPIEL_ANFRAGEN } from "./mock-daten";
import type { Anfrage, Betrieb } from "./typen";

const RANG = { sofort: 0, hoch: 1, normal: 2, niedrig: 3 } as const;

export function posteingang(betrieb: Betrieb, heute: IsoDatum) {
  const anfragen: Anfrage[] = structuredClone(BEISPIEL_ANFRAGEN[betrieb.schluessel] ?? []);
  return anfragen
    .map((a) => ({ anfrage: a, ergebnis: bewerteAnfrage(a, betrieb, heute) }))
    .sort((x, y) => RANG[x.ergebnis.prioritaet] - RANG[y.ergebnis.prioritaet] || y.anfrage.eingang.localeCompare(x.anfrage.eingang));
}

export function findeAnfrage(id: string): { anfrage: Anfrage; schluessel: string } | undefined {
  for (const [schluessel, liste] of Object.entries(BEISPIEL_ANFRAGEN)) {
    const a = liste.find((x) => x.id === id);
    if (a) return { anfrage: structuredClone(a), schluessel };
  }
  return undefined;
}
