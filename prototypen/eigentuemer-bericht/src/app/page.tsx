import Link from "next/link";
import { Kopf } from "@/komponenten/kopf";
import { deutsch, deutschKurz, letzteAbgeschlosseneWoche, stichtag } from "@/lib/datum";
import { MockOnOfficeAdapter } from "@/lib/dienst";
import { berechneKennzahlen } from "@/lib/kennzahlen";

export const dynamic = "force-dynamic";

function Trend({ jetzt, vorher }: { jetzt: number; vorher: number }) {
  const d = jetzt - vorher;
  const klasse = d > 0 ? "plus" : d < 0 ? "minus" : "gleich";
  return <span className={`trend ${klasse}`}>{d > 0 ? `▲ ${d}` : d < 0 ? `▼ ${-d}` : "±0"}</span>;
}

export default async function Start() {
  const heute = stichtag();
  const w = letzteAbgeschlosseneWoche(heute);
  const crm = new MockOnOfficeAdapter();
  const objekte = await crm.listeObjekte();
  const zeilen = await Promise.all(objekte.map(async (o) => ({ o, k: berechneKennzahlen(o, await crm.aktivitaeten(o.id), w) })));

  return (
    <>
      <Kopf heute={heute} quelle={crm.name} />
      <main className="inhalt">
        <h1 className="seitentitel">Berichte für KW {w.kw}</h1>
        <p className="einleitung">
          Zeitraum {deutschKurz(w.von)}–{deutsch(w.bis)}. Im Echtbetrieb erstellt Make diese Entwürfe jeden Montag automatisch im Postfach des
          zuständigen Maklers. Hier können Sie jeden Bericht vorab ansehen.
        </p>
        <ul className="objekte">
          {zeilen.map(({ o, k }) => (
            <li key={o.id} className="objekt">
              <div className="objekt-kopf">
                <div>
                  <div className="objekt-titel">{o.titel}</div>
                  <div className="klein">
                    {o.objektNr} · an {o.eigentuemer.anrede} {o.eigentuemer.nachname} · Betreuer {o.makler.name}
                  </div>
                </div>
                <Link className="knopf" href={`/bericht/${o.id}`}>
                  Bericht ansehen
                </Link>
              </div>
              <dl className="zahlen">
                <div>
                  <dt>Anfragen</dt>
                  <dd>
                    {k.dieseWoche.anfragen} <Trend jetzt={k.dieseWoche.anfragen} vorher={k.vorwoche.anfragen} />
                  </dd>
                </div>
                <div>
                  <dt>Besichtigungen</dt>
                  <dd>
                    {k.dieseWoche.besichtigungen} <Trend jetzt={k.dieseWoche.besichtigungen} vorher={k.vorwoche.besichtigungen} />
                  </dd>
                </div>
                <div>
                  <dt>Angebote</dt>
                  <dd>{k.dieseWoche.angebote}</dd>
                </div>
                <div>
                  <dt>Online</dt>
                  <dd>{k.tageOnline} Tage</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
