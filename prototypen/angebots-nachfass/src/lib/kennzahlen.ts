/** Auswertung: Wie viel Geld liegt in offenen Angeboten, wie gut ist die Auftragsquote? */
import { plusTage, tageZwischen, type IsoDatum } from "./datum";
import type { Absagegrund, Angebot } from "./typen";

export interface Kennzahlen {
  offenAnzahl: number;
  offenSumme: number;
  entschieden: number;
  angenommen: number;
  quoteAnzahl: number;
  quoteWert: number;
  tageBisEntscheidung: number | null;
  /** Quote bei Angeboten mit mindestens einem Nachfass-Kontakt vs. ohne */
  quoteMitNachfassen: number | null;
  quoteOhneNachfassen: number | null;
  gruende: Record<Absagegrund, number>;
}

const teile = (a: number, b: number) => (b === 0 ? 0 : a / b);

export function kennzahlen(angebote: Angebot[], heute: IsoDatum, zeitraumTage = 90): Kennzahlen {
  const ab = plusTage(heute, -zeitraumTage);
  const offen = angebote.filter((a) => a.status === "offen");
  const entschieden = angebote.filter((a) => a.status !== "offen" && a.entschiedenAm && a.entschiedenAm >= ab && a.entschiedenAm <= heute);
  const angenommen = entschieden.filter((a) => a.status === "angenommen");
  const summe = (l: Angebot[]) => l.reduce((s, a) => s + a.betrag, 0);
  const mit = entschieden.filter((a) => a.kontakte.length > 0);
  const ohne = entschieden.filter((a) => a.kontakte.length === 0);
  const quote = (l: Angebot[]) => (l.length === 0 ? null : teile(l.filter((a) => a.status === "angenommen").length, l.length));
  const gruende: Record<Absagegrund, number> = { preis: 0, termin: 0, anderer_anbieter: 0, projekt_verschoben: 0, keine_rueckmeldung: 0, sonstiges: 0 };
  for (const a of entschieden) if (a.status === "abgelehnt") gruende[a.absageGrund ?? "sonstiges"]++;
  const dauer = entschieden.map((a) => tageZwischen(a.versendetAm, a.entschiedenAm!));
  return {
    offenAnzahl: offen.length,
    offenSumme: summe(offen),
    entschieden: entschieden.length,
    angenommen: angenommen.length,
    quoteAnzahl: teile(angenommen.length, entschieden.length),
    quoteWert: teile(summe(angenommen), summe(entschieden)),
    tageBisEntscheidung: dauer.length ? Math.round(dauer.reduce((s, d) => s + d, 0) / dauer.length) : null,
    quoteMitNachfassen: quote(mit),
    quoteOhneNachfassen: quote(ohne),
    gruende,
  };
}

export const GRUND_TEXT: Record<Absagegrund, string> = {
  preis: "Preis zu hoch",
  termin: "Termin passt nicht",
  anderer_anbieter: "anderer Anbieter",
  projekt_verschoben: "Projekt verschoben",
  keine_rueckmeldung: "keine Rückmeldung",
  sonstiges: "sonstiges",
};
