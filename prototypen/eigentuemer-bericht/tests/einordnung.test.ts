import { describe, expect, it } from "vitest";
import { woche } from "@/lib/datum";
import { KiPlatzhalterFormulierer, kiPrompt, regelSaetze } from "@/lib/einordnung";
import { berechneKennzahlen } from "@/lib/kennzahlen";
import { BEISPIEL_AKTIVITAETEN, BEISPIEL_OBJEKTE } from "@/lib/mock-daten";
import type { Kennzahlen } from "@/lib/typen";

const KW49 = woche("2026-12-02");
const k = (id: string) => berechneKennzahlen(BEISPIEL_OBJEKTE.find((o) => o.id === id)!, BEISPIEL_AKTIVITAETEN[id], KW49);

describe("Einordnung (Textbausteine)", () => {
  it("gut laufendes Objekt: Zuwachs, positives Feedback, mehrfaches Bedenken, Angebot, geplante Termine", () => {
    const s = regelSaetze(k("obj-01")).join(" ");
    expect(s).toContain("zugelegt: 6 Anfragen nach 4");
    expect(s).toContain("überwiegend positiv, besonders zu Balkon");
    expect(s).toContain("Mehrfach angesprochen wurde: Hausgeld");
    expect(s).toContain("ein Kaufpreisangebot vor");
    expect(s).toContain("2 Besichtigungen geplant");
  });
  it("schleppendes Objekt: keine Anfragen, Gesprächsvorschlag", () => {
    const s = regelSaetze(k("obj-02")).join(" ");
    expect(s).toContain("keine neuen Anfragen");
    expect(s).toContain("Präsentation und Angebotspreis");
  });
  it("neues Objekt: guter Start", () => {
    expect(regelSaetze(k("obj-03"))[0]).toContain("seit 4 Tagen online");
  });
  it("Einzahl wird richtig gebildet", () => {
    const basis = k("obj-03");
    const eins: Kennzahlen = { ...basis, tageOnline: 30, dieseWoche: { ...basis.dieseWoche, anfragen: 1 }, vorwoche: { ...basis.vorwoche, anfragen: 1 }, geplanteBesichtigungen: 1 };
    const s = regelSaetze(eins).join(" ");
    expect(s).toContain("eine Anfrage");
    expect(s).toContain("ist eine Besichtigung geplant");
  });
  it("höchstens fünf Sätze", () => {
    expect(regelSaetze(k("obj-01")).length).toBeLessThanOrEqual(5);
  });
});

describe("KI-Schnittstelle", () => {
  it("der Prompt enthält keine Namen, Adressen, E-Mails oder Objekttitel", () => {
    const p = kiPrompt(k("obj-01"));
    expect(p).not.toMatch(/@|Mustermann|Winterberg|Südbalkon|Musterstadt/);
    expect(p).toContain('"anfragen":6');
  });
  it("Platzhalter liefert ohne Netzwerk die Textbausteine", async () => {
    expect(await new KiPlatzhalterFormulierer().formuliere(k("obj-02"))).toEqual(regelSaetze(k("obj-02")));
  });
});
