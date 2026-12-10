import { describe, expect, it } from "vitest";
import { kalenderwoche, letzteAbgeschlosseneWoche, montag, woche } from "@/lib/datum";

describe("Wochen", () => {
  it("findet den Montag", () => {
    expect(montag("2026-12-11")).toBe("2026-12-07");
    expect(montag("2026-12-07")).toBe("2026-12-07");
    expect(montag("2026-12-13")).toBe("2026-12-07");
  });
  it("ISO-Kalenderwochen inkl. Jahreswechsel", () => {
    expect(kalenderwoche("2026-12-02")).toBe(49);
    expect(kalenderwoche("2026-12-31")).toBe(53);
    expect(kalenderwoche("2027-01-04")).toBe(1);
    expect(kalenderwoche("2021-01-03")).toBe(53);
  });
  it("letzte abgeschlossene Woche vor dem Stichtag", () => {
    expect(letzteAbgeschlosseneWoche("2026-12-11")).toEqual({ von: "2026-11-30", bis: "2026-12-06", kw: 49, jahr: 2026 });
    expect(letzteAbgeschlosseneWoche("2026-12-14")).toMatchObject({ von: "2026-12-07", kw: 50 });
  });
  it("Woche über den Jahreswechsel gehört zum Jahr ihres Donnerstags", () => {
    expect(woche("2027-01-01")).toMatchObject({ von: "2026-12-28", kw: 53, jahr: 2026 });
  });
});
