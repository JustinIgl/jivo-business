#!/usr/bin/env node
/**
 * Screenshots in 390 px (Smartphone) und 1280 px (Desktop).
 * Aufruf: node screenshots.mjs <basis-url> <zielordner> <pfad1> [pfad2 ...]
 * Voraussetzung: Die App läuft bereits (npm run dev oder npm start) und
 * Playwright ist installiert (einmalig: npx playwright install chromium).
 */
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const [basis, ziel, ...pfade] = process.argv.slice(2);
if (!basis || !ziel || pfade.length === 0) {
  console.error("Aufruf: node screenshots.mjs <basis-url> <zielordner> <pfad1> [pfad2 ...]");
  process.exit(1);
}

const require = createRequire(path.join(process.cwd(), "package.json"));
let playwright;
try {
  playwright = require("playwright");
} catch {
  console.error("Playwright nicht gefunden. Einmalig: npm i -D playwright && npx playwright install chromium");
  process.exit(1);
}

const GROESSEN = [
  { name: "390", width: 390, height: 844 },
  { name: "desktop", width: 1280, height: 800 },
];

mkdirSync(ziel, { recursive: true });
const browser = await playwright.chromium.launch();
try {
  for (const g of GROESSEN) {
    const seite = await browser.newPage({ viewport: { width: g.width, height: g.height }, deviceScaleFactor: 2, locale: "de-DE" });
    for (const p of pfade) {
      const [pfad, aktion] = p.split("#");
      await seite.goto(new URL(pfad, basis).toString(), { waitUntil: "networkidle" });
      if (aktion) {
        await seite.click(`[data-screenshot="${aktion}"]`);
        await seite.waitForTimeout(300);
      }
      const name = (pfad === "/" ? "start" : pfad.replace(/^\/\??/, "").replace(/[/?=&]+/g, "-")) + (aktion ? `-${aktion}` : "");
      const datei = path.join(ziel, `${name}-${g.name}.png`);
      await seite.screenshot({ path: datei, fullPage: true });
      console.log("gespeichert:", datei);
    }
    await seite.close();
  }
} finally {
  await browser.close();
}
