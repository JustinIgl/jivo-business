/**
 * Eskalationsstufen für Nachforderungen bei Hausverwaltungen (Idee #10).
 * Tag 7: freundliche Erinnerung (Entwurf) · Tag 14: anrufen · Tag 21: Inhaber informieren.
 * Im Echtbetrieb liegen die Anfragen im Make-Datenspeicher des bestehenden
 * Nachforderungs-Szenarios; der Unterlagen-Scan wird nicht verändert.
 */
import { deutsch, plusTage, tageZwischen, type IsoDatum } from "../datum";
import { UNTERLAGEN_NAME, liste } from "../bezeichnungen";
import type { Befund, HvAnfrage, Objekt } from "../typen";

export const HV_STUFEN = [
  { stufe: 1, abTag: 7, name: "Erinnerung" },
  { stufe: 2, abTag: 14, name: "Anruf" },
  { stufe: 3, abTag: 21, name: "Inhaber informieren" },
] as const;

/** Stufe, die nach Tagen fällig ist (0 = noch keine). */
export function faelligeStufe(tageOffen: number): 0 | 1 | 2 | 3 {
  if (tageOffen >= 21) return 3;
  if (tageOffen >= 14) return 2;
  if (tageOffen >= 7) return 1;
  return 0;
}

/** Höchste bereits erledigte Stufe. */
export function erledigteStufe(a: HvAnfrage): 0 | 1 | 2 | 3 {
  if (a.inhaberInformiertAm) return 3;
  if (a.angerufenAm) return 2;
  if (a.erinnerungen.length > 0) return 1;
  return 0;
}

export function hvAnfrageBefund(o: Objekt, a: HvAnfrage, heute: IsoDatum): Befund | null {
  if (a.beantwortetAm) return null;
  const tage = tageZwischen(a.angefordertAm, heute);
  const faellig = faelligeStufe(tage);
  const erledigt = erledigteStufe(a);
  const was = liste(a.unterlagen.map((u) => UNTERLAGEN_NAME[u]));
  const basis = { regel: "FW-HV", objektId: o.id, bereich: "unterlagen" as const };

  if (faellig > erledigt) {
    const versaeumt = faellig - erledigt - 1;
    const hinweis = versaeumt > 0 ? ` ${versaeumt === 1 ? "Eine frühere Stufe wurde" : "Frühere Stufen wurden"} übersprungen.` : "";
    const frist = plusTage(a.angefordertAm, HV_STUFEN[faellig - 1].abTag);
    if (faellig === 3) {
      return {
        ...basis,
        schwere: "rot",
        titel: `${a.verwaltung} antwortet seit ${tage} Tagen nicht`,
        begruendung: `Angefordert am ${deutsch(a.angefordertAm)}: ${was}.${hinweis}`,
        naechsterSchritt: `Inhaber informieren und gemeinsam entscheiden (z. B. Eigentümer bitten, selbst bei der Verwaltung nachzufragen). Telefon: ${a.telefon}`,
        frist,
      };
    }
    if (faellig === 2) {
      return {
        ...basis,
        schwere: "gelb",
        titel: `${a.verwaltung} anrufen (seit ${tage} Tagen offen)`,
        begruendung: `Angefordert am ${deutsch(a.angefordertAm)}: ${was}.${hinweis}`,
        naechsterSchritt: `Verwaltung anrufen: ${a.telefon}. Ergebnis im CRM notieren.`,
        frist,
      };
    }
    return {
      ...basis,
      schwere: "gelb",
      titel: `Erinnerung an ${a.verwaltung} senden`,
      begruendung: `Seit ${tage} Tagen keine Antwort. Angefordert: ${was}.`,
      naechsterSchritt: "Freundliche Erinnerung prüfen und senden (Entwurf liegt bereit).",
      frist,
    };
  }

  const naechste = HV_STUFEN.find((s) => s.stufe === erledigt + 1);
  return {
    ...basis,
    schwere: "info",
    titel: `Warten auf ${a.verwaltung} (${tage} Tage)`,
    begruendung: `Angefordert am ${deutsch(a.angefordertAm)}: ${was}.`,
    naechsterSchritt: naechste
      ? `Nächste Stufe „${naechste.name}“ am ${deutsch(plusTage(a.angefordertAm, naechste.abTag))}.`
      : "Alle Stufen ausgeschöpft – mit dem Inhaber das weitere Vorgehen festlegen.",
    frist: naechste ? plusTage(a.angefordertAm, naechste.abTag) : undefined,
  };
}

export function hvEskalationRegel(o: Objekt, heute: IsoDatum): Befund[] {
  if (o.phase === "abgeschlossen") return [];
  return o.hvAnfragen.map((a) => hvAnfrageBefund(o, a, heute)).filter((b): b is Befund => b !== null);
}
