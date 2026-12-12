// Kızıl Sınır: eyalet (il) düzeyinde harita üretimi.
// Girdi: Natural Earth 10m admin-1 + populated places (kamu malı). Çıktı: harita.json
// Kullanım: node eyalet-uret.js <admin1.geojson> <places.geojson> <cikti.json>
const fs = require("fs");
const ts = require("topojson-server"), tc = require("topojson-client"), ss = require("topojson-simplify");
const iso = require("i18n-iso-countries");
iso.registerLocale(require("i18n-iso-countries/langs/tr.json"));
const [, , A1, PP, OUT, A0] = process.argv;
const g = JSON.parse(fs.readFileSync(A1));
const pp = JSON.parse(fs.readFileSync(PP));
const DROP = new Set("ATA ATF HMD CSI PGA CLP SGS ATC KAS KAB UMI FLK ESB WSB USG MAF SXM CUW ABW PCN BLM PRI VGB CYM JEY GGY IMN IOT NFK NIU GUM MAC GIB CYN NMA BJN SPI ALA ALD HKG IOA VIR TKL WLF SPM SHN NCL PYF AIA MSR TCA BMU ASM MNP COK ALA SJM BES BLZ_X FRO".split(" "));
const OVR = { "United States of America": "ABD", "Russia": "Rusya", "United Kingdom": "İngiltere", "Democratic Republic of the Congo": "Kongo DC", "Republic of the Congo": "Kongo", "Czechia": "Çekya", "Czech Republic": "Çekya", "Greenland": "Grönland", "Kosovo": "Kosova", "Somaliland": "Somaliland", "Western Sahara": "Batı Sahra", "Taiwan": "Tayvan", "Turkey": "Türkiye", "South Korea": "Güney Kore", "North Korea": "Kuzey Kore", "Bosnia and Herzegovina": "Bosna Hersek", "Central African Republic": "Orta Afrika", "Dominican Republic": "Dominik Cum.", "Equatorial Guinea": "Ekvator Ginesi", "Ivory Coast": "Fildişi Sahili", "South Sudan": "Güney Sudan", "Solomon Islands": "Solomon Adaları", "East Timor": "Doğu Timor", "Swaziland": "Esvatini", "Macedonia": "Kuzey Makedonya", "Palestine": "Filistin", "Saudi Arabia": "Suudi Arabistan", "United Arab Emirates": "BAE", "The Bahamas": "Bahamalar", "Republic of Serbia": "Sırbistan", "United Republic of Tanzania": "Tanzanya", "Guinea Bissau": "Gine-Bissau", "Cape Verde": "Yeşil Burun", "Northern Cyprus": "Kuzey Kıbrıs", "Cyprus": "Kıbrıs", "Vatican": "Vatikan", "Brunei": "Brunei", "Myanmar": "Myanmar", "Iran": "İran", "Syria": "Suriye", "Laos": "Laos", "Moldova": "Moldova", "Bolivia": "Bolivya", "Venezuela": "Venezuela", "Vietnam": "Vietnam", "Falkland Islands": "Falkland", "Ethiopia": "Etiyopya" };
const P5 = ["USA", "CHN", "RUS"], P4 = ["IND", "JPN", "DEU", "GBR", "FRA", "BRA", "TUR"];
const P3 = "ITA CAN AUS ESP MEX IDN SAU IRN PAK EGY POL UKR ARG NGA ZAF PRK KOR ISR VNM THA SWE TWN NLD GRC".split(" ");
const keepOne = new Set(["TUR"]);
const feats = g.features.filter((f) => f.geometry && !DROP.has(f.properties.adm0_a3) && f.properties.adm0_a3 !== "ATA");
const N0 = feats.length;
function ringArea(r) { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return a / 2; }
function polysOf(f) { return f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates; }
function featArea(f) { let t = 0; for (const pg of polysOf(f)) { const a = Math.abs(ringArea(pg[0])); const lat = pg[0][0][1]; t += a * Math.cos(lat * Math.PI / 180); } return t; }
function bigPoly(f) { let b = null, ba = -1; for (const pg of polysOf(f)) { const a = Math.abs(ringArea(pg[0])); if (a > ba) { ba = a; b = pg; } } return b; }
function centroid(r) { let a = 0, cx = 0, cy = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const f = r[j][0] * r[i][1] - r[i][0] * r[j][1]; a += f; cx += (r[j][0] + r[i][0]) * f; cy += (r[j][1] + r[i][1]) * f; } a /= 2; return [cx / (6 * a), cy / (6 * a)]; }
function pip(pt, ring) { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c; } return c; }
function inFeat(pt, f) { for (const pg of polysOf(f)) { if (pip(pt, pg[0]) && !pg.slice(1).some((h) => pip(pt, h))) return true; } return false; }

