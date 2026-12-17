# Šķēres: plāns (melnraksts, jāapstiprina komandai)

## Ideja vienā teikumā
Viens "kur ir cilvēki" datu slānis (anonimizēti mobilo tīklu dati + tramvaju validācijas + vārtu skaitītāji),
uz kura balstās 3–4 lēmumi svētku dienā un kas pēc svētkiem **pierāda** mēra solījumu ar skaitļiem.

## Ieteiktās problēmas (4)
| # | Problēma | Kāpēc tieši šī |
|---|---|---|
| 6 | Nezināmais apmeklētāju skaits | Pamats visam: bez skaita nevar ne plānot, ne pierādīt solījumu. Lēts, ja ir mobilo tīklu dati. |
| 1 (+4) | Drūzma izejās un transports | Lielākais risks drošībai un "nokļūt mājās". Tas pats slānis vada papildu tramvajus. |
| 3 (+7) | Karstums: ūdens un mediķi | Dzīvības jautājums. Laikapstākļi + blīvums + izsaukumi → kur vest ūdeni un mediķus. |
| 2 | Info sasniedz cilvēkus | Lēta, liela ietekme: viens grafika avots → ģeomērķēti paziņojumi, mērām piegādi. |

Neņemam: 5 (autobusi, ir citi rīki), 8 (naktsmītnes, IT integrācija, nevis datu lēmums svētku dienā),
9 (ēdiens), 10 (tiešraide), 11 (bērns: personas dati, augsts DPO risks). Katram 1 teikums "kāpēc ne" slaidā.

## Kā izskatīsies risinājums (shēmas rindas, paraugā 7 kolonnas)
Avoti → Ievākšana → Glabāšana → Apstrāde → Rādītāji → Lietošana → Pārvaldība.
Detalizāciju aizpildām kopā; pamatavoti: LMT/operatoru agregēti dati (ik 5–15 min, šūnu/zonu līmenī,
k-anonimitāte ≥ 20), Rīgas Satiksmes e-taloni un GPS, vārtu skaitītāji, LVĢMC prognoze,
NMPD izsaukumi (tikai agregāti), pasākuma grafiks (viens avots), paziņojumu piegādes statistika.

## Webapp (mock dati)
"PODI vadības centrs":
1. Karte (Mežaparks + maršruti) ar blīvuma zonām, kas mainās laikā (simulēta svētku diena, laika slīdnis).
2. Rādītāji: cilvēku skaits ar intervālu, izeju slodze, tramvaju pieprasījums pret jaudu, karstuma risks
   pa zonām, paziņojumu sasniedzamība.
3. Brīdinājumi ar ieteikto rīcību (piem., "Izeja 3 > 80 % → novirzīt uz Izeju 5, +4 tramvaji Brīvības ielā").
4. Incidentu režīms: katru paneļa incidentu ieliekam scenārijā un parādām, vai sistēma to pamanītu.
5. Shēmas lapa: tā pati 7 kolonnu tabula kā paraugā, ģenerēta no konfigurācijas → PDF uploadam (v1, v2).
6. "Pierādījumu" lapa: KPI pēc svētkiem pret 2028. gada bāzi.
Stack: Vite + React + Leaflet, statiski mock dati (JSON), Vercel. Bez backend.

## Laika plāns
1. Ievads (tagad): izvēlamies problēmas, jautājumi pilsētai, shēma v1.
2. Shēma v1 → upload (pirms iesaldēšanas).
3. Webapp ar mock datiem.
4. Svētku fāze: incidenti → 3 atbildes katram, ātri; shēma v2.
5. Slaids domei + vienlapis.
