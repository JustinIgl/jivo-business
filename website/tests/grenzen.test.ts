// Prüft die "Festen Grenzen" aus dem Auftrag automatisch:
// keine Kundennamen, kein Versand, keine externen Ressourcen, Preise passend zu docs/ANGEBOTE.md.
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { leistungen } from "@/lib/inhalte";

const wurzel = path.resolve(__dirname, "..");
const quellOrdner = ["app", "components", "lib"];

function alleDateien(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? alleDateien(p) : [p];
  });
}
const quellen = quellOrdner.flatMap((o) => alleDateien(path.join(wurzel, o)));
const inhalt = (f: string) => fs.readFileSync(f, "utf8");

describe("Feste Grenzen", () => {
  it("nennt keinen Kundennamen", () => {
    for (const f of quellen) {
      expect(inhalt(f), f).not.toMatch(/\bBEG\b|BEG Immobilien|Unterlagen-Scan/i);
    }
  });

  it("nennt den Ausbildungsbetrieb nicht", () => {
    for (const f of quellen) expect(inhalt(f), f).not.toMatch(/Mercedes|Daimler/i);
  });

  it("enthält keinen Versand (fetch, sendBeacon, XMLHttpRequest, mailto-Formular)", () => {
    for (const f of quellen) {
      const t = inhalt(f);
      expect(t, f).not.toMatch(/\bfetch\(|sendBeacon|XMLHttpRequest|action=["']mailto/);
    }
  });

  it("lädt keine externen Ressourcen (Schriften, Skripte, Tracking)", () => {
    for (const f of quellen) {
      expect(inhalt(f), f).not.toMatch(/https?:\/\/(?!www\.w3\.org)/);
    }
  });

  it("Preise stimmen mit docs/ANGEBOTE.md überein", () => {
    const angebote = path.resolve(wurzel, "..", "docs", "ANGEBOTE.md");
    const text = fs.readFileSync(angebote, "utf8");
    for (const l of leistungen) {
      const zahlen = l.preis.match(/\d[\d.]*/g) ?? [];
      for (const z of zahlen) expect(text, `${l.titel}: ${z} €`).toContain(`${z} €`);
    }
  });
});
