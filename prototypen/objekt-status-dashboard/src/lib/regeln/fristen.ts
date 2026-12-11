/**
 * Fristen-Wächter: Grundbuchauszug, Energieausweis, Notarentwurf, Finanzierung.
 * Rechtsgrundlagen sind im README genannt. Keine Rechtsberatung – Regeln mit BEG
 * und im Zweifel mit dem Notar abstimmen.
 */
import { deutsch, istVor, plusMonate, plusTage, tageZwischen, type IsoDatum } from "../datum";
import type { Befund, Objekt } from "../typen";

/** Ab wie vielen Monaten ein Grundbuchauszug als veraltet gilt (Praxiswert, viele Notare/Banken). */
export const GRUNDBUCH_MAX_MONATE = 3;
/** Vorwarnzeit für ablaufende Energieausweise in Tagen. */
export const ENERGIEAUSWEIS_VORWARNUNG_TAGE = 90;
/** Ab diesem Tag gilt die GModG-Neufassung der §§ 79 ff.; die Ausnahme für Baudenkmäler entfällt. */
export const DENKMAL_AUSNAHME_ENDET = "2027-01-01";
/** Notar: Vertragsentwurf soll dem Verbraucher im Regelfall 2 Wochen vorher vorliegen (§ 17 Abs. 2a BeurkG). */
export const NOTAR_ENTWURF_VORLAUF_TAGE = 14;

export function grundbuchRegel(o: Objekt, heute: IsoDatum): Befund[] {
  if (o.phase === "abgeschlossen" || o.phase === "aufnahme") return [];
  const gb = o.unterlagen.find((u) => u.typ === "grundbuchauszug" && u.status === "vorhanden");
  if (!gb?.stand) return []; // fehlender Auszug → Unterlagen-Regel
  const veraltetAb = plusMonate(gb.stand, GRUNDBUCH_MAX_MONATE);
  const kurzVorNotar = o.phase === "reserviert" || o.phase === "notar";

  if (!istVor(heute, veraltetAb)) {
    return [
      {
        regel: "FW-GB",
        objektId: o.id,
        bereich: "unterlagen",
        schwere: kurzVorNotar ? "rot" : "info",
        titel: "Grundbuchauszug älter als 3 Monate",
        begruendung: `Auszug vom ${deutsch(gb.stand)}, seit ${deutsch(veraltetAb)} veraltet.`,
        naechsterSchritt: kurzVorNotar
          ? "Aktuellen Grundbuchauszug anfordern, bevor die Daten an den Notar gehen."
          : "Vor der Notarvorbereitung einen aktuellen Auszug anfordern.",
        frist: kurzVorNotar ? heute : undefined,
      },
    ];
  }
  const termin = o.notar?.termin;
  if (termin && !istVor(termin, veraltetAb)) {
    return [
      {
        regel: "FW-GB",
        objektId: o.id,
        bereich: "unterlagen",
        schwere: "gelb",
        titel: "Grundbuchauszug ist zum Notartermin veraltet",
        begruendung: `Auszug vom ${deutsch(gb.stand)} ist am Termin ${deutsch(termin)} älter als 3 Monate.`,
        naechsterSchritt: "Neuen Auszug rechtzeitig vor dem Termin anfordern.",
        frist: plusTage(termin, -NOTAR_ENTWURF_VORLAUF_TAGE),
      },
    ];
  }
  return [];
}

