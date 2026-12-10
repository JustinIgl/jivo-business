import Kontaktformular from "@/components/Kontaktformular";
import {
  ablauf,
  fallstudie,
  faq,
  hero,
  kontakt,
  leistungen,
  marke,
  preisHinweis,
  probleme,
  ueberMich,
  werte,
} from "@/lib/inhalte";

export default function Startseite() {
  return (
    <>
      <section className="hero">
        <div className="container hero-innen">
          <p className="kicker">{hero.kicker}</p>
          <h1>{hero.titel}</h1>
          <p className="hero-text">{hero.text}</p>
          <div className="knopf-reihe">
            <a className="knopf knopf-primaer" href="#kontakt">
              {hero.ctaPrimaer}
            </a>
            <a className="knopf knopf-sekundaer" href="#leistungen">
              {hero.ctaSekundaer}
            </a>
          </div>
          <ul className="hero-fakten" aria-label="Auf einen Blick">
            <li>Feste Preise</li>
            <li>Live in 1–2 Wochen</li>
            <li>Ansprechpartner vor Ort</li>
          </ul>
        </div>
      </section>

      <section className="abschnitt" aria-labelledby="probleme-titel">
        <div className="container">
          <h2 id="probleme-titel">Kommt Ihnen das bekannt vor?</h2>
          <div className="raster raster-3">
            {probleme.map((p) => (
              <article key={p.titel} className="karte">
                <h3>{p.titel}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="leistungen" className="abschnitt abschnitt-hell" aria-labelledby="leistungen-titel">
        <div className="container">
          <h2 id="leistungen-titel">Leistungen und Preise</h2>
          <p className="einleitung">Vier Bausteine – einzeln buchbar, am besten in dieser Reihenfolge.</p>
          <div className="raster raster-4">
            {leistungen.map((l) => (
              <article key={l.id} className="karte karte-leistung" id={l.id}>
                <h3>{l.titel}</h3>
                <p className="preis">{l.preis}</p>
                <p className="klein preis-hinweis">{l.preisHinweis}</p>
                <p>{l.text}</p>
                <ul className="haken">
                  {l.punkte.map((pkt) => (
                    <li key={pkt}>{pkt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="klein">{preisHinweis}</p>
        </div>
      </section>

      <section id="ablauf" className="abschnitt" aria-labelledby="ablauf-titel">
        <div className="container">
          <h2 id="ablauf-titel">So arbeiten wir zusammen</h2>
          <ol className="ablauf">
            {ablauf.map((a) => (
              <li key={a.schritt}>
                <span className="ablauf-nr" aria-hidden="true">
                  {a.schritt}
                </span>
                <div>
                  <h3>{a.titel}</h3>
                  <p>{a.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="abschnitt abschnitt-hell" aria-labelledby="werte-titel">
        <div className="container">
          <h2 id="werte-titel">Worauf Sie sich verlassen können</h2>
          <div className="raster raster-4">
            {werte.map((w) => (
              <article key={w.titel} className="karte karte-flach">
                <h3>{w.titel}</h3>
                <p>{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="fallstudie" className="abschnitt" aria-labelledby="fallstudie-titel">
        <div className="container">
          <h2 id="fallstudie-titel">{fallstudie.titel}</h2>
          <div className="fallstudie">
            <p className="fallstudie-platzhalter">{fallstudie.platzhalter}</p>
            <p>{fallstudie.text}</p>
          </div>
        </div>
      </section>

      <section id="ueber-mich" className="abschnitt abschnitt-hell" aria-labelledby="ueber-titel">
        <div className="container ueber">
          <div className="foto-platzhalter" aria-label="Platzhalter für ein Foto">
            {ueberMich.fotoPlatzhalter}
          </div>
          <div>
            <h2 id="ueber-titel">{ueberMich.titel}</h2>
            {ueberMich.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <p className="klein">Unterwegs in: {marke.region}</p>
          </div>
        </div>
      </section>

      <section id="faq" className="abschnitt" aria-labelledby="faq-titel">
        <div className="container text-seite">
          <h2 id="faq-titel">Häufige Fragen</h2>
          {faq.map((f) => (
            <details key={f.frage} className="faq">
              <summary>{f.frage}</summary>
              <p>{f.antwort}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="kontakt" className="abschnitt abschnitt-dunkel" aria-labelledby="kontakt-titel">
        <div className="container kontakt">
          <div>
            <h2 id="kontakt-titel">{kontakt.titel}</h2>
            <p>{kontakt.text}</p>
            <p>
              E-Mail: {marke.email}
              <br />
              Telefon: {marke.telefon}
            </p>
          </div>
          <Kontaktformular />
        </div>
      </section>
    </>
  );
}