// 1) ülkeler
const byC = new Map();
feats.forEach((f, i) => { const a = f.properties.adm0_a3; if (!byC.has(a)) byC.set(a, []); byC.get(a).push(i); });
const cArea = {}; for (const [a, ix] of byC) cArea[a] = ix.reduce((s, i) => s + featArea(feats[i]), 0);

// 2) ilk topoloji ve komşuluk
const topo1 = ts.topology({ p: { type: "FeatureCollection", features: feats } }, 1e6);
const geoms1 = topo1.objects.p.geometries;
const nb1 = tc.neighbors(geoms1);

// 3) küçük eyaletleri birleştir
const grp = new Array(N0); const members = new Map();
const capOf = (a) => keepOne.has(a) ? 999 : a === "USA" ? 60 : Math.max(1, Math.round(3 + 2.0 * Math.sqrt(cArea[a])));
for (const [a, ix] of byC) {
  const cap = Math.min(ix.length, capOf(a));
  const sets = new Map(); ix.forEach((i) => sets.set(i, { m: [i], area: featArea(feats[i]), nb: new Set(nb1[i].filter((j) => feats[j].properties.adm0_a3 === a)) }));
  const owner = new Map(); ix.forEach((i) => owner.set(i, i));
  while (sets.size > cap) {
    let best = null;
    for (const [k, s] of sets) if (!best || s.area < best.s.area) best = { k, s };
    // komşusu olan en küçük grup; yoksa en yakın (coğrafi) başka grup
    let tgt = null;
    for (const j of best.s.nb) { const k2 = owner.get(j); if (k2 === best.k) continue; const s2 = sets.get(k2); if (!tgt || s2.area < tgt.s.area) tgt = { k: k2, s: s2 }; }
    if (!tgt) {
      const c0 = centroid(bigPoly(feats[best.s.m[0]])[0]);
      let bd = 1e9; for (const [k2, s2] of sets) { if (k2 === best.k) continue; const c1 = centroid(bigPoly(feats[s2.m[0]])[0]); const d = Math.hypot(c0[0] - c1[0], c0[1] - c1[1]); if (d < bd) { bd = d; tgt = { k: k2, s: s2 }; } }
    }
    // küçük grubu hedefe kat
    tgt.s.m.push(...best.s.m); tgt.s.area += best.s.area; best.s.nb.forEach((j) => tgt.s.nb.add(j));
    best.s.m.forEach((i) => owner.set(i, tgt.k));
    sets.delete(best.k);
  }
  for (const [k, s] of sets) { members.set(k, s.m); s.m.forEach((i) => { grp[i] = k; }); }
}
const keys = [...members.keys()].sort((x, y) => x - y);
console.log("ülke", byC.size, "eyalet", keys.length, "ham", N0);

