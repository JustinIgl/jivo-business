import Link from "next/link";
import { deutsch } from "@/lib/datum";

export function Kopf({ heute, quelle }: { heute: string; quelle: string }) {
  return (
    <header className="kopf">
      <div className="kopf-innen">
        <Link href="/" className="kopf-titel">
          Eigentümer-Wochenbericht
        </Link>
        <div className="kopf-unter">
          Stichtag {deutsch(heute)} · {quelle}
        </div>
      </div>
      <div className="demo-hinweis">Prototyp mit erfundenen Beispieldaten – es wird nichts versendet.</div>
    </header>
  );
}
