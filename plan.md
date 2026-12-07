# EduKont — Plan aplikasyon ak konsepsyon

## Dimansyon pwodwi

EduKont se yon sistèm administratif pou yon sèl lekòl: **Collège Évangélique Baptiste de Beaumont (CEBB)**. Li dwe sèvi an kreyòl ayisyen ak franse. Li kouvri enskripsyon ak dosye elèv, klas depi Kindergarten rive NS4, prezans, nòt, peman/frè, ak anyè pèsonèl lekòl la. Li montre logo ofisyèl itilizatè a bay la, non lekòl la, adrès Beaumont, ak kontak direktè ak administratè a.

Itilizatè a otorize baz done pataje pwojè a ansanm ak login pwoteje. Done lekòl yo dwe soti nan MySQL managed DB atravè API tRPC sou sèvè a, pa nan `localStorage`. Login lan sèvi ak Manus OAuth ki deja nan pwojè a; paj antre a montre de bouton apa: **Kreye kont** ak **Mwen deja gen kont — konekte**; toulede mennen nan pòtay sekirite Manus la. Paran yo ka kreye pwòp kont Manus yo oswa konekte. Kreye kont pou kont li pa bay aksè ak okenn dosye lekòl. Aksè a separe pa wòl: administratè lekòl la jere tout bagay; paran konekte a wè dosye pitit pa li sèlman; elèv konekte a wè rezime klas ki pa idantifye lòt timoun. Sèl done piblik yo se foto galri ki gen konsantman konfime epi administrasyon an apwouve.

De administratè lekòl yo se imèl direktè a (`bijouxroosevelt0@gmail.com`) ak `bijouxchrisling63@gmail.com`; pa ranplase direktè a. Kont paran an dwe matche ak yon imèl responsab ki asosye ak fich elèv la; kont elèv la dwe matche ak imèl elèv nan pwòp fich li. Paran ka kreye kont yo anvan oswa apre lekòl antre dosye a; jiskaske imèl la koresponn ak fich la, sistèm nan pa montre dosye prive. Si pa gen korespondans, aksè done refize. Elèv demo ki te deja nan browser la pa antre nan baz done. Pa mete non, kontak, prezans, nòt oswa peman elèv envante nan DB pataje a. Klas yo kòmanse san elèv; sèlman nivo klas debaz ak enfòmasyon lidèchip itilizatè a bay kapab seed kòm done inisyal.

Baz done devlopman ak aplikasyon ki ka pibliye a se menm baz done a; migrations dwe aditif, epi okenn tès pa dwe efase ni ranplase done itilizatè.

## Dimansyon fonksyonèl

