import { Kopf } from "@/komponenten/kopf";
import { NAV } from "@/komponenten/navigation";
import { deutsch, stichtag } from "@/lib/datum";
import { euro, prozent } from "@/lib/geld";
import { GRUND_TEXT, kennzahlen } from "@/lib/kennzahlen";
import { KONFIGURATION } from "@/lib/konfiguration";
import { BEISPIEL_ANGEBOTE } from "@/lib/mock-daten";
import type { Absagegrund } from "@/lib/typen";

export const dynamic = "force-dynamic";

export default function Auswertung() {
  const heute = stichtag();
  const k = kennzahlen(BEISPIEL_ANGEBOTE, heute);
  const max = Math.max(1, ...Object.values(k.gruende));
  return (
    <>
      <Kopf titel="Angebots-Nachfass" unter={`${KONFIGURATION.betrieb} · Stand ${deutsch(heute)}`} nav={NAV} />
      <main className="inhalt">
        <h1 className="seitentitel">Auswertung der letzten 90 Tage</h1>
        <p className="einleitung">Monatlich als kurzer Bericht an den Inhaber. Zahlen hier aus erfundenen Beispieldaten.</p>
        <dl className="zahlen">
          <div>
            <dt>Entschieden</dt>
            <dd>{k.entschieden}</dd>
          </div>
          <div>
            <dt>Quote (Anzahl)</dt>
            <dd>{prozent(k.quoteAnzahl)}</dd>
          </div>
          <div>
            <dt>Quote (Wert)</dt>
            <dd>{prozent(k.quoteWert)}</dd>
          </div>
          <div>
            <dt>Ø Tage bis Entscheidung</dt>
            <dd>{k.tageBisEntscheidung ?? "–"}</dd>
          </div>
        </dl>
        <div className="zwei-spalten">
          <section className="karte">
            <h2 style={{ marginTop: 0 }}>Mit und ohne Nachfassen</h2>
            <table className="tabelle">
              <tbody>
                <tr>
                  <td>Angebote mit Nachfassen</td>
                  <td className="rechts">
                    <strong>{k.quoteMitNachfassen === null ? "–" : prozent(k.quoteMitNachfassen)}</strong> Auftragsquote
                  </td>
                </tr>
                <tr>
                  <td>Angebote ohne Nachfassen</td>
                  <td className="rechts">
                    <strong>{k.quoteOhneNachfassen === null ? "–" : prozent(k.quoteOhneNachfassen)}</strong> Auftragsquote
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="klein">
              Diese Gegenüberstellung ist das stärkste Argument im Gespräch mit dem Inhaber – mit echten Zahlen erst nach 2–3 Monaten Betrieb belastbar.
            </p>
          </section>
          <section className="karte">
            <h2 style={{ marginTop: 0 }}>Warum Aufträge verloren gehen</h2>
            {(Object.keys(k.gruende) as Absagegrund[]).map((g) => (
              <div key={g} style={{ marginBottom: 8 }}>
                <div className="klein">
                  {GRUND_TEXT[g]}: {k.gruende[g]}
                </div>
                <div style={{ background: "var(--blau-hell)", borderRadius: 4, height: 10 }}>
                  <div style={{ width: `${(k.gruende[g] / max) * 100}%`, background: "var(--blau)", height: 10, borderRadius: 4 }} />
                </div>
              </div>
            ))}
          </section>
        </div>
        <p className="klein">Offener Auftragswert heute: {euro(k.offenSumme)} in {k.offenAnzahl} Angeboten.</p>
      </main>
    </>
  );
}
