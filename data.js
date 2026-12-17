// Šķēres · content and mock-data configuration. Edit here; the app and the printable schema read it.
window.PODI = {
  team: "Šķēres",
  promise: "Šogad ikviens nokļūs uz svētkiem un mājās droši, un mēs ar datiem pierādīsim, ka tas izdevās.",
  schemaVersion: "v2",
  focus: "Kā cilvēki atbrauc (B: dalībnieku autobusi), kur pārnakšņo (C: naktsmītnes) un kā tiek mājās (A: tramvaji un iziešana no Mežaparka).",
  columns: ["1 Avoti", "2 Ievākšana", "3 Glabāšana", "4 Apstrāde", "5 Rādītāji", "6 Lietošana", "7 Pārvaldība"],
  // Schema v2 = the v1 schema plus incident-driven changes shown in RED. Never rewrite v1 cells for an incident;
  // append here instead. row: "A" | "B" | "C" | "new" (a new row: give name + all 7 texts in cells), col: 0..6 (1 Avoti .. 7 Pārvaldība),
  // incident: the panel number, e.g. "#3". budgetChanges: [["what", +/-EUR, "#3"]] keep the total at 50 000.
  v2changes: [{"row": "A", "col": 0, "text": "RS dispečera paziņojums par līnijas apstāšanos kā avots PODI panelī", "incident": "#7"}, {"row": "A", "col": 5, "text": "Ar RS iepriekš saskaņots aizstājējtransporta plāns (RS autobusi + dalībnieku autobusi no stāvvietas), atsevišķi ekrānu teksti; prognozē jauda mainīga pēc RS ievades", "incident": "#7"}, {"row": "A", "col": 1, "text": "Trauksme par datu straumes pārrāvumu katriem vārtiem; manuālais stjuartu skaits planšetē ievadīts panelī ar kvalitātes atzīmi", "incident": "#4"}, {"row": "A", "col": 6, "text": "Manuāli ievadīts skaits ir atzīmēts kā mazāk precīzs, prognozei plašāks intervāls (±20 %)", "incident": "#4"}, {"row": "A", "col": 0, "text": "Skaitītāji ar akumulatoru un 4G, lai strādātu arī bez elektrības", "incident": "#12"}, {"row": "A", "col": 3, "text": "Scenārijs „pēkšņas beigas”: ja programma pārtrūkst, visi izlaišanas soļi un papildu tramvaji sākas uzreiz", "incident": "#12"}, {"row": "A", "col": 5, "text": "Bez elektrības: stjuarti ar megafoniem, ziņas kolektīvu vadītājiem dalībnieku lietotnē, autobusu laika logs agrāk", "incident": "#12"}, {"row": "B", "col": 0, "text": "Autobusu atrašanās vietas rezerve: pārvadātāju autoparka sistēmas, nevis šoferu telefoni", "incident": "#5"}, {"row": "B", "col": 6, "text": "Pirms svētkiem publicēta datu plūsmu lapa un DAS novērtējums; ja DAS aptur plūsmu: zvani šoferiem + stjuartu atzīmes, lielāka rezerve starp laika logiem", "incident": "#5"}, {"row": "A", "col": 4, "text": "Publisks statuss: vārtu slodze un gaidīšana pieturā ekrānos un tīmeklī ik pēc 5 min", "incident": "#10"}, {"row": "A", "col": 6, "text": "Publisko statusu vada komunikācijas dienests; baumas atspēko ar to pašu datu avotu", "incident": "#10"}, {"row": "A", "col": 0, "text": "Laikapstākļu brīdinājums un organizatora lēmums par evakuāciju kā avots PODI panelī", "incident": "#2"}, {"row": "A", "col": 5, "text": "Evakuācija: ar RS un pārvadātājiem iepriekš saskaņota gatavība no brīdinājuma brīža; kārtību nosaka organizators un policija, mēs dodam slodzi pa vārtiem", "incident": "#2"}, {"row": "A", "col": 1, "text": "Skaitītāji uzkrāj datus un atsūta vēlāk; stjuartu planšetes kā otrs datu ceļš", "incident": "#1"}, {"row": "A", "col": 6, "text": "Trauksme pēc 5 min (nevis 20 min); svētku laikā dežurē PODI datu inženieris; plāns darbam bez datiem", "incident": "#1"}, {"row": "A", "col": 3, "text": "Avotu salīdzināšana pa zonām: skaitītājs pret vārtu bilanci un stjuartiem; trauksme „avoti nesakrīt” pie > 15 %", "incident": "#3"}, {"row": "A", "col": 6, "text": "Prioritātes noteikums: drošībai ticam piesardzīgākajam avotam, līdz pārbaudīts 5 min laikā; kļūdainu sensoru izslēdz no prognozes", "incident": "#3"}, {"row": "C", "col": 0, "text": "Katrai skolai: vai ūdens ir no sūkņa, vai ir ģenerators; Sadales tīkla bojājumu dati kā avots", "incident": "#15"}, {"row": "C", "col": 3, "text": "Pārcelšana: skartās grupas uz skolām ar elektrību pēc brīvās ietilpības (m² / 4) un tuvuma tramvajam; 10 % ietilpības rezerve", "incident": "#15"}, {"row": "C", "col": 5, "text": "Naktī stāvošie dalībnieku autobusi pārved grupas; ziņas kolektīvu vadītājiem lietotnē", "incident": "#15"}, {"row": "A", "col": 4, "text": "Rādītājs presei: ieejas pie vārtiem dienā ar intervālu (±10 %, manuāli ±20 %) un atsevišķi dalībnieki; definīcija saskaņota ar preses dienestu", "incident": "#9"}, {"row": "A", "col": 6, "text": "Preses skaitļos klātienes un tiešraides skatītājus nesummē; katram skaitlim norāda avotu un definīciju", "incident": "#11"}, {"row": "A", "col": 5, "text": "Mēram īss statuss ik pēc 30 min ar 3–4 rādītājiem pret viņa solījumu", "incident": "#16"}, {"row": "A", "col": 2, "text": "Nemaināms lēmumu žurnāls (kas, kad, uz kāda datu pamata) visām trim problēmām, nododams izmeklēšanai un domei", "incident": "#17"}],
  budgetChanges: [["skaitītāju akumulatori un 4G", 2000, "#12"], ["rezerve", -2000, "#12"]],
  rows: [
  {
    "summary": "izeju skaitītāji pie 5.–11. vārtiem un prognoze pēc programmas; papildu tramvaji 30 min pirms koncerta beigām, stjuarti izlaiž pa vārtu grupām, ekrāni novirza uz brīvākajiem vārtiem",
    "name": "A. Tramvaji un iziešana no Mežaparka",
    "tag": "#4 + #1",
    "cells": [
      "Izeju skaitītāji pie 5.–11. vārtiem (jauni, noma: esošie skaita tikai ienākošos); estrādes sektoru → vārtu karte (2023: 5. vārti 1A–4A, 6. vārti 1C–4B, 7. vārti 3E–5F, 8.–10. vārti 1E–2G); svētku programma; RS GTFS jauda; 2023. gada e-talonu validācijas (11. tramvajā ×3,5, maksimums ×4,6); stjuartu anonīma skaitīšana pieturās",
      "Izeju un pieturu skaitītāji ik pēc 1–5 min; programma pēc izmaiņām; GTFS un vēsturiskās validācijas vienreiz (reāllaikā e-taloni nav pieejami, RS GPS ieviešana prasa 3 gadus)",
      "PODI DWH (Postgres): skaitītāju straume → 15 min agregāti; 2023. gada validācijas kā prognozes bāze",
      "Prognoze: cik cilvēku izies pēc 30/60 min (programma + ienākušo skaits − iznākušo skaits); pieprasījums pret GTFS jaudu pa pieturām; izeju slodze",
      "Ilgākā gaidīšana pieturā; laiks, līdz Mežaparks iztukšojas; izeju slodze (%); cilvēku skaits parkā (reāllaikā)",
      "PODI dispečeri: papildu tramvaji no depo 30 min pirms koncerta beigām (pēc prognozes, nevis GPS); stjuarti izlaiž pa vārtu grupām (5 → 6 → 7 → 8–10) bez programmas pagarināšanas; ekrāni novirza uz brīvākajiem vārtiem; dalībnieku autobusi izbrauc laika logā ~45 min pēc beigām (Satiksmes dep.: jā); oficiāla taksometru iekāpšanas zona (pilsēta: var); policija tikai ārkārtas gadījumā",
      "Skaitītājus kontrolē organizators, PODI saņem datus. Bez personas datiem. Kontrole: ienākušie pret iznākušajiem. Ja skaitītāji nedarbojas: stjuartu skaitīšana + grafiks"
    ]
  },
  {
    "summary": "esošajā dalībnieku lietotnē: izkāpšanas sloti (vieta × 10 min × 2 autobusi) un GPS no šoferu darba telefoniem; kavētājus pārvirza uz brīvu vietu, pirms nobīde iet pa ķēdi",
    "name": "B. Dalībnieku autobusi",
    "tag": "#5",
    "cells": [
      "Esošā dalībnieku reģistrācijas lietotne (kolektīvs, novads, cilvēku skaits, naktsmītne, uzstāšanās laiks); pārvadātāju pieteikumi (auto Nr., izbraukšana); šoferu darba telefonu atrašanās vieta (pēc vienošanās ar pārvadātāju); izkāpšanas vietas (katrā 2 autobusi, apstiprina RS); autobusu stāvvieta Mežaparkā pie estrādes",
      "Tiešsaistes forma Excel vietā; GPS ik pēc 1 min; izkāpšanas vietu statuss no stjuartiem (lietotnē)",
      "PODI DWH: autobuss × reiss × izkāpšanas laiks (slots)",
      "Izkāpšanas laiku rezervācija: vieta × 10 min × 2 autobusi; ETA no GPS; kavētāju pārvirzīšana uz brīvu vietu (pilsēta atļauj pārplānot), pirms veidojas ķēdes nobīde",
      "Autobusi, kas ierodas savā slotā (%); vidējā nobīde no grafika; autobusi, kas gaida > 10 min; kolektīvi, kas nokavē uzstāšanos (mērķis 0)",
      "PODI dispečers pārdala slotus; šoferis saņem SMS/saiti ar vietu un laiku; pēc pasažieru izkāpšanas autobuss gaida stāvvietā pie estrādes, nevis uz ielas; stjuarti izkāpšanas vietās",
      "Datu īpašnieks: svētku organizators. GPS tikai pēc vienošanās ar pārvadātāju un tikai darba telefonos, tikai svētku dienās. Integrējam esošajā dalībnieku lietotnē, nevis būvējam jaunu. Ja GPS nedarbojas: zvans šoferim + stjuartu atzīmes"
    ]
  },
  {
    "summary": "viens reģistrs „telpa × nakts”, kurā dubultrezervācija nav iespējama; 3 sistēmas sinhronizē, skolas no data.gov.lv, reģistrēšanās ar QR",
    "name": "C. Naktsmītnes",
    "tag": "#8",
    "cells": [
      "3 esošās rezervāciju sistēmas (iepirkuma uzvarētāju, eksports CSV/API); telpu atļautā ietilpība pēc ugunsdrošības prasībām (pilsētai ir); izglītības iestāžu teritorijas (data.gov.lv); dalībnieku reģistrs (grupas lielums)",
      "Vienreizēja ielāde + nakts sinhronizācija no 3 sistēmām; jaunas rezervācijas tikai caur vienu API",
      "Viena galvenā tabula „telpa × nakts” ar unikalitātes ierobežojumu (dubultrezervācija nav iespējama)",
      "Dublikātu un konfliktu atrašana starp sistēmām; ietilpība = platība m² / 4 m² uz cilvēku (mēra norāde), ja nav ugunsdrošības noteiktās ietilpības; grupas lielums pret ietilpību; attālums līdz Mežaparkam un tramvajam",
      "Dubultrezervācijas (mērķis 0); grupas ar apstiprinātu vietu 14 dienas pirms svētkiem (100 %); noslodze (%); grupas, kas ierodas pilnā zālē (0)",
      "Naktsmītņu koordinators; grupa saņem apstiprinājumu ar adresi; ierodoties grupa reģistrējas ar QR kodu uz kolektīva kartes (DAS: drīkst), skenē brīvprātīgie koordinatori, un noslodze atjaunojas",
      "Viens īpašnieks: PODI naktsmītņu koordinators. Pilsēta nosaka datumu, no kura jaunas rezervācijas pieņem tikai vienotajā reģistrā. Tikai grupu līmeņa dati. Ja API nestrādā: katru vakaru izdrukāts saraksts"
    ]
  }
],
  budget: [["Izeju un pieturu skaitītāji (noma)", 8000], ["RS grafika/jaudas integrācija + 2023. gada validāciju modelis", 6000], ["Autobusu GPS saites + slotu rezervācija", 9000], ["Vienotais naktsmītņu reģistrs + 3 sistēmu integrācija", 9000], ["PODI DWH un straumes", 5000], ["Dispečeru panelis", 6000], ["Testi un ģenerālmēģinājums", 3000], ["Rezerve", 4000]],
  notDoing: [
  [
    "#2 Info",
    "daļēji sedz A (ekrāni novirza uz izejām)"
  ],
  [
    "#3 Ūdens",
    "loģistikas jautājums, risināms ar papildu punktiem bez datu sistēmas"
  ],
  [
    "#6 Apmeklētāju skaits",
    "operatoru dati prasa ilgu DAS izvērtējumu; daļu dod A skaitītāji un e-taloni"
  ],
  [
    "#7 Mediķi",
    "NMPD jau plāno pēc maršruta; varam nodot A datus"
  ],
  [
    "#9 Ēdiens",
    "tirgotāju atbildība"
  ],
  [
    "#10 Tiešraide",
    "platformas jauda, nevis datu problēma"
  ],
  [
    "#11 Pazudis bērns",
    "personas dati, augsts datu aizsardzības risks"
  ]
],
  cityLog: [["Satiksmes departaments", "Dati ir, daļa publiski data.gov.lv; PODI algas sedz pilsēta, 50k ir papildus", "Budžetā tikai tehnoloģijas un dati; ielādējām data.gov.lv datus"], ["Datu aizsardzības speciālists", "Šūnu apraide/operatoru dati: „are you sure… paies laiks”", "Atteicāmies no operatoru datiem; tikai agregāti un grupu dati"], ["Satiksmes departaments", "Vārtu skaitītāji skaita tikai ienākošos; e-taloni tikai vēsturiski; tramvaju GPS ieviešana 3 gadi", "Jauni izeju un pieturu skaitītāji; papildu tramvaji pēc prognozes, nevis GPS"], ["Datu aizsardzības speciālists", "Autobusus var pārplānot; vietā 2 autobusi; GPS pēc vienošanās ar pārvadātāju un tikai darba telefonos", "Sloti „vieta × 10 min × 2 autobusi”; GPS tikai ar vienošanos"], ["Mērs", "3 sistēmas: meklējiet iepirkuma uzvarētājus; pilsēta var noteikt vienoto reģistru; ietilpība ir zināma", "Vienotais reģistrs no noteikta datuma; ietilpība pēc ugunsdrošības prasībām"], ["Festivāla organizators", "Cilvēki neies projām dziesmu laikā; programmas pagarinājums „jo mazāk, jo labāk”", "Sektoru izlaišana ar stjuartiem bez programmas pagarināšanas"], ["Satiksmes departaments", "RS apstiprina izkāpšanas vietas; autobusiem ir stāvvieta Mežaparkā pie estrādes", "Pēc izkāpšanas autobusi gaida stāvvietā, nevis uz ielas"], ["Mērs", "Skolām pieņemiet ietilpību pēc m²", "Ietilpība = m² / 4 m² uz cilvēku, ja nav ugunsdrošības noteiktās ietilpības"], ["Datu aizsardzības speciālists", "Stjuartu anonīma skaitīšana un QR uz kolektīvu kartēm: drīkst", "Stjuartu skaitīšana pieturās (A) un QR reģistrācija naktsmītnēs (C)"], ["Festivāla organizators", "Estrādes karte ir publiski pieejama", "Izmantojam 2023. gada sektoru → vārtu sadalījumu (vārti 5–11) izlaišanas kārtībai"], ["Satiksmes departaments", "Atsevišķa izbraukšanas iela autobusiem maksā papildus", "Bezmaksas variants: autobusi gaida stāvvietā un izbrauc laika logā pēc galvenās plūsmas"],
    ["Satiksmes departaments", "Taksometru iekāpšanas zona: var; naktsmītnēs ir brīvprātīgie koordinatori; autobusu laika logs pēc koncerta: jā", "A: taksometru iekāpšanas zona un autobusu logs ~45 min pēc beigām; C: QR skenē brīvprātīgie koordinatori"]],
  qa: [
  [
    "Kuru lēmumu šie dati maina, kurš to pieņem un cik ātri?",
    "A: PODI dispečers kopā ar RS: cik papildu tramvajus laist un kad, kuru izeju atvērt un kurus sektorus izlaist (lēmums 15–30 min uz priekšu). B: PODI dispečers pārdala autobusu izkāpšanas slotus (minūtēs). C: naktsmītņu koordinators apstiprina katru grupu un vietu (dienās pirms svētkiem)."
  ],
  [
    "Ko varētu izdarīt ar datiem, kas pilsētai jau ir?",
    "Pilsēta apstiprināja: dati ir, daļa publiski data.gov.lv (GTFS, e-talonu validācijas, izglītības iestāžu teritorijas), bet e-taloni tikai vēsturiski, tramvaju GPS reāllaikā prasa 3 gadus, vārtu skaitītāji skaita tikai ienākošos. Jaunu datu ievākšana vajadzīga tikai autobusu GPS saitēm un vienotajam naktsmītņu reģistram."
  ],
  [
    "Cik svaigiem datiem jābūt? Kāpēc ne lēnākiem?",
    "A: 5 min (pēc koncerta drūzma izveidojas 15–20 min laikā). B: 1 min GPS (slots ir 10 min). C: diennakts sinhronizācija pietiek, jo dubultrezervāciju bloķē datubāzes ierobežojums uzreiz."
  ],
  [
    "Kas ir datu īpašnieks? Kas notiek, ja plūsma apstājas?",
    "RS (grafiks, vēsturiskās validācijas), svētku organizators (dalībnieki, autobusi), PODI (skaitītāji, naktsmītņu reģistrs). Katram ir rezerves plāns: GTFS grafiks un manuāla skaitīšana, zvans šoferim, katru vakaru izdrukāts naktsmītņu saraksts."
  ],
  [
    "Kā jūs zināt, ka dati ir pareizi?",
    "A: izeju skaitītāji pret pieturu skaitītājiem un GTFS jaudu, prognoze pret 2023. gada validācijām. B: GPS pret stjuartu atzīmēm izkāpšanas vietā. C: reģistrēšanās ar QR pret rezervāciju; konflikti starp 3 sistēmām tiek atrasti, pirms grupa izbrauc."
  ],
  [
    "Kā notestēt pirms svētkiem, un kas liktu apstāties?",
    "A: Rīgas maratons un ģenerālmēģinājums (prognoze pret faktu, apstājamies, ja kļūda > 30 %). B: 20 autobusu ģenerālmēģinājumā (apstājamies, ja < 70 % ierodas slotā). C: importējam 3 sistēmas un skaitām konfliktus; ja tos nevar atrisināt automātiski, sistēmu nepalaižam."
  ],
  [
    "Kā pierādīsiet panākumus, ja nekas slikts nenotiek?",
    "Mērām procesu pret 2028: iztukšošanās laiks, maksimālā gaidīšana pieturā, autobusi savā slotā, kolektīvi, kas nokavē uzstāšanos, dubultrezervācijas. Visi rādītāji tiek ierakstīti automātiski."
  ],
  [
    "Kāpēc neiztērēt 50 000 € studentiem un papildu tramvajiem?",
    "2028. gadā papildu tramvaji bija, bet brauca nepareizā laikā. Dati pasaka, kur un kad likt tos pašus tramvajus un stjuartus. Naktsmītņu un autobusu problēmu nauda vispār neatrisina, to atrisina viens kopīgs reģistrs."
  ],
  [
    "Vai DPO to apstiprinātu?",
    "Jā: neizmantojam mobilo operatoru datus (DAS teica, ka izvērtējums prasīs laiku). Visi dati ir agregāti vai grupu līmenī; šofera tālruņa GPS dati tikai svētku laikā, pēc tam tiek dzēsti."
  ]
],
  proof: [["Laiks, līdz Mežaparks iztukšojas", "60 000 pie izejām vienlaikus, satiksme paralizēta", "≤ 75 min", "izeju skaitītāji"], ["Ilgākā gaidīšana tramvaja pieturā", "2 h rindas", "≤ 20 min", "pieturu skaitītāji"], ["Pustukšie / pārpildītie reisi", "tukši vai pārpildīti", "< 10 %", "pieturu skaitītāji + GTFS jauda"], ["Autobusi, kas ierodas savā slotā", "~300 autobusu pēc Excel, vietas sastrēga", "≥ 90 %", "GPS saite + stjuartu atzīmes"], ["Kolektīvi, kas nokavē uzstāšanos", "nav mērīts", "0", "dalībnieku reģistrs"], ["Dubultrezervācijas", "skolas rezervētas divreiz, 3 sistēmas", "0", "vienotais reģistrs"]],
  // Mežaparks and the procession route (approximate, for the mock map)
  zones: [
    { id: "estrade", name: "Lielā estrāde", lat: 57.0008, lng: 24.1398, kind: "park" },
    { id: "exit1", name: "Izeja 1 (Kokneses pr.)", lat: 56.9968, lng: 24.1352, kind: "exit", cap: 9000 },
    { id: "exit2", name: "Izeja 2 (Hamburgas iela)", lat: 57.0030, lng: 24.1480, kind: "exit", cap: 6000 },
    { id: "exit3", name: "Izeja 3 (Ezermalas iela)", lat: 57.0058, lng: 24.1335, kind: "exit", cap: 5000 },
    { id: "tram", name: "11. tramvajs · Mežaparks", lat: 56.9990, lng: 24.1490, kind: "tram" },
    { id: "waterA", name: "Ūdens punkts A (estrāde)", lat: 56.9998, lng: 24.1368, kind: "water" },
    { id: "waterB", name: "Ūdens punkts B (gājiens)", lat: 56.9566, lng: 24.1186, kind: "water" },
    { id: "route", name: "Gājiena maršruts", lat: 56.9555, lng: 24.1160, kind: "route" },
  ],
  route: [[56.9496, 24.1108], [56.9532, 24.1137], [56.9566, 24.1186], [56.9600, 24.1243], [56.9632, 24.1302]],
};
