#!/usr/bin/env python3
"""Aggregate Rīgas satiksme e-ticket validations (data.gov.lv, one month ZIP) to 15-minute counts and load to Supabase.

Keeps every tram route plus a city-wide total per transport type. July 2023 contains the XXVII Song and Dance
Festival (closing concert in Mežaparks on 8 July), the closest real analogue to the 2028 problems.
Usage: SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... python3 scripts/load_validations.py val_07_2023.zip
"""
import io, json, os, sys, urllib.request, zipfile
from collections import Counter

URL, KEY = os.environ["SUPABASE_URL"], os.environ["SUPABASE_SERVICE_ROLE_KEY"]
agg = Counter()
with zipfile.ZipFile(sys.argv[1]) as z:
    for info in z.infolist():
        with z.open(info) as fh:
            next(fh)
            for raw in io.TextIOWrapper(fh, "cp1257", errors="replace"):
                p = raw.rstrip("\r\n").split(",")
                if len(p) < 9:
                    continue
                kind, route, ts = p[2], p[5], p[-1]  # 01.07.2023 00:09:44
                d, m, y = ts[0:2], ts[3:5], ts[6:10]
                hh, mm = int(ts[11:13]), int(ts[14:16]) // 15 * 15
                slot = f"{y}-{m}-{d}T{hh:02d}:{mm:02d}:00"
                agg[(slot, kind, "Visi")] += 1
                if kind == "Tramvajs":
                    agg[(slot, kind, route)] += 1
        print(info.filename, len(agg), flush=True)

rows = [{"slot": s, "transport": k, "route": r, "validations": n} for (s, k, r), n in agg.items()]
for i in range(0, len(rows), 2000):
    req = urllib.request.Request(f"{URL}/rest/v1/podi_validations_15min", data=json.dumps(rows[i:i + 2000]).encode(), method="POST",
        headers={"apikey": KEY, "authorization": f"Bearer {KEY}", "content-type": "application/json", "prefer": "resolution=merge-duplicates,return=minimal"})
    urllib.request.urlopen(req, timeout=120).read()
print("podi_validations_15min:", len(rows))
