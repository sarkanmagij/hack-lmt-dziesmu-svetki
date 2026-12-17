# Uzdevums (no paneļa, 17.12.2026)

Komanda: **Šķēres**. Panelis: https://3-64-64-72.sslip.io/t/uvfwd7 (sadaļas: Uzdevums, Jautājumi risinājumam, Paraugs, Incidenti, Augšupielādes, Pajautā pilsētai).

## Mēra solījums
"Šogad ikviens nokļūs uz svētkiem un mājās droši, un mēs ar datiem **pierādīsim**, ka tas izdevās."

PODI darba grupa: 50 000 € un 3 mēneši. Izvēlēties **3–4 problēmas** no 10 un pamatot. Pēc svētkiem jāpierāda domei, ka investīcija bija laba.

## 10 dižķibeles (2028)
1. Drūzma pie Mežaparka izejām: 60 000 cilvēku vienlaikus, satiksme paralizēta, lidostā nav taksometru.
2. Info nesasniedza cilvēkus: skatuves maiņa tikai pa skaļruņiem.
3. Dalībniekiem pietrūka ūdens: kori 4 h 30 °C, ūdens punkti tukši līdz pusdienlaikam, 40 mediķu izsaukumi.
4. Tramvaji tukši vai pārpildīti: papildu reisu plānojums neizdevās, 2 h rindas.
5. Dalībnieku autobusi apmaldījās: ~300 autobusi, laiki Excel, izkāpšanas vietas sastrēgst.
6. Nezināmais apmeklētāju skaits: paziņoti 500 000, avoti 80 000–700 000.
7. Mediķi nepareizās vietās: pēc vecās kartes, bet izsaukumi no gājiena maršruta.
8. Naktsmītņu juceklis: skolas rezervētas divreiz, 3 nesavienotas sistēmas.
9. Ēdiens izmests un pietrūcis: vienā zonā izmet, citā 90 min rindas.
10. Tiešraide nogāzās: nav zināms, cik skatījās un cik tāpēc devās uz Mežaparku.
11. (bonuss) Pazudis bērns atrasts pēc 6 h.

## Iesniedzam (panelī → Augšupielādes, foto vai PDF līdz 20 MB)
- Shēma v1 (tiks iesaldēta), Shēma v2 (pēc svētku dienas incidentiem), Slaids domei
  (ko risinājām un ko ne, budžets, KPI, kā pierādīsim panākumus, ko testētu vispirms).
- Risinājuma vienlapis.

## Vērtē
Lēmumu pamatotību un ekonomisko efektivitāti.

## Jautājumi katram risinājumam
- Kuru lēmumu šie dati maina, kurš to pieņem un cik ātri?
- Ko varētu izdarīt ar datiem, kas pilsētai jau ir?
- Cik svaigiem datiem jābūt? Kāpēc ne lēnākiem?
- Kas ir datu īpašnieks? Kas notiek, ja plūsma svētku dienā apstājas?
- Kā zināt, ka dati ir pareizi? Ar ko salīdzināt?
- Kā notestēt pirms svētkiem, un kāds rezultāts liktu apstāties?
- Kā pierādīsiet panākumus, ja nekas slikts nenotiek?
- Kāpēc neiztērēt 50 000 € vienkārši studentiem un papildu tramvajiem?
- Vai datu aizsardzības speciālists to apstiprinātu?

## Incidenti (nāks svētku fāzē), uz katru 3 atbildes
- Vai mēs incidentu vispār spējam pamanīt? Ko redzam? Vai gana ātri?
- Ko mēs darām?
- Vai mēs šo varējām prognozēt?

## Paraugs (docs/paraugs.png): "Sniega tīrīšana Rīgā"
Tabula: rindas = izvēlētās problēmas; kolonnas = 1 Avoti · 2 Ievākšana · 3 Glabāšana · 4 Apstrāde ·
5 Rādītāji · 6 Lietošana · 7 Pārvaldība (datu īpašnieks, katalogs, anonimizācija, testi, svaiguma
pārbaudes). Apakšā budžeta rinda, piem. "integrācijas un straumes 16k, data lake + DWH 10k,
dbt + orķestrācija 6k, atskaites 4k, dispečera darbs 8k, rezerve 6k".

## Panelis tehniski
- Stāvoklis: GET /t/uvfwd7/state (polling ik 5 s): phase, incidents, messages, uploads, slots_visible, v1_locked.
- Atbilde uz incidentu: POST /t/uvfwd7/response/{id} {see, do, broke}.
- Ziņa pilsētai: POST /t/uvfwd7/message {body}. Augšupielāde: POST /t/uvfwd7/upload/{v1|v2|slide}.
