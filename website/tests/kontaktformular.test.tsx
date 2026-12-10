import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Kontaktformular from "@/components/Kontaktformular";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Kontaktformular (Platzhalter)", () => {
  it("zeigt den Platzhalter-Hinweis", () => {
    render(<Kontaktformular />);
    expect(screen.getByRole("note")).toHaveTextContent(/sendet noch nichts/);
  });

  it("zeigt Fehler bei leerem Absenden", async () => {
    render(<Kontaktformular />);
    await userEvent.click(screen.getByRole("button", { name: /Anfrage prüfen/ }));
    expect(screen.getByText(/Namen an/)).toBeInTheDocument();
    expect(screen.getByText(/gültige E-Mail/)).toBeInTheDocument();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("sendet bei gültigen Eingaben NICHTS und sagt das deutlich", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const beaconSpy = vi.fn();
    Object.defineProperty(navigator, "sendBeacon", { value: beaconSpy, configurable: true });

    render(<Kontaktformular />);
    await userEvent.type(screen.getByLabelText(/Name/), "Max Muster");
    await userEvent.type(screen.getByLabelText(/E-Mail/), "max@example.org");
    await userEvent.type(screen.getByLabelText(/Wo hakt es/), "Besichtigungstermine kosten uns zu viel Zeit.");
    await userEvent.click(screen.getByLabelText(/Datenschutzhinweise/));
    await userEvent.click(screen.getByRole("button", { name: /Anfrage prüfen/ }));

    expect(screen.getByRole("status")).toHaveTextContent(/nichts gesendet/);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(beaconSpy).not.toHaveBeenCalled();
  });

  it("hat kein action-Ziel", () => {
    const { container } = render(<Kontaktformular />);
    expect(container.querySelector("form")?.getAttribute("action")).toBeNull();
  });
});
