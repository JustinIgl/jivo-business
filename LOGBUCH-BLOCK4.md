# LOGBUCH – Block 4 (Mein Business)

Eigenes Logbuch, damit es keine Konflikte mit Block 3 (parallel) gibt. Zeiten in MEZ. Branch: `claude/block4-business` (Basis `c2b75e1`).
Push zu GitHub nicht möglich (403) → Stand liegt in `/mnt/project-files/jivo-business/block4/` und `block4.bundle`.

## 11.12.2026, 00:30 – Webseite und Angebote
- Erledigt: `website/` (Next.js 16, statischer Export, mobil zuerst, keine externen Ressourcen, `noindex`), Kontaktformular als Platzhalter ohne Versand, Impressum/Datenschutz als Gliederung mit Hinweis „muss rechtlich geprüft werden“, Fallstudie nur als „[Fallstudie folgt nach Freigabe]“. 20 Tests grün (inkl. automatischer Prüfung der festen Grenzen). Screenshots 390 px und Desktop in `website/screenshots/`.
- Erledigt: `docs/ANGEBOTE.md` mit Paketen, Preisherleitung, Angebotsvorlage und Prozess-Check-Fragenkatalog.
- Entscheidungen:
  - Kalkulationssatz 70 €/h, nach außen nur Festpreise (Abgrenzung zu Wettbewerbern ohne Preise).
  - Prozess-Check 390 € (bei Auftrag ab 1.500 € angerechnet), Automatisierung ab 490 € (S/M/L 490/990/1.900 €), Web-App ab 2.900 €, Betreuung 49/99/179 €/Monat.
  - Ausbildungsbetrieb wird auf der Webseite nicht genannt (Empfehlung aus Recherche Thema 4/5); nur „angehender Fachinformatiker“.
  - Kein Tailwind, keine Google Fonts: Systemschrift, eigenes CSS → schnell und ohne Datenschutzthema.
  - Playwright nicht als Abhängigkeit (großer Download); Anleitung in README.
- Als Nächstes: `docs/MARKETING.md`.

## 11.12.2026, 00:45 – Marketing
- Erledigt: `docs/MARKETING.md` – Positionierung (mit ehrlichen Schwächen), Zielgruppe, 3 Slogans, 4-Wochen-Plan LinkedIn + Instagram mit Textentwürfen, Google-Profil (Einzugsgebiet ohne Adresse, Beschreibung, Bewertungsregeln), Empfehlungsprozess mit Vorlagen, Fallstudien-Vorbereitung, Kennzahlen.
- Entscheidungen: Slogan-Empfehlung „Weniger Hinterhertelefonieren. Mehr Zeit für Kunden.“; Beiträge zeigen nur Prototypen mit Beispieldaten; Kundenprojekt erst nach Freigabe; 1 Beitrag/Woche statt mehr (Zeitbudget).
- Als Nächstes: `docs/NAMEN.md`.

## 11.12.2026, 00:55 – Namen
- Erledigt: `docs/NAMEN.md` – 15 Vorschläge mit Bewertung, Prüf-Checkliste DPMA/EUIPO/Domain.
- **Wichtiger Fund:** „JivoChat/JivoSite“ ist eine verbreitete Chat-Software mit deutscher Domain und eigenen Integrationen in Make und Zapier → hohes Verwechslungs-/Markenrisiko für „Jivo Automation“. Empfehlung: „Ablaufwerk“ oder „Klarlauf“ prüfen. „Taktwerk“ verworfen (Schweizer Softwarefirma gleichen Namens).
- Als Nächstes: `docs/FAHRPLAN.md`.

## 11.12.2026, 01:05 – Fahrplan, Block 4 abgeschlossen
- Erledigt: `docs/FAHRPLAN.md` – 90 Tage (15.12.2026–14.03.2027) in 3 Phasen, 4–5 h/Woche, Prüfungsmodus, Wochenroutine, Risiken.
- Annahme: Prüfungstermine unbekannt → Platzhalter im Fahrplan, Prüfungsmodus jederzeit aktivierbar.
- **Block 4 ist abgeschlossen.** `PLAN.md` bewusst nicht angefasst (Block 3 arbeitet parallel daran); beim Zusammenführen die Block-4-Häkchen in `PLAN.md` setzen.
- Zusammenführen: `git fetch /mnt/project-files/jivo-business/block4.bundle claude/block4-business` und mergen – Block 4 ändert nur `website/`, `docs/ANGEBOTE.md`, `docs/MARKETING.md`, `docs/NAMEN.md`, `docs/FAHRPLAN.md`, `LOGBUCH-BLOCK4.md` (keine Überschneidung mit `prototypen/`).
- Als Nächstes (andere Sitzung): Block 5 `MORGEN.md` – dort den Namenskonflikt „Jivo“/JivoChat und die Nebentätigkeits-Klärung als Entscheidungen aufnehmen.
