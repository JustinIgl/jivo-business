import { describe, expect, it } from "vitest";
import { datenblattAbschnitte, mailEntwurf } from "@/lib/ausgabe";
import { BEISPIEL_VORGAENGE } from "@/lib/mock-daten";
import { pruefeVorgang } from "@/lib/pruefung";

const [v1, v2] = BEISPIEL_VORGAENGE;

describe("Datenblatt", () => {
  it("enthält Objekt, alle Parteien und Abwicklung", () => {
    const titel = datenblattAbschnitte(v1).map((a) => a.titel);
    expect(titel).toEqual(["Objekt und Grundbuch", "Verkäufer 1: Erika Beispiel", "Käufer 1: Max Muster", "Käufer 2: Mia Muster", "Kaufpreis und Abwicklung"]);
  });
  it("ETW-Felder, Grundbuch und Inventar-Summe", () => {
    const alle = Object.fromEntries(datenblattAbschnitte(v1).flatMap((a) => a.zeilen));
    expect(alle["Miteigentumsanteil"]).toBe("85,40/1.000");
    expect(alle["Grundbuch"]).toBe("Amtsgericht Musterstadt, Grundbuch von Beispielhausen, Blatt 4711");
    expect(alle["Kaufpreis"]).toBe("349.000 €");
    expect(alle["Davon Inventar"]).toContain("Summe 9.000 €");
    expect(alle["Verbrauchervertrag"]).toContain("nein");
  });
  it("fehlende Werte werden als Strich gezeigt, nicht als 'undefined'", () => {
    const text = JSON.stringify(datenblattAbschnitte(v2));
    expect(text).not.toMatch(/undefined|null|NaN/);
    expect(text).toContain("Grundbuch von –");
  });
  it("Unternehmen mit Register und Vertreter", () => {
    const a = datenblattAbschnitte(v2).find((x) => x.titel.startsWith("Verkäufer 1"))!;
    expect(Object.fromEntries(a.zeilen)["Vertreten durch"]).toContain("Geschäftsführer");
  });
});

describe("Mail-Entwurf", () => {
  it("Empfänger ist das (erfundene) Notariat, Betreff nennt Objekt und Ort", () => {
    const m = mailEntwurf(v1, pruefeVorgang(v1, "2026-12-11"));
    expect(m.an).toBe("notariat@example.org");
    expect(m.betreff).toContain("4-Zimmer-Wohnung mit Tiefgarage, Beispielhausen");
    expect(m.text).toContain("Beurkundungstermin ist der 14.01.2027");
  });
  it("listet offene Punkte (ohne reine Hinweise) am Ende", () => {
    const m = mailEntwurf(v1, pruefeVorgang(v1, "2026-12-11"));
    expect(m.text).toContain("Noch offen");
    expect(m.text).toContain("Steuer-ID fehlt");
    expect(m.text).not.toContain("§ 1365"); // Hinweis, nicht offen
  });
});

describe("Zahlenformat", () => {
  it("Prozent und Euro im deutschen Format", () => {
    const alle = Object.fromEntries(datenblattAbschnitte(v1).flatMap((a) => a.zeilen));
    expect(alle["Maklerprovision"]).toBe("Käufer 3,57 %, Verkäufer 3,57 % (jeweils inkl. MwSt.)");
  });
});
