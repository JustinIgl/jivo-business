import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Notar-Datenblatt (Prototyp)",
  description: "Kaufvertragsvorbereitung mit Pflichtfeld- und Plausibilitätsprüfung – Prototyp mit Beispieldaten",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
