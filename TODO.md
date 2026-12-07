# TODO — EduKont pou CEBB

Dimansyon: sistèm nan fèt sèlman pou **Collège Évangélique Baptiste de Beaumont (CEBB)**. Li dwe disponib an kreyòl ayisyen ak franse. Itilizatè a otorize baz done pataje ak login pwoteje. Pa sèvi ak elèv demo kòm dosye reyèl.

## Mak ak enfòmasyon lekòl — Fèt
- Logo ofisyèl itilizatè a bay la parèt ak non konplè **Collège Évangélique Baptiste de Beaumont (CEBB)**.
- Fich orijinal logo a konsève san chanjman. Nouvo anblèm dijital la kenbe fòm so a ak liv, flanbo ak branch loriye yo, retire ansyen non **Simon-Caves**, epi mak wordmark la ekri **Collège Évangélique Baptiste de Beaumont** ak sigle **CEBB** an tipografi egzak.
- Lekòl la se nan Beaumont; Direktè a se **BIJOUX Roosevelt**, imèl **bijouxroosevelt0@gmail.com**, telefòn **+50936278271 / 32170837**; administratè lekòl la se **Jonas BEAUZILE**.
- Paj la reponn byen sou òdinatè ak telefòn.

## Administratè lekòl — Fèt
- Kenbe BIJOUX Roosevelt (`bijouxroosevelt0@gmail.com`) kòm administratè ki deja otorize, epi ajoute `bijouxchrisling63@gmail.com` kòm yon lòt administratè; pa retire premye kont lan.
- Verifye aksè sou sèvè a atravè imèl OAuth ki otorize yo; pa bay okenn moun aksè admin paske `users.role` oswa yon bouton frontend deklare sa.
- Aksè admin nan UI a idantifye kont aktyèl la; dezyèm kont lan parèt kòm administratè, pa kòm direktè. Tès allowlist yo pase.

## Galri foto elèv — Fèt pou revizyon
- Bay admin yo yon espas pou telechaje foto ki apwouve pou galri CEBB la; pa mete okenn foto, non oswa enfòmasyon elèv fo.
- Anvan telechajman, admin lan dwe konfime gen konsantman ekri responsab legal la; tout foto nouvo yo kòmanse an atant, epi sèlman admin kapab apwouve oswa kache yo.
- Galri piblik la ret vid jiskaske foto a gen konsantman konfime epi yon admin apwouve li; API piblik la pa dwe retounen foto an atant/kache oswa enfòmasyon kont admin.
- Valide kalite imaj sou sèvè a: PNG/JPEG/WebP jiska 3 MiB, 6,000 px pa bò ak 12 megapiksèl; retire metadata sipòte yo epi refize imaj anime/dimansyon depase. Retounen lyen foto pou galri a sèlman apre apwobasyon. Kache yon foto pa dwe deklare objè depo a efase si depo a pa bay efasman.
- Migration aditif `0003_lying_toro.sql` kreye sèlman tab `school_gallery` ak `parent_feedback` ansanm ak endèks yo; li aplike epi tab yo verifye. Pa gen done elèv, fidbak oswa foto antre nan tès la.

## Fidbak paran — Fèt pou revizyon
- Paran otantifye ki gen imèl verifye sou dosye CEBB omwen yon pitit kapab soumèt fidbak sou lekòl la.
- Verifye wòl paran an sou sèvè a; pa kite elèv, kont ki pa lye, oswa moun ki pa konekte soumèt fidbak paran.
- Fidbak la rete prive nan bwat administratè yo; lòt paran ak vizitè piblik pa ka li li. Pa pibliye temwayaj san pèmisyon apa.
- Tèks la limite a 20–2,000 karaktè; limit 3 mesaj/24 èdtan la verifye nan yon transaction ki fè lock dosye responsab la anvan li konte/sove, pou demann konkiran pa depase plafon an.

