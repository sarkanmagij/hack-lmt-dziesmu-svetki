"use strict";
const P = window.PODI;
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const fmtN = (n) => Math.round(n).toLocaleString("lv-LV");
const tLabel = (i) => { const m = 8 * 60 + i * 15; return `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };

// ---------------------------------------------------------------- tabs
function showTab() {
  const tab = (location.hash || "#centrs").slice(1);
  document.querySelectorAll(".tab").forEach((s) => (s.hidden = s.id !== `tab-${tab}`));
  document.querySelectorAll(".tabs a").forEach((a) => a.classList.toggle("on", a.dataset.tab === tab));
  if (tab === "centrs" && map) setTimeout(() => map.invalidateSize(), 50);
}
window.addEventListener("hashchange", showTab);

// ---------------------------------------------------------------- simulation (mock)
// i = 15-minute step from 08:00 (0) to 24:00 (64)
const bell = (x, mu, sd) => Math.exp(-((x - mu) ** 2) / (2 * sd * sd));
function sim(i, mode, heatPlus) {
  const h = 8 + i / 4; // hour of day
  const podi = mode === "podi";
  const temp = 19 + 11 * bell(h, 15, 3.2) + heatPlus;
  const park = 4000 + 56000 * Math.min(1, Math.max(0, (h - 15) / 4)) * (h < 23 ? 1 : Math.max(0, 1 - (h - 23) / (podi ? 1.1 : 3)));
  const route = 32000 * bell(h, 12, 1.3);
  // leaving after the 23:00 finale: 2028 = everybody at once, PODI = staggered by sectors + redirected
  const leaving = h >= 23 ? (podi ? 12000 * bell(h, 23.7, 0.5) : 60000 * bell(h, 23.25, 0.18)) : 0;
  const share = podi ? { exit1: 0.42, exit2: 0.31, exit3: 0.27 } : { exit1: 0.72, exit2: 0.18, exit3: 0.10 };
  const exits = {};
  for (const z of P.zones.filter((z) => z.kind === "exit")) exits[z.id] = Math.round((100 * leaving * share[z.id]) / z.cap);
  const tramDemand = 1500 + leaving * 0.45 + 9000 * bell(h, 17.5, 1.2);
  const tramCap = podi ? Math.max(2400, tramDemand * 0.95) : 4200;
  const wait = Math.max(2, Math.round((tramDemand - tramCap) / 120) + 4);
  const heatRisk = Math.round(Math.min(100, Math.max(0, (temp - 22) * 9) * (route / 32000 + park / 60000)));
  const water = podi ? Math.max(42, 100 - 55 * bell(h, 13, 2)) : Math.max(0, 100 - 130 * Math.min(1, Math.max(0, (h - 9) / 3.5)));
  const medic = podi ? 7 : (route > 8000 ? 14 : 9);
  // participant buses: ~300 arrive 07–12; 2028 = Excel, delays chain; PODI = drop-off slots re-assigned by GPS ETA
  const busesNow = Math.round(300 * bell(h, 9.5, 1.3) / 3.3);
  const busOnTime = podi ? Math.round(93 - 4 * bell(h, 10, 0.8)) : Math.round(Math.max(35, 85 - 45 * Math.min(1, Math.max(0, (h - 8) / 3))));
  const busWaiting = h < 13 ? (podi ? Math.round(busesNow * 0.04) : Math.round(busesNow * 0.35)) : 0;
  const doubleBookings = podi ? 0 : 7;
  const lodging = podi ? 91 : 108;
  return { h, temp, park, route, leaving, exits, tramDemand, tramCap, wait, heatRisk, water, medic, busesNow, busOnTime, busWaiting, doubleBookings, lodging };
}

function alerts(s, mode) {
  const out = [];
  const podi = mode === "podi";
  for (const [id, load] of Object.entries(s.exits)) {
    const z = P.zones.find((z) => z.id === id);
    if (load >= 80) out.push(["red", `${z.name}: slodze ${load} %`, podi ? "Ekrānos un apraidē novirzām uz Izeju 2 un 3; sektoru izlaišana ar 10 min starpību." : "Nav redzams: 2028 dispečers to uzzināja no policijas rācijas."]);
  }
  if (s.wait > 20) out.push(["red", `Tramvaja gaidīšana ~${s.wait} min`, podi ? "+4 tramvaji līnijā 11, laiž no depo 30 min pirms koncerta beigām." : "Papildu reisi bija ieplānoti pēc Excel, nevis pēc pieprasījuma."]);
  else if (s.tramCap > s.tramDemand * 1.6 && s.h > 10) out.push(["amber", "Tramvaji brauc pustukši", podi ? "Pārceļam 2 vagonus uz līniju, kur pieprasījums aug." : "Tukši vagoni vienā vietā, rindas citā."]);
  if (s.busWaiting > 5) out.push(["red", `${s.busWaiting} dalībnieku autobusi gaida izkāpšanai`, podi ? "Pārliekam kavētājus uz brīviem slotiem Kokneses pr. un Ezermalas ielā; šoferiem SMS ar jauno vietu." : "Izkāpšanas vietas sastrēgst, nobīde iet pa ķēdi uz visu dienas grafiku."]);
  else if (s.busesNow > 20 && podi) out.push(["amber", `${s.busesNow} autobusi tuvojas`, `${s.busOnTime} % savā slotā; 3 kavējas >15 min, sloti pārlikti automātiski.`]);
  if (s.doubleBookings) out.push(["red", `${s.doubleBookings} dubultrezervācijas naktsmītnēs`, "2028: grupas uzzina, ierodoties pilnā sporta zālē."]);
  if (!out.length) out.push(["green", "Viss normā", "Nekas nav jādara. Rādītāji tiek saglabāti pierādījumam domei."]);
  return out;
}

// ---------------------------------------------------------------- map
let map, layers = {};
function initMap() {
  map = L.map("map", { scrollWheelZoom: false }).setView([56.979, 24.13], 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(map);
  layers.route = L.polyline(P.route, { color: "#c8312b", weight: 6, opacity: 0.7 }).addTo(map).bindTooltip("Gājiena maršruts");
  for (const z of P.zones) {
    if (z.kind === "route") continue;
    layers[z.id] = L.circleMarker([z.lat, z.lng], { radius: 10, weight: 2, color: "#1d1b18", fillOpacity: 0.8 }).addTo(map).bindTooltip(z.name);
  }
  layers.crowd = L.circle([57.0008, 24.1398], { radius: 300, color: "#1f4fd1", weight: 1, fillOpacity: 0.25 }).addTo(map);
  layers.routeCrowd = L.circle([56.9566, 24.1186], { radius: 200, color: "#c8312b", weight: 1, fillOpacity: 0.2 }).addTo(map);
}
const loadColor = (v) => (v >= 80 ? "#c8312b" : v >= 55 ? "#f0a020" : "#2e8b57");

function render() {
  const i = +$("#t").value;
  const mode = document.querySelector("input[name=mode]:checked").value;
  const s = sim(i, mode, +$("#heat").value);
  $("#t-out").textContent = tLabel(i);
  layers.crowd.setRadius(150 + Math.sqrt(s.park) * 3);
  layers.routeCrowd.setRadius(100 + Math.sqrt(s.route) * 3);
  for (const [id, load] of Object.entries(s.exits)) layers[id].setStyle({ fillColor: loadColor(load), radius: 8 + load / 10 }).setTooltipContent(`${P.zones.find((z) => z.id === id).name}: ${load} %`);
  layers.tram.setStyle({ fillColor: loadColor(Math.min(100, (s.tramDemand / s.tramCap) * 70)) }).setTooltipContent(`Tramvajs 11: pieprasījums ${fmtN(s.tramDemand)}/15 min, jauda ${fmtN(s.tramCap)}`);
  layers.waterA.setStyle({ fillColor: s.water < 30 ? "#c8312b" : s.water < 50 ? "#f0a020" : "#1f4fd1" }).setTooltipContent(`Ūdens A: ${Math.round(s.water)} %`);
  layers.waterB.setStyle({ fillColor: s.water < 30 ? "#c8312b" : s.water < 50 ? "#f0a020" : "#1f4fd1" }).setTooltipContent(`Ūdens B: ${Math.round(s.water)} %`);
  layers.estrade.setStyle({ fillColor: "#1f4fd1" }).setTooltipContent(`Lielā estrāde: ~${fmtN(s.park)} cilvēku`);

  const maxExit = Math.max(...Object.values(s.exits));
  const kpi = [
    ["Mežaparkā tagad", `${fmtN(s.park)}`, "±10 % (izeju skaitītāji + e-taloni)"],
    ["Gājienā", `${fmtN(s.route)}`, "maršruta skaitītāji"],
    ["Izeju max slodze", `${maxExit} %`, maxExit >= 80 ? "bīstami" : "normā", loadColor(maxExit)],
    ["Gaidīšana pieturā", `${s.wait} min`, `jauda ${fmtN(s.tramCap)} / pieprasījums ${fmtN(s.tramDemand)}`, s.wait > 20 ? "#c8312b" : "#2e8b57"],
    ["Autobusi savā slotā", `${s.busOnTime} %`, `${s.busesNow} autobusi tuvojas`, s.busOnTime < 80 ? "#c8312b" : "#2e8b57"],
    ["Autobusi gaida > 10 min", `${s.busWaiting}`, "izkāpšanas vietās", s.busWaiting > 5 ? "#c8312b" : "#2e8b57"],
    ["Naktsmītnes: konflikti", `${s.doubleBookings}`, "dubultrezervācijas", s.doubleBookings ? "#c8312b" : "#2e8b57"],
    ["Naktsmītņu noslodze", `${s.lodging} %`, "šonakt, 142 telpas", s.lodging > 95 ? "#f0a020" : "#2e8b57"],
  ];
  $("#kpis").innerHTML = kpi.map(([l, v, sub, c]) => `<div class="kpi" style="${c ? `border-left-color:${c}` : ""}"><span>${l}</span><b>${v}</b><small>${esc(sub)}</small></div>`).join("");
  $("#alerts").innerHTML = alerts(s, mode).map(([lvl, t, a]) => `<div class="alert ${lvl}"><b>${esc(t)}</b><p>→ ${esc(a)}</p></div>`).join("");
}

let timer = null;
$("#play").onclick = () => {
  if (timer) { clearInterval(timer); timer = null; $("#play").textContent = "▶ Atskaņot dienu"; return; }
  $("#play").textContent = "⏸ Pauze";
  timer = setInterval(() => { const t = $("#t"); t.value = (+t.value + 1) % 65; render(); }, 600);
};
["#t", "#heat"].forEach((s) => $(s).addEventListener("input", render));
document.querySelectorAll("input[name=mode]").forEach((r) => r.addEventListener("change", render));

// ---------------------------------------------------------------- schema, Q&A, proof, brief
function renderStatic() {
  $("#schema-ver").textContent = P.schemaVersion;
  const total = P.budget.reduce((a, [, v]) => a + v, 0);
  $("#schema").innerHTML = `
    <p class="lead"><b>Mēra solījums:</b> „${esc(P.promise)}” <b>Fokuss:</b> ${esc(P.focus)} Viens PODI DWH un dispečeru panelis visām trim; bez personas datiem.</p>
    <table class="schema"><thead><tr><th>Problēma</th>${P.columns.map((c) => `<th>${c}</th>`).join("")}</tr></thead>
    <tbody>${P.rows.map((r) => `<tr><td class="rowname">${esc(r.name)}<small>${esc(r.tag)}</small></td>${r.cells.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="budget"><b>Budžets ${fmtN(total)} €:</b> ${P.budget.map(([k, v]) => `${esc(k)} ${v / 1000}k`).join(" · ")}</div>
    <p><b>Neņemam:</b> ${P.notDoing.map(([k, why]) => `${esc(k)} (${esc(why)})`).join("; ")}.</p>`;
  $("#qa").innerHTML = P.qa.map(([q, a]) => `<details open><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  $("#proof").innerHTML = `<table class="schema"><thead><tr><th>Rādītājs</th><th>2028 (bāze)</th><th>Mērķis 2033</th><th>Avots</th></tr></thead>
    <tbody>${P.proof.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <p class="lead">Ja nekas slikts nenotiek, pierādījums ir procesa rādītāji pret 2028 un pret ģenerālmēģinājumu, nevis incidentu skaits.</p>`;
  $("#brief").innerHTML = `
    <h2>Uzdevums</h2>
    <p class="lead"><b>Mēra solījums:</b> „${esc(P.promise)}”</p>
    <p>PODI darba grupa: <b>50 000 €</b> un <b>3 mēneši</b>. Izvēlēties 3–4 problēmas no 10 un pamatot. Vērtē: lēmumu pamatotību un ekonomisko efektivitāti.</p>
    <p><b>Mūsu fokuss:</b> ${esc(P.focus)}</p><p>Iesniedzam: Shēma v1 (iesniegta), Shēma v2 (pēc incidentiem), Slaids domei, vienlapis. Pilsētas atbildes: cilne „Incidenti”.</p>
    <p>Komandas panelis: <a href="https://3-64-64-72.sslip.io/t/uvfwd7" target="_blank" rel="noreferrer">3-64-64-72.sslip.io/t/uvfwd7</a> · Repo: <code>sarkanmagij/hack-lmt-dziesmu-svetki</code> (docs/uzdevums.md, docs/plans.md)</p>
    <h3>Pilsētas atbildes → ko mainījām</h3>
    <table class="schema"><thead><tr><th>Kas</th><th>Ko atbildēja</th><th>Ko mainījām risinājumā</th></tr></thead>
    <tbody>${(P.cityLog || []).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <img src="docs/paraugs.png" alt="Paraugs" style="max-width:100%;border:1px solid #ccc">`;
}

// ---------------------------------------------------------------- live panel
async function poll() {
  try {
    const r = await fetch("/api/state", { cache: "no-store" });
    if (!r.ok) throw new Error(r.status);
    const s = await r.json();
    const ends = s.phase?.ends_at ? new Date(s.phase.ends_at) : null;
    $("#clock").textContent = `${s.phase?.name ?? ""}${ends ? ` · līdz ${ends.toLocaleTimeString("lv-LV", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Riga" })}` : ""}`;
    $("#phase").textContent = `Fāze: ${s.phase?.name ?? "/"} · v1 ${s.v1_locked ? "iesaldēta" : "vēl nav iesaldēta"}`;
    const n = s.incidents.length;
    $("#inc-count").hidden = !n; $("#inc-count").textContent = n;
    $("#incidents").innerHTML = n ? s.incidents.map((inc) => {
      const a = s.responses?.[inc.id];
      return `<article class="incident"><div class="muted">Incidents ${esc(inc.number)} · ${new Date(inc.released_at).toLocaleTimeString("lv-LV", { timeZone: "Europe/Riga" })}</div>
        <h3>${esc(inc.title)}</h3><p>${esc(inc.body)}</p>
        ${a ? `<dl><dt>Vai pamanām?</dt><dd>${esc(a.see)}</dd><dt>Ko darām?</dt><dd>${esc(a.do)}</dd><dt>Vai varējām prognozēt?</dt><dd>${esc(a.broke)}</dd></dl>` : `<p class="muted">Atbilde vēl nav iesniegta panelī.</p>`}</article>`;
    }).join("") : `<p class="muted">Incidentu vēl nav.</p>`;
    $("#messages").innerHTML = s.messages.length ? s.messages.map((m) => `<div class="msg ${m.sender === "team" ? "mine" : ""}"><small>${m.sender === "team" ? "Šķēres" : esc(m.persona || "Pilsēta")} · ${new Date(m.created_at).toLocaleTimeString("lv-LV", { timeZone: "Europe/Riga" })}</small><p>${esc(m.body)}</p></div>`).join("") : `<p class="muted">Ziņu vēl nav.</p>`;
  } catch (e) {
    $("#clock").textContent = "panelis nav sasniedzams";
  }
}

renderStatic();
initMap();
render();
showTab();
poll();
setInterval(poll, 15000);
