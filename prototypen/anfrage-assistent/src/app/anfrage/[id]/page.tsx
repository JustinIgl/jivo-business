import Link from "next/link";
import { notFound } from "next/navigation";
import { Kopf } from "@/komponenten/kopf";
import { NAV } from "@/komponenten/navigation";
import { KATEGORIE_FARBE, KATEGORIE_TEXT, bewerteAnfrage } from "@/lib/bewertung";
import { deutsch, stichtag } from "@/lib/datum";
import { findeAnfrage } from "@/lib/dienst";
import { betriebNach } from "@/lib/konfiguration";

export const dynamic = "force-dynamic";

const AKTION_TEXT = {
  entwurf: "E-Mail-Entwurf im Postfach anlegen",
  alarm: "Sofort-Nachricht aufs Handy der Bereitschaft",
  tabelle: "Zeile in der Anfragen-Tabelle anlegen",
  verwerfen: "Nicht beantworten, nur protokollieren",
};

export default async function AnfrageSeite({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const fund = findeAnfrage(id);
  if (!fund) notFound();
  const { anfrage: a, schluessel } = fund;
  const betrieb = betriebNach(schluessel);
  const heute = stichtag();
  const e = bewerteAnfrage(a, betrieb, heute);
  const leistung = betrieb.leistungen.find((l) => l.id === a.leistung);

  return (
    <>
      <Kopf titel="Anfrage-Assistent" unter={`${betrieb.name} · Stand ${deutsch(heute)}`} nav={NAV} />
      <main className="inhalt">
        <Link className="zurueck" href={schluessel === "makler" ? "/?betrieb=makler" : "/"}>
          ← zurück zum Posteingang
        </Link>
        <h1 className="seitentitel">
          {a.name} · {leistung?.name ?? a.leistung}
        </h1>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
          <span className={`marke ${KATEGORIE_FARBE[e.kategorie]}`}>{KATEGORIE_TEXT[e.kategorie]}</span>
          <span className="marke blau">Priorität {e.prioritaet}</span>
        </div>
        <div className="zwei-spalten">
          <section>
            <div className="karte">
              <h2 style={{ marginTop: 0 }}>Anfrage</h2>
              <dl className="kopfdaten">
                <dt>Eingang</dt>
                <dd>
                  {deutsch(a.eingang.slice(0, 10))}, {a.eingang.slice(11)} Uhr ({a.quelle})
                </dd>
                <dt>Kontakt</dt>
                <dd>{[a.email, a.telefon].filter(Boolean).join(" · ")}</dd>
                <dt>PLZ</dt>
                <dd>{a.plz}</dd>
                <dt>Wunsch</dt>
                <dd>{a.wunsch}</dd>
                <dt>Fotos</dt>
                <dd>{a.fotos}</dd>
                {leistung?.pflichtfragen.map((f) => (
                  <div key={f.id} style={{ display: "contents" }}>
                    <dt>{f.text}</dt>
                    <dd>{a.angaben[f.id] || <span className="marke gelb">fehlt</span>}</dd>
                  </div>
                ))}
              </dl>
              <p style={{ marginBottom: 0 }}>„{a.beschreibung}“</p>
            </div>
            <div className="karte">
              <h2 style={{ marginTop: 0 }}>Warum diese Einordnung?</h2>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {e.gruende.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
              <h2>Was automatisch passiert</h2>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {e.aktionen.map((x) => (
                  <li key={x}>{AKTION_TEXT[x]}</li>
                ))}
              </ul>
              <h2>Zeile für das Team</h2>
              <pre className="text-ansicht">{e.intern}</pre>
            </div>
          </section>
          <section className="karte">
            <h2 style={{ marginTop: 0 }}>Antwort-Entwurf</h2>
            {e.antwort ? (
              <>
                <div className="klein">Betreff</div>
                <p style={{ marginTop: 2, fontWeight: 600 }}>{e.antwort.betreff}</p>
                <pre className="text-ansicht">{e.antwort.text}</pre>
              </>
            ) : (
              <p className="ok">Keine Antwort – die Anfrage wurde als Spam erkannt und nur protokolliert.</p>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
