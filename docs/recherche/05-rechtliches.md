# Thema 5 – Rechtliches und Formales für die nebenberufliche Selbstständigkeit (Überblick)

Recherche: 10.12.2026. **Keine Rechtsberatung, keine Steuerberatung.** Nur ein Überblick mit Quellen, damit Justin weiß, welche Fragen er klären muss. Für verbindliche Auskünfte: IHK Heilbronn-Franken (kostenlose Gründungsberatung), Finanzamt, Steuerberater, ggf. Rechtsanwalt. Ob Justin bereits ein Gewerbe angemeldet hat, ist hier nicht bekannt.

## Kurzfazit – die wichtigsten Punkte

1. **Ausbildungsvertrag zuerst prüfen.** Nebentätigkeiten sind für Azubis grundsätzlich erlaubt, aber manche Verträge/Tarifverträge verlangen eine **Anzeige oder Zustimmung**. Keine Konkurrenztätigkeit zum Ausbildungsbetrieb ohne Einwilligung, Ausbildung darf nicht leiden, nicht während Krankschreibung/Urlaub entgegen dem Erholungszweck arbeiten. → Mit Ausbilder/Personalabteilung schriftlich klären.
2. **Anmelden:** Automatisierung/Web-Apps für Firmen ist in der Praxis meist **Gewerbe** (Gewerbeamt → automatisch Finanzamt, IHK, Berufsgenossenschaft). Freiberuflich (nur Finanzamt) nur, wenn die Tätigkeit „ingenieurähnlich“ ist – das wird eng ausgelegt und ist ohne Studium schwer zu belegen. Gewerbesteuer fällt erst ab 24.500 € Gewerbeertrag (Freibetrag für Einzelunternehmer) an.
3. **Kleinunternehmerregelung (seit 2025):** Vorjahresumsatz ≤ 25.000 € netto und im laufenden Jahr ≤ 100.000 €; beim Überschreiten von 100.000 € **sofort** Regelbesteuerung. Keine Umsatzsteuer auf Rechnungen, dafür kein Vorsteuerabzug. Kleinunternehmer müssen **E-Rechnungen empfangen** können, dürfen selbst aber weiter PDF-Rechnungen schreiben. Verzicht bindet 5 Jahre.
4. **Datenschutz ist bei Justins Geschäftsmodell zentral:** Wer für Kunden Systeme betreibt oder wartet, die personenbezogene Daten verarbeiten (Unterlagen-Scan, Make-Szenarien mit Interessentendaten), ist in der Regel **Auftragsverarbeiter** → **AV-Vertrag nach Art. 28 DSGVO** mit jedem Kunden, Liste der Unterauftragsverarbeiter (z. B. Vercel, Neon, Make, KI-Anbieter), technische und organisatorische Maßnahmen (TOMs), ggf. Drittlandtransfer-Grundlage.
5. **Haftung absichern:** Fehler in Automatisierungen verursachen meist **reine Vermögensschäden** (falsche Mail, Frist verpasst, Datenverlust), die eine normale Haftpflicht nicht deckt → **IT-Haftpflicht/Vermögensschadenhaftpflicht** prüfen; im Vertrag Haftung begrenzen, Leistungsumfang klar definieren.

## 1. Gewerbe oder freier Beruf

| Aspekt | Gewerbe | Freier Beruf |
|---|---|---|
| Anmeldung | Gewerbeamt (Gewerbeanmeldung, ca. 20–60 € Gebühr je nach Gemeinde) | Finanzamt (Fragebogen zur steuerlichen Erfassung über ELSTER) |
| Gewerbesteuer | ja, ab 24.500 € Gewerbeertrag | nein |
| IHK-Mitgliedschaft | Pflicht (Beitrag bei kleinen Gewinnen oft befreit/gering) | nein |
| Kriterium | Gewinnerzielung im allgemeinen Wirtschaftsverkehr | besondere Qualifikation, persönlich, eigenverantwortlich, fachlich unabhängig; bei IT „ingenieurähnlich“, objektiv Hochschulniveau |

