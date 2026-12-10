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
