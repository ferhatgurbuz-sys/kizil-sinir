#!/usr/bin/env node
/* Kızıl Sınır yerel sunucusu: index.html'i sunar ve çevrim içi odalar için mesaj aktarır.
   Kurulum gerekmez, yalnızca Node.js (18 ve üzeri). Başlatma:  node sunucu.js [port]
   Aynı ağdaki (Wi-Fi/LAN) herkes yazılan adresi tarayıcıda açıp oda kurabilir ya da katılabilir. */
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const PORT = +process.argv[2] || +process.env.PORT || 8080;
const FILE = [path.join(__dirname, "index.html"), path.join(__dirname, "..", "index.html")].find((f) => fs.existsSync(f));
const rooms = new Map(); // oda kodu -> Set({ id, res })
/* Herkese açık salon için ntfy uyumlu küçük röle: POST /r/<konu>, GET /r/<konu>/sse?since=30m (son 12 saat, konu başına 300 mesaj) */
const topics = new Map(); // konu -> { log: [{id,time,message}], subs: Set(res) }
const topic = (n) => { if (!topics.has(n)) topics.set(n, { log: [], subs: new Set() }); return topics.get(n); };
const dur = (v) => { const m = /^(\d+)([smh])$/.exec(v || ""); return m ? +m[1] * { s: 1, m: 60, h: 3600 }[m[2]] : 0; };
const hits = new Map();
setInterval(() => { const cut = Date.now() / 1000 - 12 * 3600; for (const [n, t] of topics) { t.log = t.log.filter((m) => m.time > cut); if (!t.log.length && !t.subs.size) topics.delete(n); } hits.clear(); }, 600000).unref();
const MAXBODY = 8 * 1024 * 1024;

const server = http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  const mr = /^\/r\/([A-Za-z0-9_-]{1,64})(\/sse)?$/.exec(u.pathname);
  if (mr) {
    const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Access-Control-Allow-Methods": "GET, POST, OPTIONS" };
    if (req.method === "OPTIONS") { res.writeHead(204, cors); return res.end(); }
    const t = topic(mr[1]);
    if (mr[2] && req.method === "GET") {
      res.writeHead(200, { ...cors, "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive", "X-Accel-Buffering": "no" });
      res.write("data: " + JSON.stringify({ id: "open", time: Math.floor(Date.now() / 1000), event: "open", topic: mr[1] }) + "\n\n");
      const since = Date.now() / 1000 - Math.min(12 * 3600, dur(u.searchParams.get("since")));
      for (const m of t.log) if (m.time >= since) res.write("data: " + JSON.stringify({ ...m, event: "message", topic: mr[1] }) + "\n\n");
      t.subs.add(res);
      const beat = setInterval(() => res.write(": canlı\n\n"), 15000);
      req.on("close", () => { clearInterval(beat); t.subs.delete(res); });
      return;
    }
    if (!mr[2] && req.method === "POST") {
      const ip = req.socket.remoteAddress, n = (hits.get(ip) || 0) + 1; hits.set(ip, n);
      if (n > 2000) { res.writeHead(429, cors); return res.end(); }
      let size = 0; const parts = [];
      req.on("data", (c) => { size += c.length; if (size > 4096) req.destroy(); else parts.push(c); });
      req.on("end", () => {
        const m = { id: Math.random().toString(36).slice(2, 12), time: Math.floor(Date.now() / 1000), message: Buffer.concat(parts).toString("utf8") };
        t.log.push(m); if (t.log.length > 300) t.log.shift();
        const line = "data: " + JSON.stringify({ ...m, event: "message", topic: mr[1] }) + "\n\n";
        for (const r of t.subs) r.write(line);
        res.writeHead(200, { ...cors, "Content-Type": "application/json" }); res.end(JSON.stringify(m));
      });
      return;
    }
    res.writeHead(405, cors); return res.end();
  }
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
