"use client";
import { useEffect, useRef, useState } from "react";

export function Vorschau({ html, text }: { html: string; text: string }) {
  const [ansicht, setAnsicht] = useState<"mail" | "text">("mail");
  const [kopiert, setKopiert] = useState(false);
  const rahmen = useRef<HTMLIFrameElement>(null);

  // Höhe des Vorschau-Rahmens an den Inhalt anpassen (auch wenn das Laden vor der Hydrierung fertig war)
  useEffect(() => {
    const f = rahmen.current;
    if (!f) return;
    const anpassen = () => {
      const doc = f.contentDocument;
      if (doc?.documentElement) f.style.height = `${doc.documentElement.scrollHeight + 4}px`;
    };
    anpassen();
    f.addEventListener("load", anpassen);
    window.addEventListener("resize", anpassen);
    return () => {
      f.removeEventListener("load", anpassen);
      window.removeEventListener("resize", anpassen);
    };
  }, [ansicht, html]);

  async function kopieren() {
    try {
      await navigator.clipboard.writeText(text);
      setKopiert(true);
      setTimeout(() => setKopiert(false), 2000);
    } catch {
      setKopiert(false);
    }
  }

  return (
    <div className="vorschau">
      <div className="reiter" role="tablist">
        <button role="tab" aria-selected={ansicht === "mail"} className={ansicht === "mail" ? "aktiv" : ""} onClick={() => setAnsicht("mail")}>
          E-Mail-Ansicht
        </button>
        <button
          role="tab"
          aria-selected={ansicht === "text"}
          className={ansicht === "text" ? "aktiv" : ""}
          onClick={() => setAnsicht("text")}
          data-screenshot="ansicht-text"
        >
          Nur Text
        </button>
        <button className="kopieren" onClick={kopieren}>
          {kopiert ? "Kopiert ✓" : "Text kopieren"}
        </button>
      </div>
      {ansicht === "mail" ? (
        <iframe title="E-Mail-Vorschau" className="mail-rahmen" srcDoc={`<!doctype html><html><body style="margin:10px">${html}</body></html>`} sandbox="allow-same-origin" ref={rahmen} />
      ) : (
        <pre className="text-ansicht">{text}</pre>
      )}
    </div>
  );
}
