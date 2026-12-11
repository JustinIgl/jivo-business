import { marke } from "@/lib/inhalte";

export default function Kopf() {
  return (
    <header className="kopf">
      <div className="container kopf-innen">
        <a href="/" className="logo" aria-label={`${marke.name} – Startseite`}>
          <span className="logo-zeichen" aria-hidden="true">J</span>
          <span className="logo-text">{marke.name}</span>
        </a>
        <nav aria-label="Hauptnavigation" className="nav">
          <a href="/#leistungen">Leistungen</a>
          <a href="/#ablauf">Ablauf</a>
          <a href="/#faq">FAQ</a>
          <a href="/#kontakt" className="nav-cta">Kontakt</a>
        </nav>
      </div>
    </header>
  );
}
