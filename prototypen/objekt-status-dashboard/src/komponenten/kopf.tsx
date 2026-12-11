import Link from "next/link";
import { deutsch } from "@/lib/datum";

export function Kopf({ heute, quelle, aktiv }: { heute: string; quelle: string; aktiv: "uebersicht" | "fristen" }) {
  return (
    <header className="kopf">
      <div className="kopf-innen">
        <div>
          <div className="kopf-titel">Objekt-Status</div>
          <div className="kopf-unter">
            Stichtag {deutsch(heute)} · {quelle}
          </div>
        </div>
        <nav className="kopf-nav" aria-label="Hauptnavigation">
          <Link href="/" className={aktiv === "uebersicht" ? "aktiv" : ""}>
            Übersicht
          </Link>
          <Link href="/fristen" className={aktiv === "fristen" ? "aktiv" : ""}>
            Fristen
          </Link>
        </nav>
      </div>
      <div className="demo-hinweis">Prototyp mit erfundenen Beispieldaten – keine echten Objekte oder Personen.</div>
    </header>
  );
}
