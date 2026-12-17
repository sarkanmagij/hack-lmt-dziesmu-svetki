"use strict";
// Real open data from data.gov.lv, loaded into Supabase (public read-only podi_* tables).
(() => {
  const SB = "https://hqpojjpgcrfwxvxgaonr.supabase.co/rest/v1/";
  const KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhxcG9qanBnY3Jmd3h2eGdhb25yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDE3OTY4NTAsImV4cCI6MjA1NzM3Mjg1MH0.ay_1DZ47f5xuuOs5pshxNP7sAiK_7MRXf4nBltlb6vQ"; // publishable anon key; tables are read-only aggregates
  const q = (path) => fetch(SB + path, { headers: { apikey: KEY, authorization: `Bearer ${KEY}` } }).then((r) => r.json());
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const n = (x) => Math.round(x).toLocaleString("lv-LV");

  function lineChart(series, w = 900, h = 260) {
    const max = Math.max(...series.flatMap((s) => s.points.map((p) => p[1])), 1);
    const x = (i) => 40 + (i / 95) * (w - 60), y = (v) => h - 30 - (v / max) * (h - 50);
    let svg = `<svg viewBox="0 0 ${w} ${h}" class="chart">`;
    for (let hr = 0; hr <= 24; hr += 3) svg += `<line x1="${x(hr * 4)}" x2="${x(hr * 4)}" y1="10" y2="${h - 30}" stroke="#e4dccd"/><text x="${x(hr * 4)}" y="${h - 12}" font-size="11" text-anchor="middle">${String(hr).padStart(2, "0")}:00</text>`;
    svg += `<text x="4" y="${y(max) + 4}" font-size="11">${n(max)}</text><text x="4" y="${h - 30}" font-size="11">0</text>`;
    for (const s of series) svg += `<polyline fill="none" stroke="${s.color}" stroke-width="2.5" points="${s.points.map(([i, v]) => `${x(i)},${y(v)}`).join(" ")}"/>`;
    return svg + "</svg>" + `<div class="legend">${series.map((s) => `<span><i style="background:${s.color}"></i>${esc(s.label)}</span>`).join("")}</div>`;
  }
  const byDay = (rows, day) => rows.filter((r) => r.slot.startsWith(day)).map((r) => { const t = r.slot.slice(11, 16); return [(+t.slice(0, 2)) * 4 + (+t.slice(3, 5)) / 15, r.validations]; });

  async function load() {
    const box = document.getElementById("dati");
    try {
      const [tm11, all, sites, stops] = await Promise.all([
        q("podi_validations_15min?select=slot,validations&route=eq.Tm%2011&slot=gte.2023-07-08&slot=lt.2023-07-16&order=slot"),
        Promise.all([0, 1000, 2000].map((o) => q(`podi_validations_15min?select=slot,validations&route=eq.Visi&transport=eq.Tramvajs&slot=gte.2023-07-01&slot=lt.2023-08-01&order=slot&limit=1000&offset=${o}`))).then((p) => p.flat()),
        q("podi_lodging_sites?select=name,area_m2,dist_mezaparks_km,lat,lon&order=dist_mezaparks_km&limit=400"),
        q("podi_rs_route_stops?select=seq,direction,podi_rs_stops(name,lat,lon)&route_id=eq.riga_tram_11&direction=eq.0&order=seq"),
      ]);
      const d8 = byDay(tm11, "2023-07-08"), d15 = byDay(tm11, "2023-07-15");
      const sum = (a) => a.reduce((s, p) => s + p[1], 0), peak = (a) => Math.max(...a.map((p) => p[1]));
      const daily = {};
      for (const r of all) daily[r.slot.slice(0, 10)] = (daily[r.slot.slice(0, 10)] || 0) + r.validations;
      const days = Object.keys(daily).sort();
      const dmax = Math.max(...Object.values(daily));
      const near = sites.filter((s) => s.dist_mezaparks_km <= 6);
      const big = near.filter((s) => s.area_m2 >= 5000);
      box.innerHTML = `
        <div class="facts">
          <div class="kpi"><span>Tramvajs 11, 8.07.2023 (noslēguma koncerts)</span><b>${n(sum(d8))}</b><small>validācijas dienā; parastā sestdienā 15.07: ${n(sum(d15))} (×${(sum(d8) / sum(d15)).toFixed(1)})</small></div>
          <div class="kpi"><span>Maksimums 15 min</span><b>${n(peak(d8))}</b><small>pret ${n(peak(d15))} parastā sestdienā (×${(peak(d8) / peak(d15)).toFixed(1)})</small></div>
          <div class="kpi" style="border-left-color:#c8312b"><span>Pēc koncerta (22:00–01:30)</span><b>~200 / 15 min</b><small>validāciju gandrīz nav: pūlī cilvēki kāpj bez validēšanas, tātad e-taloni vieni pūli neredz → vajag izeju skaitītājus</small></div>
          <div class="kpi"><span>Iespējamās naktsmītnes ≤ 6 km no Mežaparka</span><b>${near.length}</b><small>IKSD iestāžu teritorijas; ${big.length} ar teritoriju ≥ 5000 m²</small></div>
        </div>
        <h3>Tramvajs 11 (Mežaparks): validācijas ik pēc 15 min</h3>
        ${lineChart([{ label: "8.07.2023 svētku noslēgums", color: "#c8312b", points: d8 }, { label: "15.07.2023 parasta sestdiena", color: "#1f4fd1", points: d15 }])}
        <h3>Visi tramvaji: validācijas dienā, jūlijs 2023</h3>
        <div class="bars">${days.map((d) => `<div title="${d}: ${n(daily[d])}" style="height:${(100 * daily[d]) / dmax}%" class="${d >= "2023-07-01" && d <= "2023-07-09" ? "fest" : ""}"><span>${+d.slice(8)}</span></div>`).join("")}</div>
        <p class="muted">Sarkanie stabiņi: svētku nedēļa 1.–9. jūlijs.</p>
        <h3>Tramvaja 11 maršruts (GTFS ${stops.length} pieturas) un naktsmītņu kandidāti</h3>
        <div id="datamap" style="height:460px;border:2px solid #1d1b18"></div>
        <h3>Tuvākās naktsmītņu kandidātes (≥ 5000 m² teritorija)</h3>
        <table class="schema"><thead><tr><th>Iestāde</th><th>Teritorija m²</th><th>Līdz Mežaparkam km</th></tr></thead>
        <tbody>${big.slice(0, 15).map((s) => `<tr><td>${esc(s.name)}</td><td>${n(s.area_m2)}</td><td>${s.dist_mezaparks_km}</td></tr>`).join("")}</tbody></table>
        <p class="muted">Teritorija nav zāles platība: ietilpību (gultas, sporta zāles m²) jāpieprasa no IKSD. Šī ir ievade vienotajam naktsmītņu reģistram (C).</p>`;
      const m = L.map("datamap", { scrollWheelZoom: false }).setView([56.98, 24.13], 12);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(m);
      const line = stops.map((s) => [s.podi_rs_stops.lat, s.podi_rs_stops.lon]);
      L.polyline(line, { color: "#c8312b", weight: 5 }).addTo(m);
      stops.forEach((s) => L.circleMarker([s.podi_rs_stops.lat, s.podi_rs_stops.lon], { radius: 4, color: "#c8312b", fillOpacity: 1 }).addTo(m).bindTooltip(s.podi_rs_stops.name));
      near.forEach((s) => L.circleMarker([s.lat, s.lon], { radius: s.area_m2 >= 5000 ? 7 : 4, color: "#1f4fd1", weight: 1, fillOpacity: 0.6 }).addTo(m).bindTooltip(`${s.name} · ${n(s.area_m2)} m² · ${s.dist_mezaparks_km} km`));
      document.querySelector('a[data-tab="dati"]').addEventListener("click", () => setTimeout(() => m.invalidateSize(), 80));
      window.addEventListener("hashchange", () => setTimeout(() => m.invalidateSize(), 80));
    } catch (e) {
      box.innerHTML = `<p class="muted">Neizdevās ielādēt datus: ${esc(e)}</p>`;
    }
  }
  load();
})();
