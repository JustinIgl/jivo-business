# Prototyp 8: E-Rechnungs-Check – Türöffner mit Stichtag

**Anlass:** Seit 01.01.2025 müssen alle Unternehmen E-Rechnungen empfangen können. Ab **01.01.2027** müssen Unternehmen mit mehr als 800.000 € Vorjahresumsatz im B2B E-Rechnungen ausstellen, ab **01.01.2028** alle übrigen (ausgenommen u. a. Kleinunternehmer, Kleinbeträge bis 250 € brutto, Privatkunden). Viele kleine Betriebe wissen nicht, was sie konkret tun müssen.

**Lösung:** Sieben Fragen, sofort ein Ergebnis: ab wann die Pflicht gilt, wie dringend es ist (Tage bis zum Stichtag), konkrete nächste Schritte – markiert, welche Justin als **Einrichtungspaket** übernimmt (Rechnungs-Postfach mit Weiterleitung, Übergabe ans Steuerbüro, Programm prüfen, Testrechnung). Gedacht als kostenloses Werkzeug auf der Webseite bzw. im Erstgespräch.

> Orientierung, **keine Steuerberatung**. Stand der Regeln: 11.12.2026 (Quellen unten). Nichts wird gespeichert oder versendet.

## Starten

```bash
npm install && npm run dev
```

<http://localhost:3008> · Beispiele: `/?beispiel=handwerk-gross`, `/?beispiel=handwerk-klein`, `/?beispiel=kleinunternehmer`.

| Befehl | Wirkung |
|---|---|
| `npm test` | 18 Tests (Stichtage, Ausnahmen, Aufgaben, Dringlichkeit, Zusammenfassung) |

`POST /api/check` liefert Ergebnis und Kurztext (z. B. für eine Ergebnis-Mail, die der Interessent selbst anfordert).

## Screenshots

| Smartphone (390 px) | Desktop |
|---|---|
| ![Check](screenshots/start-390.png) | ![Check](screenshots/start-desktop.png) |
| ![Kleinunternehmer](screenshots/beispiel-kleinunternehmer-390.png) | ![Kleinunternehmer](screenshots/beispiel-kleinunternehmer-desktop.png) |

## Quellen (abgerufen 11.12.2026)

- Deutsche Handwerks Zeitung, „E-Rechnung: Noch ein Jahr bis zur Pflicht für alle“ (07./10.12.2026) – Stichtage, Ausnahmen, Redaktionshinweis zur Übergangsregel 2026/2027.
- IHK Frankfurt, „Muss ich ab 2027 eine E-Rechnung ausstellen?“; Handwerksblatt, „Pflichten und Stichtage im Überblick“.

Die Übergangsregel für 2026 erbrachte, 2027 abgerechnete Leistungen ist nur als Hinweis eingebaut – vor Nutzung mit dem BMF-Schreiben bzw. einem Steuerbüro abgleichen.

Aufwand Einrichtungspaket je Betrieb: ca. 4–6 h.