- **Enfòmasyon CEBB**: logo ofisyèl la; Collège Évangélique Baptiste de Beaumont; adrès Beaumont; Direktè BIJOUX Roosevelt, `bijouxroosevelt0@gmail.com`, telefòn `+50936278271 / 32170837`; Administratè Jonas BEAUZILE.
- **Enskripsyon/elèv**: kreye epi mete ajou dosye, chèche/filtre, mete klas ak depans lekòl. Enskripsyon admin lan ka kenbe imèl elèv, imèl responsab la pou lyen aksè paran, dat nesans ak sèks pou jesyon/estatistik. Pa ekspoze laj yon lòt timoun; okenn paran pa resevwa lis lòt elèv yo.
- **Klas**: estrikti baz la se Kindergarten, 1re AF rive 9e AF, epi NS1 rive NS4; chak nivo gen yon plas nan DB. Kindergarten gen twa seksyon egzak: **Petit, Moyen, Grand**; responsab depatman an se direktè **BIJOUX Roosevelt**. Lekòl la kapab ajoute lòt seksyon, lokal ak anseyan.
- **Operasyon akademik**: prezans pa dat, nòt pa matyè/peryòd ak peman/resi/balans dwe sove nan DB. Nouvo nòt lekòl la antre sou 10. Gen kat trimès; mwayèn pa matyè ak mwayèn jeneral chak trimès kalkile sou 10 apati nòt evalyasyon ki antre, ak menm pwa pou chak matyè, eksepte Conduite. Mwayèn jeneral anyèl la se mwayèn kat mwayèn trimès yo konvèti sou 20 (mwayèn trimès × 2) epi li parèt lè tout kat trimès gen rezilta. Fòm nòt la filtre matyè dapre klas: 1e–6e AF itilize Français, créole, sciences expérimentales, sciences sociales, mathématiques, dessin, musique, Bible; 7e AF–NS4 itilize philosophie, littérature française, littérature haïtienne, suite, complexe, algèbre, géométrie, trigonométrie, histoire, géographie, connaissance générale, créole, EPS, ETAP, EEA, analyse combinatoire, biologie, géologie, physique, chimie, anglais, espagnol, Bible, conduite. Lè admin ouvri yon nòt ki deja sove pou koreksyon, bouton Siprime nòt la mande konfimasyon; li efase sèlman nòt sa a epi fè mwayèn nan rekalkile. Nòt istorik ki sou 100 rete entak epi sistèm nan konsève echèl orijinal la. Pwofesè antre nòt sèlman pou klas/matyè administratè ba li yo; API sèvè verifye tout afektasyon. Mansyon Admis(e)/Maintenu(e)/Admis(e) ailleurs/Maintenu(e) ailleurs rete yon chwa manyèl admin nan fen ane; admin konsidere Conduite, ki pa antre nan mwayèn akademik. Se sèlman admin ki ka chèche, modifye oswa wè dosye konplè tout timoun.
- **Pèsonèl**: anyè pou ajoute/modifye non ak fonksyon pèsonèl lekòl la; ladan l enfòmasyon direktè ak administratè itilizatè a bay.
- **Espas Administratè**: administratè prensipal ki otorize a gen tout aksè platfòm ki nesesè pou wè/enfòme tèt li sou done yo, ajoute/modifye/mete ajou/efase sa ki otorize, kontwole seksyon yo, epi jere kont direktè, pwofesè ak paran ansanm ak pèmisyon yo. Jere piblikasyon lekòl nan sistèm nan pa vle di pibliye sit la piblik; lansman/piblikasyon sit la toujou mande otorizasyon apa.
- **Espas Enseignants**: pwofesè konekte ak kont pèsonèl Manus OAuth (kont nòmal la pa bay privilèj pou kont li); admin afekte imèl pwofesè a ak klas/matyè. Pwofesè wè klas/matyè yo resevwa sèlman epi antre nòt pou elèv responsab yo; sèvè a valide chak aksyon ak afektasyon ki anrejistre a.
- **Kalandriye lekòl**: montre dat jounen an (jou, mwa, ane) ak lè aktyèl; li ajou otomatikman chak jou san entèvansyon admin. Administratè otorize ka ajoute/modifye evènman lekòl, reyinyon, egzamen ak lòt dat enpòtan.
- **Aksè paran**: paran kreye pwòp kont yo atravè Manus OAuth; kont lan antre nan baz users la men li pa jwenn done otomatikman. Lè imèl login lan koresponn ak imèl responsab ki sou dosye a, paran an wè pitit pa li yo (laj, nòt, prezans, peman) ak rezime klas agregate. Li pa wè lòt timoun, laj yo, nòt yo, prezans oswa peman yo.
- **Aksè elèv**: elèv ki konekte a ka wè non klas pa li ak rezime klas la sèlman; li pa jwenn laj, nòt, prezans, peman oswa idantite lòt elèv atravè portal la. Itilizasyon ki pi limite sa a chwazi pou pwoteje vi prive minè yo.
- **Rezime klas pou itilizatè konekte**: kantite elèv ak distribisyon sèks nan klas la (fi/gason/pa espesifye) sèlman. Pa montre non, laj, nòt, balans, peman oswa mwayèn nòt lòt timoun; pa kalkile ni ekspoze mwayèn klas la.
- **Demann admisyon sou entènèt**: ajoute sou paj piblik prensipal la yon fòm bileng kreyòl/franse ki mande sèlman non elèv la, nivo li ta renmen antre ladan, non paran/responsab la, imèl, telefòn ak konfimasyon li li avi konfidansyalite a. Pa mande dat nesans, sèks, foto, fichye, nòt oswa lòt detay sansib/lib. Chak soumèt valab rete kòm aplikasyon apa ak eta inisyal `pending`; li pa kreye kont, fich elèv oswa peman. Se de kont administratè CEBB otorize yo sèlman ki ka li aplikasyon yo epi make yo revize/fèmen; pa gen lis, rechèch oswa paj detay piblik. Admin verifye aplikasyon an apa epi enskri elèv la manyèlman.
- **Tès admisyon separe**: Apre paran an soumèt aplikasyon an, tès la disponib otomatikman pou 7e AF, 8e AF, 9e AF, NS1, NS2, NS3 ak NS4; Kindergarten–6e AF pa resevwa token tès. Nouvo bank lan gen 200 QCM: 40 kesyon pou chak matyè (Français, Bible, Mathématiques, Sciences expérimentales, Sciences sociales). Admin chwazi kesyon yo, kantite kestyon an ak dire a pou chak klas kalifye; kantite a se kantite ID ki nan seleksyon an. Revèy la kòmanse sou sèvè a, yon sèl tantativ sèlman, epi koreksyon QCM yo otomatik sou sèvè a. Rezilta yo rete prive pou admin CEBB; pa bay kandida a nòt/kle repons epi pa pran desizyon admisyon otomatik. Lang kestyon yo poko te espesifye, kidonk premye seri a se yon bouyon an franse pou validasyon CEBB. Tantativ ki deja kòmanse/soumèt yo kenbe bank ak repons legacy yo; nouvo tantativ yo sèvi ak snapshot seleksyon admin nan moman kòmansman an.
- **Lang**: chwa kreyòl ayisyen/franse rete nan navigatè a; lang lan pa chanje aksè oswa done yo.

