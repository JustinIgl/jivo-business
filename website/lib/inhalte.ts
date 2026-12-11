// Alle Texte der Webseite an einer Stelle. So lassen sie sich leicht ändern
// und in Tests prüfen (z. B. dass keine Kundennamen auftauchen).
// Preise stammen aus docs/ANGEBOTE.md und müssen dort und hier gleich bleiben.

export const marke = {
  name: "Jivo Automation",
  hinweisArbeitstitel: "Arbeitstitel – Name noch nicht final",
  region: "Schwäbisch Hall · Heilbronn-Franken · Hohenlohe · Raum Stuttgart",
  email: "[E-Mail-Adresse folgt]",
  telefon: "[Telefonnummer folgt]",
};

export const hero = {
  kicker: "Prozessautomatisierung für Maklerbüros und kleine Firmen",
  titel: "Weniger Hinterhertelefonieren. Mehr Zeit für Kunden.",
  text:
    "Ich verbinde die Werkzeuge, die Sie schon nutzen – zum Beispiel onOffice, E-Mail und Ihr Büro-Laufwerk – " +
    "und baue kleine Web-Apps für die Lücken dazwischen. Zu festen Preisen, in kleinen Schritten, mit einem Ansprechpartner aus der Region.",
  ctaPrimaer: "Kostenloses Erstgespräch",
  ctaSekundaer: "Leistungen und Preise",
};

export const probleme = [
  {
    titel: "Unterlagen jagen",
    text: "Grundbuch, Teilungserklärung, Protokolle: Bis alles von Eigentümern und Hausverwaltungen da ist, vergehen oft Wochen – mit vielen Nachfragen.",
  },
  {
    titel: "Abstimmen und Nachfassen",
    text: "Interessenten, Besichtigungen, Rückmeldungen an Eigentümer: Viele kleine Schritte, die jemand im Kopf behalten muss.",
  },
  {
    titel: "Doppelt eintippen",
    text: "Daten aus E-Mails ins CRM, aus dem CRM in Word, aus Word an den Notar. Jeder Medienbruch kostet Zeit und erzeugt Fehler.",
  },
];

export type Leistung = {
  id: string;
  titel: string;
  preis: string;
  preisHinweis: string;
  text: string;
  punkte: string[];
};

export const leistungen: Leistung[] = [
  {
    id: "prozess-check",
    titel: "Prozess-Check",
    preis: "390 €",
    preisHinweis: "Festpreis · wird bei einem Auftrag ab 1.500 € angerechnet",
    text: "Ich schaue mir Ihre Abläufe an (vor Ort oder per Video) und zeige, wo Sie am meisten Zeit verlieren.",
    punkte: [
      "ca. 3 Stunden Gespräch und Analyse",
      "Bericht mit den 5 größten Zeitfressern",
      "Vorschläge mit Aufwand und Preis",
      "Was Ihre Software schon kann – ohne Zusatzkosten",
    ],
  },
  {
    id: "automatisierung",
    titel: "Automatisierung",
    preis: "ab 490 €",
    preisHinweis: "je Ablauf · typisch 490–1.900 €",
    text: "Wiederkehrende Abläufe laufen von selbst: Anfragen beantworten, Unterlagen nachfordern, Termine erinnern, Berichte erstellen.",
    punkte: [
      "Make, onOffice-Prozessmanager, E-Mail, Kalender",
      "KI schreibt Entwürfe – Sie geben frei",
      "Live in 1–2 Wochen",
      "Dokumentation und Einweisung inklusive",
    ],
  },
  {
    id: "web-app",
    titel: "Web-App",
    preis: "ab 2.900 €",
    preisHinweis: "Festpreis nach Prozess-Check · typisch 2.900–8.000 €",
    text: "Wo Standard-Software aufhört: kleine, schnelle Anwendungen für genau Ihren Ablauf – im Browser, auch auf dem Smartphone.",
    punkte: [
      "z. B. Unterlagen-Übersicht je Objekt",
      "z. B. Datenblatt für den Notar",
      "Anbindung an Ihr CRM über Schnittstelle",
      "Daten auf Servern in der EU",
    ],
  },
  {
    id: "betreuung",
    titel: "Betreuung",
    preis: "ab 49 € / Monat",
    preisHinweis: "Basis 49 € · Standard 99 € · Plus 179 € · monatlich kündbar nach 3 Monaten",
    text: "Damit alles läuft, wenn sich etwas ändert: Überwachung, kleine Anpassungen und ein fester Ansprechpartner.",
    punkte: [
      "Fehler-Überwachung der Automatisierungen",
      "Anpassungen bei Änderungen an Software oder Ablauf",
      "Antwort innerhalb von 1 Werktag",
      "Monatlicher Kurzbericht",
    ],
  },
];

/**
 * Offene Entscheidung von Justin (siehe docs/ENTSCHEIDUNGEN.md):
 * null = noch offen (Platzhalter bleibt sichtbar), true = Kleinunternehmer (§ 19 UStG), false = Regelbesteuerung.
 */
export const kleinunternehmer: boolean | null = null;

export function umsatzsteuerHinweis(ku: boolean | null): string {
  if (ku === true) return "Alle Preise sind Endpreise. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.";
  if (ku === false) return "Alle Preise netto zzgl. gesetzlicher Umsatzsteuer (derzeit 19 %).";
  return "Alle Preise netto. [Hinweis zur Umsatzsteuer ergänzen, sobald die Entscheidung zur Kleinunternehmerregelung getroffen ist.]";
}

