export type KontaktDaten = {
  name: string;
  email: string;
  firma?: string;
  nachricht: string;
  datenschutz: boolean;
};

export type Fehler = Partial<Record<"name" | "email" | "nachricht" | "datenschutz", string>>;

const EMAIL_MUSTER = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Prüft die Formulareingaben und liefert Fehlermeldungen je Feld (leer = alles gut). */
export function pruefeKontakt(d: KontaktDaten): Fehler {
  const f: Fehler = {};
  if (d.name.trim().length < 2) f.name = "Bitte geben Sie Ihren Namen an.";
  if (!EMAIL_MUSTER.test(d.email.trim())) f.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
  if (d.nachricht.trim().length < 10) f.nachricht = "Bitte beschreiben Sie Ihr Anliegen in ein paar Worten.";
  if (d.nachricht.length > 2000) f.nachricht = "Bitte fassen Sie sich kürzer (max. 2.000 Zeichen).";
  if (!d.datenschutz) f.datenschutz = "Bitte bestätigen Sie die Datenschutzhinweise.";
  return f;
}
