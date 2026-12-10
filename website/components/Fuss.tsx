import { marke } from "@/lib/inhalte";

export default function Fuss() {
  return (
    <footer className="fuss">
      <div className="container fuss-innen">
        <div>
          <strong>{marke.name}</strong>
          <p className="klein">{marke.hinweisArbeitstitel}</p>
          <p className="klein">{marke.region}</p>
        </div>
        <nav aria-label="Rechtliches" className="fuss-links">
          <a href="/impressum/">Impressum</a>
          <a href="/datenschutz/">Datenschutz</a>
        </nav>
      </div>
      <p className="container klein fuss-unten">
        Lokale Vorschau · nicht veröffentlicht · © {new Date().getFullYear()} {marke.name}
      </p>
    </footer>
  );
}
