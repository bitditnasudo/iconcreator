// Icon Generator — local static server.
// Generation now happens fully in the browser (public/index.html calls the
// Gemini API directly), so this server only serves the static app and, for
// local convenience, exposes the GEMINI_API_KEY from .env so you don't have
// to paste it. The deployed (Vercel) version is the same static app without
// this endpoint.

const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PUBLIC = path.join(ROOT, "public");
const PORT = process.env.PORT || 3000;

// ---------- .env loading (no dotenv dependency) ----------
function loadEnv() {
  const envPath = path.join(ROOT, ".env");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
loadEnv();

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".js": "text/javascript",
  ".css": "text/css",
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method === "GET" && url.pathname === "/api/key") {
    // Local-only convenience; no CORS headers, so foreign origins can't read it.
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ key: process.env.GEMINI_API_KEY || "" }));
    return;
  }

  // static files from ./public
  let rel = decodeURIComponent(url.pathname);
  if (rel === "/") rel = "/index.html";
  const file = path.join(PUBLIC, rel);
  if (!file.startsWith(PUBLIC) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found" }));
    return;
  }
  const ext = path.extname(file).toLowerCase();
  const headers = { "Content-Type": MIME[ext] || "application/octet-stream" };
  if (rel.startsWith("/refs/")) headers["Cache-Control"] = "public, max-age=86400";
  res.writeHead(200, headers);
  fs.createReadStream(file).pipe(res);
});

server.listen(PORT, () => {
  console.log(`Icon Generator running at http://localhost:${PORT}`);
  console.log(`Local API key from .env: ${process.env.GEMINI_API_KEY ? "yes" : "no"}`);
});
