import Link from "next/link";
import { Kopf } from "@/komponenten/kopf";
import { NAV } from "@/komponenten/navigation";
import { KATEGORIE_FARBE, KATEGORIE_TEXT } from "@/lib/bewertung";
import { deutsch, stichtag } from "@/lib/datum";
import { posteingang } from "@/lib/dienst";
import { betriebNach } from "@/lib/konfiguration";

export const dynamic = "force-dynamic";

const PRIO_FARBE = { sofort: "rot", hoch: "blau", normal: "grau", niedrig: "grau" } as const;

export default async function Start({ searchParams }: { searchParams: Promise<{ betrieb?: string }> }) {
  const { betrieb: schluessel } = await searchParams;
  const betrieb = betriebNach(schluessel);
  const heute = stichtag();
  const zeilen = posteingang(betrieb, heute);
  const zaehle = (f: (k: string) => boolean) => zeilen.filter((z) => f(z.ergebnis.kategorie)).length;

  return (
    <>
      <Kopf titel="Anfrage-Assistent" unter={`${betrieb.name} · ${betrieb.branche} · Stand ${deutsch(heute)}`} nav={NAV} />
      <main className="inhalt">
        <h1 className="seitentitel">Posteingang: {zeilen.length} neue Anfragen</h1>
        <p className="einleitung">
          Jede Anfrage aus Webformular, Portal oder Telefonnotiz wird sofort eingeordnet und bekommt einen fertigen Antwort-Entwurf: Bestätigung mit
          realistischem Termin, gezielte Rückfrage oder ehrliche Absage. Notfälle lösen sofort einen Alarm aus.
        </p>
        <dl className="zahlen">
          <div>
            <dt>Notfälle</dt>
            <dd>{zaehle((k) => k === "notfall")}</dd>
          </div>
          <div>
            <dt>Passt / Rückfrage</dt>
            <dd>
              {zaehle((k) => k === "passt")} / {zaehle((k) => k === "rueckfrage")}
            </dd>
          </div>
          <div>
            <dt>Ehrliche Absagen</dt>
            <dd>{zaehle((k) => ["ausgelastet", "ausserhalb_gebiet", "leistung_fehlt"].includes(k))}</dd>
          </div>
          <div>
            <dt>Spam aussortiert</dt>
            <dd>{zaehle((k) => k === "spam")}</dd>
          </div>
        </dl>
        <ul className="liste">
          {zeilen.map(({ anfrage: a, ergebnis: e }) => {
            const leistung = betrieb.leistungen.find((l) => l.id === a.leistung);
            return (
              <li key={a.id} className="zeile">
                <div style={{ flex: 1, minWidth: 240 }}>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 4 }}>
                    <span className={`marke ${KATEGORIE_FARBE[e.kategorie]}`}>{KATEGORIE_TEXT[e.kategorie]}</span>
                    <span className={`marke ${PRIO_FARBE[e.prioritaet]}`}>Priorität {e.prioritaet}</span>
                  </div>
                  <Link className="zeile-titel" href={`/anfrage/${a.id}`}>
                    {a.name} · {leistung?.name ?? a.leistung}
                  </Link>
                  <div className="klein">
                    {deutsch(a.eingang.slice(0, 10))} {a.eingang.slice(11)} Uhr · PLZ {a.plz} · über {a.quelle} · {e.gruende[0]}
                  </div>
                </div>
                <Link className="knopf" href={`/anfrage/${a.id}`}>
                  Entwurf ansehen
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="klein">
          Einzugsgebiet: {betrieb.gebietText}. Leistungen, Fragen, Vorlaufzeiten und Texte stehen in einer einzigen Konfigurationsdatei – so wird das
          Paket für jeden Betrieb in wenigen Stunden eingerichtet.
        </p>
      </main>
    </>
  );
}
