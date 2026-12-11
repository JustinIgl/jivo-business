// Erstellt Screenshots (390 px mobil und 1440 px Desktop) aus dem statischen Build.
// Voraussetzung: npm run build (erzeugt out/).
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { starteServer } from "./server.mjs";

// Playwright wird nicht mitinstalliert (großer Download). Lokal einmalig:
//   npm i -D playwright && npx playwright install chromium
const { chromium } = await import("playwright").catch(() => createRequire(import.meta.url)("playwright"));

const ziel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "screenshots");
fs.mkdirSync(ziel, { recursive: true });
const port = 3457;
const server = await starteServer(port);
const browser = await chromium.launch();

const seiten = [
  ["start", "/"],
  ["impressum", "/impressum/"],
];
const groessen = [
  ["390", { width: 390, height: 844 }],
  ["desktop", { width: 1440, height: 900 }],
];

for (const [gName, viewport] of groessen) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2 });
  for (const [sName, url] of seiten) {
    await page.goto(`http://127.0.0.1:${port}${url}`, { waitUntil: "networkidle" });
    await page.screenshot({ path: path.join(ziel, `${sName}-${gName}.png`), fullPage: true });
    if (sName === "start") {
      await page.screenshot({ path: path.join(ziel, `${sName}-${gName}-oben.png`) });
    }
  }
  await page.close();
}
await browser.close();
server.close();
console.log("Screenshots gespeichert in", ziel);
