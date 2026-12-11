import { Kopf } from "@/komponenten/kopf";
import { CheckFormular } from "@/komponenten/check-formular";
import { stichtag } from "@/lib/datum";
import { BEISPIELE } from "@/lib/regeln";

export const dynamic = "force-dynamic";

export default async function Start({ searchParams }: { searchParams: Promise<{ beispiel?: string }> }) {
  const { beispiel } = await searchParams;
  const start = BEISPIELE[beispiel ?? ""] ?? BEISPIELE["handwerk-gross"];
  return (
    <>
      <Kopf titel="E-Rechnungs-Check" unter="In 2 Minuten wissen, was Ihr Betrieb bis wann tun muss" />
      <main className="inhalt">
        <h1 className="seitentitel">Ist Ihr Betrieb bereit für die E-Rechnung?</h1>
        <p className="einleitung">
          Seit 2025 müssen alle Unternehmen E-Rechnungen empfangen können. Ab 01.01.2027 müssen Betriebe mit mehr als 800.000 € Vorjahresumsatz sie
          ausstellen, ab 2028 fast alle. Sieben Fragen – das Ergebnis erscheint sofort.
        </p>
        <CheckFormular heute={stichtag()} start={start} />
      </main>
    </>
  );
}
