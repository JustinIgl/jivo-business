import Link from "next/link";
import { AmpelPunkt } from "@/komponenten/ampel";
import { Kopf } from "@/komponenten/kopf";
import { adapter } from "@/lib/adapter";
import { werteAlleAus } from "@/lib/auswertung";
import { PHASE_NAME } from "@/lib/bezeichnungen";
import { stichtag } from "@/lib/datum";
import { BEREICHE, type Ampel } from "@/lib/typen";

export const dynamic = "force-dynamic";

const FILTER: { id: "alle" | Ampel; name: string }[] = [
  { id: "alle", name: "Alle" },
  { id: "rot", name: "Handeln" },
  { id: "gelb", name: "Prüfen" },
  { id: "gruen", name: "OK" },
];

export default async function Uebersicht({ searchParams }: { searchParams: Promise<{ filter?: string }> }) {
  const { filter = "alle" } = await searchParams;
  const heute = stichtag();
  const crm = adapter();
  const alle = werteAlleAus(await crm.listeObjekte(), heute);
  const zeilen = filter === "alle" ? alle : alle.filter((a) => a.gesamt === filter);
  const zaehler = (w: Ampel) => alle.filter((a) => a.gesamt === w).length;

  return (
    <>
      <Kopf heute={heute} quelle={crm.name} aktiv="uebersicht" />
      <main className="inhalt">
        <section className="kennzahlen" aria-label="Zusammenfassung">
          <div className="kachel kachel-rot">
            <strong>{zaehler("rot")}</strong>
            <span>Objekte mit dringendem Handlungsbedarf</span>
          </div>
          <div className="kachel kachel-gelb">
            <strong>{zaehler("gelb")}</strong>
            <span>Objekte zum Prüfen</span>
          </div>
          <div className="kachel kachel-gruen">
            <strong>{zaehler("gruen")}</strong>
            <span>Objekte im Plan</span>
          </div>
        </section>

        <nav className="filter" aria-label="Filter">
          {FILTER.map((f) => (
            <Link key={f.id} href={f.id === "alle" ? "/" : `/?filter=${f.id}`} className={filter === f.id ? "aktiv" : ""}>
              {f.name}
            </Link>
          ))}
        </nav>

        {/* Desktop: Tabelle */}
        <table className="tabelle nur-desktop">
          <thead>
            <tr>
              <th>Objekt</th>
              <th>Phase</th>
              {BEREICHE.map((b) => (
                <th key={b.id} className="mitte">
                  {b.name}
                </th>
              ))}
              <th>Nächster Schritt</th>
            </tr>
          </thead>
          <tbody>
            {zeilen.map((a) => (
              <tr key={a.objekt.id}>
                <td>
                  <Link href={`/objekt/${a.objekt.id}`} className="objekt-link">
                    {a.objekt.titel}
                  </Link>
                  <div className="klein">
                    {a.objekt.objektNr} · {a.objekt.objektart} · {a.objekt.betreuer}
                  </div>
                </td>
                <td>{PHASE_NAME[a.objekt.phase]}</td>
                {BEREICHE.map((b) => (
                  <td key={b.id} className="mitte">
                    <AmpelPunkt wert={a.ampeln[b.id]} beschriftung={b.name} />
                  </td>
                ))}
                <td className="klein">{a.naechsterSchritt ?? "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobil: Karten */}
        <ul className="karten nur-mobil">
          {zeilen.map((a) => (
            <li key={a.objekt.id} className={`karte rand-${a.gesamt}`}>
              <Link href={`/objekt/${a.objekt.id}`} className="karte-link">
                <div className="karte-kopf">
                  <span className="objekt-link">{a.objekt.titel}</span>
                  <AmpelPunkt wert={a.gesamt} />
                </div>
                <div className="klein">
                  {a.objekt.objektNr} · {PHASE_NAME[a.objekt.phase]} · {a.objekt.betreuer}
                </div>
                <div className="mini-ampeln">
                  {BEREICHE.map((b) => (
                    <span key={b.id} className={`mini mini-${a.ampeln[b.id]}`}>
                      {b.name}
                    </span>
                  ))}
                </div>
                {a.naechsterSchritt && <p className="karte-schritt">{a.naechsterSchritt}</p>}
              </Link>
            </li>
          ))}
        </ul>
        {zeilen.length === 0 && <p className="leer">Keine Objekte für diesen Filter.</p>}
      </main>
    </>
  );
}