// 4) birleşik geometriler
const cList = [...byC.keys()].sort();
const cIdx = new Map(cList.map((a, i) => [a, i]));
const cn = [], cp = [], cap = [];
const outF = [];
const meta = [];
keys.forEach((k) => {
  const ms = members.get(k);
  const main = ms.slice().sort((a, b) => featArea(feats[b]) - featArea(feats[a]))[0];
  const f0 = feats[main], pr = f0.properties;
  const geom = ms.length === 1 ? feats[ms[0]].geometry : tc.merge(topo1, ms.map((i) => geoms1[i]));
  outF.push({ type: "Feature", properties: {}, geometry: geom });
  const big = bigPoly({ geometry: geom });
  let [cx, cy] = centroid(big[0]);
  const fakeF = { geometry: geom };
  if (!inFeat([cx, cy], fakeF)) { const xs = big[0].map((p) => p[0]), ys = big[0].map((p) => p[1]); cx = (Math.min(...xs) + Math.max(...xs)) / 2; cy = (Math.min(...ys) + Math.max(...ys)) / 2; if (!inFeat([cx, cy], fakeF)) { cx = big[0][0][0]; cy = big[0][0][1]; } }
  meta.push({ name: pr.name_tr || pr.name, a3: pr.adm0_a3, cx, cy, ms, k });
});
// ülke adları
cList.forEach((a) => {
  const f = feats[byC.get(a)[0]], en = f.properties.admin;
  let name = OVR[en];
  if (!name) { const a2 = iso.alpha3ToAlpha2(a) || f.properties.iso_a2; name = a2 && iso.getName(a2, "tr"); }
  if (!name) { console.error("ADSIZ", a, en); name = en; }
  cn.push(name);
  cp.push(P5.includes(a) ? 5 : P4.includes(a) ? 4 : P3.includes(a) ? 3 : (cArea[a] > 60 ? 2 : cArea[a] > 8 ? 2 : 1));
  cap.push(-1);
});
// başkentler
const caps = pp.features.filter((p) => p.properties.adm0cap === 1);
caps.forEach((p) => {
  const a = p.properties.adm0_a3; if (!cIdx.has(a)) return;
  const c = cIdx.get(a); if (cap[c] >= 0) return;
  const pt = p.geometry.coordinates;
  for (let i = 0; i < meta.length; i++) if (meta[i].a3 === a && meta[i].ms.some((m) => inFeat(pt, feats[m]))) { cap[c] = i; meta[i].city = p.properties.name; break; }
});
cList.forEach((a, c) => { if (cap[c] < 0) { let b = -1, ba = -1; meta.forEach((m, i) => { if (m.a3 === a) { const ar = outF[i] && featArea(outF[i]); if (ar > ba) { ba = ar; b = i; } } }); cap[c] = b; console.log("başkent yok →", cn[c], meta[b].name); } });