- Entscheidend ist die **tatsächliche Tätigkeit**, nicht die Bezeichnung. Steuer- und Gewerberecht können zu unterschiedlichen Ergebnissen kommen.
- Mischtätigkeiten (z. B. Beratung + Tool-Weiterverkauf) sauber trennen, sonst droht Einordnung als insgesamt gewerblich.
- **Empfehlung für den Überblick:** Gewerbe anmelden ist der risikoärmere Standard; mit IHK-Gründungsberatung bestätigen.
- Weitere Meldungen: gesetzliche Krankenkasse informieren (prüft Haupt-/Nebenberuflichkeit), Berufsgenossenschaft (Anmeldung binnen einer Woche), Rentenversicherung (Pflicht bei bestimmten Selbstständigen; bei geringfügigem Umfang frei).

## 2. Kleinunternehmerregelung (§ 19 UStG, Fassung seit 01.01.2025)
- Grenzen: Vorjahr ≤ 25.000 € netto, laufendes Jahr ≤ 100.000 €. Wie die Grenzen im Gründungsjahr anzuwenden sind, in den gelesenen Quellen nicht eindeutig – mit Finanzamt/Steuerberater klären.
- Rechnungen ohne Umsatzsteuer, mit Hinweis auf die Steuerbefreiung nach § 19 UStG.
- Keine USt-Voranmeldungen; Finanzamt kann im Einzelfall Erklärungen verlangen.
- E-Rechnung: Empfang muss möglich sein (E-Mail-Postfach reicht in der Regel), Ausstellung nicht Pflicht.
- Für B2B-Kunden ist fehlende Umsatzsteuer meist neutral (sie könnten sie ohnehin als Vorsteuer abziehen) – bei Kalkulation also Nettopreise wie ein Regelbesteuerter denken.

## 3. Impressum und Datenschutz auf der eigenen Webseite
- **Impressum (§ 5 Digitale-Dienste-Gesetz, DDG):** Name, **ladungsfähige Anschrift** (kein Postfach), E-Mail, schnelle Kontaktmöglichkeit (in der Regel Telefon), ggf. USt-IdNr./Wirtschafts-ID. Leicht erkennbar und ständig erreichbar (Footer). Hinweis zur Verbraucherstreitbeilegung: Kleinstunternehmen ausgenommen; die EU-OS-Plattform wurde am 20.07.2025 eingestellt → Link darauf entfernen. Bußgeld bis 50.000 €, Abmahnrisiko.
- **Privatadresse-Problem:** Die ladungsfähige Anschrift wird öffentlich. Alternativen (Geschäftsadresse/Coworking mit Zustellbarkeit) prüfen – rechtlich klären, ob die gewählte Adresse ladungsfähig ist.
- **Datenschutzerklärung (Art. 13 DSGVO):** Hosting, Kontaktformular, Cookies/Tracking (möglichst keines → kein Cookie-Banner nötig), Schriftarten lokal einbinden, Auftragsverarbeiter nennen, Betroffenenrechte.
- **Generatoren** (z. B. e-recht24, datenschutz-generator.de, IHK-Merkblätter) helfen als Start, ersetzen keine Prüfung. Website-Texte im Repository daher mit Hinweis „muss rechtlich geprüft werden“.

