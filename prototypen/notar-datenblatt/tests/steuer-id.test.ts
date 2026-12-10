import { describe, expect, it } from "vitest";
import { pruefeSteuerId, pruefzifferSteuerId } from "@/lib/steuer-id";

describe("Steuer-ID", () => {
  it("akzeptiert die Beispielnummer des BZSt", () => {
    expect(pruefeSteuerId("86095742719")).toEqual({ gueltig: true });
    expect(pruefeSteuerId("86 095 742 719")).toEqual({ gueltig: true });
  });
  it("berechnet die Prüfziffer", () => {
    expect(pruefzifferSteuerId("8609574271")).toBe(9);
  });
  it("erkennt Tippfehler in der Prüfziffer und Zahlendreher", () => {
    expect(pruefeSteuerId("86095742718").gueltig).toBe(false);
    expect(pruefeSteuerId("68095742719").gueltig).toBe(false);
  });
  it("prüft Länge, führende Null und Ziffernregeln", () => {
    expect(pruefeSteuerId("1234567890")).toMatchObject({ gueltig: false, grund: expect.stringContaining("11 Ziffern") });
    expect(pruefeSteuerId("01234567890")).toMatchObject({ grund: expect.stringContaining("0") });
    expect(pruefeSteuerId("12345678901")).toMatchObject({ grund: expect.stringContaining("Ziffernfolge") }); // alle verschieden
    expect(pruefeSteuerId("11123456780")).toMatchObject({ grund: expect.stringContaining("Ziffernfolge") }); // dreifach direkt hintereinander
  });
  it("Beispieldaten-IDs sind formal gültig", () => {
    for (const id of ["57182394502", "49271638459"]) expect(pruefeSteuerId(id).gueltig).toBe(true);
  });
});
