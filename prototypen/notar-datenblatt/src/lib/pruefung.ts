/**
 * Pflichtfeld- und Plausibilitätsprüfung für das Notar-Datenblatt.
 * Keine Rechtsberatung: Hinweise ersetzen nicht die Prüfung durch den Notar.
 */
import { deutsch, istVorOderGleich, plusTage, tageZwischen, type IsoDatum } from "./datum";
import { pruefeSteuerId } from "./steuer-id";
import type { Meldung, Partei, Vorgang } from "./typen";

/** Inventar über diesem Anteil am Kaufpreis wird vom Finanzamt oft hinterfragt (Faustwert aus der Praxis). */
export const INVENTAR_WARNGRENZE = 0.15;
export const ENTWURF_VORLAUF_TAGE = 14;

/** Bruch im deutschen Format: "1/2", "85,40/1.000", "1/1" → Zahlenwert. null bei ungültigem Format. */
export function parseBruch(text: string): number | null {
  const m = text.trim().match(/^(\d{1,3}(?:\.\d{3})*|\d+)(?:,(\d+))?\s*\/\s*(\d{1,3}(?:\.\d{3})*|\d+)(?:,(\d+))?$/);
  if (!m) return null;
  const zahl = (ganz: string, nach?: string) => Number(`${ganz.replace(/\./g, "")}.${nach ?? "0"}`);
  const z = zahl(m[1], m[2]);
  const n = zahl(m[3], m[4]);
  if (n === 0) return null;
  return z / n;
}

/** Volle Lebensjahre an einem Datum. */
export function alterAm(geburtsdatum: IsoDatum, datum: IsoDatum): number {
  const [gj, gm, gt] = geburtsdatum.split("-").map(Number);
  const [j, m, t] = datum.split("-").map(Number);
  let alter = j - gj;
  if (m < gm || (m === gm && t < gt)) alter -= 1;
  return alter;
}

export function parteiName(p: Partei): string {
  return p.art === "person" ? `${p.vorname} ${p.nachname}`.trim() : p.firma;
}

/** Verbrauchervertrag: eine Seite Unternehmen, auf der anderen mindestens eine Privatperson. */
export function istVerbrauchervertrag(v: Vorgang): boolean {
  const hatU = (ps: Partei[]) => ps.some((p) => p.art === "unternehmen");
  const hatP = (ps: Partei[]) => ps.some((p) => p.art === "person");
  return (hatU(v.verkaeufer) && hatP(v.kaeufer)) || (hatU(v.kaeufer) && hatP(v.verkaeufer));
}

export interface FristInfo {
  verbrauchervertrag: boolean;
  entwurfSpaetestens?: IsoDatum;
  tageBisFrist?: number;
}

export function fristInfo(v: Vorgang, heute: IsoDatum): FristInfo {
  const verbrauchervertrag = istVerbrauchervertrag(v);
  if (!v.notar.termin) return { verbrauchervertrag };
  const entwurfSpaetestens = plusTage(v.notar.termin, -ENTWURF_VORLAUF_TAGE);
  return { verbrauchervertrag, entwurfSpaetestens, tageBisFrist: tageZwischen(heute, entwurfSpaetestens) };
}

const leer = (s: string | undefined | null) => !s || !s.trim();