## Estrikti pwojè

- `client/src/pages/Home.tsx`: dashboard CEBB pou administratè, navigasyon, rechèch ak aksyon yo; pa dwe sèvi ak fo done elèv oswa sove dosye lekòl nan `localStorage`.
- `client/src/pages/Access.tsx` ak `FamilyPortal.tsx`: Manus OAuth login/enskripsyon, bouton antre separe pou kreye kont oswa konekte, pòt aksè admin/paran/elèv, galri piblik sèlman pou foto apwouve, ak fòm fidbak paran prive.
- `client/src/components/school/AdmissionRequestForm.tsx`, `AdmissionApplicationsAdmin.tsx`, `AdmissionQuestionSettings.tsx` ak `client/src/pages/AdmissionAssessment.tsx`: fòm piblik bileng, bwat admin prive pou aplikasyon/rezilta, zouti pou konfigire kestyon ak dire pa nivo, epi tès token apa pou kandida.
- `client/src/components/school/SchoolGalleryAdmin.tsx` ak `ParentFeedbackAdmin.tsx`: jesyon admin pou telechajman/moderasyon foto ak bwat resepsyon fidbak prive.
- `client/src/components/school/StudentForm.tsx`: fòm admin pou enskripsyon/modifikasyon, enkli enfòmasyon responsab elèv la pou lyen aksè paran.
- `client/src/components/school/StaffForm.tsx`: fòm anyè pèsonèl pou admin.
- `client/src/components/school/TeacherWorkspace.tsx` (pou devlope): espas pwofesè ki limite ak klas/matyè admin bay, nòt, prezans, absans ak kominikasyon direksyon.
- `client/src/components/school/SchoolCalendar.tsx` (pou devlope): dat/lè lokal ki kalkile otomatikman ak jesyon evènman lekòl la.
- `client/src/lib/school-data.ts`: tip pataje ak ti fonksyon dat/ID sèlman; pa dwe kreye oswa li fo dosye lekòl lokal.
- `client/src/lib/language.ts`: vokabilè aplikasyon an an kreyòl ayisyen/franse.
- `server/routers.ts` ak nouvo route/service lekòl nan `server/`: API tRPC ak validation; config, bank ak kle repons yo rete dèyè `schoolAdminProcedure`; chemen kandida yo pa janm retounen kle/nòt.
- `server/db.ts` ak `drizzle/schema.ts`: MySQL/Drizzle, queries ak modèl done yo.
- `drizzle/`: migrations aditif ak seed yon sèl fwa pou klas debaz yo ak de fonksyonè CEBB yo; konfig tès admin ak snapshot kestyon yo pèsiste san efase done; pa seed elèv, prezans, nòt oswa peman demo.
- `scripts/db-backup.ts` ak `scripts/db-backup-core.ts`: CLI operasyon sèlman pou snapshot bazdone konplè, chifreman, depo ak restore; pa gen endpoint backup/restore piblik.
- `docs/backup-restore.md`: pwosedi administrasyon pou kenbe kle a, kouri backup, note kle objè a, restore nan bazdone vid, ak fè tès retablisman san manyen bazdone pataje.
- `client/src/index.css`: vizyèl mak la ak layout ki adapte desktop/mobil.
- `client/public/cebb-logo.png`: logo lekòl itilizatè a bay.
- `client/public/cebb-logo-enhanced.png`: ansyen vèsyon rezolisyon wo pou referans; fich orijinal la rete san chanjman.
- `client/public/cebb-crest-digitized.png`: anblèm dijital san tèks kote ansyen non Simon-Caves la pa parèt ankò.
- `client/public/cebb-logo-lockup.png` ak `design/cebb-logo-lockup.html`: lockup transparan ak non egzak **Collège Évangélique Baptiste de Beaumont** ak sigle **CEBB**, ak layout sous editab.
- `client/public/manus-routes.json`: manifest wout aplikasyon an; paj prensipal la se `/` epi galri piblik la se `/galri`.

