import { describe, expect, it } from "vitest";
import { BEISPIEL_VORGAENGE } from "@/lib/mock-daten";
import { alterAm, fristInfo, istVerbrauchervertrag, parseBruch, pruefeVorgang, zusammenfassung } from "@/lib/pruefung";
import type { NatuerlichePerson, Vorgang } from "@/lib/typen";

const HEUTE = "2026-12-11";
const kopie = (id: string): Vorgang => structuredClone(BEISPIEL_VORGAENGE.find((v) => v.id === id)!);
const regeln = (v: Vorgang) => pruefeVorgang(v, HEUTE).map((m) => `${m.schwere}:${m.regel}:${m.feld}`);

describe("Hilfsfunktionen", () => {
  it("liest Brüche im deutschen Format", () => {
    expect(parseBruch("1/2")).toBe(0.5);
    expect(parseBruch("85,40/1.000")).toBeCloseTo(0.0854);
    expect(parseBruch(" 1 / 1 ")).toBe(1);
    expect(parseBruch("1/0")).toBeNull();
    expect(parseBruch("halb")).toBeNull();
    expect(parseBruch("85.40/1000")).toBeNull(); // Punkt als Dezimaltrenner ist mehrdeutig
  });
  it("berechnet das Alter taggenau, auch für den 29. Februar", () => {
    expect(alterAm("2009-08-30", "2026-12-20")).toBe(17);
    expect(alterAm("2008-12-20", "2026-12-20")).toBe(18);
    expect(alterAm("2008-12-21", "2026-12-20")).toBe(17);
    expect(alterAm("1992-02-29", "2027-02-28")).toBe(34);
    expect(alterAm("1992-02-29", "2027-03-01")).toBe(35);
  });
  it("erkennt Verbraucherverträge", () => {
    expect(istVerbrauchervertrag(kopie("v-01"))).toBe(false);
    expect(istVerbrauchervertrag(kopie("v-02"))).toBe(true);
  });
  it("berechnet die Zwei-Wochen-Frist", () => {
    expect(fristInfo(kopie("v-02"), HEUTE)).toEqual({ verbrauchervertrag: true, entwurfSpaetestens: "2026-12-06", tageBisFrist: -5 });
  });
});

describe("Vorgang v-01 (fast vollständig)", () => {
  const m = pruefeVorgang(kopie("v-01"), HEUTE);
  it("hat keine Fehler", () => {
    expect(m.filter((x) => x.schwere === "fehler")).toEqual([]);
  });
  it("meldet die fehlende Steuer-ID der zweiten Käuferin als Warnung", () => {
    expect(m).toContainEqual(expect.objectContaining({ feld: "kaeufer.1.steuerId", schwere: "warnung", regel: "STEUERID" }));
  });
  it("gibt Hinweise zu Ehegattenzustimmung und Verwalterzustimmung", () => {
    const r = m.map((x) => x.regel);
    expect(r).toContain("EHEGATTE");
    expect(r).toContain("VERWALTER");
  });
  it("keine Zwei-Wochen-Meldung bei privat an privat", () => {
    expect(m.some((x) => x.regel === "FRIST14")).toBe(false);
  });
});

describe("Vorgang v-02 (viele Fehler)", () => {
  const r = regeln(kopie("v-02"));
  it.each([
    ["fehler:PFLICHT:objekt.grundbuchVon"],
    ["fehler:PFLICHT:objekt.flurstuecke.0.flurstueck"],
    ["warnung:FLUR:objekt.flurstuecke.0.groesseQm"],
    ["fehler:PFLICHT:verkaeufer.0.registernummer"],
    ["fehler:MINDERJ:kaeufer.0.geburtsdatum"],
    ["fehler:STEUERID:kaeufer.0.steuerId"],
    ["warnung:INVENTAR:inventar"],
    ["warnung:FINANZ:finanzierung.bank"],
    ["warnung:FINANZ:finanzierung.bestaetigungLiegtVor"],
    ["warnung:UEBERGABE:uebergabe"],
    ["fehler:FRIST14:notar.termin"],
    ["warnung:GRUNDSCHULD:objekt.grundschulden.0.loeschen"],
    ["warnung:PROVISION:provision"],
  ])("meldet %s", (erwartet) => {
    expect(r).toContain(erwartet);
  });
  it("Zusammenfassung", () => {
    const z = zusammenfassung(pruefeVorgang(kopie("v-02"), HEUTE));
    expect(z.fehler).toBeGreaterThanOrEqual(6);
  });
});

describe("Einzelregeln", () => {
  it("Minderjährigkeit wird zum Notartermin geprüft, nicht zu heute", () => {
    const v = kopie("v-01");
    (v.kaeufer[0] as NatuerlichePerson).geburtsdatum = "2009-01-10"; // heute 17, am Termin 14.01.2027 schon 18
    expect(regeln(v)).not.toContain("fehler:MINDERJ:kaeufer.0.geburtsdatum");
  });
  it("Käuferanteile müssen 1 ergeben", () => {
    const v = kopie("v-01");
    v.kaeuferAnteile = ["1/2", "1/3"];
    expect(pruefeVorgang(v, HEUTE).find((m) => m.regel === "ANTEILE")?.text).toContain("0,833");
    v.kaeuferAnteile = ["1/2"];
    expect(regeln(v)).toContain("fehler:ANTEILE:kaeuferAnteile");
  });
  it("ungültiger Miteigentumsanteil", () => {
    const v = kopie("v-01");
    v.objekt.miteigentumsanteil = "1.200/1.000";
    expect(regeln(v)).toContain("fehler:MEA:objekt.miteigentumsanteil");
  });
  it("Inventar genau an der Grenze ist ok, darüber Warnung", () => {
    const v = kopie("v-01");
    v.kaufpreis = 100000;
    v.inventar = [{ bezeichnung: "Küche", betrag: 15000 }];
    expect(regeln(v).some((x) => x.includes("INVENTAR"))).toBe(false);
    v.inventar = [{ bezeichnung: "Küche", betrag: 15001 }];
    expect(regeln(v)).toContain("warnung:INVENTAR:inventar");
  });
  it("Halbteilung: gleiche Provision ist ok, Gewerbeobjekt wird nicht geprüft", () => {
    const v = kopie("v-02");
    v.provision = { kaeuferProzent: 3.57, verkaeuferProzent: 3.57 };
    expect(regeln(v)).not.toContain("warnung:PROVISION:provision");
    v.provision = { kaeuferProzent: 5, verkaeuferProzent: 0 };
    v.objekt.art = "Gewerbe";
    expect(regeln(v)).not.toContain("warnung:PROVISION:provision");
  });
  it("Verbrauchervertrag mit ausreichend Vorlauf → Hinweis mit Datum", () => {
    const v = kopie("v-02");
    v.notar.termin = "2027-02-15";
    const m = pruefeVorgang(v, HEUTE).find((x) => x.regel === "FRIST14")!;
    expect(m.schwere).toBe("hinweis");
    expect(m.text).toContain("01.02.2027");
  });
  it("leere Pflichtfelder bei einer Person", () => {
    const v = kopie("v-01");
    const p = v.verkaeufer[0] as NatuerlichePerson;
    p.vorname = "";
    p.geburtsdatum = "";
    p.anschrift.plz = " ";
    const r = regeln(v);
    expect(r).toEqual(expect.arrayContaining(["fehler:PFLICHT:verkaeufer.0.vorname", "fehler:PFLICHT:verkaeufer.0.geburtsdatum", "fehler:PFLICHT:verkaeufer.0.anschrift.plz"]));
  });
});
