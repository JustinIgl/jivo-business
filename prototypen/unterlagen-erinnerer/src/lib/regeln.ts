/**
 * Checkliste je Mandant und Erinnerungsstufen. Läuft wie die Hausverwaltungs-Nachforderung:
 * Anschreiben → Erinnerung 1 → Erinnerung 2 → Anruf. Stoppt automatisch, sobald alles da ist.
 */
import { naechsterWerktag, plusTage, tageZwischen, type IsoDatum } from "./datum";
import { KATALOG } from "./katalog";
import type { Aktion, Konfiguration, Mandant, Position } from "./typen";

export function checkliste(m: Mandant): Position[] {
  const ausKatalog = KATALOG.filter((u) => m.merkmale.includes(u.merkmal)).map((u) => ({ id: u.id, name: u.name, hinweis: u.hinweis, elektronisch: !!u.elektronisch }));
  const zusatz = (m.zusatz ?? []).map((z) => ({ ...z, elektronisch: false }));
  return [...ausKatalog, ...zusatz].map((p) => ({ ...p, status: m.status[p.id]?.status ?? "offen", datum: m.status[p.id]?.datum }));
}

/** Elektronisch vorliegende Daten zählen nicht als „fehlend“ – sie werden nur als Hinweis genannt. */
export function offenePositionen(m: Mandant): Position[] {
  return checkliste(m).filter((p) => p.status === "offen" && !p.elektronisch);
}

export function vollstaendigkeit(m: Mandant): number {
  const relevant = checkliste(m).filter((p) => !p.elektronisch);
  if (relevant.length === 0) return 1;
  return relevant.filter((p) => p.status !== "offen").length / relevant.length;
}

export function naechsteAktion(m: Mandant, k: Konfiguration): Aktion {
  if (offenePositionen(m).length === 0) return { typ: "bereit" };
  if (!m.anschreibenAm) return { typ: "anschreiben", faelligAm: k.saisonStart };
  const letzte = [m.anschreibenAm, ...m.erinnerungen].sort().at(-1)!;
  const n = m.erinnerungen.length;
  if (n < k.erinnerungNachTagen.length) {
    const plan = plusTage(m.anschreibenAm, k.erinnerungNachTagen[n]);
    const minimum = plusTage(letzte, k.mindestAbstand);
    return { typ: "erinnerung", stufe: n + 1, faelligAm: naechsterWerktag(plan > minimum ? plan : minimum) };
  }
  return { typ: "anruf", faelligAm: naechsterWerktag(plusTage(m.anschreibenAm, k.anrufNachTagen)) };
}

export type Ampel = "gruen" | "gelb" | "rot";
export function ampel(m: Mandant, k: Konfiguration, heute: IsoDatum): Ampel {
  if (offenePositionen(m).length === 0) return "gruen";
  const a = naechsteAktion(m, k);
  if (a.typ === "anruf" && a.faelligAm <= heute) return "rot";
  if (tageZwischen(heute, k.planfrist) <= k.kritischTageVorFrist && vollstaendigkeit(m) < 0.5) return "rot";
  return "gelb";
}

export function heuteFaellig(alle: Mandant[], k: Konfiguration, heute: IsoDatum) {
  return alle
    .map((m) => ({ mandant: m, aktion: naechsteAktion(m, k) }))
    .filter((x) => x.aktion.typ !== "bereit" && x.aktion.faelligAm <= heute);
}

/** Kanzlei-Steuerung: wer ist bereit zur Bearbeitung (seit wann) – hilft, die Saison gleichmäßig zu verteilen. */
export function bereitZurBearbeitung(alle: Mandant[]) {
  return alle
    .filter((m) => offenePositionen(m).length === 0)
    .map((m) => ({ mandant: m, seit: Object.values(m.status).map((s) => s.datum ?? "").sort().at(-1) ?? "" }))
    .sort((a, b) => a.seit.localeCompare(b.seit));
}
