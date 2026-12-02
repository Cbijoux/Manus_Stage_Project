# Pwosedi sovgad ak retablisman EduKont / CEBB

## Estati ak limit

Zouti sa a se yon kòmand administratè, pa yon API entènèt. Backup la pran snapshot konsistan tab MySQL yo nan yon transaction `REPEATABLE READ`, konprese done/schema yo, chifre tout payload la ak AES-256-GCM, epi voye sèlman chifreman an nan depo objè prive Manus. Kle a sòti ak scrypt apati `EDUKONT_BACKUP_ENCRYPTION_KEY`. Pa gen kle oswa signed URL ki dwe parèt nan log. Aplikasyon sa a sipòte schema/done tab debaz yo; li kanpe si sous la gen views, triggers, routines oswa events pou li pa sote objè san avètisman.

Devlopman ak pwodiksyon pataje menm baz done a. Kòmand `backup` li tout baz la; sa ka gen done sansib ladan l, men upload la sèlman fèt apre payload la fin chifre. Pa lanse li jiskaske yon administratè CEBB otorize aksyon an, kle a antre nan kat sekrè pwoteje, epi moun ki responsab la dakò ak depo backup la.

Kòmand restore a mande yon string konfimasyon egzak ki site ID snapshot la ak non baz done destinasyon an, menm lè destinasyon an vid. Si destinasyon an gen tab, `--replace-existing` obligatwa anplis. CLI a bloke tout host ki pa `localhost`, `127.0.0.1` oswa `::1` pa default, anvan li telechaje backup la oswa konekte ak baz la. `--authorize-remote-target` se yon baryè apa pou yon operasyon remote ki deja gen apwobasyon apa; flag sa a pa konstitye apwobasyon pou kont li, epi li pa retire obligasyon konfimasyon egzak la ni `--replace-existing` lè sa aplikab. Pa restore sou baz done CEBB pataje a nan travay sa a; pa teste sou done lekòl reyèl. Restore tès yo dwe fèt sèlman nan yon MySQL izole/disposable ak fixture sentetik san done elèv.

Restore pa tranzaksyon atomik: DDL MySQL pa ka retounen otomatikman. Yon erè pandan ranplasman ka kite destinasyon an nan yon eta pasyèl. Se poutèt sa switch ranplasman an pa yon ranplasman backup oswa yon apwobasyon imen; mande otorizasyon apa, verifye destinasyon an dirèkteman, epi teste ak fixture anvan nenpòt itilizasyon reyèl.

## Sekrè ak rejis

- Se sèlman administratè CEBB otorize yo ki dwe gen aksè shell/operasyonèl pou lanse kòmand sa yo.
- Kenbe `EDUKONT_BACKUP_ENCRYPTION_KEY` nan secrets manager pwojè a; li dwe gen omwen 32 byte UTF-8. Pa kole l nan chat, command-line arguments, `.env`, dokiman, baz done, Git oswa logs. Pa pataje kle a ak moun ki pa gen dwa retabli done yo.
- Kle objè a pa menm ak kle chifreman an. Apre chak backup, mete `objectKey`, `snapshotId`, lè kreyasyon, non baz done sous, rezilta verifikasyon, responsab ki lanse l ak kote kopi backup la nan yon rejis prive ak aksè limite. Pa mete signed download URL la nan rejis la.
- Depo runtime lan pa bay listing ni efasman. Se poutèt sa kle objè a dwe anrejistre alamen; pa pwomèt retention oswa efasman otomatik. CEBB dwe chwazi politik frekans, kantite kopi/retansyon, moun ki responsab, ak kote rejis prive a anvan backup regilye kòmanse.
- Si kle a pèdi, chifreman ki la yo pa ka dekode. Fè plan jesyon kle/rekiperasyon apa; pa estoke kle a ansanm ak objè backup yo.

## Backup manyèl