function pruefePartei(p: Partei, pfad: string, rolle: string, stichtag: IsoDatum, m: Meldung[]) {
  const wer = `${rolle} ${parteiName(p) || "(ohne Namen)"}`;
  const pflicht = (wert: string | undefined, feld: string, name: string) => {
    if (leer(wert)) m.push({ feld: `${pfad}.${feld}`, schwere: "fehler", text: `${wer}: ${name} fehlt.`, regel: "PFLICHT" });
  };
  pflicht(p.anschrift.strasse, "anschrift.strasse", "Straße");
  pflicht(p.anschrift.plz, "anschrift.plz", "PLZ");
  pflicht(p.anschrift.ort, "anschrift.ort", "Ort");

  if (p.art === "unternehmen") {
    pflicht(p.firma, "firma", "Firma");
    pflicht(p.registergericht, "registergericht", "Registergericht");
    pflicht(p.registernummer, "registernummer", "Handelsregisternummer");
    pflicht(p.vertreter, "vertreter", "Vertretungsberechtigte Person");
    return;
  }

  pflicht(p.vorname, "vorname", "Vorname");
  pflicht(p.nachname, "nachname", "Nachname");
  pflicht(p.staatsangehoerigkeit, "staatsangehoerigkeit", "Staatsangehörigkeit");
  if (leer(p.familienstand)) {
    m.push({ feld: `${pfad}.familienstand`, schwere: "warnung", text: `${wer}: Familienstand fehlt (wichtig für Zustimmungserfordernisse).`, regel: "FAMILIE" });
  }

  if (leer(p.geburtsdatum)) {
    m.push({ feld: `${pfad}.geburtsdatum`, schwere: "fehler", text: `${wer}: Geburtsdatum fehlt.`, regel: "PFLICHT" });
  } else if (!istVorOderGleich(p.geburtsdatum, stichtag)) {
    m.push({ feld: `${pfad}.geburtsdatum`, schwere: "fehler", text: `${wer}: Geburtsdatum liegt in der Zukunft.`, regel: "GEBURT" });
  } else {
    const alter = alterAm(p.geburtsdatum, stichtag);
    if (alter < 18) {
      m.push({
        feld: `${pfad}.geburtsdatum`,
        schwere: "fehler",
        text: `${wer} ist am ${deutsch(stichtag)} erst ${alter} Jahre alt. Minderjährige brauchen gesetzliche Vertreter und in der Regel eine familiengerichtliche Genehmigung – sofort mit dem Notar klären.`,
        regel: "MINDERJ",
      });
    } else if (alter > 110) {
      m.push({ feld: `${pfad}.geburtsdatum`, schwere: "warnung", text: `${wer}: Geburtsdatum unplausibel (${alter} Jahre).`, regel: "GEBURT" });
    }
  }

  if (leer(p.steuerId)) {
    m.push({
      feld: `${pfad}.steuerId`,
      schwere: "warnung",
      text: `${wer}: Steuer-ID fehlt. Der Notar braucht sie für die Anzeige an das Finanzamt (Grunderwerbsteuer).`,
      regel: "STEUERID",
    });
  } else {
    const e = pruefeSteuerId(p.steuerId);
    if (!e.gueltig) m.push({ feld: `${pfad}.steuerId`, schwere: "fehler", text: `${wer}: Steuer-ID ${e.grund}.`, regel: "STEUERID" });
  }

  if (rolle === "Verkäufer" && p.familienstand === "verheiratet" && (p.gueterstand === "gesetzlich" || leer(p.gueterstand))) {
    m.push({
      feld: `${pfad}.gueterstand`,
      schwere: "hinweis",
      text: `${wer}: verheiratet${leer(p.gueterstand) ? ", Güterstand unbekannt" : " im gesetzlichen Güterstand"}. Ist das Objekt (nahezu) das ganze Vermögen, muss der Ehegatte zustimmen (§ 1365 BGB). Notar informieren.`,
      regel: "EHEGATTE",
    });
  }
}

