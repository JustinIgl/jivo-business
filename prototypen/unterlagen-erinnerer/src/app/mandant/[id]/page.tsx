import Link from "next/link";
import { notFound } from "next/navigation";
import { Kopf } from "@/komponenten/kopf";
import { deutsch, stichtag } from "@/lib/datum";
import { prozent } from "@/lib/geld";
import { MERKMAL_TEXT } from "@/lib/katalog";
import { KONFIGURATION as K } from "@/lib/konfiguration";
import { BEISPIEL_MANDANTEN as ALLE } from "@/lib/mock-daten";
import { checkliste, naechsteAktion, vollstaendigkeit } from "@/lib/regeln";
import { nachricht } from "@/lib/texte";

export const dynamic = "force-dynamic";

const STATUS = { offen: ["offen", "gelb"], erhalten: ["erhalten", "gruen"], entfaellt: ["entfällt", "grau"] } as const;

export default async function MandantSeite({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = ALLE.find((x) => x.id === id);
  if (!m) notFound();
  const heute = stichtag();
  const a = naechsteAktion(m, K);
  const n = a.typ === "bereit" ? null : nachricht(m, a, K, heute);
  return (
    <>
      <Kopf titel="Unterlagen-Erinnerer" unter={`${K.kanzlei} · Stand ${deutsch(heute)}`} />
      <main className="inhalt">
        <Link className="zurueck" href="/">
          ← zur Übersicht
        </Link>
        <h1 className="seitentitel">{m.name}</h1>
        <p className="klein" style={{ marginTop: 0 }}>
          {m.merkmale.map((x) => MERKMAL_TEXT[x]).join(" · ")} · {prozent(vollstaendigkeit(m))} vollständig · zuständig {m.sachbearbeiter}
        </p>
        <div className="zwei-spalten">
          <section className="karte">
            <h2 style={{ marginTop: 0 }}>Checkliste {K.veranlagungsjahr}</h2>
            <ul className="liste" style={{ gap: 6 }}>
              {checkliste(m).map((p) => (
                <li key={p.id} style={{ display: "flex", justifyContent: "space-between", gap: 8, borderBottom: "1px solid var(--linie)", paddingBottom: 6 }}>
                  <span>
                    {p.name}
                    {p.hinweis && <div className="klein">{p.hinweis}</div>}
                  </span>
                  {p.elektronisch && p.status === "offen" ? (
                    <span className="marke blau">elektronisch</span>
                  ) : (
                    <span className={`marke ${STATUS[p.status][1]}`}>
                      {STATUS[p.status][0]}
                      {p.datum ? ` ${deutsch(p.datum)}` : ""}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <h2>Verlauf</h2>
            <p className="klein" style={{ margin: 0 }}>
              {m.anschreibenAm ? `Anschreiben ${deutsch(m.anschreibenAm)}` : "noch kein Anschreiben"}
              {m.erinnerungen.map((d, i) => ` · Erinnerung ${i + 1}: ${deutsch(d)}`).join("")}
            </p>
          </section>
          <section className="karte">
            <h2 style={{ marginTop: 0 }}>
              {a.typ === "bereit"
                ? "Vollständig"
                : a.typ === "anruf"
                  ? `Anruf fällig am ${deutsch(a.faelligAm)}`
                  : `${a.typ === "anschreiben" ? "Anschreiben" : `Erinnerung ${a.stufe}`} – fällig am ${deutsch(a.faelligAm)}`}
            </h2>
            {n ? (
              <>
                <p style={{ fontWeight: 600, marginBottom: 6 }}>{n.betreff}</p>
                <pre className="text-ansicht">{n.text}</pre>
              </>
            ) : (
              <p className="ok">Alle Unterlagen sind da – Mandant steht in der Liste „bereit zur Bearbeitung“.</p>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
