import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import Startseite from "@/app/page";
import Impressum from "@/app/impressum/page";
import Datenschutz from "@/app/datenschutz/page";

afterEach(cleanup);

describe("Startseite", () => {
  it("hat genau eine Hauptüberschrift mit Nutzenversprechen", () => {
    render(<Startseite />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("zeigt alle vier Leistungen mit Preis", () => {
    const { container } = render(<Startseite />);
    const bereich = within(container.querySelector("#leistungen") as HTMLElement);
    for (const t of ["Prozess-Check", "Automatisierung", "Web-App", "Betreuung"]) {
      expect(bereich.getByRole("heading", { level: 3, name: t })).toBeInTheDocument();
    }
    expect(bereich.getAllByText(/€/).length).toBeGreaterThanOrEqual(4);
  });

  it("zeigt die Fallstudie nur als Platzhalter", () => {
    render(<Startseite />);
    expect(screen.getByText("[Fallstudie folgt nach Freigabe]")).toBeInTheDocument();
  });

  it("hat Ablauf, FAQ und Kontakt", () => {
    const { container } = render(<Startseite />);
    for (const id of ["leistungen", "ablauf", "faq", "kontakt", "fallstudie"]) {
      expect(container.querySelector(`#${id}`), id).not.toBeNull();
    }
  });
});

describe("Rechtliche Platzhalter", () => {
  it.each([
    ["Impressum", Impressum],
    ["Datenschutz", Datenschutz],
  ])("%s weist auf rechtliche Prüfung hin", (_n, Seite) => {
    render(<Seite />);
    expect(screen.getByRole("alert")).toHaveTextContent(/rechtlich geprüft werden/);
  });
});
