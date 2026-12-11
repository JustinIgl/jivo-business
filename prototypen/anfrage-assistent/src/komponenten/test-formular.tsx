"use client";
import { useMemo, useState } from "react";
import { KATEGORIE_FARBE, KATEGORIE_TEXT, bewerteAnfrage } from "@/lib/bewertung";
import { BETRIEBE } from "@/lib/konfiguration";
import type { Anfrage, Wunschzeitraum } from "@/lib/typen";

export function TestFormular({ heute }: { heute: string }) {
  const [schluessel, setSchluessel] = useState("handwerk");
  const betrieb = BETRIEBE.find((b) => b.schluessel === schluessel)!;
  const [leistung, setLeistung] = useState(betrieb.leistungen[0].id);
  const [name, setName] = useState("Erika Beispiel");
  const [email, setEmail] = useState("erika@example.org");
  const [plz, setPlz] = useState("70173");
  const [beschreibung, setBeschreibung] = useState("Unsere Heizung ist alt und soll ersetzt werden.");
  const [fotos, setFotos] = useState(0);
  const [wunsch, setWunsch] = useState<Wunschzeitraum>("bald");
  const [angaben, setAngaben] = useState<Record<string, string>>({});

  const l = betrieb.leistungen.find((x) => x.id === leistung) ?? betrieb.leistungen[0];
  const anfrage: Anfrage = { id: "test", eingang: `${heute}T09:00`, quelle: "webseite", name, email, plz, leistung: l.id, beschreibung, angaben, fotos, wunsch };
  const e = useMemo(() => bewerteAnfrage(anfrage, betrieb, heute), [JSON.stringify(anfrage), schluessel, heute]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="zwei-spalten">
      <form className="karte formular" onSubmit={(ev) => ev.preventDefault()}>
        <label>
          Betrieb (Konfiguration)
          <select
            value={schluessel}
            onChange={(ev) => {
              const neu = BETRIEBE.find((b) => b.schluessel === ev.target.value)!;
              setSchluessel(neu.schluessel);
              setLeistung(neu.leistungen[0].id);
              setAngaben({});
            }}
          >
            {BETRIEBE.map((b) => (
              <option key={b.schluessel} value={b.schluessel}>
                {b.name} ({b.branche})
              </option>
            ))}
          </select>
        </label>
        <label>
          Leistung
          <select value={l.id} onChange={(ev) => setLeistung(ev.target.value)}>
            {betrieb.leistungen.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        </label>
        <div className="reihe">
          <label>
            Name
            <input value={name} onChange={(ev) => setName(ev.target.value)} />
          </label>
          <label>
            E-Mail
            <input value={email} onChange={(ev) => setEmail(ev.target.value)} />
          </label>
        </div>
        <div className="reihe">
          <label>
            PLZ
            <input value={plz} inputMode="numeric" onChange={(ev) => setPlz(ev.target.value)} />
          </label>
          <label>
            Wann?
            <select value={wunsch} onChange={(ev) => setWunsch(ev.target.value as Wunschzeitraum)}>
              <option value="sofort">so schnell wie möglich</option>
              <option value="bald">in den nächsten 3 Monaten</option>
              <option value="spaeter">später</option>
              <option value="unklar">weiß noch nicht</option>
            </select>
          </label>
        </div>
        {l.pflichtfragen.map((f) => (
          <label key={f.id}>
            {f.text}
            <input value={angaben[f.id] ?? ""} onChange={(ev) => setAngaben({ ...angaben, [f.id]: ev.target.value })} />
          </label>
        ))}
        <label>
          Beschreibung
          <textarea rows={3} value={beschreibung} onChange={(ev) => setBeschreibung(ev.target.value)} />
        </label>
        <label>
          Anzahl Fotos
          <input type="number" min={0} value={fotos} onChange={(ev) => setFotos(Math.max(0, Number(ev.target.value)))} />
        </label>
      </form>
      <section className="karte" aria-live="polite">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
          <span className={`marke ${KATEGORIE_FARBE[e.kategorie]}`}>{KATEGORIE_TEXT[e.kategorie]}</span>
          <span className="marke blau">Priorität {e.prioritaet}</span>
        </div>
        <ul className="klein" style={{ paddingLeft: 18 }}>
          {e.gruende.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
        {e.antwort && (
          <>
            <p style={{ fontWeight: 600, marginBottom: 6 }}>{e.antwort.betreff}</p>
            <pre className="text-ansicht">{e.antwort.text}</pre>
          </>
        )}
      </section>
    </div>
  );
}