// 5) yeni topoloji, sadeleştirme
const topo2 = ts.topology({ p: { type: "FeatureCollection", features: outF } }, 1e5);
const MINW = +process.env.MINW || 0.0004;
const topoS = ss.simplify(ss.presimplify(topo2), MINW);
const geoms2 = topoS.objects.p.geometries;
const nb2 = tc.neighbors(geoms2);
// yayları gerçek koordinata çevir (0,01 derece)
const SC = 100;
const arcs = topoS.arcs.map((arc) => { const o = []; let px = 0, py = 0; arc.forEach(([lx, ly], i) => { const X = Math.round(lx * SC), Y = Math.round(ly * SC); if (i === 0) o.push(X, Y); else o.push(X - px, Y - py); px = X; py = Y; }); return o; });
// eyalet -> yaylar
const gOut = geoms2.map((gm) => gm.type === "Polygon" ? [gm.arcs] : gm.arcs);
const arcUsers = new Array(arcs.length).fill(0).map(() => []);
gOut.forEach((pgs, p) => pgs.forEach((rings) => rings.forEach((ring) => ring.forEach((ai) => { const k = ai < 0 ? ~ai : ai; if (!arcUsers[k].includes(p)) arcUsers[k].push(p); }))));
// köşe örnekleri (kıyı yayları) deniz bağlantıları için
const pts = meta.map(() => []);
arcs.forEach((arc, k) => { if (arcUsers[k].length !== 1) return; let x = arc[0], y = arc[1]; const p = arcUsers[k][0]; for (let i = 0; i < arc.length; i += 2) { if (i) { x += arc[i]; y += arc[i + 1]; } if ((i >> 1) % 2 === 0) pts[p].push([x / SC, y / SC]); } });
const n = meta.length;
const adj = Array.from({ length: n }, () => new Set());
nb2.forEach((l, i) => l.forEach((j) => { adj[i].add(j); adj[j].add(i); }));
// ızgara
const CELL = 1, grid = new Map();
const gk = (x, y) => Math.floor(x / CELL) + "," + Math.floor(y / CELL);
pts.forEach((ps, p) => ps.forEach(([x, y]) => { const k = gk(x, y); if (!grid.has(k)) grid.set(k, []); grid.get(k).push([x, y, p]); }));
function near(p, R) { // p ile R derece içindeki diğer eyaletler: mesafe
  const res = new Map();
  for (const [x, y] of pts[p]) {
    const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL), r = Math.ceil(R / CELL);
    for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) { const cell = grid.get((cx + i) + "," + (cy + j)); if (!cell) continue; for (const [u, v, q] of cell) { if (q === p) continue; const d = Math.hypot(x - u, (y - v) * 1); if (d <= R && (!res.has(q) || d < res.get(q))) res.set(q, d); } }
  }
  return res;
}
const sea = Array.from({ length: n }, () => new Set());
const addSea = (i, j) => { if (i === j || adj[i].has(j) || sea[i].has(j)) return; sea[i].add(j); sea[j].add(i); };
const R = +process.env.SEAR || 2.2;
for (let p = 0; p < n; p++) {
  if (pts[p].length === 0) continue;
  const m = near(p, R);
  // aynı ülkenin kıyıdaşları arasındaki gereksiz bağlantıyı azalt: en fazla 3 komşu
  const cand = [...m.entries()].filter(([q]) => !adj[p].has(q)).sort((a, b) => a[1] - b[1]);
  let c = 0; for (const [q] of cand) { if (c >= 3) break; addSea(p, q); c++; }
}
// bağlantı
function comps() { const seen = new Array(n).fill(-1); let k = 0; for (let s = 0; s < n; s++) { if (seen[s] >= 0) continue; const q = [s]; seen[s] = k; while (q.length) { const i = q.pop(); for (const j of [...adj[i], ...sea[i]]) if (seen[j] < 0) { seen[j] = k; q.push(j); } } k++; } return { seen, k }; }
let cc = comps(), guard = 0;
while (cc.k > 1 && guard++ < 400) {
  const size = new Array(cc.k).fill(0); cc.seen.forEach((c) => size[c]++);
  const small = size.indexOf(Math.min(...size));
  let best = [1e9, -1, -1];
  for (let p = 0; p < n; p++) if (cc.seen[p] === small) for (const [x, y] of pts[p]) { for (let q = 0; q < n; q++) { if (cc.seen[q] === small) continue; for (const [u, v] of pts[q]) { const d = Math.hypot(x - u, y - v); if (d < best[0]) best = [d, p, q]; } } if (false) break; }
  addSea(best[1], best[2]); cc = comps();
}
console.log("bileşen", cc.k);

