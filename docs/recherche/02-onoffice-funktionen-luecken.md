# Thema 2 – Was onOffice enterprise schon kann und wo Lücken sind

Recherche: 10.12.2026. Quellen sind die öffentlichen Seiten von onOffice (Produktseiten, Hilfe, API- und Marketplace-Doku). Eigene Zusammenfassung. **Welche onOffice-Version BEG hat, ist nicht bekannt** – davon hängt viel ab (siehe „Offene Fragen“).

## Kurzfazit

1. onOffice deckt **Standard-Vertrieb** stark ab: Anfragen automatisch beantworten inkl. Exposéversand, Online-Terminbuchung (onPointment), Prozessmanager mit Auto-Start, Portalübertragung, KI-Texte (AI-Writer, kostenlos), E-Mail-KI. **Nichts davon nachbauen.**
2. Viele dieser Funktionen gibt es **erst ab „enterprise all-in“** (99 €/User/Monat) – Prozessmanager, Anfragenmanager, API, onPointment, AI Studio/Connector. Hat BEG nur „pro“, sind gerade diese Bausteine Zusatzkosten bzw. nicht vorhanden. → Erste Frage an BEG.
3. **Brücke zu Make**: Es gibt **keine offizielle onOffice-App in Make**. Der von onOffice selbst beschriebene Weg ist: Prozessmanager-Schritt „Webhook“ → Make „Custom webhook“; zurück schreibt man über die onOffice-API (HTTP-Modul mit Token + HMAC). Das ist genau Justins Werkzeugkasten.
4. **Lücken**, die für Justin interessant sind: Dokumentenbeschaffung bei WEG-Verwaltungen inkl. Nachfassen und Status, Notar-Datenblatt, objektübergreifende Status-Dashboards für den Chef, Verknüpfung mit dem **Büro-NAS**, individuelle Regeln, die der Prozessmanager nicht abbilden kann (KI-Prüfung, Bedingungen über mehrere Datensätze), Bewertungs-/Nachbetreuungsstrecken, Reporting.
5. **Achtung Überschneidung im Marketplace:** „CoMakler“ bietet bereits KI-Dokumentenerkennung (> 65 Dokumenttypen), Upload-Links für Eigentümer, Schwärzen, Freigabe-Seiten für Bank/Notar, ab 39 € pro Monat. Das ist ein **direkter Wettbewerber zum Unterlagen-Scan** (siehe Thema 3) – Justins Vorteil muss im Zuschnitt (Hausverwaltungs-Nachforderung, NAS, ImmoNr-Logik von BEG, persönlicher Service) liegen.

## Funktionen im Detail

### Versionen und Preise (laut onOffice-Website, Abruf 10.12.2026)
| Version | Preis pro User/Monat zzgl. MwSt. | Relevantes |
|---|---|---|
| enterprise pro | 79 € | Kern-CRM, Exposés, Portale, Marketplace, + 1 Zusatzmodul nach Wahl |
| enterprise all-in | 99 € | zusätzlich Anfragenmanager, Prozessmanager, API, onPointment, AI Studio, AI Connector, Vertragsvorlagen, E-Mail-Archivierung u. a. |
| enterprise expert | auf Anfrage | wie all-in plus Beratung/Schulung/Support |

Zusätzlich 50 € Servicepauschale pro Firma/Monat (entfällt ab 10 Usern), Setup-Gebühr, 24 Monate Laufzeit. Hinweis: Die KI-Seite von onOffice ordnet AI Studio/AI Connector „expert“ zu, die Preisseite „all-in“ – widersprüchlich, im Einzelfall prüfen.

### Prozessmanager
- Visueller Ablauf-Editor (Flussdiagramm), eigene Vorlagen und fertige „Prozess-Pakete“ (Akquise, Datenpflege, Lead-Management, HR).
- Start manuell oder per **Auto-Start** (z. B. neue Anfrage, Vertrag unterschrieben, DSGVO-Einwilligung, Statuswechsel „verkauft“).
- Schritte: E-Mails, Aufgaben, Entscheidungen, **Webhook** zu Drittanbietern.
- Enthalten ab all-in, sonst kostenpflichtiges Upgrade.
- Grenzen (soweit öffentlich erkennbar): keine KI-Logik im Prozess, Webhook ohne Info, welche Felder sich geändert haben; komplexe Bedingungen/Schleifen und externe Dateien (NAS) nur über Drittsysteme.

