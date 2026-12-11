# Gerüst für den AV-Vertrag (Art. 28 DSGVO) mit Kunden

**Kein fertiger Vertrag und keine Rechtsberatung.** Empfohlen: ein anerkanntes Muster als Basis nehmen (z. B. Muster des Bayerischen Landesamts für Datenschutzaufsicht, BayLDA, oder der GDD) und diese Liste als Ausfüllhilfe verwenden. Vor dem ersten Einsatz prüfen lassen.

Rollen: **Kunde = Verantwortlicher**, **Justin = Auftragsverarbeiter**.

## 1. Was für BEG eingetragen wird (Vorschlag)

| Abschnitt | Inhalt (Vorschlag) |
|---|---|
| Gegenstand | Einrichtung, Betrieb und Wartung von Automatisierungen (Make-Szenarien, Unterlagen-Scan) und Web-Anwendungen für die Objektbearbeitung |
| Dauer | wie Hauptvertrag bzw. Betreuungsvertrag; endet mit ihm |
| Art und Zweck | Abruf, Sortierung und Ablage von Objektunterlagen; Erstellung von Entwürfen (Berichte, E-Mails); Anzeige von Objektstatus und Fristen |
| Datenarten | Kontaktdaten (Name, Anschrift, E-Mail, Telefon); Objektdaten mit Personenbezug (Eigentümer, Grundbuchangaben); Kommunikationsinhalte; bei Notar-Datenblatt ggf. Geburtsdatum, Steuer-ID |
| Betroffene | Eigentümer, Kauf- und Mietinteressenten, Käufer, Ansprechpartner bei Hausverwaltungen, Notariate |
| Ausgeschlossen | Ausweiskopien (GwG) nur, wenn ausdrücklich vereinbart; keine Weitergabe an KI-Dienste ohne schriftliche Freigabe |
| Weisungen | schriftlich bzw. per E-Mail durch den Inhaber |
| Datenpannen | Meldung an den Kunden unverzüglich, spätestens innerhalb von 24 Stunden nach Kenntnis |
| Rückgabe/Löschung | nach Vertragsende innerhalb von 30 Tagen; Bestätigung schriftlich |

## 2. Unterauftragsverarbeiter (vor Abschluss je Kunde prüfen)

| Dienst | Zweck | Sitz/Region | Grundlage, die zu dokumentieren ist |
|---|---|---|---|
| Make (Celonis) | Automatisierungen | EU-Region wählen, wenn verfügbar | DPA des Anbieters |
| Hosting der Web-App (z. B. Vercel oder deutscher Hoster) | Betrieb | EU-Region | DPA; bei US-Anbieter Übermittlungsgrundlage (EU-US Data Privacy Framework oder Standardvertragsklauseln) |
| Datenbank (z. B. Neon) | Speicherung | EU-Region | wie oben |
| KI-API (nur falls genutzt) | Entwürfe, Klassifizierung | EU-Verarbeitung bevorzugt | DPA; kein Training auf Kundendaten |
| NAS beim Kunden | Ablage | beim Kunden | kein Unterauftrag (Infrastruktur des Kunden) |

Empfehlung aus `docs/ANGEBOTE.md`: Konten (Make, Hosting, KI) möglichst **auf den Kunden** laufen lassen. Dann ist der Kunde selbst Vertragspartner dieser Dienste, und die Liste oben wird kürzer.

## 3. Technische und organisatorische Maßnahmen (TOMs), Stichpunkte
- Zwei-Faktor-Anmeldung bei allen Diensten; Passwortmanager; Zugänge personengebunden.
- Zugangsdaten nie im Code, nur in Server-Secrets bzw. im Make-Schlüsselspeicher.
- Nur erfundene Daten in Repository, Tests und Screenshots.
- Verschlüsselte Datenträger auf dem eigenen Rechner; keine Kundendaten auf Geräten des Ausbildungsbetriebs.
- Protokolle ohne Klartext-Personendaten, wo möglich; Löschfristen je Szenario.
- Jährliche Überprüfung der TOMs.

Quellen und Hintergrund: `docs/recherche/05-rechtliches.md` Abschnitt 4.