## Aksè pa wòl ak vi prive — An pwogrè
- Sèvi ak login Manus OAuth ki deja nan pwojè a; paran yo ka kreye pwòp kont yo; baz done pataje MySQL la se sèl sous done akademik.
- Paj antre a montre de bouton vizib apa: **Kreye kont** pou nouvo itilizatè ak **Mwen deja gen kont — konekte** pou itilizatè ki deja gen kont. Toulede sèvi ak Manus OAuth; kont lan pou kont li pa bay aksè prive, epi imèl paran an dwe matche ak dosye CEBB a apre administrasyon verifye li.
- Kont yon administratè ede kreye oswa ouvri atravè **Kreye kont** rete yon kont nòmal tankou kont paran; sa pa bay dwa administratè ni dwa pwofesè otomatikman. Aksè ak dosye pitit mande imèl responsab la matche ak dosye verifye a.
- Direksyon gen aksè konplè; pwofesè, sekretè ak kontab dwe resevwa sèlman dwa ki nesesè pou travay yo, epi yo poko gen login/wòl operasyonèl nan pwototip aktyèl la.
- Kreye yon kont pou kont li pa bay aksè ak enfòmasyon CEBB; imèl kont lan dwe matche ak imèl responsab ki sou dosye elèv la anvan paran jwenn aksè.
- OAuth Manus pa bay `email_verified`; administratè dwe konfime manyèlman imèl paran/elèv ki sou fich la. Chanje adrès la dwe retire apwobasyon an jiskaske admin verifye nouvo adrès la.
- Se sèlman admin lekòl ki otorize ki ka wè tout fich, chèche/modifye done sansib, jere anplwaye, prezans, nòt ak peman.
- Paran konekte a ka wè pitit pa li sèlman; laj, nòt, prezans ak peman lòt timoun rete kache.
- Elèv konekte a ka wè sèlman klas pa li ak rezime ki pa idantifye lòt timoun; li pa wè laj, nòt, prezans, peman oswa lòt fich prive.
- Paran/elèv kapab wè total klas la ak kantite pa sèks (fi/gason/pa espesifye), pa non ni estatistik nòt lòt elèv. Pa ekspoze mwayèn klas, laj oswa montan lòt fanmi peye.
- Verifye restriksyon yo sou sèvè; pa konte sou kache meni/kolòn nan frontend. San login oswa san match dosye, API prive yo refize aksè.

## Enskripsyon ak dosye elèv — An pwogrè
- Administratè otorize ka enskri nouvo elèv, modifye fich, chèche dosye, epi mete klas, dat nesans, sèks, imèl elèv/responsab ak frè.
- Paran/elèv matche ak imèl sou dosye a sèlman apre administratè konfime imèl la manyèlman; OAuth Manus pa ekspoze `email_verified`.
- Lis elèv la kòmanse vid; fo non, nòt, prezans ak peman ki te nan demo pa antre nan baz done pataje a.