export function energieausweisRegel(o: Objekt, heute: IsoDatum): Befund[] {
  if (o.phase === "abgeschlossen") return [];
  if (o.denkmalschutz) {
    // Ab 01.01.2027 entfällt laut Fachpresse die Ausnahme für Baudenkmäler (§ 79 Abs. 4 GEG a. F.).
    const abStichtag = !istVor(heute, DENKMAL_AUSNAHME_ENDET);
    if (!abStichtag) {
      return [
        {
          regel: "FW-EA-DM",
          objektId: o.id,
          bereich: "pflichtangaben",
          schwere: "info",
          titel: "Baudenkmal: Ausnahme vom Energieausweis endet voraussichtlich am 01.01.2027",
          begruendung:
            "Das GModG übernimmt die Ausnahme für Baudenkmäler nach dem Wortlaut nicht mehr. Bis 31.12.2026 ist kein Ausweis nötig.",
          naechsterSchritt: "Wenn das Objekt 2027 noch vermarktet wird: Energieausweis rechtzeitig mit dem Eigentümer klären.",
          frist: DENKMAL_AUSNAHME_ENDET,
        },
      ];
    }
    if (o.energieausweisStatus === "nicht_erforderlich" || !o.energieausweis) {
      return [
        {
          regel: "FW-EA-DM",
          objektId: o.id,
          bereich: "pflichtangaben",
          schwere: "gelb",
          titel: "Baudenkmal: Energieausweis seit 01.01.2027 voraussichtlich erforderlich",
          begruendung: "Die Ausnahme für Baudenkmäler ist mit dem GModG entfallen (nach dem Wortlaut, noch nicht gerichtlich geklärt).",
          naechsterSchritt: "Energieausweis beauftragen oder die Ausnahme rechtlich prüfen lassen.",
        },
      ];
    }
  }
  if (o.energieausweisStatus === "nicht_erforderlich") return [];
  const imMarkt = o.veroeffentlicht || o.phase !== "aufnahme";

  if (o.energieausweisStatus === "fehlt" || o.energieausweisStatus === "beantragt") {
    const beantragt = o.energieausweisStatus === "beantragt";
    return [
      {
        regel: "FW-EA",
        objektId: o.id,
        bereich: "pflichtangaben",
        schwere: imMarkt && !beantragt ? "rot" : imMarkt ? "gelb" : "info",
        titel: beantragt ? "Energieausweis beantragt, liegt noch nicht vor" : "Energieausweis fehlt",
        begruendung:
          "Der Ausweis muss Kaufinteressenten spätestens bei der Besichtigung vorgelegt und nach dem Kauf übergeben werden.",
        naechsterSchritt: beantragt
          ? "Beim Aussteller nach dem Liefertermin fragen; Besichtigungen erst danach planen."
          : "Energieausweis beim Eigentümer anfordern oder beauftragen.",
      },
    ];
  }

  const ea = o.energieausweis;
  if (!ea) {
    return [
      {
        regel: "FW-EA",
        objektId: o.id,
        bereich: "pflichtangaben",
        schwere: "gelb",
        titel: "Energieausweis als vorhanden markiert, aber keine Daten erfasst",
        begruendung: "Ohne Daten kann weder die Gültigkeit noch die Anzeige geprüft werden.",
        naechsterSchritt: "Daten aus dem Ausweis im CRM erfassen.",
      },
    ];
  }

  if (!istVor(heute, ea.gueltigBis)) {
    return [
      {
        regel: "FW-EA",
        objektId: o.id,
        bereich: "pflichtangaben",
        schwere: "rot",
        titel: "Energieausweis abgelaufen",
        begruendung: `Gültig bis ${deutsch(ea.gueltigBis)}.`,
        naechsterSchritt: "Neuen Energieausweis beauftragen; Anzeige bis dahin prüfen.",
        frist: ea.gueltigBis,
      },
    ];
  }
  const rest = tageZwischen(heute, ea.gueltigBis);
  if (rest <= ENERGIEAUSWEIS_VORWARNUNG_TAGE) {
    return [
      {
        regel: "FW-EA",
        objektId: o.id,
        bereich: "pflichtangaben",
        schwere: "gelb",
        titel: `Energieausweis läuft in ${rest} Tagen ab`,
        begruendung: `Gültig bis ${deutsch(ea.gueltigBis)}.`,
        naechsterSchritt: istVor(ea.gueltigBis, DENKMAL_AUSNAHME_ENDET)
          ? "Mit dem Eigentümer klären, ob ein neuer Ausweis beauftragt wird."
          : "Mit dem Eigentümer klären, ob ein neuer Ausweis beauftragt wird. Ein ab 01.01.2027 ausgestellter Ausweis ist digital und bringt neue Pflichtangaben für die Anzeige (Primärenergie, Ausstellungsdatum).",
        frist: ea.gueltigBis,
      },
    ];
  }
  return [];
}

