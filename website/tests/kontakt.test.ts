import { describe, expect, it } from "vitest";
import { pruefeKontakt } from "@/lib/kontakt";

const gut = {
  name: "Erika Beispiel",
  email: "erika@example.org",
  nachricht: "Wir verlieren viel Zeit beim Nachfordern von Unterlagen.",
  datenschutz: true,
};

describe("pruefeKontakt", () => {
  it("akzeptiert vollständige Eingaben", () => {
    expect(pruefeKontakt(gut)).toEqual({});
  });
  it("meldet fehlenden Namen", () => {
    expect(pruefeKontakt({ ...gut, name: " " }).name).toBeDefined();
  });
  it("meldet ungültige E-Mail", () => {
    for (const email of ["", "erika", "erika@", "erika@example", "a b@example.org"]) {
      expect(pruefeKontakt({ ...gut, email }).email, email).toBeDefined();
    }
  });
  it("meldet zu kurze und zu lange Nachricht", () => {
    expect(pruefeKontakt({ ...gut, nachricht: "Hallo" }).nachricht).toBeDefined();
    expect(pruefeKontakt({ ...gut, nachricht: "x".repeat(2001) }).nachricht).toMatch(/kürzer/);
  });
  it("verlangt die Datenschutz-Bestätigung", () => {
    expect(pruefeKontakt({ ...gut, datenschutz: false }).datenschutz).toBeDefined();
  });
});
