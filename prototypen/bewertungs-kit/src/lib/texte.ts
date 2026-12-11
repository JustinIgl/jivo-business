/** Vorlagen für Bitte, Erinnerung und Antworten auf Bewertungen. */
import { bewertungsLink } from "./konfiguration";
import type { Abschluss, Bewertung, Konfiguration } from "./typen";

function anrede(a: Abschluss) {
  const n = a.kunde.name.trim();
  return a.kunde.anrede ? `Guten Tag ${a.kunde.anrede} ${n.split(/\s+/).at(-1)},` : `Guten Tag ${n},`;
}

export function bitteMail(a: Abschluss, k: Konfiguration, erinnerung = false) {
  const link = bewertungsLink(k.placeId);
  const zeilen = erinnerung
    ? [
        anrede(a),
        "",
        `vor einer Woche hatten wir Sie gefragt, wie Sie unsere Arbeit (${a.leistung}) erlebt haben. Falls Sie noch zwei Minuten Zeit haben, freuen wir uns über Ihre ehrliche Bewertung bei Google:`,
        link,
        "",
        "Dies ist unsere einzige Erinnerung – danach fragen wir nicht mehr nach.",
      ]
    : [
        anrede(a),
        "",
        `vielen Dank für Ihren Auftrag (${a.leistung}). Wie Sie bei der Abnahme zugestimmt haben, möchten wir Sie kurz um Ihre Meinung bitten.`,
        "Ihre ehrliche Bewertung bei Google hilft anderen bei der Entscheidung und uns, besser zu werden – ob Lob oder Kritik:",
        link,
        "",
        "Die Bewertung ist natürlich freiwillig.",
      ];
  return {
    betreff: erinnerung ? "Kurze Erinnerung: Ihre Meinung zu unserer Arbeit" : "Wie zufrieden waren Sie mit unserer Arbeit?",
    text: [
      ...zeilen,
      "Sie möchten keine solchen Nachrichten mehr? Antworten Sie einfach mit „abmelden“ – dann widerrufen Sie Ihre Einwilligung und wir fragen nicht mehr.",
      "",
      "Viele Grüße",
      k.absender,
      `${k.betrieb} · Telefon ${k.telefon}`,
    ].join("\n"),
  };
}

export function antwortEntwurf(b: Bewertung, k: Konfiguration): string {
  const vorname = b.autor.trim().split(/\s+/)[0];
  if (b.sterne >= 4) {
    return [`Vielen Dank, ${vorname}, für die freundliche Bewertung!`, "Es freut uns sehr, dass Sie zufrieden sind. Wir sind gern wieder für Sie da.", "", `Ihr Team der ${k.betrieb}`].join("\n");
  }
  if (b.sterne === 3) {
    return [
      `Danke, ${vorname}, für Ihre ehrliche Rückmeldung.`,
      "Wir nehmen Ihre Hinweise ernst und schauen uns an, was wir besser machen können. Wenn Sie mögen, sprechen wir gern persönlich darüber.",
      `Sie erreichen uns unter ${k.telefon}.`,
      "",
      `Ihr Team der ${k.betrieb}`,
    ].join("\n");
  }
  return [
    `Guten Tag ${vorname},`,
    "es tut uns leid, dass Sie mit uns nicht zufrieden waren. Das ist nicht unser Anspruch.",
    `Bitte rufen Sie uns unter ${k.telefon} an oder antworten Sie per Mail – wir möchten verstehen, was schiefgelaufen ist, und eine Lösung finden.`,
    "",
    `Ihr Team der ${k.betrieb}`,
  ].join("\n");
}
