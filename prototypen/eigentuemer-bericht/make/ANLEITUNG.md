# Make-Szenario „Eigentümer-Wochenbericht“ – Anleitung (Entwurf)

> **Status:** Entwurf. Das Szenario wurde **nicht** in Make importiert oder ausgeführt. Die Struktur des Blueprints wurde gegen das Make-Blueprint-Schema geprüft; die Modulnamen (`http:MakeRequest` v4, `builtin:BasicFeeder`, `microsoft-email:createAMessage` v2) stammen aus dem Make-Modulkatalog (Abruf 10.12.2026). Die onOffice-Feldnamen im Blueprint sind **Annahmen** und müssen mit der onOffice-API-Doku und der Feldkonfiguration von BEG abgeglichen werden.

## Ablauf

```
[Zeitplan: montags 07:00]
   → (1) HTTP: onOffice – aktive Objekte lesen (estate/read)
   → (2) Iterator: je Objekt
   → (3) HTTP: onOffice – Aktivitäten des Objekts lesen (agentslog/read)
   → (4) HTTP: Bericht-Service POST /api/bericht   ← dieser Prototyp
   → [Filter: keine Personendaten-Warnung]
   → (5) Outlook: E-Mail-ENTWURF im Postfach des Maklers anlegen
```

- **Ein Lauf pro Woche**, kein Polling → wenige Operationen (bei 10 Objekten ca. 1 + 10 × 4 = 41 Operationen pro Woche).
- **Kein automatischer Versand.** Modul 5 legt nur einen Entwurf an (`Create a Draft Email`). Der Makler ergänzt einen persönlichen Satz und schickt selbst ab.
- **Datenschutz:** Der Bericht-Service übernimmt keine Interessentennamen, E-Mail-Adressen, internen Notizen oder Angebotsbeträge. Findet die eingebaute Prüfung trotzdem etwas, liefert er eine Warnung, und der Filter vor Modul 5 stoppt den Entwurf.

## Einrichtung Schritt für Schritt

1. **Bericht-Service bereitstellen:** Diesen Prototyp (`prototypen/eigentuemer-bericht`) in der EU hosten (z. B. Vercel, Region Frankfurt) und die Umgebungsvariable `BERICHT_SCHLUESSEL` auf einen langen Zufallswert setzen. Ohne Schlüssel nimmt die Schnittstelle jede Anfrage an – nur für lokale Tests.
2. **Geheimnisse in Make ablegen**, nicht im Szenario: `ONOFFICE_TOKEN`, `ONOFFICE_SECRET`, `BERICHT_SCHLUESSEL` als Organisations-Variablen (je nach Make-Tarif verfügbar) oder in einem Datenspeicher. Der Blueprint verweist auf `var.organization.*`.
3. **Blueprint importieren:** Make → Szenario anlegen → „…“ → *Import Blueprint* → `blueprint-eigentuemer-bericht.json`.
4. **onOffice-Signatur prüfen:** Der Blueprint bildet die HMAC (Version 2) als `sha256(timestamp + token + resourcetype + actionid; "base64"; secret)`. Mit einem Testaufruf gegen die onOffice-API verifizieren.
5. **Felder abgleichen (offen):**
   - Modul 1: Filter „aktive Vermarktung“, Feldnamen für Titel, Objektnummer, Online-seit-Datum, Eigentümer-Verknüpfung (Eigentümer-Adresse ggf. per zusätzlichem `address/read`).
   - Modul 3: Wie BEG Anfragen, Exposé-Versand, Besichtigungen (geplant/durchgeführt/abgesagt), Feedback-Themen und Angebote in onOffice erfasst (Aktionsart/-typ, ggf. Termine aus dem Kalender).
   - Modul 4: Die Platzhalter `2.objekt_gemappt` und `3.aktivitaeten_gemappt` durch Zuordnungen ersetzen (Iterator + Array-Aggregator oder `map()`), sodass das JSON dem Format in `beispiel-anfrage.json` entspricht.
6. **Outlook-Verbindung** in Modul 5 auswählen (Postfach des zuständigen Maklers oder gemeinsames Postfach).
7. **Testlauf** mit einem Objekt (Filter auf eine Objektnummer), Entwurf ansehen, erst dann den Zeitplan aktivieren: *Scheduling → Every week → Monday 07:00*.

## Schnittstelle des Bericht-Service

`POST /api/bericht` mit Header `x-bericht-schluessel` und JSON-Körper wie in [`beispiel-anfrage.json`](beispiel-anfrage.json):

```json
{
  "objekt": { "titel": "…", "onlineSeit": "2026-11-02", "eigentuemer": { "anrede": "Frau", "nachname": "…", "email": "…" }, "makler": { "name": "…", "telefon": "…", "email": "…" } },
  "aktivitaeten": [ { "typ": "anfrage", "datum": "2026-12-01", "kanal": "ImmoScout24", "interessent": { "name": "…" } } ],
  "woche": "2026-11-30"
}
```

Antwort: `{ an, betreff, text, html, warnungen, kennzahlen }`. Ohne `woche` wird die letzte abgeschlossene Woche genommen.

Lokal testen (App läuft mit `npm run dev`):

```bash
curl -s -X POST http://localhost:3002/api/bericht -H 'content-type: application/json' --data @make/beispiel-anfrage.json
```

## Alternative ohne Bericht-Service
Wer keinen eigenen Dienst hosten möchte, kann die Kennzahlen auch in Make zählen (Array-Aggregator + `length()`) und den Text über ein festes HTML-Template bauen. Nachteil: schwerer zu testen, kein Datenschutz-Sicherheitsnetz. Für mehrere Maklerkunden ist der Dienst die bessere Grundlage.
