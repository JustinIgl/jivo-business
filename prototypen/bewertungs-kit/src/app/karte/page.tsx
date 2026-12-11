import QRCode from "qrcode";
import { Kopf } from "@/komponenten/kopf";
import { NAV } from "@/komponenten/navigation";
import { KONFIGURATION as K, bewertungsLink } from "@/lib/konfiguration";

export default async function Karte() {
  const link = bewertungsLink(K.placeId);
  const svg = await QRCode.toString(link, { type: "svg", margin: 1, errorCorrectionLevel: "M" });
  return (
    <>
      <Kopf titel="Bewertungs-Kit" unter="QR-Karte zum Ausdrucken (A6, 2 pro Seite)" nav={NAV} />
      <main className="inhalt">
        <p className="einleitung nicht-drucken">
          Für alle Kunden ohne Mail-Einwilligung: Karte bei der Abnahme übergeben und persönlich fragen. Drucken über den Browser (Strg+P).
        </p>
        <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          {[0, 1].map((i) => (
            <section key={i} className="karte" style={{ border: "1px dashed var(--linie)", textAlign: "center", padding: 24 }}>
              <div style={{ fontSize: 13, color: "var(--grau)", letterSpacing: "0.05em", textTransform: "uppercase" }}>{K.betrieb}</div>
              <h2 style={{ fontSize: 22, margin: "8px 0" }}>Wie war unsere Arbeit?</h2>
              <p style={{ margin: "0 0 12px" }}>Ihre ehrliche Meinung hilft anderen bei der Entscheidung – und uns, besser zu werden.</p>
              <div style={{ width: 170, margin: "0 auto" }} dangerouslySetInnerHTML={{ __html: svg }} />
              <p className="klein" style={{ marginBottom: 0 }}>Code mit der Handykamera scannen → Bewertung bei Google. Dauert 2 Minuten. Danke!</p>
            </section>
          ))}
        </div>
        <p className="klein nicht-drucken" style={{ marginTop: 12 }}>
          Link: <code>{link}</code> (Platzhalter – im Echtbetrieb die Place ID des Unternehmensprofils eintragen)
        </p>
      </main>
    </>
  );
}
