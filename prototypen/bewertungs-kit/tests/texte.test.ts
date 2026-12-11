import { describe, expect, it } from "vitest";
import { KONFIGURATION as K } from "@/lib/konfiguration";
import { BEISPIEL_ABSCHLUESSE, BEISPIEL_BEWERTUNGEN } from "@/lib/mock-daten";
import { antwortEntwurf, bitteMail } from "@/lib/texte";
import { pruefeAntwort, pruefeBitte } from "@/lib/textpruefung";

describe("Textprüfung Bitte", () => {
  it("eigene Vorlagen sind sauber", () => {
    const a = BEISPIEL_ABSCHLUESSE[0];
    expect(pruefeBitte(bitteMail(a, K).text)).toEqual([]);
    expect(pruefeBitte(bitteMail(a, K, true).text)).toEqual([]);
  });
  it("findet Anreize", () => {
    expect(pruefeBitte("Für jede Bewertung gibt es einen Gutschein. Abmelden jederzeit.").map((b) => b.regel)).toEqual(["Anreiz"]);
    expect(pruefeBitte("Unter allen Bewertern verlosen wir … abmelden").map((b) => b.regel)).toContain("Anreiz");
  });
  it("findet Sternevorgaben und Vorfilterung", () => {
    const r = pruefeBitte("Wenn Sie zufrieden waren, freuen wir uns über 5 Sterne! abmelden").map((b) => b.regel);
    expect(r).toEqual(expect.arrayContaining(["Sternevorgabe", "Vorfilterung"]));
  });
  it("verlangt einen Widerrufshinweis", () => {
    expect(pruefeBitte("Bitte bewerten Sie uns.").map((b) => b.regel)).toEqual(["Widerrufshinweis"]);
  });
});

describe("Bitte-Mail", () => {
  it("enthält Google-Link, Freiwilligkeit und Anrede", () => {
    const m = bitteMail(BEISPIEL_ABSCHLUESSE[1], K);
    expect(m.text).toContain("Guten Tag Herr Muster,");
    expect(m.text).toContain("search.google.com/local/writereview");
    expect(m.text).toContain("freiwillig");
  });
  it("Erinnerung kündigt an, dass es die letzte ist", () => {
    expect(bitteMail(BEISPIEL_ABSCHLUESSE[1], K, true).text).toContain("einzige Erinnerung");
  });
});

describe("Antworten auf Bewertungen", () => {
  it("Ton passt zur Sternezahl", () => {
    const [g5, g3, g1] = BEISPIEL_BEWERTUNGEN;
    expect(antwortEntwurf(g5, K)).toContain("Vielen Dank");
    expect(antwortEntwurf(g3, K)).toContain("ehrliche Rückmeldung");
    expect(antwortEntwurf(g1, K)).toContain("tut uns leid");
  });
  it("eigene Entwürfe nennen keine Details", () => {
    for (const b of BEISPIEL_BEWERTUNGEN) expect(pruefeAntwort(antwortEntwurf(b, K), b.autor)).toEqual([]);
  });
  it("Antwort nur mit Vorname, nie mit Nachname", () => {
    const g = BEISPIEL_BEWERTUNGEN[1];
    expect(antwortEntwurf(g, K)).toContain("Martin");
    expect(antwortEntwurf(g, K)).not.toContain("Beispielmann");
  });
  it("findet Betrag, Adresse, Name, Datum", () => {
    const r = pruefeAntwort("Herr Beispielmann, Ihre Rechnung über 1.234,00 € für die Hauptstraße 5 vom 03.11.2026 ist korrekt.", "Martin Beispielmann").map((b) => b.regel);
    expect(r.sort()).toEqual(["Adresse", "Auftragsdetail", "Betrag", "Name"]);
  });
});
