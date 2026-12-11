# Webseite „Jivo Automation“ (Arbeitstitel)

Statische Next.js-Webseite (App Router, TypeScript), **mobil zuerst**, ohne externe Schriften, Skripte oder Tracking. **Nicht deployt** und mit `noindex` versehen.

## Start

```bash
cd website
npm install
npm run dev        # Entwicklung: http://localhost:3000
npm run vorschau   # statischer Build (out/) + lokaler Server auf http://localhost:3000
npm test           # 20 Tests (Formular, Seiten, feste Grenzen)
```

Screenshots neu erzeugen (Playwright wird bewusst nicht mitinstalliert):

```bash
npm i -D playwright && npx playwright install chromium
npm run build && npm run screenshots
```

## Inhalt

| Seite / Bereich | Datei |
|---|---|
| Startseite: Nutzenversprechen, Probleme, Leistungen + Preise, Ablauf, Werte, Fallstudie-Platzhalter, Über mich, FAQ, Kontakt | `app/page.tsx` |
| Alle Texte und Preise an einer Stelle | `lib/inhalte.ts` |
| Kontaktformular (Platzhalter, **sendet nichts**) | `components/Kontaktformular.tsx`, Prüflogik `lib/kontakt.ts` |
| Impressum / Datenschutz (Platzhalter, „muss rechtlich geprüft werden“) | `app/impressum/`, `app/datenschutz/` |
| Screenshots 390 px und Desktop | `screenshots/` |

Texte ändern: nur `lib/inhalte.ts` bearbeiten. Preise müssen zu `docs/ANGEBOTE.md` passen – ein Test prüft das.

## Was die Tests absichern (`tests/grenzen.test.ts`)
- kein Kundenname, kein Hinweis auf den Ausbildungsbetrieb im Quelltext,
- kein Versand (`fetch`, `sendBeacon`, `XMLHttpRequest`, `mailto`-Formular),
- keine externen Ressourcen (DSGVO-freundlich, keine Google Fonts),
- Preise identisch mit `docs/ANGEBOTE.md`.

## Was vor dem Veröffentlichen fehlt
1. **Name final** (siehe `docs/NAMEN.md`), Domain und Marke prüfen; Logo (aktuell nur ein „J“-Zeichen).
2. **Impressum und Datenschutz** von Fachperson bzw. geprüftem Generator erstellen lassen; Adressfrage klären (keine Privatadresse).
3. **Nebentätigkeit** mit dem Ausbildungsbetrieb abklären, bevor die Seite öffentlich ist.
4. **Umsatzsteuer-Hinweis** bei den Preisen nach Entscheidung zur Kleinunternehmerregelung ergänzen.
5. **Kontaktformular anbinden** (z. B. eigener Mail-Versand über den Hoster oder ein EU-Formulardienst mit AV-Vertrag) und in der Datenschutzerklärung beschreiben. Bis dahin reichen E-Mail und Telefon.
6. **Foto** und echte Kontaktdaten einsetzen.
7. **Fallstudie** erst nach schriftlicher Freigabe des Kunden einsetzen (`lib/inhalte.ts` → `fallstudie`).
8. `robots: { index: false }` in `app/layout.tsx` entfernen, wenn die Seite live gehen soll.
9. Hosting wählen (statischer Export in `out/` läuft auf jedem Webspace, z. B. deutscher Hoster mit AV-Vertrag).