1. Asire `DATABASE_URL` se koneksyon managed DB CEBB la epi se yon administratè otorize ki mande backup la. Pa mete DSN lan nan okenn log oswa dokiman.
2. Asire secret `EDUKONT_BACKUP_ENCRYPTION_KEY` disponib nan anviwònman dev; pa pase kle a kòm argument.
3. Soti nan rasin pwojè a kouri:

   ```sh
   pnpm db:backup
   ```

4. Si kòmand lan reyisi, li bay JSON ki gen `snapshotId`, `createdAt`, `databaseName`, `objectKey`, kantite tab/ran ak gwosè chifre a. Anrejistre metadata sa yo nan rejis prive a. `objectKey` la se sèl idantifyan pou rekipere objè a; depo runtime lan pa gen listing.
5. Yon backup konsidere kòm egziste sèlman lè upload la reyisi epi metadata a antre nan rejis prive a. Kòmand lan pran/chifre anvan upload; li pa fè restore sou okenn baz done.

## Restore sou yon MySQL izole sèlman

1. Prepare yon baz MySQL lokal tanporè/disposable ak done tès sèlman. Verifye host, port, non DB ak itilizatè a dirèkteman; pa sèvi ak managed DSN CEBB pataje a. Mete `DATABASE_URL` pou target izole a sèlman. CLI a verifye host URL la epi refize target remote san flag apa; pa sèvi ak tunnel localhost ki mennen nan baz pataje pou kontoune baryè sa a.
2. Verifye ke target DB a vid. Kòmand lan refize san string konfimasyon ki egzakteman `RESTORE <snapshot-id> INTO <database-name>`; ranplasman DB ki gen tab pa dwe fèt pou tès la.
3. Kouri kòmand lan ak kle objè backup ki nan rejis la:

   ```sh
   pnpm db:restore -- '<object-key>' --confirm-target 'RESTORE <snapshot-id> INTO <database-name>'
   ```

   Ranplase placeholders yo ak valè egzak rejis la ak non DB lokal la. Pa mete kle chifreman an nan command-line.
4. Kòmand lan telechaje objè a sou yon URL siyen tanporè anndan pwosesis la, valide AES-GCM/fòma/schema, kreye tab yo nan lòd depandans yo (li sipòte FK ki refere nan menm tab la), mete done yo, epi verifye lis tab ak kantite ranje yo. Li pa afiche URL la.
5. Apre sa verifye aplikasyon fixture yo ak yon query lokal, epi efase/retire enfrastrikti lokal tès la dapre pwosedi sandbox la. Pa mete done CEBB nan tès la.

Pa sèvi ak opsyon `--replace-existing` sou target pataje a. Pou yon ka rekiperasyon reyèl ki mande ranplasman, sispann epi jwenn apwobasyon apa ki idantifye snapshot, baz done, dat, enpak done k ap ranplase yo ak plan rekiperasyon. Pa egzekite li atravè dokiman sa a.

## Tès ak sa ki rete pou valide

Tès unitè yo sèvi ak sèlman fixture fake `students_fixture` ak `attendance_fixture`; yo verifye chifreman/dechifreman, move kle, tampering, schema mismatch, lòd depandans, kantite ranje, baryè host remote ak konfimasyon, ak FK autoreferansyèl. Tès entegrasyon an pase sou MariaDB lokal ak de bazdone `edukont_backup_*_test` dedye: li pran fixture sentetik, chifre/dechifre, retabli nan target vid epi konpare bytes binary, decimal, lè, FK ant tab yo ak FK autoreferansyèl, ak kantite ranje. Tès sa a pa konekte ak storage Manus ni pa restore okenn done reyèl. Anvan CEBB sèvi ak done elèv, responsab la dwe anrejistre backup depo verifye a, revize rezilta yo, epi deside frekans backup, retention, ak aksè operasyonèl. Jiska lè sa yo fini, pa deklare pwosedi a pare pou pwodiksyon.
