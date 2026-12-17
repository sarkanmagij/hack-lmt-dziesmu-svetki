#!/usr/bin/env python3
"""Load data.gov.lv open data into Supabase (podi_ tables) for team Šķēres.

Usage: SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... python3 scripts/load_open_data.py <data_dir>
Inputs in <data_dir>: gtfs_11_2026.zip (Rīgas satiksme GTFS), schools.kml (Rīgas dome IKSD territories).
"""
import csv, io, json, math, os, re, sys, urllib.request, zipfile
from collections import Counter, defaultdict
from datetime import date

URL, KEY = os.environ["SUPABASE_URL"], os.environ["SUPABASE_SERVICE_ROLE_KEY"]
D = sys.argv[1]
MEZAPARKS = (57.0008, 24.1398)  # Lielā estrāde

def upsert(table, rows, batch=1000):
    for i in range(0, len(rows), batch):
        req = urllib.request.Request(f"{URL}/rest/v1/{table}", data=json.dumps(rows[i:i + batch]).encode(), method="POST",
            headers={"apikey": KEY, "authorization": f"Bearer {KEY}", "content-type": "application/json",
                     "prefer": "resolution=merge-duplicates,return=minimal"})
        urllib.request.urlopen(req, timeout=120).read()
    print(f"{table}: {len(rows)}")

def km(a, b):
    dy = (a[0] - b[0]) * 111.2
    dx = (a[1] - b[1]) * 111.2 * math.cos(math.radians(a[0]))
    return round(math.hypot(dx, dy), 2)

# ---------------- GTFS
z = zipfile.ZipFile(f"{D}/gtfs_11_2026.zip")
prefix = next(n for n in z.namelist() if n.endswith("routes.txt"))[: -len("routes.txt")]
rd = lambda f: csv.DictReader(io.TextIOWrapper(z.open(prefix + f), "utf-8-sig"))
routes = list(rd("routes.txt"))
tram_routes = {r["route_id"] for r in routes if r["route_type"] == "0"}
trips = list(rd("trips.txt"))
tram_trips = {t["trip_id"]: t for t in trips if t["route_id"] in tram_routes}

# services active on a reference weekday / Saturday
cal = list(rd("calendar.txt")); cdates = list(rd("calendar_dates.txt"))
def active(day: date):
    ds, wd = day.strftime("%Y%m%d"), ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"][day.weekday()]
    s = {c["service_id"] for c in cal if c["start_date"] <= ds <= c["end_date"] and c[wd] == "1"}
    for c in cdates:
        if c["date"] == ds:
            (s.add if c["exception_type"] == "1" else s.discard)(c["service_id"])
    return s
ref = {"darbdiena": active(date(2026, 11, 18)), "sestdiena": active(date(2026, 11, 21))}

trip_stops = defaultdict(list)
dep = Counter()
for st in rd("stop_times.txt"):
    t = tram_trips.get(st["trip_id"])
    if not t:
        continue
    trip_stops[st["trip_id"]].append((int(st["stop_sequence"]), st["stop_id"]))
    hour = int(st["departure_time"][:2]) % 24
    for day_type, services in ref.items():
        if t["service_id"] in services:
            dep[(t["route_id"], st["stop_id"], day_type, hour)] += 1

tram_stop_ids = {s for seq in trip_stops.values() for _, s in seq}
stops = [{"stop_id": s["stop_id"], "name": s["stop_name"], "lat": float(s["stop_lat"]), "lon": float(s["stop_lon"]),
          "is_tram": s["stop_id"] in tram_stop_ids} for s in rd("stops.txt")]
upsert("podi_rs_routes", [{"route_id": r["route_id"], "short_name": r["route_short_name"], "long_name": r["route_long_name"],
                           "route_type": {"0": "tramvajs", "3": "autobuss", "11": "trolejbuss"}.get(r["route_type"], r["route_type"])} for r in routes])
upsert("podi_rs_stops", stops)

best = {}
for trip_id, seq in trip_stops.items():
    t = tram_trips[trip_id]; k = (t["route_id"], int(t.get("direction_id") or 0))
    if len(seq) > len(best.get(k, [])):
        best[k] = sorted(seq)
upsert("podi_rs_route_stops", [{"route_id": r, "direction": d, "seq": i + 1, "stop_id": s} for (r, d), seq in best.items() for i, (_, s) in enumerate(seq)])
upsert("podi_rs_departures_hourly", [{"route_id": r, "stop_id": s, "day_type": dt, "hour": h, "departures": n} for (r, s, dt, h), n in dep.items()])

# ---------------- lodging candidates: Riga education/culture/sport institution territories (KML polygons)
kml = open(f"{D}/schools.kml", encoding="utf-8").read()
sites = []
for pm in re.findall(r"<Placemark id=\"([^\"]+)\">(.*?)</Placemark>", kml, re.S):
    pid, body = pm
    name = re.search(r'<SimpleData name="izgl_iesta">(.*?)</SimpleData>', body, re.S)
    coords = re.search(r"<outerBoundaryIs><LinearRing><coordinates>(.*?)</coordinates>", body, re.S)
    if not name or not coords:
        continue
    pts = [tuple(map(float, c.split(",")[:2])) for c in coords.group(1).split()]
    lat0 = sum(p[1] for p in pts) / len(pts); lon0 = sum(p[0] for p in pts) / len(pts)
    kx, ky = 111320 * math.cos(math.radians(lat0)), 110540
    area = abs(sum((pts[i][0] * kx) * (pts[(i + 1) % len(pts)][1] * ky) - (pts[(i + 1) % len(pts)][0] * kx) * (pts[i][1] * ky) for i in range(len(pts)))) / 2
    sites.append({"id": pid, "name": " ".join(name.group(1).split()), "lat": round(lat0, 6), "lon": round(lon0, 6),
                  "area_m2": round(area), "dist_mezaparks_km": km((lat0, lon0), MEZAPARKS)})
upsert("podi_lodging_sites", sites)
