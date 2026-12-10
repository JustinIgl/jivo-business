import Link from "next/link";
import { notFound } from "next/navigation";
import { Kopf } from "@/komponenten/kopf";
import { Vorschau } from "@/komponenten/vorschau";
import { deutschKurz, letzteAbgeschlosseneWoche, plusTage, stichtag } from "@/lib/datum";
import { erstelleWochenbericht, MockOnOfficeAdapter } from "@/lib/dienst";

export const dynamic = "force-dynamic";

export default async function BerichtSeite({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ woche?: string; satz?: string }>;
}) {
  const { id } = await params;
  const { woche, satz } = await searchParams;
  const heute = stichtag();
  const crm = new MockOnOfficeAdapter();
  const objekt = (await crm.listeObjekte()).find((o) => o.id === id);
  if (!objekt) notFound();
  const wocheTag = woche && /^\d{4}-\d{2}-\d{2}$/.test(woche) ? woche : undefined;
  const { bericht, kennzahlen: k } = await erstelleWochenbericht(objekt, await crm.aktivitaeten(id), { heute, wocheTag, persoenlicherSatz: satz });

  const letzte = letzteAbgeschlosseneWoche(heute);
  const wochen = [0, 1, 2, 3].map((n) => plusTage(letzte.von, -7 * n));

  return (
    <>
      <Kopf heute={heute} quelle={crm.name} />
      <main className="inhalt">
        <Link href="/" className="zurueck">
          ← Alle Objekte
        </Link>
        <h1 className="seitentitel">{objekt.titel}</h1>

        <nav className="wochen" aria-label="Berichtswoche">
          {wochen.map((von) => (
            <Link key={von} href={`/bericht/${id}?woche=${von}`} className={von === k.woche.von ? "aktiv" : ""}>
              {deutschKurz(von)}–{deutschKurz(plusTage(von, 6))}
            </Link>
          ))}
        </nav>

        <section className="karte">
          <dl className="kopfdaten">
            <dt>An</dt>
            <dd>
              {bericht.an.name} &lt;{bericht.an.email}&gt;
            </dd>
            <dt>Betreff</dt>
            <dd>{bericht.betreff}</dd>
            <dt>Ablage</dt>
            <dd>als Entwurf im Postfach von {objekt.makler.name} (wird nicht automatisch versendet)</dd>
          </dl>
          {bericht.warnungen.length > 0 ? (
            <ul className="warnungen">
              {bericht.warnungen.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          ) : (
            <p className="ok">Bereit zur Prüfung: keine Interessentendaten im Bericht, persönlicher Satz ergänzt.</p>
          )}
          <form className="satz" method="get">
            {wocheTag && <input type="hidden" name="woche" value={wocheTag} />}
            <label htmlFor="satz">Persönlicher Satz des Maklers</label>
            <div className="satz-zeile">
              <input id="satz" name="satz" defaultValue={satz ?? ""} placeholder="z. B. Am Samstag ist eine weitere Besichtigung geplant." />
              <button type="submit">Übernehmen</button>
            </div>
          </form>
        </section>

        <Vorschau html={bericht.html} text={bericht.text} />
      </main>
    </>
  );
}
