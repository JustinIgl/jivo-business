/** Datenblatt-Abschnitte und Mail-Entwurf an den Notar (nur Text, kein Versand). */
import { deutsch } from "./datum";
import { fristInfo, parteiName } from "./pruefung";
import type { Meldung, Partei, Vorgang } from "./typen";

export interface Abschnitt {
  titel: string;
  zeilen: [string, string][];
}

const euro = (n: number | null) => (n === null ? "–" : `${n.toLocaleString("de-DE", { minimumFractionDigits: 0, maximumFractionDigits: 2 })} €`);
const prozent = (n: number | null) => (n === null ? "–" : n.toLocaleString("de-DE"));
const oderStrich = (s?: string | null) => (s && s.trim() ? s.trim() : "–");
const datum = (d: string) => (d ? deutsch(d) : "–");
const anschrift = (a: { strasse: string; plz: string; ort: string }) => oderStrich([a.strasse, `${a.plz} ${a.ort}`.trim()].filter((x) => x.trim()).join(", "));

function parteiZeilen(p: Partei, nr: number, rolle: string, anteil?: string): Abschnitt {
  if (p.art === "unternehmen") {
    return {
      titel: `${rolle} ${nr}: ${oderStrich(p.firma)}`,
      zeilen: [
        ["Firma", oderStrich(p.firma)],
        ["Register", `${oderStrich(p.registergericht)}, ${oderStrich(p.registernummer)}`],
        ["Vertreten durch", oderStrich(p.vertreter)],
        ["Anschrift", anschrift(p.anschrift)],
        ...(p.steuerId ? ([["Steuernummer/-ID", p.steuerId]] as [string, string][]) : []),
      ],
    };
  }
  const zeilen: [string, string][] = [
    ["Name", oderStrich(parteiName(p))],
    ...(p.geburtsname ? ([["Geburtsname", p.geburtsname]] as [string, string][]) : []),
    ["Geburtsdatum", datum(p.geburtsdatum)],
    ["Anschrift", anschrift(p.anschrift)],
    ["Staatsangehörigkeit", oderStrich(p.staatsangehoerigkeit)],
    ["Familienstand", oderStrich(p.familienstand)],
  ];
  if (p.familienstand === "verheiratet" || p.familienstand === "eingetragene Lebenspartnerschaft") zeilen.push(["Güterstand", oderStrich(p.gueterstand)]);
  zeilen.push(["Steuer-ID", oderStrich(p.steuerId)]);
  if (p.telefon) zeilen.push(["Telefon", p.telefon]);
  if (p.email) zeilen.push(["E-Mail", p.email]);
  if (anteil) zeilen.push(["Erwerbsanteil", anteil]);
  return { titel: `${rolle} ${nr}: ${oderStrich(parteiName(p))}`, zeilen };
}

