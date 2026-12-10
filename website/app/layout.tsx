import type { Metadata, Viewport } from "next";
import "./globals.css";
import Kopf from "@/components/Kopf";
import Fuss from "@/components/Fuss";

export const metadata: Metadata = {
  title: "Jivo Automation – Prozessautomatisierung für Maklerbüros und kleine Firmen",
  description:
    "Automatisierung und kleine Web-Apps für Maklerbüros und KMU in der Region Heilbronn-Franken: feste Preise, kleine Schritte, ein Ansprechpartner.",
  // Solange die Seite nicht geprüft und veröffentlicht ist: nicht indexieren.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f2a3d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <a className="skip" href="#inhalt">
          Zum Inhalt springen
        </a>
        <Kopf />
        <main id="inhalt">{children}</main>
        <Fuss />
      </body>
    </html>
  );
}
