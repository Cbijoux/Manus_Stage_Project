# EduKont — Plan aplikasyon ak konsepsyon

## Dimansyon pwodwi

Aplikasyon web la fèt sèlman pou **Collège Évangélique Baptiste de Beaumont (CEBB)**. Li se tablodbò santral administrasyon lekòl sa a, avèk koòdone an kreyòl ayisyen ak franse. Yon switch FR/HT pèmèt ekip la chanje lang san kite espas travay la; chwa lang lan rete sove nan navigatè a. Dashboard la bay yon rezime sou enskripsyon, prezans, pèfòmans akademik ak peman; ekip la ka konsilte epi chèche dosye elèv, jere elèv/klas/depatman, make prezans, antre epi konsilte nòt, epi anrejistre tranzaksyon ak swiv balans ki poko peye.

Blueprint la konfime seri fonksyon sa yo. Opsyon baz done lekòl la te make kòm pa chwazi; kidonk premye aplikasyon sa a sèvi ak done demonstrasyon envante epi sove modifikasyon yo nan depo navigatè (`localStorage`). Li pa prezante sa kòm depo enstitisyonèl pataje ni kòm sistèm otantifye pou done pèsonèl reyèl.

## Estrikti pwojè

- `client/src/pages/Home.tsx`: tablodbò CEBB la, navigasyon seksyon yo, estatistik, tablo, aksyon ak switch FR/HT.
- `client/src/components/school/StudentForm.tsx`: fòm pou kreye ak modifye fich elèv.
- `client/src/lib/school-data.ts`: tip TypeScript, done demonstrasyon ki byen make, fonksyon pou li/sove eta EduKont nan `localStorage`.
- `client/src/lib/language.ts`: vokabilè aplikasyon FR/HT, kontèks lang ak fonksyon lokalizasyon.
- `client/src/index.css`: palèt mak la, sistèm layout reponn, tipografi ak detay entèraksyon.
- `client/index.html`: lang dokiman, tit paj ak koneksyon tipografi.
- `client/public/manus-routes.json`: manifest wout paj la; gen yon sèl paj `/` nan aplikasyon aktyèl la.
- `drizzle/` ak `server/`: scaffold ki egziste a rete entak; modil yo pa ekri nan baz done pandan opsyon sa a pa chwazi nan Blueprint la.

## Desizyon vizyèl

Twa direksyon ki te konsidere (pwobabilite chwa ba): **0.07 — Editoryal kanpis**, entèfas tankou yon jounal akademik; **0.04 — Civic-tech vèt**, sèvis piblik dijital ak aksan vèt; **0.02 — Atelye kobalt**, entèfas teknik ak aksan ble. Chwa: **Civic-tech vèt**, avèk senplisite yon zouti administrasyon lekòl modèn.

- **Mouvman konsepsyon**: civic-tech modèn, enfliyanse pa tablodbò sèvis piblik dijital ak zouti SaaS ki pran konfyans oserye.
- **Prensip debaz**: done fasil pou eskane; langaj klè nan toude lang; koulè estati ki aksesib; aksyon enpòtan yo toupre enfòmasyon yo.
- **Filozofi koulè**: vèt fonse ankre konfyans ak estabilite; vèt dou bay souf; fon gri cho diminye fatig; zoranj sèvi kòm siyati atansyon.
- **Paradigm layout**: navigasyon vètikal sou bò gòch la, zòn travay laj ak ba anlè rechèch/aksè lang; tablodbò a sèvi ak bann KPI, tandans prezans ak lis aktivite olye yon griy repetitif.
- **Eleman siyati**: logo ofisyèl CEBB lekòl la bay la parèt ak non konplè lekòl la; mak paj kaye a idantifye EduKont kòm pwodwi a; ti tirè vèt la make seksyon aktif; etikèt estati yo toujou gen mo anplis koulè.
- **Filozofi entèraksyon**: chak bouton gen yon rezilta vizib; fòm kout valide done yo; rechèch/filtè chanje lis la touswit; switch lang lan mete etikèt navigasyon, aksyon ak fòm yo nan lang chwazi a.
- **Animasyon**: tranzisyon 160–220 ms pou meni/fenèt ak hover; pa anime done san nesesite; respekte `prefers-reduced-motion`.
- **Tipografi**: Manrope pou tit ak chif, DM Sans pou kontni ak kontwòl; sèvi ak karaktè aksantye franse ak kreyòl kòrèkteman.
- **Esans mak la**: yon sèl espas travay bileng ki rasanble operasyon akademik CEBB; **òganize, akeyan, serye**.
- **Vwa mak la**: dirèk, ankourajan, nan kreyòl natirèl oswa franse klè; egzanp: “Men sa k ap pase nan CEBB.” / “Ajoutez un élève, gardez son dossier à jour.”
- **Wordmark ak logo**: sèvi ak logo ofisyèl CEBB itilizatè a bay la, mete non konplè lekòl la bò kote li, epi kenbe mak paj kaye a kòm siy vizyèl EduKont sèlman.
- **Koulè siyati**: vèt forè `#176B55`.

## Apwòch teknik

Pwojè a sèvi ak React 19, TypeScript, Vite/Tailwind ak ikon Lucide ki deja enstale. Single-page route la prezante seksyon elèv, klas/depatman, prezans, nòt ak peman pou yon sèl enstitisyon. `localStorage` kenbe done demonstrasyon yo ak modifikasyon lokal itilizatè a ansanm ak lang li chwazi. Pa gen login oswa API done reyèl nan premye vèsyon sa a; pa mete enfòmasyon pèsonèl reyèl nan demo sa a. Dev sèvi sou pò 3000 atravè `pnpm dev`. Resous baz done jere ki prezan nan pwojè a pa itilize pou done CEBB yo nan vèsyon sa a.
