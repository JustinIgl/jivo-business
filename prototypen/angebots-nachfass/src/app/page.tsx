import Link from "next/link";
import { Kopf } from "@/komponenten/kopf";
import { NAV } from "@/komponenten/navigation";
import { deutsch, stichtag } from "@/lib/datum";
import { euro } from "@/lib/geld";
import { kennzahlen } from "@/lib/kennzahlen";
import { KONFIGURATION } from "@/lib/konfiguration";
import { BEISPIEL_ANGEBOTE } from "@/lib/mock-daten";
import { heuteListe, naechsterSchritt } from "@/lib/plan";

export const dynamic = "force-dynamic";

const ART = { mail: "Mail-Entwurf", anruf: "Anrufen" } as const;

export default function Heute() {
  const heute = stichtag();
  const liste = heuteListe(BEISPIEL_ANGEBOTE, KONFIGURATION, heute);
  const k = kennzahlen(BEISPIEL_ANGEBOTE, heute);
  const offen = BEISPIEL_ANGEBOTE.filter((a) => a.status === "offen");

  return (
    <>
      <Kopf titel="Angebots-Nachfass" unter={`${KONFIGURATION.betrieb} · Stand ${deutsch(heute)}`} nav={NAV} />
      <main className="inhalt">
        <h1 className="seitentitel">Heute dran: {liste.length} Angebote</h1>
        <p className="einleitung">
          Jeden Morgen kommt diese Liste per Mail. Mail-Entwürfe liegen schon im Postfach, für Anrufe gibt es einen Leitfaden. Höchstens drei Kontakte pro
          Angebot – danach wird abgeschlossen, niemand wird bedrängt.
        </p>
        <dl className="zahlen">
          <div>
            <dt>Offene Angebote</dt>
            <dd>{k.offenAnzahl}</dd>
          </div>
          <div>
            <dt>Offener Auftragswert</dt>
            <dd>{euro(k.offenSumme)}</dd>
          </div>
          <div>
            <dt>Heute fällig (Wert)</dt>
            <dd>{euro(liste.reduce((s, x) => s + x.angebot.betrag, 0))}</dd>
          </div>
          <div>
            <dt>Auftragsquote 90 Tage</dt>
            <dd>{Math.round(k.quoteAnzahl * 100)} %</dd>
          </div>
        </dl>
        <ul className="liste">
          {liste.map(({ angebot: a, schritt: s, ueberfaelligTage }) => (
            <li key={a.id} className="zeile">
              <div style={{ flex: 1, minWidth: 240 }}>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 4 }}>
                  {s.typ === "abschliessen" ? (
                    <span className="marke grau">Abschließen</span>
                  ) : (
                    <span className={`marke ${s.art === "anruf" ? "blau" : "gruen"}`}>{ART[s.art]}</span>
                  )}
                  {s.typ === "gueltigkeit" && <span className="marke gelb">Gültigkeit läuft ab</span>}
                  {ueberfaelligTage > 0 && <span className="marke rot">{ueberfaelligTage} Tage überfällig</span>}
                </div>
                <Link className="zeile-titel" href={`/angebot/${a.id}`}>
                  {a.kunde.name} · {euro(a.betrag)}
                </Link>
                <div className="klein">
                  {a.nummer} · {a.titel} · {s.grund}
                </div>
              </div>
              <Link className="knopf" href={`/angebot/${a.id}`}>
                Öffnen
              </Link>
            </li>
          ))}
        </ul>
        <h2>Alle offenen Angebote</h2>
        <div className="tabelle-rahmen">
          <table className="tabelle">
            <thead>
              <tr>
                <th>Angebot</th>
                <th>Kunde</th>
                <th className="rechts">Netto</th>
                <th>Versendet</th>
                <th>Nächster Schritt</th>
              </tr>
            </thead>
            <tbody>
              {offen.map((a) => {
                const s = naechsterSchritt(a, KONFIGURATION, heute);
                return (
                  <tr key={a.id}>
                    <td>
                      <Link href={`/angebot/${a.id}`}>{a.nummer}</Link>
                    </td>
                    <td>{a.kunde.name}</td>
                    <td className="rechts">{euro(a.betrag)}</td>
                    <td>{deutsch(a.versendetAm)}</td>
                    <td>{s.typ === "keiner" ? <span className="klein">{s.grund}</span> : `${s.typ === "abschliessen" ? "Abschließen" : ART[s.art]} am ${deutsch(s.faelligAm)}`}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="klein">Datenquelle im Echtbetrieb: CSV-Export oder Google-/Excel-Tabelle der vorhandenen Software – kein Softwarewechsel nötig.</p>
      </main>
    </>
  );
}
