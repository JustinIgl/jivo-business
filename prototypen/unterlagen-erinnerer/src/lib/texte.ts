/** Anschreiben, Erinnerungen und Anruf-Notiz. Nennen nur Unterlagen-Namen, nie Inhalte oder Beträge. */
import { deutsch, type IsoDatum } from "./datum";
import { checkliste, offenePositionen } from "./regeln";
import type { Aktion, Konfiguration, Mandant } from "./typen";

function anrede(m: Mandant) {
  return m.anrede ? `Guten Tag ${m.anrede} ${m.name.trim().split(/\s+/).at(-1)},` : `Guten Tag ${m.name.trim()},`;
}

export function nachricht(m: Mandant, a: Exclude<Aktion, { typ: "bereit" }>, k: Konfiguration, heute: IsoDatum) {
  const offen = offenePositionen(m);
  const alle = checkliste(m);
  const erhalten = alle.filter((p) => p.status === "erhalten").length;
  const elektronisch = alle.filter((p) => p.elektronisch);
  const liste = offen.map((p) => `- ${p.name}${p.hinweis ? ` (${p.hinweis})` : ""}`);
  const elektronischZeile = elektronisch.length
    ? ["", `Nicht nötig, solange nichts abweicht: ${elektronisch.map((p) => p.name).join(", ")} – diese Daten liegen uns elektronisch vor.`]
    : [];
  const gruss = ["", "Viele Grüße", k.absender, `${k.kanzlei} · Telefon ${k.telefon}`];
  const entfaellt = "Falls etwas bei Ihnen dieses Jahr nicht zutrifft, antworten Sie einfach kurz mit „entfällt: …“.";

  if (a.typ === "anruf") {
    return {
      art: "anruf" as const,
      betreff: `Anruf: ${m.name} – ${offen.length} Unterlagen fehlen noch`,
      text: [
        `Zuständig: ${m.sachbearbeiter}. Anschreiben am ${deutsch(m.anschreibenAm!)}, Erinnerungen am ${m.erinnerungen.map(deutsch).join(" und ")}.`,
        "",
        "Fehlt noch:",
        ...liste,
        "",
        "Im Gespräch klären: Kommen die Unterlagen noch? Trifft etwas dieses Jahr nicht zu (→ „entfällt“ eintragen)? Hilfe beim Hochladen nötig?",
      ].join("\n"),
    };
  }

  if (a.typ === "anschreiben") {
    return {
      art: "mail" as const,
      betreff: `Ihre Steuererklärung ${k.veranlagungsjahr}: Ihre persönliche Unterlagen-Liste`,
      text: [
        anrede(m),
        "",
        `für Ihre Einkommensteuererklärung ${k.veranlagungsjahr} haben wir anhand des Vorjahres zusammengestellt, was wir von Ihnen brauchen:`,
        "",
        ...liste,
        ...elektronischZeile,
        "",
        `Bitte senden Sie uns die Unterlagen ${k.uploadWeg}. ${entfaellt}`,
        "Sobald alles da ist, planen wir Ihre Erklärung ein – je früher, desto schneller erhalten Sie Ihren Bescheid.",
        ...gruss,
      ].join("\n"),
    };
  }

  const letzte = a.stufe >= k.erinnerungNachTagen.length;
  return {
    art: "mail" as const,
    betreff: letzte ? `Steuererklärung ${k.veranlagungsjahr}: es fehlen noch ${offen.length} Unterlagen` : `Kurze Erinnerung: Unterlagen für ${k.veranlagungsjahr}`,
    text: [
      anrede(m),
      "",
      erhalten > 0 ? `vielen Dank – ${erhalten} von ${alle.length - elektronisch.length} Unterlagen haben wir schon. Es fehlt nur noch:` : "für Ihre Steuererklärung fehlen uns noch diese Unterlagen:",
      "",
      ...liste,
      "",
      `Bitte senden Sie sie ${k.uploadWeg}. ${entfaellt}`,
      letzte
        ? `Damit wir Ihre Erklärung rechtzeitig fertigstellen können, bräuchten wir die Unterlagen bis zum ${deutsch(k.planfrist)}. Bei Fragen rufen Sie uns gern an.`
        : "",
      ...gruss,
    ]
      .filter((z, i, l) => !(z === "" && l[i - 1] === ""))
      .join("\n"),
    stand: heute,
  };
}
