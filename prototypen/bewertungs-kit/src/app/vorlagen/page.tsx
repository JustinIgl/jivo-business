import { Kopf } from "@/komponenten/kopf";
import { NAV } from "@/komponenten/navigation";
import { TextPruefer } from "@/komponenten/text-pruefer";

export default function Vorlagen() {
  return (
    <>
      <Kopf titel="Bewertungs-Kit" unter="Eigene Texte prüfen" nav={NAV} />
      <main className="inhalt">
        <h1 className="seitentitel">Ist Ihre Bewertungsbitte sauber?</h1>
        <p className="einleitung">
          Viele Betriebe bitten mit „Gutschein für 5 Sterne“ oder „Wenn Sie zufrieden waren …“ – das verstößt gegen Google-Richtlinien und kann abgemahnt
          werden. Testen Sie hier einen Text (gut für das Erstgespräch).
        </p>
        <TextPruefer />
      </main>
    </>
  );
}