## Aksè ak done

Sèvi ak Manus OAuth ki egziste a epi konsève cookie aplikasyon `webdev_app_session` ak anviwònman `SameSite=None; Secure` pou Preview iframe la. Sèvè a verifye idantite; admin endpoints egzije kont ki matche egzakteman ak youn nan de imèl admin lekòl otorize yo. Paran endpoints chèche dosye atravè `guardianEmail` ki matche imèl OAuth la, epi yo retounen sèlman pitit ki lye ak paran sa a plis estatistik klas agregate. Student endpoints matche imèl konekte a ak dosye elèv la, epi yo retounen klas ak rezime agregate sèlman. Pa retounen okenn dosye lòt elèv bay parent/student; pa sèvi ak frontend hiding kòm sèl sekirite. Sèl endpoint piblik ki gen rapò ak done lekòl se lis foto ki make apwouve epi ki gen konsantman konfime; fidbak paran ak galri an atant/kache rete prive.

Yon kont paran ki fèk kreye pa kapab chèche oswa jwenn dosye pitit poukont li; sèlman match imèl ak `guardianEmail` administratè a antre nan fich elèv la bay aksè a. Laj/dat nesans, nòt, prezans ak peman rete dèyè pwosedi prive sou sèvè. Portal paran an ka montre done pitit paran sa a sèlman; portal elèv la pa montre laj, nòt oswa finans. Pa kalkile mwayèn nòt klas pou itilizatè ki pa admin. Dosye demo nan `localStorage` dwe sispann sèvi kòm data sistèm nan.

Yon kont nòmal administratè ede kreye a pa vin kont admin: li se kont OAuth òdinè tankou paran. Aksè paran toujou mande match imèl responsab ki verifye; wòl pwofesè mande afektasyon apa sou sèvè. Admin yo sèlman gen aksè allowlist aktyèl la, san oto-elevasyon nan `users.role`.

### Nòt, mwayèn ak mansyon

Nouvo nòt akademik estoke sou echèl 0–10. Pou prezève done ki deja la, echèl nòt la dwe estoke klèman (legacy default `/100`, nouvo nòt `/10`) olye pou entèprete valè istorik yo kòm `/10`. Mwayèn pa matyè kalkile sou nòt ki antre pou elèv/matyè/trimès la; mwayèn jeneral trimès la bezwen règ CEBB pou pondération ak tretman Conduite anvan kalkil la finalize. Lis matyè yo soti nan de gwoup nivo ki dekri nan operasyon akademik. Admin kapab efase nòt apre konfimasyon; pwofesè pa efase nòt nan faz sa a. Mansyon an se Admis(e), Maintenu(e), Admis(e) ailleurs oswa Maintenu(e) ailleurs; li rete seleksyon manyèl jouk CEBB bay kritè, papòt, peryòd aplikasyon ak fason conduite enfliyanse desizyon an.

