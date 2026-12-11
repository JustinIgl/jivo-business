import { imBereich, plusTage, tageZwischen, type Woche } from "./datum";
import type { Aktivitaet, Kanal, Kennzahlen, Objekt, ThemaAnzahl, Zahlen } from "./typen";

function zaehle(akt: Aktivitaet[], von: string, bis: string): Zahlen {
  const drin = akt.filter((a) => imBereich(a.datum, von, bis));
  return {
    anfragen: drin.filter((a) => a.typ === "anfrage").length,
    exposes: drin.filter((a) => a.typ === "expose").length,
    besichtigungen: drin.filter((a) => a.typ === "besichtigung" && a.status === "durchgefuehrt").length,
    angebote: drin.filter((a) => a.typ === "angebot").length,
  };
}

/** Themen zählen, Schreibweise vereinheitlichen, häufigste zuerst. */
export function zaehleThemen(listen: string[][]): ThemaAnzahl[] {
  const zaehler = new Map<string, { thema: string; anzahl: number }>();
  for (const thema of listen.flat()) {
    const t = thema.trim();
    if (!t) continue;
    const schluessel = t.toLocaleLowerCase("de-DE");
    const e = zaehler.get(schluessel) ?? { thema: t, anzahl: 0 };
    e.anzahl += 1;
    zaehler.set(schluessel, e);
  }
  return [...zaehler.values()].sort((a, b) => b.anzahl - a.anzahl || a.thema.localeCompare(b.thema, "de"));
}

export function berechneKennzahlen(objekt: Objekt, aktivitaeten: Aktivitaet[], w: Woche): Kennzahlen {
  const eigene = aktivitaeten.filter((a) => !Number.isNaN(Date.parse(a.datum)));
  const vorwocheVon = plusTage(w.von, -7);
  const vorwocheBis = plusTage(w.von, -1);

  const kanaeleMap = new Map<Kanal, number>();
  for (const a of eigene) {
    if (a.typ === "anfrage" && imBereich(a.datum, w.von, w.bis)) kanaeleMap.set(a.kanal, (kanaeleMap.get(a.kanal) ?? 0) + 1);
  }

  const besichtigtMitFeedback = eigene.filter(
    (a): a is Extract<Aktivitaet, { typ: "besichtigung" }> =>
      a.typ === "besichtigung" && a.status === "durchgefuehrt" && !!a.feedback && imBereich(a.datum, w.von, w.bis),
  );
  const fb = besichtigtMitFeedback.map((b) => b.feedback!);

  const naechsteWocheVon = plusTage(w.bis, 1);
  const naechsteWocheBis = plusTage(w.bis, 7);

  return {
    woche: { von: w.von, bis: w.bis, kw: w.kw, jahr: w.jahr },
    dieseWoche: zaehle(eigene, w.von, w.bis),
    vorwoche: zaehle(eigene, vorwocheVon, vorwocheBis),
    seitStart: zaehle(eigene, objekt.onlineSeit, w.bis),
    tageOnline: Math.max(0, tageZwischen(objekt.onlineSeit, w.bis) + 1),
    kanaele: [...kanaeleMap.entries()].map(([kanal, anzahl]) => ({ kanal, anzahl })).sort((a, b) => b.anzahl - a.anzahl),
    feedback: {
      anzahl: fb.length,
      positiv: fb.filter((f) => f.stimmung === "positiv").length,
      neutral: fb.filter((f) => f.stimmung === "neutral").length,
      negativ: fb.filter((f) => f.stimmung === "negativ").length,
      gefallen: zaehleThemen(fb.map((f) => f.gefallen)),
      bedenken: zaehleThemen(fb.map((f) => f.bedenken)),
    },
    geplanteBesichtigungen: eigene.filter(
      (a) => a.typ === "besichtigung" && a.status === "geplant" && imBereich(a.datum, naechsteWocheVon, naechsteWocheBis),
    ).length,
  };
}
