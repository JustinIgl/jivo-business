import { describe, expect, it } from "vitest";
import { deutsch, plusMonate, plusTage, tageZwischen } from "@/lib/datum";

describe("Datums-Helfer", () => {
  it("zählt Tage über Monats- und Jahresgrenzen", () => {
    expect(tageZwischen("2026-12-11", "2027-01-14")).toBe(34);
    expect(tageZwischen("2026-12-11", "2026-12-01")).toBe(-10);
  });
  it("ist unabhängig von der Sommerzeit-Umstellung", () => {
    expect(tageZwischen("2026-03-28", "2026-03-30")).toBe(2);
  });
  it("addiert Monate und begrenzt aufs Monatsende", () => {
    expect(plusMonate("2026-08-20", 3)).toBe("2026-11-20");
    expect(plusMonate("2026-11-30", 3)).toBe("2027-02-28");
    expect(plusMonate("2027-11-30", 3)).toBe("2028-02-29");
  });
  it("rechnet Tage zurück", () => {
    expect(plusTage("2026-12-22", -14)).toBe("2026-12-08");
  });
  it("formatiert deutsch", () => {
    expect(deutsch("2026-01-05")).toBe("05.01.2026");
  });
  it("lehnt ungültige Daten ab", () => {
    expect(() => tageZwischen("11.12.2026", "2026-12-11")).toThrow();
  });
});