### Anfragenmanager + automatischer Exposéversand
- Liest eingehende Anfragen (auch von Portalen), gleicht Kontakt mit der Datenbank ab bzw. legt ihn an, verschickt automatisch das Exposé mit wählbarer Vorlage (Kauf/Miete unterschiedlich).
- Fehlen Pflichtangaben, wird automatisch eine Kontaktdaten-Vervollständigung angefordert.
- → Was Justin für BEG per Make gebaut hat (Suchauftrag-Angebot, Absagen), muss gegen diesen Funktionsumfang abgegrenzt werden. Sinnvoll ist Make dort, wo der Anfragenmanager aufhört: KI-Vorqualifizierung freier Textanfragen, individuelle Absagelogik, Suchauftrags-Angebote mit Matching-Regeln.

### Online-Terminbuchung (onPointment)
- Interessenten buchen freigegebene Slots selbst, Termin landet im onOffice-Kalender am Kontakt. „Blocker“ für feste Besichtigungsfenster.
- Derzeit für alle als Test, künftig Kernfunktion in all-in/expert und onOffice-WP-Website.
- Erinnerungen/Gruppenbesichtigungen nicht beschrieben → mögliche Ergänzung per Prozessmanager/Make.

### KI-Funktionen
- **AI-Writer** (Marketplace, kostenlos): Objektbeschreibungen aus Stammdaten, Tonalität wählbar.
- **AI Mail Composer**: Stichpunkte → E-Mail, Umformulieren, Zusammenfassen (kostenlos).
- **AI Studio**: KI-Agenten legen Objektdatensätze aus Notizen, Mails, Fotos, Sprachmemos an; Bildoptimierung, virtuelles Staging (nutzungsabhängige Gebühren).
- **AI Connector**: Externe KI-Chats (Claude, ChatGPT, Mistral) greifen mit Benutzerrechten auf CRM-Daten zu.
- Hosting laut onOffice auf eigenen Servern, kein Training öffentlicher Modelle.
- → **Exposé-Texte und E-Mail-Formulierung nicht nachbauen.** Mehrwert liegt in Prozessen, die mehrere Systeme verbinden.

### API
- JSON-API, Endpunkt `https://api.onoffice.de/api/stable/api.php`; Authentifizierung mit API-User (Token) + Secret, Signatur per HMAC (Version 2 empfohlen). Offizielle SDKs (u. a. PHP).
- Ressourcen: Immobilien (lesen/anlegen/ändern, PDF-Exposé, Dateien, Bilder), Adressen, Suchkriterien inkl. Matching, Aktivitäten (Agentslog), Termine, Aufgaben, Verknüpfungen, Dateien, E-Mails, Einstellungen.
- **API-Modul ist kostenpflichtig** bzw. in all-in enthalten; Zugriffsrechte des API-Users pro Modul („nur eigene“ reicht meist nicht).
- Webhooks: kommen aus dem Prozessmanager oder als Marketplace-Webhooks; enthalten nicht die geänderten Felder → Make muss nachlesen.

### Marketplace
- In pro/all-in/expert enthalten; Abrechnung zentral über Zahlungsdienstleister; Preismodelle: pro Auftrag, Abo oder kostenlos.
- Ca. 60 Dienste in Kategorien Visualisierung, Automatisierung, Rechtssicherheit, Bewertung, Video, Schnittstellen.
- Beispiele: CoMakler (Dokumente), PROPUP (Formulare & Workflows), propform.io (Webformulare), timum (Besichtigungsorganisation), finioo (Bewerbermappe), Mieter-Bonitätscheck, PriceHubble/Sprengnetter (Bewertung), onpreo/BOTTIMMO/Wordliner (Akquise), DocuSign-Connector, Zapier-Connector, AreaButler (Lage + KI).
- **Partner werden**: Antrag über Formular; Dienst läuft als iFrame + API, Abrechnung über onOffice. → Langfristige Option, eine Jivo-Lösung als Marketplace-App anzubieten (Umsatzbeteiligung öffentlich nicht genannt).

## Lückenanalyse – wo Justin sinnvoll ergänzt

