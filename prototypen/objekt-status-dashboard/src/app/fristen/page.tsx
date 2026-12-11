import Link from "next/link";
import { SchwereMarke } from "@/komponenten/ampel";
import { Kopf } from "@/komponenten/kopf";
import { adapter } from "@/lib/adapter";
import { fristenliste, werteAlleAus } from "@/lib/auswertung";
import { deutsch, istVor, stichtag, tageZwischen } from "@/lib/datum";

export const dynamic = "force-dynamic";

function relativ(heute: string, frist: string): string {
  const t = tageZwischen(heute, frist);
  if (t === 0) return "heute";
  if (t === 1) return "morgen";
  if (t > 0) return `in ${t} Tagen`;
  return t === -1 ? "seit gestern überfällig" : `seit ${-t} Tagen überfällig`;
}

export default async function Fristen() {
  const heute = stichtag();
  const crm = adapter();
  const liste = fristenliste(werteAlleAus(await crm.listeObjekte(), heute), heute);

  return (
    <>
      <Kopf heute={heute} quelle={crm.name} aktiv="fristen" />
      <main className="inhalt">
        <h1 className="seitentitel">Fristen-Wächter</h1>
        <p className="einleitung">
          Alle offenen Fristen über alle Objekte, nach Datum sortiert. Hinweise erscheinen nur, wenn sie in den nächsten 21 Tagen fällig werden.
        </p>
        <ol className="fristen">
          {liste.map((f, i) => (
            <li key={`${f.objektId}-${f.regel}-${i}`} className={`frist ${istVor(f.frist!, heute) ? "ueberfaellig" : ""}`}>
              <div className="frist-datum">
                <strong>{deutsch(f.frist!)}</strong>
                <span>{relativ(heute, f.frist!)}</span>
              </div>
              <div className="frist-inhalt">
                <div className="frist-kopf">
                  <SchwereMarke schwere={f.schwere} />
                  <Link href={`/objekt/${f.objekt.id}`} className="klein objekt-link">
                    {f.objekt.objektNr} · {f.objekt.titel}
                  </Link>
                </div>
                <div className="frist-titel">{f.titel}</div>
                <div className="klein">→ {f.naechsterSchritt}</div>
              </div>
            </li>
          ))}
        </ol>
      </main>
    </>
  );
}
