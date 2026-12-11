import Link from "next/link";
import { notFound } from "next/navigation";
import { AmpelPunkt, SchwereMarke } from "@/komponenten/ampel";
import { Kopf } from "@/komponenten/kopf";
import { adapter } from "@/lib/adapter";
import { werteAus } from "@/lib/auswertung";
import { PHASE_NAME, UNTERLAGEN_NAME } from "@/lib/bezeichnungen";
import { deutsch, stichtag, tageZwischen } from "@/lib/datum";
import { fehlendePflichtangaben, pflichtangabenText, rechtsstandFuer } from "@/lib/regeln/pflichtangaben";
import { PFLICHT_UNTERLAGEN } from "@/lib/regeln/unterlagen";
import { BEREICHE } from "@/lib/typen";

export const dynamic = "force-dynamic";

const STATUS_TEXT = { vorhanden: "vorhanden", angefordert: "angefordert", fehlt: "fehlt" } as const;

export default async function ObjektSeite({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const heute = stichtag();
  const crm = adapter();
  const objekt = await crm.holeObjekt(id);
  if (!objekt) notFound();
  const a = werteAus(objekt, heute);
  const ea = objekt.energieausweis;
  const zeigeAnzeigentext = ea && objekt.energieausweisStatus === "liegt_vor";
  const anzeigeVollstaendig = ea ? fehlendePflichtangaben(ea, objekt.gebaeude).length === 0 : false;

  return (
    <>
      <Kopf heute={heute} quelle={crm.name} aktiv="uebersicht" />
      <main className="inhalt">
        <Link href="/" className="zurueck">
          ← Zur Übersicht
        </Link>
        <h1 className="seitentitel">{objekt.titel}</h1>
        <p className="klein">
          {objekt.objektNr} · {objekt.objektart} · {objekt.ort} · Eigentümer: {objekt.eigentuemer} · Betreuer: {objekt.betreuer}
        </p>

        <div className="phasen-leiste">
          <span className="phase-marke">{PHASE_NAME[objekt.phase]}</span>
          {BEREICHE.map((b) => (
            <span key={b.id} className="phase-ampel">
              <AmpelPunkt wert={a.ampeln[b.id]} beschriftung={b.name} />
              <span className="klein">{b.name}</span>
            </span>
          ))}
        </div>

        <section className="abschnitt">
          <h2>Offene Punkte ({a.befunde.length})</h2>
          {a.befunde.length === 0 && <p className="leer">Keine offenen Punkte.</p>}
          <ul className="befunde">
            {a.befunde.map((b, i) => (
              <li key={`${b.regel}-${i}`} className={`befund befund-${b.schwere}`}>
                <div className="befund-kopf">
                  <SchwereMarke schwere={b.schwere} />
                  {b.frist && <span className="klein">Frist: {deutsch(b.frist)}</span>}
                  <span className="regel">{b.regel}</span>
                </div>
                <div className="befund-titel">{b.titel}</div>
                <div className="klein">{b.begruendung}</div>
                <div className="naechster">
                  <strong>Nächster Schritt:</strong> {b.naechsterSchritt}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="zwei-spalten">
          <section className="abschnitt">
            <h2>Unterlagen</h2>
            <ul className="unterlagen">
              {PFLICHT_UNTERLAGEN[objekt.objektart].map((typ) => {
                const u = objekt.unterlagen.find((x) => x.typ === typ);
                const status = u?.status ?? "fehlt";
                return (
                  <li key={typ}>
                    <span className={`status status-${status}`}>{STATUS_TEXT[status]}</span>
                    {UNTERLAGEN_NAME[typ]}
                    {u?.stand && <span className="klein"> · Stand {deutsch(u.stand)}</span>}
                  </li>
                );
              })}
            </ul>
            {objekt.hvAnfragen.length > 0 && (
              <>
                <h3>Nachforderungen bei Hausverwaltungen</h3>
                <ul className="hv">
                  {objekt.hvAnfragen.map((h) => (
                    <li key={h.id}>
                      <strong>{h.verwaltung}</strong>
                      <div className="klein">
                        Angefordert {deutsch(h.angefordertAm)}
                        {h.erinnerungen.map((e) => ` · erinnert ${deutsch(e)}`)}
                        {h.angerufenAm && ` · angerufen ${deutsch(h.angerufenAm)}`}
                        {h.beantwortetAm
                          ? ` · beantwortet ${deutsch(h.beantwortetAm)}`
                          : ` · offen seit ${tageZwischen(h.angefordertAm, heute)} Tagen`}
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section className="abschnitt">
            <h2>Energieausweis und Anzeige</h2>
            {objekt.denkmalschutz && !ea && <p>Baudenkmal – bis 31.12.2026 kein Energieausweis erforderlich.</p>}
            {!objekt.denkmalschutz && !ea && <p>Status: {objekt.energieausweisStatus.replace("_", " ")}</p>}
            {ea && (
              <dl className="daten">
                <dt>Art</dt>
                <dd>{ea.art === "bedarf" ? "Bedarfsausweis" : "Verbrauchsausweis"}</dd>
                <dt>Ausgestellt</dt>
                <dd>
                  {deutsch(ea.ausgestelltAm)}
                  {rechtsstandFuer(ea) === "neu" ? " (neues Recht ab 2027)" : " (Angaben nach altem § 87)"}
                </dd>
                {ea.primaerenergieKwh !== undefined && (
                  <>
                    <dt>Primärenergie</dt>
                    <dd>{ea.primaerenergieKwh} kWh/(m²·a)</dd>
                  </>
                )}
                <dt>Endenergie</dt>
                <dd>
                  {ea.endenergieKwh ?? "–"} kWh/(m²·a)
                  {objekt.gebaeude === "nichtwohn" && ` Wärme, Strom ${ea.endenergieStromKwh ?? "–"}`}
                </dd>
                <dt>Energieträger</dt>
                <dd>{ea.energietraeger || "–"}</dd>
                {(objekt.gebaeude === "wohn" || rechtsstandFuer(ea) === "neu") && (
                  <>
                    <dt>Baujahr / Klasse</dt>
                    <dd>
                      {ea.baujahr ?? "–"} / {ea.effizienzklasse ?? "–"}
                    </dd>
                  </>
                )}
                <dt>Gültig bis</dt>
                <dd>{deutsch(ea.gueltigBis)}</dd>
              </dl>
            )}
            {zeigeAnzeigentext && (
              <div className={`anzeigentext ${anzeigeVollstaendig ? "" : "unvollstaendig"}`}>
                <div className="klein">Pflichtangaben für die Anzeige (§ 87 GModG):</div>
                <p>{pflichtangabenText(ea!, objekt.gebaeude)}</p>
              </div>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
