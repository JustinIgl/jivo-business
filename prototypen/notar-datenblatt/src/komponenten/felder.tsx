"use client";
import { createContext, useContext } from "react";
import { lies } from "@/lib/pfad";
import type { Meldung } from "@/lib/typen";

interface FormKontext {
  daten: unknown;
  aendern: (pfad: string, wert: unknown) => void;
  meldungen: Meldung[];
}
export const Kontext = createContext<FormKontext | null>(null);

function useFeld(pfad: string) {
  const k = useContext(Kontext)!;
  const eigene = k.meldungen.filter((m) => m.feld === pfad);
  const schwere = eigene.find((m) => m.schwere === "fehler") ? "fehler" : eigene.find((m) => m.schwere === "warnung") ? "warnung" : undefined;
  return { wert: lies(k.daten, pfad), aendern: (w: unknown) => k.aendern(pfad, w), eigene, schwere };
}

const domId = (pfad: string) => `feld-${pfad.replace(/\./g, "-")}`;

function Rahmen({ pfad, label, breit, children }: { pfad: string; label: string; breit?: boolean; children: React.ReactNode }) {
  const { eigene, schwere } = useFeld(pfad);
  return (
    <div className={`feld ${breit ? "breit" : ""} ${schwere ?? ""}`}>
      <label htmlFor={domId(pfad)}>{label}</label>
      {children}
      {eigene
        .filter((m) => m.schwere !== "hinweis")
        .map((m, i) => (
          <div key={i} className={`feld-meldung ${m.schwere}`}>
            {m.text}
          </div>
        ))}
    </div>
  );
}

export function Text({ pfad, label, breit, platzhalter }: { pfad: string; label: string; breit?: boolean; platzhalter?: string }) {
  const { wert, aendern } = useFeld(pfad);
  return (
    <Rahmen pfad={pfad} label={label} breit={breit}>
      <input id={domId(pfad)} value={(wert as string) ?? ""} placeholder={platzhalter} onChange={(e) => aendern(e.target.value)} />
    </Rahmen>
  );
}

export function Datum({ pfad, label }: { pfad: string; label: string }) {
  const { wert, aendern } = useFeld(pfad);
  return (
    <Rahmen pfad={pfad} label={label}>
      <input id={domId(pfad)} type="date" value={(wert as string) ?? ""} onChange={(e) => aendern(e.target.value)} />
    </Rahmen>
  );
}

export function Zahl({ pfad, label, einheit }: { pfad: string; label: string; einheit?: string }) {
  const { wert, aendern } = useFeld(pfad);
  return (
    <Rahmen pfad={pfad} label={einheit ? `${label} (${einheit})` : label}>
      <input
        id={domId(pfad)}
        type="number"
        inputMode="decimal"
        step="any"
        value={wert === null || wert === undefined ? "" : String(wert)}
        onChange={(e) => aendern(e.target.value === "" ? null : Number(e.target.value))}
      />
    </Rahmen>
  );
}

export function Auswahl({ pfad, label, optionen }: { pfad: string; label: string; optionen: [string, string][] }) {
  const { wert, aendern } = useFeld(pfad);
  return (
    <Rahmen pfad={pfad} label={label}>
      <select id={domId(pfad)} value={(wert as string) ?? ""} onChange={(e) => aendern(e.target.value)}>
        {optionen.map(([w, t]) => (
          <option key={w} value={w}>
            {t}
          </option>
        ))}
      </select>
    </Rahmen>
  );
}

export function Haken({ pfad, label }: { pfad: string; label: string }) {
  const { wert, aendern, schwere } = useFeld(pfad);
  return (
    <div className={`feld haken ${schwere ?? ""}`}>
      <label>
        <input id={domId(pfad)} type="checkbox" checked={Boolean(wert)} onChange={(e) => aendern(e.target.checked)} /> {label}
      </label>
    </div>
  );
}

export function Mehrzeilig({ pfad, label }: { pfad: string; label: string }) {
  const { wert, aendern } = useFeld(pfad);
  return (
    <Rahmen pfad={pfad} label={label} breit>
      <textarea id={domId(pfad)} rows={3} value={(wert as string) ?? ""} onChange={(e) => aendern(e.target.value)} />
    </Rahmen>
  );
}

export function springeZu(feld: string) {
  let pfad = feld;
  while (pfad) {
    const el = document.getElementById(domId(pfad));
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      (el as HTMLInputElement).focus({ preventScroll: true });
      return;
    }
    pfad = pfad.split(".").slice(0, -1).join(".");
  }
}
