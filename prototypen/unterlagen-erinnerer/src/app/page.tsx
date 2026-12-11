import Link from "next/link";
import { Kopf } from "@/komponenten/kopf";
import { deutsch, stichtag } from "@/lib/datum";
import { prozent } from "@/lib/geld";
import { KONFIGURATION as K } from "@/lib/konfiguration";
import { BEISPIEL_MANDANTEN as ALLE } from "@/lib/mock-daten";
import { ampel, bereitZurBearbeitung, heuteFaellig, naechsteAktion, offenePositionen, vollstaendigkeit } from "@/lib/regeln";

export const dynamic = "force-dynamic";

const AKTION = { anschreiben: "Anschreiben", erinnerung: "Erinnerung", anruf: "Anruf", bereit: "Bereit" } as const;
const AMPEL_TEXT = { gruen: "vollständig", gelb: "läuft", rot: "kritisch" } as const;

export default function Uebersicht() {
  const heute = stichtag();
  const faellig = heuteFaellig(ALLE, K, heute);
  const bereit = bereitZurBearbeitung(ALLE);
  const kritisch = ALLE.filter((m) => ampel(m, K, heute) === "rot").length;
  return (
    <>
      <Kopf titel="Unterlagen-Erinnerer" unter={`${K.kanzlei} · Einkommensteuer ${K.veranlagungsjahr} · Stand ${deutsch(heute)}`} />
      <main className="inhalt">
        <h1 className="seitentitel">Saison {K.veranlagungsjahr}: {ALLE.length} Mandanten</h1>
        <p className="einleitung">
          Jeder Mandant bekommt seine persönliche Unterlagen-Liste aus dem Vorjahr. Danach erinnert das System in Stufen – freundlich, nur mit dem, was
          wirklich noch fehlt – und meldet, wann ein Anruf nötig ist. Wer vollständig ist, landet automatisch in der Liste „bereit zur Bearbeitung“.
        </p>
        <dl className="zahlen">
          <div>
            <dt>Bereit zur Bearbeitung</dt>
            <dd>{bereit.length}</dd>
          </div>
          <div>
            <dt>Heute zu versenden</dt>
            <dd>{faellig.filter((x) => x.aktion.typ !== "anruf").length}</dd>
          </div>
          <div>
            <dt>Anrufe nötig</dt>
            <dd>{faellig.filter((x) => x.aktion.typ === "anruf").length}</dd>
          </div>
          <div>
            <dt>Kritisch</dt>
            <dd>{kritisch}</dd>
          </div>
        </dl>
        <div className="tabelle-rahmen">
          <table className="tabelle">
            <thead>
              <tr>
                <th>Mandant</th>
                <th>Zuständig</th>
                <th className="rechts">Vollständig</th>
                <th>Fehlt</th>
                <th>Nächster Schritt</th>
              </tr>
            </thead>
            <tbody>
              {ALLE.map((m) => {
                const a = naechsteAktion(m, K);
                const amp = ampel(m, K, heute);
                return (
                  <tr key={m.id}>
                    <td>
                      <span className={`marke ${amp}`} style={{ marginRight: 6 }}>
                        {AMPEL_TEXT[amp]}
                      </span>
                      <Link href={`/mandant/${m.id}`}>{m.name}</Link>
                    </td>
                    <td>{m.sachbearbeiter}</td>
                    <td className="rechts">{prozent(vollstaendigkeit(m))}</td>
                    <td>{offenePositionen(m).length}</td>
                    <td>
                      {a.typ === "bereit" ? (
                        <span className="klein">bereit zur Bearbeitung</span>
                      ) : (
                        <>
                          {a.typ === "erinnerung" ? `Erinnerung ${a.stufe}` : AKTION[a.typ]} am {deutsch(a.faelligAm)}
                          {a.faelligAm <= heute && (
                            <span className="marke blau" style={{ marginLeft: 6 }}>
                              heute
                            </span>
                          )}
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <h2>Bereit zur Bearbeitung (älteste zuerst)</h2>
        <ul className="liste">
          {bereit.map(({ mandant: m, seit }) => (
            <li key={m.id} className="zeile">
              <span>
                <strong>{m.name}</strong> <span className="klein">· vollständig seit {deutsch(seit)} · {m.sachbearbeiter}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="klein">
          Im Echtbetrieb liest Make jeden Morgen die Mandanten-Tabelle (Excel/Google oder Export aus dem Kanzleiprogramm) und legt die Nachrichten als
          Entwürfe im Kanzlei-Postfach an. Durch Make laufen nur Namen der Unterlagen, nie die Unterlagen selbst.
        </p>
      </main>
    </>
  );
}