export function notarRegel(o: Objekt, heute: IsoDatum): Befund[] {
  const befunde: Befund[] = [];
  if (o.phase === "reserviert" && !o.notar) {
    befunde.push({
      regel: "FW-NO",
      objektId: o.id,
      bereich: "notar",
      schwere: "info",
      titel: "Noch kein Notar beauftragt",
      begruendung: "Objekt ist reserviert.",
      naechsterSchritt: "Notar mit Käufer abstimmen und Datenblatt vorbereiten.",
    });
    return befunde;
  }
  if (o.phase !== "notar" && o.phase !== "reserviert") return befunde;
  const n = o.notar;
  if (!n) return befunde;

  if (!n.termin) {
    befunde.push({
      regel: "FW-NO",
      objektId: o.id,
      bereich: "notar",
      schwere: o.phase === "notar" ? "gelb" : "info",
      titel: "Kein Beurkundungstermin",
      begruendung: `Notar: ${n.kanzlei}.`,
      naechsterSchritt: "Termin mit Notar, Käufer und Verkäufer abstimmen.",
    });
    return befunde;
  }

  if (istVor(n.termin, heute)) {
    befunde.push({
      regel: "FW-NO",
      objektId: o.id,
      bereich: "notar",
      schwere: "gelb",
      titel: "Notartermin liegt in der Vergangenheit",
      begruendung: `Termin war am ${deutsch(n.termin)}.`,
      naechsterSchritt: "Phase im CRM aktualisieren (beurkundet?) oder neuen Termin eintragen.",
    });
    return befunde;
  }

  const spaetestens = plusTage(n.termin, -NOTAR_ENTWURF_VORLAUF_TAGE);
  if (n.entwurfVersendetAm) {
    if (istVor(spaetestens, n.entwurfVersendetAm) && n.verbrauchervertrag) {
      const tage = tageZwischen(n.entwurfVersendetAm, n.termin);
      befunde.push({
        regel: "FW-NO14",
        objektId: o.id,
        bereich: "notar",
        schwere: "gelb",
        titel: `Entwurf nur ${tage} Tage vor dem Termin versendet`,
        begruendung:
          "Bei Verbraucherverträgen soll der Entwurf im Regelfall zwei Wochen vorher vorliegen; sonst muss der Notar die Gründe festhalten.",
        naechsterSchritt: "Mit dem Notar klären, ob der Termin gehalten werden kann.",
        frist: n.termin,
      });
    }
    return befunde;
  }

  if (!n.verbrauchervertrag) {
    befunde.push({
      regel: "FW-NO14",
      objektId: o.id,
      bereich: "notar",
      schwere: "info",
      titel: "Vertragsentwurf noch nicht versendet",
      begruendung:
        "Kein Verbrauchervertrag erfasst, die gesetzliche Zwei-Wochen-Regel greift daher nicht. Viele Notare versenden trotzdem früh.",
      naechsterSchritt: `Entwurf möglichst bis ${deutsch(spaetestens)} beim Notar anfordern.`,
      frist: spaetestens,
    });
    return befunde;
  }

  const rest = tageZwischen(heute, spaetestens);
  if (rest < 0) {
    befunde.push({
      regel: "FW-NO14",
      objektId: o.id,
      bereich: "notar",
      schwere: "rot",
      titel: "Zwei-Wochen-Frist für den Vertragsentwurf verpasst",
      begruendung: `Der Entwurf hätte bis ${deutsch(spaetestens)} beim Verbraucher sein sollen (Termin ${deutsch(n.termin)}).`,
      naechsterSchritt: "Sofort mit dem Notar sprechen: Entwurf senden und Termin ggf. verschieben.",
      frist: spaetestens,
    });
  } else {
    befunde.push({
      regel: "FW-NO14",
      objektId: o.id,
      bereich: "notar",
      schwere: rest <= 5 ? "gelb" : "info",
      titel: rest === 0 ? "Vertragsentwurf muss heute raus" : `Vertragsentwurf muss in ${rest} Tagen beim Käufer sein`,
      begruendung: `Termin ${deutsch(n.termin)} – Entwurf spätestens ${deutsch(spaetestens)} (zwei Wochen vorher).`,
      naechsterSchritt: "Datenblatt an den Notar geben und Versand des Entwurfs nachhalten.",
      frist: spaetestens,
    });
  }
  return befunde;
}

export function finanzierungRegel(o: Objekt, heute: IsoDatum): Befund[] {
  if (o.phase !== "reserviert" && o.phase !== "notar") return [];
  const f = o.finanzierung;
  if (!f) {
    return [
      {
        regel: "FW-FI",
        objektId: o.id,
        bereich: "finanzierung",
        schwere: "gelb",
        titel: "Finanzierung des Käufers nicht erfasst",
        begruendung: "Ohne Finanzierungsnachweis droht eine Terminverschiebung.",
        naechsterSchritt: "Beim Käufer Bar-/Darlehenskauf und Bank erfragen.",
      },
    ];
  }
  if (f.art === "bar" || f.status === "bestaetigt") return [];
  const termin = o.notar?.termin;
  const knapp = termin !== undefined && tageZwischen(heute, termin) <= 14;
  return [
    {
      regel: "FW-FI",
      objektId: o.id,
      bereich: "finanzierung",
      schwere: knapp ? "rot" : "gelb",
      titel: "Finanzierungsbestätigung fehlt",
      begruendung: `Status: ${f.status === "offen" ? "offen" : "in Prüfung"}${f.bank ? ` bei ${f.bank}` : ""}${
        termin ? `, Notartermin ${deutsch(termin)}` : ""
      }.`,
      naechsterSchritt: "Finanzierungsbestätigung beim Käufer bzw. der Bank anfordern.",
      frist: termin ? plusTage(termin, -7) : undefined,
    },
  ];
}