Afektasyon pwofesè yo dwe mare imèl OAuth ak klas ak matyè presi; nouvo tab aditif apa se baz pou verifikasyon sou sèvè a. Pa ekspoze nan Teacher Workspace okenn dosye finansye oswa lòt klas/matyè.

Migrations yo dwe ajoute tab/kolòn san efase tab itilizatè ki la deja. Seed yo dwe determinis, egzekite yon sèl fwa, epi pa janm re-aplike valè pa default sou edit itilizatè. Baz done a pataje ant dev ak production; tout DDL ak ekriti konsidere kòm ekriti ki ka afekte production. Pa fè operasyon destriktif.

### Galri ak fidbak

`school_gallery` kenbe kle imaj, tit/lejand, konfimasyon konsantman legal responsab la, dat ak imèl admin ki konfime li, eta moderasyon (`pending`, `approved`, `hidden`) ak tras apwobasyon. Upload yo fèt sèlman nan pwosedi admin sou sèvè a; PNG/JPEG/WebP limite a 3 MiB, 6,000 px pou chak bò ak 12 megapiksèl, epi sanitizer la retire metadata epi refize imaj anime oswa dimansyon depase. Pa mete okenn foto elèv fo. Nouvo imaj la rete `pending`; lis piblik la retounen sèlman tit/lejand ak lyen tanporè pou foto ki gen konsantman konfime epi ki apwouve. Lyen yo siyen pou yon tan limite; bouton kache anpeche lyen nouvo, men pa pretann li efase objè depo a.

`parent_feedback` mare soumèt la ak imèl paran ki otantifye a sèlman apre sèvè a verifye imèl sa a kòm responsab legal omwen yon dosye elèv epi wòl la pa anbig. Fòm nan gen limit longè 20–2,000 karaktè ak plafon 3 mesaj pou chak 24 èdtan; tranzaksyon an pran lock sou dosye responsab la anvan li konte epi sove, pou demann konkiran pa depase plafon an. Bwat resepsyon an se admin-only. Nan vèsyon sa a fidbak yo pa gen endpoint piblik ni mekanis piblikasyon; sa ta mande pèmisyon apa.

## Desizyon vizyèl

Twa direksyon ki te konsidere (pwobabilite chwa ba): **0.07 — Editoryal kanpis**, entèfas tankou yon jounal akademik; **0.04 — Civic-tech vèt**, sèvis piblik dijital ak aksan vèt; **0.02 — Atelye kobalt**, entèfas teknik ak aksan ble. Chwa: **Civic-tech vèt**, avèk senplisite yon zouti administrasyon lekòl modèn.

- **Mouvman konsepsyon**: civic-tech modèn, enfliyanse pa tablodbò sèvis piblik dijital ak zouti SaaS ki pran konfyans oserye.
- **Prensip debaz**: done fasil pou eskane; langaj klè nan toude lang; koulè estati ki aksesib; aksyon enpòtan yo toupre enfòmasyon yo.
- **Filozofi koulè**: vèt fonse ankre konfyans ak estabilite; vèt dou bay souf; fon gri cho diminye fatig; zoranj sèvi kòm siyati atansyon.
- **Paradigm layout**: navigasyon vètikal sou bò gòch la, zòn travay laj ak ba anlè rechèch/aksè lang; tablodbò a sèvi ak bann KPI, tandans prezans ak lis aktivite olye yon griy repetitif.
- **Eleman siyati**: logo ofisyèl CEBB la ak non konplè lekòl la; mak paj kaye a idantifye EduKont; ti tirè vèt la make seksyon aktif; estati toujou gen mo anplis koulè.
- **Filozofi entèraksyon**: chak bouton gen yon rezilta vizib; fòm kout valide done yo; rechèch/filtè chanje lis la touswit; switch lang lan mete etikèt navigasyon, aksyon ak fòm yo nan lang chwazi a.
- **Animasyon**: tranzisyon 160–220 ms pou meni/fenèt ak hover; pa anime done san nesesite; respekte `prefers-reduced-motion`.
- **Tipografi**: Manrope pou tit ak chif, DM Sans pou kontni ak kontwòl; sèvi ak karaktè aksantye franse ak kreyòl kòrèkteman.
- **Esans mak la**: yon sèl espas travay bileng ki rasanble operasyon akademik CEBB; **òganize, akeyan, serye**.
- **Vwa mak la**: dirèk, ankourajan, nan kreyòl natirèl oswa franse klè; egzanp: “Men sa k ap pase nan CEBB.” / “Ajoutez un élève, gardez son dossier à jour.”
- **Wordmark ak logo**: logo ofisyèl CEBB itilizatè a bay la ansanm ak non konplè lekòl la; kenbe mak paj kaye a kòm siy vizyèl EduKont sèlman.
- **Koulè siyati**: vèt forè `#176B55`.

