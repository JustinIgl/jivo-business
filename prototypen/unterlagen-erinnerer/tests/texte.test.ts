import { describe, expect, it } from "vitest";
import { KONFIGURATION as K } from "@/lib/konfiguration";
import { BEISPIEL_MANDANTEN as ALLE } from "@/lib/mock-daten";
import { naechsteAktion } from "@/lib/regeln";
import { nachricht } from "@/lib/texte";
import { deutsch, plusTage, tageZwischen } from "@/lib/datum";

const HEUTE = "2027-02-15";
const fuer = (id: string) => {
  const m = ALLE.find((x) => x.id === id)!;
  const a = naechsteAktion(m, K);
  if (a.typ === "bereit") throw new Error("bereit");
  return nachricht(m, a, K, HEUTE);
};

describe("Nachrichten", () => {
  it("Anschreiben listet persönliche Unterlagen und den elektronischen Hinweis", () => {
    const n = fuer("m-05");
    expect(n.betreff).toContain("2026");
    expect(n.text).toContain("Guten Tag Frau Fiktiv,");
    expect(n.text).toContain("- Spendenquittungen");
    expect(n.text).toContain("Lohnsteuerbescheinigung – diese Daten liegen uns elektronisch vor");
    expect(n.text).not.toMatch(/^- Lohnsteuerbescheinigung/m);
  });
  it("Erinnerung bedankt sich und nennt nur das Fehlende", () => {
    const n = fuer("m-02");
    expect(n.text).toContain("3 von 9 Unterlagen haben wir schon");
    expect(n.text).toContain("- Grundsteuerbescheid");
    expect(n.text).not.toContain("- Aufstellung der Mieteinnahmen");
    expect(n.text).not.toContain("\n\n\n");
  });
  it("letzte Erinnerung nennt die Planfrist", () => {
    const m = { ...ALLE.find((x) => x.id === "m-03")! };
    const n = nachricht(m, { typ: "erinnerung", stufe: 2, faelligAm: HEUTE }, K, HEUTE);
    expect(n.text).toContain("30.04.2027");
  });
  it("Anruf ist eine interne Notiz mit Verlauf", () => {
    const n = fuer("m-04");
    expect(n.art).toBe("anruf");
    expect(n.text).toContain("26.01.2027");
    expect(n.text).toContain("Einnahmen und Ausgaben");
  });
  it("keine Beträge in Nachrichten", () => {
    for (const id of ["m-02", "m-04", "m-05"]) expect(fuer(id).text).not.toMatch(/\d+,\d{2}\s*€/);
  });
});

describe("Datum", () => {
  it("rechnet über den Jahreswechsel", () => {
    expect(plusTage("2026-12-15", 56)).toBe("2027-02-09");
    expect(tageZwischen("2027-02-15", "2027-04-30")).toBe(74);
    expect(deutsch("2027-02-05")).toBe("05.02.2027");
  });
});
