"use client";
import { useMemo, useState } from "react";
import { datenblattAbschnitte, mailEntwurf } from "@/lib/ausgabe";
import { deutsch } from "@/lib/datum";
import { setze } from "@/lib/pfad";
import { fristInfo, pruefeVorgang, zusammenfassung } from "@/lib/pruefung";
import type { Meldung, NatuerlichePerson, Vorgang } from "@/lib/typen";
import { Auswahl, Datum, Haken, Kontext, Mehrzeilig, springeZu, Text, Zahl } from "./felder";
import { ParteiFelder } from "./partei";

const OBJEKTARTEN: [string, string][] = ["ETW", "EFH", "ZFH", "MFH", "Grundstück", "Gewerbe"].map((a) => [a, a]);
const SCHWERE_TEXT = { fehler: "Fehler", warnung: "Prüfen", hinweis: "Hinweis" } as const;

type Reiter = "erfassen" | "datenblatt" | "mail";

function neuePerson(): NatuerlichePerson {
  return {
    art: "person", vorname: "", nachname: "", geburtsdatum: "", anschrift: { strasse: "", plz: "", ort: "" },
    staatsangehoerigkeit: "deutsch", familienstand: "", steuerId: "",
  };
}

export function DatenblattApp({ start, heute, vorgaenge }: { start: Vorgang; heute: string; vorgaenge: { id: string; name: string }[] }) {
  const [v, setV] = useState<Vorgang>(start);
  const [reiter, setReiter] = useState<Reiter>("erfassen");
  const [kopiert, setKopiert] = useState(false);
  const meldungen = useMemo(() => pruefeVorgang(v, heute), [v, heute]);
  const z = zusammenfassung(meldungen);
  const frist = fristInfo(v, heute);
  const mail = useMemo(() => mailEntwurf(v, meldungen), [v, meldungen]);
  const aendern = (pfad: string, wert: unknown) => setV((alt) => setze(alt, pfad, wert));

  const pruefliste = (
    <aside className="pruefliste" aria-label="Prüfergebnis">
      <div className={`status ${z.fehler ? "rot" : z.warnungen ? "gelb" : "gruen"}`}>
        {z.fehler ? `${z.fehler} Fehler` : "Keine Fehler"} · {z.warnungen} zu prüfen · {z.hinweise} Hinweise
      </div>
      {frist.entwurfSpaetestens && (
        <div className="frist-box">
          <strong>Termin {deutsch(v.notar.termin)}</strong>
          <span>
            {frist.verbrauchervertrag
              ? `Verbrauchervertrag: Entwurf bis ${deutsch(frist.entwurfSpaetestens)} an den Käufer${frist.tageBisFrist! < 0 ? " – Frist verstrichen!" : ` (noch ${frist.tageBisFrist} Tage)`}`
              : "Privat an privat: keine gesetzliche Zwei-Wochen-Frist"}
          </span>
        </div>
      )}
      <ul>
        {meldungen.map((m: Meldung, i) => (
          <li key={i} className={m.schwere}>
            <button type="button" onClick={() => { setReiter("erfassen"); setTimeout(() => springeZu(m.feld), 50); }}>
              <span className={`marke ${m.schwere}`}>{SCHWERE_TEXT[m.schwere]}</span> {m.text}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );

  return (
    <Kontext.Provider value={{ daten: v, aendern, meldungen }}>
      <div className="werkzeugleiste">
        <label>
          Vorgang:{" "}
          <select value={v.id} onChange={(e) => (window.location.search = `?vorgang=${e.target.value}`)}>
            {vorgaenge.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        </label>
        <nav className="reiter" role="tablist">
          {(
            [
              ["erfassen", "Erfassen & prüfen"],
              ["datenblatt", "Datenblatt"],
              ["mail", "Mail an Notar"],
            ] as [Reiter, string][]
          ).map(([id, name]) => (
            <button key={id} role="tab" aria-selected={reiter === id} className={reiter === id ? "aktiv" : ""} onClick={() => setReiter(id)} data-screenshot={`reiter-${id}`}>
              {name}
            </button>
          ))}
        </nav>
      </div>

      <div className="layout">
        <div className="hauptbereich">
          {reiter === "erfassen" && (
            <>
              <section className="karte">
                <h2>Objekt und Grundbuch</h2>
                <div className="raster">
                  <Auswahl pfad="objekt.art" label="Objektart" optionen={OBJEKTARTEN} />
                  <Text pfad="objekt.anschrift.strasse" label="Straße, Nr." breit />
                  <Text pfad="objekt.anschrift.plz" label="PLZ" />
                  <Text pfad="objekt.anschrift.ort" label="Ort" />
                  <Text pfad="objekt.amtsgericht" label="Amtsgericht" />
                  <Text pfad="objekt.grundbuchVon" label="Grundbuch von" />
                  <Text pfad="objekt.blatt" label="Blatt" />
                </div>
                {v.objekt.flurstuecke.map((_, i) => (
                  <div className="raster unterteil" key={i}>
                    <Text pfad={`objekt.flurstuecke.${i}.gemarkung`} label={`Flurstück ${i + 1}: Gemarkung`} />
                    <Text pfad={`objekt.flurstuecke.${i}.flur`} label="Flur" />
                    <Text pfad={`objekt.flurstuecke.${i}.flurstueck`} label="Flurstück-Nr." />
                    <Zahl pfad={`objekt.flurstuecke.${i}.groesseQm`} label="Größe" einheit="m²" />
                  </div>
                ))}
                {v.objekt.art === "ETW" && (
                  <div className="raster unterteil">
                    <Text pfad="objekt.miteigentumsanteil" label="Miteigentumsanteil" platzhalter="85,40/1.000" />
                    <Text pfad="objekt.sondereigentumNr" label="Sondereigentum Nr." />
                    <Text pfad="objekt.sondernutzungsrechte" label="Sondernutzungsrechte" breit />
                    <Haken pfad="objekt.verwalterzustimmung" label="Verwalterzustimmung erforderlich (§ 12 WEG)" />
                  </div>
                )}
                <div className="raster unterteil">
                  <Text pfad="objekt.abteilung2" label="Abteilung II (Lasten/Beschränkungen)" breit />
                  {v.objekt.grundschulden.map((_, i) => (
                    <div className="teilgruppe" key={i}>
                      <Text pfad={`objekt.grundschulden.${i}.glaeubiger`} label={`Grundschuld ${i + 1}: Gläubiger`} />
                      <Zahl pfad={`objekt.grundschulden.${i}.betrag`} label="Betrag" einheit="€" />
                      <Haken pfad={`objekt.grundschulden.${i}.loeschen`} label="soll gelöscht werden" />
                    </div>
                  ))}
                  <Haken pfad="objekt.vermietet" label="Objekt ist vermietet" />
                </div>
              </section>

              {v.verkaeufer.map((p, i) => (
                <section className="karte" key={`vk${i}`}>
                  <h2>Verkäufer {i + 1}</h2>
                  <ParteiFelder p={p} pfad={`verkaeufer.${i}`} />
                </section>
              ))}

              {v.kaeufer.map((p, i) => (
                <section className="karte" key={`k${i}`}>
                  <div className="karte-kopf">
                    <h2>Käufer {i + 1}</h2>
                    {v.kaeufer.length > 1 && (
                      <button type="button" className="klein-knopf" onClick={() => setV((alt) => ({ ...alt, kaeufer: alt.kaeufer.filter((_, j) => j !== i), kaeuferAnteile: alt.kaeuferAnteile.filter((_, j) => j !== i) }))}>
                        entfernen
                      </button>
                    )}
                  </div>
                  <ParteiFelder p={p} pfad={`kaeufer.${i}`} />
                  {v.kaeufer.length > 1 && (
                    <div className="raster unterteil">
                      <Text pfad={`kaeuferAnteile.${i}`} label="Erwerbsanteil" platzhalter="1/2" />
                    </div>
                  )}
                </section>
              ))}
              <button
                type="button"
                className="klein-knopf hinzufuegen"
                onClick={() => setV((alt) => ({ ...alt, kaeufer: [...alt.kaeufer, neuePerson()], kaeuferAnteile: [...alt.kaeuferAnteile, ""] }))}
              >
                + weiteren Käufer erfassen
              </button>
              {meldungen.some((m) => m.feld === "kaeuferAnteile") && (
                <p className="feld-meldung fehler">{meldungen.find((m) => m.feld === "kaeuferAnteile")!.text}</p>
              )}

              <section className="karte">
                <h2>Kaufpreis und Abwicklung</h2>
                <div className="raster">
                  <Zahl pfad="kaufpreis" label="Kaufpreis" einheit="€" />
                  <Auswahl pfad="finanzierung.art" label="Finanzierung" optionen={[["bar", "Eigenmittel"], ["darlehen", "Darlehen"]]} />
                  {v.finanzierung.art === "darlehen" && <Text pfad="finanzierung.bank" label="Bank" />}
                  {v.finanzierung.art === "darlehen" && <Haken pfad="finanzierung.bestaetigungLiegtVor" label="Finanzierungsbestätigung liegt vor" />}
                  <Datum pfad="uebergabe" label="Besitzübergang" />
                </div>
                {v.inventar.map((_, i) => (
                  <div className="raster unterteil" key={i}>
                    <Text pfad={`inventar.${i}.bezeichnung`} label={`Inventar ${i + 1}`} />
                    <Zahl pfad={`inventar.${i}.betrag`} label="Wert" einheit="€" />
                  </div>
                ))}
                {meldungen.filter((m) => m.feld === "inventar").map((m, i) => (
                  <p key={i} className="feld-meldung warnung">
                    {m.text}
                  </p>
                ))}
                <button type="button" className="klein-knopf" onClick={() => setV((alt) => ({ ...alt, inventar: [...alt.inventar, { bezeichnung: "", betrag: null }] }))}>
                  + Inventar-Posten
                </button>
                <div className="raster unterteil">
                  <Text pfad="notar.kanzlei" label="Notariat" />
                  <Text pfad="notar.email" label="E-Mail Notariat" />
                  <Datum pfad="notar.termin" label="Wunschtermin Beurkundung" />
                  <Zahl pfad="provision.kaeuferProzent" label="Provision Käufer" einheit="% inkl. MwSt." />
                  <Zahl pfad="provision.verkaeuferProzent" label="Provision Verkäufer" einheit="% inkl. MwSt." />
                  <Mehrzeilig pfad="besonderheiten" label="Besonderheiten für den Vertrag" />
                </div>
                {meldungen.filter((m) => m.feld === "provision").map((m, i) => (
                  <p key={i} className="feld-meldung warnung">
                    {m.text}
                  </p>
                ))}
              </section>
            </>
          )}

          {reiter === "datenblatt" && (
            <section className="karte datenblatt">
              <div className="karte-kopf nicht-drucken">
                <h2>Datenblatt zur Kaufvertragsvorbereitung</h2>
                <button type="button" className="klein-knopf" onClick={() => window.print()}>
                  Drucken / als PDF speichern
                </button>
              </div>
              <h1 className="nur-drucken">Datenblatt zur Kaufvertragsvorbereitung</h1>
              <p className="klein">
                {v.objektNr} · erstellt {deutsch(heute)} von {v.makler.name} · {z.fehler ? `${z.fehler} Fehler offen` : "keine Fehler"}{z.warnungen ? `, ${z.warnungen} Punkt(e) zu prüfen` : ""}
              </p>
              {datenblattAbschnitte(v).map((a) => (
                <div key={a.titel} className="abschnitt">
                  <h3>{a.titel}</h3>
                  <table>
                    <tbody>
                      {a.zeilen.map(([k, w], i) => (
                        <tr key={i}>
                          <th>{k}</th>
                          <td className={w === "–" || w.includes("–,") ? "fehlt" : ""}>{w}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </section>
          )}

          {reiter === "mail" && (
            <section className="karte">
              <div className="karte-kopf">
                <h2>Mail-Entwurf an das Notariat</h2>
                <button
                  type="button"
                  className="klein-knopf"
                  onClick={async () => {
                    await navigator.clipboard.writeText(`${mail.betreff}\n\n${mail.text}`).catch(() => undefined);
                    setKopiert(true);
                    setTimeout(() => setKopiert(false), 2000);
                  }}
                >
                  {kopiert ? "Kopiert ✓" : "Text kopieren"}
                </button>
              </div>
              <dl className="kopfdaten">
                <dt>An</dt>
                <dd>{mail.an || "–"}</dd>
                <dt>Betreff</dt>
                <dd>{mail.betreff}</dd>
              </dl>
              <pre className="mailtext">{mail.text}</pre>
              <p className="klein">Wird nicht versendet. Text kopieren und im eigenen Postfach prüfen und senden. Enthält Personendaten – nur verschlüsselt bzw. über den vom Notar gewünschten Weg übermitteln.</p>
            </section>
          )}
        </div>
        {pruefliste}
      </div>
    </Kontext.Provider>
  );
}