export function pruefeVorgang(v: Vorgang, heute: IsoDatum): Meldung[] {
  const m: Meldung[] = [];
  const stichtag = v.notar.termin && istVorOderGleich(heute, v.notar.termin) ? v.notar.termin : heute;
  const o = v.objekt;

  // --- Objekt / Grundbuch
  const pflicht = (wert: string | undefined, feld: string, name: string) => {
    if (leer(wert)) m.push({ feld, schwere: "fehler", text: `${name} fehlt.`, regel: "PFLICHT" });
  };
  pflicht(o.amtsgericht, "objekt.amtsgericht", "Grundbuch: Amtsgericht");
  pflicht(o.grundbuchVon, "objekt.grundbuchVon", "Grundbuch: „Grundbuch von …“");
  pflicht(o.blatt, "objekt.blatt", "Grundbuch: Blatt");
  pflicht(o.anschrift.strasse, "objekt.anschrift.strasse", "Objektanschrift");
  if (o.flurstuecke.length === 0) {
    m.push({ feld: "objekt.flurstuecke", schwere: "fehler", text: "Mindestens ein Flurstück angeben.", regel: "PFLICHT" });
  }
  o.flurstuecke.forEach((f, i) => {
    pflicht(f.gemarkung, `objekt.flurstuecke.${i}.gemarkung`, `Flurstück ${i + 1}: Gemarkung`);
    pflicht(f.flurstueck, `objekt.flurstuecke.${i}.flurstueck`, `Flurstück ${i + 1}: Flurstücksnummer`);
    if (f.groesseQm === null || f.groesseQm <= 0) {
      m.push({ feld: `objekt.flurstuecke.${i}.groesseQm`, schwere: "warnung", text: `Flurstück ${i + 1}: Größe fehlt.`, regel: "FLUR" });
    }
  });

  if (o.art === "ETW") {
    if (leer(o.miteigentumsanteil)) {
      m.push({ feld: "objekt.miteigentumsanteil", schwere: "fehler", text: "Miteigentumsanteil fehlt (z. B. 85,40/1.000).", regel: "PFLICHT" });
    } else {
      const wert = parseBruch(o.miteigentumsanteil!);
      if (wert === null || wert <= 0 || wert > 1) {
        m.push({ feld: "objekt.miteigentumsanteil", schwere: "fehler", text: `Miteigentumsanteil „${o.miteigentumsanteil}“ ist kein gültiger Bruch ≤ 1 (z. B. 85,40/1.000).`, regel: "MEA" });
      }
    }
    pflicht(o.sondereigentumNr, "objekt.sondereigentumNr", "Nummer des Sondereigentums laut Aufteilungsplan");
    if (o.verwalterzustimmung) {
      m.push({ feld: "objekt.verwalterzustimmung", schwere: "hinweis", text: "Verwalterzustimmung nötig (§ 12 WEG): Kontaktdaten der Verwaltung an den Notar geben.", regel: "VERWALTER" });
    }
  }

  o.grundschulden.forEach((g, i) => {
    if (!g.loeschen) {
      m.push({
        feld: `objekt.grundschulden.${i}.loeschen`,
        schwere: "warnung",
        text: `Grundschuld ${g.glaeubiger || i + 1} soll nicht gelöscht werden. Übernahme durch den Käufer ist selten – mit Notar und Bank klären.`,
        regel: "GRUNDSCHULD",
      });
    }
  });
  if (o.vermietet) {
    m.push({ feld: "objekt.vermietet", schwere: "hinweis", text: "Objekt ist vermietet: Mietvertrag, Kaution und Mieterdaten für den Notar bereitlegen.", regel: "MIETE" });
  }

  // --- Parteien
  if (v.verkaeufer.length === 0) m.push({ feld: "verkaeufer", schwere: "fehler", text: "Kein Verkäufer erfasst.", regel: "PFLICHT" });
  if (v.kaeufer.length === 0) m.push({ feld: "kaeufer", schwere: "fehler", text: "Kein Käufer erfasst.", regel: "PFLICHT" });
  v.verkaeufer.forEach((p, i) => pruefePartei(p, `verkaeufer.${i}`, "Verkäufer", stichtag, m));
  v.kaeufer.forEach((p, i) => pruefePartei(p, `kaeufer.${i}`, "Käufer", stichtag, m));

  if (v.kaeufer.length > 1) {
    const werte = v.kaeufer.map((_, i) => parseBruch(v.kaeuferAnteile[i] ?? ""));
    if (werte.some((w) => w === null)) {
      m.push({ feld: "kaeuferAnteile", schwere: "fehler", text: "Erwerbsverhältnis fehlt: Anteil je Käufer angeben (z. B. 1/2 und 1/2).", regel: "ANTEILE" });
    } else {
      const summe = (werte as number[]).reduce((s, w) => s + w, 0);
      if (Math.abs(summe - 1) > 1e-9) {
        m.push({ feld: "kaeuferAnteile", schwere: "fehler", text: `Die Anteile der Käufer ergeben zusammen ${(Math.round(summe * 1000) / 1000).toLocaleString("de-DE")} statt 1.`, regel: "ANTEILE" });
      }
    }
  }

  // --- Kaufpreis und Inventar
  if (v.kaufpreis === null || v.kaufpreis <= 0) {
    m.push({ feld: "kaufpreis", schwere: "fehler", text: "Kaufpreis fehlt.", regel: "PFLICHT" });
  } else {
    const summe = v.inventar.reduce((s, p) => s + (p.betrag ?? 0), 0);
    if (summe > 0 && summe > v.kaufpreis * INVENTAR_WARNGRENZE) {
      const anteil = Math.round((summe / v.kaufpreis) * 100);
      m.push({
        feld: "inventar",
        schwere: "warnung",
        text: `Inventar ${summe.toLocaleString("de-DE")} € = ${anteil} % des Kaufpreises. Ab etwa ${INVENTAR_WARNGRENZE * 100} % prüft das Finanzamt oft genauer – Werte belegen können (Zeitwert, Fotos, Rechnungen).`,
        regel: "INVENTAR",
      });
    }
    v.inventar.forEach((p, i) => {
      if (leer(p.bezeichnung) || p.betrag === null || p.betrag <= 0) {
        m.push({ feld: `inventar.${i}`, schwere: "warnung", text: `Inventar-Posten ${i + 1}: Bezeichnung und Betrag angeben.`, regel: "INVENTAR" });
      }
    });
  }

  // --- Finanzierung
  if (v.finanzierung.art === "darlehen") {
    if (leer(v.finanzierung.bank)) m.push({ feld: "finanzierung.bank", schwere: "warnung", text: "Finanzierende Bank fehlt (der Notar bereitet die Finanzierungsgrundschuld vor).", regel: "FINANZ" });
    if (!v.finanzierung.bestaetigungLiegtVor) m.push({ feld: "finanzierung.bestaetigungLiegtVor", schwere: "warnung", text: "Finanzierungsbestätigung der Bank liegt noch nicht vor.", regel: "FINANZ" });
  }

  // --- Termine
  if (leer(v.notar.kanzlei)) m.push({ feld: "notar.kanzlei", schwere: "fehler", text: "Notariat fehlt.", regel: "PFLICHT" });
  if (leer(v.uebergabe)) {
    m.push({ feld: "uebergabe", schwere: "fehler", text: "Übergabetermin (Besitzübergang) fehlt.", regel: "PFLICHT" });
  } else if (v.notar.termin && !istVorOderGleich(v.notar.termin, v.uebergabe)) {
    m.push({ feld: "uebergabe", schwere: "warnung", text: `Übergabe (${deutsch(v.uebergabe)}) liegt vor dem Notartermin (${deutsch(v.notar.termin)}). Übergabe erst nach Kaufpreiszahlung üblich.`, regel: "UEBERGABE" });
  }

  const f = fristInfo(v, heute);
  if (v.notar.termin) {
    if (!istVorOderGleich(heute, v.notar.termin)) {
      m.push({ feld: "notar.termin", schwere: "warnung", text: "Notartermin liegt in der Vergangenheit.", regel: "TERMIN" });
    } else if (f.verbrauchervertrag && f.tageBisFrist! < 0) {
      m.push({
        feld: "notar.termin",
        schwere: "fehler",
        text: `Verbrauchervertrag: Der Entwurf soll dem Käufer im Regelfall 2 Wochen vor dem Termin vorliegen (§ 17 Abs. 2a BeurkG) – also bis ${deutsch(f.entwurfSpaetestens!)}. Diese Frist ist schon verstrichen. Termin mit dem Notar klären.`,
        regel: "FRIST14",
      });
    } else if (f.verbrauchervertrag) {
      m.push({
        feld: "notar.termin",
        schwere: f.tageBisFrist! <= 5 ? "warnung" : "hinweis",
        text: `Verbrauchervertrag: Entwurf muss bis ${deutsch(f.entwurfSpaetestens!)} beim Käufer sein (noch ${f.tageBisFrist} Tage). Datenblatt jetzt an den Notar senden.`,
        regel: "FRIST14",
      });
    }
  } else {
    m.push({ feld: "notar.termin", schwere: "hinweis", text: "Noch kein Beurkundungstermin eingetragen.", regel: "TERMIN" });
  }

  // --- Provision (Wohnung/Einfamilienhaus, Käufer Verbraucher: §§ 656a ff. BGB)
  const wohnobjekt = o.art === "ETW" || o.art === "EFH";
  const kaeuferPrivat = v.kaeufer.some((p) => p.art === "person");
  const { kaeuferProzent: kp, verkaeuferProzent: vp } = v.provision;
  if (wohnobjekt && kaeuferPrivat && kp !== null && kp > 0 && (vp === null || kp > vp)) {
    m.push({
      feld: "provision",
      schwere: "warnung",
      text: `Käuferprovision ${kp.toLocaleString("de-DE")} % ist höher als die Verkäuferprovision ${(vp ?? 0).toLocaleString("de-DE")} %. Bei Wohnungen und Einfamilienhäusern gilt für private Käufer der Halbteilungsgrundsatz (§§ 656c, 656d BGB) – Maklervertrag prüfen.`,
      regel: "PROVISION",
    });
  }

  return m;
}

export function zusammenfassung(m: Meldung[]) {
  return {
    fehler: m.filter((x) => x.schwere === "fehler").length,
    warnungen: m.filter((x) => x.schwere === "warnung").length,
    hinweise: m.filter((x) => x.schwere === "hinweis").length,
  };
}