## 4. Auftragsverarbeitung (AVV) und Datenschutz bei Kundenprojekten
- Art. 28 DSGVO: Wer im Auftrag personenbezogene Daten verarbeitet (Hosting/Betrieb einer App, Wartung mit Datenzugriff, Make-Szenarien), braucht einen AV-Vertrag. Kunde = Verantwortlicher, Justin = Auftragsverarbeiter.
- Typische Gliederung (Muster des Bayerischen Landesamts für Datenschutzaufsicht): Gegenstand/Dauer; Art und Zweck, Datenarten, Betroffene; Weisungsrechte; Pflichten des Auftragsverarbeiters; Meldung von Datenpannen; **Unterauftragsverarbeiter** (vorherige Genehmigung, schriftlich; gleiche Pflichten weitergeben; Drittland nur nach Art. 44 ff.); TOMs mit regelmäßiger Überprüfung; Rückgabe/Löschung nach Vertragsende; Vergütung, Haftung.
- **Unterauftragsverarbeiter-Liste** für Justins Stack führen: Hosting (Vercel), Datenbank (Neon), Make, KI-API-Anbieter, E-Mail-Versand. Bei US-Anbietern: EU-Region wählen, wenn möglich; DPA des Anbieters abschließen; Übermittlungsgrundlage (z. B. EU-US Data Privacy Framework oder Standardvertragsklauseln) dokumentieren.
- **KI-spezifisch:** Kein Training auf Kundendaten (API-Bedingungen prüfen), so wenig personenbezogene Daten wie möglich an die KI senden (z. B. Ausweise/Grundbuch-Personenangaben nicht unnötig), Löschfristen.
- Bei Ausweisdokumenten (GwG-Identifizierung im Maklerbüro) besonders zurückhaltend sein – hohes Schutzniveau.

## 5. KI-Verordnung (EU AI Act) – was für Justins Lösungen gilt
- Seit **02.08.2026** gelten Transparenzpflichten: Menschen müssen erkennen, dass sie mit einer KI interagieren (Chatbots, KI-Telefon, **automatische KI-E-Mail-Antworten**) – Hinweis zu Beginn der Interaktion. KI-erzeugte, täuschend echte Bilder/Videos (Deepfakes, z. B. KI-Foto eines Gebäudes) müssen gekennzeichnet werden; virtuelles Home-Staging daher kennzeichnen.
- KI-Texte über Angelegenheiten von öffentlichem Interesse müssen gekennzeichnet werden, es sei denn, ein Mensch prüft und verantwortet sie; Produktbeschreibungen (z. B. Exposé-Texte) fallen nicht darunter.
- Zusätzlich gilt seit 02.02.2025 die Pflicht zur **KI-Kompetenz** (Art. 4) für Unternehmen, die KI einsetzen – kurze Einweisung der Kundenmitarbeitenden ist ein sinnvoller Bestandteil von Justins Leistungen. (Ob es durch das EU-Paket „Digital Omnibus“ Erleichterungen gab, war in den gelesenen Quellen nicht erwähnt – bei Bedarf prüfen.)
- → Design-Regel für alle Prototypen: **Mensch gibt frei** (Entwürfe statt automatischer Versand), KI-Hinweis bei direkter Kommunikation.

## 6. Verträge und Haftung
- **Vertragsart klären:** Werkvertrag (Erfolg geschuldet, Abnahme, Gewährleistung) für „Automatisierung X bauen“; Dienstvertrag (Tätigkeit geschuldet) für Beratung, Betreuung, Wartung. Im Angebot klar trennen.
- **Leistungsbeschreibung** präzise (was ist enthalten, was nicht, welche Systeme/Accounts stellt der Kunde), Mitwirkungspflichten des Kunden (Zugänge, Tests, Freigaben), Abnahme.
- **Haftungsbegrenzung** in AGB/Vertrag (z. B. auf Auftragswert, Ausschluss für leichte Fahrlässigkeit außer bei wesentlichen Pflichten) – Grenzen des AGB-Rechts beachten, von Fachanwalt formulieren lassen.
- **Nutzungsrechte** am Code/an Szenarien regeln (Kunde erhält einfaches oder ausschließliches Nutzungsrecht? Wiederverwendung von Bausteinen bei anderen Kunden erlaubt?).
- **Accounts auf Kundenname:** Make-, KI-, Hosting-Konten möglichst beim Kunden (Kosten/Verantwortung dort), Justin als Mitglied – vermeidet Weiterberechnung und Haftung für Drittanbieter.
- **Versicherung:** IT-Haftpflicht/Vermögensschadenhaftpflicht; deckt u. a. Programmierfehler, Fristversäumnisse, Datenschutzverletzungen, passiver Rechtsschutz bei unberechtigten Forderungen. Schäden sind laut Branchenblog oft fünf- bis sechsstellig. Prämien und Deckungssummen individuell vergleichen (keine belastbaren Zahlen in den gelesenen Quellen); Betriebshaftpflicht deckt in der Regel nur Personen-/Sachschäden.

