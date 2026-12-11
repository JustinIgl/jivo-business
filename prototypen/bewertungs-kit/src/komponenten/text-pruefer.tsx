"use client";
import { useState } from "react";
import { pruefeBitte } from "@/lib/textpruefung";

const BEISPIEL = "Wenn Sie zufrieden waren, freuen wir uns über 5 Sterne bei Google! Als Dankeschön erhalten Sie einen 10-€-Gutschein für die nächste Wartung.";

export function TextPruefer() {
  const [text, setText] = useState(BEISPIEL);
  const befunde = pruefeBitte(text);
  return (
    <div className="zwei-spalten">
      <form className="karte formular" onSubmit={(e) => e.preventDefault()}>
        <label>
          Text der Bewertungsbitte
          <textarea rows={8} value={text} onChange={(e) => setText(e.target.value)} />
        </label>
      </form>
      <section className="karte" aria-live="polite">
        {befunde.length === 0 ? (
          <p className="ok">Keine typischen Fehler gefunden.</p>
        ) : (
          <ul className="hinweise rot">
            {befunde.map((b) => (
              <li key={b.regel}>
                <strong>{b.regel}</strong> („{b.fundstelle}“): {b.erklaerung}
              </li>
            ))}
          </ul>
        )}
        <p className="klein">Hinweis: einfache Musterprüfung, ersetzt keine Rechtsberatung.</p>
      </section>
    </div>
  );
}
