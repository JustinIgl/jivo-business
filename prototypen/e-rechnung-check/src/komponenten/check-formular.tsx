"use client";
import { useState } from "react";
import { deutsch } from "@/lib/datum";
import { pruefe, type Antworten } from "@/lib/regeln";

function Auswahl<T extends string>({ label, wert, optionen, setze }: { label: string; wert: T; optionen: [T, string][]; setze: (w: T) => void }) {
  return (
    <label>
      {label}
      <select value={wert} onChange={(e) => setze(e.target.value as T)}>
        {optionen.map(([w, t]) => (
          <option key={w} value={w}>
            {t}
          </option>
        ))}
      </select>
    </label>
  );
}

const FARBE = { hoch: "rot", mittel: "gelb", niedrig: "gruen" } as const;

export function CheckFormular({ heute, start }: { heute: string; start: Antworten }) {
  const [a, setA] = useState<Antworten>(start);
  const set = <K extends keyof Antworten>(k: K) => (w: Antworten[K]) => setA({ ...a, [k]: w });
  const e = pruefe(a, heute);
  return (
    <div className="zwei-spalten">
      <form className="karte formular" onSubmit={(ev) => ev.preventDefault()}>
        <Auswahl label="1. Sind Sie Kleinunternehmer (§ 19 UStG)?" wert={a.kleinunternehmer ? "ja" : "nein"} optionen={[["nein", "nein"], ["ja", "ja"]]} setze={(w) => set("kleinunternehmer")(w === "ja")} />
        <Auswahl label="2. Umsatz im Jahr 2026" wert={a.umsatz2026} optionen={[["bis800", "bis 800.000 €"], ["ueber800", "über 800.000 €"], ["unbekannt", "weiß ich nicht genau"]]} setze={set("umsatz2026")} />
        <Auswahl label="3. Rechnungen an Firmen (B2B)?" wert={a.b2b} optionen={[["keine", "nein, nur Privatkunden"], ["manche", "teils, teils"], ["ueberwiegend", "überwiegend Firmen"]]} setze={set("b2b")} />
        <Auswahl label="4. Aufträge von Behörden / öffentlicher Hand?" wert={a.oeffentlicheAuftraggeber ? "ja" : "nein"} optionen={[["nein", "nein"], ["ja", "ja"]]} setze={(w) => set("oeffentlicheAuftraggeber")(w === "ja")} />
        <Auswahl label="5. Womit schreiben Sie Rechnungen?" wert={a.programm} optionen={[["keins", "Word / Excel / Vorlage"], ["ohne", "Programm, E-Rechnung unklar oder nein"], ["mit", "Programm mit XRechnung/ZUGFeRD"], ["unbekannt", "weiß ich nicht"]]} setze={set("programm")} />
        <Auswahl label="6. Ist der Empfang von E-Rechnungen geregelt?" wert={a.empfangEingerichtet} optionen={[["ja", "ja, feste Adresse + Weiterleitung"], ["nein", "nein"], ["unklar", "unklar"]]} setze={set("empfangEingerichtet")} />
        <Auswahl label="7. Arbeiten Sie mit einem Steuerbüro?" wert={a.steuerbuero ? "ja" : "nein"} optionen={[["ja", "ja"], ["nein", "nein"]]} setze={(w) => set("steuerbuero")(w === "ja")} />
      </form>
      <section className="karte" aria-live="polite">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
          <span className={`marke ${FARBE[e.dringlichkeit]}`}>Dringlichkeit {e.dringlichkeit}</span>
          {e.ausstellenAb && (
            <span className="marke blau">
              Pflicht ab {deutsch(e.ausstellenAb)}
              {e.tageBisStichtag !== null && e.tageBisStichtag > 0 ? ` · noch ${e.tageBisStichtag} Tage` : ""}
            </span>
          )}
        </div>
        <p>{e.ausstellenText}</p>
        <h2>Ihre nächsten Schritte</h2>
        <ol style={{ paddingLeft: 18, margin: 0 }}>
          {e.aufgaben.map((x) => (
            <li key={x.titel} style={{ marginBottom: 8 }}>
              <strong>{x.titel}</strong>
              {x.paket && <span className="marke gruen" style={{ marginLeft: 6 }}>übernehmen wir</span>}
              <div className="klein">{x.warum}</div>
            </li>
          ))}
        </ol>
        {e.hinweise.length > 0 && (
          <ul className="hinweise" style={{ marginTop: 12 }}>
            {e.hinweise.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <p className="klein">Orientierung, keine Steuerberatung. Stand der Regeln: Dezember 2026.</p>
      </section>
    </div>
  );
}
