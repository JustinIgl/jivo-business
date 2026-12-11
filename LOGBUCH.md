# LOGBUCH

Zeiten in deutscher Zeit (MEZ).

## 10.12.2026, 23:57 – Start
- Erledigt: Repository geprüft (nur README). `PLAN.md` und `LOGBUCH.md` angelegt, Ordner `docs/recherche/` vorbereitet.
- Entscheidung: Gearbeitet wird auf dem Branch `claude/project-thread-bttv7o` statt direkt auf `main`, weil die Arbeitsumgebung Pushes nur auf diesen Branch erlaubt.
- Problem: Push zu GitHub schlägt fehl (403: „Claude doesn't have GitHub access to JustinIgl/jivo-business“). Die Claude-GitHub-App ist für das Repository offenbar nicht installiert bzw. GitHub nicht verbunden. Lesen klappt, Schreiben nicht.
- Annahme/Umgehung: Ich committe lokal weiter und lege nach jedem Schritt eine vollständige Kopie samt Git-Bundle in den Projektordner `/mnt/project-files/jivo-business/` (bleibt erhalten). Für Justin morgen: GitHub unter https://claude.ai/connect-github verbinden bzw. die Claude-App auf dem Repo installieren, dann kann alles mit einem Push übernommen werden.
- Entscheidung: Die Blöcke werden in getrennten Arbeitssitzungen erledigt (Block 1 zuerst). Jede Sitzung liest vorher dieses Logbuch.
- Als Nächstes: Recherche Thema 1 (Zeitfresser im Maklerbüro).

## 10.12.2026, 23:58
- Erledigt: Recherche Thema 1 (Zeitfresser im Maklerbüro) in `docs/recherche/01-zeitfresser-maklerbuero.md`.
- Hinweis: Viele Zeitangaben aus Branchenblogs sind Autorenschätzungen und so gekennzeichnet.
- Push weiterhin nicht möglich (403), Kopie in `/mnt/project-files/jivo-business/` aktualisiert.
- Als Nächstes: Thema 2 (onOffice).

## 11.12.2026, 00:00
- Erledigt: Recherche Thema 2 (onOffice) in `docs/recherche/02-onoffice-funktionen-luecken.md`.
- Erkenntnis: Keine offizielle onOffice-App in Make; Weg ist Prozessmanager-Webhook → Make → API. CoMakler (Marketplace) überschneidet sich mit dem Unterlagen-Scan.
- Annahme: BEG-Version von onOffice unbekannt, als offene Frage notiert.
- Als Nächstes: Thema 3 (Wettbewerber).

## 11.12.2026, 00:02
- Erledigt: Recherche Thema 3 (Wettbewerber) in `docs/recherche/03-wettbewerber.md`.
- Erkenntnis: Makler-Spezialisten (InnoBrain, PropCon, onOffice Consulting) nennen keine Preise; Anker für Pakete: KMU-Automatisierer mit Setup ab 500/1.500/5.000 € + Wartung 79–199 €/Monat. CoMakler ist direkter Wettbewerber zum Unterlagen-Scan.
- Hinweis: Eine gefundene „Preisübersicht Maklersoftware“ betraf Versicherungsmakler-Software und wurde bewusst nicht verwendet.
- Als Nächstes: Thema 4 (Marketing).

## 11.12.2026, 00:04
- Erledigt: Recherche Thema 4 (Marketing) in `docs/recherche/04-marketing-b2b.md`.
- Erkenntnis: Empfehlungen + Fallstudie + Preistransparenz vor Reichweite; LinkedIn mit wenig Aufwand, Instagram nur Zweitverwertung; Google-Profil als Einzugsgebiet ohne Adresse, Bewertungen ohne Anreize/Filter.
- Als Nächstes: Thema 5 (Rechtliches).

## 11.12.2026, 00:06
- Erledigt: Recherche Thema 5 (Rechtliches) in `docs/recherche/05-rechtliches.md` und Übersicht `docs/recherche/README.md` mit Querschnitts-Erkenntnissen und Design-Regeln für Block 2/3.
- **Block 1 (Recherche) ist abgeschlossen.**
- Offen/Blocker: Push zu GitHub weiterhin 403; aktueller Stand liegt als Git-Bundle und Dateikopie in `/mnt/project-files/jivo-business/`.
- Als Nächstes: Block 2 (`docs/IDEEN.md`) in einer neuen Arbeitssitzung – vorher dieses Logbuch und `docs/recherche/README.md` lesen.

## 11.12.2026, 00:25 – Block 2 (Ideen und Bewertung)
- Erledigt: `docs/IDEEN.md` mit 24 Ideen für BEG (je Problem, Lösung, „onOffice kann das schon?“, Tools/Zugänge, Aufwand, Zeitersparnis/Monat, Risiken/Datenschutz), Bewertungsmatrix (Priorität = 2×Nutzen − Aufwand − (Risiko−1)), Top 5, Top 3 für Prototypen, 10 Produktideen, Liste bewusst verworfener Ideen.
- Annahmen (nicht bestätigt): BEG 2–5 Personen, ~10 aktive Objekte, ~3 Verkäufe, ~60 Anfragen, ~15 Besichtigungen pro Monat; onOffice-Version unbekannt. Alle Zeitangaben sind Schätzungen.
- Entscheidung Top 5: 1 Objekt-Status-Dashboard mit Fristen-Wächter, 2 Eigentümer-Vermarktungsbericht, 3 Notar-Datenblatt, 4 Fristen-/Eskalationsstufe für die HV-Nachforderung, 5 Pflichtangaben-Check (§ 87 GEG). Rang 4 und 5 haben in der Formel gleich hohe Werte, sind aber klein und werden als Regeln in Prototyp 1 mitgebaut; reine onOffice-Prozessmanager-Konfigurationen (Bewertungsstrecke, Lead-Nachfassen) als „schnelle Gewinne“ statt Top 5 geführt.
- Entscheidung Top 3 für Block 3: P1 `prototypen/objekt-status-dashboard/` (Next.js), P2 `prototypen/eigentuemer-bericht/` (Make-Blueprint-Entwurf + TS-Generator mit Vorschau), P3 `prototypen/notar-datenblatt/` (Next.js). Alle mit Mock-CRM-Adapter.
- Grenze beachtet: Ideen zum Unterlagen-Scan (WEG-Protokoll-Radar, Lese-Schnittstelle) nur als Text-Konzept.
- Push weiterhin nicht möglich (403); Stand nach `/mnt/project-files/jivo-business/` gespiegelt.
- Als Nächstes: Block 3 (Prototypen) in neuer Arbeitssitzung – vorher `docs/IDEEN.md` Abschnitt 5 lesen.

## 11.12.2026, 00:35 – Block 3, Prototyp 1 (Objekt-Status mit Fristen-Wächter)
- Erledigt: `prototypen/objekt-status-dashboard/` (Next.js 16, TypeScript): Übersicht mit Ampeln je Bereich (Unterlagen, Pflichtangaben, Vermarktung, Finanzierung, Notar), Objekt-Detail mit offenen Punkten und „nächstem Schritt“, Fristenliste über alle Objekte. Regeln: Grundbuchauszug > 3 Monate, Energieausweis-Ablauf, Zwei-Wochen-Frist Notarentwurf, Finanzierung, HV-Eskalation 7/14/21 Tage (Top 4), Pflichtangaben § 87 inkl. Kennwert-Typ und Klassen-Plausibilität (Top 5). 10 erfundene Objekte, 54 Tests grün, Screenshots 390 px + Desktop.
- Erkenntnis: Das GEG heißt seit 29.07.2026 „Gebäudemodernisierungsgesetz“ (GModG), § 87 unverändert; zum 01.01.2027 sind Änderungen bei Energieausweisen angekündigt → im README als Prüfpunkt vermerkt.
- Entscheidung: Zwei-Wochen-Frist (§ 17 Abs. 2a BeurkG) nur bei Verbraucherverträgen (Unternehmer ↔ Verbraucher) als Pflicht gewertet, bei privat ↔ privat nur Hinweis.
- Entscheidung: Fester Demo-Stichtag 11.12.2026 (per `STICHTAG` änderbar), damit Beispieldaten und Screenshots stabil sind.
- Entscheidung: Gemeinsames Screenshot-Skript `prototypen/werkzeuge/screenshots.mjs` (Playwright) für alle Prototypen.
- Ablage: Arbeitsbranch `claude/project-thread-2aaf9q` (aufbauend auf `claude/project-thread-bttv7o`). Weil Block 4 parallel läuft, spiegele ich nach `/mnt/project-files/jivo-business/block3/` und `block3.bundle`, nicht nach `repo/`, damit sich die Threads nichts überschreiben.
- Als Nächstes: Prototyp 2 (Eigentümer-Bericht).

## 11.12.2026, 00:55 – Block 3, Prototyp 2 (Eigentümer-Wochenbericht)
- Erledigt: `prototypen/eigentuemer-bericht/`: Berichtsgenerator (Kennzahlen Woche/Vorwoche/seit Start, Kanäle, Feedback-Themen, Textbausteine, HTML- und Text-Mail), Vorschau-App (Next.js) mit Wochenauswahl und Feld für den persönlichen Satz, Schnittstelle `POST /api/bericht` für Make, Make-Blueprint-Entwurf + Anleitung. 27 Tests grün, Screenshots 390 px + Desktop.
- Entscheidung: Make liest onOffice und legt den Entwurf an, die Berichtslogik liegt in einem kleinen, testbaren Dienst (statt komplexer Text-Templates in Make). Nur Entwurf, kein Versand.
- Entscheidung: Keine KI im Standard. KI-Schnittstelle vorbereitet, Prompt enthält nur Zahlen/Themen (getestet). Datenschutz-Prüfung findet Interessentennamen, E-Mails, interne Notizen und Angebotsbeträge im Bericht; ein Make-Filter stoppt dann den Entwurf.
- Hinweis: Modulnamen im Blueprint aus dem Make-Modulkatalog gelesen (nur lesend, nichts angelegt), Blueprint-Struktur gegen das Make-Schema validiert. onOffice-Feldnamen sind Annahmen → in der Anleitung als offen markiert.
- Als Nächstes: Prototyp 3 (Notar-Datenblatt).

## 11.12.2026, 01:20 – Block 3, Prototyp 3 (Notar-Datenblatt) und Abschluss Block 3
- Erledigt: `prototypen/notar-datenblatt/`: Formular vorbefüllt aus Beispieldaten, Live-Prüfliste mit Sprung zum Feld, Datenblatt (druckbar/PDF über Browser), Mail-Entwurf an das Notariat mit Liste offener Punkte. Prüfregeln: Pflichtfelder, Minderjährigkeit am Termin, Steuer-ID (Prüfziffer ISO 7064 + Ziffernregeln), Miteigentumsanteil, Erwerbsanteile, Zwei-Wochen-Frist (nur Verbrauchervertrag), Inventar > 15 %, Übergabe vor Termin, Finanzierung, Grundschuld, Halbteilung Provision (§§ 656c/d BGB), Hinweise § 1365 BGB, § 12 WEG, Vermietung. 42 Tests grün, Screenshots 390 px + Desktop.
- Entscheidung: Keine KI und keine Speicherung (Geburtsdaten, Steuer-IDs). Daten leben nur im Browser.
- Entscheidung: Steuer-IDs in den Beispieldaten sind formal gültig berechnet, aber erfunden; im README vermerkt.
- `prototypen/README.md` als Übersicht, `PLAN.md` Block 3 abgehakt.
- **Block 3 (Prototypen) ist abgeschlossen.** Summe: 3 Prototypen, 123 Tests.
- Offen/Blocker: Push zu GitHub weiterhin 403. Stand liegt als `block3.bundle` (Branch `claude/project-thread-2aaf9q`, baut auf Block 1+2 auf) und als Dateikopie in `/mnt/project-files/jivo-business/block3/`.
- Als Nächstes: Zusammenführen mit Block 4 und Block 5 (`MORGEN.md`).

<!-- Block 4 lief parallel zu Block 3 in einem eigenen Logbuch (LOGBUCH-BLOCK4.md, Branch claude/block4-business). Die Einträge sind hier beim Zusammenführen übernommen; Zeiten überschneiden sich deshalb mit Block 3. -->

## 11.12.2026, 00:30 – Block 4, Webseite und Angebote
- Erledigt: `website/` (Next.js 16, statischer Export, mobil zuerst, keine externen Ressourcen, `noindex`), Kontaktformular als Platzhalter ohne Versand, Impressum/Datenschutz als Gliederung mit Hinweis „muss rechtlich geprüft werden“, Fallstudie nur als „[Fallstudie folgt nach Freigabe]“. 20 Tests grün (inkl. automatischer Prüfung der festen Grenzen). Screenshots 390 px und Desktop in `website/screenshots/`.
- Erledigt: `docs/ANGEBOTE.md` mit Paketen, Preisherleitung, Angebotsvorlage und Prozess-Check-Fragenkatalog.
- Entscheidungen:
  - Kalkulationssatz 70 €/h, nach außen nur Festpreise (Abgrenzung zu Wettbewerbern ohne Preise).
  - Prozess-Check 390 € (bei Auftrag ab 1.500 € angerechnet), Automatisierung ab 490 € (S/M/L 490/990/1.900 €), Web-App ab 2.900 €, Betreuung 49/99/179 €/Monat.
  - Ausbildungsbetrieb wird auf der Webseite nicht genannt (Empfehlung aus Recherche Thema 4/5); nur „angehender Fachinformatiker“.
  - Kein Tailwind, keine Google Fonts: Systemschrift, eigenes CSS → schnell und ohne Datenschutzthema.
  - Playwright nicht als Abhängigkeit (großer Download); Anleitung in README.
- Als Nächstes: `docs/MARKETING.md`.

## 11.12.2026, 00:45 – Block 4, Marketing
- Erledigt: `docs/MARKETING.md` – Positionierung (mit ehrlichen Schwächen), Zielgruppe, 3 Slogans, 4-Wochen-Plan LinkedIn + Instagram mit Textentwürfen, Google-Profil (Einzugsgebiet ohne Adresse, Beschreibung, Bewertungsregeln), Empfehlungsprozess mit Vorlagen, Fallstudien-Vorbereitung, Kennzahlen.
- Entscheidungen: Slogan-Empfehlung „Weniger Hinterhertelefonieren. Mehr Zeit für Kunden.“; Beiträge zeigen nur Prototypen mit Beispieldaten; Kundenprojekt erst nach Freigabe; 1 Beitrag/Woche statt mehr (Zeitbudget).
- Als Nächstes: `docs/NAMEN.md`.

## 11.12.2026, 00:55 – Block 4, Namen
- Erledigt: `docs/NAMEN.md` – 15 Vorschläge mit Bewertung, Prüf-Checkliste DPMA/EUIPO/Domain.
- **Wichtiger Fund:** „JivoChat/JivoSite“ ist eine verbreitete Chat-Software mit deutscher Domain und eigenen Integrationen in Make und Zapier → hohes Verwechslungs-/Markenrisiko für „Jivo Automation“. Empfehlung: „Ablaufwerk“ oder „Klarlauf“ prüfen. „Taktwerk“ verworfen (Schweizer Softwarefirma gleichen Namens).
- Als Nächstes: `docs/FAHRPLAN.md`.

## 11.12.2026, 01:05 – Block 4, Fahrplan, Block 4 abgeschlossen
- Erledigt: `docs/FAHRPLAN.md` – 90 Tage (15.12.2026–14.03.2027) in 3 Phasen, 4–5 h/Woche, Prüfungsmodus, Wochenroutine, Risiken.
- Annahme: Prüfungstermine unbekannt → Platzhalter im Fahrplan, Prüfungsmodus jederzeit aktivierbar.
- **Block 4 ist abgeschlossen.** `PLAN.md` bewusst nicht angefasst (Block 3 arbeitet parallel daran); beim Zusammenführen die Block-4-Häkchen in `PLAN.md` setzen.
- Zusammenführen: `git fetch /mnt/project-files/jivo-business/block4.bundle claude/block4-business` und mergen – Block 4 ändert nur `website/`, `docs/ANGEBOTE.md`, `docs/MARKETING.md`, `docs/NAMEN.md`, `docs/FAHRPLAN.md`, `LOGBUCH-BLOCK4.md` (keine Überschneidung mit `prototypen/`).
- Als Nächstes (andere Sitzung): Block 5 `MORGEN.md` – dort den Namenskonflikt „Jivo“/JivoChat und die Nebentätigkeits-Klärung als Entscheidungen aufnehmen.

## 11.12.2026, 00:50 – Block 5 (Zusammenführen und Morgen-Bericht)
- Erledigt: Block 1+2 (`claude/project-thread-bttv7o`), Block 3 (`claude/project-thread-2aaf9q`) und Block 4 (`claude/block4-business`) ohne Konflikte auf `claude/nacht-gesamt` zusammengeführt. `LOGBUCH-BLOCK4.md` in dieses Logbuch übernommen und gelöscht, `PLAN.md` Block 4 und 5 abgehakt, `README.md` als Wegweiser.
- Geprüft: `npm ci`, Vitest, `tsc --noEmit` und `next build` in allen vier Projekten. 143/143 Tests grün, Builds fehlerfrei.
- Erledigt: `MORGEN.md` mit Ergebnissen, 5 Erkenntnissen, Top-Ideen, Einstieg, Entscheidungen und offenen Fragen.
- Hinweis zu Zeiten: Die Threads liefen teils parallel; Uhrzeiten früherer Einträge stammen aus den jeweiligen Sitzungen.
- Ablage: `/mnt/project-files/jivo-business/gesamt/` und `gesamt.bundle`, `MORGEN.md` zusätzlich direkt in `/mnt/project-files/jivo-business/`.
- **Alle 5 Blöcke sind abgeschlossen.**

## 11.12.2026, 09:45 – Fortsetzung nach MORGEN.md
- Push von `claude/nacht-gesamt` erneut versucht: weiter **403** (Claude-GitHub-App fehlt für `JustinIgl/jivo-business`). Arbeit auf Branch `claude/project-thread-20uyvk` (basiert auf `claude/nacht-gesamt`).
- **GModG ab 01.01.2027 eingearbeitet** (`prototypen/objekt-status-dashboard`): Regelsatz je Energieausweis nach Ausstellungsdatum (alt/neu), neue Pflichtangaben (Primärenergie, Ausstellungsdatum, Baujahr und Klasse auch bei Nichtwohngebäuden), neue Regeln `PA-ART`, `PA-PE`, `FW-EA-DM` (Baudenkmal-Ausnahme endet), Hinweis bei Ausweis-Ablauf ab 2027. Quellen im README des Prototyps. 66 Tests (vorher 54), `tsc` und `next build` fehlerfrei, Screenshots neu.
- Annahme: Die Neufassung von § 87 war in frei zugänglichen Quellen nur auszugsweise lesbar; die Regeln stützen sich auf übereinstimmende Fachbeiträge (Haufe, Haus & Grund, energieausweis.de). Vor Echtbetrieb gegen BGBl. 2026 I Nr. 226 und das amtliche Muster prüfen.
- **Entscheidungen vorbereitet:** `docs/ENTSCHEIDUNGEN.md` (7 Entscheidungen mit Empfehlung und der Stelle, die danach geändert wird), Vorlagen in `docs/vorlagen/` (Nebentätigkeits-Anzeige, Fragen an BEG zu onOffice/AVV, AV-Vertrag-Gerüst).
- Webseite: Umsatzsteuer-Hinweis hängt jetzt an einem Schalter `kleinunternehmer` in `website/lib/inhalte.ts` (offen = Platzhalter). 24 Tests (vorher 20).
- Nichts veröffentlicht, versendet oder deployt; nur erfundene Daten; `unterlagen-scan` nicht angefasst.

## 11.12.2026, 10:40 MEZ – Block 6: weitere verkaufbare Automationen
- Auftrag: gründlich recherchieren, was sich schnell und wiederholt verkaufen lässt (Makler und andere kleine Firmen), die besten 3–5 als Prototypen bauen, Preise und Empfehlung. Branch `claude/project-thread-f6goss` auf `claude/project-thread-20uyvk`.
- Recherche: `docs/recherche/06-weitere-maerkte-und-pakete.md`. Wichtigste Funde: Antwortquoten im Handwerk (Aroundhome: Dachdecker 37 von 100), Angebote werden selten nachgefasst, Bewertungsbitten per Mail nur mit Einwilligung (BGH VI ZR 225/17), Personalmangel in Steuerkanzleien (STAX 2024), E-Rechnungs-Ausstellungspflicht ab 01.01.2027 (> 800.000 €) bzw. 2028.
- Entscheidung: 5 Prototypen statt 3, weil drei davon eine zusammenhängende „Auftrags-Strecke Handwerk“ bilden und der E-Rechnungs-Check kaum Bauzeit kostet. Praxen, KI-Telefon, Mahnwesen, E-Rechnungs-Viewer bewusst nicht gebaut (Begründung in der Recherche).
- Gebaut: `anfrage-assistent` (34 Tests), `angebots-nachfass` (32), `bewertungs-kit` (25), `unterlagen-erinnerer` (21), `e-rechnung-check` (18). Alle mit `tsc` und `next build` fehlerfrei, Screenshots 390 px + Desktop, Schnittstellen per `curl` geprüft. Make-Blueprint-Entwürfe für 4 Prototypen; Struktur gegen das Make-Schema geprüft (Anfrage-Assistent), nichts importiert.
- Annahmen: Stichtag Demo 11.12.2026 (Steuerbüro: 15.02.2027, mitten in der Saison); Feiertage noch nicht berücksichtigt; Preise als Vorschlag im Rahmen von ANGEBOTE.md.
- Vorstellung und Empfehlung: `docs/NEUE-PROTOTYPEN.md` (zuerst BEG: Makler-Variante Anfrage-Assistent + Bewertungs-Kit; vor Weihnachten ein Steuerbüro; im Januar zwei Handwerksbetriebe mit E-Rechnungs-Check als Einstieg).
- Nichts veröffentlicht, versendet oder deployt; nur erfundene Daten; `unterlagen-scan` nicht angefasst.
