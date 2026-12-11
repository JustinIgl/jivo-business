import { describe, expect, it } from "vitest";
import { KONFIGURATION as K } from "@/lib/konfiguration";
import { BEISPIEL_ANGEBOTE } from "@/lib/mock-daten";
import { heuteListe, istEilig, naechsterSchritt, stufenFuer } from "@/lib/plan";
import type { Angebot } from "@/lib/typen";

const HEUTE = "2026-12-11"; // Freitag
const basis: Angebot = { id: "x", nummer: "AN-1", titel: "Test", kunde: { name: "Erika Beispiel" }, betrag: 5000, versendetAm: "2026-12-01", status: "offen", kontakte: [], verantwortlich: "X" };
const mit = (x: Partial<Angebot>): Angebot => ({ ...basis, ...x });
const bsp = (id: string) => BEISPIEL_ANGEBOTE.find((a) => a.id === id)!;

describe("Stufenplan", () => {
  it("Standard: Mail Tag 3, Anruf Tag 10, Mail Tag 21", () => {
    expect(stufenFuer(basis, K).map((s) => `${s.nachTagen}${s.art}`)).toEqual(["3mail", "10anruf", "21mail"]);
  });
  it("große Angebote: Stufe 1 ist ein Anruf", () => {
    expect(stufenFuer(mit({ betrag: 10000 }), K)[0].art).toBe("anruf");
    expect(stufenFuer(mit({ betrag: 9999 }), K)[0].art).toBe("mail");
  });
  it("eilig, wenn Ausführung innerhalb von 21 Tagen", () => {
    expect(istEilig(mit({ ausfuehrungAb: "2026-12-22" }), K)).toBe(true);
    expect(istEilig(mit({ ausfuehrungAb: "2026-12-23" }), K)).toBe(false);
    expect(stufenFuer(mit({ ausfuehrungAb: "2026-12-10" }), K).map((s) => s.nachTagen)).toEqual([2, 5, 9]);
  });
});

describe("Nächster Schritt", () => {
  it("Stufe 1 drei Tage nach Versand", () => {
    const s = naechsterSchritt(basis, K, HEUTE);
    expect(s).toMatchObject({ typ: "nachfassen", stufe: 1, art: "mail", faelligAm: "2026-12-04" });
  });
  it("Fälligkeit am Wochenende rutscht auf Montag", () => {
    const s = naechsterSchritt(mit({ versendetAm: "2026-12-09" }), K, HEUTE); // +3 = Samstag
    expect(s).toMatchObject({ faelligAm: "2026-12-14" });
  });
  it("hält Mindestabstand zum letzten Kontakt", () => {
    const s = naechsterSchritt(mit({ versendetAm: "2026-11-01", kontakte: [{ datum: "2026-12-10", art: "mail", stufe: 1 }] }), K, HEUTE);
    expect(s).toMatchObject({ stufe: 2, faelligAm: "2026-12-14" }); // 10.12. + 2 = Sa → Mo
  });
  it("nach drei Kontakten: abschließen, keine vierte Nachricht", () => {
    const s = naechsterSchritt(bsp("ang-09"), K, HEUTE);
    expect(s.typ).toBe("abschliessen");
    expect(s.typ !== "keiner" && s.faelligAm).toBe("2026-12-04");
  });
  it("Widerspruch des Kunden wird respektiert", () => {
    expect(naechsterSchritt(bsp("ang-07"), K, HEUTE).typ).toBe("keiner");
  });
  it("nach Rückmeldung des Kunden keine Automatik mehr", () => {
    expect(naechsterSchritt(bsp("ang-08"), K, HEUTE)).toMatchObject({ typ: "keiner", grund: expect.stringContaining("gemeldet") });
  });
  it("entschiedene Angebote ruhen", () => {
    expect(naechsterSchritt(mit({ status: "angenommen" }), K, HEUTE).typ).toBe("keiner");
    expect(naechsterSchritt(mit({ status: "abgelehnt" }), K, HEUTE).typ).toBe("keiner");
  });
  it("Gültigkeit läuft ab → Hinweis vor der nächsten Stufe", () => {
    const s = naechsterSchritt(bsp("ang-06"), K, HEUTE);
    expect(s).toMatchObject({ typ: "gueltigkeit", faelligAm: HEUTE });
  });
  it("kein Gültigkeitshinweis direkt nach einem Kontakt", () => {
    const a = mit({ versendetAm: "2026-12-03", gueltigBis: "2026-12-14", kontakte: [{ datum: "2026-12-10", art: "mail", stufe: 1 }] });
    expect(naechsterSchritt(a, K, HEUTE).typ).toBe("nachfassen");
  });
  it("nach Ablauf der Gültigkeit normaler Plan", () => {
    const a = mit({ versendetAm: "2026-11-20", gueltigBis: "2026-12-01", kontakte: [{ datum: "2026-11-23", art: "mail", stufe: 1 }] });
    expect(naechsterSchritt(a, K, HEUTE).typ).toBe("nachfassen");
  });
});

describe("Heute-Liste", () => {
  const liste = heuteListe(BEISPIEL_ANGEBOTE, K, HEUTE);
  it("enthält nur Fälliges, größte Beträge zuerst", () => {
    expect(liste.map((x) => x.angebot.id)).toEqual(["ang-01", "ang-03", "ang-02", "ang-09", "ang-06", "ang-05"]);
  });
  it("zählt überfällige Tage", () => {
    expect(liste.find((x) => x.angebot.id === "ang-02")?.ueberfaelligTage).toBe(4);
    expect(liste.find((x) => x.angebot.id === "ang-01")?.ueberfaelligTage).toBe(0);
  });
  it("noch nicht Fälliges fehlt (Wartungsvertrag erst Montag)", () => {
    expect(liste.some((x) => x.angebot.id === "ang-04")).toBe(false);
  });
});