## Demann admisyon sou entènèt — Fèt pou validasyon CEBB
- Mete yon fòm piblik admisyon/enskripsyon sou paj dakèy la pou paran/responsab soumèt yon demann sou entènèt. Kolekte sèlman non elèv la, nivo/klas yo mande a, non responsab la, imèl ak telefòn responsab la, ak konfimasyon yo te li enfòmasyon sou vi prive; pa mande dat nesans, sèks, dokiman, foto, nòt oswa enfòmasyon sante nan fòm sa a.
- Sove chak soumèt reyèl kòm aplikasyon `pending`, pa kòm dosye elèv; pa enskri otomatikman, bay kont oswa deklanche peman. Se administratè CEBB otorize sèlman ki ka li aplikasyon yo, make yo revize/fèmen yo, epi manyèlman kreye dosye elèv apre verifikasyon apa.
- Entèfas la bileng HT/FR; valè fòm nan valide sou sèvè a, pwoteje kont spam/depo repete, epi pa gen lis piblik, rechèch piblik, telechajman fichye oswa ekspozisyon enfòmasyon kandida bay lòt paran.
- Tès fonksyonèl yo itilize done sentetik sèlman; pa ekri aplikasyon fo nan bazdone pataje/pwodiksyon.
- Apre paran an soumèt aplikasyon an, bay tès la otomatikman sèlman pou **7e AF, 8e AF, 9e AF, NS1, NS2, NS3, NS4**; Kindergarten–6e AF pa dwe jwenn token tès. Chak lyen bay yon sèl tantativ, revèy la kòmanse sou sèvè a, repons yo ak dosye kandida a rete prive, epi apre soumèt koreksyon QCM nan fèt otomatikman pou kandida a wè nòt pa li tousuit. Sistèm nan pa pran desizyon admisyon otomatik.
- Bank pou nouvo tès la gen **200 kesyon QCM** total: 40 pou chak matyè — Français, Bible, Mathématiques, Sciences expérimentales, Sciences sociales. Kesyon bank lan se chwa miltip sèlman; sèvè a korije yo otomatikman. Lang kestyon yo poko te presize; premye seri a se yon bouyon an franse pou CEBB valide.
- Admin chwazi lis ID kesyon, kantite kestyon (kantite seleksyon an), ak dire pou chak nan sèt nivo kalifye yo. Konfig pa nivo sove nan baz done; dire ak kestyon yo fikse nan moman tantativ la kòmanse. Pa voye kle repons, eksplikasyon, repons kandida oswa rezilta lòt kandida nan done kandida piblik yo; lyen prive a ka retounen sèlman nòt/total pwòp tantativ kandida a apre soumèt.
- Bank/format legacy la rete san chanjman pou tantativ ki te deja kòmanse oswa soumèt; nouvo tantativ sèvi ak QCM chwazi pou klas la. Pa efase, modifye oswa ranplase repons, rezilta oswa aplikasyon ki deja nan bazdone a.
- Lyen tès la sèvi ak token owaza kote se hash sèlman ki estoke; kòmansman/esoumisyon yon sèl esè ak lè limit la verifye sou sèvè. Migrasyon an aditif sou MySQL pataje a; itilizatè a otorize kreye epi aplike l. Tès yo itilize sèlman done sentetik.

## Klas Kindergarten–NS4 — An pwogrè
- Bay yon espas pou chak nivo: **Kindergarten, 1re AF, 2e AF, 3e AF, 4e AF, 5e AF, 6e AF, 7e AF, 8e AF, 9e AF, NS1, NS2, NS3, NS4**.
- Kindergarten gen twa seksyon sèlman: **Petit, Moyen, Grand**; direktè lekòl la, **BIJOUX Roosevelt**, responsab depatman Kindergarten lan. Pa afekte dosye elèv lè estrikti sa a ajou.
- Administratè a ka ajoute lòt seksyon/klas epi mete depatman, anseyan prensipal ak lokal.
- Paran/elèv yo wè klas la ak estatistik kantite/sèks an agregasyon; yo pa wè lis non klas la.
- Pa mete klas inivèsite tankou Lisans nan estrikti CEBB sa a.

## Anyè pèsonèl — An pwogrè
- Bay yon espas prive admin pou antre/modifye non ak fonksyon pèsonèl lekòl la; ka kenbe imèl, telefòn ak depatman lè yo disponib.
- Montre direktè **BIJOUX Roosevelt** ak kontak li, epi administratè **Jonas BEAUZILE**; pa envante okenn lòt enfòmasyon anplwaye.

