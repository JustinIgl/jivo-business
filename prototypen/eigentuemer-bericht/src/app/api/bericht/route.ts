/**
 * Schnittstelle für das Make-Szenario: Make schickt Objekt + Aktivitäten,
 * bekommt Betreff, HTML und Text zurück und legt daraus einen E-Mail-ENTWURF an.
 * Es wird nichts gespeichert und nichts versendet.
 */
import { NextResponse } from "next/server";
import { erstelleWochenbericht } from "@/lib/dienst";
import { stichtag } from "@/lib/datum";
import type { Aktivitaet, Objekt } from "@/lib/typen";

export const dynamic = "force-dynamic";

const DATUM = /^\d{4}-\d{2}-\d{2}$/;

function pruefeEingabe(body: unknown): { objekt: Objekt; aktivitaeten: Aktivitaet[]; woche?: string; persoenlicherSatz?: string } | string {
  if (!body || typeof body !== "object") return "JSON-Objekt erwartet.";
  const b = body as Record<string, unknown>;
  const o = b.objekt as Partial<Objekt> | undefined;
  if (!o || typeof o.titel !== "string" || typeof o.onlineSeit !== "string" || !DATUM.test(o.onlineSeit)) {
    return "objekt.titel und objekt.onlineSeit (JJJJ-MM-TT) sind Pflicht.";
  }
  if (!o.eigentuemer?.email || !o.eigentuemer.nachname || !o.makler?.name) return "objekt.eigentuemer (nachname, email) und objekt.makler.name sind Pflicht.";
  if (!Array.isArray(b.aktivitaeten)) return "aktivitaeten muss eine Liste sein.";
  for (const [i, a] of (b.aktivitaeten as Partial<Aktivitaet>[]).entries()) {
    if (!a || !["anfrage", "expose", "besichtigung", "angebot"].includes(a.typ as string)) return `aktivitaeten[${i}].typ ist ungültig.`;
    if (typeof a.datum !== "string" || !DATUM.test(a.datum)) return `aktivitaeten[${i}].datum muss JJJJ-MM-TT sein.`;
    if (!a.interessent || typeof a.interessent.name !== "string") return `aktivitaeten[${i}].interessent.name fehlt.`;
  }
  if (b.woche !== undefined && (typeof b.woche !== "string" || !DATUM.test(b.woche))) return "woche muss JJJJ-MM-TT sein.";
  return {
    objekt: o as Objekt,
    aktivitaeten: b.aktivitaeten as Aktivitaet[],
    woche: b.woche as string | undefined,
    persoenlicherSatz: typeof b.persoenlicherSatz === "string" ? b.persoenlicherSatz : undefined,
  };
}

export async function POST(request: Request) {
  const schluessel = process.env.BERICHT_SCHLUESSEL;
  if (schluessel && request.headers.get("x-bericht-schluessel") !== schluessel) {
    return NextResponse.json({ fehler: "Nicht berechtigt." }, { status: 401 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ fehler: "Ungültiges JSON." }, { status: 400 });
  }
  const eingabe = pruefeEingabe(body);
  if (typeof eingabe === "string") return NextResponse.json({ fehler: eingabe }, { status: 400 });

  const { bericht, kennzahlen } = await erstelleWochenbericht(eingabe.objekt, eingabe.aktivitaeten, {
    heute: stichtag(),
    wocheTag: eingabe.woche,
    persoenlicherSatz: eingabe.persoenlicherSatz,
  });
  return NextResponse.json({ ...bericht, kennzahlen });
}