export function datenblattAbschnitte(v: Vorgang): Abschnitt[] {
  const o = v.objekt;
  const inventarSumme = v.inventar.reduce((s, p) => s + (p.betrag ?? 0), 0);
  const f = fristInfo(v, v.notar.termin || "2000-01-01");

  const objekt: [string, string][] = [
    ["Objekt", `${v.bezeichnung} (${o.art})`],
    ["Anschrift", anschrift(o.anschrift)],
    ["Grundbuch", `${oderStrich(o.amtsgericht)}, Grundbuch von ${oderStrich(o.grundbuchVon)}, Blatt ${oderStrich(o.blatt)}`],
    ...o.flurstuecke.map(
      (fl, i) =>
        [`Flurstück ${i + 1}`, `Gemarkung ${oderStrich(fl.gemarkung)}, Flur ${oderStrich(fl.flur)}, Flst. ${oderStrich(fl.flurstueck)}, ${fl.groesseQm ? `${fl.groesseQm.toLocaleString("de-DE")} m²` : "Größe –"}`] as [string, string],
    ),
  ];
  if (o.art === "ETW") {
    objekt.push(["Miteigentumsanteil", oderStrich(o.miteigentumsanteil)]);
    objekt.push(["Sondereigentum Nr.", oderStrich(o.sondereigentumNr)]);
    if (o.sondernutzungsrechte) objekt.push(["Sondernutzungsrechte", o.sondernutzungsrechte]);
    objekt.push(["Verwalterzustimmung", o.verwalterzustimmung ? "erforderlich" : "nicht erforderlich / unbekannt"]);
  }
  objekt.push(["Abteilung II", oderStrich(o.abteilung2)]);
  objekt.push([
    "Abteilung III",
    o.grundschulden.length === 0
      ? "lastenfrei"
      : o.grundschulden.map((g) => `${oderStrich(g.glaeubiger)} ${euro(g.betrag)} – ${g.loeschen ? "zur Löschung" : "bleibt bestehen"}`).join("; "),
  ]);
  objekt.push(["Vermietet", o.vermietet ? "ja" : "nein"]);

  return [
    { titel: "Objekt und Grundbuch", zeilen: objekt },
    ...v.verkaeufer.map((p, i) => parteiZeilen(p, i + 1, "Verkäufer")),
    ...v.kaeufer.map((p, i) => parteiZeilen(p, i + 1, "Käufer", v.kaeufer.length > 1 ? v.kaeuferAnteile[i] : undefined)),
    {
      titel: "Kaufpreis und Abwicklung",
      zeilen: [
        ["Kaufpreis", euro(v.kaufpreis)],
        [
          "Davon Inventar",
          v.inventar.length ? `${v.inventar.map((p) => `${oderStrich(p.bezeichnung)} ${euro(p.betrag)}`).join(", ")} (Summe ${euro(inventarSumme)})` : "kein Inventar",
        ],
        ["Finanzierung", v.finanzierung.art === "bar" ? "Eigenmittel" : `Darlehen, ${oderStrich(v.finanzierung.bank)}, Bestätigung ${v.finanzierung.bestaetigungLiegtVor ? "liegt vor" : "fehlt noch"}`],
        ["Besitzübergang", datum(v.uebergabe)],
        ["Wunschtermin Beurkundung", datum(v.notar.termin)],
        ["Verbrauchervertrag", f.verbrauchervertrag ? `ja – Entwurf an Käufer bis ${f.entwurfSpaetestens ? deutsch(f.entwurfSpaetestens) : "–"}` : "nein (privat an privat)"],
        ["Maklerprovision", `Käufer ${prozent(v.provision.kaeuferProzent)} %, Verkäufer ${prozent(v.provision.verkaeuferProzent)} % (jeweils inkl. MwSt.)`],
        ["Besonderheiten", oderStrich(v.besonderheiten)],
      ],
    },
  ];
}

export function mailEntwurf(v: Vorgang, meldungen: Meldung[]) {
  const offen = meldungen.filter((m) => m.schwere !== "hinweis");
  const abschnitte = datenblattAbschnitte(v)
    .map((a) => [a.titel.toUpperCase(), ...a.zeilen.map(([k, w]) => `  ${k}: ${w}`)].join("\n"))
    .join("\n\n");
  const offenText = offen.length
    ? `\n\nNoch offen (reichen wir nach):\n${offen.map((m) => `  – ${m.text}`).join("\n")}`
    : "";
  return {
    an: v.notar.email,
    betreff: `Kaufvertragsvorbereitung ${v.bezeichnung}, ${v.objekt.anschrift.ort} – Daten für den Entwurf`,
    text: `Sehr geehrte Damen und Herren,

für den Kaufvertrag über das unten genannte Objekt übersende ich Ihnen die Daten für die Erstellung des Entwurfs.${
      v.notar.termin ? ` Als Beurkundungstermin ist der ${deutsch(v.notar.termin)} angefragt.` : ""
    }

${abschnitte}${offenText}

Bitte senden Sie den Entwurf an Verkäufer, Käufer und in Kopie an mich. Für Rückfragen bin ich gern erreichbar.

Mit freundlichen Grüßen
${v.makler.name}
Tel. ${v.makler.telefon}
${v.makler.email}`,
  };
}
