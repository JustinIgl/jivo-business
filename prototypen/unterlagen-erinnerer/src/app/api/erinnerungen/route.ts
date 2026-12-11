/**
 * Schnittstelle für Make (werktags 07:30): Mandanten-Status rein → fällige Nachrichten als Entwürfe raus.
 * Nur Unterlagen-Namen, keine Dokumente. Nichts wird gespeichert oder versendet.
 * Optional geschützt mit ERINNERER_SCHLUESSEL.
 */
import { NextResponse } from "next/server";
import { stichtag } from "@/lib/datum";
import { KONFIGURATION as K } from "@/lib/konfiguration";
import { heuteFaellig, vollstaendigkeit } from "@/lib/regeln";
import { nachricht } from "@/lib/texte";
import type { Mandant } from "@/lib/typen";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const schluessel = process.env.ERINNERER_SCHLUESSEL;
  if (schluessel && request.headers.get("x-erinnerer-schluessel") !== schluessel) return NextResponse.json({ fehler: "Nicht berechtigt." }, { status: 401 });
  let body: { mandanten?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ fehler: "Ungültiges JSON." }, { status: 400 });
  }
  if (!Array.isArray(body.mandanten)) return NextResponse.json({ fehler: "mandanten (Liste) erwartet." }, { status: 400 });
  const mandanten = body.mandanten as Mandant[];
  for (const [i, m] of mandanten.entries()) {
    if (!m?.id || !m.name || !m.email || !Array.isArray(m.merkmale) || typeof m.status !== "object" || !Array.isArray(m.erinnerungen)) {
      return NextResponse.json({ fehler: `mandanten[${i}]: id, name, email, merkmale, status und erinnerungen sind Pflicht.` }, { status: 400 });
    }
  }
  const heute = stichtag();
  const liste = heuteFaellig(mandanten, K, heute).map(({ mandant: m, aktion: a }) => ({
    id: m.id,
    an: a.typ === "anruf" ? null : m.email,
    sachbearbeiter: m.sachbearbeiter,
    aktion: a,
    vollstaendig: Math.round(vollstaendigkeit(m) * 100),
    nachricht: a.typ === "bereit" ? null : nachricht(m, a, K, heute),
  }));
  return NextResponse.json({ heute, anzahl: liste.length, liste });
}