export const preisHinweis =
  umsatzsteuerHinweis(kleinunternehmer) +
  " Laufende Kosten für Werkzeuge (z. B. Make, KI-Dienste, Hosting) trägt der Kunde direkt oder sie werden transparent weitergegeben.";

export const ablauf = [
  {
    schritt: "1",
    titel: "Erstgespräch",
    text: "30 Minuten, kostenlos, per Telefon oder Video. Sie erzählen, wo es hakt – ich sage ehrlich, ob ich helfen kann.",
  },
  {
    schritt: "2",
    titel: "Prozess-Check",
    text: "Wir gehen Ihre Abläufe durch. Sie bekommen einen Bericht mit Vorschlägen, Aufwand und Festpreisen.",
  },
  {
    schritt: "3",
    titel: "Umsetzung in kleinen Schritten",
    text: "Eine Automatisierung nach der anderen, jede in 1–2 Wochen live. Sie testen mit, bevor etwas echt läuft.",
  },
  {
    schritt: "4",
    titel: "Betreuung",
    text: "Ich überwache die Abläufe, passe sie an und bin Ihr Ansprechpartner, wenn sich etwas ändert.",
  },
];

export const fallstudie = {
  titel: "Aus der Praxis",
  platzhalter: "[Fallstudie folgt nach Freigabe]",
  text:
    "Hier steht bald ein Beispiel aus einem Maklerbüro: Ausgangslage, was gebaut wurde und wie viel Zeit es spart. " +
    "Veröffentlicht wird es erst, wenn der Kunde zugestimmt hat.",
};

export const ueberMich = {
  titel: "Wer dahintersteckt",
  text: [
    "Ich bin Justin, angehender Fachinformatiker für Digitale Vernetzung. Neben meiner Ausbildung automatisiere ich Abläufe und baue Web-Apps für kleine Unternehmen.",
    "Mein Schwerpunkt sind Maklerbüros: Ich kenne die Abläufe von der Objektaufnahme bis zum Notartermin aus echter Projektarbeit – nicht nur aus Prospekten.",
    "Sie haben bei mir einen festen Ansprechpartner, der vor Ort vorbeikommen kann und verständlich erklärt, was er baut.",
  ],
  fotoPlatzhalter: "[Foto folgt]",
};

export const werte = [
  { titel: "Feste Preise", text: "Sie wissen vorher, was es kostet. Keine offenen Stundenzettel." },
  { titel: "Mensch gibt frei", text: "KI schreibt Entwürfe, verschickt aber nichts ohne Ihre Freigabe." },
  { titel: "Datenschutz mitgedacht", text: "Auftragsverarbeitungsvertrag, EU-Server und so wenig Daten wie nötig." },
  { titel: "Nichts doppelt bauen", text: "Was Ihre Software schon kann, richten wir ein – statt es neu zu programmieren." },
];

export const faq = [
  {
    frage: "Brauche ich dafür neue Software?",
    antwort:
      "Meistens nicht. Ich arbeite mit dem, was Sie haben – zum Beispiel onOffice, Outlook oder Gmail und Ihrem Büro-Laufwerk. Für Automatisierungen kommt oft Make dazu (ab ca. 10 € im Monat).",
  },
  {
    frage: "Was passiert mit den Daten meiner Kunden?",
    antwort:
      "Wir schließen einen Vertrag zur Auftragsverarbeitung ab. Ich nutze bevorzugt Dienste mit Servern in der EU und gebe nur die Daten weiter, die für den Ablauf nötig sind.",
  },
  {
    frage: "Verschickt die KI selbstständig E-Mails?",
    antwort:
      "Nein. KI erstellt Entwürfe, Sie oder Ihr Team prüfen und senden. Wo KI eingesetzt wird, sage ich es Ihnen vorher.",
  },
  {
    frage: "Was ist, wenn etwas nicht funktioniert?",
    antwort:
      "Mit dem Betreuungspaket überwache ich die Abläufe und melde mich, bevor Sie es merken. Ohne Paket behebe ich Fehler in meiner Arbeit in den ersten 30 Tagen kostenlos.",
  },
  {
    frage: "Sie machen das neben der Ausbildung – wie schnell sind Sie erreichbar?",
    antwort:
      "Ich antworte innerhalb eines Werktags, meist am selben Abend. Termine vor Ort lege ich auf Randzeiten oder Urlaubstage. Das sage ich lieber ehrlich vorher.",
  },
  {
    frage: "Arbeiten Sie nur für Makler?",
    antwort:
      "Makler sind mein Schwerpunkt. Die gleichen Methoden helfen aber auch anderen kleinen Firmen mit vielen wiederkehrenden Abläufen, zum Beispiel Hausverwaltungen oder Handwerksbetrieben.",
  },
];

export const kontakt = {
  titel: "Erstgespräch anfragen",
  text: "Schreiben Sie mir kurz, wo es hakt. Ich melde mich innerhalb eines Werktags.",
  formularHinweis:
    "Platzhalter: Dieses Formular sendet noch nichts. Es wird erst angebunden, wenn Datenschutzerklärung und Versandweg geklärt sind.",
  datenHinweis:
    "Ich frage nur ab, was ich für eine Antwort brauche: Name und E-Mail für die Rückmeldung, Ihre Nachricht für die Vorbereitung.",
};

export const rechtlicherHinweis =
  "Platzhalter – muss vor Veröffentlichung rechtlich geprüft werden.";
