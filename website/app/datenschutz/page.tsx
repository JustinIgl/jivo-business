import type { Metadata } from "next";
import { rechtlicherHinweis } from "@/lib/inhalte";

export const metadata: Metadata = { title: "Datenschutz – Jivo Automation" };

export default function Datenschutz() {
  return (
    <section className="abschnitt">
      <div className="container text-seite">
        <h1>Datenschutzerklärung</h1>
        <p className="warnung" role="alert">
          <strong>{rechtlicherHinweis}</strong> Die folgende Gliederung ist kein fertiger Rechtstext.
        </p>
        <h2>1. Verantwortlicher</h2>
        <p>[Name und Anschrift wie im Impressum]</p>
        <h2>2. Hosting</h2>
        <p>[Anbieter, Serverstandort, Auftragsverarbeitungsvertrag – erst nach Wahl des Hostings ausfüllen]</p>
        <h2>3. Server-Logdateien</h2>
        <p>[Welche Daten der Hoster speichert und wie lange]</p>
        <h2>4. Kontaktformular und E-Mail</h2>
        <p>
          [Zweck: Beantwortung der Anfrage; Rechtsgrundlage; Speicherdauer; Versandweg des Formulars. Das Formular
          auf dieser Seite sendet derzeit nichts.]
        </p>
        <h2>5. Cookies und Analyse</h2>
        <p>[Diese Seite setzt derzeit keine Cookies und kein Tracking ein. Bei Änderungen anpassen.]</p>
        <h2>6. Schriftarten und externe Inhalte</h2>
        <p>[Die Seite lädt keine externen Schriftarten oder Inhalte. Bei Änderungen anpassen.]</p>
        <h2>7. Ihre Rechte</h2>
        <p>[Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch, Datenübertragbarkeit, Beschwerderecht bei der Aufsichtsbehörde]</p>
      </div>
    </section>
  );
}
