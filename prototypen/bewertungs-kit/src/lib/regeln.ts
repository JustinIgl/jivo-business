/**
 * Wann darf wer wie um eine Bewertung gebeten werden?
 * - E-Mail nur mit dokumentierter Einwilligung (BGH, Urt. v. 10.07.2018 – VI ZR 225/17: Bewertungsbitte per Mail = Werbung).
 * - Ohne Einwilligung: persönlich fragen bzw. QR-Karte übergeben.
 * - Höchstens eine Erinnerung, Sperrfrist je Person, kein Nachfragen nach Widerruf oder erfolgter Bewertung.
 * Keine Rechtsberatung – vor Echtbetrieb anwaltlich prüfen lassen.
 */
import { naechsterWerktag, plusTage, tageZwischen, type IsoDatum } from "./datum";
import type { Abschluss, Aktion, Konfiguration } from "./typen";

export function plusMonate(d: IsoDatum, n: number): IsoDatum {
  const [j, m, t] = d.split("-").map(Number);
  const ziel = new Date(Date.UTC(j, m - 1 + n, 1));
  const letzter = new Date(Date.UTC(ziel.getUTCFullYear(), ziel.getUTCMonth() + 1, 0)).getUTCDate();
  ziel.setUTCDate(Math.min(t, letzter));
  return ziel.toISOString().slice(0, 10);
}

/** Wurde dieselbe Person (gleiche E-Mail) innerhalb der Sperrfrist schon über einen anderen Auftrag gefragt? */
export function zuletztGefragt(a: Abschluss, alle: Abschluss[]): IsoDatum | undefined {
  const mail = a.kunde.email?.toLowerCase();
  if (!mail) return undefined;
  return alle
    .filter((x) => x.id !== a.id && x.kunde.email?.toLowerCase() === mail)
    .flatMap((x) => x.anfragen.map((y) => y.datum))
    .sort()
    .at(-1);
}

export function naechsteAktion(a: Abschluss, alle: Abschluss[], k: Konfiguration, heute: IsoDatum): Aktion {
  if (a.bewertetAm) return { typ: "keine", grund: "Hat bereits bewertet – danke!" };
  if (a.widerrufenAm) return { typ: "keine", grund: "Einwilligung widerrufen – nicht mehr fragen" };
  const frueher = zuletztGefragt(a, alle);
  if (frueher && plusMonate(frueher, k.sperrfristMonate) > heute) return { typ: "keine", grund: `Bei einem anderen Auftrag am ${frueher} schon gefragt (Sperrfrist)` };

  if (!a.einwilligung || !a.kunde.email) {
    if (a.anfragen.some((x) => x.art === "karte")) return { typ: "keine", grund: "QR-Karte wurde übergeben – keine Mail ohne Einwilligung" };
    return { typ: "persoenlich", grund: "Keine Einwilligung für E-Mail: bei der Abnahme persönlich fragen und QR-Karte übergeben" };
  }
  if (a.einwilligung.erteiltAm > heute) return { typ: "keine", grund: "Einwilligung liegt in der Zukunft – Datum prüfen" };

  if (tageZwischen(a.abgeschlossenAm, heute) > k.zeitfensterTage) return { typ: "keine", grund: `Abschluss liegt über ${k.zeitfensterTage} Tage zurück – nicht mehr fragen` };

  const mails = a.anfragen.filter((x) => x.art === "mail" || x.art === "erinnerung").sort((x, y) => x.datum.localeCompare(y.datum));
  if (mails.length === 0) return { typ: "mail", faelligAm: naechsterWerktag(plusTage(a.abgeschlossenAm, k.wartezeitTage)), grund: `${k.wartezeitTage} Tage nach Abschluss` };
  if (mails.length === 1) return { typ: "erinnerung", faelligAm: naechsterWerktag(plusTage(mails[0].datum, k.erinnerungNachTagen)), grund: "einzige Erinnerung" };
  return { typ: "keine", grund: "Anfrage und Erinnerung erfolgt – nicht weiter nachfragen" };
}

export function faellig(alle: Abschluss[], k: Konfiguration, heute: IsoDatum) {
  return alle
    .map((a) => ({ abschluss: a, aktion: naechsteAktion(a, alle, k, heute) }))
    .filter(({ aktion }) => aktion.typ === "persoenlich" || ((aktion.typ === "mail" || aktion.typ === "erinnerung") && aktion.faelligAm <= heute));
}

export function kennzahlen(alle: Abschluss[]) {
  const mitEinwilligung = alle.filter((a) => a.einwilligung && !a.widerrufenAm).length;
  const gefragt = alle.filter((a) => a.anfragen.length > 0);
  const bewertet = alle.filter((a) => a.bewertetAm).length;
  return {
    abschluesse: alle.length,
    einwilligungsquote: alle.length ? mitEinwilligung / alle.length : 0,
    gefragt: gefragt.length,
    bewertet,
    rueckmeldequote: gefragt.length ? gefragt.filter((a) => a.bewertetAm).length / gefragt.length : 0,
  };
}
