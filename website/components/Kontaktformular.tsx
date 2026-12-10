"use client";

import { useState, type FormEvent } from "react";
import { kontakt } from "@/lib/inhalte";
import { pruefeKontakt, type KontaktDaten, type Fehler } from "@/lib/kontakt";

// Platzhalter-Formular: prüft die Eingaben, SENDET ABER NICHTS.
// Es gibt bewusst keinen fetch-Aufruf und keine action-URL.
export default function Kontaktformular() {
  const [fehler, setFehler] = useState<Fehler>({});
  const [ergebnis, setErgebnis] = useState<"" | "platzhalter">("");

  function absenden(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const daten: KontaktDaten = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      firma: String(form.get("firma") ?? ""),
      nachricht: String(form.get("nachricht") ?? ""),
      datenschutz: form.get("datenschutz") === "on",
    };
    const f = pruefeKontakt(daten);
    setFehler(f);
    setErgebnis(Object.keys(f).length === 0 ? "platzhalter" : "");
  }

  return (
    <form className="formular" onSubmit={absenden} noValidate aria-label="Kontaktformular">
      <p className="formular-hinweis" role="note">
        {kontakt.formularHinweis}
      </p>

      <div className="feld">
        <label htmlFor="name">Name *</label>
        <input id="name" name="name" autoComplete="name" aria-invalid={!!fehler.name} />
        {fehler.name && <span className="feld-fehler">{fehler.name}</span>}
      </div>

      <div className="feld">
        <label htmlFor="email">E-Mail *</label>
        <input id="email" name="email" type="email" autoComplete="email" aria-invalid={!!fehler.email} />
        {fehler.email && <span className="feld-fehler">{fehler.email}</span>}
      </div>

      <div className="feld">
        <label htmlFor="firma">Firma (optional)</label>
        <input id="firma" name="firma" autoComplete="organization" />
      </div>

      <div className="feld">
        <label htmlFor="nachricht">Wo hakt es? *</label>
        <textarea id="nachricht" name="nachricht" rows={5} aria-invalid={!!fehler.nachricht} />
        {fehler.nachricht && <span className="feld-fehler">{fehler.nachricht}</span>}
      </div>

      <div className="feld feld-check">
        <input id="datenschutz" name="datenschutz" type="checkbox" aria-invalid={!!fehler.datenschutz} />
        <label htmlFor="datenschutz">
          Ich habe die <a href="/datenschutz/">Datenschutzhinweise</a> gelesen. *
        </label>
      </div>
      {fehler.datenschutz && <span className="feld-fehler">{fehler.datenschutz}</span>}

      <p className="klein">{kontakt.datenHinweis}</p>

      <button type="submit" className="knopf knopf-primaer">
        Anfrage prüfen
      </button>

      {ergebnis === "platzhalter" && (
        <p className="formular-erfolg" role="status">
          Eingaben vollständig. Hinweis: Dies ist ein Platzhalter – es wurde nichts gesendet.
        </p>
      )}
    </form>
  );
}
