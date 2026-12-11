/**
 * Nachfass-Regeln: Was ist bei diesem Angebot als Nächstes dran?
 * Höchstens drei Kontakte, danach wird das Angebot abgeschlossen – niemand wird bedrängt.
 */
import { deutsch, naechsterWerktag, plusTage, tageZwischen, type IsoDatum } from "./datum";
import type { Angebot, Konfiguration, Schritt, Stufe } from "./typen";

const spaeter = (a: IsoDatum, b: IsoDatum) => (a > b ? a : b);

export function istEilig(a: Angebot, k: Konfiguration): boolean {
  return !!a.ausfuehrungAb && tageZwischen(a.versendetAm, a.ausfuehrungAb) <= k.eiligTage;
}

export function stufenFuer(a: Angebot, k: Konfiguration): Stufe[] {
  const basis = istEilig(a, k) ? k.eiligeStufen : k.stufen;
  return basis.map((s) => (s.stufe === 1 && a.betrag >= k.anrufAbBetrag ? { ...s, art: "anruf" } : s));
}

export function letzterKontakt(a: Angebot): IsoDatum | undefined {
  return a.kontakte.map((x) => x.datum).sort().at(-1);
}

export function naechsterSchritt(a: Angebot, k: Konfiguration, heute: IsoDatum): Schritt {
  if (a.status !== "offen") return { typ: "keiner", grund: a.status === "angenommen" ? "Auftrag erteilt" : "Abgelehnt" };
  if (a.nichtNachfassen) return { typ: "keiner", grund: "Kunde möchte keine Nachfragen – nur noch auf Rückmeldung warten" };
  if (a.kontakte.some((x) => x.ergebnis === "rueckmeldung")) return { typ: "keiner", grund: "Kunde hat sich gemeldet – Entscheidung ist in Arbeit" };

  const stufen = stufenFuer(a, k);
  const erledigt = Math.max(0, ...a.kontakte.map((x) => x.stufe));
  const letzter = letzterKontakt(a);
  const fruehestens = letzter ? plusTage(letzter, k.mindestAbstand) : a.versendetAm;
  const naechste = stufen.find((s) => s.stufe === erledigt + 1);

  // Gültigkeit läuft bald ab und es gab in den letzten Tagen keinen Kontakt → Hinweis hat Vorrang vor späteren Stufen
  if (a.gueltigBis && naechste) {
    const warnAb = plusTage(a.gueltigBis, -k.gueltigkeitVorlauf);
    const stufeFaellig = naechsterWerktag(spaeter(plusTage(a.versendetAm, naechste.nachTagen), fruehestens));
    if (heute >= warnAb && heute <= a.gueltigBis && stufeFaellig > heute && (!letzter || tageZwischen(letzter, heute) >= k.mindestAbstand)) {
      return { typ: "gueltigkeit", art: "mail", faelligAm: heute, grund: `Angebot gilt nur noch bis ${deutsch(a.gueltigBis)}` };
    }
  }

  if (naechste) {
    const faelligAm = naechsterWerktag(spaeter(plusTage(a.versendetAm, naechste.nachTagen), fruehestens));
    const eilig = istEilig(a, k) ? " (eilig: Kunde will bald starten)" : "";
    return { typ: "nachfassen", stufe: naechste.stufe, art: naechste.art, faelligAm, grund: `Stufe ${naechste.stufe} von ${stufen.length}${eilig}` };
  }
  const faelligAm = naechsterWerktag(plusTage(letzter ?? a.versendetAm, k.abschlussNachTagen));
  return { typ: "abschliessen", faelligAm, grund: `Alle ${stufen.length} Kontakte erfolgt, keine Entscheidung – als verloren markieren und Grund notieren` };
}

export interface Aufgabe {
  angebot: Angebot;
  schritt: Exclude<Schritt, { typ: "keiner" }>;
  ueberfaelligTage: number;
}

/** Heute-Liste: alles, was heute oder früher fällig ist, größte Beträge zuerst. */
export function heuteListe(angebote: Angebot[], k: Konfiguration, heute: IsoDatum): Aufgabe[] {
  const liste: Aufgabe[] = [];
  for (const a of angebote) {
    const s = naechsterSchritt(a, k, heute);
    if (s.typ === "keiner" || s.faelligAm > heute) continue;
    liste.push({ angebot: a, schritt: s, ueberfaelligTage: tageZwischen(s.faelligAm, heute) });
  }
  return liste.sort((x, y) => y.angebot.betrag - x.angebot.betrag);
}