## Apwòch teknik

Pwojè a sèvi ak React 19, TypeScript, Vite/Tailwind, Lucide, Express, tRPC ak Drizzle/MySQL ki deja enstale. Resous server ak baz done jere deja aktive. Frontend lan li done a atravè tRPC sèlman apre login; sèvis sèvè yo separe aksè admin, paran ak elèv. Kliyan an pa sèvi ak `localStorage` pou dosye elèv, pèsonèl, prezans, nòt oswa peman; chwa lang ka rete lokal. Dev sèvi sou pò 3000 atravè `pnpm dev`. Auto Publish deja aktif; itilizatè a otorize migrasyon aditif bank admisyon sa a sou DB pataje a, epi konfig piblikasyon an swiv eta platform lan apre tès yo pase. Pa fè okenn operasyon destriktif sou dosye elèv/aplikasyon ki la deja.


## Limit sèvis peman

Pa mete Stripe, MonCash checkout, kat, oswa okenn sèvis koleksyon lajan sou entènèt. Paran/elèv yo peye fizikman nan lekòl la oswa nan bank, epi pote fich lekòl la. Modil la se yon rejis entèn: admin antre peman an ak enfòmasyon fich la apre verifikasyon. Montan/resi rete prive pou admin ak paran otorize timoun ki sou fich la; elèv yo ak lòt paran pa wè yo.

## Navigasyon portal paran

Portal paran an gen kategori/onglet rapid pou **Apèsi, Klas, Nòt, Prezans, Peman**; chak kategori montre sèlman done timoun paran an ki lye a. Seksyon klas la montre kantite elèv ak kantite pa sèks an agregasyon, san lis non oswa done prive lòt timoun.

## Pwototip pou revizyon lekòl la ak limit faz aktyèl la

Pwototip sa a se yon vèsyon pou direksyon CEBB teste epi revize anvan nenpòt lansman piblik. Li deja gen login Manus pwoteje, espas admin pou dosye lekòl yo, portal paran/elèv ki limite ak dosye verifye yo, klas Kindergarten–NS4, prezans, nòt, rejis peman fizik, ak anyè pèsonèl. Li pa gen done elèv demonstrasyon; paj aksè a montre kategori san revele dosye prive. Auto Publish aktyèlman aktive nan konfig platform lan, kidonk pa pouse checkpoint jiskaske itilizatè a fèmen li.

Koneksyon OAuth Manus bay non, imèl ak ID kont men li pa bay drapo `email_verified`. Se poutèt sa administratè dwe konfime manyèlman imèl paran/elèv la sou dosye CEBB la anvan aksè prive; si imèl la chanje, apwobasyon an retire. De imèl ki otorize pou admin yo se `bijouxroosevelt0@gmail.com` (BIJOUX Roosevelt, direktè) ak `bijouxchrisling63@gmail.com` (dezyèm kont admin); dezyèm kont lan pa prezante kòm direktè. Anplwaye ki nan anyè a poko gen wòl login operasyonèl nan pwototip aktyèl la.

