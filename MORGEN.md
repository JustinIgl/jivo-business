# MORGEN – Was in der Nacht passiert ist

> **Update 11.12.2026 vormittags:** Pflichtangaben-Regeln sind auf den Rechtsstand ab 01.01.2027 (GModG) umgestellt, alle offenen Entscheidungen stehen mit Empfehlung in **`docs/ENTSCHEIDUNGEN.md`**, Vorlagen in `docs/vorlagen/`. Aktueller Branch: `claude/project-thread-20uyvk` (auf `claude/nacht-gesamt`). Tests jetzt 159/159 grün (Objekt-Status 66, Webseite 24). Push weiter 403.

Stand: 11.12.2026, ca. 00:50 MEZ. Alles liegt auf dem Branch **`claude/nacht-gesamt`** (Blöcke 1–5 zusammengeführt). Weil der Push zu GitHub gescheitert ist, liegt der Stand zusätzlich unter `/mnt/project-files/jivo-business/gesamt/` und als `gesamt.bundle` (siehe „Als Erstes“).

## Erledigt

| Block | Ergebnis | Wo |
|---|---|---|
| 1 Recherche | 5 Themen mit Quellen und Abrufdatum, Übersicht mit Querschnitts-Erkenntnissen | `docs/recherche/` (Start: `README.md`) |
| 2 Ideen | 24 Ideen für BEG mit Aufwand, Ersparnis, Risiken; Bewertungsmatrix; Top 5; 10 Produktideen | `docs/IDEEN.md` |
| 3 Prototypen | 3 lauffähige Prototypen mit Beispieldaten, deutscher README, Screenshots 390 px + Desktop | `prototypen/` |
| 4 Business | Webseite (nicht online), Marketing-Plan, Angebote mit Preisen, 15 Namen, 90-Tage-Fahrplan | `website/`, `docs/MARKETING.md`, `ANGEBOTE.md`, `NAMEN.md`, `FAHRPLAN.md` |
| 5 | Alles auf einen Branch zusammengeführt, Logbücher vereint, alle Tests geprüft, dieser Bericht | `MORGEN.md`, `LOGBUCH.md` |

**Tests beim Zusammenführen (frisch ausgeführt):** 143 von 143 grün (Objekt-Status 54, Eigentümer-Bericht 27, Notar-Datenblatt 42, Webseite 20). TypeScript-Prüfung und `next build` laufen bei allen vier Projekten fehlerfrei durch.

Feste Grenzen eingehalten: nichts veröffentlicht, deployt oder versendet; keine Konten, Käufe oder Domains; nur erfundene Daten; `unterlagen-scan` nicht angefasst; kein BEG-Name auf Webseite oder in Marketing-Texten.

## Die 5 wichtigsten Erkenntnisse

1. **Der größte Zeitfresser im Maklerbüro ist Koordination, nicht Verkauf:** Unterlagen von Hausverwaltungen (1–4 Wochen), Fristen, Notar-Vorbereitung, Nachfassen. Genau dort passt dein Angebot.
2. **onOffice nicht nachbauen.** Anfragenmanager, Exposéversand, Terminbuchung, KI-Texte und Prozessmanager gibt es schon, aber meist erst ab „enterprise all-in“ (99 €/User/Monat). Dein Mehrwert sind die Lücken zwischen den Systemen.
3. **Es gibt keine offizielle onOffice-App in Make.** Der Weg ist Webhook aus dem Prozessmanager → Make → onOffice-API (mit HMAC-Signatur). Ein geprüftes „onOffice-Make-Starterpaket“ wäre ein eigenes kleines Produkt.
4. **Wettbewerb:** Makler-Spezialisten nennen keine Preise, KMU-Automatisierer liegen bei 500–5.000 € Setup plus 79–199 €/Monat. **CoMakler** (onOffice-Marketplace, ab 39 €) überschneidet sich direkt mit dem Unterlagen-Scan. Festpreise und eine echte Fallstudie sind deine Chance.
5. **Empfehlungen und eine freigegebene Fallstudie schlagen Reichweite.** LinkedIn mit 1 echten Beitrag pro Woche reicht; Instagram nur zur Zweitverwertung.

## Top-Ideen

Die Top 5 aus `docs/IDEEN.md` sparen zusammen geschätzt **17–24 Stunden pro Monat** bei BEG (Schätzung auf Basis angenommener Mengen, nicht gemessen):

1. **Objekt-Status-Übersicht „Was fehlt wo?“ mit Fristen-Wächter** → Prototyp `prototypen/objekt-status-dashboard/` (enthält auch Rang 4 und 5)
2. **Wöchentlicher Eigentümer-Bericht** als Entwurf → `prototypen/eigentuemer-bericht/` (mit Make-Blueprint-Entwurf)
3. **Notar-Datenblatt** mit Pflichtfeld- und Plausibilitätsprüfung → `prototypen/notar-datenblatt/`
4. Eskalationsstufen für die Hausverwaltungs-Nachforderung (7/14/21 Tage), als Ausbau deines bestehenden Make-Szenarios
5. Pflichtangaben-Check Energieausweis vor Veröffentlichung (§ 87, siehe Hinweis unten)

