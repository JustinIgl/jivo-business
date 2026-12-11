# Prototypen

Acht lauffähige Prototypen: drei für BEG/Makler aus [`docs/IDEEN.md`](../docs/IDEEN.md) (Block 3) und fünf paketfähige Automationen für Handwerk, Makler, Steuerbüros und alle B2B-Firmen (11.12.2026, Vorstellung in [`docs/NEUE-PROTOTYPEN.md`](../docs/NEUE-PROTOTYPEN.md)). Alle laufen lokal mit einem Befehl, nutzen **nur erfundene Beispieldaten** und haben Tests, eine deutsche README und Screenshots (390 px und Desktop).

| Prototyp | Idee | Start | Port | Tests |
|---|---|---|---|---|
| [`objekt-status-dashboard/`](objekt-status-dashboard/README.md) | #13 Status je Objekt + Fristen-Wächter, inkl. #10 HV-Eskalation und #4 Pflichtangaben § 87 | `npm install && npm run dev` | 3001 | 54 |
| [`eigentuemer-bericht/`](eigentuemer-bericht/README.md) | #1 Wöchentlicher Vermarktungsbericht an Eigentümer (Vorschau, Schnittstelle, Make-Blueprint-Entwurf) | `npm install && npm run dev` | 3002 | 27 |
| [`notar-datenblatt/`](notar-datenblatt/README.md) | #16 Notar-Datenblatt mit Pflichtfeld- und Plausibilitätsprüfung | `npm install && npm run dev` | 3003 | 42 |
| [`anfrage-assistent/`](anfrage-assistent/README.md) | Jede Anfrage in Minuten beantwortet (Handwerk, Variante Makler), inkl. Make-Blueprint | `npm install && npm run dev` | 3004 | 34 |
| [`angebots-nachfass/`](angebots-nachfass/README.md) | Offene Angebote nachfassen: Heute-Liste, Entwürfe, Auftragsquote, CSV-Import, inkl. Make-Blueprint | `npm install && npm run dev` | 3005 | 32 |
| [`bewertungs-kit/`](bewertungs-kit/README.md) | Google-Bewertungen rechtssicher: Einwilligung, QR-Karte, Textprüfung, Antwort-Entwürfe, inkl. Make-Blueprint | `npm install && npm run dev` | 3006 | 25 |
| [`unterlagen-erinnerer/`](unterlagen-erinnerer/README.md) | Steuerbüros: Checkliste je Mandant, Erinnerungsstufen, Übersicht, inkl. Make-Blueprint | `npm install && npm run dev` | 3007 | 21 |
| [`e-rechnung-check/`](e-rechnung-check/README.md) | E-Rechnungs-Check als Türöffner (Stichtage 2027/2028) | `npm install && npm run dev` | 3008 | 18 |

Die Zahl der Tests in den Block-3-Prototypen kann inzwischen höher sein (z. B. Objekt-Status nach GModG-Update 66).

Technik: Next.js 16, React 19, TypeScript, Vitest; keine Datenbank, keine externen Dienste. Die Fachlogik liegt jeweils in `src/lib/` als reine, getestete Funktionen; die Oberfläche ist nur eine dünne Schicht darüber. CRM-Zugriff läuft über eine Adapter-Schnittstelle (im Prototyp: Mock), damit später onOffice, Propstack oder ein CSV-Export angeschlossen werden kann.

`werkzeuge/screenshots.mjs` erzeugt die Screenshots (Playwright, App muss laufen).

**Gemeinsam für den Echtbetrieb nötig:** onOffice-API-Zugang (Lizenz prüfen), AV-Vertrag BEG ↔ Justin, Hosting in der EU, Login, fachliche Abnahme der Regeln durch BEG. Der Unterlagen-Scan wurde nicht verändert.
