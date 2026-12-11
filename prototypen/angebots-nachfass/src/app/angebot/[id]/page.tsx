import Link from "next/link";
import { notFound } from "next/navigation";
import { Kopf } from "@/komponenten/kopf";
import { NAV } from "@/komponenten/navigation";
import { deutsch, stichtag } from "@/lib/datum";
import { euro } from "@/lib/geld";
import { KONFIGURATION } from "@/lib/konfiguration";
import { BEISPIEL_ANGEBOTE } from "@/lib/mock-daten";
import { naechsterSchritt, stufenFuer } from "@/lib/plan";
import { entwurf } from "@/lib/texte";

export const dynamic = "force-dynamic";

const ERGEBNIS = { erreicht: "erreicht", nicht_erreicht: "nicht erreicht", rueckmeldung: "Kunde hat geantwortet" } as const;

export default async function AngebotSeite({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const a = BEISPIEL_ANGEBOTE.find((x) => x.id === id);
  if (!a) notFound();
  const heute = stichtag();
  const s = naechsterSchritt(a, KONFIGURATION, heute);
  const e = s.typ === "keiner" ? null : entwurf(a, s, KONFIGURATION);
  const stufen = stufenFuer(a, KONFIGURATION);

  return (
    <>
      <Kopf titel="Angebots-Nachfass" unter={`${KONFIGURATION.betrieb} · Stand ${deutsch(heute)}`} nav={NAV} />
      <main className="inhalt">
        <Link className="zurueck" href="/">
          ← zur Heute-Liste
        </Link>
        <h1 className="seitentitel">
          {a.nummer} · {a.kunde.name}
        </h1>
        <div className="zwei-spalten">
          <section>
            <div className="karte">
              <dl className="kopfdaten">
                <dt>Leistung</dt>
                <dd>{a.titel}</dd>
                <dt>Betrag netto</dt>
                <dd>{euro(a.betrag)}</dd>
                <dt>Versendet</dt>
                <dd>{deutsch(a.versendetAm)}</dd>
                {a.gueltigBis && (
                  <>
                    <dt>Gültig bis</dt>
                    <dd>{deutsch(a.gueltigBis)}</dd>
                  </>
                )}
                {a.ausfuehrungAb && (
                  <>
                    <dt>Wunschtermin</dt>
                    <dd>ab {deutsch(a.ausfuehrungAb)}</dd>
                  </>
                )}
                <dt>Zuständig</dt>
                <dd>{a.verantwortlich}</dd>
                <dt>Kontakt</dt>
                <dd>{[a.kunde.email, a.kunde.telefon].filter(Boolean).join(" · ")}</dd>
              </dl>
            </div>
            <div className="karte">
              <h2 style={{ marginTop: 0 }}>Plan und Verlauf</h2>
              <ol style={{ margin: 0, paddingLeft: 18 }}>
                {stufen.map((st) => {
                  const k = a.kontakte.find((x) => x.stufe === st.stufe);
                  return (
                    <li key={st.stufe} style={{ marginBottom: 6 }}>
                      Tag {st.nachTagen}: {st.art === "mail" ? "Mail" : "Anruf"}{" "}
                      {k ? (
                        <span className="marke gruen">
                          erledigt {deutsch(k.datum)}
                          {k.ergebnis ? ` · ${ERGEBNIS[k.ergebnis]}` : ""}
                        </span>
                      ) : s.typ === "nachfassen" && s.stufe === st.stufe ? (
                        <span className="marke blau">fällig {deutsch(s.faelligAm)}</span>
                      ) : (
                        <span className="marke grau">offen</span>
                      )}
                      {k?.notiz && <div className="klein">Notiz: {k.notiz}</div>}
                    </li>
                  );
                })}
              </ol>
              {a.nichtNachfassen && <p className="hinweise" style={{ marginTop: 10 }}>Kunde möchte keine Nachfragen – Automatik ist für dieses Angebot aus.</p>}
            </div>
          </section>
          <section className="karte">
            <h2 style={{ marginTop: 0 }}>{e ? (e.art === "mail" ? "Mail-Entwurf" : e.art === "anruf" ? "Anruf-Leitfaden" : "Notiz") : "Kein Schritt nötig"}</h2>
            {s.typ !== "keiner" && (
              <p className="klein">
                {s.grund} · fällig {deutsch(s.faelligAm)}
              </p>
            )}
            {e ? (
              <>
                <p style={{ fontWeight: 600, marginBottom: 6 }}>{e.betreff}</p>
                <pre className="text-ansicht">{e.text}</pre>
              </>
            ) : (
              <p className="ok">{s.grund}</p>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