Schnelle Gewinne ohne Eigenbau (bei onOffice all-in je etwa 1 Tag Konfiguration): Bewertungsstrecke nach Abschluss, Nachfassen von Eigentümer-Leads, Jahres-Mail an frühere Kunden.

Als Produkt für viele Makler empfohlen: Prozess-Check als Türöffner → Bewertungs-Kit und Pflichtangaben-Prüfer (klein, schnell verkaufbar) → „Objekt-Ampel“ als Kernprodukt.

## Als Erstes anschauen (ca. 30 Minuten)

1. **GitHub verbinden, damit der Stand ins Repository kommt.** Der Push scheiterte die ganze Nacht mit 403. Verbinde GitHub unter https://claude.ai/connect-github und installiere die Claude-GitHub-App für `JustinIgl/jivo-business` (https://github.com/apps/claude/installations/select_target). Danach kann ich `claude/nacht-gesamt` pushen. Bis dahin: `git clone -b claude/nacht-gesamt /mnt/project-files/jivo-business/gesamt.bundle`
2. **Screenshots der Prototypen** in `prototypen/*/screenshots/`, am besten zuerst die Objekt-Status-Übersicht (`start-desktop.png`, `fristen-desktop.png`).
3. **Webseite** in `website/screenshots/` (oder lokal: `cd website && npm install && npm run dev`, Port 3000).
4. **`docs/IDEEN.md` Abschnitt 4** (Top 5 mit Begründung) und **`docs/ANGEBOTE.md`** (Preise).
5. Einen Prototyp lokal starten: `cd prototypen/objekt-status-dashboard && npm install && npm run dev` → http://localhost:3001

## Entscheidungen, die du treffen musst

1. **Name:** „Jivo“ ist riskant. **JivoChat/JivoSite** ist eine verbreitete Chat-Software mit deutscher Seite und eigenen Make- und Zapier-Integrationen, also Verwechslungs- und Markenrisiko. Empfehlung: **„Ablaufwerk“** oder **„Klarlauf“**. Marke beim DPMA und EUIPO sowie Domain musst du selbst prüfen (Checkliste in `docs/NAMEN.md`). Der Name steht zentral in `website/lib/inhalte.ts` und ist dort schnell getauscht.
2. **Nebentätigkeit mit dem Ausbildungsbetrieb klären, bevor irgendetwas veröffentlicht wird** (Webseite, LinkedIn, Google-Profil). Schriftlich, mit kurzer Beschreibung von Kunden und Umfang. Die Webseite nennt deinen Ausbildungsbetrieb bewusst nicht.
3. **Kleinunternehmerregelung ja oder nein** (Grenzen 25.000 € Vorjahr / 100.000 € laufendes Jahr). Für Geschäftskunden wie Makler kaum ein Unterschied; Details in `docs/recherche/05-rechtliches.md` und `docs/ANGEBOTE.md`. Bitte mit Steuerberatung oder Finanzamt bestätigen.
4. **Preise bestätigen** (Vorschlag, Kalkulationssatz 70 €/h): Prozess-Check 390 € (wird ab 1.500 € Auftrag angerechnet), Automatisierung 490 / 990 / 1.900 €, Web-App ab 2.900 €, Betreuung 49 / 99 / 179 € pro Monat.
5. **Welchen Prototyp du BEG zuerst zeigst.** Empfehlung: Objekt-Status-Übersicht, weil sie Unterlagen, Fristen und Pflichtangaben bündelt und den Unterlagen-Scan nur lesend ergänzt.

## Offene Fragen

- **Welche onOffice-Version und Module hat BEG?** Ohne „enterprise all-in“ gibt es keinen Prozessmanager und keine API; davon hängen fast alle Ideen ab.
- **AV-Vertrag mit BEG:** Ist schon einer abgeschlossen? Für den Unterlagen-Scan und jede weitere Automatisierung ist er nötig.
- ~~GEG/GModG ab 01.01.2027~~ **Erledigt am 11.12. vormittags:** Regeln im Objekt-Status-Prototyp richten sich jetzt nach dem Ausstellungsdatum des Ausweises (alt/neu), Quellen im README des Prototyps. Offen bleibt nur die Prüfung gegen den BGBl.-Volltext und das amtliche Ausweis-Muster (war am 24.11.2026 noch Entwurf).
- **Annahmen über BEG** (2–5 Personen, ca. 10 aktive Objekte, ca. 60 Anfragen pro Monat) sind geschätzt. Der Prozess-Check-Fragenkatalog in `docs/ANGEBOTE.md` hilft, sie mit BEG zu bestätigen.
- **onOffice-Feldnamen im Make-Blueprint** sind Annahmen und erst mit echtem API-Zugang prüfbar.
- **IHK-Prüfungstermine** fehlen im Fahrplan (Platzhalter in `docs/FAHRPLAN.md`).

Hinweis: Rechtliche Inhalte sind ein Überblick, keine Rechtsberatung. Impressum und Datenschutz der Webseite sind nur Gliederungen und müssen geprüft werden.
