/** Entwürfe für Mails und Gesprächsleitfäden. Ton: hilfsbereit, nicht drängelnd. */
import { deutsch } from "./datum";
import { euro } from "./geld";
import type { Angebot, Konfiguration, Schritt } from "./typen";

export interface Entwurf {
  art: "mail" | "anruf" | "notiz";
  betreff: string;
  text: string;
}

function anrede(a: Angebot): string {
  const n = a.kunde.name.trim();
  return a.kunde.anrede ? `Guten Tag ${a.kunde.anrede} ${n.split(/\s+/).at(-1)},` : `Guten Tag ${n},`;
}

export function entwurf(a: Angebot, s: Exclude<Schritt, { typ: "keiner" }>, k: Konfiguration): Entwurf {
  const bezug = `unser Angebot ${a.nummer} „${a.titel}“ vom ${deutsch(a.versendetAm)}`;
  const gruss = ["", "Viele Grüße", k.absender, `${k.betrieb} · Telefon ${k.telefon}`];
  const stopp = "Falls das Thema für Sie erledigt ist, genügt eine kurze Antwort – dann melden wir uns nicht mehr.";

  if (s.typ === "abschliessen") {
    return {
      art: "notiz",
      betreff: `Abschließen: ${a.nummer}`,
      text: [
        `Angebot ${a.nummer} (${euro(a.betrag)}) ohne Entscheidung.`,
        "Vorschlag: als verloren markieren und Grund notieren (Preis, Termin, anderer Anbieter, verschoben, keine Rückmeldung).",
        "Es wird keine weitere Nachricht an den Kunden geschickt.",
      ].join("\n"),
    };
  }

  if (s.art === "anruf") {
    return {
      art: "anruf",
      betreff: `Anruf: ${a.kunde.name} · ${a.kunde.telefon ?? "Telefon fehlt"}`,
      text: [
        `Anlass: ${bezug}, ${euro(a.betrag)} netto.`,
        s.typ === "gueltigkeit" ? `Wichtig: ${s.grund}.` : "",
        "",
        "Leitfaden (2 Minuten):",
        "1. Ist das Angebot angekommen und verständlich?",
        "2. Gibt es offene Fragen zu Umfang, Material oder Ablauf?",
        a.ausfuehrungAb ? `3. Wunschtermin ab ${deutsch(a.ausfuehrungAb)} – sollen wir ihn vormerken?` : "3. Gibt es schon einen Wunschzeitraum? Wir können dann einen Termin vormerken.",
        "4. Falls nein: Woran liegt es? (Grund notieren – hilft bei künftigen Angeboten)",
        "",
        "Nicht erreicht? Einmal auf die Mailbox sprechen, Kontakt als „nicht erreicht“ eintragen – die nächste Stufe kommt automatisch.",
      ]
        .filter((z, i, l) => z !== "" || l[i - 1] !== "")
        .join("\n"),
    };
  }

  if (s.typ === "gueltigkeit") {
    return {
      art: "mail",
      betreff: `Ihr Angebot ${a.nummer} gilt noch bis ${deutsch(a.gueltigBis!)}`,
      text: [
        anrede(a),
        "",
        `kurzer Hinweis: ${bezug} gilt noch bis zum ${deutsch(a.gueltigBis!)}. Danach müssen wir Preise und Termine neu prüfen.`,
        "Wenn Sie noch Fragen haben oder etwas anpassen möchten, antworten Sie einfach auf diese Mail oder rufen Sie uns an.",
        "",
        stopp,
        ...gruss,
      ].join("\n"),
    };
  }

  const zeilen =
    s.stufe === 1
      ? [`wir hoffen, ${bezug} ist gut bei Ihnen angekommen.`, "Haben Sie Fragen dazu, oder sollen wir etwas anpassen? Wir erklären Ihnen gern jede Position."]
      : [
          `wir möchten uns ein letztes Mal zu unserem Angebot ${a.nummer} „${a.titel}“ vom ${deutsch(a.versendetAm)} melden.`,
          a.ausfuehrungAb
            ? `Für Ihren Wunschtermin ab ${deutsch(a.ausfuehrungAb)} können wir gern einen Platz in unserer Planung reservieren – dafür genügt eine kurze Bestätigung.`
            : "Wenn Sie uns kurz Ihren Wunschzeitraum nennen, reservieren wir gern einen Platz in unserer Planung.",
        ];
  return {
    art: "mail",
    betreff: s.stufe === 1 ? `Fragen zu unserem Angebot ${a.nummer}?` : `Kurze Nachfrage zu Angebot ${a.nummer}`,
    text: [anrede(a), "", ...zeilen, "", stopp, ...gruss].join("\n"),
  };
}
