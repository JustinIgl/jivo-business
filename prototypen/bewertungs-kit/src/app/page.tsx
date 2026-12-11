import { Kopf } from "@/komponenten/kopf";
import { NAV } from "@/komponenten/navigation";
import { deutsch, stichtag } from "@/lib/datum";
import { prozent } from "@/lib/geld";
import { KONFIGURATION as K } from "@/lib/konfiguration";
import { BEISPIEL_ABSCHLUESSE as ALLE } from "@/lib/mock-daten";
import { faellig, kennzahlen, naechsteAktion } from "@/lib/regeln";
import { bitteMail } from "@/lib/texte";

export const dynamic = "force-dynamic";

const TYP = { mail: ["Bitte per Mail", "gruen"], erinnerung: ["Einzige Erinnerung", "blau"], persoenlich: ["Persönlich + QR-Karte", "gelb"], keine: ["nichts tun", "grau"] } as const;

export default function Heute() {
  const heute = stichtag();
  const liste = faellig(ALLE, K, heute);
  const k = kennzahlen(ALLE);
  return (
    <>
      <Kopf titel="Bewertungs-Kit" unter={`${K.betrieb} · Stand ${deutsch(heute)}`} nav={NAV} />
      <main className="inhalt">
        <h1 className="seitentitel">Heute: {liste.length} Bewertungsbitten</h1>
        <p className="einleitung">
          Mehr Google-Bewertungen, ohne Abmahnrisiko: Per Mail wird nur gefragt, wer eingewilligt hat. Alle anderen bekommen bei der Abnahme die QR-Karte.
          Höchstens eine Erinnerung, keine Anreize, alle Kunden werden gleich gefragt.
        </p>
        <dl className="zahlen">
          <div>
            <dt>Abschlüsse</dt>
            <dd>{k.abschluesse}</dd>
          </div>
          <div>
            <dt>Mit Einwilligung</dt>
            <dd>{prozent(k.einwilligungsquote)}</dd>
          </div>
          <div>
            <dt>Gefragt</dt>
            <dd>{k.gefragt}</dd>
          </div>
          <div>
            <dt>Bewertungen</dt>
            <dd>{k.bewertet}</dd>
          </div>
        </dl>
        <ul className="liste">
          {liste.map(({ abschluss: a, aktion }) => {
            const mail = aktion.typ === "mail" || aktion.typ === "erinnerung" ? bitteMail(a, K, aktion.typ === "erinnerung") : null;
            return (
              <li key={a.id} className="karte" style={{ marginBottom: 0 }}>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 4 }}>
                  <span className={`marke ${TYP[aktion.typ][1]}`}>{TYP[aktion.typ][0]}</span>
                </div>
                <div className="zeile-titel">
                  {a.kunde.name} · {a.leistung}
                </div>
                <div className="klein">
                  Abschluss {deutsch(a.abgeschlossenAm)} · {aktion.grund}
                  {a.einwilligung ? ` · Einwilligung ${deutsch(a.einwilligung.erteiltAm)} (${a.einwilligung.quelle})` : ""}
                </div>
                {mail && (
                  <details style={{ marginTop: 8 }}>
                    <summary className="klein">Mail-Entwurf ansehen</summary>
                    <p style={{ fontWeight: 600, marginBottom: 6 }}>{mail.betreff}</p>
                    <pre className="text-ansicht">{mail.text}</pre>
                  </details>
                )}
              </li>
            );
          })}
        </ul>
        <h2>Alle Abschlüsse</h2>
        <div className="tabelle-rahmen">
          <table className="tabelle">
            <thead>
              <tr>
                <th>Kunde</th>
                <th>Leistung</th>
                <th>Abschluss</th>
                <th>Einwilligung</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {ALLE.map((a) => {
                const x = naechsteAktion(a, ALLE, K, heute);
                return (
                  <tr key={a.id}>
                    <td>{a.kunde.name}</td>
                    <td>{a.leistung}</td>
                    <td>{deutsch(a.abgeschlossenAm)}</td>
                    <td>{a.widerrufenAm ? "widerrufen" : a.einwilligung ? "ja" : "nein"}</td>
                    <td>
                      <span className={`marke ${TYP[x.typ][1]}`}>{x.typ === "mail" || x.typ === "erinnerung" ? `${TYP[x.typ][0]} am ${deutsch(x.faelligAm)}` : TYP[x.typ][0]}</span>
                      <div className="klein">{x.grund}</div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
