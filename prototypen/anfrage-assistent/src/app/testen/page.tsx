import { Kopf } from "@/komponenten/kopf";
import { NAV } from "@/komponenten/navigation";
import { TestFormular } from "@/komponenten/test-formular";
import { stichtag } from "@/lib/datum";

export const dynamic = "force-dynamic";

export default function Testen() {
  return (
    <>
      <Kopf titel="Anfrage-Assistent" unter="Selbst testen – ideal für das Verkaufsgespräch" nav={NAV} />
      <main className="inhalt">
        <h1 className="seitentitel">Selbst testen</h1>
        <p className="einleitung">Füllen Sie das Formular wie ein Kunde aus. Rechts sehen Sie sofort, was der Assistent antworten würde.</p>
        <TestFormular heute={stichtag()} />
      </main>
    </>
  );
}
