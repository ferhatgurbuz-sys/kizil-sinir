/* ---------- Herkese açık salon: genel röle (HTTP yayın/abone, MQTT yok) + sohbet + oda listesi + doğrudan bağlantı ---------- */
const SALON = "kizilsinir-salon-v1-c7d2e4";
const ROOMT = (c) => "kizilsinir-oda-" + c;
const PUBMAX = 12;
let RELAY = "";
async function relayInit() {
  if (RELAY) return RELAY;
  let b = "";
  try { const q = new URLSearchParams(location.search).get("relay"); if (q && /^https?:\/\/[^\s]+$/i.test(q)) b = q.replace(/\/+$/, ""); } catch (e) { /* yok */ }
  if (!b) { try { const v = localStorage.getItem("kizilsinir.relay"); if (v && /^https?:\/\/\S+$/i.test(v)) b = v.replace(/\/+$/, ""); } catch (e) { /* yok */ } }
  if (!b && /^https?:$/.test(location.protocol)) {
    try { const c = new AbortController(), to = setTimeout(() => c.abort(), 2000); const r = await fetch("/ks/ping", { signal: c.signal }); clearTimeout(to); if (r.ok && (await r.text()) === "kizilsinir") b = location.origin + "/r"; } catch (e) { /* sunucu yok */ }
  }
  return (RELAY = b || "https://ntfy.sh");
}
async function relayPub(topic, obj) {
  const r = await fetch(`${RELAY}/${topic}`, { method: "POST", body: JSON.stringify(obj) });
  if (!r.ok) throw new Error("pub");
}
function relaySub(topic, since, onmsg, onstate) {
  let es = null; const seen = new Set();
  try { es = new EventSource(`${RELAY}/${topic}/sse?since=${since}`); } catch (e) { if (onstate) onstate(false); return { close() {} }; }
  es.onopen = () => { if (onstate) onstate(true); };
  es.onerror = () => { if (onstate) onstate(false); };
  es.onmessage = (ev) => {
    let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
    if (!m || m.event !== "message" || typeof m.message !== "string" || seen.has(m.id)) return;
    seen.add(m.id); if (seen.size > 3000) seen.clear();
    let o; try { o = JSON.parse(m.message); } catch (e) { return; }
    if (o && typeof o === "object" && !Array.isArray(o)) onmsg(o, m);
  };
  return { close() { try { es.close(); } catch (e) { /* yok */ } } };
}
const slName = (v, d) => String(v == null ? d : v).replace(/[\u0000-\u001f<>]/g, "").slice(0, 16) || d;
const SL = { ready: false, sub: null, chat: [], rooms: new Map(), mine: new Set(), ok: false, lastSend: 0, rt: 0 };
function salonStop() { if (SL.sub) { SL.sub.close(); SL.sub = null; } SL.ok = false; SL.ready = false; }
function salonRooms() {
  const now = Date.now() / 1000, out = [];
  for (const r of SL.rooms.values()) if (!r.closed && now - r.time < 7 * 60) out.push(r);
  return out.sort((a, b) => b.time - a.time);
}
/* Ortak dünya adayları: en eski kurulan başta (aynı anda kurulanlarda kod sırası) */
const worldOrder = (a, b) => (a.t0 - b.t0) || (a.code < b.code ? -1 : a.code > b.code ? 1 : 0);
const salonWorlds = () => salonRooms().filter((x) => x.n < x.max).sort(worldOrder);
function salonPaint() {
  const c = $("slChat"), r = $("slRooms"); if (!c || !r) return;
  const stick = c.scrollTop + c.clientHeight >= c.scrollHeight - 30;
  c.innerHTML = SL.chat.length ? SL.chat.map((m) => `<div class="slm"><i style="background:${esc(m.c)}"></i><b>${esc(m.n)}</b> ${esc(m.t)}${m.bad ? ' <span class="err">⚠ gönderilemedi</span>' : ""}</div>`).join("") : '<div class="note">Henüz mesaj yok. İlk mesajı sen yaz.</div>';
  if (stick) c.scrollTop = c.scrollHeight;
  const ws = salonWorlds(), w = ws[0];
  r.innerHTML = w ? `<div><b>Ortak dünya açık</b></div><div class="note">Oyunu yöneten: <b translate="no">${esc(w.host)}</b></div><div><span>${w.n}/${w.max} oyuncu</span> · <span>${w.live ? "Oyun sürüyor · " + Math.max(1, w.day) + ". gün" : "Başlıyor"}</span></div>` : '<div class="note">Şu an açık oyun yok. Sen girersen ortak dünyayı başlatırsın.</div>';
  const st = $("slStat"); if (st) st.innerHTML = SL.ok ? '<span style="color:var(--good)">Salona bağlısın.</span>' : '<span class="err">Salona bağlanılamadı, yeniden deneniyor... (internet ya da röle engelli olabilir)</span>';
}
function salonMsg(o, m) {
  const t = m && m.time ? m.time : Date.now() / 1000;
  if (o.k === "chat" && typeof o.t === "string") {
    const mid = typeof o.mid === "string" ? o.mid.slice(0, 24) : "";
    if (mid && SL.chat.some((x) => x.mid === mid)) { const x = SL.chat.find((y) => y.mid === mid); if (x) x.bad = false; clearTimeout(SL.rt); SL.rt = setTimeout(salonPaint, 80); return; }
    if (!SL.mine.has(mid) && SL.ready && typeof sfx === "function") sfx("chat");
    SL.chat.push({ mid, n: slName(o.n, "Oyuncu"), c: /^#[0-9a-f]{6}$/i.test(o.c) ? o.c : "#c9b79c", t: o.t.replace(/[\u0000-\u001f]/g, " ").slice(0, 200) });
    if (SL.chat.length > 80) SL.chat.shift();
  } else if (o.k === "room" && /^[A-Z2-9]{4}$/.test(o.code)) {
    SL.rooms.set(o.code, { code: o.code, host: slName(o.host, "Oyuncu"), n: Math.max(1, Math.min(PUBMAX, o.n | 0)), max: Math.max(2, Math.min(PUBMAX, o.max | 0 || PUBMAX)), scn: Math.max(0, Math.min(SCN.length - 1, o.scn | 0)), live: !!o.live, closed: !!o.closed, t0: Number(o.t0) || 0, day: Math.max(0, Math.min(9999, o.day | 0)), time: t });
  } else return;
  clearTimeout(SL.rt); SL.rt = setTimeout(salonPaint, 80);
}
async function showSalon() {
  $("overlay").hidden = false;
  const mine = (ACC && ACC.name && !ACC.h) || accOn() ? ACC.name : "";
  $("card").innerHTML = `<div class="cap">Herkese açık salon</div>
    <p class="note"><b>Herkese açık:</b> sohbet ve ortak dünya bilgisi, salonu açan herkesin görebildiği ortak bir kanaldan geçer (adın ve yazdıkların dahil, kimse sınırlamaz). Oyun içi veriler ise oyuncular arasında doğrudan bağlantıyla taşınır. Her giren, kimsenin almadığı bir ülkeyi seçip ortak oyuna girer; oyun sürerken de katılabilirsin.</p>
    <div class="two">
      <div class="panel box" style="display:grid;gap:8px;align-content:start">
        <div class="cap">Oyuncu adı</div><input id="pname" type="text" maxlength="16" placeholder="Adın" value="${esc(NET.name === "Oyuncu" ? mine : NET.name)}" autocomplete="off">
        <div class="cap" style="margin-top:6px">Ortak dünya</div><div id="slRooms" class="panel box" style="display:grid;gap:4px"></div>
        <button id="slMk" class="pri" type="button" style="margin-top:6px;min-height:54px;font-size:18px">Ortak oyuna gir</button>
        <p class="note">Herkes aynı oyunda oynar; oda kurulmaz. Girince boştaki bir ülkeyi seçersin (en fazla ${PUBMAX} oyuncu). Oyun açıksa hemen katılırsın, açık değilse sen başlatırsın. Tur süresi 60 sn.</p>
      </div>
      <div class="panel box" style="display:grid;gap:8px;align-content:start">
        <div class="cap">Genel sohbet</div><div id="slChat" class="slchat"></div>
        <div class="row" style="gap:6px"><input id="slMsg" type="text" maxlength="200" placeholder="Mesaj yaz, Enter ile gönder" autocomplete="off" style="flex:1"><button id="slSend" type="button">Gönder</button></div>
      </div>
    </div>
    <div id="slStat" class="note"></div><div id="netStat" class="note"></div><button id="slBack" type="button">Geri</button>`;
  $("slBack").onclick = () => showIntro("mode");
  $("slStat").textContent = "Salona bağlanılıyor...";
  await relayInit();
  if ($("slChat") === null) return;
  salonStop(); SL.chat = []; SL.rooms.clear();
  SL.sub = relaySub(SALON, "30m", salonMsg, (ok) => { SL.ok = ok; clearTimeout(SL.rt); SL.rt = setTimeout(salonPaint, 80); });
  salonPaint(); setTimeout(() => { SL.ready = true; }, 2500);
  const send = () => {
    const inp = $("slMsg"), t = inp.value.trim().replace(/\s+/g, " ").slice(0, 200); if (!t) return;
    if (Date.now() - SL.lastSend < 1500) { netMsg("Biraz yavaş yaz.", true); return; }
    SL.lastSend = Date.now(); NET.name = slName($("pname").value, "Oyuncu");
    const mid = mkCid() + mkCid(), c = (accOn() && ACC.color) || "#c9b79c"; SL.mine.add(mid);
    const me = { mid, n: NET.name, c, t, bad: false }; SL.chat.push(me); if (SL.chat.length > 80) SL.chat.shift(); inp.value = ""; salonPaint(); const cc = $("slChat"); if (cc) cc.scrollTop = cc.scrollHeight;
    relayPub(SALON, { k: "chat", mid, n: NET.name, c, t }).then(() => netMsg("")).catch(() => { me.bad = true; salonPaint(); netMsg("Mesaj gönderilemedi (röle ulaşılamıyor ya da hız sınırı).", true); });
  };
  $("slSend").onclick = send; $("slMsg").onkeydown = (e) => { if (e.key === "Enter") send(); };
  $("slMk").onclick = () => enterWorld();
}
/* Oda sahibi: odayı salonda duyurur, katılmak isteyenlere otomatik davet (WebRTC teklifi) gönderir */
const PUB = { t0: 0, wsub: null, on: false, sub: null, pend: {}, code: "", iv: 0, last: 0, tm: 0, hello: new Set() };
function pubAnnounce(closed) {
  if (!PUB.on && !closed) return;
  const now = Date.now();
  if (!closed && now - PUB.last < 4000) { clearTimeout(PUB.tm); PUB.tm = setTimeout(() => pubAnnounce(), 4200); return; }
  PUB.last = now;
  const live = !!(S && NET.started), n = live ? S.humans.length : (L ? L.players.length : 1);
  relayPub(SALON, { k: "room", code: PUB.code, host: NET.name, n, max: PUBMAX, scn: L ? L.scn | 0 : 0, live, t0: PUB.t0, day: live ? S.day | 0 : 0, closed: closed ? 1 : 0 }).catch(() => {});
}
function pubHostStart(code, hub) {
  PUB.on = true; PUB.code = code; PUB.pend = {}; PUB.hello = new Set(); hub.max = PUBMAX - 1; PUB.t0 = Date.now();
  PUB.sub = relaySub(ROOMT(code), "2m", async (o) => {
    if (!NET.t || NET.role !== "host") return;
    if (o.k === "join" && typeof o.cid === "string" && /^[a-z0-9]{3,8}$/.test(o.cid) && !PUB.pend[o.cid]) {
      if (hub.peers.filter((p) => p.up).length >= PUBMAX - 1 || Object.keys(PUB.pend).length >= 30) return;
      PUB.pend[o.cid] = true;
      try { const inv = await hub.invite(); PUB.pend[o.cid] = inv; await relayPub(ROOMT(code), { k: "offer", to: o.cid, code: inv.code }); } catch (e) { delete PUB.pend[o.cid]; }
    } else if (o.k === "answer" && typeof o.from === "string" && PUB.pend[o.from] && PUB.pend[o.from].accept && typeof o.code === "string") {
      const inv = PUB.pend[o.from]; PUB.pend[o.from] = { done: 1 }; inv.accept(o.code).catch(() => {});
    }
  });
  clearInterval(PUB.iv); PUB.iv = setInterval(() => pubAnnounce(), 3 * 60 * 1000);
  /* aynı anda iki kişi dünyayı kurduysa: sonradan kurulan (kimse katılmadıysa) öbürüne geçer */
  if (PUB.wsub) PUB.wsub.close();
  PUB.wsub = relaySub(SALON, "1m", (o) => {
    if (o.k !== "room" || o.closed || o.code === PUB.code || !/^[A-Z2-9]{4}$/.test(o.code) || !PUB.on || !L || L.started || L.players.length > 1) return;
    const t0 = Number(o.t0) || 0;
    if (!t0 || Math.abs(t0 - PUB.t0) > 30000 || !(t0 < PUB.t0 || (t0 === PUB.t0 && o.code < PUB.code))) return;
    PUB.wsub.close(); PUB.wsub = null; clearTimeout(WAUTO);
    closeNet(true); showSalon().then(() => { netMsg("Aynı anda kurulan başka bir ortak dünya bulundu; ona geçiyorsun..."); salonJoin(o.code); });
  });
  pubAnnounce();
}
function pubStop() {
  if (!PUB.on) return;
  pubAnnounce(true); PUB.on = false; clearInterval(PUB.iv); clearTimeout(PUB.tm);
  if (PUB.sub) { PUB.sub.close(); PUB.sub = null; }
  if (PUB.wsub) { PUB.wsub.close(); PUB.wsub = null; }
}
/* Katılan: salon listesinden odaya girer */
function salonJoin(code, tries) {
  NET.name = slName(($("pname") && $("pname").value) || NET.name, "Oyuncu");
  const tp = ROOMT(code), ids = []; let done = false, fin = false;
  netMsg("Ortak dünyaya bağlanılıyor...");
  return new Promise((resolve) => {
    const end = (ok, msg) => { if (fin) return; fin = true; try { sub.close(); } catch (e) { /* yok */ } if (msg) netMsg(msg, true); resolve(ok); };
    const sub = relaySub(tp, "1m", async (o) => {
      if (o.k !== "offer" || done || fin || !ids.includes(o.to) || typeof o.code !== "string") return;
      done = true;
      try {
        const r = await p2pAnswer(o.code);
        await relayPub(tp, { k: "answer", from: o.to, code: r.code });
        const ok = await Promise.race([r.open, new Promise((x) => setTimeout(() => x(false), 45000))]);
        if (!ok) { end(false, "Bağlantı kurulamadı (ağ ya da güvenlik duvarı engelliyor olabilir)."); return; }
        end(true); salonStop(); joinWith(r.t, code);
      } catch (e) { done = false; end(false, "Bağlantı kurulamadı."); }
    });
    (async () => {
      for (let i = 0; i < (tries || 5) && !done && !fin; i++) {
        const id = mkCid(); ids.push(id);
        try { await relayPub(tp, { k: "join", cid: id }); } catch (e) { end(false, "Röle ulaşılamıyor."); return; }
        await new Promise((r) => setTimeout(r, 7000));
        if (!$("slStat") && !NET.t && !fin) { end(false); return; }
      }
      if (!done) end(false, "Dünyayı yöneten oyuncu yanıt vermedi (kapanmış olabilir).");
    })();
  });
}
/* Tek ortak dünya: açık bir dünya varsa ona katılır, yoksa yeni dünyayı sen başlatırsın */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let WORLDBUSY = false;
async function enterWorld() {
  if (WORLDBUSY) return; WORLDBUSY = true;
  const btn = $("slMk"); if (btn) btn.disabled = true;
  try {
    netMsg("Ortak dünya aranıyor...");
    for (let i = 0; i < 40 && !SL.ok; i++) await sleep(100);
    if (!SL.ok) { netMsg("Salona bağlanılamadı; internet ya da röle engelli olabilir.", true); return; }
    await sleep(900);
    const tried = new Set();
    for (;;) {
      const w = salonWorlds().find((x) => !tried.has(x.code)); if (!w) break;
      tried.add(w.code);
      if (await salonJoin(w.code, 3)) return;
      if (!$("slChat")) return;
    }
    if (!$("slChat")) return;
    hostRoom(true, true);
  } finally { WORLDBUSY = false; const b = $("slMk"); if (b) b.disabled = false; }
}
/* Oyun sürerken katılan: boşta bir ülke seçer */
let LATE = null;
const lateTaken = () => { const s = new Set(); if (LATE) for (let c = 0; c < C; c++) if (!LATE.cnt[c] || LATE.humans.includes(c)) s.add(c); return s; };
function showLatePick() {
  $("overlay").hidden = false;
  if (!$("lateBox")) {
    selectedCty = -1;
    $("card").innerHTML = `<div class="cap">Oyun sürüyor · ${LATE.day}. gün</div><h3>Boşta bir ülke seç</h3>
      <p class="note">Başka oyuncunun almadığı, hâlâ ayakta bir ülkeyi seçersen oyuna girersin. Ülken o ana kadar yapay zekâ tarafından yönetiliyordu.</p>
      <div id="lateBox"><input id="ctySearch" type="search" placeholder="Ülke ara" autocomplete="off" style="margin-bottom:6px"><div id="ctyList">${ctyButtons("", lateTaken())}</div></div>
      <div id="netStat" class="note"></div><button id="leaveBtn" type="button">Odadan ayrıl</button>`;
    bindCtyList({ taken: lateTaken, fn: (c) => { netMsg("Katılma isteği gönderildi..."); NET.t.emit("late", { cid: NET.cid, name: NET.name, cty: c, av: myAv() }); } });
    $("leaveBtn").onclick = () => { closeNet(false); showIntro("mode"); };
  } else $("ctyList").innerHTML = ctyButtons($("ctySearch").value, lateTaken());
}
function lateJoin(d) {
  if (!S || S.over || !NET.started || !L || !L.pub || !d || typeof d.cid !== "string") return;
  if (S.players[d.cid] !== undefined) return;
  const cty = d.cty | 0;
  if (!(cty >= 0 && cty < C) || !alive(cty) || S.humans.includes(cty) || S.humans.length >= PUBMAX) { broadcastState({ cid: d.cid, msg: "Bu ülke alınamaz.", fail: 1 }, null); return; }
  const nm = slName(d.name, "Oyuncu");
  S.humans.push(cty); S.players[d.cid] = cty; S.names[cty] = nm; S.gold[cty] = Math.max(S.gold[cty], 400);
  addNews(`${nm}, ${CN[cty]} ülkesinin başına geçti.`, [cty], "evt");
  broadcastState(null, null); render(); pubAnnounce();
}
