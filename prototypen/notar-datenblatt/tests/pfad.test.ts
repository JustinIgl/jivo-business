import { describe, expect, it } from "vitest";
import { lies, setze } from "@/lib/pfad";

describe("Pfad-Helfer", () => {
  it("liest und schreibt verschachtelt, ohne das Original zu ändern", () => {
    const a = { k: [{ x: { y: 1 } }] };
    const b = setze(a, "k.0.x.y", 2);
    expect(lies(b, "k.0.x.y")).toBe(2);
    expect(a.k[0].x.y).toBe(1);
    expect(lies(a, "k.5.x")).toBeUndefined();
  });
});
