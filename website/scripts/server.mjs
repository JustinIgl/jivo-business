// Kleiner statischer Server für den Ordner out/ (nur lokal, 127.0.0.1).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
const typen = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".txt": "text/plain", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png" };

export function starteServer(port = 3000) {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let datei = path.join(wurzel, p);
    if (!datei.startsWith(wurzel)) { res.writeHead(403).end(); return; }
    if (fs.existsSync(datei) && fs.statSync(datei).isDirectory()) datei = path.join(datei, "index.html");
    if (!fs.existsSync(datei)) { res.writeHead(404, { "content-type": typen[".html"] }); fs.createReadStream(path.join(wurzel, "404.html")).pipe(res); return; }
    res.writeHead(200, { "content-type": typen[path.extname(datei)] ?? "application/octet-stream" });
    fs.createReadStream(datei).pipe(res);
  });
  return new Promise((ok) => server.listen(port, "127.0.0.1", () => ok(server)));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 3000);
  await starteServer(port);
  console.log(`Vorschau: http://localhost:${port}  (Strg+C beendet)`);
}
