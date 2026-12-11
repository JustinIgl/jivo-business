import { Kopf } from "@/komponenten/kopf";
import { NAV } from "@/komponenten/navigation";
import { deutsch, stichtag } from "@/lib/datum";
import { KONFIGURATION as K } from "@/lib/konfiguration";
import { BEISPIEL_BEWERTUNGEN } from "@/lib/mock-daten";
import { antwortEntwurf } from "@/lib/texte";
import { pruefeAntwort } from "@/lib/textpruefung";

export const dynamic = "force-dynamic";

export default function Antworten() {
  const heute = stichtag();
  return (
    <>
      <Kopf titel="Bewertungs-Kit" unter={`${K.betrieb} · Stand ${deutsch(heute)}`} nav={NAV} />
      <main className="inhalt">
        <h1 className="seitentitel">Antwort-Entwürfe auf neue Bewertungen</h1>
        <p className="einleitung">
          Jede neue Bewertung bekommt einen passenden Entwurf – auch die kritischen. Die Prüfung verhindert, dass Namen, Beträge, Adressen oder Termine
          öffentlich genannt werden. Veröffentlicht wird erst nach Freigabe.
        </p>
        <ul className="liste">
          {BEISPIEL_BEWERTUNGEN.map((b) => {
            const text = antwortEntwurf(b, K);
            const befunde = pruefeAntwort(text, b.autor);
            return (
              <li key={b.id} className="karte" style={{ marginBottom: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                  <strong aria-label={`${b.sterne} von 5 Sternen`} style={{ color: b.sterne >= 4 ? "var(--gruen)" : b.sterne === 3 ? "var(--gelb)" : "var(--rot)" }}>
                    {"★".repeat(b.sterne)}
                    {"☆".repeat(5 - b.sterne)}
                  </strong>
                  <span className="klein">
                    {b.autor} · {deutsch(b.datum)}
                  </span>
                </div>
                <p style={{ margin: "6px 0 10px" }}>„{b.text}“</p>
                <pre className="text-ansicht">{text}</pre>
                {befunde.length === 0 ? (
                  <p className="ok" style={{ margin: "8px 0 0" }}>
                    Prüfung: keine Personen- oder Auftragsdetails.
                  </p>
                ) : (
                  <ul className="hinweise rot">
                    {befunde.map((x) => (
                      <li key={x.regel}>{x.erklaerung}</li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </main>
    </>
  );
}
