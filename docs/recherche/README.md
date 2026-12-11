# Recherche – Übersicht (Block 1)

Stand: 10.12.2026. Jede Datei enthält Kurzfazit, Details und Quellen mit Abrufdatum.

| Nr. | Datei | Thema |
|---|---|---|
| 1 | [01-zeitfresser-maklerbuero.md](01-zeitfresser-maklerbuero.md) | Zeitfressende Abläufe im Maklerbüro, wo Automatisierung/KI hilft |
| 2 | [02-onoffice-funktionen-luecken.md](02-onoffice-funktionen-luecken.md) | Was onOffice kann (Prozessmanager, Anfragenmanager, Marketplace, API) und Lücken |
| 3 | [03-wettbewerber.md](03-wettbewerber.md) | Agenturen, Marketplace-Tools, KI-Tools, Preise, Positionierungslücke |
| 4 | [04-marketing-b2b.md](04-marketing-b2b.md) | Webseite, LinkedIn, Instagram, Google-Profil, Empfehlungen, Fallstudien |
| 5 | [05-rechtliches.md](05-rechtliches.md) | Gewerbe, Kleinunternehmer, Impressum/Datenschutz, AVV, KI-Verordnung, Haftung (keine Rechtsberatung) |
| 6 | [06-weitere-maerkte-und-pakete.md](06-weitere-maerkte-und-pakete.md) | Was sich schnell und wiederholt verkaufen lässt: Handwerk, Steuerbüros, E-Rechnung, Bewertungen (11.12.2026) |

## Die wichtigsten Erkenntnisse quer über alle Themen

1. **Der größte Zeitfresser ist Koordination, nicht Verkaufen:** Unterlagen (vor allem von WEG-Verwaltungen, 1–4 Wochen), Besichtigungsabstimmung, Notar-Vorbereitung, Nachfassen. Genau Justins Feld.
2. **onOffice nicht nachbauen:** Anfragenmanager, automatischer Exposéversand, Online-Terminbuchung, KI-Texte (AI-Writer kostenlos) und Prozessmanager gibt es schon – meist ab Version „all-in“. Justins Mehrwert: Lücken zwischen Systemen schließen (onOffice-Prozessmanager → Webhook → Make → onOffice-API, NAS, kleine Web-Apps).
3. **Es gibt keine offizielle onOffice-App in Make.** Der Weg geht über Webhooks und die kostenpflichtige/all-in-API mit HMAC-Signatur. Erste Frage an BEG: welche onOffice-Version und Module?
4. **Wettbewerb:** Makler-Spezialisten (InnoBrain, PropCon, onOffice Consulting) nennen keine Preise; KMU-Automatisierer liegen bei Setup ab 500 € / 1.500 € / 5.000 € + 79–199 €/Monat Betreuung. **CoMakler** (Marketplace, ab 39 €) überschneidet sich direkt mit dem Unterlagen-Scan.
5. **Marketing:** Empfehlungen, eine freigegebene Fallstudie und transparente Preisrahmen schlagen Reichweite. LinkedIn mit wenig, aber echtem Content und Kommentieren; Instagram nur Zweitverwertung; Google-Profil als Einzugsgebiet ohne Privatadresse.
6. **Recht/Formales:** Nebentätigkeit mit Ausbildungsbetrieb klären, Gewerbe anmelden (Standardfall), Kleinunternehmer bis 25.000 €/100.000 €, AV-Vertrag mit jedem Kunden (auch BEG!), KI-Transparenzpflichten seit 02.08.2026 (KI-Hinweis bei Chatbots/automatischen Antworten, Deepfakes kennzeichnen), IT-Haftpflicht prüfen.

## Design-Regeln für Block 2 und 3 (aus der Recherche abgeleitet)
- Jede Idee: „Kann onOffice das schon?“ prüfen.
- Mensch gibt frei: KI erzeugt Entwürfe, versendet nicht selbst.
- Personenbezogene Daten sparsam an KI geben, EU-Verarbeitung bevorzugen, AV-Vertrag mitdenken.
- Webhooks statt Polling (Make-Kosten).
- CRM-Zugriff über eine Adapter-Schicht, damit ein späteres Produkt auch mit Propstack/FLOWFACT funktioniert.
