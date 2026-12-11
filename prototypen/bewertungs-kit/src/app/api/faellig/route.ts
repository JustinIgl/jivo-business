/**
 * Schnittstelle für Make (täglich): Abschlüsse rein → fällige Bitten mit Mail-Entwurf raus.
 * Nichts wird gespeichert oder versendet. Optional geschützt mit BEWERTUNG_SCHLUESSEL.
 */
import { NextResponse } from "next/server";
import { stichtag } from "@/lib/datum";
import { KONFIGURATION as K } from "@/lib/konfiguration";
import { faellig } from "@/lib/regeln";
import { bitteMail } from "@/lib/texte";
import type { Abschluss } from "@/lib/typen";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const schluessel = process.env.BEWERTUNG_SCHLUESSEL;
  if (schluessel && request.headers.get("x-bewertung-schluessel") !== schluessel) return NextResponse.json({ fehler: "Nicht berechtigt." }, { status: 401 });
  let body: { abschluesse?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ fehler: "Ungültiges JSON." }, { status: 400 });
  }
  if (!Array.isArray(body.abschluesse)) return NextResponse.json({ fehler: "abschluesse (Liste) erwartet." }, { status: 400 });
  const alle = body.abschluesse as Abschluss[];
  for (const [i, a] of alle.entries()) {
    if (!a?.id || !a.kunde?.name || !/^\d{4}-\d{2}-\d{2}$/.test(a.abgeschlossenAm ?? "") || !Array.isArray(a.anfragen)) {
      return NextResponse.json({ fehler: `abschluesse[${i}]: id, kunde.name, abgeschlossenAm und anfragen sind Pflicht.` }, { status: 400 });
    }
  }
  const heute = stichtag();
  const liste = faellig(alle, K, heute).map(({ abschluss: a, aktion }) => ({
    id: a.id,
    aktion: aktion.typ,
    grund: aktion.grund,
    an: aktion.typ === "persoenlich" ? null : a.kunde.email,
    entwurf: aktion.typ === "mail" || aktion.typ === "erinnerung" ? bitteMail(a, K, aktion.typ === "erinnerung") : null,
  }));
  return NextResponse.json({ heute, anzahl: liste.length, liste });
}
