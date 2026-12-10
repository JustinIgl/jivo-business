# IDEEN – Automatisierung für BEG und Produkte für viele Makler

Stand: 11.12.2026 (Block 2 der Nachtschicht). Grundlage ist die Recherche in [`docs/recherche/`](recherche/README.md). Alle Zahlen zu Aufwand und Zeitersparnis sind **eigene Schätzungen** auf Basis der Annahmen unten, keine Messungen. Sie sollen mit BEG im Prozess-Check überprüft werden.

## Inhalt
1. [Annahmen und Spielregeln](#1-annahmen-und-spielregeln)
2. [24 Ideen für BEG](#2-24-ideen-für-beg)
3. [Bewertung aller Ideen (Matrix)](#3-bewertung-aller-ideen)
4. [Top 5 mit Begründung](#4-top-5-mit-begründung)
5. [Top 3 für die Prototypen (Block 3)](#5-top-3-für-die-prototypen-block-3)
6. [10 Produktideen für viele Makler](#6-10-produktideen-für-viele-makler)
7. [Bewusst verworfen](#7-bewusst-verworfen-oder-zurückgestellt)

---

## 1. Annahmen und Spielregeln

### Annahmen über BEG (nicht bestätigt, im Prozess-Check prüfen)
| Größe | Annahme |
|---|---|
| Team | 2–5 Personen, Inhaber vermittelt selbst mit |
| Aktive Vermarktungsobjekte | ca. 10 gleichzeitig, überwiegend Verkauf, viele Eigentumswohnungen (→ WEG-Unterlagen) |
| Abschlüsse | ca. 3 Verkäufe pro Monat |
| Anfragen | ca. 60 Interessentenanfragen pro Monat |
| Besichtigungen | ca. 15 pro Monat |
| onOffice-Version | **unbekannt**. Ideen, die API oder Prozessmanager brauchen, sind mit „all-in/API“ markiert. Ohne all-in gibt es Ausweichwege (CSV-Export, E-Mail-Auslöser, manuelle Eingabe), die im Text genannt sind. |
| Bestehende Bausteine | Unterlagen-Scan (Web-App), Make-Szenarien: Suchauftrag-Angebot, Absagen, Hausverwaltungs-Nachforderung |

### Spielregeln für jede Idee (aus der Recherche)
1. **„Kann onOffice das schon?“** steht bei jeder Idee. Was onOffice selbst kann (Anfragenmanager, Exposéversand, onPointment, AI-Writer, E-Mail-KI), wird nicht nachgebaut.
2. **Mensch gibt frei:** KI erzeugt Entwürfe, nichts geht ungeprüft an Kunden, Interessenten oder Behörden.
3. **Datensparsamkeit:** so wenig personenbezogene Daten an KI wie möglich, EU-Verarbeitung bevorzugen, AV-Vertrag BEG ↔ Justin vorausgesetzt.
4. **Webhooks statt Polling** (Make-Kosten), Standardweg: onOffice-Prozessmanager → Make → onOffice-API.
5. **Unterlagen-Scan wird nicht angefasst.** Ideen, die ihn erweitern würden, sind hier nur als Text beschrieben und als „Erweiterung Unterlagen-Scan (nur Konzept)“ markiert. Prototypen werden als eigenständige Anwendungen mit Mock-Daten gebaut.
6. **Adapter-Schicht:** CRM-Zugriff immer über eine eigene Schnittstelle, damit spätere Produkte auch mit Propstack/FLOWFACT funktionieren.

### Skalen
- **Aufwand**: geschätzte Arbeitsstunden Justin bis zum produktiven Einsatz bei BEG (inkl. Test und Einweisung). Klasse 1 = < 8 h, 2 = 8–16 h, 3 = 16–30 h, 4 = 30–50 h, 5 = > 50 h.
- **Zeitersparnis**: Stunden pro Monat für das BEG-Team, bei den Annahmen oben.
- **Nutzen** (1–5): Zeitersparnis plus weiche Faktoren (Fehler- und Abmahnrisiko, Eigentümer-Zufriedenheit, Akquise-Wirkung, Produktpotenzial).
- **Risiko** (1–3): Datenschutz, Fehlerfolgen, Abhängigkeit von Drittanbietern.

---

## 2. 24 Ideen für BEG

Gruppiert nach dem Weg eines Objekts: Akquise → Vermarktung → Unterlagen → Notar → Nachbetreuung → Büro.

### A. Akquise und Eigentümer

#### 1. Eigentümer-Vermarktungsbericht (wöchentlich, als Entwurf)
- **Problem:** Eigentümer fragen regelmäßig „Wie läuft es?“. Der Makler stellt Anfragen, Besichtigungen und Rückmeldungen per Hand zusammen oder ruft an. Fehlende Transparenz ist ein häufiger Grund für Unzufriedenheit und Maklerwechsel.
- **Lösung:** Make-Szenario läuft wöchentlich (ein Lauf pro Woche, kein Polling), liest je Objekt Anfragen, Besichtigungen und Feedback aus onOffice, baut einen kurzen, freundlichen Bericht (Kennzahlen + 2–3 Sätze Einordnung, optional KI-formuliert aus anonymisierten Zahlen) und legt ihn als **E-Mail-Entwurf** beim zuständigen Makler ab. Der Makler ergänzt einen Satz und schickt ab.
- **onOffice kann das schon?** Teilweise: „Immofeedback“ und Statistiken existieren, ein fertiger, gut lesbarer Wochenbericht an Eigentümer nicht in dieser Form.
- **Tools/Zugänge:** onOffice-API (Immobilien, Aktivitäten, Termine; all-in/API), Make (Zeitplan-Trigger), E-Mail-Entwurf (Microsoft 365/IMAP), optional KI-API nur für die Formulierung ohne Personendaten.
- **Aufwand:** Klasse 3 (ca. 20 h).
- **Zeitersparnis:** ca. 4–6 h/Monat (10 Objekte × 4 Berichte × 6–9 Min.), dazu weniger Rückfrage-Anrufe.
- **Risiken/Datenschutz:** Interessentennamen gehören nicht in den Bericht (nur Zahlen und anonymes Feedback). Falsche Zahlen bei unsauberer Datenpflege in onOffice → Entwurf statt Versand.

#### 2. Nachfass-Strecke für Eigentümer-Leads (Bewertungsanfragen)
- **Problem:** Eigentümer, die eine Bewertung anfragen oder „nur mal wissen wollen, was die Wohnung wert ist“, werden nach dem Erstkontakt oft vergessen. Akquise ist aber der Engpass jedes Maklerbüros.
- **Lösung:** Neuer Eigentümer-Lead in onOffice (Status „Akquise“) startet per Prozessmanager-Webhook eine Strecke in Make: Aufgabe „Anrufen“ nach 2 Tagen, Mail-Entwurf mit Marktbericht nach 3 Wochen, Wiedervorlage nach 3 und 6 Monaten. Abbruch, sobald ein Auftrag vorliegt.
- **onOffice kann das schon?** Ja, größtenteils mit dem **Prozessmanager** (Prozess-Paket „Akquise“). Make nur nötig, wenn BEG kein all-in hat oder externe Lead-Quellen (Bewertungsrechner) angebunden werden sollen.
- **Tools/Zugänge:** onOffice-Prozessmanager (all-in), ggf. Make + Webformular-/Rechner-Webhook.
- **Aufwand:** Klasse 1–2 (ca. 8 h, überwiegend Konfiguration).
- **Zeitersparnis:** gering (ca. 1–2 h/Monat), Nutzen liegt in **mehr Aufträgen**.
- **Risiken/Datenschutz:** Werbe-Einwilligung (UWG § 7) für Folgemails klären; nur an Kontakte mit Einwilligung bzw. bestehender Anfrage.

#### 3. Marktwert-Update für frühere Kunden (Jahres-Mail)
- **Problem:** Frühere Käufer sind die Verkäufer von morgen, werden aber nicht systematisch gepflegt.
- **Lösung:** Einmal im Jahr am Kauf-Jahrestag ein Mail-Entwurf „Ein Jahr im neuen Zuhause – so hat sich der Markt in Ihrer Gegend entwickelt“ mit regionaler Marktinfo (aus einem zugekauften Bewertungstool bzw. manuell gepflegtem Textbaustein).
- **onOffice kann das schon?** Teilweise (Prozessmanager mit Datums-Auslöser). Marktdaten kommen aus PriceHubble/Sprengnetter, nicht selbst bauen.
- **Tools/Zugänge:** Prozessmanager oder Make + onOffice-API, ggf. Bewertungs-Tool.
- **Aufwand:** Klasse 1 (ca. 6 h).
- **Zeitersparnis:** ca. 1 h/Monat; Nutzen = Kundenbindung/Akquise.
- **Risiken/Datenschutz:** Einwilligung für Werbemails; Marktaussagen vorsichtig formulieren.

### B. Vermarktung und Interessenten

#### 4. Energieausweis- und Pflichtangaben-Check vor Veröffentlichung
- **Problem:** Anzeigen ohne vollständige Pflichtangaben nach § 87 GEG (Ausweisart, Kennwert, Energieträger, Baujahr, Effizienzklasse) werden abgemahnt. Dazu kommen fehlende Provisionsangaben oder abgelaufene Energieausweise.
- **Lösung:** Regelbasierter Prüfer (keine KI nötig): vor dem Portal-Export werden die onOffice-Felder geprüft; fehlt etwas, gibt es eine Aufgabe/Warnung an den Bearbeiter mit Klartext („Effizienzklasse fehlt“, „Energieausweis läuft am 03.02.2027 ab“). Dazu ein täglicher Bericht über alle aktiven Objekte.
- **onOffice kann das schon?** Teilweise: Pflichtfelder lassen sich in onOffice konfigurieren, aber keine fachliche Prüfung der Kombinationen (z. B. Verbrauchsausweis + Kennwert-Typ) und kein Ablaufdatum-Wächter über alle Objekte.
- **Tools/Zugänge:** onOffice-API (Immobilien lesen), Make oder kleine Web-App; ohne API per täglichem CSV-Export.
- **Aufwand:** Klasse 2 (ca. 12 h).
- **Zeitersparnis:** ca. 1–2 h/Monat; Hauptnutzen ist **Vermeidung von Abmahnungen** (eine Abmahnung kostet schnell mehrere hundert Euro).
- **Risiken/Datenschutz:** Keine personenbezogenen Daten. Risiko: Regeln müssen fachlich stimmen (Prüfung durch BEG, Gesetzesstand dokumentieren).

#### 5. KI-Vorqualifizierung freier Textanfragen
- **Problem:** Anfragen über Website, E-Mail oder Portale enthalten oft Freitext („Wir sind eine Familie, Finanzierung steht, suchen ab Sommer“). Der Anfragenmanager versendet Exposés, priorisiert aber nicht nach Ernsthaftigkeit.
- **Lösung:** Make liest neue Anfragen (Webhook aus dem Prozessmanager), KI extrahiert Budget, Finanzierungsstatus, Zeitrahmen, Eigennutzung/Kapitalanlage und schreibt sie als Merkmale an den Kontakt; heiße Anfragen bekommen eine Aufgabe „heute anrufen“. Kein automatischer Versand.
- **onOffice kann das schon?** Der Anfragenmanager übernimmt Kontaktanlage und Exposéversand – **nicht doppeln**. AI Studio/AI Connector könnten künftig Ähnliches; deshalb klein halten.
- **Tools/Zugänge:** onOffice-Prozessmanager + API (all-in), Make, KI-API (EU-Region).
- **Aufwand:** Klasse 3 (ca. 18 h).
- **Zeitersparnis:** ca. 3–4 h/Monat (60 Anfragen × 3–4 Min. Lesen/Einordnen).
- **Risiken/Datenschutz:** Personenbezogene Freitexte an KI → AV-Vertrag mit KI-Anbieter, EU-Verarbeitung, kein Training. Fehlklassifizierung → nur Priorisierung, keine Absage durch KI.

#### 6. Objekt-FAQ: Antwortentwürfe auf Interessenten-Rückfragen
- **Problem:** Immer gleiche Rückfragen („Wie hoch ist das Hausgeld?“, „Gibt es einen Stellplatz?“, „Ist eine Sonderumlage geplant?“).
- **Lösung:** Pro Objekt eine kleine Wissensbasis aus Exposé-Feldern und freigegebenen Unterlagen-Kennzahlen; eingehende Rückfrage → KI-Antwortentwurf mit Quellenangabe, Makler gibt frei.
- **onOffice kann das schon?** Teilweise: AI Mail Composer formuliert Mails, kennt aber die Objektunterlagen nicht.
- **Tools/Zugänge:** onOffice-API, Make, KI-API, E-Mail-Entwürfe.
- **Aufwand:** Klasse 4 (ca. 35 h).
- **Zeitersparnis:** ca. 3 h/Monat.
- **Risiken/Datenschutz:** Halluzinationen bei Rechts-/Zahlenfragen → nur Entwurf mit Quelle; KI-Hinweis nach KI-Verordnung, falls doch automatisch geantwortet würde (nicht empfohlen).

#### 7. Besichtigungs-Erinnerung und Feedback-Abfrage
- **Problem:** Besichtigungen werden zwar gebucht, aber Erinnerungen, No-Shows und das Einholen von Feedback kosten Zeit; das Feedback fehlt dann im Eigentümerbericht.
- **Lösung:** Termin in onOffice → Erinnerung 24 h vorher (Entwurf oder Vorlage), 2 h nach dem Termin kurzer Feedback-Link (3 Fragen: Eindruck, Interesse ja/nein, Preis passt?). Ergebnis als Aktivität am Objekt, fließt in Idee 1.
- **onOffice kann das schon?** onPointment bucht Termine; Erinnerungen sind dort nicht beschrieben, timum (Marketplace) kann Erinnerungen. **Erst prüfen, ob BEG onPointment/timum nutzt** – dann nur die Feedback-Abfrage ergänzen.
- **Tools/Zugänge:** onOffice-API (Termine), Make, einfaches Formular (propform.io oder eigene Mini-Seite).
- **Aufwand:** Klasse 2 (ca. 14 h).
- **Zeitersparnis:** ca. 3 h/Monat (15 Besichtigungen × 12 Min.).
- **Risiken/Datenschutz:** Einwilligung für Feedback-Mail (berechtigtes Interesse vertretbar, im Prozess-Check klären), keine Bonitätsfragen vor Besichtigung.

#### 8. Suchkunden-Anrufliste bei neuem Objekt
- **Problem:** Bei einem neuen Objekt liefert das Matching viele Suchkunden; welche zuerst angerufen werden, entscheidet der Makler aus dem Gedächtnis.
- **Lösung:** Neues Objekt → Make holt Matching-Treffer aus onOffice, sortiert nach Aktualität des Suchauftrags, Finanzierungsstatus und bisherigem Kontakt und legt eine **priorisierte Anrufliste** als Aufgabe an. Ergänzt das bestehende Make-Szenario „Suchauftrag-Angebot“.
- **onOffice kann das schon?** Matching ja, Priorisierung nein.
- **Tools/Zugänge:** onOffice-API (Suchkriterien, Matching), Make.
- **Aufwand:** Klasse 2 (ca. 10 h).
- **Zeitersparnis:** ca. 2 h/Monat; schnellerer Verkauf „unter der Hand“.
- **Risiken/Datenschutz:** Gering (Daten bleiben im CRM). Werbe-Einwilligung der Suchkunden beachten.

#### 9. Social-Media-Entwürfe aus Objekt-Ereignissen
- **Problem:** Neue Objekte und „Verkauft“-Meldungen wären guter Instagram-/Facebook-Inhalt, werden aber selten gepostet.
- **Lösung:** Statuswechsel „neu“/„verkauft“ → Entwurf (Text + Bildvorschlag aus Exposé-Bildern) in einem Ordner oder als Mail an den Makler. Posten bleibt Handarbeit.
- **onOffice kann das schon?** AI-Writer schreibt Objekttexte; Social-Posting-Strecken bieten Marketplace-Tools (z. B. Marketing-Automation-Anbieter).
- **Tools/Zugänge:** Prozessmanager-Webhook, Make, KI-API.
- **Aufwand:** Klasse 2 (ca. 10 h).
- **Zeitersparnis:** ca. 2 h/Monat.
- **Risiken/Datenschutz:** Keine Adressen/Hausnummern, keine Personen auf Fotos; Bildrechte des Fotografen; KI-Bilder kennzeichnen.

### C. Unterlagen und Hausverwaltungen

#### 10. Fristen- und Eskalationsstufe für die Hausverwaltungs-Nachforderung
- **Problem:** Die bestehende Make-Nachforderung schickt die erste Anfrage; die Antwort dauert typischerweise 1–4 Wochen, Nachfassen passiert nach Gefühl.
- **Lösung:** Jede Nachforderung bekommt ein Fälligkeitsdatum. Nach 7 Tagen freundliche Erinnerung (Entwurf), nach 14 Tagen Aufgabe „anrufen“ mit Telefonnummer der Verwaltung, nach 21 Tagen Hinweis an den Inhaber. Status je Objekt sichtbar (siehe Idee 13).
- **onOffice kann das schon?** Nein, nicht für externe Dokumentenanfragen mit Status. CoMakler hat Upload-Links für Eigentümer, aber keine Verwaltungs-Eskalation.
- **Tools/Zugänge:** Make (Datastore für Fristen), onOffice-API (Aufgaben), E-Mail-Entwürfe. **Unterlagen-Scan bleibt unverändert**; die Fristen leben in Make.
- **Aufwand:** Klasse 2 (ca. 12 h).
- **Zeitersparnis:** ca. 3–4 h/Monat und **1–2 Wochen schnellere Notarreife** pro ETW.
- **Risiken/Datenschutz:** Gering; Ton der Erinnerungen abstimmen (Verwaltungen sind Partner).

#### 11. Posteingang-Sortierer für Antworten von Hausverwaltungen
- **Problem:** Verwaltungen schicken Unterlagen als Anhang an ein allgemeines Postfach. Jemand muss Mail lesen, Objekt zuordnen, Anhänge speichern, im Unterlagen-Scan hochladen.
- **Lösung:** Make überwacht ein eigenes Sammelpostfach (z. B. unterlagen@…) per Mail-Trigger, erkennt ImmoNr bzw. Objektadresse im Betreff/Text, legt Anhänge in den richtigen NAS-/onOffice-Ordner und erzeugt eine Aufgabe „Unterlagen eingegangen – im Scan prüfen“. Bei unklarer Zuordnung: Ordner „Zuordnen“.
- **onOffice kann das schon?** onOffice verknüpft Mails mit Kontakten, aber keine Anhang-Ablage nach Objekt-Logik/NAS.
- **Tools/Zugänge:** Make (E-Mail-Modul), NAS-Zugriff (WebDAV/SFTP oder Synology-API), onOffice-API (Dateien), optional KI zur Zuordnung.
- **Aufwand:** Klasse 3 (ca. 20 h, NAS-Anbindung ist der Unsicherheitsfaktor).
- **Zeitersparnis:** ca. 3 h/Monat.
- **Risiken/Datenschutz:** NAS von außen erreichbar machen ist ein Sicherheitsthema (VPN/Tunnel statt Portfreigabe). Fehlzuordnung → Sammelordner statt Raten.

#### 12. WEG-Protokoll-Radar: Sonderumlagen und Risiken finden (Erweiterung Unterlagen-Scan, nur Konzept)
- **Problem:** Protokolle der letzten 3 Jahre, Beschlusssammlung und Wirtschaftsplan sind lang. Käufer und Banken fragen nach Sonderumlagen, Instandhaltungsstau, Rücklage, Hausgeld – der Makler liest alles selbst.
- **Lösung:** KI liest die bereits gescannten Unterlagen und erstellt ein einseitiges „Objekt-Briefing“: beschlossene/geplante Sonderumlagen mit Betrag und Fundstelle, größere Maßnahmen, Höhe der Rücklage, Hausgeld, Streitpunkte. Jede Aussage mit Seitenangabe, Makler prüft.
- **onOffice kann das schon?** Nein. CoMakler erkennt Dokumenttypen, wertet Inhalte nach öffentlicher Beschreibung nicht so aus.
- **Tools/Zugänge:** KI-API mit PDF-Verarbeitung (EU), Zugriff auf Dokumente. Als Teil des Unterlagen-Scans sinnvoll – **das wird hier nur beschrieben, nicht gebaut**. Ein eigenständiger Prototyp mit erfundenen Protokollen wäre möglich.
- **Aufwand:** Klasse 3–4 (ca. 30 h).
- **Zeitersparnis:** ca. 4–6 h/Monat (ca. 2 ETW/Monat × 2–3 h Lesen).
- **Risiken/Datenschutz:** Protokolle enthalten Namen von Eigentümern → Namen vor KI-Verarbeitung schwärzen oder EU-Anbieter mit AVV. Fehlende Sonderumlage im Briefing = Haftungsrisiko → deutlicher Hinweis „Hilfsmittel, ersetzt nicht das Lesen“.

#### 13. Objekt-Status-Dashboard „Was fehlt wo?“ mit Fristen-Wächter
- **Problem:** Wer wissen will, wie weit ein Objekt ist (Unterlagen vollständig? Energieausweis gültig? Grundbuchauszug aktuell? Notar angefragt?), klickt sich durch onOffice, NAS, Unterlagen-Scan und Postfach. Der Chef hat keinen Überblick über alle Objekte.
- **Lösung:** Eine Web-App mit **einer Zeile pro Objekt** und Ampeln je Phase (Unterlagen, Pflichtangaben, Vermarktung, Finanzierung, Notar). Darunter der **Fristen-Wächter**: Grundbuchauszug älter als 3 Monate, Energieausweis läuft ab, Hausverwaltung antwortet seit > 14 Tagen nicht, Kaufvertragsentwurf muss Verbrauchern 14 Tage vor Termin vorliegen. Klick aufs Objekt zeigt die offenen Punkte mit „nächster Schritt“. Daten kommen per Adapter aus onOffice (später auch aus dem Unterlagen-Scan per Lese-Schnittstelle).
- **onOffice kann das schon?** Teilweise: Dashboards/Erfolgscockpit zeigen Vertriebszahlen, aber keinen phasenübergreifenden Status mit externen Unterlagen und Fristen.
- **Tools/Zugänge:** Next.js-Web-App, onOffice-API (lesen), optional Lesezugriff Unterlagen-Scan und Make-Datastore. Ohne all-in: nächtlicher CSV-Export als Datenquelle.
- **Aufwand:** Klasse 4 (ca. 40 h bis produktiv; Prototyp mit Mock deutlich weniger).
- **Zeitersparnis:** ca. 6–8 h/Monat (Suchen, Rückfragen im Team, vergessene Fristen) und weniger Notartermin-Verschiebungen.
- **Risiken/Datenschutz:** Zeigt Objektdaten und Eigentümernamen → Login, Hosting in der EU, AVV. Nur Lesen, kein Schreiben in onOffice → geringes Fehlerrisiko.

#### 14. Finanzierungspaket für die Käuferbank
- **Problem:** Die Bank des Käufers braucht ein Paket (Exposé, Grundbuch, Teilungserklärung, Wohnflächenberechnung, Energieausweis, WEG-Unterlagen). Zusammensuchen und Versenden dauert, große Anhänge scheitern.
- **Lösung:** Knopf „Bankpaket erstellen“: sammelt die freigegebenen Dokumente eines Objekts, erzeugt ZIP bzw. befristeten Download-Link (7 Tage), Mail-Entwurf an die Bank mit Inhaltsverzeichnis.
- **onOffice kann das schon?** Dateiversand ja, strukturierte Pakete nein. **CoMakler bietet Download-Seiten für Bank/Notar** – bei BEG prüfen, sonst Eigenbau als Zusatz.
- **Tools/Zugänge:** Dokumentenablage (NAS/onOffice), Speicher mit befristeten Links (EU), Make.
- **Aufwand:** Klasse 3 (ca. 18 h).
- **Zeitersparnis:** ca. 2–3 h/Monat.
- **Risiken/Datenschutz:** Links mit Ablaufdatum und Zugriffscode, Protokoll der Abrufe, nur freigegebene Dokumente.

#### 15. Grundbuch- und Behördenanträge vorbereiten
- **Problem:** Grundbuchauszug, Flurkarte, Baulastenauskunft, Altlastenauskunft werden bei verschiedenen Stellen beantragt, oft mit Vollmacht.
- **Lösung:** Aus den Objektdaten werden die Anträge/Anschreiben vorbefüllt (PDF), inkl. Vollmachtsvorlage für den Eigentümer und Aufgaben mit Wiedervorlage.
- **onOffice kann das schon?** Vertragsvorlagen (all-in) könnten einen Teil abdecken.
- **Tools/Zugänge:** Vorlagen, onOffice-API, PDF-Erzeugung.
- **Aufwand:** Klasse 2 (ca. 12 h), regional unterschiedlich (Landkreis Schwäbisch Hall, Grundbuchamt).
- **Zeitersparnis:** ca. 1–2 h/Monat.
- **Risiken/Datenschutz:** Gering; Formulare der Behörden ändern sich.

### D. Notar und Abschluss

#### 16. Notar-Datenblatt (Kaufvertragsvorbereitung)
- **Problem:** Für den Kaufvertragsentwurf braucht der Notar Parteien, Objekt (Grundbuch, Flurstück, Miteigentumsanteil), Kaufpreis, Inventar, Übergabetermin, Finanzierung, Besonderheiten. Der Makler tippt das aus mehreren Quellen in eine Mail oder ein Notarformular; Rückfragen verzögern den Termin.
- **Lösung:** Web-Formular, das aus onOffice vorbefüllt wird (Objekt, Eigentümer, Käufer, Preis), fehlende Pflichtangaben rot markiert, Plausibilität prüft (Inventar ≤ realistischer Anteil, Übergabetermin nach Notartermin, Miteigentumsanteil-Format) und ein sauberes **PDF-Datenblatt + Mail-Entwurf** an den Notar erzeugt. Zusätzlich: Wiedervorlage „Entwurf an Verbraucher spätestens 14 Tage vor Termin“.
- **onOffice kann das schon?** Teilweise: Vertragsvorlagen (all-in) können Daten ausgeben, aber keine Vollständigkeitsprüfung und keinen Fristen-Hinweis.
- **Tools/Zugänge:** Next.js, onOffice-API (Immobilien, Adressen; lesen), PDF-Erzeugung. Ohne API: manuelle Eingabe + Speicherung als Vorlage.
- **Aufwand:** Klasse 3 (ca. 25 h).
- **Zeitersparnis:** ca. 3–4 h/Monat (3 Verkäufe × 60–80 Min. inkl. Rückfragen).
- **Risiken/Datenschutz:** Enthält Personendaten von Käufer und Verkäufer (inkl. Geburtsdaten, ggf. Steuer-ID) → keine KI, EU-Hosting, Daten nach Versand nicht dauerhaft in der App speichern. Notare haben eigene Formulare → Ausgabe flexibel halten.

#### 17. GwG-Checkliste und Dokumentation je Geschäft
- **Problem:** Makler müssen pro Geschäft identifizieren, wirtschaftlich Berechtigte und PEP-Status prüfen und eine Risikobewertung dokumentieren. Oft liegt das verstreut oder fehlt bei einer Prüfung durch die Aufsicht.
- **Lösung:** Geführte Checkliste je Vertragspartei (Formular), Pflichtfelder, Risikoeinstufung nach festen Regeln, Ablage als PDF am Objekt, Erinnerung bei fehlenden Nachweisen. **Keine KI, keine Ausweis-Auswertung.**
- **onOffice kann das schon?** Teilweise über Merkmale/Formulare; Spezialanbieter existieren.
- **Tools/Zugänge:** Formular (propform.io oder kleine Web-App), onOffice-API (Datei-Upload).
- **Aufwand:** Klasse 3 (ca. 18 h).
- **Zeitersparnis:** ca. 1–2 h/Monat; Nutzen = **Prüfungssicherheit**.
- **Risiken/Datenschutz:** Hochsensible Daten (Ausweise). Inhalt der Checkliste muss BEG fachlich verantworten. Eher zukaufen als selbst bauen – nur, wenn kein passendes Tool vorhanden ist.

#### 18. Digitales Übergabeprotokoll (Smartphone)
- **Problem:** Bei der Übergabe werden Zählerstände, Schlüssel, Mängel auf Papier notiert, später abgetippt und an Käufer, Verkäufer und Verwaltung verschickt.
- **Lösung:** Mobile Web-App: Objekt wählen, Zählerstände mit Foto, Schlüsselanzahl, Mängel mit Foto, Unterschrift beider Parteien auf dem Display → PDF, Ablage im Objekt, Mail-Entwurf an alle Beteiligten.
- **onOffice kann das schon?** Nein (es gibt Spezial-Apps am Markt, z. B. für Hausverwaltungen).
- **Tools/Zugänge:** Next.js (mobil), PDF, onOffice-API (Datei).
- **Aufwand:** Klasse 3 (ca. 25 h).
- **Zeitersparnis:** ca. 2 h/Monat.
- **Risiken/Datenschutz:** Fotos können Personen zeigen; Unterschrift auf Display hat begrenzten Beweiswert (rechtlich prüfen lassen).

### E. Nachbetreuung und Bewertungen

#### 19. Bewertungs- und Empfehlungsstrecke nach Abschluss
- **Problem:** Zufriedene Kunden würden eine Google-Bewertung schreiben, werden aber nicht oder zu spät gefragt.
- **Lösung:** Status „verkauft“ + Übergabe erledigt → 7 Tage später Mail-Entwurf mit Dank und **neutraler** Bitte um Bewertung (direkter Google-Link/QR), nach 6 Wochen Empfehlungsbitte. Jeder Kontakt wird nur einmal gefragt (Merkmal in onOffice). Kein „Review-Gating“ (nur Zufriedene weiterleiten), kein Anreiz.
- **onOffice kann das schon?** Ja, mit dem **Prozessmanager** gut abbildbar. Make nur ohne all-in oder für die Einmal-Logik über mehrere Kontakte.
- **Tools/Zugänge:** Prozessmanager bzw. Make + onOffice-API.
- **Aufwand:** Klasse 1 (ca. 6 h).
- **Zeitersparnis:** ca. 1 h/Monat; Nutzen = **mehr Bewertungen**, also Sichtbarkeit und Akquise.
- **Risiken/Datenschutz:** Gering (Bestandskunden, berechtigtes Interesse; Widerspruchsmöglichkeit nennen). Google-Richtlinien einhalten.

#### 20. KI-Antwortentwürfe auf Google-Bewertungen
- **Problem:** Bewertungen bleiben unbeantwortet, besonders kritische.
- **Lösung:** Neue Bewertung (Google-Business-Profile-API bzw. Benachrichtigungs-Mail) → KI-Entwurf in BEG-Tonalität per Mail an den Inhaber; Veröffentlichen per Hand.
- **onOffice kann das schon?** Nein.
- **Tools/Zugänge:** Google Business Profile (API-Zugang muss beantragt werden) oder Mail-Parsing, Make, KI-API.
- **Aufwand:** Klasse 2 (ca. 8 h).
- **Zeitersparnis:** < 1 h/Monat; Nutzen = Außenwirkung.
- **Risiken/Datenschutz:** Keine Kundendetails in der öffentlichen Antwort bestätigen (Verschwiegenheit).

### F. Büro und Steuerung

#### 21. Neues Objekt anlegen = Ordnerstruktur, Checkliste, Aufgaben
- **Problem:** Bei jedem neuen Auftrag werden NAS-Ordner, Checklisten und Standardaufgaben von Hand angelegt; Benennung ist uneinheitlich.
- **Lösung:** Neues Objekt in onOffice (ImmoNr vergeben) → Webhook → Make legt NAS-Ordner nach BEG-Schema an (`ImmoNr_Ort_Straße/01_Eigentümer`, `02_WEG`, …), erzeugt Standardaufgaben je Objektart (ETW/Haus/Grundstück) und meldet „Objekt eingerichtet“.
- **onOffice kann das schon?** Aufgaben per Prozessmanager ja; NAS-Ordner nein.
- **Tools/Zugänge:** Prozessmanager-Webhook, Make, NAS-Zugriff (wie Idee 11).
- **Aufwand:** Klasse 2 (ca. 10 h, NAS-Anbindung teilt sich mit Idee 11).
- **Zeitersparnis:** ca. 1–2 h/Monat; einheitliche Ablage hilft allen anderen Ideen.
- **Risiken/Datenschutz:** NAS-Zugriff absichern (siehe Idee 11).

#### 22. Sprachnotiz → CRM-Aktivität
- **Problem:** Nach Telefonaten und Terminen im Auto fehlt die Zeit für die Dokumentation; Notizen gehen verloren.
- **Lösung:** Sprachmemo per Smartphone an eine Make-Adresse, Transkription, KI fasst zusammen und schlägt Aktivität + Aufgabe am richtigen Kontakt/Objekt vor; Makler bestätigt mit einem Klick.
- **onOffice kann das schon?** **AI Studio** legt Datensätze aus Sprachmemos an (nutzungsabhängige Gebühren). Vor Eigenbau prüfen, ob BEG AI Studio nutzen kann → wahrscheinlich nicht selbst bauen.
- **Tools/Zugänge:** Make, Transkription + KI-API (EU), onOffice-API.
- **Aufwand:** Klasse 3 (ca. 18 h).
- **Zeitersparnis:** ca. 3–4 h/Monat.
- **Risiken/Datenschutz:** Gesprächsinhalte mit Dritten sind sensibel; Audio nach Transkription löschen.

#### 23. Monatsbericht für den Inhaber (Kennzahlen)
- **Problem:** Wichtige Zahlen (Anfragen je Quelle, Besichtigungen je Objekt, Tage bis Reservierung/Notar, Provisionsumsatz in Pipeline) muss man sich zusammensuchen.
- **Lösung:** Monatlicher automatischer Bericht (PDF oder Dashboard-Seite) mit 6–8 Kennzahlen und Vormonatsvergleich. Baut technisch auf Idee 13 auf.
- **onOffice kann das schon?** Teilweise: Statistiken/Erfolgscockpit. Vorher zeigen lassen, was BEG davon schon nutzt.
- **Tools/Zugänge:** onOffice-API, Make oder Dashboard-App.
- **Aufwand:** Klasse 2 (ca. 12 h, wenn Idee 13 steht).
- **Zeitersparnis:** ca. 1–2 h/Monat; Nutzen = Steuerung.
- **Risiken/Datenschutz:** Gering (aggregierte Zahlen).

#### 24. Vermietung: Bewerber-Vorauswahl mit Selbstauskunft
- **Problem:** Bei Mietobjekten kommen viele Bewerbungen; Selbstauskünfte werden unvollständig und per Mail geschickt.
- **Lösung:** Formular-Strecke mit Pflichtfeldern zum richtigen Zeitpunkt (Selbstauskunft erst **nach** der Besichtigung), Vollständigkeits-Check, Übersicht je Objekt.
- **onOffice kann das schon?** Marketplace-Tools (finioo, Mieter-Bonitätscheck) decken das ab. Nur relevant, wenn BEG überhaupt vermietet.
- **Tools/Zugänge:** Marketplace-Tool bevorzugt; sonst Formular + Make.
- **Aufwand:** Klasse 3 (ca. 20 h).
- **Zeitersparnis:** abhängig vom Vermietungsanteil, ca. 2 h/Monat.
- **Risiken/Datenschutz:** **Hoch:** Einkommens- und Bonitätsdaten; Datenschutzaufsichten haben klare Regeln zum Zeitpunkt der Abfrage. Zukaufen statt bauen.

---

## 3. Bewertung aller Ideen

**Formel:** Priorität = 2 × Nutzen − Aufwand − (Risiko − 1). Nutzen zählt doppelt, weil Justins Zeit knapp ist, aber BEG-Wirkung und Referenzwert entscheiden. Zusätzlich die Spalte **„Doppelt zu onOffice?“**: Ideen, die onOffice (bei all-in) im Wesentlichen schon kann, werden höchstens als Konfigurationsauftrag umgesetzt, nicht als Eigenbau.

| Nr. | Idee | Nutzen | Aufwand | Risiko | Ersparnis h/Monat | Doppelt zu onOffice? | Priorität |
|---|---|:-:|:-:|:-:|:-:|---|:-:|
| 13 | Objekt-Status-Dashboard + Fristen-Wächter | 5 | 4 | 1 | 6–8 | nein | **6** |
| 1 | Eigentümer-Vermarktungsbericht | 4 | 3 | 1 | 4–6 | teilweise | **5** |
| 10 | Fristen-/Eskalationsstufe HV-Nachforderung | 4 | 2 | 1 | 3–4 | nein | **6** |
| 16 | Notar-Datenblatt | 4 | 3 | 2 | 3–4 | teilweise | **4** |
| 4 | Pflichtangaben-Check (GEG) | 4 | 2 | 1 | 1–2 | teilweise | **6** |
| 19 | Bewertungs-/Empfehlungsstrecke | 3 | 1 | 1 | ~1 | **ja (Prozessmanager)** | 5 |
| 12 | WEG-Protokoll-Radar (nur Konzept) | 5 | 4 | 3 | 4–6 | nein | 4 |
| 5 | KI-Vorqualifizierung Anfragen | 3 | 3 | 2 | 3–4 | teilweise | 2 |
| 7 | Besichtigungs-Erinnerung + Feedback | 3 | 2 | 1 | ~3 | teilweise | 4 |
| 11 | Posteingang-Sortierer HV-Antworten | 4 | 3 | 2 | ~3 | nein | 4 |
| 8 | Suchkunden-Anrufliste | 3 | 2 | 1 | ~2 | teilweise | 4 |
| 21 | Objekt-Einrichtung (NAS-Ordner, Aufgaben) | 3 | 2 | 2 | 1–2 | teilweise | 3 |
| 2 | Nachfass-Strecke Eigentümer-Leads | 3 | 1 | 1 | 1–2 | **ja (Prozessmanager)** | 5 |
| 14 | Finanzierungspaket Käuferbank | 3 | 3 | 2 | 2–3 | teilweise (CoMakler) | 2 |
| 23 | Monatsbericht Inhaber | 3 | 2 | 1 | 1–2 | teilweise | 4 |
| 6 | Objekt-FAQ Antwortentwürfe | 3 | 4 | 3 | ~3 | teilweise | 0 |
| 3 | Marktwert-Update Jahres-Mail | 2 | 1 | 1 | ~1 | **ja (Prozessmanager)** | 3 |
| 9 | Social-Media-Entwürfe | 2 | 2 | 1 | ~2 | teilweise | 2 |
| 18 | Digitales Übergabeprotokoll | 3 | 3 | 2 | ~2 | nein | 2 |
| 15 | Behördenanträge vorbereiten | 2 | 2 | 1 | 1–2 | teilweise | 2 |
| 17 | GwG-Checkliste | 3 | 3 | 3 | 1–2 | teilweise | 1 |
| 22 | Sprachnotiz → CRM | 3 | 3 | 2 | 3–4 | **ja (AI Studio)** | 2 |
| 20 | KI-Antworten Google-Bewertungen | 2 | 2 | 1 | < 1 | nein | 2 |
| 24 | Vermietung Bewerber-Vorauswahl | 2 | 3 | 3 | ~2 | **ja (Marketplace)** | −1 |

**Summe aller Ideen:** grob 60–80 h/Monat Ersparnis, wenn alles umgesetzt wäre – unrealistisch und nicht nötig. Die Top 5 zusammen bringen geschätzt **17–24 h/Monat**, also etwa einen halben Arbeitstag pro Woche.

---

## 4. Top 5 mit Begründung

Die reine Formel liefert mehrere Gleichstände (Priorität 6 und 5). Entschieden habe ich nach drei Zusatzkriterien: **(a)** nicht doppelt zu onOffice, **(b)** baut auf dem auf, was Justin bei BEG schon hat, **(c)** eignet sich als Referenz und Produkt für andere Makler. Ideen 19 und 2 haben gute Werte, sind aber reine Prozessmanager-Konfiguration – die sind als **„schnelle Gewinne“** unten notiert, nicht als Top 5.

| Rang | Idee | Warum |
|---|---|---|
| **1** | **#13 Objekt-Status-Dashboard „Was fehlt wo?“ mit Fristen-Wächter** | Größter Gesamtnutzen; schließt genau die Lücke, die die Recherche als größten Zeitfresser nennt (Koordination Objektaufnahme → Notar). Bündelt Unterlagen, Pflichtangaben und Fristen an einer Stelle, ohne den Unterlagen-Scan zu verändern (nur lesen). Für den Inhaber sofort sichtbar → starke Fallstudie. Bestes Produktpotenzial (CRM-Adapter). |
| **2** | **#1 Eigentümer-Vermarktungsbericht** | Eigentümer sind BEGs eigentliche Kunden; Transparenz sorgt für Zufriedenheit und Weiterempfehlung. Mittlerer Aufwand, klassischer Make-Fall (Zeitplan → API → Entwurf), passt perfekt zu Justins Werkzeugkasten. Spart Rückfrage-Anrufe. Auch für andere Makler verkaufbar. |
| **3** | **#16 Notar-Datenblatt** | Der Weg zum Notar ist laut Recherche einer der häufigsten Verzögerungspunkte. Prüflogik (Pflichtangaben, Plausibilität, 14-Tage-Frist) vermeidet Rückfragen und verschobene Termine. Keine KI nötig → geringes Fehlerrisiko, gut testbar. Fortsetzung der Unterlagen-Strecke, die BEG schon kennt. |
| **4** | **#10 Fristen-/Eskalationsstufe für die HV-Nachforderung** | Kleinster Aufwand bei hohem Effekt: 1–2 Wochen schneller notarreif. Ergänzt das bestehende Make-Szenario, ohne den Unterlagen-Scan zu ändern. Wird im Dashboard (#13) sichtbar. Nicht für Block 3 ausgewählt, weil es ein Make-Ausbau eines bestehenden Szenarios ist, das echte BEG-Zugänge braucht; als Prototyp ist es im Dashboard-Fristen-Wächter bereits enthalten (Regel „Hausverwaltung > 14 Tage ohne Antwort“). |
| **5** | **#4 Pflichtangaben-Check (Energieausweis § 87 GEG)** | Kleiner Aufwand, schützt vor Abmahnungen, keine personenbezogenen Daten, regelbasiert und damit voll testbar. Wird als **Prüfregel im Dashboard-Prototyp (#13)** mitgebaut und kann später als eigenes Mini-Produkt für viele Makler verkauft werden. |

**Knapp dahinter:** #12 WEG-Protokoll-Radar (sehr hoher Nutzen, aber KI- und Haftungsrisiko und gehört eigentlich in den Unterlagen-Scan, den wir nicht anfassen) und #11 Posteingang-Sortierer (hängt am NAS-Zugang, der erst mit BEG geklärt werden muss).

**Schnelle Gewinne ohne Eigenbau** (bei onOffice all-in in je 1 Tag als Konfiguration machbar, gut als erster kleiner Auftrag): #19 Bewertungsstrecke, #2 Eigentümer-Lead-Nachfassen, #3 Jahres-Mail.

---

## 5. Top 3 für die Prototypen (Block 3)

Entscheidung: **Rang 1–3 werden in Block 3 als Prototypen gebaut.** Rang 4 und 5 fließen als Regeln in Prototyp 1 ein, sodass alle Top 5 zumindest im Prototyp sichtbar sind.

| Prototyp | Ordner | Form | Kern, der lauffähig sein muss | Was gemockt wird |
|---|---|---|---|---|
| **P1 Objekt-Status-Dashboard** | `prototypen/objekt-status-dashboard/` | Next.js + TypeScript | Objektliste mit Ampeln je Phase; Detailansicht mit offenen Punkten und „nächster Schritt“; Fristen-Wächter-Regeln (Grundbuchauszug > 3 Monate, Energieausweis-Ablauf, HV-Antwort > 14 Tage, 14-Tage-Frist Notarentwurf); Pflichtangaben-Check § 87 GEG; CRM-Adapter-Schnittstelle | onOffice-API über `MockOnOfficeAdapter` mit ca. 8 erfundenen Objekten; festes „Heute“-Datum in Tests |
| **P2 Eigentümer-Vermarktungsbericht** | `prototypen/eigentuemer-bericht/` | Make-Blueprint-Entwurf (JSON) + TypeScript-Berichtsgenerator mit Vorschau-Seite (Next.js) | Kennzahlen je Objekt und Woche (Anfragen, Besichtigungen, Feedback, Vergleich Vorwoche), Text-Bausteine ohne Personendaten, HTML-Mail-Entwurf zur Vorschau; Anleitung, wie das Make-Szenario mit Webhook/Zeitplan aufgebaut wird | onOffice-Aktivitäten/Termine als JSON-Mock, kein Mailversand (nur Vorschau), KI-Formulierung als austauschbare Funktion mit Platzhalter-Text |
| **P3 Notar-Datenblatt** | `prototypen/notar-datenblatt/` | Next.js + TypeScript | Formular vorbefüllt aus Mock-CRM, Pflichtfeld- und Plausibilitätsprüfung, Fristberechnung (Entwurf an Verbraucher ≥ 14 Tage vor Termin), druckfertige Datenblatt-Ansicht (Druck/PDF über Browser) und Mail-Entwurf als Text | Objekt- und Parteien-Daten erfunden, kein Versand, keine Speicherung in einer Datenbank |

Gemeinsame Vorgaben für Block 3: ein Befehl zum Start (`npm install && npm run dev` bzw. Skript), Tests (Vitest für Logik, mindestens die Prüf- und Fristregeln), README auf Deutsch (Zweck, Start, was für den Echtbetrieb fehlt: onOffice-API-Zugang all-in, AV-Vertrag, Hosting EU, Login), Screenshots 390 px und Desktop, nur erfundene Daten.

---

## 6. 10 Produktideen für viele Makler

Ziel: Dinge, die Justin einmal baut und mehrfach verkauft (Setup + monatliche Gebühr), statt für jeden Kunden neu zu programmieren. Jede Idee mit Abgrenzung zum Wettbewerb aus Thema 3.

| Nr. | Produkt | Für wen / Nutzen | Preisidee (Rahmen) | Wettbewerb und Abgrenzung | Aufwand bis MVP |
|---|---|---|---|---|---|
| **P1** | **Objekt-Ampel** – Status-Dashboard „Was fehlt wo?“ mit Fristen-Wächter (aus Top 1) | Büros mit 2–10 Personen, viele ETW; Inhaber will Überblick ohne Nachfragen | Setup 490–990 € + 49–79 €/Monat | Kein direkter Wettbewerber gefunden; onOffice-Cockpit zeigt Vertrieb, nicht Unterlagen/Fristen. CRM-Adapter (onOffice zuerst, dann Propstack/FLOWFACT) | 60–80 h |
| **P2** | **Verwaltungs-Nachforderung als Dienst** – Anforderung, Upload-Link für Hausverwaltungen, Erinnerungsstufen, Status | Alle Makler mit ETW-Verkauf | 39–69 €/Monat oder Teil von P1 | CoMakler zielt auf Eigentümer-Uploads und Dokumentenerkennung; die **Verwaltungs-Strecke mit Eskalation** ist der Unterschied. Ehrlich: Überschneidung beobachten | 40–60 h |
| **P3** | **Eigentümer-Report-Automat** (aus Top 2) | Makler, die Eigentümer binden und Akquise-Argument brauchen („Sie bekommen jeden Montag einen Bericht“) | Setup 390–690 € + 29–49 €/Monat | Immofeedback/onOffice-Statistiken teilweise; Lücke ist der fertige, lesbare Bericht als Entwurf | 30–40 h |
| **P4** | **Notar-Datenblatt-Assistent** (aus Top 3) | Alle Verkaufsmakler | 19–29 €/Monat oder Teil eines Pakets | Vertragsvorlagen in CRMs geben Daten aus, prüfen aber nicht; Notarformulare sind uneinheitlich → Exportformat flexibel | 30–40 h |
| **P5** | **Pflichtangaben-Prüfer** für Anzeigen (GEG § 87, Ablauf Energieausweis, Provisionsangabe) | Alle Makler, auch Einzelmakler; geringe Einstiegshürde | 9–19 €/Monat, sehr „self-service“ | Portale prüfen teilweise Pflichtfelder, aber nicht fachlich übergreifend; geringer Support-Aufwand, gut als Einstiegsprodukt und Marketing („kostenloser Check Ihrer aktiven Anzeigen“) | 20–30 h |
| **P6** | **WEG-Protokoll-Radar** – KI-Briefing aus Protokollen/Wirtschaftsplan mit Fundstellen | Makler mit vielen ETW; auch interessant für Käufer-Berater und Finanzierungsvermittler | pro Objekt 9–19 € oder 49 €/Monat | CoMakler erkennt Dokumenttypen, wertet Inhalte nach öffentlicher Beschreibung nicht so aus; AI Studio zielt auf Datensatz-Anlage. Hohe Sorgfaltspflicht (Haftungshinweis, Schwärzung) | 50–70 h |
| **P7** | **Bewertungs- und Empfehlungs-Kit** – fertige Strecke (Prozessmanager-Vorlage bzw. Make-Template) + Einrichtung | Makler mit wenigen Google-Bewertungen | Festpreis 290–490 € Einrichtung, keine Monatsgebühr | InnoBrain & Co. bieten das als Beratung ohne Preis; Jivo als **Festpreis-Paket** mit klarer Leistung. Wenig Code, viel Wiederverwendung | 10–15 h je Kunde nach Vorlage |
| **P8** | **onOffice-Make-Starterpaket** – geprüfte Bausteine: Webhook-Empfang, HMAC-Signierung für API-Aufrufe, Fehlerbenachrichtigung, Protokoll | Makler mit all-in, die Make nutzen wollen, und deren Dienstleister | Setup 490 € + optional Betreuung 79 €/Monat | Keine offizielle onOffice-App in Make (Recherche Thema 2) → echte Lücke; onOffice selbst bietet nur ein Workshop-Handout | 25–35 h |
| **P9** | **Digitales Übergabeprotokoll** (mobil, PDF, Unterschrift, Fotos) | Makler und kleine Hausverwaltungen | 19–29 €/Monat | Es gibt Übergabe-Apps v. a. für Verwaltungen; Vorteil: CRM-Anbindung und schlanke Bedienung für Makler. Mittlere Marktchance | 40–50 h |
| **P10** | **Prozess-Check „Makler-Zeitfresser“** – standardisierter 2–3-Stunden-Check mit Fragebogen, Auswertung und Maßnahmenliste (Produkt als Dienstleistung) | Neue Kunden; Türöffner für alle anderen Produkte | Festpreis 190–390 €, wird bei Auftrag angerechnet | onOffice Consulting macht Analyse ohne Festpreis; Jivo-Check ist kurz, günstig, mit klarer Ergebnisliste. Fragenkatalog entsteht in Block 4 (`ANGEBOTE.md`) | 10 h für Vorlagen |

**Empfohlene Produkt-Reihenfolge:** P10 (Türöffner, kein Code) → P7 und P5 (klein, schnell verkaufbar) → P1 + P2 als Kernprodukt „Objekt-Ampel“ → P3/P4 als Zusatzmodule. P6 erst mit Referenzen und sauberem Haftungs-/Datenschutzkonzept, P8 als Nebenprodukt aus der eigenen Arbeit.

**Voraussetzungen für jedes Produkt:** AV-Vertrag-Vorlage, Unterauftragsverarbeiter-Liste (Hosting, Datenbank, Make, KI-Anbieter), EU-Hosting, Mandantentrennung (Daten je Büro getrennt), CRM-Adapter statt fest verdrahteter onOffice-Aufrufe, IT-Haftpflicht (siehe Recherche Thema 5).

---

## 7. Bewusst verworfen oder zurückgestellt

| Idee | Grund |
|---|---|
| Eigener KI-Exposé-Generator | onOffice AI-Writer ist kostenlos, ImmoWriter & Co. ab 39 €/Monat – kein Mehrwert. |
| Eigene Online-Terminbuchung | onPointment (onOffice) und timum existieren. Nur Erinnerung/Feedback ergänzen (Idee 7). |
| Automatischer Exposéversand / Anfragen-Eingang | Kern des onOffice-Anfragenmanagers. |
| Eigener Bewertungsrechner / Wertermittlung | PriceHubble, Sprengnetter u. a. im Marketplace; Haftungsrisiko. |
| KI-Telefonassistent | fonio.ai u. a. ab 99 €/Monat; hohe Anforderungen an Einwilligung und Transparenz (KI-Verordnung). |
| Virtuelles Home-Staging | Spezialtools (ImmoStage, AI Studio); Kennzeichnungspflicht. |
| Vollautomatische KI-Antworten an Interessenten | Widerspricht der Regel „Mensch gibt frei“; Fehler- und Transparenzrisiko. |
| Änderungen am Unterlagen-Scan | Feste Grenze; Ideen dazu (#12, Lese-Schnittstelle für #13) nur als Konzept hier dokumentiert. |
