# Prezentācijas valodas un pareizrakstības pārskats (`skeres-podi.vercel.app/prezentacija.html`)

Pārbaudīti visi 11 slaidi (`1280×800`). Maketēšanas kļūdu (apgriezta vai pārklāta teksta) nav, un 8. slaida budžeta summa sakrīt precīzi (`50 000 €`).

## Prioritārās kļūdas (jālabo pirms uzstāšanās)

| Slaids | Pašreizējais teksts | Kļūda | Ieteicamais labojums |
| --- | --- | --- | --- |
| 9 (virsraksts) | `Mēram procesu pret 2028` | Pareizrakstība: `mēram` ir lietvārda *mērs* datīvs; darbības vārds *mērīt* ir ar garo `ā` + trūkst `gadu` | `Mērām procesu pret 2028. gadu` (vai `salīdzinājumā ar 2028. gadu`) |
| 5 (`Lietošana`) | `uz brīvāko vārtu` | Gramatika: *vārti* ir daudzskaitlinieks (nav vienskaitļa *vārts* šajā nozīmē) | `uz brīvākajiem vārtiem` |
| 7 (`Lietošana`) | `(DPS: drīkst)` | Nepareizs saīsinājums (*Datu aizsardzības speciālists* ir **DAS**, bet 3. un 10. slaidā lietots **DPO**) | `(DAS: drīkst)` vai `(DPO: drīkst)` (vienādot visos slaidos) |
| 10 (apakša) | `Šofera tālrunis tikai svētku dienās, ar piekrišanu, pēc tam dzēsts.` | Nozīmes kļūda: burtiski izdzēš pašu tālruni, nevis datus | `Šofera tālruņa GPS dati tikai svētku dienās, ar piekrišanu, pēc tam tiek dzēsti.` |
| 2 (virsraksta josla) | `1 · Kas notika 2028` | Gramatika: gadam trūkst punkta un vārda *gadā* | `1 · Kas notika 2028. gadā` |
| 11 (citāts) | `6 skaitļus pret 2028.` | Gramatika: gadam trūkst punkta un vārda *gadu* | `6 skaitļus pret 2028. gadu.` |
| 4 (virsraksts), 5 (`Avoti`) | `tramvajs 11`, `tramvajā 11`, `pie vārtiem 5–11` | Kārtas skaitļa vārdu kārtība latviešu valodā | `11. tramvajs`, `11. tramvajā`, `pie 5.–11. vārtiem` |
| 5 (`Avoti`), 8 (tabula) | `e-talonu validācijas 2023`, `2023 validāciju modelis` | Trūkst kārtas punkta un *gada* | `2023. gada e-talonu validācijas`, `2023. gada validāciju modelis` |
| 2 (`#5`), 9 (tabula), 10 (`3. mēnesis`) | `~300 dalībnieku autobusi`, `~300 autobusi`, `20 autobusi` | Skaitļa vārdu pārvaldījums: pēc desmitiem/simtiem lieto ģenitīvu (sal. 2. slaidā pareizi: `60 000 cilvēku`) | `~300 dalībnieku autobusu`, `~300 autobusu`, `20 autobusu` |
| 6 (`Rādītāji`), 9 (tabula) | `Autobusi, kas izkāpj savā slotā` | Nozīme: izkāpj pasažieri, nevis autobusi (sal. 10. slaidā: `ierodas slotā`) | `Autobusi, kas pasažierus izlaiž savā slotā` (vai `ierodas savā slotā`) |
| 2 (`#1 + #4`) | `Lidostā nav taksometru.` | Laika saskaņojums: viss 2. slaids ir pagātnē (`notika`, `apmaldījās`, `sastrēga`) | `Lidostā nebija taksometru.` |

## Stils, kalki un konsekvence

