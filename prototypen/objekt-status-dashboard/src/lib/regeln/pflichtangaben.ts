/**
 * Pflichtangaben-Check für Immobilienanzeigen (Idee #4).
 *
 * Rechtsstand (geprüft am 11.12.2026, Überblick, keine Rechtsberatung):
 * - Das Gebäudeenergiegesetz heißt seit 29.07.2026 „Gebäudemodernisierungsgesetz“ (GModG),
 *   Gesetz vom 23.07.2026, BGBl. 2026 I Nr. 226.
 * - Art. 2 dieses Gesetzes fasst §§ 79–88 und § 112 neu; diese Fassung gilt ab 01.01.2027.
 * - Welche Pflichtangaben in die Anzeige gehören, richtet sich nach dem AUSSTELLUNGSDATUM
 *   des Energieausweises, nicht nach dem Datum der Anzeige:
 *   - Ausweis vor 01.01.2027 ausgestellt (§ 112 n. F. verweist auf altes Recht, § 87 a. F.):
 *     Art, Endenergie (Nichtwohngebäude: Wärme und Strom getrennt), wesentlicher Energieträger;
 *     nur bei Wohngebäuden zusätzlich Baujahr und Effizienzklasse.
 *   - Ausweis ab 01.01.2027 ausgestellt (§ 87 n. F.): Art, Ausstellungsdatum,
 *     Jahres-Primärenergie in kWh/(m²·a) Nutzfläche, wesentliche Energieträger der Heizung,
 *     Baujahr und Effizienzklasse – für Wohn- UND Nichtwohngebäude.
 * - Effizienzklassen: Wohngebäude weiter A+ bis H nach Anlage 10 (Grenzen unverändert).
 *   Nichtwohngebäude neu A bis G nach Anlage 10a – Grenzwerte hier NICHT hinterlegt, daher
 *   keine Plausibilitätsprüfung für Nichtwohngebäude.
 * - Verbrauchsausweise sind für ab 2027 ausgestellte Ausweise nur noch für reine Wohngebäude
 *   zulässig (§ 82 Abs. 1 n. F.).
 * - Offen: Wie bei Verbrauchsausweisen die Primärenergie anzugeben ist, ist laut Fachpresse
 *   noch nicht geklärt. Das amtliche Muster des neuen Ausweises war am 24.11.2026 noch Entwurf.
 *
 * Quellen: siehe README.md dieses Prototyps, Abschnitt „Rechtsstand Pflichtangaben“.
 */
import { istVor, type IsoDatum } from "../datum";
import type { Befund, Effizienzklasse, Energieausweis, Objekt } from "../typen";

/** Ab diesem Ausstellungsdatum gilt § 87 GModG in der neuen Fassung. */
export const STICHTAG_NEUES_RECHT: IsoDatum = "2027-01-01";

export type Rechtsstand = "alt" | "neu";

export function rechtsstandFuer(ea: Pick<Energieausweis, "ausgestelltAm">): Rechtsstand {
  return istVor(ea.ausgestelltAm, STICHTAG_NEUES_RECHT) ? "alt" : "neu";
}

