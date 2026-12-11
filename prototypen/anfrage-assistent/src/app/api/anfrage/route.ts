/**
 * Schnittstelle für Make: Formulardaten rein → Einordnung + Antwort-Entwurf raus.
 * Es wird nichts gespeichert und nichts versendet.
 * Optionaler Schutz: Umgebungsvariable ANFRAGE_SCHLUESSEL + Header x-anfrage-schluessel.
 */
import { NextResponse } from "next/server";
import { bewerteAnfrage } from "@/lib/bewertung";
import { stichtag } from "@/lib/datum";
import { betriebNach } from "@/lib/konfiguration";
import { pruefeAnfrage } from "@/lib/pruefung";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const schluessel = process.env.ANFRAGE_SCHLUESSEL;
  if (schluessel && request.headers.get("x-anfrage-schluessel") !== schluessel) {
    return NextResponse.json({ fehler: "Nicht berechtigt." }, { status: 401 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ fehler: "Ungültiges JSON." }, { status: 400 });
  }
  const anfrage = pruefeAnfrage(body);
  if (typeof anfrage === "string") return NextResponse.json({ fehler: anfrage }, { status: 400 });
  const betrieb = betriebNach(new URL(request.url).searchParams.get("betrieb") ?? undefined);
  return NextResponse.json(bewerteAnfrage(anfrage, betrieb, stichtag()));
}