| Slaids | Pašreizējais teksts | Piezīme | Ieteicamais labojums |
| --- | --- | --- | --- |
| 3 (`#11`) | `augsts DPO risks` | DPO ir persona, nevis risks | `augsts datu aizsardzības risks` (vai `VDAR risks`) |
| 3 (`Ņemam`) | `Lēmumu pieņem PODI dispečeri` | Daudzskaitlis dabiskāks 3 problēmu kontekstā | `Lēmumus pieņem PODI dispečeri` |
| 3 (`#7`, `#9`) | `varam iedot A datus`; `tirgotāju bizness` | Nedaudz sarunvalodīgi domei | `varam nodot A datus`; `tirgotāju atbildība` |
| 4 (apakša), 5 (`Ievākšana`) | `e-taloni pieejami tikai vēsturiski` | Precīzāk runāt par datiem | `e-talonu dati pieejami tikai vēsturiski` |
| 4, 5, 6 | `ik 15 min`, `ik 1–5 min`, `ik 1 min` | Literārā norma prievārda lietošanā | `ik pēc 15 min`, `ik pēc 1–5 min`, `ik pēc 1 min` (vai `katru minūti`) |
| 5 (`Rādītāji`) | `izejas slodze %`; `cilvēku skaits parkā tagad` | Iepriekšējā rindā ir daudzskaitlis `izeju slodze`; `tagad` ir sarunvalodīgs | `izeju slodze (%)`; `cilvēku skaits parkā (reāllaikā)` |
| 5 (`Lietošana`) | `30 min pirms beigām`; `taksometru savākšanas vieta` | Precīzāka formulēšana; `savākšanas vieta` ir angļu *pickup point* kalks | `30 min pirms koncerta beigām`; `taksometru iekāpšanas zona` (vai `uzņemšanas vieta`) |
| 5 (`Pārvaldība`), 6 (`Pārvaldība`) | `Ja skaitītāji krīt`; `Ja GPS krīt` | Kalks (sal. 7. slaidā pareizi: `Ja API nestrādā`) | `Ja skaitītāji nedarbojas`; `Ja GPS nedarbojas` (vai `pazūd GPS signāls`) |
| 6 (`Avoti`, `Pārvaldība`) | `ar pārvadātāja vienošanos`; `tikai ar pārvadātāja vienošanos un darba telefoniem` | Stils un prievārda pārvaldījums | `pēc vienošanās ar pārvadātāju`; `tikai pēc vienošanās ar pārvadātāju un tikai darba telefonos` |
| 6 (`Ievākšana`) | `no stjuartiem (app)` | Anglicisms (citur tajā pašā slaidā ir `lietotne`) | `no stjuartiem (lietotnē)` |
| 6 (`Avoti`) | `mītne`; `auto nr.` | Citur lietots `naktsmītne`; latviešu saīsinājums ir ar lielo `Nr.` | `naktsmītne`; `autobusa Nr.` (vai `auto Nr.`) |
| 6 (`Lietošana`) | `pēc izkāpšanas autobuss gaida` | Precīzāk norādīt subjektu | `pēc pasažieru izkāpšanas autobuss gaida` |
| 6, 8, 9, 10 | `slots` / `slotā` / `slotus` / `slotiem` | Pieņemams žargons (6. slaidā paskaidrots), bet 5. slaidā lietots `laika logā` | Ja vēlaties tīru latviešu valodu, visur aizstāt ar `laika logs` |
| 7 (`Lietošana`) | `grupa piesakās ar QR kodu` | Ierašanās reģistrācijai precīzāks darbības vārds | `grupa reģistrējas ar QR kodu` |
| 7 (`Apstrāde`) | `ugunsdrošības skaitļa` | Nedaudz neprecīzi | `ugunsdrošības noteiktās ietilpības` (vai `limita`) |
| 10 (`1. mēnesis`) | `Importējam 3 sistēmas` | Importē datus, nevis pašas sistēmas | `Importējam datus no 3 sistēmām` |

## Tipogrāfija un vienotība

- **Pēdiņas (1., 7., 11. slaids):** angļu `“...”` vietā latviešu `„...”` (`„Šogad ... izdevās.”`, `„telpa × nakts”`, `„viss bija labi”`).
- **Saīsinājums (7. slaids):** `14 d` -> `14 d.` (ar punktu) vai `14 dienas`.
- **Atstarpes pie salīdzināšanas zīmēm (6., 10. slaids pret 9. slaidu):** `>10 min`, `>30 %`, `<70 %` -> `> 10 min`, `> 30 %`, `< 70 %` (kā 9. slaidā `≤ 75 min`, `< 10 %`).
- **Atstarpes procentos (5., 6., 7. slaids):** `slodze %`, `slotā %`, `noslodze %` -> `slodze (%)`, `slotā (%)`, `noslodze (%)`.
- **Tūkstošu atstarpes (8. slaids):** tabulā `8000 €`, `6000 €` utt. blakus virsrakstam `50 000 €` -> vienotībai `8 000 €`, `6 000 €` utt.
- **Atkārtojums tabulā (9. slaids):** 2. kolonnas virsraksts jau ir `2028`, tāpēc `2028: ` katras šūnas sākumā var izņemt (un virsrakstu pārdēvēt par `2028. gads`).
- **Termins `DPO` / `DPS`:** izvēlēties vienu visā prezentācijā (`DAS` latviski vai `DPO` angliski; 7. slaidā noteikti labot `DPS`).
