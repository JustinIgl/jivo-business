/**
 * Schnittstelle für Make (täglich 07:00): CSV-Export oder Angebotsliste rein →
 * Heute-Liste mit fertigen Entwürfen raus. Es wird nichts gespeichert und nichts versendet.
 * Körper: { "csv": "..." } oder { "angebote": [...] }. Optional geschützt mit NACHFASS_SCHLUESSEL.
 */
import { NextResponse } from "next/server";
import { importiereCsv } from "@/lib/csv";
import { stichtag } from "@/lib/datum";
import { KONFIGURATION } from "@/lib/konfiguration";
import { heuteListe } from "@/lib/plan";
import { entwurf } from "@/lib/texte";
import type { Angebot } from "@/lib/typen";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const schluessel = process.env.NACHFASS_SCHLUESSEL;
  if (schluessel && request.headers.get("x-nachfass-schluessel") !== schluessel) return NextResponse.json({ fehler: "Nicht berechtigt." }, { status: 401 });
  let body: { csv?: unknown; angebote?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ fehler: "Ungültiges JSON." }, { status: 400 });
  }
  let angebote: Angebot[];
  let fehler: string[] = [];
  if (typeof body.csv === "string") ({ angebote, fehler } = importiereCsv(body.csv));
  else if (Array.isArray(body.angebote)) angebote = body.angebote as Angebot[];
  else return NextResponse.json({ fehler: "csv (Text) oder angebote (Liste) erwartet." }, { status: 400 });

  const heute = stichtag();
  const aufgaben = heuteListe(angebote, KONFIGURATION, heute).map((x) => ({
    nummer: x.angebot.nummer,
    kunde: x.angebot.kunde,
    betrag: x.angebot.betrag,
    typ: x.schritt.typ,
    ueberfaelligTage: x.ueberfaelligTage,
    entwurf: entwurf(x.angebot, x.schritt, KONFIGURATION),
  }));
  return NextResponse.json({ heute, anzahl: aufgaben.length, aufgaben, importFehler: fehler });
}
