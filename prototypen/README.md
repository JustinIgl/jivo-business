# Prototypen (Block 3)

Drei lauffähige Prototypen für die Top-3-Ideen aus [`docs/IDEEN.md`](../docs/IDEEN.md). Alle laufen lokal mit einem Befehl, nutzen **nur erfundene Beispieldaten** und haben Tests, eine deutsche README und Screenshots (390 px und Desktop).

| Prototyp | Idee | Start | Port | Tests |
|---|---|---|---|---|
| [`objekt-status-dashboard/`](objekt-status-dashboard/README.md) | #13 Status je Objekt + Fristen-Wächter, inkl. #10 HV-Eskalation und #4 Pflichtangaben § 87 | `npm install && npm run dev` | 3001 | 54 |
| [`eigentuemer-bericht/`](eigentuemer-bericht/README.md) | #1 Wöchentlicher Vermarktungsbericht an Eigentümer (Vorschau, Schnittstelle, Make-Blueprint-Entwurf) | `npm install && npm run dev` | 3002 | 27 |
| [`notar-datenblatt/`](notar-datenblatt/README.md) | #16 Notar-Datenblatt mit Pflichtfeld- und Plausibilitätsprüfung | `npm install && npm run dev` | 3003 | 42 |

Technik: Next.js 16, React 19, TypeScript, Vitest; keine Datenbank, keine externen Dienste. Die Fachlogik liegt jeweils in `src/lib/` als reine, getestete Funktionen; die Oberfläche ist nur eine dünne Schicht darüber. CRM-Zugriff läuft über eine Adapter-Schnittstelle (im Prototyp: Mock), damit später onOffice, Propstack oder ein CSV-Export angeschlossen werden kann.

`werkzeuge/screenshots.mjs` erzeugt die Screenshots (Playwright, App muss laufen).

**Gemeinsam für den Echtbetrieb nötig:** onOffice-API-Zugang (Lizenz prüfen), AV-Vertrag BEG ↔ Justin, Hosting in der EU, Login, fachliche Abnahme der Regeln durch BEG. Der Unterlagen-Scan wurde nicht verändert.
