import { describe, expect, it } from "vitest";
import { bewerteAnfrage, fehlendeAngaben, istImGebiet, prioritaetFuer, spamGrund } from "@/lib/bewertung";
import { MAKLER_BUERO, SHK_BETRIEB } from "@/lib/konfiguration";
import { BEISPIEL_ANFRAGEN } from "@/lib/mock-daten";
import type { Anfrage } from "@/lib/typen";

const HEUTE = "2026-12-11";
const basis: Anfrage = {
  id: "t", eingang: "2026-12-11T09:00", quelle: "webseite", name: "Erika Beispiel", email: "erika@example.org", plz: "70173",
  leistung: "heizung-tausch", beschreibung: "Heizung alt", angaben: { baujahr: "2001", flaeche: "120", gebaeude: "EFH" }, fotos: 2, wunsch: "bald",
};
const mit = (x: Partial<Anfrage>): Anfrage => ({ ...basis, ...x });
const bewerte = (x: Partial<Anfrage>, b = SHK_BETRIEB) => bewerteAnfrage(mit(x), b, HEUTE);

describe("Einzugsgebiet", () => {
  it("erkennt PLZ-Anfänge", () => {
    expect(istImGebiet("70173", SHK_BETRIEB)).toBe(true);
    expect(istImGebiet("71032", SHK_BETRIEB)).toBe(true);
    expect(istImGebiet("80331", SHK_BETRIEB)).toBe(false);
  });
  it("lehnt ungültige PLZ ab", () => {
    expect(istImGebiet("7017", SHK_BETRIEB)).toBe(false);
    expect(istImGebiet("abcde", SHK_BETRIEB)).toBe(false);
    expect(istImGebiet(" 70173 ", SHK_BETRIEB)).toBe(true);
  });
});

describe("Spam", () => {
  it("Honigtopf-Feld ausgefüllt", () => expect(spamGrund(mit({ honigtopf: "x" }))).toMatch(/Bot/));
  it("zwei Links", () => expect(spamGrund(mit({ beschreibung: "http://a.example http://b.example" }))).toMatch(/Links/));
  it("weder Mail noch Telefon", () => expect(spamGrund(mit({ email: "kaputt", telefon: undefined }))).toBeDefined());
  it("Telefonnotiz ohne Mail ist kein Spam", () => expect(spamGrund(mit({ email: "", telefon: "0711 123456" }))).toBeUndefined());
  it("Spam bekommt keine Antwort", () => {
    const e = bewerte({ honigtopf: "x" });
    expect(e.kategorie).toBe("spam");
    expect(e.antwort).toBeNull();
    expect(e.aktionen).toEqual(["verwerfen"]);
  });
});

describe("Kategorien", () => {
  it("passt: vollständige Anfrage im Gebiet", () => {
    const e = bewerte({});
    expect(e.kategorie).toBe("passt");
    expect(e.prioritaet).toBe("hoch");
    expect(e.fruehesterTermin).toBe("2027-01-08"); // 4 Wochen Vorlauf, Freitag
    expect(e.antwort?.text).toContain("08.01.2027");
    expect(e.antwort?.text).toContain("termine.example.org");
  });
  it("frühester Termin fällt nie auf ein Wochenende", () => {
    const e = bewerteAnfrage(mit({ leistung: "wartung", angaben: { hersteller: "X" } }), SHK_BETRIEB, "2026-12-12"); // Samstag + 14 Tage = Samstag
    expect(e.fruehesterTermin).toBe("2026-12-28");
  });
  it("rückfrage: nennt genau die fehlenden Angaben", () => {
    const e = bewerte({ angaben: { gebaeude: "Reihenhaus" }, fotos: 0 });
    expect(e.kategorie).toBe("rueckfrage");
    expect(e.fehlendeAngaben).toHaveLength(3);
    expect(e.antwort?.text).toContain("- Baujahr der jetzigen Heizung");
    expect(e.antwort?.text).toContain("Fotos");
    expect(e.antwort?.text).not.toContain("Gebäudeart");
  });
  it("Leerzeichen zählen nicht als Antwort", () => {
    const l = SHK_BETRIEB.leistungen[0];
    expect(fehlendeAngaben(mit({ angaben: { baujahr: "  ", flaeche: "1", gebaeude: "x" } }), l)).toHaveLength(1);
  });
  it("außerhalb des Gebiets: ehrliche Absage mit Hinweis", () => {
    const e = bewerte({ plz: "80331" });
    expect(e.kategorie).toBe("ausserhalb_gebiet");
    expect(e.prioritaet).toBe("niedrig");
    expect(e.antwort?.text).toContain("80331");
    expect(e.antwort?.text).toContain("Handwerkskammer");
  });
  it("Leistung nicht im Angebot", () => {
    const e = bewerte({ leistung: "solar" });
    expect(e.kategorie).toBe("leistung_fehlt");
    expect(e.antwort?.text).toContain("Heizungswartung");
    expect(e.antwort?.text).not.toContain("Badsanierung"); // ausgebuchte Leistung wird nicht beworben
  });
  it("ausgebucht: Absage mit Datum und Warteliste", () => {
    const e = bewerte({ leistung: "bad", angaben: { groesse: "8", umfang: "komplett" } });
    expect(e.kategorie).toBe("ausgelastet");
    expect(e.antwort?.text).toContain("31.03.2027");
    expect(e.antwort?.text).toContain("Warteliste");
  });
  it("Annahmestopp endet automatisch", () => {
    const e = bewerteAnfrage(mit({ leistung: "bad", angaben: { groesse: "8", umfang: "komplett" } }), SHK_BETRIEB, "2027-04-01");
    expect(e.kategorie).toBe("passt");
  });
});

