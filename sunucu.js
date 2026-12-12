#!/usr/bin/env node
/* Kızıl Sınır yerel sunucusu: index.html'i sunar ve çevrim içi odalar için mesaj aktarır.
   Kurulum gerekmez, yalnızca Node.js (18 ve üzeri). Başlatma:  node sunucu.js [port]
   Aynı ağdaki (Wi-Fi/LAN) herkes yazılan adresi tarayıcıda açıp oda kurabilir ya da katılabilir. */
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const PORT = +process.argv[2] || +process.env.PORT || 8080;
const FILE = [path.join(__dirname, "index.html"), path.join(__dirname, "..", "index.html")].find((f) => fs.existsSync(f));
const rooms = new Map(); // oda kodu -> Set({ id, res })
const MAXBODY = 8 * 1024 * 1024;

const server = http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  if (u.pathname === "/ks/ping") { res.writeHead(200, { "Content-Type": "text/plain" }); return res.end("kizilsinir"); }
  if (u.pathname === "/ks/ev") {
    const room = (u.searchParams.get("room") || "").slice(0, 12), id = (u.searchParams.get("id") || "").slice(0, 24);
    if (!room || !id) { res.writeHead(400); return res.end(); }
    res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive", "X-Accel-Buffering": "no" });
    res.write(": bağlandı\n\n");
    const peer = { id, res };
    if (!rooms.has(room)) rooms.set(room, new Set());
    const set = rooms.get(room); set.add(peer);
    const beat = setInterval(() => res.write(": canlı\n\n"), 15000);
    req.on("close", () => { clearInterval(beat); set.delete(peer); if (!set.size) rooms.delete(room); });
    return;
  }
  if (u.pathname === "/ks/send" && req.method === "POST") {
    const room = (u.searchParams.get("room") || "").slice(0, 12), id = (u.searchParams.get("id") || "").slice(0, 24);
    let size = 0; const parts = [];
    req.on("data", (c) => { size += c.length; if (size > MAXBODY) { req.destroy(); } else parts.push(c); });
    req.on("end", () => {
      let m; try { m = JSON.parse(Buffer.concat(parts).toString("utf8")); } catch (e) { res.writeHead(400); return res.end(); }
      if (!m || typeof m.t !== "string") { res.writeHead(400); return res.end(); }
      const line = "data: " + JSON.stringify({ t: m.t, d: m.d, from: id }) + "\n\n";
      for (const p of rooms.get(room) || []) if (p.id !== id) p.res.write(line);
      res.writeHead(204); res.end();
    });
    return;
  }
  if ((u.pathname === "/" || u.pathname === "/index.html") && FILE) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });
    return fs.createReadStream(FILE).pipe(res);
  }
  res.writeHead(404); res.end("Bulunamadı");
});
server.listen(PORT, "0.0.0.0", () => {
  console.log("\nKızıl Sınır sunucusu çalışıyor. Durdurmak için Ctrl+C.\n");
  if (!FILE) console.log("UYARI: index.html bulunamadı, sunucu.js ile aynı klasöre koy.\n");
  console.log("  Bu bilgisayarda:   http://localhost:" + PORT);
  for (const list of Object.values(os.networkInterfaces()))
    for (const n of list || []) if (n.family === "IPv4" && !n.internal) console.log("  Aynı ağdakiler:    http://" + n.address + ":" + PORT);
  console.log("\nOda kurmak için oyunda Başla → Çevrim içi → Oda kur. Arkadaşların yukarıdaki ağ adresini açıp oda kodunu girer.\n");
});
