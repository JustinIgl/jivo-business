import type { Metadata } from "next";
import { rechtlicherHinweis } from "@/lib/inhalte";

export const metadata: Metadata = { title: "Impressum – Jivo Automation" };

export default function Impressum() {
  return (
    <section className="abschnitt">
      <div className="container text-seite">
        <h1>Impressum</h1>
        <p className="warnung" role="alert">
          <strong>{rechtlicherHinweis}</strong> Diese Seite ist eine Gliederung ohne echte Angaben.
        </p>
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          [Vorname Nachname]
          <br />
          [Firmenbezeichnung, falls vorhanden]
          <br />
          [Straße Hausnummer – ladungsfähige Anschrift, kein Postfach]
          <br />
          [PLZ Ort]
        </p>
        <h2>Kontakt</h2>
        <p>
          Telefon: [Telefonnummer]
          <br />
          E-Mail: [E-Mail-Adresse]
        </p>
        <h2>Umsatzsteuer</h2>
        <p>[Umsatzsteuer-Identifikationsnummer bzw. Wirtschafts-Identifikationsnummer, falls vorhanden]</p>
        <h2>Verbraucherstreitbeilegung</h2>
        <p>[Hinweis gemäß VSBG prüfen lassen. Keinen Link auf die eingestellte EU-OS-Plattform setzen.]</p>
        <h2>Offene Punkte vor Veröffentlichung</h2>
        <ul>
          <li>Welche Adresse wird angegeben (Privatadresse vermeiden – z. B. Geschäftsadresse-Dienst prüfen)?</li>
          <li>Gewerbeanmeldung und steuerliche Erfassung abgeschlossen?</li>
          <li>Text von Fachperson oder geprüftem Generator erstellen lassen.</li>
        </ul>
      </div>
    </section>
  );
}