/**
 * Klassengrenzen für Wohngebäude in kWh/(m²·a), Endenergie (Anlage 10 GEG/GModG,
 * auch ab 2027 unverändert). Wert < Obergrenze → Klasse.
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
  return rechtsstandFuer(ea) === "neu" ? fehlendNeu(ea) : fehlendAlt(ea, gebaeude);
}

/** § 87 GEG/GModG in der bis 31.12.2026 geltenden Fassung (für Altausweise weiter maßgeblich). */
function fehlendAlt(ea: Energieausweis, gebaeude: "wohn" | "nichtwohn"): FehlendeAngabe[] {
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

/** § 87 GModG in der ab 01.01.2027 geltenden Fassung (Ausweise ab diesem Datum). */
function fehlendNeu(ea: Energieausweis): FehlendeAngabe[] {
  const fehlt: FehlendeAngabe[] = [];
  if (!ea.art) fehlt.push({ feld: "art", text: "Art des Energieausweises (Bedarf/Verbrauch)" });
  if (!ea.ausgestelltAm) fehlt.push({ feld: "ausgestellt", text: "Ausstellungsdatum des Energieausweises" });
  if (ea.primaerenergieKwh === undefined) {
    fehlt.push({ feld: "primaerenergie", text: "Jahres-Primärenergie in kWh/(m²·a) Nutzfläche" });
  }
  if (!ea.energietraeger?.trim()) fehlt.push({ feld: "energietraeger", text: "Wesentlicher Energieträger der Heizung" });
  if (!ea.baujahr) fehlt.push({ feld: "baujahr", text: "Baujahr laut Energieausweis" });
  if (!ea.effizienzklasse) fehlt.push({ feld: "klasse", text: "Energieeffizienzklasse" });
  return fehlt;
}

function deutschesDatum(d: IsoDatum): string {
  const [j, m, t] = d.split("-");
  return `${t}.${m}.${j}`;
}

/** Text für die Anzeige, z. B. „Energieverbrauchsausweis, Endenergieverbrauch 132 kWh/(m²·a), …“. */
export function pflichtangabenText(ea: Energieausweis, gebaeude: "wohn" | "nichtwohn"): string {
  const teile: string[] = [ea.art === "bedarf" ? "Energiebedarfsausweis" : "Energieverbrauchsausweis"];
  if (rechtsstandFuer(ea) === "neu") {
    teile.push(`ausgestellt am ${deutschesDatum(ea.ausgestelltAm)}`);
    const wort = ea.art === "bedarf" ? "Primärenergiebedarf" : "Primärenergieverbrauch";
    teile.push(`${wort} ${ea.primaerenergieKwh ?? "?"} kWh/(m²·a)`);
    teile.push(`wesentlicher Energieträger: ${ea.energietraeger || "?"}`);
    teile.push(`Baujahr ${ea.baujahr ?? "?"}`);
    teile.push(`Energieeffizienzklasse ${ea.effizienzklasse ?? "?"}`);
    return teile.join(", ");
  }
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
    const stand = rechtsstandFuer(ea);
    const grundlage =
      stand === "neu" ? "§ 87 GModG (Ausweis ab 01.01.2027)" : "§ 87 GEG/GModG a. F. (Ausweis vor 2027)";
    const fehlt = fehlendePflichtangaben(ea, o.gebaeude);
    if (fehlt.length > 0) {
      befunde.push({
        regel: "PA-87",
        objektId: o.id,
        bereich: "pflichtangaben",
        schwere,
        titel: `${fehlt.length} Pflichtangabe${fehlt.length > 1 ? "n" : ""} nach § 87 fehlt`,
        begruendung: `Grundlage: ${grundlage}. Fehlt: ${fehlt.map((f) => f.text).join("; ")}. ${wann}`,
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
    if (stand === "neu" && o.gebaeude === "nichtwohn" && ea.art === "verbrauch") {
      befunde.push({
        regel: "PA-ART",
        objektId: o.id,
        bereich: "pflichtangaben",
        schwere,
        titel: "Verbrauchsausweis für Nichtwohngebäude nicht mehr zulässig",
        begruendung:
          "Für ab 01.01.2027 ausgestellte Ausweise ist der Verbrauchsausweis nur noch für reine Wohngebäude vorgesehen (§ 82 Abs. 1 GModG n. F.).",
        naechsterSchritt: "Erfassung prüfen; falls korrekt, Bedarfsausweis beim Eigentümer anfordern.",
      });
    }
    if (stand === "neu" && ea.art === "verbrauch" && ea.primaerenergieKwh !== undefined) {
      befunde.push({
        regel: "PA-PE",
        objektId: o.id,
        bereich: "pflichtangaben",
        schwere: "info",
        titel: "Primärenergie beim Verbrauchsausweis: Rechtslage noch unklar",
        begruendung:
          "§ 87 n. F. nennt den Jahres-Primärenergiebedarf. Wie er bei Verbrauchsausweisen anzugeben ist, ist laut Fachpresse noch nicht geklärt.",
        naechsterSchritt: "Wert aus dem Ausweis übernehmen; Formulierung nach Klärung (amtliches Muster) prüfen.",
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
    if (o.gebaeude === "nichtwohn" && stand === "neu" && ea.effizienzklasse === "A+") {
      befunde.push({
        regel: "PA-KL",
        objektId: o.id,
        bereich: "pflichtangaben",
        schwere: "gelb",
        titel: "Effizienzklasse unplausibel",
        begruendung: "Für Nichtwohngebäude gilt ab 2027 die Skala A bis G (Anlage 10a GModG); „A+“ gibt es dort nicht.",
        naechsterSchritt: "Mit dem Ausweis abgleichen und korrigieren.",
      });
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
