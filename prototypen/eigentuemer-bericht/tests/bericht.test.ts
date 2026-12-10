import { describe, expect, it } from "vitest";
import { erzeugeBericht, PLATZHALTER_PERSOENLICH } from "@/lib/bericht";
import { findePersonendaten } from "@/lib/datenschutz";
import { erstelleWochenbericht, MockOnOfficeAdapter } from "@/lib/dienst";
import { BEISPIEL_AKTIVITAETEN, BEISPIEL_OBJEKTE } from "@/lib/mock-daten";

const HEUTE = "2026-12-11";

describe("Bericht", () => {
  it("Betreff, Empfänger und Anrede", async () => {
    const { bericht } = await erstelleWochenbericht(BEISPIEL_OBJEKTE[0], BEISPIEL_AKTIVITAETEN["obj-01"], { heute: HEUTE });
    expect(bericht.betreff).toBe("Wochenbericht KW 49: 3-Zimmer-Wohnung mit Südbalkon");
    expect(bericht.an.email).toBe("eigentuemerin@example.org");
    expect(bericht.text.startsWith("Sehr geehrte Frau Mustermann,")).toBe(true);
    expect(bericht.html).toContain("Sehr geehrte Frau Mustermann,");
  });
  it("Familie und Herr", async () => {
    const r2 = await erstelleWochenbericht(BEISPIEL_OBJEKTE[1], [], { heute: HEUTE });
    const r3 = await erstelleWochenbericht(BEISPIEL_OBJEKTE[2], [], { heute: HEUTE });
    expect(r2.bericht.text).toMatch(/^Sehr geehrter Herr Beispiel,/);
    expect(r3.bericht.text).toMatch(/^Sehr geehrte Familie Testmann,/);
  });
  it("für ALLE Beispielobjekte: keine Interessentendaten, keine internen Notizen, keine Angebotsbeträge", async () => {
    const crm = new MockOnOfficeAdapter();
    for (const o of await crm.listeObjekte()) {
      const akt = await crm.aktivitaeten(o.id);
      const { bericht } = await erstelleWochenbericht(o, akt, { heute: HEUTE });
      const alles = `${bericht.betreff}\n${bericht.text}\n${bericht.html}`;
      expect(findePersonendaten(alles, akt)).toEqual([]);
      expect(alles).not.toContain("275.000");
      expect(bericht.warnungen.some((w) => w.includes("Personendaten"))).toBe(false);
    }
  });
  it("Platzhalter für den persönlichen Satz und Warnung, solange er fehlt", async () => {
    const ohne = await erstelleWochenbericht(BEISPIEL_OBJEKTE[0], BEISPIEL_AKTIVITAETEN["obj-01"], { heute: HEUTE });
    expect(ohne.bericht.text).toContain(PLATZHALTER_PERSOENLICH);
    expect(ohne.bericht.warnungen[0]).toContain("Persönlichen Satz");
    const mit = await erstelleWochenbericht(BEISPIEL_OBJEKTE[0], BEISPIEL_AKTIVITAETEN["obj-01"], {
      heute: HEUTE,
      persoenlicherSatz: "Am Samstag war das Treppenhaus frisch gestrichen.",
    });
    expect(mit.bericht.text).not.toContain(PLATZHALTER_PERSOENLICH);
    expect(mit.bericht.warnungen).toEqual([]);
  });
  it("persönlicher Satz mit Interessentennamen löst eine Warnung aus", async () => {
    const r = await erstelleWochenbericht(BEISPIEL_OBJEKTE[0], BEISPIEL_AKTIVITAETEN["obj-01"], {
      heute: HEUTE,
      persoenlicherSatz: "Herr Winterberg meldet sich noch.",
    });
    expect(r.bericht.warnungen.join(" ")).toContain("Winterberg");
  });
  it("HTML wird maskiert", () => {
    const o = { ...BEISPIEL_OBJEKTE[0], titel: '<script>alert("x")</script>' };
    const b = erzeugeBericht({
      objekt: o,
      kennzahlen: {
        woche: { von: "2026-11-30", bis: "2026-12-06", kw: 49, jahr: 2026 },
        dieseWoche: { anfragen: 0, exposes: 0, besichtigungen: 0, angebote: 0 },
        vorwoche: { anfragen: 0, exposes: 0, besichtigungen: 0, angebote: 0 },
        seitStart: { anfragen: 0, exposes: 0, besichtigungen: 0, angebote: 0 },
        tageOnline: 1,
        kanaele: [],
        feedback: { anzahl: 0, positiv: 0, neutral: 0, negativ: 0, gefallen: [], bedenken: [] },
        geplanteBesichtigungen: 0,
      },
      saetze: ["<b>Test</b>"],
      aktivitaeten: [],
    });
    expect(b.html).not.toContain("<script>");
    expect(b.html).toContain("&lt;b&gt;Test&lt;/b&gt;");
  });
  it("Text-Version enthält die Kennzahlen-Zeilen", async () => {
    const { bericht } = await erstelleWochenbericht(BEISPIEL_OBJEKTE[0], BEISPIEL_AKTIVITAETEN["obj-01"], { heute: HEUTE });
    expect(bericht.text).toContain("• Anfragen: 6 (Vorwoche 4, seit Start 16)");
    expect(bericht.text).toContain("• Angesprochen wurde: Hausgeld, Kein Aufzug");
  });
});

describe("Datenschutz-Prüfung", () => {
  const akt = BEISPIEL_AKTIVITAETEN["obj-01"];
  it("findet vollen Namen, Nachnamen und E-Mail", () => {
    expect(findePersonendaten("Gespräch mit Tom Winterberg", akt)).toContain("Tom Winterberg");
    expect(findePersonendaten("Familie Winterberg", akt)).toContain("Winterberg");
    expect(findePersonendaten("lena.sommerfeld@example.org", akt)).toContain("lena.sommerfeld@example.org");
  });
  it("keine Fehlalarme bei Wortteilen", () => {
    expect(findePersonendaten("Wintersonne und Sommerfest", akt)).toEqual([]);
  });
});