// nüfus, ekonomi ve şehirler
const a0 = {}; if (A0) JSON.parse(fs.readFileSync(A0)).features.forEach((f) => { a0[f.properties.ADM0_A3] = [f.properties.POP_EST, f.properties.GDP_MD]; });
const TRN = { Istanbul: "İstanbul", Izmir: "İzmir", Sanliurfa: "Şanlıurfa", Diyarbakir: "Diyarbakır", Eskisehir: "Eskişehir", Kahramanmaras: "Kahramanmaraş", Mersin: "Mersin", Gaziantep: "Gaziantep", Konya: "Konya", Kayseri: "Kayseri", Samsun: "Samsun", Trabzon: "Trabzon", Erzurum: "Erzurum", Malatya: "Malatya", Van: "Van", Antalya: "Antalya", Bursa: "Bursa", Adana: "Adana", Ankara: "Ankara" };
const bbp = outF.map((f) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; polysOf(f).forEach((pg) => pg[0].forEach(([x, y]) => { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; })); return [x0, y0, x1, y1]; });
const cityPop = new Array(n).fill(0), cities = [], seenC = new Set();
pp.features.forEach((p) => {
  const a = p.properties.adm0_a3; if (!cIdx.has(a)) return;
  const pt = p.geometry.coordinates; let hit = -1;
  for (let i = 0; i < n; i++) { if (meta[i].a3 !== a) continue; const b = bbp[i]; if (pt[0] < b[0] || pt[0] > b[2] || pt[1] < b[1] || pt[1] > b[3]) continue; if (inFeat(pt, outF[i])) { hit = i; break; } }
  if (hit < 0) return;
  const pop = p.properties.pop_max || 0; cityPop[hit] += pop;
  if (pop >= 300000 || p.properties.adm0cap === 1) { const nm = TRN[p.properties.name] || p.properties.name; const k = nm + a; if (seenC.has(k)) return; seenC.add(k); cities.push([nm, Math.round(pt[0] * SC), Math.round(pt[1] * SC), Math.round(pop / 1000), hit, p.properties.adm0cap === 1 ? 1 : 0]); }
});
const cpop = [], cgdp = [], pw = new Array(n).fill(0);
cList.forEach((a, c) => {
  const ps = []; meta.forEach((m, i) => { if (m.a3 === a) ps.push(i); });
  const cps = ps.reduce((t, i) => t + cityPop[i], 0), ar = ps.map((i) => featArea(outF[i])), ars = ar.reduce((t, v) => t + v, 0) || 1;
  let pop = a0[a] && a0[a][0] > 0 ? a0[a][0] / 1e6 : Math.max(0.02, cps * 3 / 1e6);
  let gdp = a0[a] && a0[a][1] > 0 ? a0[a][1] / 1000 : pop * 6;
  cpop.push(+pop.toFixed(3)); cgdp.push(+gdp.toFixed(2));
  ps.forEach((i, k) => { pw[i] = Math.round(1e4 * ((cps > 0 ? 0.7 * cityPop[i] / cps : 0) + (cps > 0 ? 0.3 : 1) * ar[k] / ars)); });
});
console.log("şehir", cities.length);
// çıktı
const out = { cn, cp, cap, n: meta.map((m) => m.name), o: meta.map((m) => cIdx.get(m.a3)), c: meta.map((m) => [Math.round(m.cx * SC), Math.round(m.cy * SC)]), city: meta.map((m) => m.city || ""), cpop, cgdp, pw, cities, a: arcs, g: gOut, land: [], sea: [] };
// bbox
out.bb = gOut.map((pgs) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; pgs.forEach((rings) => rings.forEach((ring) => ring.forEach((ai) => { const k = ai < 0 ? ~ai : ai; const a = arcs[k]; let x = a[0], y = a[1]; for (let i = 0; i < a.length; i += 2) { if (i) { x += a[i]; y += a[i + 1]; } if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }))); return [x1 - x0, y1 - y0]; });
for (let i = 0; i < n; i++) { adj[i].forEach((j) => { if (i < j) out.land.push([i, j]); }); sea[i].forEach((j) => { if (i < j) out.sea.push([i, j]); }); }
fs.writeFileSync(OUT, JSON.stringify(out));
const sz = fs.statSync(OUT).size;
console.log("eyalet", n, "ülke", cn.length, "kara", out.land.length, "deniz", out.sea.length, "yay", arcs.length, "bayt", sz, "nokta", arcs.reduce((s, a) => s + a.length / 2, 0));
