import { describe, expect, it } from "vitest";
import { KONFIGURATION as K } from "@/lib/konfiguration";
import { BEISPIEL_MANDANTEN as ALLE } from "@/lib/mock-daten";
import { ampel, bereitZurBearbeitung, checkliste, heuteFaellig, naechsteAktion, offenePositionen, vollstaendigkeit } from "@/lib/regeln";
import type { Mandant } from "@/lib/typen";

const HEUTE = "2027-02-15";
const bsp = (id: string) => ALLE.find((m) => m.id === id)!;
const basis: Mandant = { id: "x", name: "Erika Beispiel", email: "e@example.org", sachbearbeiter: "S", merkmale: ["arbeitnehmer"], status: {}, erinnerungen: [] };

describe("Checkliste", () => {
  it("entsteht aus den Merkmalen des Vorjahres", () => {
    expect(checkliste(basis).map((p) => p.id)).toEqual(["lohnsteuerbescheinigung", "fahrten", "homeoffice", "arbeitsmittel"]);
  });
  it("enthält individuelle Zusatz-Unterlagen", () => {
    expect(checkliste(bsp("m-02")).map((p) => p.id)).toContain("grundsteuer");
  });
  it("elektronisch vorliegende Daten zählen nicht als fehlend", () => {
    expect(offenePositionen(basis).map((p) => p.id)).not.toContain("lohnsteuerbescheinigung");
    expect(offenePositionen(basis)).toHaveLength(3);
  });
  it("„entfällt“ zählt als erledigt", () => {
    expect(vollstaendigkeit(bsp("m-06"))).toBe(1);
    expect(vollstaendigkeit(bsp("m-02"))).toBeCloseTo(3 / 9);
  });
  it("Mandant ohne relevante Unterlagen ist vollständig", () => {
    expect(vollstaendigkeit({ ...basis, merkmale: ["rente"] })).toBe(1);
  });
});

describe("Erinnerungsstufen", () => {
  it("ohne Anschreiben: Anschreiben zum Saisonstart", () => {
    expect(naechsteAktion(basis, K)).toEqual({ typ: "anschreiben", faelligAm: "2027-01-15" });
  });
  it("Erinnerung 1 nach 21 Tagen (Werktag)", () => {
    expect(naechsteAktion(bsp("m-02"), K)).toEqual({ typ: "erinnerung", stufe: 1, faelligAm: "2027-02-05" });
  });
  it("Erinnerung 2 nach 42 Tagen", () => {
    expect(naechsteAktion(bsp("m-03"), K)).toEqual({ typ: "erinnerung", stufe: 2, faelligAm: "2027-02-26" });
  });
  it("Mindestabstand zur letzten Nachricht", () => {
    const m = { ...bsp("m-03"), erinnerungen: ["2027-02-24"] };
    expect(naechsteAktion(m, K)).toMatchObject({ stufe: 2, faelligAm: "2027-03-03" });
  });
  it("danach Anruf durch die Sachbearbeitung", () => {
    expect(naechsteAktion(bsp("m-04"), K)).toEqual({ typ: "anruf", faelligAm: "2027-02-09" });
  });
  it("stoppt, sobald alles da ist", () => {
    expect(naechsteAktion(bsp("m-01"), K)).toEqual({ typ: "bereit" });
  });
});

describe("Übersicht", () => {
  it("heute fällig", () => {
    expect(heuteFaellig(ALLE, K, HEUTE).map((x) => `${x.mandant.id}:${x.aktion.typ}`)).toEqual(["m-02:erinnerung", "m-04:anruf", "m-05:anschreiben"]);
  });
  it("Ampel", () => {
    expect(ampel(bsp("m-01"), K, HEUTE)).toBe("gruen");
    expect(ampel(bsp("m-02"), K, HEUTE)).toBe("gelb");
    expect(ampel(bsp("m-04"), K, HEUTE)).toBe("rot");
  });
  it("kurz vor der Planfrist wird wenig Vollständiges rot", () => {
    expect(ampel(bsp("m-02"), K, "2027-03-20")).toBe("rot");
  });
  it("bereit zur Bearbeitung, älteste zuerst", () => {
    expect(bereitZurBearbeitung(ALLE).map((x) => `${x.mandant.id}@${x.seit}`)).toEqual(["m-06@2027-01-19", "m-01@2027-01-22"]);
  });
});
