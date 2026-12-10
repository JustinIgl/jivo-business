import { deutsch, deutschKurz } from "./datum";
import { escapeHtml as e, findePersonendaten } from "./datenschutz";
import type { Aktivitaet, Bericht, Kennzahlen, Objekt, Zahlen } from "./typen";

export const PLATZHALTER_PERSOENLICH = "[Hier bitte einen persönlichen Satz ergänzen]";

export function anrede(o: Objekt): string {
  const { anrede, nachname } = o.eigentuemer;
  if (anrede === "Frau") return `Sehr geehrte Frau ${nachname},`;
  if (anrede === "Herr") return `Sehr geehrter Herr ${nachname},`;
  return `Sehr geehrte Familie ${nachname},`;
}

export function betreff(o: Objekt, k: Kennzahlen): string {
  return `Wochenbericht KW ${k.woche.kw}: ${o.titel}`;
}

function veraenderung(jetzt: number, vorher: number): string {
  const d = jetzt - vorher;
  if (d === 0) return "±0";
  return d > 0 ? `+${d}` : `${d}`;
}

const ZEILEN: { schluessel: keyof Zahlen; name: string }[] = [
  { schluessel: "anfragen", name: "Anfragen" },
  { schluessel: "exposes", name: "Exposés" },
  { schluessel: "besichtigungen", name: "Besichtigungen" },
  { schluessel: "angebote", name: "Angebote" },
];

export interface BerichtEingabe {
  objekt: Objekt;
  kennzahlen: Kennzahlen;
  saetze: string[];
  /** Optionaler persönlicher Satz des Maklers; sonst Platzhalter */
  persoenlicherSatz?: string;
  /** Für die Datenschutz-Prüfung */
  aktivitaeten: Aktivitaet[];
}

export function erzeugeBericht({ objekt: o, kennzahlen: k, saetze, persoenlicherSatz, aktivitaeten }: BerichtEingabe): Bericht {
  const zeitraum = `${deutschKurz(k.woche.von)}–${deutsch(k.woche.bis)}`;
  const persoenlich = persoenlicherSatz?.trim() || PLATZHALTER_PERSOENLICH;
  const kanaele = k.kanaele.map((c) => `${c.kanal} ${c.anzahl}`).join(", ");
  const gefallen = k.feedback.gefallen.slice(0, 3).map((t) => t.thema);
  const bedenken = k.feedback.bedenken.slice(0, 3).map((t) => t.thema);

  // ---------- Text-Version ----------
  const text = [
    anrede(o),
    "",
    `hier ist Ihr Wochenbericht für „${o.titel}“ (KW ${k.woche.kw}, ${zeitraum}).`,
    "",
    ...ZEILEN.map(
      (z) => `• ${z.name}: ${k.dieseWoche[z.schluessel]} (Vorwoche ${k.vorwoche[z.schluessel]}, seit Start ${k.seitStart[z.schluessel]})`,
    ),
    kanaele ? `• Anfragen kamen über: ${kanaele}` : "",
    k.feedback.anzahl > 0
      ? `• Rückmeldungen aus ${k.feedback.anzahl} Besichtigung${k.feedback.anzahl > 1 ? "en" : ""}: ${k.feedback.positiv} positiv, ${k.feedback.neutral} neutral, ${k.feedback.negativ} zurückhaltend`
      : "",
    gefallen.length ? `• Gut angekommen: ${gefallen.join(", ")}` : "",
    bedenken.length ? `• Angesprochen wurde: ${bedenken.join(", ")}` : "",
    "",
    ...saetze,
    "",
    persoenlich,
    "",
    "Bei Fragen erreichen Sie mich jederzeit.",
    "",
    "Viele Grüße",
    o.makler.name,
    `Tel. ${o.makler.telefon}`,
  ]
    .filter((z, i, arr) => !(z === "" && arr[i - 1] === ""))
    .join("\n");

  // ---------- HTML-Version (Inline-Styles für Mailprogramme) ----------
  const zelle = "padding:6px 8px;border-bottom:1px solid #e3e8ee;";
  const tabelle = ZEILEN.map((z) => {
    const jetzt = k.dieseWoche[z.schluessel];
    const vorher = k.vorwoche[z.schluessel];
    return `<tr><td style="${zelle}">${e(z.name)}</td><td style="${zelle}text-align:right;font-weight:bold;">${jetzt}</td><td style="${zelle}text-align:right;color:#5b6675;">${veraenderung(jetzt, vorher)}</td><td style="${zelle}text-align:right;color:#5b6675;">${k.seitStart[z.schluessel]}</td></tr>`;
  }).join("");

  const listenpunkte = [
    kanaele && `Anfragen kamen über: ${kanaele}`,
    k.feedback.anzahl > 0 &&
      `Rückmeldungen aus ${k.feedback.anzahl} Besichtigung${k.feedback.anzahl > 1 ? "en" : ""}: ${k.feedback.positiv} positiv, ${k.feedback.neutral} neutral, ${k.feedback.negativ} zurückhaltend`,
    gefallen.length && `Gut angekommen: ${gefallen.join(", ")}`,
    bedenken.length && `Angesprochen wurde: ${bedenken.join(", ")}`,
  ].filter(Boolean) as string[];

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#1c2430;max-width:600px;">
<p>${e(anrede(o))}</p>
<p>hier ist Ihr Wochenbericht für <strong>„${e(o.titel)}“</strong> (KW ${k.woche.kw}, ${e(zeitraum)}).</p>
<table style="border-collapse:collapse;width:100%;max-width:520px;margin:8px 0 12px;font-size:14px;">
<thead><tr style="background:#e8eef5;"><th style="${zelle}text-align:left;">KW ${k.woche.kw}</th><th style="${zelle}text-align:right;">Woche</th><th style="${zelle}text-align:right;">Vorw.</th><th style="${zelle}text-align:right;">gesamt</th></tr></thead>
<tbody>${tabelle}</tbody></table>
${listenpunkte.length ? `<ul style="padding-left:20px;margin:0 0 12px;">${listenpunkte.map((p) => `<li>${e(p)}</li>`).join("")}</ul>` : ""}
${saetze.map((s) => `<p>${e(s)}</p>`).join("\n")}
<p${persoenlich === PLATZHALTER_PERSOENLICH ? ' style="background:#fff3cd;padding:4px 6px;"' : ""}>${e(persoenlich)}</p>
<p>Bei Fragen erreichen Sie mich jederzeit.</p>
<p>Viele Grüße<br>${e(o.makler.name)}<br>Tel. ${e(o.makler.telefon)}</p>
<p style="font-size:12px;color:#5b6675;">„Vorw.“ = Veränderung zur Vorwoche, „gesamt“ = seit Vermarktungsstart. Online seit ${e(deutsch(o.onlineSeit))} (${k.tageOnline} Tage). Namen von Interessenten geben wir aus Datenschutzgründen nicht weiter.</p>
</div>`;

  const warnungen: string[] = [];
  if (persoenlich === PLATZHALTER_PERSOENLICH) warnungen.push("Persönlichen Satz ergänzen, bevor der Entwurf versendet wird.");
  const treffer = findePersonendaten(`${text}\n${html}`, aktivitaeten);
  if (treffer.length > 0) warnungen.push(`Achtung, mögliche Personendaten im Bericht: ${treffer.join(", ")}`);

  return {
    an: { name: `${o.eigentuemer.anrede} ${o.eigentuemer.nachname}`, email: o.eigentuemer.email },
    betreff: betreff(o, k),
    text,
    html,
    warnungen,
  };
}