## Prezans, nòt ak peman — An pwogrè
- Prezans pa dat, nòt pa elèv/matyè/peryòd, ak peman/resi/balans dwe sove sou baz done pataje a.
- Fòm nòt la montre matyè selon nivo elèv la: pou 1e–6e AF se Français, créole, sciences expérimentales, sciences sociales, mathématiques, dessin, musique ak Bible; pou 7e AF–NS4 se philosophie, littérature française, littérature haïtienne, suite, complexe, algèbre, géométrie, trigonométrie, histoire, géographie, connaissance générale, créole, EPS, ETAP, EEA, analyse combinatoire, biologie, géologie, physique, chimie, anglais, espagnol, Bible ak conduite. Itilizatè a chwazi matyè a nan lis nivo a.
- Nouvo nòt antre sou 10; gen kat trimès, chak gen mwayèn pa matyè ak mwayèn jeneral trimès sou 10. Mwayèn anyèl jeneral la se mwayèn kat mwayèn trimès yo, konvèti sou 20 (mwayèn trimès × 2), epi li parèt lè kat trimès yo gen rezilta; mwayèn pa matyè yo gen menm pwa, Conduite pa antre nan mwayèn akademik la. Nòt istorik sou 100 dwe rete entak epi klèman make ak echèl yo.
- Pwofesè kapab antre nòt, men sèlman pou klas ak matyè admin ba yo; sèvè a dwe verifye afektasyon an. Admin kapab bay/retire afektasyon yo. Lè admin ouvri yon nòt ki deja anrejistre pou koreksyon, li wè bouton **Siprime nòt**; apre konfimasyon, se nòt sa a sèlman ki efase epi mwayèn nan rekalkile.
- Mansyon an ka se **Admis(e)**, **Maintenu(e)**, **Admis(e) ailleurs** oswa **Maintenu(e) ailleurs**; Conduite dwe konsidere jan administrasyon an deside. Pa otomatikman pran desizyon akademik jiskaske CEBB bay papòt ak règ egzak; pou kounye a, mansyon dwe rete seleksyon manyèl admin.
- Aksyon chak jou yo rafrechi estatistik admin yo apati done DB a; pa montre graf oswa montan envante kòm rezilta reyèl.
- Sèl admin wè dosye total yo; paran konekte ka wè done pitit pa li sèlman; elèv pa wè nòt oswa peman nan portal elèv la.

## Entèfas bileng ak depo — An pwogrè
- Bouton FR/HT la chanje navigasyon, tit, fòm, mesaj ak portal paran/elèv ant franse ak kreyòl ayisyen; chwa lang lan rete nan navigatè a.
- Dosye lekòl yo pa dwe sove nan `localStorage`; sèlman preferans lang ak lòt preferans ki pa pèsonèl ka rete lokal.
- Migrations yo aditif epi prezève done; dev ak sit pibliye a pataje baz done. Pou bank tès CEBB sa a, itilizatè a otorize aplikasyon migrasyon aditif la. Auto Publish deja aktive; apre tès/build yo pase, konsève règ checkpoint ak publication aktif la.

## Limit peman ak navigasyon fanmi
- Pa ajoute peman sou entènèt, checkout, oswa sèvis MonCash/kart. Elèv yo peye fizikman nan lekòl oswa bank epi prezante fich lekòl la; sèlman admin anrejistre peman an ak detay fich la.
- Montan peman an prive: admin wè tout, paran lye a wè peman pitit pa li; elèv ak lòt paran pa wè montan/oswa fich lòt timoun.
- Portal paran an gen kategori rapid Apèsi, Klas, Nòt, Prezans ak Peman; li pa bay aksè a lis oswa dosye lòt elèv.

## Revizyon pwototip anvan lansman — An pwogrè
- Pwototip la rete prive pou revizyon CEBB; pa pibliye li anvan lekòl la verifye enfòmasyon ofisyèl, wòl, dwa, frè ak fonksyon yo, epi bay otorizasyon apa pou lansman.
- Administrasyon an dwe verifye non lekòl la, so/logo ofisyèl la, adrès Beaumont, telefòn, imèl, non/tit direktè ak administratè, nivo Kindergarten–NS4, depatman, ane lekòl ak frè.
- Pa antre dosye elèv reyèl jiskaske CEBB apwouve pwoteksyon vi prive, wòl ak pwosedi aksè yo; pa mete okenn fo dosye elèv nan baz pataje a.

