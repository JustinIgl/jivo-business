/** Antwort-Vorlagen. Ton: freundlich, ehrlich, konkret. Für jeden Kunden anpassbar. */
import { deutsch, type IsoDatum } from "./datum";
import type { Anfrage, Betrieb, Kategorie, Leistung } from "./typen";

interface Eingabe {
  kategorie: Kategorie;
  anfrage: Anfrage;
  betrieb: Betrieb;
  leistung?: Leistung;
  fehlend: string[];
  fruehesterTermin?: IsoDatum;
  heute: IsoDatum;
  gas: boolean;
}

export function antwortText(e: Eingabe): { betreff: string; text: string } {
  const { anfrage: a, betrieb: b, leistung: l } = e;
  const anrede = `Guten Tag ${a.name.trim()},`;
  const thema = l?.name ?? "Ihre Anfrage";
  const fuss = [
    "",
    "Viele Grüße",
    b.absender,
    `${b.name} · Telefon ${b.telefon}`,
    "",
    `(Antwort auf Ihre Anfrage vom ${deutsch(a.eingang.slice(0, 10))}. Ihre Angaben nutzen wir nur, um Ihre Anfrage zu bearbeiten.)`,
  ];
  const zeilen: string[] = [anrede, ""];
  let betreff = `Ihre Anfrage: ${thema}`;

  switch (e.kategorie) {
    case "notfall":
      betreff = `Ihre Notfall-Anfrage: bitte rufen Sie uns direkt an`;
      if (e.gas) {
        zeilen.push(
          "WICHTIG bei Gasgeruch: Kein Licht oder Geräte schalten, Fenster öffnen, Haus verlassen und von draußen den Entstörungsdienst Ihres Gasversorgers oder die 112 anrufen.",
          "",
        );
      }
      if (b.notdienst) {
        zeilen.push(`Ihre Nachricht klingt dringend. ${b.notdienst.text}: ${b.notdienst.telefon}.`, "Wir haben Ihre Anfrage zusätzlich sofort an unser Team weitergegeben und rufen Sie so schnell wie möglich zurück.");
      } else {
        zeilen.push(`Ihre Nachricht klingt dringend. Bitte rufen Sie uns direkt an: ${b.telefon}.`);
      }
      break;
    case "passt":
      zeilen.push(`vielen Dank für Ihre Anfrage zum Thema „${thema}“. Ihre Angaben sind vollständig – danke!`, "");
      zeilen.push(`${b.rueckmeldungText}, um die Details zu besprechen.`);
      if (e.fruehesterTermin) zeilen.push(`Ein Termin vor Ort ist nach heutigem Stand ab dem ${deutsch(e.fruehesterTermin)} möglich.`);
      if (b.terminLink) zeilen.push("", `Wenn Sie lieber direkt einen Wunschtermin für den Rückruf wählen möchten: ${b.terminLink}`);
      break;
    case "rueckfrage":
      zeilen.push(`vielen Dank für Ihre Anfrage zum Thema „${thema}“. Damit wir Ihnen schnell ein belastbares Angebot machen können, fehlen uns noch diese Angaben:`, "");
      e.fehlend.forEach((f) => zeilen.push(`- ${f}`));
      zeilen.push("", "Antworten Sie einfach auf diese E-Mail (Fotos gern als Anhang).");
      if (e.fruehesterTermin) zeilen.push(`Ein Termin vor Ort ist nach heutigem Stand ab dem ${deutsch(e.fruehesterTermin)} möglich.`);
      break;
    case "ausgelastet": {
      const stopp = l?.annahmeStopp;
      zeilen.push("vielen Dank für Ihre Anfrage und Ihr Vertrauen.");
      if (stopp && stopp.bis < "2099-01-01") {
        zeilen.push(`Ehrlich gesagt: ${stopp.grund}. Neue Aufträge dieser Art können wir erst ab dem ${deutsch(stopp.bis)} einplanen.`);
        zeilen.push("", "Wenn das für Sie passt, antworten Sie kurz mit „Warteliste“ – dann melden wir uns, sobald wir planen können.");
      } else if (stopp) {
        zeilen.push(`Leider müssen wir absagen: ${stopp.grund}.`);
      }
      zeilen.push("", b.absageHinweis);
      break;
    }
    case "ausserhalb_gebiet":
      zeilen.push(`vielen Dank für Ihre Anfrage. Leider liegt Ihr Ort (PLZ ${a.plz}) außerhalb unseres Einsatzgebiets (${b.gebietText}). Damit Sie nicht unnötig warten, sagen wir lieber gleich ehrlich ab.`);
      zeilen.push("", b.absageHinweis);
      break;
    case "leistung_fehlt":
      zeilen.push(`vielen Dank für Ihre Anfrage. Diese Leistung bieten wir leider nicht an. Unsere Schwerpunkte sind: ${b.leistungen.filter((x) => !x.annahmeStopp).map((x) => x.name).join(", ")}.`);
      zeilen.push("", b.absageHinweis);
      break;
    case "spam":
      break;
  }
  return { betreff, text: [...zeilen, ...fuss].join("\n") };
}
