/**
 * Pflichtangaben-Check für Immobilienanzeigen (Idee #4).
 * Grundlage: § 87 Gebäudeenergiegesetz – seit 29.07.2026 „Gebäudemodernisierungsgesetz“
 * (GModG), Wortlaut von § 87 unverändert. Prüfstand: 10.12.2026.
 * Achtung: Zum 01.01.2027 sind Änderungen bei den Energieausweisen (§§ 80 ff.)
 * angekündigt – Regeln vor dem Echtbetrieb neu prüfen.
 */
import type { IsoDatum } from "../datum";
import type { Befund, Effizienzklasse, Energieausweis, Objekt } from "../typen";

/**
 * Klassengrenzen für Wohngebäude in kWh/(m²·a), Endenergie (Anlage 10 GEG/GModG).
 * Wert < Obergrenze → Klasse.
 */
export const KLASSEN_GRENZEN: { klasse: Effizienzklasse; bis: number }[] = [
  { klasse: "A+", bis: 30 },
  { klasse: "A", bis: 50 },
  { klasse: "B", bis: 75 },
  { klasse: "C", bis: 100 },
  { klasse: "D", bis: 130 },
  { klasse: "E", bis: 160 },
  { klasse: "F", bis: 200 },
  { klasse: "G", bis: 250 },
  { klasse: "H", bis: Number.POSITIVE_INFINITY },
];

export function klasseFuerKennwert(kwh: number): Effizienzklasse {
  return KLASSEN_GRENZEN.find((g) => kwh < g.bis)!.klasse;
}

export interface FehlendeAngabe {
  feld: string;
  text: string;
}

/** Welche Pflichtangaben fehlen? Reine Funktion, unabhängig vom Objektstatus. */
export function fehlendePflichtangaben(ea: Energieausweis, gebaeude: "wohn" | "nichtwohn"): FehlendeAngabe[] {
  const fehlt: FehlendeAngabe[] = [];
  if (!ea.art) fehlt.push({ feld: "art", text: "Art des Energieausweises (Bedarf/Verbrauch)" });
  if (ea.endenergieKwh === undefined) {
    fehlt.push({
      feld: "endenergie",
      text: gebaeude === "wohn" ? "Endenergiebedarf bzw. -verbrauch" : "Endenergie für Wärme",
    });
  }
  if (gebaeude === "nichtwohn" && ea.endenergieStromKwh === undefined) {
    fehlt.push({ feld: "strom", text: "Endenergie für Strom (bei Nichtwohngebäuden getrennt anzugeben)" });
  }
  if (!ea.energietraeger?.trim()) fehlt.push({ feld: "energietraeger", text: "Wesentlicher Energieträger der Heizung" });
  if (gebaeude === "wohn") {
    if (!ea.baujahr) fehlt.push({ feld: "baujahr", text: "Baujahr laut Energieausweis" });
    if (!ea.effizienzklasse) fehlt.push({ feld: "klasse", text: "Energieeffizienzklasse" });
  }
  return fehlt;
}

/** Text für die Anzeige, z. B. „Energieverbrauchsausweis, 132 kWh/(m²·a), Erdgas, Baujahr 1994, Klasse E“. */
export function pflichtangabenText(ea: Energieausweis, gebaeude: "wohn" | "nichtwohn"): string {
  const teile: string[] = [ea.art === "bedarf" ? "Energiebedarfsausweis" : "Energieverbrauchsausweis"];
  const wort = ea.art === "bedarf" ? "Endenergiebedarf" : "Endenergieverbrauch";
  if (gebaeude === "wohn") {
    teile.push(`${wort} ${ea.endenergieKwh ?? "?"} kWh/(m²·a)`);
  } else {
    teile.push(`${wort} Wärme ${ea.endenergieKwh ?? "?"} kWh/(m²·a), Strom ${ea.endenergieStromKwh ?? "?"} kWh/(m²·a)`);
  }
  teile.push(`wesentlicher Energieträger: ${ea.energietraeger || "?"}`);
  if (gebaeude === "wohn") {
    teile.push(`Baujahr ${ea.baujahr ?? "?"}`);
    teile.push(`Energieeffizienzklasse ${ea.effizienzklasse ?? "?"}`);
  }
  return teile.join(", ");
}

export function pflichtangabenRegel(o: Objekt, _heute: IsoDatum): Befund[] {
  const relevant = o.veroeffentlicht || o.phase === "vermarktung";
  if (!relevant || o.phase === "abgeschlossen") return [];
  const befunde: Befund[] = [];
  const schwere = o.veroeffentlicht ? "rot" : "gelb";
  const wann = o.veroeffentlicht ? "Die Anzeige ist bereits online – Abmahnrisiko." : "Vor der Veröffentlichung ergänzen.";

  const ea = o.energieausweis;
  if (o.energieausweisStatus === "liegt_vor" && ea) {
    const fehlt = fehlendePflichtangaben(ea, o.gebaeude);
    if (fehlt.length > 0) {
      befunde.push({
        regel: "PA-87",
        objektId: o.id,
        bereich: "pflichtangaben",
        schwere,
        titel: `${fehlt.length} Pflichtangabe${fehlt.length > 1 ? "n" : ""} nach § 87 fehlt`,
        begruendung: `Fehlt: ${fehlt.map((f) => f.text).join("; ")}. ${wann}`,
        naechsterSchritt: "Werte aus dem Energieausweis im CRM ergänzen und Anzeige aktualisieren.",
      });
    }
    if (ea.kennwertTyp && ea.kennwertTyp !== ea.art) {
      befunde.push({
        regel: "PA-TYP",
        objektId: o.id,
        bereich: "pflichtangaben",
        schwere,
        titel: "Kennwert passt nicht zur Ausweisart",
        begruendung: `Ausweisart „${ea.art === "bedarf" ? "Bedarf" : "Verbrauch"}“, aber Kennwert als „${
          ea.kennwertTyp === "bedarf" ? "Bedarf" : "Verbrauch"
        }“ erfasst. ${wann}`,
        naechsterSchritt: "Ausweis ansehen und Feld für den Kennwert im CRM korrigieren.",
      });
    }
    if (o.gebaeude === "wohn" && ea.endenergieKwh !== undefined && ea.effizienzklasse) {
      const erwartet = klasseFuerKennwert(ea.endenergieKwh);
      if (erwartet !== ea.effizienzklasse) {
        befunde.push({
          regel: "PA-KL",
          objektId: o.id,
          bereich: "pflichtangaben",
          schwere: "gelb",
          titel: "Effizienzklasse unplausibel",
          begruendung: `${ea.endenergieKwh} kWh/(m²·a) entspricht Klasse ${erwartet}, erfasst ist ${ea.effizienzklasse}. Wahrscheinlich Tippfehler.`,
          naechsterSchritt: "Mit dem Ausweis abgleichen und korrigieren.",
        });
      }
    }
  }

  if (o.veroeffentlicht && !o.provisionsangabe?.trim()) {
    befunde.push({
      regel: "PA-PROV",
      objektId: o.id,
      bereich: "pflichtangaben",
      schwere: "gelb",
      titel: "Provisionsangabe fehlt in der Anzeige",
      begruendung: "Keine Pflicht aus § 87, aber üblich und wettbewerbsrechtlich empfehlenswert (Käuferprovision transparent angeben).",
      naechsterSchritt: "Provisionstext im CRM hinterlegen.",
    });
  }
  return befunde;
}