## Espas Administratè ak dwa aksè operasyonèl — Poko fini
- Administratè prensipal ki otorize a kapab aksede tout done/enfòmasyon lekòl la; ajoute, modifye, mete ajou oswa efase enfòmasyon selon bezwen ak règleman lekòl la; kontwole diferan espas yo; bay oswa retire afektasyon pwofesè yo epi jere nòt, prezans, piblikasyon/aktivite administratif. Kont nòmal paran yo pa resevwa dwa administratè paske yon admin ede kreye yo. Pibliye anons lekòl nan platfòm nan pa vle di pibliye sit la piblikman; piblikasyon sit la mande otorizasyon apa.
- Direksyon kapab jere elèv, paran, pèsonèl, klas, ane lekòl ak pèmisyon; wè rapò jeneral epi revize aktivite enpòtan.
- Pwofesè konekte ak kont pèsonèl epi wè sèlman klas/matyè admin ba li; li antre/jere nòt, prezans/absans, konsilte klas li, mete ajou done akademik responsab li, epi resevwa enfòmasyon/kominikasyon direksyon. Li pa gen dwa modifye lòt klas oswa lòt matyè.
- Sekretè jere enskripsyon/dosye sèlman selon pèmisyon direksyon ba li; kontab jere frè, peman fizik ak resi sèlman si dwa finansye a aktive.
- Verifye tout pèmisyon sou sèvè a; kache bouton oswa seksyon nan frontend pa ase. Pa kite kont ki pa otorize bay tèt yo dwa admin.

## Kalandriye dinamik lekòl — Poko fini
- Montre dat aktyèl la otomatikman ak jou, mwa, ane epi lè aktyèl; mete ajou chak jou san okenn entèvansyon manyèl admin.
- Administratè otorize ka ajoute dat enpòtan, aktivite, reyinyon, egzamen ak lòt evènman lekòl; dat/lè yo dwe rete ajou pou itilizatè yo.

## Ane lekòl, kanè, anons ak rapò — Poko fini
- Jere ane lekòl ak peryòd evalyasyon, prepare kanè endividyèl, epi kalkile mwayèn dapre règ CEBB apwouve; paran/elèv pa wè mwayèn oswa nòt lòt timoun.
- Direksyon pibliye anons lekòl pou paran ki otorize, konsilte rapò jeneral sou prezans/nòt/enskripsyon/peman, epi enprime oswa telechaje rapò dapre wòl.

## Sovgad ak retablisman — An pwogrè
- Bay yon kòmand operasyon ki pran snapshot konsistan schema ak done tout tab MySQL yo, konprese epi chifre AES-256-GCM ak kle ki sòti nan secret `EDUKONT_BACKUP_ENCRYPTION_KEY`, epi mete sèlman snapshot chifre a nan depo objè prive.
- Pa mete kle chifreman nan dosye, Git, bazdone oswa log. Se sèlman de administratè otorize yo ki dwe jwenn aksè operasyonèl nan kòmand la ak rejis prive kle objè backup yo; note ke depo runtime pa gen listing/retention otomatik.
- Restore la dwe valide kle/chifreman, entegrite/fòma ak schema anvan ekriti; tout restore mande konfimasyon egzak ki site snapshot ak bazdone destinasyon; default la dwe refize bazdone destinasyon ki pa vid. Kòmand lan bloke host ki pa localhost pa default; operasyon remote mande flag apa `--authorize-remote-target` apre apwobasyon apa. Restore ranplasman mande switch apa `--replace-existing`; pa restore sou bazdone CEBB pataje san apwobasyon apa.
- Fè epi dokimante tès restorasyon sou bazdone MariaDB/MySQL localhost izole ak fixture sentetik san done elèv, paske dev ak piblikasyon pataje baz MySQL la. Pa antre ni simile dosye elèv reyèl nan tès. Tès unitè ak MariaDB izole kounye a enkli FK autoreferansyèl; tès fixture yo pa ranplase backup reyèl, verifikasyon depo oswa otorizasyon CEBB.
- Pa gen backup depo verifye ki kreye: kle backup la pa konfigire paske valè preflight yo pa t satisfè minimòm 32 byte; pa gen koneksyon DB, upload ni restore reyèl ki fèt. Pou kreye backup, admin dwe bay yon kle owaza valid nan kat sekrè pwoteje a, epi otorize operasyon backup la apa.
- Dokimante backup lan: frekans, responsab, kote ki pwoteje ak limit aksè. CEBB poko chwazi frekans/responsab; pa konfigire automation/retention oswa deklare pare pou operasyon lekòl la jiskaske sa apwouve.
