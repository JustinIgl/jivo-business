/**
 * Schnittstelle für ein Webseiten-Formular (über Make): Antworten rein → Ergebnis + Kurztext raus.
 * Es wird nichts gespeichert und nichts versendet.
 */
import { NextResponse } from "next/server";
import { stichtag } from "@/lib/datum";
import { pruefe, zusammenfassung, type Antworten } from "@/lib/regeln";

export const dynamic = "force-dynamic";

const ERLAUBT: Record<string, unknown[]> = {
  kleinunternehmer: [true, false],
  umsatz2026: ["bis800", "ueber800", "unbekannt"],
  b2b: ["keine", "manche", "ueberwiegend"],
  oeffentlicheAuftraggeber: [true, false],
  programm: ["keins", "ohne", "mit", "unbekannt"],
  empfangEingerichtet: ["ja", "nein", "unklar"],
  steuerbuero: [true, false],
};

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ fehler: "Ungültiges JSON." }, { status: 400 });
  }
  for (const [feld, werte] of Object.entries(ERLAUBT)) {
    if (!werte.includes(body?.[feld])) return NextResponse.json({ fehler: `${feld} muss einer von ${werte.join(", ")} sein.` }, { status: 400 });
  }
  const e = pruefe(body as unknown as Antworten, stichtag());
  return NextResponse.json({ ...e, text: zusammenfassung(e) });
}
