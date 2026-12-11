import { describe, expect, it } from "vitest";
import { energieausweisRegel, finanzierungRegel, grundbuchRegel, notarRegel } from "@/lib/regeln/fristen";
import { HEUTE, objekt } from "./hilfe";

describe("Fristen-Wächter: Grundbuchauszug", () => {
  const mitGb = (stand: string, phase: "vermarktung" | "notar" = "notar", termin?: string) =>
    objekt({
      phase,
      unterlagen: [{ typ: "grundbuchauszug", status: "vorhanden", stand }],
      notar: termin ? { kanzlei: "N", termin, verbrauchervertrag: false } : undefined,
    });

  it("meldet rot, wenn der Auszug vor dem Notar älter als 3 Monate ist", () => {
    const [b] = grundbuchRegel(mitGb("2026-09-10"), HEUTE);
    expect(b.schwere).toBe("rot");
    expect(b.regel).toBe("FW-GB");
  });
  it("genau 3 Monate alt gilt als veraltet", () => {
    expect(grundbuchRegel(mitGb("2026-09-11"), HEUTE)[0]?.schwere).toBe("rot");
    expect(grundbuchRegel(mitGb("2026-09-12"), HEUTE)).toHaveLength(0);
  });
  it("in der Vermarktung nur als Hinweis", () => {
    expect(grundbuchRegel(mitGb("2026-01-01", "vermarktung"), HEUTE)[0].schwere).toBe("info");
  });
  it("warnt gelb, wenn der Auszug erst bis zum Notartermin veraltet", () => {
    const [b] = grundbuchRegel(mitGb("2026-10-01", "notar", "2027-01-20"), HEUTE);
    expect(b.schwere).toBe("gelb");
    expect(b.frist).toBe("2027-01-06");
  });
  it("ohne Auszug kein Befund (das prüft die Unterlagen-Regel)", () => {
    expect(grundbuchRegel(objekt({ phase: "notar", unterlagen: [] }), HEUTE)).toHaveLength(0);
  });
});

describe("Fristen-Wächter: Energieausweis", () => {
  it("abgelaufen → rot", () => {
    const o = objekt({ energieausweis: { ...objekt().energieausweis!, gueltigBis: "2026-12-10" } });
    expect(energieausweisRegel(o, HEUTE)[0].schwere).toBe("rot");
  });
  it("läuft am Stichtag ab → rot", () => {
    const o = objekt({ energieausweis: { ...objekt().energieausweis!, gueltigBis: HEUTE } });
    expect(energieausweisRegel(o, HEUTE)[0].titel).toContain("abgelaufen");
  });
  it("läuft in ≤ 90 Tagen ab → gelb mit Restlaufzeit", () => {
    const o = objekt({ energieausweis: { ...objekt().energieausweis!, gueltigBis: "2027-01-31" } });
    const [b] = energieausweisRegel(o, HEUTE);
    expect(b.schwere).toBe("gelb");
    expect(b.titel).toContain("51 Tagen");
  });
  it("fehlender Ausweis bei veröffentlichtem Objekt → rot", () => {
    expect(energieausweisRegel(objekt({ energieausweisStatus: "fehlt", energieausweis: undefined }), HEUTE)[0].schwere).toBe("rot");
  });
  it("beantragter Ausweis in der Aufnahme → nur Hinweis", () => {
    const o = objekt({ phase: "aufnahme", veroeffentlicht: false, energieausweisStatus: "beantragt", energieausweis: undefined });
    expect(energieausweisRegel(o, HEUTE)[0].schwere).toBe("info");
  });
  it("Baudenkmal vor 2027: nur Hinweis, dass die Ausnahme endet", () => {
    const [b] = energieausweisRegel(objekt({ denkmalschutz: true, energieausweisStatus: "fehlt" }), HEUTE);
    expect(b.regel).toBe("FW-EA-DM");
    expect(b.schwere).toBe("info");
  });
  it("Baudenkmal ab 2027 ohne Ausweis → gelb", () => {
    const o = objekt({ denkmalschutz: true, energieausweisStatus: "nicht_erforderlich", energieausweis: undefined });
    const [b] = energieausweisRegel(o, "2027-01-02");
    expect(b.schwere).toBe("gelb");
  });
  it("Ablauf nach Stichtag: Hinweis auf neue Pflichtangaben", () => {
    const o = objekt({ energieausweis: { ...objekt().energieausweis!, gueltigBis: "2027-01-31" } });
    expect(energieausweisRegel(o, HEUTE)[0].naechsterSchritt).toContain("Primärenergie");
  });
});

describe("Fristen-Wächter: Notarentwurf (zwei Wochen)", () => {
  const imNotar = (termin: string, verbrauchervertrag = true, entwurfVersendetAm?: string) =>
    objekt({ phase: "notar", notar: { kanzlei: "N", termin, verbrauchervertrag, entwurfVersendetAm } });

  it("verpasste Frist → rot", () => {
    const [b] = notarRegel(imNotar("2026-12-22"), HEUTE);
    expect(b.schwere).toBe("rot");
    expect(b.frist).toBe("2026-12-08");
  });
  it("Frist heute → gelb „muss heute raus“", () => {
    const [b] = notarRegel(imNotar("2026-12-25"), HEUTE);
    expect(b.schwere).toBe("gelb");
    expect(b.titel).toContain("heute");
  });
  it("noch viel Zeit → Hinweis mit Frist", () => {
    const [b] = notarRegel(imNotar("2027-01-29"), HEUTE);
    expect(b.schwere).toBe("info");
    expect(b.frist).toBe("2027-01-15");
  });
  it("zu spät versendeter Entwurf → gelb", () => {
    const [b] = notarRegel(imNotar("2026-12-20", true, "2026-12-10"), HEUTE);
    expect(b.schwere).toBe("gelb");
    expect(b.titel).toContain("10 Tage");
  });
  it("rechtzeitig versendet → kein Befund", () => {
    expect(notarRegel(imNotar("2026-12-30", true, "2026-12-10"), HEUTE)).toHaveLength(0);
  });
  it("ohne Verbrauchervertrag keine gesetzliche Frist, nur Hinweis", () => {
    const [b] = notarRegel(imNotar("2026-12-20", false), HEUTE);
    expect(b.schwere).toBe("info");
  });
  it("Termin in der Vergangenheit → Phase aktualisieren", () => {
    expect(notarRegel(imNotar("2026-12-01"), HEUTE)[0].titel).toContain("Vergangenheit");
  });
});

describe("Fristen-Wächter: Finanzierung", () => {
  it("fehlende Bestätigung kurz vor Termin → rot", () => {
    const o = objekt({
      phase: "notar",
      finanzierung: { art: "darlehen", status: "in_pruefung" },
      notar: { kanzlei: "N", termin: "2026-12-20", verbrauchervertrag: true },
    });
    expect(finanzierungRegel(o, HEUTE)[0].schwere).toBe("rot");
  });
  it("Barkauf → kein Befund", () => {
    expect(finanzierungRegel(objekt({ phase: "reserviert", finanzierung: { art: "bar", status: "offen" } }), HEUTE)).toHaveLength(0);
  });
  it("in der Vermarktung nicht relevant", () => {
    expect(finanzierungRegel(objekt(), HEUTE)).toHaveLength(0);
  });
});