| Bereich | onOffice-Standard | Lücke / Ansatz für Jivo |
|---|---|---|
| Unterlagen beschaffen | Dateiablage am Objekt; CoMakler im Marketplace | Nachforderung bei Hausverwaltungen mit Fristen und Status, NAS-Ablage, BEG-spezifische Benennung (ImmoNr) – Justin hat das schon; ggf. als Zusatz zu CoMakler denken statt Konkurrenz |
| Status/Überblick | Statistiken, Erfolgscockpit | Ein einfaches „Was fehlt wo?“-Dashboard pro Objekt für Büroalltag und Chef |
| Notar-Vorbereitung | Vertragsvorlagen (all-in) | Notar-Datenblatt aus CRM-Daten, Unterlagenpaket, Fristen 14 Tage Verbraucher |
| Besichtigung | onPointment-Buchung | Erinnerungen, Feedback-Abfrage, Auswertung je Objekt für Eigentümer-Report |
| Eigentümer-Reporting | Immofeedback | Wöchentlicher automatischer Vermarktungsbericht an Eigentümer (Anfragen, Besichtigungen, Feedback) |
| Nachbetreuung/Bewertungen | Prozessmanager-Mails möglich | Fertige Strecke: Glückwunsch, Bewertungsanfrage, Jahrestag, Empfehlungsbitte |
| KI-Prüfung | AI Studio (Daten anlegen) | KI-Prüfung von Dokumenten (Inhalt, Gültigkeit, Sonderumlagen in Protokollen) |
| Integration Büro | Microsoft 365, Sync | NAS, lokale Ordnerstrukturen, Make-Szenarien mit anderen Tools |

## Konsequenzen für Block 2/3

- Jede Idee bekommt eine Spalte „onOffice kann das schon?“.
- Technischer Standardweg: **onOffice-Prozessmanager (Auslöser) → Make (Logik/KI) → onOffice-API (Rückschreiben)**. Prototypen arbeiten mit einem **Mock der onOffice-API**, damit keine echten Zugänge nötig sind.
- Make bucht Operationen auch bei leeren Polling-Läufen → Webhooks bevorzugen.

## Offene Fragen an BEG (für Justin)
- Welche onOffice-Version und welche Module sind gebucht (pro/all-in/expert, API-Modul, Prozessmanager, Anfragenmanager)?
- Gibt es schon einen API-User für Make? Welche Rechte hat er?
- Ist CoMakler oder ein anderes Marketplace-Tool im Einsatz?

## Quellen (abgerufen 10.12.2026)
- onOffice: Immobiliensoftware, Versionen und Preise – https://onoffice.com/immobiliensoftware/
- onOffice: Prozessmanager – https://onoffice.com/en/real-estate-software/process-manager/
- onOffice: Prozess-Pakete – https://onoffice.com/en/real-estate-software/process-packages
- onOffice: Factsheet Prozessmanager (PDF) – https://downloads.onoffice.com/dach/factsheets/Factsheet-Prozessmanager.pdf
- onOffice: Anfragenmanager – https://onoffice.com/en/real-estate-software/enquiry-manager/
- onOffice: Automatischer Exposéversand – https://onoffice.com/en/real-estate-software/automatic-brochure-dispatch/
- onOffice: KI-Funktionen – https://en.onoffice.com/real-estate-software/ai/
- onOffice: onPointment Online-Terminbuchung – https://onoffice.com/en/real-estate-software/online-appointment-booking-system/
- onOffice: Marketplace – https://onoffice.com/en/real-estate-software/marketplace
- onOffice Hilfe: Anbieterübersicht Marketplace – https://de.enterprisehilfe.onoffice.com/help_entries/additional-information-for-individual-providers/?lang=en
- onOffice Hilfe: CoMakler – https://de.enterprisehilfe.onoffice.com/help_entries/additional-information-for-individual-providers/comakler-document-contract-management/?lang=en
- onOffice API-Doku: Erste Schritte – https://apidoc.onoffice.de/erste-schritte/
- onOffice API-Doku: Execute Webhooks – https://apidoc.onoffice.de/actions/aktionen-ausfuehren/execute-webhooks/
- onOffice Marketplace-Doku für Anbieter – https://marketplacedoc.onoffice.de/en
- onOffice: Workshop-Handout „make.com“ (02/2026, PDF) – https://onoffice.com/app/uploads/2026/02/P-dDE-1715-25V1-Handout-eBook-make.pdf
