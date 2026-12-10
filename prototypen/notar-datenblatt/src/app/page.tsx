import { DatenblattApp } from "@/komponenten/app";
import { deutsch, stichtag } from "@/lib/datum";
import { BEISPIEL_VORGAENGE } from "@/lib/mock-daten";

export const dynamic = "force-dynamic";

export default async function Start({ searchParams }: { searchParams: Promise<{ vorgang?: string }> }) {
  const { vorgang } = await searchParams;
  const heute = stichtag();
  // Im Echtbetrieb: Vorbefüllung über den CRM-Adapter (onOffice: Immobilie + verknüpfte Adressen)
  const start = BEISPIEL_VORGAENGE.find((v) => v.id === vorgang) ?? BEISPIEL_VORGAENGE[0];

  return (
    <>
      <header className="kopf">
        <div className="kopf-innen">
          <div className="kopf-titel">Notar-Datenblatt</div>
          <div className="kopf-unter">Stichtag {deutsch(heute)} · vorbefüllt aus Beispieldaten (Mock statt onOffice) · nichts wird gespeichert</div>
        </div>
        <div className="demo-hinweis">Prototyp mit erfundenen Beispieldaten – keine echten Personen. Keine Rechtsberatung.</div>
      </header>
      <main className="inhalt">
        <DatenblattApp key={start.id} start={start} heute={heute} vorgaenge={BEISPIEL_VORGAENGE.map((v) => ({ id: v.id, name: `${v.objektNr} · ${v.bezeichnung}` }))} />
      </main>
    </>
  );
}
