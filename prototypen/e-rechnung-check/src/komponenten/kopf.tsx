import Link from "next/link";

export function Kopf({ titel, unter, nav = [] }: { titel: string; unter: string; nav?: { href: string; text: string }[] }) {
  return (
    <header className="kopf">
      <div className="kopf-innen">
        <div>
          <Link href="/" className="kopf-titel">
            {titel}
          </Link>
          <div className="kopf-unter">{unter}</div>
        </div>
        {nav.length > 0 && (
          <nav className="kopf-nav">
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.text}
              </Link>
            ))}
          </nav>
        )}
      </div>
      <div className="demo-hinweis">Prototyp mit erfundenen Beispieldaten – es wird nichts versendet und nichts gespeichert.</div>
    </header>
  );
}