describe("Notfall", () => {
  it("Rohrbruch → Alarm und Notdienst-Nummer", () => {
    const e = bewerte({ leistung: "reparatur", beschreibung: "Wasserrohrbruch im Bad!", angaben: {} });
    expect(e.kategorie).toBe("notfall");
    expect(e.prioritaet).toBe("sofort");
    expect(e.aktionen).toContain("alarm");
    expect(e.antwort?.text).toContain("0711 000000-9");
  });
  it("Notfall geht vor fehlenden Angaben", () => {
    const e = bewerte({ leistung: "heizung-tausch", angaben: {}, fotos: 0, beschreibung: "Heizung aus, kein Warmwasser" });
    expect(e.kategorie).toBe("notfall");
  });
  it("Gasgeruch → Sicherheitshinweis zuerst", () => {
    const e = bewerte({ leistung: "reparatur", beschreibung: "Im Flur riecht es nach Gas, Gasgeruch seit heute früh" });
    expect(e.antwort?.text).toMatch(/Haus verlassen.*112/s);
    expect(e.antwort!.text.indexOf("WICHTIG")).toBeLessThan(e.antwort!.text.indexOf("Notdienst"));
  });
  it("Notfall außerhalb des Gebiets wird nicht angenommen", () => {
    expect(bewerte({ leistung: "reparatur", plz: "80331", beschreibung: "Rohrbruch" }).kategorie).toBe("ausserhalb_gebiet");
  });
});

describe("Priorität", () => {
  const l = (id: string) => SHK_BETRIEB.leistungen.find((x) => x.id === id)!;
  it("große Aufträge zuerst", () => expect(prioritaetFuer("passt", basis, l("heizung-tausch"))).toBe("hoch"));
  it("Reparatur sofort = hoch", () => expect(prioritaetFuer("passt", mit({ wunsch: "sofort" }), l("reparatur"))).toBe("hoch"));
  it("kleine Wartung später = niedrig", () => expect(prioritaetFuer("passt", mit({ wunsch: "spaeter" }), l("wartung"))).toBe("niedrig"));
  it("Absagen = niedrig", () => expect(prioritaetFuer("ausserhalb_gebiet", basis, l("heizung-tausch"))).toBe("niedrig"));
});

describe("Interne Zeile", () => {
  it("kürzt den Namen (Datensparsamkeit im Team-Kanal)", () => {
    const e = bewerte({});
    expect(e.intern).toContain("Erika B.");
    expect(e.intern).not.toContain("Beispiel");
    expect(e.intern).not.toContain("erika@example.org");
  });
});

describe("Makler-Variante (gleiche Logik, andere Konfiguration)", () => {
  it("Eigentümer-Anfrage vollständig → passt", () => {
    const a = BEISPIEL_ANFRAGEN.makler.find((x) => x.id === "m-01")!;
    const e = bewerteAnfrage(a, MAKLER_BUERO, HEUTE);
    expect(e.kategorie).toBe("passt");
    expect(e.antwort?.text).toContain("24 Stunden");
  });
  it("Vermietung wird dauerhaft abgelehnt, ohne Warteliste", () => {
    const a = BEISPIEL_ANFRAGEN.makler.find((x) => x.id === "m-03")!;
    const e = bewerteAnfrage(a, MAKLER_BUERO, HEUTE);
    expect(e.kategorie).toBe("ausgelastet");
    expect(e.antwort?.text).not.toContain("Warteliste");
    expect(e.antwort?.text).toContain("nicht an");
  });
});

describe("Beispieldaten", () => {
  it("decken alle Kategorien ab", () => {
    const k = new Set(BEISPIEL_ANFRAGEN.handwerk.map((a) => bewerteAnfrage(a, SHK_BETRIEB, HEUTE).kategorie));
    expect([...k].sort()).toEqual(["ausgelastet", "ausserhalb_gebiet", "leistung_fehlt", "notfall", "passt", "rueckfrage", "spam"]);
  });
  it("jede Antwort enthält Absender und Datenschutz-Satz", () => {
    for (const a of BEISPIEL_ANFRAGEN.handwerk) {
      const e = bewerteAnfrage(a, SHK_BETRIEB, HEUTE);
      if (!e.antwort) continue;
      expect(e.antwort.text).toContain("Muster Haustechnik");
      expect(e.antwort.text).toContain("nur, um Ihre Anfrage zu bearbeiten");
    }
  });
});