## Sovgad ak retablisman bazdone

Sovgad la se yon kòmand operasyon ki konekte ak MySQL atravè `DATABASE_URL`, pran yon snapshot `REPEATABLE READ` konsistan schema ak done tab debaz yo, epi chifre payload la ak AES-256-GCM ak kle ki sòti nan `EDUKONT_BACKUP_ENCRYPTION_KEY`. Li upload sèlman bytes chifre yo nan depo objè Manus anba yon kle inik. Kòmand lan dwe sispann si gen views, triggers, routines oswa events li pa ka sovgade, pou li pa bay enpresyon ke snapshot la konplè. Paske depo runtime lan pa bay listing oswa deletion, kòmand la rapòte kle objè a pou admin nan note li nan yon rejis prive apa; pa mete kle chifreman nan bazdone oswa nan Git.

Restore la verifye host target la anvan download oswa koneksyon: sèlman `localhost`, `127.0.0.1` ak `::1` otorize pa default; nenpòt host remote mande flag apa `--authorize-remote-target` apre apwobasyon apa. Apre sa li telechaje snapshot pa kle objè a, verifye tag chifreman, fòma, schema fingerprint ak estrikti tab anvan ekzekite ekriti. Chak restore mande konfimasyon `--confirm-target` ki site ID snapshot ak non DB destinasyon an, epi default la aksepte sèlman yon bazdone destinasyon vid. Ranplasman bazdone ki deja gen tab mande switch separe `--replace-existing`; sa pa ranplase apwobasyon imen apa pou restore sou bazdone CEBB pataje a. Restore a sipòte FK ki refere nan menm tab la. Tès restorasyon fèt sou MariaDB localhost izole ak fixture sentetik sèlman; pa restore snapshot CEBB nan travay sa a.

Pa gen listing/retention otomatik pou depo runtime. Frekans ak responsab backup regilye a bezwen CEBB chwazi; pa mete yon schedule oswa retire backup otomatik san desizyon lekòl la. Kounye a pa gen okenn demann pou pibliye aplikasyon an.

## Faz fonksyonèl pou lekòl la valide

- **MVP pou itilizasyon entèn**: kont ak pèmisyon pa wòl; direksyon ak aksè konplè; sekretè pou enskripsyon/dosye dapre pèmisyon; pwofesè sèlman pou klas yo ba li, prezans ak nòt; kontab pou frè, peman ak resi. Verifikasyon wòl yo dwe fèt sou sèvè a, epi direksyon dwe kapab bay/retire aksè. Paran wè pwòp pitit yo sèlman; yo pa chanje prezans oswa nòt. Elèv pa jwenn done finansye oswa nòt.
- **Fonksyon akademik pou finalize**: ane lekòl, kanè pa elèv ak peryòd, kalkil mwayèn ki fèt dapre règ CEBB apwouve, epi enprime/telechaje rapò. Pa montre mwayèn klas bay paran/elèv.
- **Kominikasyon ak rapò**: anons lekòl pou paran, ak rapò direksyon sou prezans, rezilta, enskripsyon ak finans, avèk filtè/ekspòtasyon selon dwa aksè. Sekretè/pwofesè/kontab pa jwenn rapò ki pa nesesè pou travay yo.
- **Sovgad ak restorasyon**: itilize snapshot operasyon AES-256-GCM nan depo objè; pwoteje kle a kòm secret, note kle objè a prive, epi teste restore sou bazdone izole. Anvan itilizasyon reyèl, CEBB dwe konfime responsab ak frekans sovgad; pa fè restore destriktif nan bazdone pataje san otorizasyon apa.

## Verifikasyon anvan lansman

Administrasyon CEBB dwe konfime non ak fason ekri non lekòl la, logo ofisyèl la, adrès egzak Beaumont, telefòn/imèl, non ak tit direksyon, tout 14 nivo yo, non depatman yo, kalandriye/ane lekòl ak frè. Montan/frè rete entèn jiskaske lekòl la verifye yo. Pa mete sit la piblik ni itilize done elèv reyèl anvan validasyon lekòl la ak otorizasyon apa pou lansman.