## 7. Weitere Formalien (Checkliste zum Klären)
- [ ] Ausbildungsvertrag/Tarifvertrag auf Nebentätigkeitsklausel prüfen, Ausbildungsbetrieb informieren
- [ ] Gewerbe vs. freier Beruf mit IHK klären, anmelden
- [ ] Fragebogen zur steuerlichen Erfassung (ELSTER), Entscheidung Kleinunternehmer
- [ ] Krankenkasse, Berufsgenossenschaft informieren
- [ ] Geschäftskonto (nicht Pflicht bei Einzelunternehmen, aber empfehlenswert), einfache Buchhaltung (EÜR), Belege 8–10 Jahre aufbewahren
- [ ] AV-Vertrag mit BEG (falls noch nicht vorhanden!) inkl. Unterauftragsverarbeiter-Liste
- [ ] Angebots-/Vertragsvorlage mit Leistungsumfang, Haftung, Nutzungsrechten (anwaltlich prüfen lassen)
- [ ] IT-Haftpflicht vergleichen
- [ ] Impressum/Datenschutz der Webseite prüfen lassen, Adressfrage klären
- [ ] Name/Marke: DPMA/EUIPO-Recherche, Domain (siehe Block 4 `NAMEN.md`)

## Quellen (abgerufen 10.12.2026)
- IHK Schleswig-Holstein: Neue nationale Kleinunternehmerregelung – https://www.ihk.de/schleswig-holstein/recht/steuern/aktuelles/neue-nationale-kleinunternehmerregelung-6490142
- IHK München: Kleinunternehmerregelung – https://www.ihk-muenchen.de/ratgeber/steuern/steuerarten/umsatzsteuer/kleinunternehmerregelung/
- IHK Schwaben: Abgrenzung Gewerbe/freie Berufe – https://www.ihk.de/schwaben/produktmarken/recht-und-steuern/gewerbe-und-handwerksrecht/abgrenzung-gewerbe-freie-berufe-2990986
- Existenzgründungsportal BMWK: Softwareentwickler und IT-Berater – freiberuflich oder gewerblich? (Stand 12/2020) – https://www.existenzgruendungsportal.de/Redaktion/DE/BMWK-Infopool/Antworten/Gruendungsplanung/Freie-Berufe/beratende-Taetig/Software-Entwickler-und-IT-Berater-freiberufliche-oder-gewerbliche-Taetigkeit
- Existenzgründungsportal BMWK: Selbstständig während der Ausbildung (Stand 10/2020) – https://www.existenzgruendungsportal.de/Redaktion/DE/BMWK-Infopool/Antworten/Gruendungsplanung/Studenten-Schueler/Selbstaendig-waehrend-Ausbildung-Anmeldung
- IHK Düsseldorf: Nebentätigkeiten in der Ausbildung – https://www.ihk.de/duesseldorf/ausbildung/ausbildung-von-a-z/nebentaetigkeiten-2596770
- IHK Dresden: Impressumspflicht – https://www.ihk.de/dresden/hauptnavigation/recht-steuern/merkblaetter-von-a-bis-z/impressum--6697212
- BayLDA: Muster Auftragsverarbeitungsvertrag – https://www.lda.bayern.de/media/muster_adv.pdf
- Bitkom: Leitfaden Auftragsverarbeitung (12/2025) – https://www.bitkom.org/sites/main/files/2025-12/bitkom-leitfaden-auftragsverarbeitung.pdf
- IHK Halle-Dessau: Transparenzpflichten nach der KI-Verordnung – https://www.ihk.de/halle/recht/transparenzpflichten-nach-der-ki-verordnung-7172022
- freelancermap: IT-Haftpflichtversicherung für Freiberufler – https://www.freelancermap.de/blog/?p=17963
- Gründerplattform: B2B-Kundengewinnung (u. a. UWG-Hinweise) – https://gruenderplattform.de/startup-gruenden/b2b-kundengewinnung
