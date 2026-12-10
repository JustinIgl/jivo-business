import type { Ampel, Schwere } from "@/lib/typen";

const TEXT: Record<Ampel, string> = { rot: "Handeln", gelb: "Prüfen", gruen: "OK", grau: "–" };

export function AmpelPunkt({ wert, beschriftung }: { wert: Ampel; beschriftung?: string }) {
  return (
    <span className={`ampel ampel-${wert}`} title={beschriftung ? `${beschriftung}: ${TEXT[wert]}` : TEXT[wert]}>
      <span className="ampel-punkt" aria-hidden="true" />
      <span className="ampel-text">{TEXT[wert]}</span>
    </span>
  );
}

const SCHWERE_TEXT: Record<Schwere, string> = { rot: "Dringend", gelb: "Bald erledigen", info: "Hinweis" };

export function SchwereMarke({ schwere }: { schwere: Schwere }) {
  return <span className={`marke marke-${schwere}`}>{SCHWERE_TEXT[schwere]}</span>;
}
