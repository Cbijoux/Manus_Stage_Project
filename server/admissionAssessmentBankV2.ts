import type { AssessmentQuestion } from "./admissionAssessmentBank";

// Version 2: approved 50-question admission assessments for NS1–NS4.
export const extendedAssessmentBank: Record<string, AssessmentQuestion[]> = {
  "NS1": [
    {
      "id": "NS1-V2-01",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon klas, 24 elèv chwazi youn nan twa klib. 9 chwazi mizik, 8 chwazi espò, epi rès la chwazi lekti. Konbyen elèv ki chwazi lekti?",
      "choices": [
        "5",
        "7",
        "15",
        "17"
      ],
      "correctIndex": 1,
      "answerGuide": "24 - 9 - 8 = 7.",
      "rubric": "1 pwen si chwa a se 7; sinon 0."
    },
    {
      "id": "NS1-V2-02",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Bibliyotèk la ouvè a 8:00. Nadia rive 15 minit anvan ouvèti; frè li rive 20 minit apre 8:00. Kilè frè Nadia rive?",
      "choices": [
        "7:40",
        "7:45",
        "8:15",
        "8:20"
      ],
      "correctIndex": 3,
      "answerGuide": "8:00 + 20 minit = 8:20.",
      "rubric": "1 pwen si chwa a se 8:20; sinon 0."
    },
    {
      "id": "NS1-V2-03",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Gade sekans sa a: 3, 6, 12, 24, __. Ki nonb ki kontinye modèl la?",
      "choices": [
        "30",
        "36",
        "42",
        "48"
      ],
      "correctIndex": 3,
      "answerGuide": "Chak nonb double: 24 × 2 = 48.",
      "rubric": "1 pwen si chwa a se 48; sinon 0."
    },
    {
      "id": "NS1-V2-04",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon elèv di: ‘Tout moun ki nan ekip foutbòl la mete mayo ble. Joèl mete mayo ble, donk li nan ekip foutbòl la.’ Ki sa ki pi bon evalyasyon pou rezònman sa a?",
      "choices": [
        "Li sèten, paske Joèl mete menm mayo ak ekip la.",
        "Li pa sifi: lòt moun ka mete mayo ble tou.",
        "Li sèten, paske ekip foutbòl la gen anpil jwè.",
        "Li pa sifi, paske mayo ble pa ka mete nan lekòl."
      ],
      "correctIndex": 1,
      "answerGuide": "Mayo ble a pa pwouve Joèl nan ekip la; lòt moun ka mete menm koulè a.",
      "rubric": "1 pwen si chwa a idantifye lòt moun ka mete mayo ble tou; sinon 0."
    },
    {
      "id": "NS1-V2-05",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon jounen, lapli tonbe apre lekòl la fin plante pye bwa. Ki enfòmasyon ki pi itil pou konnen si se lapli a ki te lakòz tè a mouye?",
      "choices": [
        "Koulè pye bwa yo.",
        "Si tè a te deja mouye anvan lapli a.",
        "Kantite elèv ki te nan lakou a.",
        "Non moun ki te plante pye bwa yo."
      ],
      "correctIndex": 1,
      "answerGuide": "Konpare eta tè a anvan ak apre lapli a pou etabli si li te mouye deja.",
      "rubric": "1 pwen si chwa a se tè a te deja mouye anvan lapli a; sinon 0."
    },
    {
      "id": "NS1-V2-06",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Kat elèv pataje 36 kreyon egalman. Apre sa, yo bay 4 kreyon bay yon lòt klas. Konbyen kreyon chak nan kat elèv yo te genyen anvan yo bay kreyon yo?",
      "choices": [
        "8",
        "9",
        "10",
        "12"
      ],
      "correctIndex": 1,
      "answerGuide": "Kesyon an mande kantite anvan don an: 36 ÷ 4 = 9.",
      "rubric": "1 pwen si chwa a se 9; sinon 0."
    },
    {
      "id": "NS1-V2-07",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon mesaj di: ‘Reyinyon an demen a 3 è.’ Ki detay ki ta pi enpòtan pou evite moun rive nan move lè?",
      "choices": [
        "Si se 3 nan maten oswa 3 nan apremidi.",
        "Kiyès ki ekri mesaj la.",
        "Konbyen chèz sal la genyen.",
        "Ki koulè papye mesaj la."
      ],
      "correctIndex": 0,
      "answerGuide": "Maten/apremidi retire anbigwite sou lè reyinyon an.",
      "rubric": "1 pwen si chwa a se maten oswa apremidi; sinon 0."
    },
    {
      "id": "NS1-V2-08",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Lekòl la bezwen chwazi yon jou pou netwaye lakou a. Pi fò volontè yo disponib samdi, epi previzyon an anonse lapli samdi men solèy dimanch. Ki desizyon ki pi byen pran an konsiderasyon tout prèv yo?",
      "choices": [
        "Kenbe samdi san bay volontè yo nouvèl.",
        "Chwazi dimanch otomatikman, san mande volontè yo.",
        "Verifye si volontè yo disponib dimanch, epi deside selon repons yo ak tan an.",
        "Anile aktivite a paske lapli ka tonbe nenpòt jou."
      ],
      "correctIndex": 2,
      "answerGuide": "Tcheke disponiblite dimanch anvan desizyon; sa balanse prezans volontè ak previzyon an.",
      "rubric": "1 pwen si chwa a mande verifye disponibilite dimanch; sinon 0."
    },
    {
      "id": "NS1-V2-09",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon bwat gen 5 boul wouj ak 3 boul vèt. San gade, Lili pran yon boul. Ki koulè ki gen plis chans pou li pran?",
      "choices": [
        "Vèt, paske 3 se mwens.",
        "Wouj, paske gen plis boul wouj.",
        "Tou de gen menm chans.",
        "Nou pa ka konnen ki koulè ki egziste nan bwat la."
      ],
      "correctIndex": 1,
      "answerGuide": "Gen 5 boul wouj kont 3 vèt, donk wouj gen plis chans.",
      "rubric": "1 pwen si chwa a se wouj paske gen plis boul wouj; sinon 0."
    },
    {
      "id": "NS1-V2-10",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon kous, Ana fini devan Ben, epi Ben fini devan Dany. Ki konklizyon ki swiv nan enfòmasyon sa yo?",
      "choices": [
        "Dany fini devan Ana.",
        "Ana fini devan Dany.",
        "Ben fini dèyè Dany.",
        "Nou konnen sèlman Ben te patisipe."
      ],
      "correctIndex": 1,
      "answerGuide": "Si Ana devan Ben epi Ben devan Dany, Ana devan Dany.",
      "rubric": "1 pwen si chwa a se Ana fini devan Dany; sinon 0."
    },
    {
      "id": "NS1-V2-11",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon elèv nouvo chita pou kont li pandan premye semèn nan. Ou wè lòt elèv yo deja gen gwoup zanmi pa yo, epi pwofesè a mande klas la pou ede nouvo elèv la santi li akeyi. Eksplike de aksyon konkrè ou ta pran ak kijan ou ta verifye si aksyon yo ede l patisipe san fòse l. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Repons ka sijere prezante tèt li, envite elèv la nan yon aktivite, montre kote bagay yo ye, mande preferans li avèk respè, epi obsève oswa poze yon kesyon dousman pita.",
      "rubric": "2 pwen: de aksyon espesifik, respèkte chwa nouvo elèv la, epi yon fason rezonab pou verifye enklizyon. 1 pwen: yon aksyon itil ak/oswa verifikasyon limite. 0 pwen: pa gen aksyon ki gen rapò oswa repons lan ankouraje fòse/ekskli."
    },
    {
      "id": "NS1-V2-12",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Gwoup ou a gen pou prezante yon afich nan fen semèn nan. Yon manm pa fè pati travay li te dakò fè, epi lòt manm yo kòmanse fache. Dekri kijan ou ta pale ak gwoup la, ki etap nou ta pran pou fini afich la, epi kijan nou ta pataje travay la yon fason ki jis. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Repons solid la pwopoze pale san joure, klarifye sa ki rete ak poukisa travay la pa fèt, redivize etap yo dapre tan/kapasite, fikse dat limit ak tcheke pwogrè.",
      "rubric": "2 pwen: kominikasyon respè, plan konkrè ak ekitab, ak swivi. 1 pwen: gen omwen yon eleman itil men plan an enkonplè. 0 pwen: repons lan pa adrese sitiyasyon an oswa ankouraje pinisyon/joure."
    },
    {
      "id": "NS1-V2-13",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Nan lakou lekòl la, ou jwenn yon ti bous ki gen lajan ak yon kat idantite. Pa gen moun ki toupre, epi yon zanmi di pou nou kenbe lajan an. Di sa ou ta fè an premye, kijan ou ta remèt bous la bay moun ki responsab la, epi poukisa etap sa yo pwoteje pwopriyetè a. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Bay yon granmoun/pèsonèl lekòl ou fè konfyans, pa pran ni gaye enfòmasyon pèsonèl yo, epi fè remiz la yon fason ki pèmèt yo kontakte pwopriyetè a.",
      "rubric": "2 pwen: remèt li bay responsab, pwoteje lajan/done, epi bay rezon ki konekte ak dwa pwopriyetè a. 1 pwen: entansyon pou remèt men detay oswa rezon limite. 0 pwen: pwopoze kenbe lajan an oswa ekspoze enfòmasyon yo."
    },
    {
      "id": "NS1-V2-14",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Apre gwo lapli, gen fatra nan yon ti kanal toupre katye a, epi dlo a ap koule pi dousman. Kèk timoun vle netwaye kanal la pou kont yo menm si dlo a ap monte. Pwopoze yon fason ki pi an sekirite pou kominote a aji, epi esplike kijan nou ka konnen si aksyon an amelyore sitiyasyon an. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Pa antre nan dlo/kanal danjere; avèti granmoun oswa sèvis lokal, òganize netwayaj sèlman lè li an sekirite ak ekipman apwopriye, epi obsève koule/dlo ak fatra anvan-apre.",
      "rubric": "2 pwen: idantifye danje a, pwopoze aksyon responsab/sekirite, epi endike mezi anvan-apre. 1 pwen: aksyon rezonab men manke sekirite oswa verifikasyon. 0 pwen: ankouraje timoun antre nan dlo a san pwoteksyon."
    },
    {
      "id": "NS1-V2-15",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Klas la gen yon sèl òdinatè pou plizyè gwoup ki bezwen fè rechèch. Gen gwoup ki vle kenbe òdinatè a tout jounen an. Pwopoze yon règ pou tout moun jwenn aksè, esplike kijan nou ta jere reta oswa pwoblèm teknik, epi di ki enfòmasyon ki montre règ la jis. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yon orè egal oswa selon bezwen ak tan defini, lis itilizasyon, règ pou reta/pann, ak revizyon pou wè si chak gwoup jwenn tan apwopriye.",
      "rubric": "2 pwen: règ klè ak ekitab, plan pou eksepsyon, epi kritè pou verifye jistis. 1 pwen: gen yon règ men li vag oswa pa gen swivi. 0 pwen: bay yon sèl gwoup aksè san rezon."
    },
    {
      "id": "NS1-V2-16",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "De elèv pa dakò sou ki liv pou gwoup la li. Youn di liv li chwazi a pi enteresan, lòt la panse liv pa li a pi fasil pou tout moun konprann. Dekri kijan ou ta ede yo tande youn lòt, konpare de chwa yo ak bezwen klas la, epi rive nan yon desizyon san imilye pèsonn. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Koute rezon chak moun, konpare longè/lang/sijè ak kapasite ak objektif klas la, vote oswa teste yon echantiyon, epi bay lòt liv la yon chans pita.",
      "rubric": "2 pwen: pwosedi respè, kritè ki gen rapò ak klas la, ak desizyon enklizif. 1 pwen: pwopoze koute oswa yon kritè men pa yon pwosesis konplè. 0 pwen: chwazi pa fòs oswa joure youn nan elèv yo."
    },
    {
      "id": "NS1-V2-17",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon kamarad pataje nan yon gwoup mesaj yon foto yon lòt elèv ki parèt jennen, san li pa mande pèmisyon. Gen moun k ap ri epi yo mande pou ou voye foto a pi lwen. Di kijan ou ta reponn nan moman an, ki sipò ou ta chèche, epi kijan ou ta ede limite domaj la. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Pa voye foto a pi lwen, mande pou sispann/efase l avèk respè, rapòte bay granmoun lekòl la oswa moun ki ka ede, epi sipòte elèv ki nan foto a.",
      "rubric": "2 pwen: pa gaye imaj la, aksyon pou kanpe/rapòte epi sipòte moun nan. 1 pwen: youn oswa de eleman itil men pa konplè. 0 pwen: ankouraje pataj oswa mokri."
    },
    {
      "id": "NS1-V2-18",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Lekòl la mande lide sou kijan pou fè lakou a pi agreyab. Gen elèv ki renmen espò, gen lòt ki vle yon kote trankil, epi espas la pa ase pou tout bagay. Dekri kijan ou ta kolekte opinyon, chwazi priyorite yo, epi evalye si aranjman an sèvi diferan gwoup elèv. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Sondaj/reyinyon ki bay tout gwoup vwa, kritè tankou itilizasyon ak sekirite, aranjman pataje oswa wotasyon, epi obsève/mande fidbak apre.",
      "rubric": "2 pwen: metòd inklizif, desizyon ki sèvi plizyè bezwen, ak evalyasyon. 1 pwen: kèk ide men manke yon eleman. 0 pwen: inyore youn oswa plis gwoup san konsiderasyon."
    },
    {
      "id": "NS1-V2-19",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon elèv souvan rive an reta paske li dwe mache lwen pou rive lekòl, men kèk kamarad di li pa pran lekòl oserye. Imajine ou responsab nan yon gwoup klas. Eksplike kijan ou ta separe sa nou konnen ak sa n ap sipoze, kijan ou ta pale ak elèv la, epi ki solisyon pratik nou ta ka chèche ansanm. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Evite jijman, mande sou obstak la an prive avèk respè, konsilte pwofesè/granmòn si sa nesesè, epi chèche solisyon reyalis tankou plan pou materyèl/travay oswa sipò transpò.",
      "rubric": "2 pwen: distenge reyalite ak sipozisyon, kominikasyon san akizasyon, ak solisyon kolaboratif. 1 pwen: gen omwen youn nan eleman sa yo. 0 pwen: blame oswa imilye elèv la."
    },
    {
      "id": "NS1-V2-20",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Klas la vle fè yon aktivite pou ranmase liv pou timoun, men kèk fanmi pa gen liv anplis pou bay. Pwopoze fason aktivite a ka rete akeyan pou tout moun, dekri lòt fason elèv yo ka ede, epi esplike kijan nou ta distribye liv yo selon bezwen. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Patisipasyon pa dwe depann de don; volontè ka klase/oswa afiche liv, mande bezwen, distribye san wont ak règleman transparan.",
      "rubric": "2 pwen: evite presyon finansye, ofri lòt kontribisyon, epi gen distribisyon jis/diyite. 1 pwen: kèk lide enklizif men plan limite. 0 pwen: fè timoun santi yo oblije bay oswa klase yo piblikman."
    },
    {
      "id": "NS1-V2-21",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Nan mitan yon travay, yon manm gwoup la fè erè nan kalkil la epi tout moun remake sa. Li vin wont e li pa vle kontinye. Dekri kijan ou ta ede gwoup la verifye kalkil la san akize pèsonn, ankouraje manm nan retounen patisipe, epi aprann nan erè a. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Tcheke etap yo ansanm, rekonèt erè kòm yon pati nan aprantisaj, kite manm nan chwazi yon wòl epi korije kalkil la avèk prèv.",
      "rubric": "2 pwen: verifikasyon metòd, repons ki pa imilyan, ak enklizyon nan koreksyon an. 1 pwen: youn oswa de aspè prezan. 0 pwen: mete tout fot la sou moun nan oswa eskli l."
    },
    {
      "id": "NS1-V2-22",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Nan yon klas, elèv yo vle sèvi ak dlo pou lave bwòs penti, men gen yon tiyo ki koule epi dlo nan zòn nan ra. Pwopoze yon fason pou fini aktivite atistik la pandan n ap ekonomize dlo, epi dekri kijan ou ta verifye si gwoup la te itilize mwens dlo san li pa neglije ijyèn. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Ranje oswa rapòte tiyo a, itilize resipyan/ti kantite dlo epi netwaye san pataje dlo sal an fason danjere; konpare kantite resipyan oswa itilizasyon an.",
      "rubric": "2 pwen: solisyon pratik, konsiderasyon ijyèn, ak mezi ekonomi. 1 pwen: solisyon itil men manke youn nan aspè yo. 0 pwen: gaspiyaj oswa neglijans sekirite/ijyèn."
    },
    {
      "id": "NS1-V2-23",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "De mesaj diferan ap sikile sou lè yon reyinyon paran-pwofesè ap fèt: youn di madi a 2:00, lòt la di mèkredi a 2:00. Ou bezwen enfòme fanmi yo men ou pa sèten kiyès ki kòrèk. Dekri kijan ou ta verifye enfòmasyon an, kijan ou ta evite gaye erè a, epi ki detay ou ta mete nan mesaj final la. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Tcheke sous ofisyèl tankou lekòl la/pwofesè a, pa voye lè a jiskaske konfime, epi mete dat konplè, lè, kote ak kontak pou kestyon.",
      "rubric": "2 pwen: verifye nan sous otorize, pa pwopaje rimè, epi bay detay klè apre konfimasyon. 1 pwen: verifye men lòt detay manke. 0 pwen: chwazi youn san verifikasyon."
    },
    {
      "id": "NS1-V2-24",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon kamarad ki gen difikilte pou li mande pou ou ede l pandan rès klas la ap tann. Ou gen pwòp travay pa w tou. Eksplike kijan ou ta ofri èd ki itil san fè travay la nan plas li, kijan ou ta jere tan gwoup la, epi kilè ou ta mande pwofesè a pou sipò. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Poze kesyon pou konprann kote li bloke, bay endis/oswa li enstriksyon ansanm san bay repons la, fikse tan kout epi mande pwofesè a si bezwen an depase èd kamarad.",
      "rubric": "2 pwen: èd ankouraje aprantisaj, jesyon tan, ak bon lè pou chèche sipò. 1 pwen: èd itil men manke limit oswa swivi. 0 pwen: fè travay la nèt pou li oswa pase l nan rizib."
    },
    {
      "id": "NS1-V2-25",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Kèk elèv remake gen dlo ki rete nan yon kwen lakou a apre lapli, epi moustik ka devlope la. Gen moun ki vle vide yon pwodui chimik yo jwenn lakay yo nan dlo a. Pwopoze etap ki pi responsab pou diminye dlo k ap rete a, di kiyès ki dwe ede, epi eksplike kijan nou ta tcheke si pwoblèm nan retounen. Bay repons ou an 3–5 fraz epi bay rezon ki soutni desizyon ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Pa itilize pwodui san otorizasyon; avèti responsab/granmoun, retire oswa fè dlo a koule sèlman si sa an sekirite, epi verifye zòn nan regilyèman apre lapli.",
      "rubric": "2 pwen: evite pwodui danjere, aksyon an sekirite ak sipò responsab, epi swivi. 1 pwen: gen aksyon men san sekirite oswa plan swivi. 0 pwen: konseye vide pwodui chimik san konsèy."
    },
    {
      "id": "NS1-V2-26",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Pou yon aktivite lekòl, 4 gwoup gen 18 elèv chak. Chak elèv bezwen 2 fèy papye, epi papye vann an pake 25 fèy. Konbyen fèy minimòm aktivite a bezwen, konbyen pake pou achte, epi konbyen fèy k ap rete? Montre etap kalkil yo.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "4 × 18 = 72 elèv; 72 × 2 = 144 fèy. 144 ÷ 25 = 5 rès 19, donk bezwen 6 pake = 150 fèy; 150 − 144 = 6 fèy rete.",
      "rubric": "2 pwen: jwenn 144 fèy, 6 pake ak 6 fèy rès avèk metòd kòrèk. 1 pwen: metòd an pati kòrèk men youn nan rezilta yo pa kòrèk. 0 pwen: kalkil pa montre konpreyansyon."
    },
    {
      "id": "NS1-V2-27",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon klib ranmase 1,250 goud. Li depanse 375 goud pou bwason epi 280 goud pou kaye. Rès la pataje egalman nan 5 ekip pou achte materyèl. Konbyen goud chak ekip resevwa? Montre soustraksyon ak divizyon an.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Depans: 375 + 280 = 655. Rès: 1,250 − 655 = 595. Chak ekip: 595 ÷ 5 = 119 goud.",
      "rubric": "2 pwen: depans 655, rès 595 ak 119 goud pa ekip. 1 pwen: youn oubyen de etap kòrèk men repons final/yon etap pa kòrèk. 0 pwen: pa montre metòd itil."
    },
    {
      "id": "NS1-V2-28",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon jaden rektangilè lekòl la mezire 12 m longè ak 8 m lajè. Yo vle mete yon ti kloti otou tout jaden an, men yo kite yon ouvèti 2 m pou antre. Konbyen mèt kloti yo bezwen? Si yon woulo gen 10 m kloti, konbyen woulo antye yo dwe achte? Montre etap yo.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Perimèt = 2 × (12 + 8) = 40 m. Retire ouvèti 2 m: bezwen 38 m. 38 ÷ 10 = 3.8, donk 4 woulo antye.",
      "rubric": "2 pwen: jwenn 40 m perimèt, 38 m kloti ak 4 woulo. 1 pwen: etap yo an pati kòrèk. 0 pwen: kalkil la pa adrese perimèt ak ouvèti a."
    },
    {
      "id": "NS1-V2-29",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon klas ap prepare ji pou 30 elèv. Yon resèt pou 5 elèv bezwen 2 lit ji konsantre ak 3 lit dlo. Klas la ap sèvi chak elèv yon vè 200 mililit. Konbyen lit melanj resèt la bay pou 30 elèv, konbyen lit yo bezwen an total, epi èske kantite a sifi? Montre kalkil ou.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Resèt la bay 2 + 3 = 5 L pou 5 elèv. Pou 30 elèv, miltipliye pa 6: 30 L melanj. Bezwen: 30 × 200 mL = 6,000 mL = 6 L. 30 L sifi (li bay 1 L pa elèv si tout melanj lan sèvi; kantite ki nesesè a se 6 L).",
      "rubric": "2 pwen: remake resèt la miltipliye pa 6 bay 30 L, kalkile 6 L bezwen, epi di li sifi. 1 pwen: etap yo an pati kòrèk. 0 pwen: pa gen kalkil valab."
    },
    {
      "id": "NS1-V2-30",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon elèv abitye mache 1.5 km chak sans ant lakay li ak lekòl, kidonk yon vwayaj nòmal ale-retou se 3 km. Pandan premye 4 jou yon semèn, li anrejistre 11 km an total paske yon jou li te pran yon chemen ki pi kout. Si objektif total li pou 5 jou se 15 km, konbyen li bezwen mache nan senkyèm jou pou rive egzakteman nan objektif la, epi konbyen sa depase distans nòmal li nan yon jou? Montre etap kalkil yo.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yon jounen nòmal ale-retou se 1.5 + 1.5 = 3 km. Pou rive nan 15 km apre 11 km, li bezwen 15 − 11 = 4 km nan senkyèm jou a; sa se 4 − 3 = 1 km anplis pase distans nòmal la.",
      "rubric": "2 pwen: 1 pou 15 − 11 = 4 km; 1 pou konpare 4 km ak 3 km nòmal epi jwenn 1 km anplis. Pwen pasyèl pou kalkil ki kòrèk yo."
    },
    {
      "id": "NS1-V2-31",
      "subject": "Anglè",
      "language": "en",
      "type": "short",
      "prompt": "Read: ‘Mila put her seedling near the window. Each morning she checked the soil. When it felt dry, she watered it. After two weeks, a new leaf appeared.’ Why did Mila water the seedling?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "She watered it when the soil felt dry.",
      "rubric": "1 point for stating that the soil was dry; 0 otherwise."
    },
    {
      "id": "NS1-V2-32",
      "subject": "Anglè",
      "language": "en",
      "type": "short",
      "prompt": "Choose the best word to complete the sentence: ‘The library was closed, ___ we returned the books the next morning.’",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "so",
      "rubric": "1 point for ‘so’; 0 otherwise."
    },
    {
      "id": "NS1-V2-33",
      "subject": "Anglè",
      "language": "en",
      "type": "short",
      "prompt": "Read: ‘At the market, Tom compared two bags of oranges. One bag had six oranges for 120 gourdes; the other had four for 100 gourdes. He wanted the lower price per orange.’ Which bag should Tom choose?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "The bag with six oranges for 120 gourdes (20 gourdes per orange versus 25).",
      "rubric": "1 point for choosing the six-orange bag; 0 otherwise."
    },
    {
      "id": "NS1-V2-34",
      "subject": "Panyòl",
      "language": "es",
      "type": "short",
      "prompt": "Lee: ‘Lucía llegó a la escuela temprano. Vio que el salón estaba cerrado, así que esperó con su amiga bajo un árbol. Cuando llegó la maestra, las dos entraron.’ ¿Por qué esperó Lucía afuera?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Porque el salón estaba cerrado.",
      "rubric": "1 punto por indicar que el salón estaba cerrado; 0 en caso contrario."
    },
    {
      "id": "NS1-V2-35",
      "subject": "Panyòl",
      "language": "es",
      "type": "short",
      "prompt": "Completa la frase con la palabra adecuada: ‘Tengo dos lápices, pero mi hermana ___ tiene tres.’",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "también",
      "rubric": "1 punto por ‘también’; 0 en caso contrario."
    },
    {
      "id": "NS1-V2-36",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Noe a, ki mwayen Noe te bati pou li ak fanmi li te ka rete pandan gwo inondasyon an?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yon lach (bwat/bato Noe a).",
      "rubric": "1 pwen si repons lan se lach Noe a; sinon 0."
    },
    {
      "id": "NS1-V2-37",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa David ak Golyat la, ki zouti David te sèvi pou voye wòch la?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yon fistibal.",
      "rubric": "1 pwen si repons lan se fistibal; sinon 0."
    },
    {
      "id": "NS1-V2-38",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan parabòl bon Samariten an, ki kalite aksyon vwayajè a te fè pou moun ki te blese a?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Li te ede l/pran swen li (li te trete blesi li epi òganize swen).",
      "rubric": "1 pwen pou yon aksyon klè ki montre li ede oswa pran swen moun nan; sinon 0."
    },
    {
      "id": "NS1-V2-39",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Moyiz la, ki lanmè pèp Izrayèl la travèse pandan y ap kite peyi Lejip?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Lanmè Wouj la (Lanmè Wouj).",
      "rubric": "1 pwen si repons lan se Lanmè Wouj; sinon 0."
    },
    {
      "id": "NS1-V2-40",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa nesans Jezi a, nan ki vil Jezi te fèt dapre istwa biblik la?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Betleyèm.",
      "rubric": "1 pwen si repons lan se Betleyèm; sinon 0."
    },
    {
      "id": "NS1-V2-41",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Dapre istwa kreyasyon an nan Jenèz, ki jou Bondye te repoze apre travay kreyasyon an?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Setyèm jou a.",
      "rubric": "1 pwen si repons lan se setyèm jou; sinon 0."
    },
    {
      "id": "NS1-V2-42",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Jonas la, ki kalite gwo bèt lanmè ki te vale Jonas?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yon gwo pwason (tèks la di gwo pwason; tradisyon popilè konn di balèn).",
      "rubric": "1 pwen pou ‘gwo pwason’ oswa repons balèn; sinon 0."
    },
    {
      "id": "NS1-V2-43",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa premye Pak la, ki manje Jezi te pataje ak disip li yo pandan dènye soupe a? Bay yon egzanp nan manje a.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Pen oswa diven.",
      "rubric": "1 pwen pou pen oswa diven; sinon 0."
    },
    {
      "id": "NS1-V2-44",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Danyèl la, nan ki kote yo te mete Danyèl lè li te kontinye priye malgre lòd wa a?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Nan twou lyon yo.",
      "rubric": "1 pwen si repons lan se twou lyon yo; sinon 0."
    },
    {
      "id": "NS1-V2-45",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa egzòd la, ki lidè ki te mennen Izrayelit yo soti Lejip?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Moyiz.",
      "rubric": "1 pwen si repons lan se Moyiz; sinon 0."
    },
    {
      "id": "NS1-V2-46",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Nan fraz ‘Timoun yo pote dlo a’, ki mo ki montre aksyon an?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "pote",
      "rubric": "1 pwen si repons lan se ‘pote’; sinon 0."
    },
    {
      "id": "NS1-V2-47",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Ekri opoze mo ‘cho’ a nan fraz sa a: ‘Dlo a pa cho; li ___’.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "frèt",
      "rubric": "1 pwen si repons lan se ‘frèt’; sinon 0."
    },
    {
      "id": "NS1-V2-48",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Nan fraz ‘Nou pral vizite granmè demen’, ki mo ki montre ki lè vizit la ap fèt?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "demen",
      "rubric": "1 pwen si repons lan se ‘demen’; sinon 0."
    },
    {
      "id": "NS1-V2-49",
      "subject": "Franse",
      "language": "fr",
      "type": "short",
      "prompt": "Complète avec le mot qui convient : ‘Nous ___ à l'école chaque matin.’",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "allons",
      "rubric": "1 point pour ‘allons’; 0 sinon."
    },
    {
      "id": "NS1-V2-50",
      "subject": "Franse",
      "language": "fr",
      "type": "short",
      "prompt": "Lis : ‘Paul a pris son parapluie parce que le ciel était gris et qu'il pleuvait.’ Pourquoi Paul a-t-il pris son parapluie ?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Parce qu'il pleuvait (ou parce que le ciel était gris et qu'il pleuvait).",
      "rubric": "1 point pour indiquer qu'il pleuvait; 0 sinon."
    }
  ],
  "NS2": [
    {
      "id": "NS2-V2-01",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Pou aktivite lekti a, Nadège te rive an premye, men pwofesè a te mande chak elèv pran yon liv anvan yo chita. Junior te rive apre Nadège, li te pran liv la anvan li chita, epi li te chita anvan Nadège. Ki deklarasyon ki dwe vre?",
      "choices": [
        "Nadège te chita anvan Junior.",
        "Junior te chita anvan Nadège.",
        "Junior te rive anvan Nadège.",
        "Nadège pa t pran liv."
      ],
      "correctIndex": 1,
      "answerGuide": "Junior te chita anvan Nadège, dapre dènye enfòmasyon an.",
      "rubric": "1 pwen pou chwa B; 0 pou nenpòt lòt repons."
    },
    {
      "id": "NS2-V2-02",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon bis lekòl fè twa arè. Nan premye arè a, 8 elèv desann epi 5 monte. Nan dezyèm nan, 3 elèv desann epi 7 monte. Nan twazyèm nan, 6 elèv desann; pèsonn pa monte. Si bis la te gen 24 elèv anvan premye arè a, konbyen elèv ki rete ladan l apre twazyèm arè a?",
      "choices": [
        "19",
        "21",
        "27",
        "29"
      ],
      "correctIndex": 0,
      "answerGuide": "24 - 8 + 5 - 3 + 7 - 6 = 19 elèv.",
      "rubric": "1 pwen pou chwa A; 0 pou nenpòt lòt repons."
    },
    {
      "id": "NS2-V2-03",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Pou tout ekip, bibliyotèk la dwe vizite anvan jaden an. Ekip Solèy la dwe kòmanse nan lakou a, epi li pa dwe pase nan bibliyotèk la an premye. Ki lòd ki respekte kondisyon sa yo?",
      "choices": [
        "Lakou, bibliyotèk, jaden",
        "Bibliyotèk, lakou, jaden",
        "Lakou, jaden, bibliyotèk",
        "Jaden, bibliyotèk, lakou"
      ],
      "correctIndex": 0,
      "answerGuide": "Lakou, bibliyotèk, jaden respekte kòmansman nan lakou a, epi se sèl aranjman ki kite bibliyotèk anvan jaden san kòmanse nan bibliyotèk la.",
      "rubric": "1 pwen pou chwa A; 0 pou nenpòt lòt repons."
    },
    {
      "id": "NS2-V2-04",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon klas, tout elèv ki prete yon liv dwe siyen rejis la. Toma prete yon liv, epi non li parèt nan rejis la. Ki konklizyon ki pi solid dapre enfòmasyon sa yo?",
      "choices": [
        "Tout moun ki siyen rejis la te prete yon liv.",
        "Toma te siyen rejis la paske li te prete yon liv.",
        "Toma te prete plis pase yon liv.",
        "Pa gen lòt elèv ki te prete liv."
      ],
      "correctIndex": 1,
      "answerGuide": "Règ la di tout moun ki prete yon liv dwe siyen; Toma te prete youn, kidonk li dwe siyen.",
      "rubric": "1 pwen pou chwa B; 0 pou nenpòt lòt repons."
    },
    {
      "id": "NS2-V2-05",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Mika ap òganize dosye yo nan yon etajè. Dosye wouj la dwe sou bò gòch dosye ble a. Dosye vèt la dwe adwat dosye ble a. Ki aranjman ki mache, depi goch pou adwat?",
      "choices": [
        "Ble, wouj, vèt",
        "Vèt, ble, wouj",
        "Wouj, ble, vèt",
        "Wouj, vèt, ble"
      ],
      "correctIndex": 2,
      "answerGuide": "Wouj, ble, vèt mete wouj agoch ble epi vèt adwat ble.",
      "rubric": "1 pwen pou chwa C; 0 pou nenpòt lòt repons."
    },
    {
      "id": "NS2-V2-06",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Lekòl la te kòmande 6 bwat kreyon. Chak bwat gen 12 kreyon. Yo distribye 5 kreyon bay chak nan 10 gwoup, epi yo mete tout sa ki rete nan depo a. Konbyen kreyon ki rete pou depo a?",
      "choices": [
        "12",
        "22",
        "62",
        "72"
      ],
      "correctIndex": 1,
      "answerGuide": "6 × 12 = 72; 10 × 5 = 50 distribye; 72 - 50 = 22. Correct answer should be 22, option B.",
      "rubric": "1 pwen pou chwa B; 0 pou nenpòt lòt repons."
    },
    {
      "id": "NS2-V2-07",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon jwèt, chak ekip dwe jwenn twa endis. Premye endis la di bwat la pa nan sal klas la. Dezyèm nan di li nan youn nan bibliyotèk oswa nan depo a. Twazyèm nan di li pa nan depo a. Ki kote ekip la dwe chèche?",
      "choices": [
        "Nan sal klas la",
        "Nan bibliyotèk la",
        "Nan depo a",
        "Nan lakou a sèlman"
      ],
      "correctIndex": 1,
      "answerGuide": "Li pa nan klas la; li swa nan bibliyotèk oswa depo; li pa nan depo a, kidonk li nan bibliyotèk.",
      "rubric": "1 pwen pou chwa B; 0 pou nenpòt lòt repons."
    },
    {
      "id": "NS2-V2-08",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon pwofesè klase travay yo dapre dat limit. Travay A dwe remèt anvan travay B. Travay C dwe remèt apre B. Travay D dwe remèt anvan A. Ki travay ki dwe vini an premye?",
      "choices": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctIndex": 3,
      "answerGuide": "Lòd la se D anvan A, A anvan B, B anvan C; kidonk D vini an premye.",
      "rubric": "1 pwen pou chwa D; 0 pou nenpòt lòt repons."
    },
    {
      "id": "NS2-V2-09",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Pou yon ekspozisyon, chak tab dwe gen 4 chèz. Gen 7 tab, men youn ladan yo sèvi kòm tab materyèl epi li pa bezwen chèz. Konbyen chèz ki nesesè pou lòt tab yo?",
      "choices": [
        "20",
        "24",
        "28",
        "32"
      ],
      "correctIndex": 1,
      "answerGuide": "6 tab pou elèv yo × 4 chèz = 24 chèz.",
      "rubric": "1 pwen pou chwa B; 0 pou nenpòt lòt repons."
    },
    {
      "id": "NS2-V2-10",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon gwoup dwe rive nan sant kominotè a anvan 10:00. Mache a pran 25 minit. Anvan yo mache, yo bezwen pase 10 minit nan lekòl la epi 15 minit nan estasyon dlo a. Si yo kite lekòl la a 9:00 epi yo rive estasyon an a 9:10, èske yo ap rive alè, epi konbyen minit ki rete?",
      "choices": [
        "Wi, 10 minit rete.",
        "Wi, 5 minit rete.",
        "Non, yo rive 5 minit anreta.",
        "Non, yo rive 10 minit anreta."
      ],
      "correctIndex": 0,
      "answerGuide": "9:00 + 10 + 15 + 25 = 9:50, kidonk 10 minit anvan 10:00.",
      "rubric": "1 pwen pou chwa A; 0 pou nenpòt lòt repons."
    },
    {
      "id": "NS2-V2-11",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Nan bibliyotèk lekòl la, elèv yo remake liv istwa yo gaye epi liv matematik yo rete byen ranje. Gen yon sèl etajè ki gen etikèt ki tonbe; twa elèv te pase ladan l pou prepare yon ekspozisyon, men youn sèlman te responsab ranje liv yo. Eksplike kijan ou ta chèche konnen ki sa ki lakòz dezòd la san akize pèsonn twò vit. Bay omwen twa etap konkrè, sèvi ak enfòmasyon ki disponib yo, epi di ki prèv ki ta ede verifye konklizyon ou. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Repons solid la pwopoze ankèt jis: tcheke orè ak responsablite, poze kesyon ouvè separeman, egzamine etikèt/etajè ak dosye, konpare prèv; pa sipoze youn koupab san prèv.",
      "rubric": "2 pwen: bay omwen 3 etap ki lojik e san prejije, sèvi ak plizyè detay, epi site prèv pou verifye. 1 pwen: kèk etap itil men prèv oswa lojik limite. 0: pa reponn oswa akizasyon san baz."
    },
    {
      "id": "NS2-V2-12",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Gwoup ou a gen 40 minit pou prepare yon ti prezantasyon. De manm vle fè rechèch anvan yo ekri; yon lòt vle kòmanse ekri touswit. Gen yon liv referans pou tout moun, epi chak manm dwe gen yon wòl. Pwopoze yon plan travay ki respekte tan an, itilize liv la san konfli, bay tout moun responsablite, epi kite tan pou verifye prezantasyon an. Eksplike poukisa plan an ka mache. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Plan posib: divize 40 minit nan etap, pataje liv la oswa fè rechèch youn apre lòt pandan lòt moun pran nòt/òganize, bay wòl (rechèch, ekriti, prezantasyon/verifye), rezève tan final pou koreksyon.",
      "rubric": "2 pwen: plan reyalizab ki gen tan, itilizasyon liv san konfli, wòl pou tout moun ak verifikasyon. 1 pwen: plan pasyèl oswa youn nan eleman yo manke. 0: pa gen plan ki reponn sitiyasyon an."
    },
    {
      "id": "NS2-V2-13",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Apre gwo lapli, lakou lekòl la gen dlo ki rete nan yon kwen. Elèv yo bezwen itilize lakou a pou rekreyasyon, men dlo a ka fè yo glise. Gen bokit, bale, epi yon granmoun ki responsab lakou a disponib; pa gen ponp. Bay yon repons 3–5 fraz ki esplike sa gwoup ou a ta dwe fè an premye, kijan pou kenbe elèv yo an sekirite, epi kijan pou diminye pwoblèm dlo a. Mete yon rezon pou chak etap enpòtan.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Fèmen/evite zòn glise a epi avèti granmoun lan; granmoun evalye si li an sekirite. Itilize bale/bokit sèlman sou direksyon granmoun lan, epi chèche kote dlo ka ale; verifye zòn nan anvan ouvèti.",
      "rubric": "2 pwen: 3–5 fraz, sekirite an premye, aksyon pratik ki sèvi ak resous yo ak rezon klè. 1 pwen: repons rezonab men pa konplè oswa san eksplikasyon. 0: manke repons aplikab."
    },
    {
      "id": "NS2-V2-14",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Pou jounen lekti a, 24 elèv dwe fòme gwoup. Chak gwoup bezwen omwen 4 elèv, men omwen youn nan gwoup yo dwe gen 5 elèv paske gen yon elèv ki bezwen yon patnè lekti. Gen 6 liv, epi chak gwoup bezwen yon liv. Eksplike yon aranjman posib pou gwoup yo ak liv yo. Montre kijan aranjman an respekte kantite elèv, minimòm gwoup la ak kantite liv. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Egzanp: 5 gwoup, gwosè 5, 5, 5, 5, 4 (total 24) epi bay 5 liv, youn pou chak gwoup; sizyèm liv la rete an rezèv.",
      "rubric": "2 pwen: aranjman ki totalize 24, chak gwoup omwen 4, gen omwen yon gwoup 5+, epi liv ase; kalkil/verifikasyon klè. 1 pwen: aranjman prèske kòrèk ak yon sèl erè minè. 0: pa bay solisyon valab."
    },
    {
      "id": "NS2-V2-15",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Nan yon pwojè, ekip ou a jwenn de sous enfòmasyon ki pa dakò sou dat yon evènman. Premye sous la se yon afich san dat piblikasyon; dezyèm nan se yon jounal lekòl ki gen dat ak non moun ki ekri li. Yon kamarad vle chwazi repons ki pi fasil la. Eksplike kijan nou ka konpare sous yo epi pran yon desizyon serye. Bay omwen de kritè pou evalye sous yo ak yon fason pou jwenn plis prèv. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Konpare dat piblikasyon, otè/responsablite, pwoksimite ak evènman, tras verifikasyon; chèche rejis lekòl, yon dezyèm sous endepandan oswa mande moun ki te òganize a.",
      "rubric": "2 pwen: omwen 2 kritè kredibilite ak yon metòd pratik pou jwenn prèv anplis, rezònman ekilibre. 1 pwen: kritè/oswa verifikasyon an vag. 0: chwazi san rezon oswa pa reponn."
    },
    {
      "id": "NS2-V2-16",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Twa klas pataje yon ti jaden lekòl. Klas A gen aksè lendi ak jedi; klas B gen aksè madi ak vandredi; klas C gen aksè mèkredi. Apre yon semèn, kèk plant nan yon bò jaden an parèt sèk, men lòt yo anfòm. Ekri 3–5 fraz pou pwopoze yon fason pou idantifye rezon an epi òganize swen plant yo pou pwochen semèn nan. Sèvi ak orè a epi site omwen yon bagay pou obsève oswa anrejistre.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Konpare kondisyon ak jou swen yo, note kantite dlo, plant/bò jaden, tan/solèy; fè klas yo swiv plan wouze ekilibre epi anrejistre sa yo fè pou idantifye modèl.",
      "rubric": "2 pwen: sèvi kòrèkteman ak orè a, pwopoze obsèvasyon/rekòd ak plan swen koòdone. 1 pwen: bon lide men inyore orè oswa pa gen done. 0: pa reponn kesyon an."
    },
    {
      "id": "NS2-V2-17",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon elèv remake yon nouvo kamarad chita pou kont li pandan de rekreyasyon. Li pa konnen si kamarad la pito rete pou kont li oswa si li ta renmen patisipe. Eksplike yon fason respèktab pou ofri èd san fòse li, epi bay yon dezyèm aksyon si premye a pa mache. Repons lan dwe montre kijan pou koute repons kamarad la epi kijan pou chèche sipò yon granmoun si gen yon pwoblèm sekirite. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Apwoche janti, mande si li ta renmen rantre nan aktivite, respekte non/limit li, ofri yon lòt opsyon pita; pale ak granmoun si gen siy danje oswa bezwen sipò.",
      "rubric": "2 pwen: respekte chwa, bay envitasyon san presyon, etap swivi ak mezi sekirite. 1 pwen: janti men pa respekte limit oswa pa gen plan swivi. 0: sijere fòse/deranje oswa pa reponn."
    },
    {
      "id": "NS2-V2-18",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Konsèy elèv la gen 30 minit pou chwazi yon aktivite pou fèt kominote a. Gen twa lide: jwèt ekip ki bezwen gwo espas, lekti pwezi ki ka fèt nan yon sal, ak ekspozisyon atizay ki mande tab. Sal la disponib, men previzyon an anonse lapli; gen sèlman de volontè pou prepare. Pwopoze yon metòd pou konpare twa lide yo epi chwazi youn. Site omwen twa kondisyon pou konpare, epi eksplike kijan gwoup la ap rive nan yon desizyon jis nan tan ki rete a. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Konpare pwoteksyon kont lapli, espas/resous/tab, kantite volontè, sekirite ak tan preparasyon; diskite sou kritè yo epi vote oswa rive nan konsansis anvan limit 30 minit.",
      "rubric": "2 pwen: itilize 3+ kondisyon enpòtan, konsidere reyalite resous/lapli, epi bay pwosesis desizyon alè. 1 pwen: konpare kèk kondisyon men pwosesis oswa konklizyon manke. 0: chwazi san baz."
    },
    {
      "id": "NS2-V2-19",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Nan pwojè bibliyotèk la, ekip ou a gen pou chwazi liv pou yon lekti an gwoup. Gen kèk elèv ki vle istwa avanti, lòt yo prefere istwa sou lanati, epi sèlman kèk liv ki disponib. Eksplike nan 3–5 fraz kijan ekip la ka tande tout opinyon yo, chwazi liv ki adapte ak tan ak materyèl ki disponib, epi asire pèsonn pa rete deyò. Bay omwen de kritè objektif pou pran desizyon an.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Repons ka pwopoze sondaj/vòt oswa diskisyon respèktab; konpare enterè gwoup la, longè/nivo liv ak disponiblite; asire tout elèv gen chans patisipe.",
      "rubric": "2 pwen: 3–5 fraz, bay omwen 2 kritè konkrè, pwosesis ki jis epi plan enklizif ki mache ak resous yo. 1 pwen: gen yon pwosesis rezonab men manke kritè oswa enklizyon. 0: pa reponn sitiyasyon an."
    },
    {
      "id": "NS2-V2-20",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Nan yon lakou, gen yon ti chemen ki mennen nan pòt lekòl la. Apre aktivite a, gen papye toupre pòt la, yon bwat fatra ki pa plen nan lòt bout lakou a, epi yon siy ki di pou pa kite fatra nan chemen an. Ekri 3–5 fraz pou pwopoze yon fason pou netwaye zòn nan kounye a epi diminye fatra nan pwochen aktivite a. Mete yon wòl pou volontè yo ak yon chanjman ki fè li pi fasil pou tout moun suiv règ la.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Ranmasaj san danje anba sipèvizyon, mete/deplase yon bwat fatra toupre sòti oswa mete etikèt klè, bay volontè wòl; raple patisipan yo epi tcheke zòn nan.",
      "rubric": "2 pwen: aksyon netwayaj, wòl klè ak prevansyon pratik ki rann règ la fasil; 3–5 fraz. 1 pwen: repons gen sèlman netwayaj oswa prevansyon limite. 0: pa reponn/apwòch danjere."
    },
    {
      "id": "NS2-V2-21",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "De gwoup ap itilize menm sal la apre klas. Gwoup mizik la bezwen 20 minit epi li fini anvan 4:00; gwoup lekti a bezwen 25 minit epi li dwe kòmanse anvan 4:10. Sal la disponib depi 3:30 pou 4:30, epi gen 5 minit ki nesesè pou chanje materyèl ant gwoup yo. Pwopoze yon orè ki satisfè tout kondisyon yo. Montre lè kòmansman ak fen pou chak gwoup, epi verifye poz la. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Egzanp: mizik 3:30–3:50, chanjman 3:50–3:55, lekti 3:55–4:20. Fini mizik anvan 4:00; lekti kòmanse anvan 4:10; poz 5 minit.",
      "rubric": "2 pwen: bay orè ki satisfè dire, lè limit ak 5 minit chanjman; verifikasyon kòrèk. 1 pwen: yon kondisyon rate oswa erè minè. 0: orè pa posib/oswa pa bay."
    },
    {
      "id": "NS2-V2-22",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Lekòl la vle konnen si nouvo orè prete liv la ede elèv retounen liv alè. Yo teste nouvo orè a nan yon sèl klas pandan yon semèn, men yo pa konpare li ak lòt semèn oswa lòt klas. Eksplike poukisa rezilta sa a ka pa sifi pou konkli nouvo orè a toujou mache. Bay de fason konkrè pou fè tès la pi solid, epi di ki enfòmasyon pou kolekte. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yon sèl klas/yon sèl semèn ka pa reprezante lòt elèv oswa kondisyon; konpare plizyè klas/semèn, anvan-apre ak menm definisyon, kolekte kantite liv anreta ak kantite prete.",
      "rubric": "2 pwen: idantifye limit echantiyon/semèn nan, bay 2 amelyorasyon epi presize done ki enpòtan. 1 pwen: konprann limit la men metòd/done pa klè. 0: pa bay evalyasyon serye."
    },
    {
      "id": "NS2-V2-23",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Nan yon ekip, youn nan manm yo fè pi fò travay la paske de lòt manm yo pa t konprann enstriksyon yo. Prezantasyon an dwe pare demen. Bay yon plan 3–5 fraz pou redistribye travay ki rete a san blame pèsonn, verifye tout moun konprann sa pou yo fè, epi asire travay la fini alè. Mete yon fason pou ekip la tcheke pwogrè.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Klarifye objektif yo ansanm, divize travay an pati ak responsab/dat, mande chak moun repete sa li konprann, ede kote sa nesesè, fè yon tcheke pwogrè anvan limit.",
      "rubric": "2 pwen: plan respèktab ak travay distribye, konfimasyon konpreyansyon, kontwòl pwogrè ak delè. 1 pwen: kèk eleman men pa gen verifikasyon oswa delè. 0: pa reponn oswa akize."
    },
    {
      "id": "NS2-V2-24",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon katye vle mete yon ti espas lekti. Gen yon veranda ki kouvri, yon lakou ki gen plis plas men ki ekspoze ak lapli, epi 12 chèz disponib. Timoun yo bezwen aksè, men granmoun aje nan kominote a dwe kapab antre tou. Eksplike ki kote ou ta chwazi ak kijan ou ta òganize plas la. Site omwen twa faktè—tankou sekirite, move tan, aksè oswa kantite chèz—epi bay yon fason pou tande opinyon moun ki pral itilize espas la. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Chwazi veranda si li aksesib/sifizan; oswa lakou ak mezi kont lapli, men dwe adrese chemen, plas ak sekirite. Konsilte itilizatè yo atravè reyinyon/kout sondaj; aranje 12 chèz ak chemen lib.",
      "rubric": "2 pwen: chwa/plan lojik ki adrese 3+ faktè ak opinyon itilizatè yo. 1 pwen: chwa rezonab men gen yon gwo faktè ki manke. 0: pa bay rezon/plan."
    },
    {
      "id": "NS2-V2-25",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Nan yon aktivite, chak elèv resevwa yon tikè pou chak liv li pote. Amara pote 3 liv epi resevwa 3 tikè; Ben pote 2 liv men li di li resevwa 4 tikè; pwofesè a jwenn 1 tikè siplemantè sou tab la. Eksplike ki verifikasyon ou ta fè anvan anonse kantite tikè chak moun genyen. Montre ki enfòmasyon ki sèten, ki sa ki poko sèten, epi pwopoze yon fason jis pou rezoud diferans lan. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Sèten: règ 1 tikè/liv; Amara 3; Ben rapòte 4 men sa poko verifye; gen tikè siplemantè. Tcheke rejis/distribisyon oswa mande responsab, pa sipoze; korije transparan.",
      "rubric": "2 pwen: separe reyalite ak rapò ki pa verifye, pwopoze verifikasyon jis ak rezolisyon. 1 pwen: idantifye kèk enkoni men verifye ensifizaman. 0: bay akizasyon/total san prèv."
    },
    {
      "id": "NS2-V2-26",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Pou yon aktivite, lekòl la achte 8 pake kaye. Chak pake gen 15 kaye. Yo distribye 3 kaye bay chak nan 32 elèv, epi yo mete rès la egalman nan 4 bwat. Konbyen kaye chak bwat jwenn? Montre etap kalkil yo epi verifye total distribisyon an. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "8×15=120 kaye. 32×3=96 distribye. 120−96=24 rete. 24÷4=6 kaye nan chak bwat. Verifye 96+4×6=120.",
      "rubric": "2 pwen: kalkil ak repons 6 kaye/bwat kòrèk, etap ak verifikasyon. 1 pwen: metòd kòrèk men yon erè aritmetik minè oswa verifikasyon manke. 0: pa gen metòd/repons valab."
    },
    {
      "id": "NS2-V2-27",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon klas ap prepare ji pou 36 elèv. Chak elèv bezwen 250 mL. Ji a vann nan boutèy 1.5 L, epi yo pa ka achte yon pati boutèy. Konbyen boutèy ki nesesè, epi konbyen mililit ki ap rete apre tout elèv yo fin sèvi? Montre konvèsyon inite yo ak kalkil yo. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "36×250=9000 mL = 9 L. 9÷1.5=6 boutèy egzak; rès 0 mL.",
      "rubric": "2 pwen: konvèti/kalkile kòrèkteman, 6 boutèy ak 0 mL rès. 1 pwen: bon metòd ak yon erè minè. 0: repons pa koresponn ak kantite a."
    },
    {
      "id": "NS2-V2-28",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon lakou rektangilè mezire 18 mèt longè ak 12 mèt lajè. Lekòl la vle mete yon riban alantou tout lakou a, men li kite yon ouvèti 3 mèt pou antre. Riban an vann an moso 5 mèt, epi lekòl la achte sèlman moso antye. Konbyen moso riban pou achte, epi konbyen mèt riban ki ap rete? Montre perimèt la, kantite riban ki nesesè a, ak awondi a. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Perimèt=2(18+12)=60 m. Retire ouvèti 3 m: 57 m nesesè. 57÷5=11.4, achte 12 moso=60 m, rete 3 m.",
      "rubric": "2 pwen: jwenn 57 m, awondi anlè a 12 moso epi kalkile 3 m rès, ak etap. 1 pwen: metòd prensipal la bon men yon erè minè/awondi. 0: pa bay solisyon kòrèk."
    },
    {
      "id": "NS2-V2-29",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon elèv fè 4 egzèsis matematik chak jou pandan 5 jou. Apre sa, li fè 6 egzèsis chak jou pandan 3 jou. Chak egzèsis vo 2 pwen, epi li pèdi 5 pwen pou erè li fè nan koreksyon an. Konbyen pwen li genyen apre dediksyon an? Montre kantite egzèsis total la, pwen anvan dediksyon, epi rezilta final la. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "4×5=20 egzèsis; 6×3=18; total 38. 38×2=76 pwen. 76−5=71 pwen.",
      "rubric": "2 pwen: jwenn total 38, 76 anvan dediksyon ak 71 final, etap klè. 1 pwen: metòd an plas men yon erè kalkil. 0: pa gen rezilta/rezònman valab."
    },
    {
      "id": "NS2-V2-30",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Pou achte materyèl, yon klas gen 2,500 goud. Yo achte 6 kaye a 125 goud chak, 4 plim a 75 goud chak, epi yo peye 10% taks sou pri materyèl yo anvan taks la. Konbyen lajan ki rete nan bidjè a apre taks? Montre pri kaye yo, pri plim yo, taks la, ak dediksyon final la. Reponn nan 3–5 fraz.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Kaye: 6×125=750 G; plim: 4×75=300 G; subtotal 1050 G; taks 105 G; total 1155 G; rete 2500−1155=1345 G.",
      "rubric": "2 pwen: tout etap kòrèk epi repons 1,345 goud. 1 pwen: metòd kòrèk ak yon erè minè nan pousantaj/kalkil. 0: pa kalkile taks la oswa repons pa valab."
    },
    {
      "id": "NS2-V2-31",
      "subject": "Anglè",
      "language": "en",
      "type": "short",
      "prompt": "Read the notice: “The reading club meets on Tuesday and Thursday. Members must return borrowed books before joining the next meeting. This Thursday, the club will meet in Room 4 instead of the library.” Where will the club meet this Thursday?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Room 4.",
      "rubric": "1 point for “Room 4” or an equivalent clear answer; 0 otherwise."
    },
    {
      "id": "NS2-V2-32",
      "subject": "Anglè",
      "language": "en",
      "type": "short",
      "prompt": "Maya has 12 oranges. She gives 3 to her neighbor and uses 4 to make juice. How many oranges does she have left? Write the number and one short sentence explaining it.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "5 oranges; 12 − 3 − 4 = 5.",
      "rubric": "1 point for the definite answer 5 oranges; 0 for an incorrect number."
    },
    {
      "id": "NS2-V2-33",
      "subject": "Anglè",
      "language": "en",
      "type": "short",
      "prompt": "Read the schedule: “The bus leaves the school at 8:15 a.m. It takes 35 minutes to reach the museum. Students must stay with their group.” What time does the bus arrive at the museum?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "8:50 a.m.",
      "rubric": "1 point for 8:50 a.m. (or equivalent time format); 0 otherwise."
    },
    {
      "id": "NS2-V2-34",
      "subject": "Panyòl",
      "language": "es",
      "type": "short",
      "prompt": "Lee el aviso: “La biblioteca abre a las ocho. Los lunes, los estudiantes pueden llevar dos libros a casa. El viernes deben devolverlos.” ¿Cuántos libros puede llevar a casa cada estudiante el lunes?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Dos libros.",
      "rubric": "1 punto por “dos libros” o “2 libros”; 0 por otra respuesta."
    },
    {
      "id": "NS2-V2-35",
      "subject": "Panyòl",
      "language": "es",
      "type": "short",
      "prompt": "Lucía compra 3 cuadernos por 20 pesos cada uno y paga con un billete de 100 pesos. ¿Cuánto dinero recibe de cambio?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "40 pesos. 3 × 20 = 60; 100 − 60 = 40.",
      "rubric": "1 punto por 40 pesos; 0 por una cantidad incorrecta."
    },
    {
      "id": "NS2-V2-36",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Noe a, ki kalite bato Noe te bati pou sove fanmi li ak bèt yo anba gwo inondasyon an?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Bwat la (lach Noe a).",
      "rubric": "1 pwen pou lach/bwat Noe a; 0 pou repons ki pa idantifye li."
    },
    {
      "id": "NS2-V2-37",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa David ak Golyat la, ki zouti David te sèvi pou frape Golyat anvan li te vin wa?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yon flonn (ak yon wòch).",
      "rubric": "1 pwen pou flonn, oswa flonn ak wòch; 0 si repons lan pa kòrèk."
    },
    {
      "id": "NS2-V2-38",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Ki pwofèt Bib la vale yon gwo pwason apre li te eseye kouri kite misyon Bondye te ba li a?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Jonas.",
      "rubric": "1 pwen pou Jonas; 0 pou repons ki pa kòrèk."
    },
    {
      "id": "NS2-V2-39",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa nesans Jezi a, nan ki vil Bib la di li te fèt?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Betleyèm.",
      "rubric": "1 pwen pou Betleyèm; 0 pou repons ki pa kòrèk."
    },
    {
      "id": "NS2-V2-40",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan parabòl bon Samariten an, ki kalite aksyon Samariten an fè pou ede moun ki te blese a?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Li pran swen li, trete blesi li, epi ede l jwenn swen.",
      "rubric": "1 pwen pou yon aksyon klè ki montre Samariten an te ede/pran swen moun nan; 0 si pa gen lide sa a."
    },
    {
      "id": "NS2-V2-41",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Moyiz la, ki lanmè pèp Izrayèl la te travèse lè dlo a te separe?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Lanmè Wouj la.",
      "rubric": "1 pwen pou Lanmè Wouj; 0 pou repons ki pa kòrèk."
    },
    {
      "id": "NS2-V2-42",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Ki disip Jezi ki te mande pou wè mak klou yo anvan li kwè Jezi te leve vivan?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Toma.",
      "rubric": "1 pwen pou Toma; 0 pou repons ki pa kòrèk."
    },
    {
      "id": "NS2-V2-43",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Jozèf la, ki siyifikasyon espesyal rad plizyè koulè papa li te ba li a nan istwa a?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Se yon rad espesyal papa l, Jakòb, te bay li; li montre afeksyon/favè patikilye papa a pou Jozèf.",
      "rubric": "1 pwen pou di rad la se kado espesyal papa l, oswa li montre afeksyon/favè papa a; 0 si repons lan pa gen sans sa a."
    },
    {
      "id": "NS2-V2-44",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan premye mirak Jezi te fè nan fèt maryaj Kana a, kisa dlo a te vin ye?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Diven.",
      "rubric": "1 pwen pou diven; 0 pou repons ki pa kòrèk."
    },
    {
      "id": "NS2-V2-45",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Dapre istwa kreyasyon an nan Jenèz, ki jou Bondye te repoze apre travay kreyasyon an?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Setyèm jou a.",
      "rubric": "1 pwen pou setyèm jou; 0 pou repons ki pa kòrèk."
    },
    {
      "id": "NS2-V2-46",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Nan fraz “Timoun yo te rive bonè”, ki mo ki montre aksyon an te fèt nan tan pase?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "te.",
      "rubric": "1 pwen pou “te”; 0 pou lòt repons."
    },
    {
      "id": "NS2-V2-47",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Ki sans pwovèb “Men anpil, chay pa lou” genyen nan yon fraz kout?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Lè anpil moun kolabore, travay oswa chay la vin pi fasil pou chak moun.",
      "rubric": "1 pwen pou lide kolaborasyon an fè travay la pi fasil; 0 si sans lan pa kòrèk."
    },
    {
      "id": "NS2-V2-48",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Konplete fraz la avèk bon fòm vèb la: “Chak maten, nou ___ lekòl a sètè.” (ale / ale n / ale yo)",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "ale.",
      "rubric": "1 pwen pou “ale”; 0 pou lòt fòm yo."
    },
    {
      "id": "NS2-V2-49",
      "subject": "Franse",
      "language": "fr",
      "type": "short",
      "prompt": "Lis ce panneau : « La réunion commence à 14 h 30 dans la salle B. Les élèves doivent apporter leur cahier. » À quelle heure commence la réunion ?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "À 14 h 30.",
      "rubric": "1 point pour 14 h 30; 0 sinon."
    },
    {
      "id": "NS2-V2-50",
      "subject": "Franse",
      "language": "fr",
      "type": "short",
      "prompt": "Paul a 18 billes. Il en donne 7 à sa sœur, puis il en trouve 4 autres. Combien de billes a-t-il maintenant ?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "15 billes. 18 − 7 + 4 = 15.",
      "rubric": "1 point pour 15 billes; 0 pour une réponse incorrecte."
    }
  ],
  "NS3": [
    {
      "id": "NS3-V2-01",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon lekòl fè yon sondaj sou 120 elèv. 72 di yo li omwen yon liv pa mwa. Pami elèv ki li liv yo, 30 prefere woman, 24 prefere liv syans, epi rès la prefere biyografi. Ki konklizyon done yo soutni dirèkteman? Teste chak opsyon kont tout kondisyon yo bay, epi chwazi sèlman sa ki swiv lojikman nan done yo.",
      "choices": [
        "30 elèv nan tout lekòl la prefere woman.",
        "18 elèv ki li liv yo prefere biyografi.",
        "48 elèv pa li okenn liv.",
        "Pifò elèv lekòl la prefere liv syans."
      ],
      "correctIndex": 1,
      "answerGuide": "72 - 30 - 24 = 18.",
      "rubric": "1 pwen: chwazi konklizyon ki swiv dirèkteman nan done yo."
    },
    {
      "id": "NS3-V2-02",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon eksperyans, plant A ak plant B te resevwa menm kantite dlo ak menm tè. Plant A te resevwa 6 èdtan limyè chak jou epi li grandi 4 cm; plant B te resevwa 3 èdtan limyè epi li grandi 2 cm. Ki sa konparezon sa a pèmèt nou di avèk plis prekosyon? Teste chak opsyon kont tout kondisyon yo bay, epi chwazi sèlman sa ki swiv lojikman nan done yo.",
      "choices": [
        "Limyè se sèl faktè ki enfliyanse kwasans plant.",
        "Nan kondisyon yo dekri a, plant ki te resevwa plis limyè a grandi plis.",
        "Tout plant grandi egzakteman 2 cm pou chak 3 èdtan limyè.",
        "Eksperyans lan pwouve plant B pa t jwenn ase dlo."
      ],
      "correctIndex": 1,
      "answerGuide": "Done yo sipòte yon konparezon nan kondisyon sa yo, pa yon lwa inivèsèl ni prèv sou sèl kòz la.",
      "rubric": "1 pwen: chwazi deklarasyon ki limite konklizyon an ak sa eksperyans lan montre."
    },
    {
      "id": "NS3-V2-03",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon otobis te kite nan 8:10. Li te rive nan estasyon an nan 8:42, li te rete la 7 minit, epi li te rive nan lekòl la nan 9:05. Konbyen tan vwayaj la te dire, depi depa a rive nan arive lekòl la, san konte rete a? Teste chak opsyon kont tout kondisyon yo bay, epi chwazi sèlman sa ki swiv lojikman nan done yo.",
      "choices": [
        "48 minit",
        "55 minit",
        "62 minit",
        "65 minit"
      ],
      "correctIndex": 0,
      "answerGuide": "8:42 - 8:10 = 32 minit; 9:05 - 8:49 = 16 minit; total tan deplasman = 48 minit.",
      "rubric": "1 pwen: chwazi 48 minit."
    },
    {
      "id": "NS3-V2-04",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Twa elèv bay opinyon sou règ telefòn nan lekòl. Ana di règ la ta dwe limite telefòn pandan klas paske mesaj deranje atansyon. Bòs di telefòn itil pou chèche enfòmasyon nan aktivite pwofesè a otorize. Celia di telefòn dwe toujou entèdi paske li wè yon elèv ap jwe yon fwa. Ki evalyasyon ki pi nuanse? Teste chak opsyon kont tout kondisyon yo bay, epi chwazi sèlman sa ki swiv lojikman nan done yo.",
      "choices": [
        "Ana ak Bòs ka toulede gen rezon selon aktivite a ak moman an.",
        "Celia pwouve tout telefòn lakòz move rezilta.",
        "Bòs pwouve tout elèv sèvi ak telefòn sèlman pou aprann.",
        "Opinyon Ana a pa valab paske li pa site yon estatistik."
      ],
      "correctIndex": 0,
      "answerGuide": "Repons lan rekonèt itilite ak risk selon kontèks; yon sèl egzanp pa pwouve yon règ absoli.",
      "rubric": "1 pwen: chwazi jijman ki konsidere kontèks san jeneralizasyon."
    },
    {
      "id": "NS3-V2-05",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon bibliyotèk te prete 40 liv nan premye semèn nan ak 52 nan dezyèm semèn nan. Responsab la di: 'Nouvo afich la fè prete liv yo ogmante.' Ki enfòmasyon ki ta pi itil pou teste reklamasyon sa a? Teste chak opsyon kont tout kondisyon yo bay, epi chwazi sèlman sa ki swiv lojikman nan done yo.",
      "choices": [
        "Konbyen koulè afich la genyen.",
        "Konbyen liv yo te prete nan plizyè semèn anvan afich la, ak si lòt kondisyon yo te sanble.",
        "Ki laj responsab bibliyotèk la.",
        "Konbyen chèz ki nan bibliyotèk la."
      ],
      "correctIndex": 1,
      "answerGuide": "Konparezon ak done anvan yo ansanm ak lòt kondisyon ede evalye si ogmantasyon an lye ak afich la.",
      "rubric": "1 pwen: chwazi enfòmasyon konparatif ki enpòtan pou tès reklamasyon koz la."
    },
    {
      "id": "NS3-V2-06",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon bwat gen 5 kat wouj, 3 kat ble ak 2 kat vèt. Yo rale yon kat san gade. Ki chans pou kat la pa ble? Teste chak opsyon kont tout kondisyon yo bay, epi chwazi sèlman sa ki swiv lojikman nan done yo.",
      "choices": [
        "3 sou 10",
        "5 sou 10",
        "7 sou 10",
        "8 sou 10"
      ],
      "correctIndex": 2,
      "answerGuide": "Gen 10 kat an total; 5 wouj + 2 vèt = 7 ki pa ble.",
      "rubric": "1 pwen: chwazi 7 sou 10."
    },
    {
      "id": "NS3-V2-07",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon atik di: 'Tout elèv ki te patisipe nan klib lekti a te remèt pwojè a alè.' Mari remèt pwojè a alè. Ki deklarasyon ki pi egzak? Teste chak opsyon kont tout kondisyon yo bay, epi chwazi sèlman sa ki swiv lojikman nan done yo.",
      "choices": [
        "Mari te patisipe nan klib lekti a.",
        "Mari pa t patisipe nan klib lekti a.",
        "Enfòmasyon an pa sifi pou konnen si Mari te nan klib la.",
        "Tout elèv ki remèt pwojè a alè te nan klib la."
      ],
      "correctIndex": 2,
      "answerGuide": "Enplikasyon an pa mache nan sans envès la: patisipan yo remèt alè, men sa pa vle di tout moun ki remèt alè te patisipe.",
      "rubric": "1 pwen: rekonèt prèv la pa pèmèt dedwi manm Mari nan klib la."
    },
    {
      "id": "NS3-V2-08",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon kat montre: Lendi 18 liv prete; Madi 22; Mèkredi 16; Jedi 24. Ki deklarasyon ki kòrèk sou kat sa a? Teste chak opsyon kont tout kondisyon yo bay, epi chwazi sèlman sa ki swiv lojikman nan done yo.",
      "choices": [
        "Mèkredi te gen plis prete pase Lendi.",
        "Jedi te gen 6 liv plis pase Madi.",
        "Total kat jou yo se 80 liv.",
        "Madi ak Mèkredi ansanm bay mwens pase Jedi."
      ],
      "correctIndex": 2,
      "answerGuide": "18 + 22 + 16 + 24 = 80.",
      "rubric": "1 pwen: chwazi total 80 liv."
    },
    {
      "id": "NS3-V2-09",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon elèv jwenn yon mesaj ki di: 'Lekòl la ap fèmen demen; voye mesaj sa a bay tout moun.' Pa gen dat ni non moun ki voye l. Ki pi bon premye aksyon pou verifye enfòmasyon an? Teste chak opsyon kont tout kondisyon yo bay, epi chwazi sèlman sa ki swiv lojikman nan done yo.",
      "choices": [
        "Pataje l vit pou tout moun ka prepare.",
        "Tcheke yon anons ofisyèl lekòl la oswa kontakte administrasyon an.",
        "Sipoze l vre paske anpil moun voye mesaj la.",
        "Efase tout mesaj ki soti nan kamarad."
      ],
      "correctIndex": 1,
      "answerGuide": "Sous ofisyèl oswa administrasyon an se verifikasyon ki pi dirèk; anpil pataj pa pwouve verasite.",
      "rubric": "1 pwen: chwazi verifikasyon nan sous serye."
    },
    {
      "id": "NS3-V2-10",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon sekans, chak nimewo jwenn lè yo ajoute 4 ak nimewo anvan an: 3, 7, 11, 15, ... Ki pwochen nimewo a, epi ki règ la? Teste chak opsyon kont tout kondisyon yo bay, epi chwazi sèlman sa ki swiv lojikman nan done yo.",
      "choices": [
        "18, ajoute 3",
        "19, ajoute 4",
        "20, ajoute 5",
        "21, ajoute 6"
      ],
      "correctIndex": 1,
      "answerGuide": "15 + 4 = 19.",
      "rubric": "1 pwen: chwazi 19, ajoute 4."
    },
    {
      "id": "NS3-V2-11",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon pasaj di: 'Lè lapli te tonbe pandan twa jou, ravin nan te monte. Moun ki te deplase bwat yo pi wo nan depo a pa t pèdi okenn materyèl. Gen lòt kay ki te pèdi kèk bagay, men yo te pi pre ravin nan.' Nan 3–5 fraz, esplike sa pasaj la montre, ki sa li pa pwouve sou kòz diferans lan, epi bay yon lòt enfòmasyon ki ta ede konpare kay yo.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Pasaj la montre kay ki te deplase bwat yo pa t pèdi materyèl pandan evènman an epi kèk kay pi pre ravin te sibi pèt. Li pa pwouve deplasman an se sèl rezon diferans lan, paske distans, kalite kay oswa mezi pwoteksyon ka varye. Yon konparezon sou pozisyon, elevasyon, pwoteksyon ak kantite materyèl ta ede.",
      "rubric": "2 pwen: 1 pou entèprete prèv la avèk presizyon; 1 pou mansyone limit dediksyon an ak yon enfòmasyon konparatif itil."
    },
    {
      "id": "NS3-V2-12",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon jounal lekòl rapòte de klas ki te teste yon nouvo metòd etid pandan yon semèn. Mwayèn klas A te pase 68 pou rive 76; klas B, ki pa t teste metòd la, te pase 70 pou rive 73. Ekri 3–5 fraz pou evalye reklamasyon ke nouvo metòd la te lakòz tout ogmantasyon an. Sèvi ak done yo epi presize omwen yon limit.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Klas A ogmante 8 pwen, tandiske B ogmante 3; sa fè metòd la yon eksplikasyon posib pou plis amelyorasyon A a. Men, done yon semèn ak de klas sèlman pa pwouve metòd la te lakòz tout diferans lan. Diferans nan elèv, egzamen, prezans oswa lòt sipò ka enfliyanse rezilta yo.",
      "rubric": "2 pwen: 1 pou itilize diferans 8 kont 3 la; 1 pou jijman nuanse ak limit oswa lòt faktè posib."
    },
    {
      "id": "NS3-V2-13",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon pasaj rakonte: 'Yon pon an bwa te sèvi vilaj la pandan plizyè ane. Apre yon tanpèt, de planch te deplase. Konsèy la te fèmen pon an epi mete yon pasaj tanporè pi lwen sou wout la. Gen moun ki plenyen vwayaj la vin pi long; lòt moun di yo santi yo pi an sekirite.' Nan 3–5 fraz, prezante de enkyetid diferan yo epi sijere yon desizyon ki balanse sekirite ak aksè, ak rezon.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Repons lan dwe rekonèt sekirite apre domaj la ak reta/aksè pou itilizatè yo. Yon mezi ekilibre ka kenbe pon an fèmen pandan enspeksyon oswa reparasyon epi bay pasaj tanporè ak enfòmasyon sou dire a. Rezon an dwe pran risk ak bezwen vwayajè yo oserye.",
      "rubric": "2 pwen: 1 pou idantifye toude bezwen yo; 1 pou pwopoze yon mezi rezonab ak jistifikasyon."
    },
    {
      "id": "NS3-V2-14",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Nan yon sondaj sou 200 elèv, 110 prefere travay an gwoup, 60 prefere travay poukont yo, epi 30 pa t chwazi youn nan opsyon yo. Sondaj la te fèt sèlman nan klib syans. Nan 3–5 fraz, entèprete rezilta yo epi evalye si yo reprezante tout elèv lekòl la.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Nan gwoup sondaj la, plis elèv chwazi travay an gwoup pase travay poukont yo, epi 30 pa t chwazi. Men, paske se elèv klib syans sèlman ki te reponn, echantiyon an ka pa reprezante tout lekòl la. Yon sondaj ki pran elèv nan plizyè klas/klib ta pi reprezantatif.",
      "rubric": "2 pwen: 1 pou rezime done yo kòrèkteman; 1 pou idantifye patipri echantiyon an ak yon amelyorasyon."
    },
    {
      "id": "NS3-V2-15",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon tèks prezante de temwen sou yon match. Temwen 1 di jwè a te antre nan zòn nan anvan boul la; temwen 2 di boul la te deja pase liy lan anvan jwè a antre. Pa gen videyo. Ekri 3–5 fraz ki esplike poukisa de temwen yo ka pa dakò, ki prèv ki ta pi itil, epi poukisa li pa saj pou deklare youn ap bay manti san lòt prèv.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Pozisyon, ang vizyon, tan reyaksyon oswa memwa ka fè temwen yo entèprete moman an diferan. Videyo nan bon ang oswa plizyè temwen endepandan ta itil. Dezakò poukont li pa pwouve manti.",
      "rubric": "2 pwen: 1 pou yon eksplikasyon rezonab sou dezakò; 1 pou prèv itil ak evite dediksyon san baz."
    },
    {
      "id": "NS3-V2-16",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Lekòl la gen bidjè pou swa mete plis liv nan bibliyotèk la, swa achte materyèl pou espò. Yon gwoup elèv di liv yo nesesè paske anpil tit popilè an reta pou prete; yon lòt gwoup di materyèl espò yo nesesè paske gen ekipman ki domaje. Nan 3–5 fraz, pran yon pozisyon pwovizwa oswa pwopoze yon fason pou deside; sèvi ak prèv ki ta ede epi rekonèt yon bezwen ki ka pase anba men.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Nenpòt pozisyon byen jistifye ak rekonesans lòt bezwen ak done enpòtan akseptab. Done itil: kantite demann/retad liv, kondisyon ak kantite ekipman, kantite elèv ki itilize yo, depans ak sekirite. Ka pwopoze etap pa etap oswa priyorite baze sou ijans.",
      "rubric": "2 pwen: 1 pou pozisyon/fason deside ki gen rezon; 1 pou prèv espesifik ak konsiderasyon bezwen konpetisyon an."
    },
    {
      "id": "NS3-V2-17",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon pasaj dekri yon mache: 'Pri mango yo te 25 goud pou chak inite nan maten. Apre lapli a, machann ki te rete yo te vann yo 20 goud. Gen kliyan ki di lapli a te fè pri a bese; yon machann di li te bese pri pou vann rès machandiz li.' Nan 3–5 fraz, konpare eksplikasyon yo epi di ki lòt done ki ka ede detèmine sa ki te enfliyanse pri a.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Toude eksplikasyon posib men pasaj la pa etabli yon sèl kòz. Kantite mango ki rete, kantite machann/kliyan, pri lòt jou, depans oswa desizyon machann nan ka ede. Repons lan dwe separe obsèvasyon pri a ak espekilasyon sou koz la.",
      "rubric": "2 pwen: 1 pou rekonèt de eksplikasyon san konfonn yo ak reyalite; 1 pou sijere done konparezon ki itil."
    },
    {
      "id": "NS3-V2-18",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon elèv ekri: 'Mwen te revize ak mizik pandan tout semèn nan epi mwen te jwenn bon nòt; se poutèt sa mizik fè tout moun aprann pi byen.' Nan 3–5 fraz, evalye fòs rezònman sa a epi pwopoze yon tès pi jis pou kesyon an.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yon eksperyans pèsonèl montre sa ki rive yon elèv, men li pa pwouve mizik amelyore aprantisaj pou tout moun. Tès la ta konpare gwoup ki gen kondisyon etid sanble, ak mizik oswa san mizik, epi mezire rezilta plizyè fwa. Ta dwe konsidere diferans tankou abitid, materyèl ak nivo anvan.",
      "rubric": "2 pwen: 1 pou idantifye jeneralizasyon twòp la; 1 pou pwopoze konparezon pi jis ak mezi rezilta."
    },
    {
      "id": "NS3-V2-19",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon kat wout montre chemen A a pi kout, men li pase nan yon zòn kote gen travay reparasyon. Chemen B a pi long, men li pa gen reparasyon. Nan 3–5 fraz, eksplike poukisa 'chemen ki pi kout la toujou pi rapid' pa nesesèman vre, epi site enfòmasyon yon vwayajè ta bezwen pou chwazi.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Distans pa sèl faktè: vitès, reta reparasyon, trafik ak kondisyon wout ka fè chemen ki pi long lan pi rapid. Tan estime, longè reta ak kondisyon aktyèl yo ta ede. Bon repons rekonèt pa gen ase enfòmasyon pou chwazi san kondisyon sa yo.",
      "rubric": "2 pwen: 1 pou esplike limit distans kòm sèl mezi; 1 pou site enfòmasyon itil pou desizyon."
    },
    {
      "id": "NS3-V2-20",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "De rapò bay chif diferan sou prezans nan yon reyinyon: lis enskripsyon an gen 84 non; moun k ap konte nan sal la di li te wè anviwon 70 moun. Nan 3–5 fraz, bay omwen de rezon chif yo ka diferan epi eksplike ki mezi ki ta bay pi bon konte prezans reyèl.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Gen moun ki enskri men ki pa vini, moun ki vini san enskri, oswa erè konte/doub konte. Yon lis antre ki make moun yo lè yo rive, oswa konte sistematik nan sal la nan yon lè fiks, pi byen mezire prezans aktyèl la.",
      "rubric": "2 pwen: 1 pou bay rezon plozib pou diferans lan; 1 pou yon metòd konte ki mezire prezans aktyèl."
    },
    {
      "id": "NS3-V2-21",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon gwoup vle mete yon siy 'Pa jete fatra' bò teren an. Gen moun ki panse siy la ap sifi; lòt moun sijere mete poubèl tou epi òganize netwayaj. Nan 3–5 fraz, konpare de apwòch yo epi pwopoze yon plan ki ka teste si sitiyasyon an amelyore.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Siy la bay rapèl, men aksè a poubèl ak abitid ka enfliyanse konpòtman; netwayaj pa anpeche fatra nèf poukont li. Plan konbine a ka mezire kantite fatra anvan/apre nan menm zòn ak menm lè, pandan plizyè semèn. Konparezon ak zòn ki pa chanje ka ajoute kontèks.",
      "rubric": "2 pwen: 1 pou konpare limit/fòs apwòch yo; 1 pou tès avèk mezi ak konparezon klè."
    },
    {
      "id": "NS3-V2-22",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon nouvèl site yon ekspè ki prevwa rivyè a ka monte si gwo lapli kontinye, men li pa di egzakteman ki lè. Yon kamarad rezime sa kòm 'Inondasyon ap fèt asire demen.' Nan 3–5 fraz, esplike diferans ant previzyon ak sètitid, epi ekri yon rezime ki pi fidèl ak enfòmasyon yo.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Previzyon an kondisyonèl epi gen ensètitid; li pa konfime inondasyon oswa lè egzak. Yon rezime fidèl: ekspè a di nivo rivyè a ka monte si gwo lapli kontinye, men moman ak rezilta a pa sèten. Evite ranfòse reklamasyon an.",
      "rubric": "2 pwen: 1 pou idantifye kondisyon/ensètitid; 1 pou bay yon rezime egzak ki pa egzajere."
    },
    {
      "id": "NS3-V2-23",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Nan yon deba, yon elèv di travay an gwoup bon paske lide yo melanje; yon lòt di sa pa bon paske pafwa yon sèl moun fè prèske tout travay la. Nan 3–5 fraz, prezante yon pozisyon nuanse sou fason pou fè gwoup travay pi ekitab epi site yon siy ki ta montre plan an mache.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Bon repons ka sipòte travay an gwoup si gen wòl klè, patisipasyon ekilibre ak responsabilite endividyèl. Siy siksè ka dosye kontribisyon, tout manm ka esplike travay la, oswa evalyasyon anonim. Repons lan dwe rekonèt risk chay la pa egal.",
      "rubric": "2 pwen: 1 pou pozisyon ki rekonèt benefis ak risk; 1 pou mezi pratik ak siy evalyasyon."
    },
    {
      "id": "NS3-V2-24",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon pasaj di: 'Apre lekòl la te louvri yon ti espas lekti, 35 elèv te vizite l nan premye jou a. Nan dezyèm semèn nan, anviwon 20 te vizite l chak jou. Direktè a rele sa yon siksè, men kèk elèv di lè ouvèti a pa bon pou yo.' Nan 3–5 fraz, evalye sa done yo montre ak sa yo pa montre, epi pwopoze yon ajisteman oswa lòt done pou mezire itilite espas la.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Done yo montre vizit la diminye apre premye jou a, men anviwon 20 vizit chak jou toujou ka siyifi itilizasyon regilye. Yo pa montre satisfaksyon, aksè pou tout moun, oswa enpak sou lekti. Rive mande lè vizit, rezon pa vini, oswa eseye lòt lè ta itil.",
      "rubric": "2 pwen: 1 pou entèprete tandans san egzajere; 1 pou rekonèt limit epi sijere done/ajisteman."
    },
    {
      "id": "NS3-V2-25",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon komite gen twa opsyon pou yon jounen kominotè: netwaye rivyè a, plante pye bwa, oswa repare teren jwèt la. Tan ak volontè limite; chak gwoup defann pwòp lide pa li. Ekri 3–5 fraz ki pwopoze yon kritè jis pou chwazi oswa yon plan an etap, epi esplike kijan pou evite konfonn preferans pèsonèl ak bezwen kominote a.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Kritè yo ka ijans/sirite, kantite moun ki benefisye, depans, pèmi, kapasite volontè ak enpak dirab. Komite a ka kolekte done sou kondisyon chak sit epi chwazi travay ki pi ijan, oswa pwograme pwojè an etap. Pa sèlman pran preferans gwoup ki pi fò kòm prèv bezwen.",
      "rubric": "2 pwen: 1 pou kritè/plan desizyon ki klè; 1 pou apwòch ki baze sou bezwen ak prèv, pa sèlman preferans."
    },
    {
      "id": "NS3-V2-26",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon magazen vann kaye 80 goud chak. Li bay 15% rabè sou pri total pou yon acha 5 kaye. Apre rabè a, yo ajoute 10 goud frè anbalaj. Konbyen kliyan an peye an total? Montre etap kalkil yo. Bay etap kalkil yo ak inite yo, epi verifye si rezilta final la fè sans nan kontèks la.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "5 × 80 = 400 goud. Rabè = 0.15 × 400 = 60 goud. Pri apre rabè = 340 goud; avèk 10 goud anbalaj, total = 350 goud.",
      "rubric": "2 pwen: 1 pou jwenn pri apre rabè 340 goud; 1 pou ajoute frè a epi jwenn 350 goud."
    },
    {
      "id": "NS3-V2-27",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon tank te gen 240 lit dlo. Nan maten, yo itilize 3/8 dlo ki te ladan l. Apre sa, yo ajoute 45 lit. Konbyen lit ki nan tank la kounye a? Montre kalkil la epi verifye li ak yon operasyon envès oswa yon lòt estrateji. Bay etap kalkil yo ak inite yo, epi verifye si rezilta final la fè sans nan kontèks la.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "3/8 × 240 = 90 lit itilize. 240 - 90 = 150; 150 + 45 = 195 lit. Verifikasyon: 195 - 45 = 150 epi 150 + 90 = 240.",
      "rubric": "2 pwen: 1 pou kalkile kantite ki rete apre itilizasyon an (150); 1 pou ajoute 45 ak bay 195 lit ansanm ak verifikasyon kòrèk."
    },
    {
      "id": "NS3-V2-28",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon klas ranmase 1,260 goud pou achte kaye ki koute 35 goud chak. Yo vle kenbe 140 goud pou lòt materyèl. Konbyen kaye yo ka achte? Ekri yon ekwasyon oswa etap kalkil ki jistifye repons lan, epi verifye konbyen lajan ki rete. Bay etap kalkil yo ak inite yo, epi verifye si rezilta final la fè sans nan kontèks la.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Lajan pou kaye = 1,260 - 140 = 1,120 goud. 1,120 ÷ 35 = 32 kaye. Verifikasyon: 32 × 35 = 1,120; rete 140 goud.",
      "rubric": "2 pwen: 1 pou separe 140 goud epi jwenn 1,120; 1 pou jwenn 32 kaye ak verifye lajan an."
    },
    {
      "id": "NS3-V2-29",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon ti bis fè twa vwayaj ak 18, 24, epi 21 pasaje. Kapasite a se 30 pasaje pou chak vwayaj. Kalkile kantite pasaje total la, pousantaj kapasite total yo te itilize sou twa vwayaj yo, epi kantite plas-pasaje ki te vid an total. Montre etap yo. Bay etap kalkil yo ak inite yo, epi verifye si rezilta final la fè sans nan kontèks la.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Pasaje total = 18 + 24 + 21 = 63. Kapasite total = 3 × 30 = 90. Pousantaj = 63/90 × 100 = 70%. Plas vid = 90 - 63 = 27.",
      "rubric": "2 pwen: 1 pou 63 pasaje ak kapasite 90; 1 pou 70% ak 27 plas vid."
    },
    {
      "id": "NS3-V2-30",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon klib fè kat jou lavant. Tablo done yo an mo: Lendi 16 pen; Madi 20; Mèkredi 14; Jedi 22. Chak pen vann 25 goud, epi depans total pou engredyan yo se 900 goud. Kalkile revni total la, benefis la, ak kantite mwayèn pen ki vann pa jou. Montre kalkil yo. Bay etap kalkil yo ak inite yo, epi verifye si rezilta final la fè sans nan kontèks la.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Pen total = 16 + 20 + 14 + 22 = 72. Revni = 72 × 25 = 1,800 goud. Benefis = 1,800 - 900 = 900 goud. Mwayèn = 72 ÷ 4 = 18 pen pa jou.",
      "rubric": "2 pwen: 1 pou total pen ak revni 1,800; 1 pou benefis 900 goud ak mwayèn 18 pen/jou."
    },
    {
      "id": "NS3-V2-31",
      "subject": "Anglè",
      "language": "en",
      "type": "short",
      "prompt": "Read the sentence: 'Although the path was longer, Maya chose it because the shorter road was flooded.' Why did Maya choose the longer path? Answer in one sentence. Use the sentence context and its grammatical clues; do not add details that the prompt does not supply.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "She chose it because the shorter road was flooded.",
      "rubric": "1 point: states that the shorter road was flooded (wording may vary)."
    },
    {
      "id": "NS3-V2-32",
      "subject": "Anglè",
      "language": "en",
      "type": "short",
      "prompt": "Choose the best word to complete the idea in your own short answer: 'The instructions were unclear, so the group asked the teacher to ___ them.' Write one word that means make them easier to understand. Use the sentence context and its grammatical clues; do not add details that the prompt does not supply.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "clarify",
      "rubric": "1 point: writes 'clarify' (minor capitalization differences are acceptable)."
    },
    {
      "id": "NS3-V2-33",
      "subject": "Anglè",
      "language": "en",
      "type": "short",
      "prompt": "A notice says: 'The library will open at 9:00 a.m. on Saturday. Return borrowed books through the side entrance while repairs continue.' Where should a student return a borrowed book on Saturday? Use the sentence context and its grammatical clues; do not add details that the prompt does not supply.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Through the side entrance.",
      "rubric": "1 point: identifies the side entrance."
    },
    {
      "id": "NS3-V2-34",
      "subject": "Panyòl",
      "language": "es",
      "type": "short",
      "prompt": "Lee: «Luis tenía dos naranjas. Compartió una con su hermana y guardó la otra para mañana». ¿Cuántas naranjas guardó Luis? Responde en español con una frase breve. Usa las pistas de la oración y la concordancia; no añadas datos que el enunciado no ofrece.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Guardó una naranja.",
      "rubric": "1 punto: responde que guardó una naranja (se acepta «una»)."
    },
    {
      "id": "NS3-V2-35",
      "subject": "Panyòl",
      "language": "es",
      "type": "short",
      "prompt": "Completa la oración con la palabra más adecuada: «No salimos al parque porque empezó a ___». Escribe una palabra en español que indique que caía agua del cielo. Usa las pistas de la oración y la concordancia; no añadas datos que el enunciado no ofrece.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "llover",
      "rubric": "1 punto: escribe «llover»."
    },
    {
      "id": "NS3-V2-36",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Biblik sou Noye a, ki mwayen Noye te konstwi pou sove fanmi li ak bèt yo pandan gwo inondasyon an? Reponn sou baz enfòmasyon oswa prensip ki mache ak kestyon an; pa envante detay.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yon gwo bato/yon lach.",
      "rubric": "1 pwen: mansyone lach la oswa bato Noye te konstwi a."
    },
    {
      "id": "NS3-V2-37",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Dapre istwa Egzòd la, ki lidè ki te mennen Izrayelit yo kite peyi Lejip? Reponn sou baz enfòmasyon oswa prensip ki mache ak kestyon an; pa envante detay.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Moyiz.",
      "rubric": "1 pwen: reponn Moyiz."
    },
    {
      "id": "NS3-V2-38",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan parabòl bon Samariten an, ki kalite aksyon vwayajè Samariten an te fè pou ede moun blese a? Bay yon sèl egzanp aksyon. Reponn sou baz enfòmasyon oswa prensip ki mache ak kestyon an; pa envante detay.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Li te pran swen blesi a, mennen l nan yon kote pou repoze, oswa peye pou swen li.",
      "rubric": "1 pwen: bay yon aksyon ki montre Samariten an te ede/pran swen moun nan."
    },
    {
      "id": "NS3-V2-39",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa David ak Golyat la, ki zam senp David te itilize pou frape Golyat anvan li te genyen batay la? Reponn sou baz enfòmasyon oswa prensip ki mache ak kestyon an; pa envante detay.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yon fistibal ak yon wòch.",
      "rubric": "1 pwen: site fistibal la; wòch la kapab mansyone tou."
    },
    {
      "id": "NS3-V2-40",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan liv Jenèz la, ki jan yo rele premye gason ak premye fanm istwa kreyasyon an nonmen? Reponn sou baz enfòmasyon oswa prensip ki mache ak kestyon an; pa envante detay.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Adan ak Èv.",
      "rubric": "1 pwen: bay toude non yo, Adan ak Èv."
    },
    {
      "id": "NS3-V2-41",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Dapre istwa nesans Jezi a nan Levanjil yo, nan ki vil Jezi te fèt? Reponn sou baz enfòmasyon oswa prensip ki mache ak kestyon an; pa envante detay.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Betleyèm.",
      "rubric": "1 pwen: reponn Betleyèm."
    },
    {
      "id": "NS3-V2-42",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Jonas la, ki bèt lanmè ki vale Jonas apre li te tonbe nan lanmè a? Reponn sou baz enfòmasyon oswa prensip ki mache ak kestyon an; pa envante detay.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yon gwo pwason.",
      "rubric": "1 pwen: reponn yon gwo pwason (pa bezwen nonmen yon espès)."
    },
    {
      "id": "NS3-V2-43",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa biblik la, ki sa frè Jozèf yo te fè avè l anvan yo te vann li bay machann ki t ap vwayaje? Reponn sou baz enfòmasyon oswa prensip ki mache ak kestyon an; pa envante detay.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yo te mete l nan yon sitèn/bwaso (pit) anvan yo te vann li.",
      "rubric": "1 pwen: mansyone yo te mete Jozèf nan yon sitèn oswa twou anvan lavant lan."
    },
    {
      "id": "NS3-V2-44",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Danyèl la, ki kalite kote Danyèl te jete ladan l poutèt li te kontinye priye? Reponn sou baz enfòmasyon oswa prensip ki mache ak kestyon an; pa envante detay.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yon twou lyon.",
      "rubric": "1 pwen: reponn twou lyon."
    },
    {
      "id": "NS3-V2-45",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Mak 12 la, ki leson prensipal egzanp vèv pòv la ki te bay de ti pyès la montre sou fason Jezi evalye don? Reponn sou baz enfòmasyon oswa prensip ki mache ak kestyon an; pa envante detay.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Jezi te mete aksan sou sakrifis/sa moun bay parapò ak sa li genyen, pa sèlman sou kantite lajan an.",
      "rubric": "1 pwen: esplike don vèv la te enpòtan poutèt sakrifis oswa pwopòsyon li, pa kantite absoli."
    },
    {
      "id": "NS3-V2-46",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Nan fraz «Timoun yo t ap chante lè lapli a kòmanse», ki sa «t ap chante» montre sou aksyon timoun yo? Sèvi ak kontèks la pou detèmine sans egzak la epi konsève gramè ak òtograf ki nesesè.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Aksyon chante a t ap fèt/te an pwogrè nan moman lapli a te kòmanse.",
      "rubric": "1 pwen: montre aksyon an te an pwogrè oswa t ap fèt nan moman sa a."
    },
    {
      "id": "NS3-V2-47",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Korije òtograf fraz sa a lè w ekri li nèt: «Mwen renmen li liv avek zanmi mwen.» Sèvi ak kontèks la pou detèmine sans egzak la epi konsève gramè ak òtograf ki nesesè.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Mwen renmen li liv avèk zanmi mwen.",
      "rubric": "1 pwen: ekri «avèk» ak aksan; rès fraz la rete kòrèk."
    },
    {
      "id": "NS3-V2-48",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Nan pwovèb «Piti piti zwazo fè nich li», ki lide jeneral pwovèb la bay sou fason pou reyalize yon gwo bagay? Reponn an yon fraz kout. Sèvi ak kontèks la pou detèmine sans egzak la epi konsève gramè ak òtograf ki nesesè.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Gwo rezilta ka fèt avèk ti efò ki kontinye regilyèman.",
      "rubric": "1 pwen: esplike pwogrè fèt piti piti ak efò/regilarite."
    },
    {
      "id": "NS3-V2-49",
      "subject": "Franse",
      "language": "fr",
      "type": "short",
      "prompt": "Lis la di : « Le train part à 8 h 15. Les voyageurs doivent arriver dix minutes avant le départ. » À quelle heure les voyageurs doivent-ils arriver ? Réponds en français. Utilisez le contexte et les indices grammaticaux; n’ajoutez aucune information que l’énoncé ne fournit pas.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "À 8 h 05.",
      "rubric": "1 point : répond 8 h 05 (ou huit heures cinq)."
    },
    {
      "id": "NS3-V2-50",
      "subject": "Franse",
      "language": "fr",
      "type": "short",
      "prompt": "Complète la phrase avec le mot qui signifie le contraire de « bruyant » : « La bibliothèque est très ___ pendant l'étude. » Utilisez le contexte et les indices grammaticaux; n’ajoutez aucune information que l’énoncé ne fournit pas.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "calme / silencieuse",
      "rubric": "1 point : écrit « calme » ou « silencieuse »."
    }
  ],
  "NS4": [
    {
      "id": "NS4-V2-01",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon gwoup elèv te plante grenn pwa menm laj nan de po menm gwosè, ak menm kalite ak kantite tè. Toude po yo te resevwa 20 mL dlo chak jou epi yo te rete nan menm tanperati pandan 14 jou. Sèl faktè ekip la chanje se limyè: po A te rete nan solèy, po B nan lonbraj. Apre 14 jou, plant A yo te pi wo. Ki konklizyon done sa yo soutni pi byen? Analize sa ki nesesèman swiv nan done yo, sa yo pa pèmèt dedwi, epi chwazi opsyon ki pi solid san jeneralize prèv limite a.",
      "choices": [
        "Limyè ka enfliyanse kwasans nan kondisyon tès sa a.",
        "Dlo pa enpòtan pou plant yo grandi.",
        "Tout plant grandi pi vit nan solèy nan tout kondisyon.",
        "Po A te gen pi bon tè a."
      ],
      "correctIndex": 0,
      "answerGuide": "Paske lòt kondisyon yo te kenbe menm, done yo soutni ke limyè ka enfliyanse kwasans nan kondisyon tès sa a. Yon eksperyans sa a pa pwouve tout plant grandi pi vit nan solèy nan tout kondisyon.",
      "rubric": "1 pwen pou chwa 0, ki limite konklizyon an ak kondisyon tès la; sinon 0."
    },
    {
      "id": "NS4-V2-02",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon rapò sou prezans nan bibliyotèk la note 40 vizit nan lendi, 55 nan madi ak 50 nan mèkredi. Rapò a pa bay kantite elèv nan chak jou ni si vizit yo se moun diferan. Ki deklarasyon ki pi byen respekte limit done yo? Analize sa ki nesesèman swiv nan done yo, sa yo pa pèmèt dedwi, epi chwazi opsyon ki pi solid san jeneralize prèv limite a.",
      "choices": [
        "Madi te gen plis vizit anrejistre pase de lòt jou yo.",
        "Madi te gen plis elèv diferan pase tout lòt jou yo.",
        "Bibliyotèk la te pi itil nan madi.",
        "Elèv yo prefere bibliyotèk madi."
      ],
      "correctIndex": 0,
      "answerGuide": "Done yo montre sèlman kantite vizit anrejistre; yo pa mezire preferans, itilite, ni vizitè inik.",
      "rubric": "1 pwen pou chwa 0; sinon 0."
    },
    {
      "id": "NS4-V2-03",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon klinik konpare de metòd pou fè moun sonje randevou. 30 nan 40 moun ki te resevwa mesaj tèks te vini; 24 nan 30 moun ki te resevwa apèl te vini. Ki analiz ki pi jis? Analize sa ki nesesèman swiv nan done yo, sa yo pa pèmèt dedwi, epi chwazi opsyon ki pi solid san jeneralize prèv limite a.",
      "choices": [
        "Nan gwoup sa yo, pousantaj prezans lan te 75% pou tèks ak 80% pou apèl.",
        "Apèl la pwouve tout moun ap vini nan randevou.",
        "Tèks la te pi bon paske 30 pi gran pase 24.",
        "Pa gen okenn moun ki rate randevou apre yon apèl."
      ],
      "correctIndex": 0,
      "answerGuide": "30/40 = 75%; 24/30 = 80%. Konpare pousantaj yo, pa kantite brit la.",
      "rubric": "1 pwen pou chwa 0; sinon 0."
    },
    {
      "id": "NS4-V2-04",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon afich di: ‘Tout moun nan katye a dakò pou fèmen teren espò a paske twa moun nan reyinyon an te dakò.’ Ki feblès prensipal rezònman sa a? Analize sa ki nesesèman swiv nan done yo, sa yo pa pèmèt dedwi, epi chwazi opsyon ki pi solid san jeneralize prèv limite a.",
      "choices": [
        "Li jeneralize opinyon tout katye a apati yon ti kantite moun.",
        "Li bay twòp prèv estatistik.",
        "Li konfonn yon mezi ak yon rezilta.",
        "Li montre twa moun pa t ale nan reyinyon an."
      ],
      "correctIndex": 0,
      "answerGuide": "Twa moun pa reprezante nesesèman tout katye a; echantiyon an twò piti pou sipòte deklarasyon an.",
      "rubric": "1 pwen pou chwa 0; sinon 0."
    },
    {
      "id": "NS4-V2-05",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon tès syantifik, yon elèv vle konnen si yon nouvo angrè fè plant grandi pi wo. Ki plan ki bay konparezon ki pi fyab? Analize sa ki nesesèman swiv nan done yo, sa yo pa pèmèt dedwi, epi chwazi opsyon ki pi solid san jeneralize prèv limite a.",
      "choices": [
        "Sèvi ak plizyè plant ki sanble, bay kèk angrè ak kèk pa, epi kenbe lòt kondisyon yo menm.",
        "Bay tout plant angrè epi mezire sèlman pi wo a.",
        "Konpare yon plant ki resevwa angrè ak yon pye bwa ki grandi deyò.",
        "Chanje kantite dlo, limyè ak angrè ansanm."
      ],
      "correctIndex": 0,
      "answerGuide": "Yon gwoup konparezon, plizyè plant, epi kontwòl lòt varyab yo ede izole efè angrè a.",
      "rubric": "1 pwen pou chwa 0; sinon 0."
    },
    {
      "id": "NS4-V2-06",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon magazen te vann 18 parapli nan yon semèn lapli epi 7 nan semèn ki te gen mwens lapli. Ki sa done sa yo poukont yo pa ka pwouve? Analize sa ki nesesèman swiv nan done yo, sa yo pa pèmèt dedwi, epi chwazi opsyon ki pi solid san jeneralize prèv limite a.",
      "choices": [
        "Lapli te sèl rezon ki fè kantite lavant yo te diferan.",
        "Magazen an te vann plis parapli nan premye semèn nan.",
        "Gen yon diferans 11 parapli ant de total yo.",
        "Premye semèn nan te gen plis lapli dapre deskripsyon an."
      ],
      "correctIndex": 0,
      "answerGuide": "Diferans lavant lan pa pwouve lapli te sèl kòz la; pri, stock oswa lòt faktè ka te chanje.",
      "rubric": "1 pwen pou chwa 0; sinon 0."
    },
    {
      "id": "NS4-V2-07",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon ankèt anonim, 60 sou 100 elèv di yo li omwen yon liv pa mwa. Lekòl la gen 500 elèv, men se sèlman 100 ki reponn volontèman. Ki pi bon fason pou prezante rezilta a? Analize sa ki nesesèman swiv nan done yo, sa yo pa pèmèt dedwi, epi chwazi opsyon ki pi solid san jeneralize prèv limite a.",
      "choices": [
        "60% nan moun ki reponn yo rapòte yo li omwen yon liv pa mwa.",
        "Egzakteman 300 nan tout elèv lekòl la li chak mwa.",
        "Tout elèv ki pa reponn yo pa li liv.",
        "Lekòl la gen yon pousantaj lekti ki sètènman 60%."
      ],
      "correctIndex": 0,
      "answerGuide": "Rezilta a aplikab dirèkteman ak 100 moun ki te reponn; volontarya ka lakòz patipri seleksyon.",
      "rubric": "1 pwen pou chwa 0; sinon 0."
    },
    {
      "id": "NS4-V2-08",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "De sous bay kantite lapli pou menm jounen an: estasyon lekòl la anrejistre 12 mm, tandiske yon aplikasyon metewolojik bay 16 mm pou zòn nan. Ki premye etap ki pi rezonab anvan ou deside ki valè ki pi egzak? Analize sa ki nesesèman swiv nan done yo, sa yo pa pèmèt dedwi, epi chwazi opsyon ki pi solid san jeneralize prèv limite a.",
      "choices": [
        "Verifye kote ak lè mezi yo, epi tcheke kalibrasyon oswa metòd sous yo.",
        "Pran 16 mm paske pi gwo kantite a pi serye.",
        "Fè mwayèn nan san egzamine okenn lòt enfòmasyon.",
        "Rejte toude sous yo paske yo pa dakò."
      ],
      "correctIndex": 0,
      "answerGuide": "Diferans ka soti nan kote, tan oswa aparèy; verifye metòd ak kontèks anvan jijman.",
      "rubric": "1 pwen pou chwa 0; sinon 0."
    },
    {
      "id": "NS4-V2-09",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon elèv di: ‘Mwen te etidye ak mizik epi mwen jwenn bon nòt; donk mizik toujou fè tout elèv reyisi.’ Ki repons ki montre pi bon rezònman? Analize sa ki nesesèman swiv nan done yo, sa yo pa pèmèt dedwi, epi chwazi opsyon ki pi solid san jeneralize prèv limite a.",
      "choices": [
        "Eksperyans yon sèl elèv pa sifi pou pwouve mizik lakòz tout elèv reyisi.",
        "Sa se prèv definitif paske elèv la te fè eksperyans lan.",
        "Mizik pa janm ede okenn elèv.",
        "Bon nòt la pwouve mizik te sèl chanjman nan etid la."
      ],
      "correctIndex": 0,
      "answerGuide": "Yon egzanp endividyèl pa etabli koz pou tout moun; lòt faktè ak konparezon nesesè.",
      "rubric": "1 pwen pou chwa 0; sinon 0."
    },
    {
      "id": "NS4-V2-10",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon ekip teste filtè dlo a twa fwa. Dlo antre a te gen 10, 11, 9 inite patikil; dlo soti a te gen 4, 5, 3. Ki deklarasyon ki pi solid dapre rezilta sa yo? Analize sa ki nesesèman swiv nan done yo, sa yo pa pèmèt dedwi, epi chwazi opsyon ki pi solid san jeneralize prèv limite a.",
      "choices": [
        "Nan twa tès sa yo, dlo ki soti a te gen mwens patikil pase dlo ki antre a.",
        "Filtè a retire tout kalite polisyon nan nenpòt dlo.",
        "Tout dlo ki pase nan filtè a vin potab.",
        "Rezilta yo garanti filtè a ap fonksyone nèt ale."
      ],
      "correctIndex": 0,
      "answerGuide": "Tout twa pè mezi yo pi ba apre filtraj, men tès yo limite a mezi patikil sa a ak kondisyon sa yo.",
      "rubric": "1 pwen pou chwa 0; sinon 0."
    },
    {
      "id": "NS4-V2-11",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon konsèy lekòl ap deside si l ap kòmanse klas 30 minit pi ta. Yon ti sondaj sou entènèt jwenn 72% nan 50 elèv ki reponn yo sipòte chanjman an; dosye prezans yo montre reta diminye nan de klas ki te eseye orè a pandan yon semèn. Nan 3–5 fraz, pran pozisyon, sèvi ak omwen de prèv, epi eksplike yon limit oswa kont-agiman ak yon mezi pou evalyasyon an.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Repons ka sipòte oswa pa sipòte yon esè; dwe sèvi ak rezilta sondaj la ak done klas pilòt yo, remake ti echantiyon/sèl semèn/oswa patipri, epi pwopoze yon esè pi long ak mezi tankou prezans, aprantisaj ak dòmi.",
      "rubric": "2 pwen: pozisyon klè, de prèv ki sèvi kòrèkteman, limit/kont-agiman ak mezi evalyasyon; 1 pwen si gen pozisyon ak kèk rezon men analiz/plan pa konplè; 0 si pa gen repons ki enpòtan."
    },
    {
      "id": "NS4-V2-12",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon gwoup reklamasyon ke bwè ji zoranj anpeche rim. Nan obsèvasyon yo, 8 sou 40 elèv ki bwè ji te pran rim, kont 12 sou 40 ki pa t bwè ji; yo pa t kontwole dòmi, lave men oswa kontak ak moun malad. Nan 3–5 fraz, evalye fòs reklamasyon an, itilize chif yo, bay yon lòt eksplikasyon posib, epi pwopoze yon tès ki ta bay pi bon prèv.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Gwoup ji a te gen 20% rim; lòt la 30%, yon asosiyasyon men se pa prèv koz. Dòmi, ijyèn, ekspozisyon ka konfonn. Pwopoze gwoup konparab, plizyè patisipan, dire apwopriye ak faktè kontwole; pa dwe fè reklamasyon tretman medikal san prèv.",
      "rubric": "2 pwen: konpare pousantaj yo kòrèkteman, distenge asosiyasyon ak kozalite, mansyone konfizyon epi pwopoze tès kontwole; 1 pwen pou pati nan analiz sa yo; 0 pou repons ki pa enpòtan."
    },
    {
      "id": "NS4-V2-13",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon vil vle plante pye bwa nan lari ki pi cho yo. Kat tanperati montre twa lari asfalt yo anviwon 4°C pi cho pase lari ki gen lonbraj, men mezi yo fèt sèlman yon apremidi; yon sondaj lokal jwenn 18 sou 25 rezidan vle plis lonbraj. Nan 3–5 fraz, bay rekòmandasyon w, sèvi ak toude sous yo, site yon limit, epi dekri kijan pou mezire si pwojè a mache.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Rekòmande pilòt oswa plante selon priyorite; itilize diferans tanperati ak sipò rezidan yo; limit: yon sèl apremidi ak ti sondaj; mezire tanperati nan plizyè jou/estasyon anvan-apre ak swivi rezidan oswa lonbraj.",
      "rubric": "2 pwen: pozisyon, itilizasyon de sous, limit prèv, ak mezi rezilta apwopriye; 1 pwen si repons lan gen kèk eleman men pa konplè; 0 si pa enpòtan."
    },
    {
      "id": "NS4-V2-14",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Nan yon tès sou pon papye, pon ki gen fòm akòdeyon an te kenbe 1.8 kg, 2.0 kg ak 1.7 kg; pon plat la te kenbe 1.0 kg, 1.1 kg ak 0.9 kg. Elèv yo te konstwi pon yo ak papye diferan. Nan 3–5 fraz, esplike sa rezilta yo sijere, kijan materyèl yo limite konklizyon an, epi planifye yon tès amelyore.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Akòdeyon an te pote plis nan twa esè sa yo, men diferans kalite papye konfonn fòm lan. Sèvi ak menm kalite/longè papye, menm lakòl ak sipò; teste plizyè kopi ak ajoute pwa menm jan; konpare mwayèn oswa ranje.",
      "rubric": "2 pwen: entèprete done yo, idantifye varyab materyèl la, epi bay pwotokòl konparatif ki kontwole kondisyon ak plizyè esè; 1 pwen pou kèk men pa tout; 0 si pa enpòtan."
    },
    {
      "id": "NS4-V2-15",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon jounal lekòl ekri: ‘Piske nòt klas la te monte apre nouvo aplikasyon etid la, aplikasyon an lakòz amelyorasyon an.’ Nòt mwayèn lan te pase 68 pou rive 74, men pandan menm mwa a pwofesè a te ajoute sesyon repètisyon. Nan 3–5 fraz, evalye agiman an, sèvi ak valè yo, bay yon lòt kòz posib, epi pwopoze done ki ta ede separe de efè yo.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Nòt la ogmante 6 pwen, men de entèvansyon te fèt ansanm; repètisyon ka kontribye. Konpare klas oswa peryòd ki sanble ak/oswa fè aplikasyon an varye pandan repètisyon kenbe menm jan; swiv nòt ak itilizasyon.",
      "rubric": "2 pwen: itilize chanjman 6 pwen an, rekonèt kozalite pa etabli, idantifye repètisyon kòm konfizyon epi pwopoze konparezon/done apwopriye; 1 pwen pou analiz pasyèl; 0 si pa enpòtan."
    },
    {
      "id": "NS4-V2-16",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon ekip mezire dlo nan de pwen rivyè: anlè vil la, 2 nan 10 echantiyon depase limit klète yo; anba vil la, 7 nan 10 depase limit la. Pa gen mezi anvan konstriksyon yon nouvo mache, epi lapli te diferan jou echantiyon yo. Nan 3–5 fraz, prezante konklizyon pridan, eksplike limit yo, epi pwopoze yon plan pou detèmine sous pwoblèm nan.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Gen plis depasman anba vil la nan echantiyon yo; sa pa pwouve mache a se sous la. Tan, lapli, lòt sous polisyon ak absans done anvan yo limite. Repete echantiyon an menm tan anwo/anba ak kontwòl kote, anvan-apre konstriksyon oswa egzamine lòt sous.",
      "rubric": "2 pwen: konpare 2/10 ak 7/10 san reklame kòz san prèv, idantifye omwen yon limit, pwopoze mezi konparatif repete; 1 pwen si pati nan sa yo prezan; 0 sinon."
    },
    {
      "id": "NS4-V2-17",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "De tèmomèt mezire menm chanm nan pandan yon èdtan. Tèmomèt A bay 25, 25, 26, 25°C; tèmomèt B bay 22, 23, 22, 23°C. Nan 3–5 fraz, di sa done yo pèmèt ou konkli sou konsistans ak akò, idantifye sa yo pa di sou presizyon, epi sijere kijan pou verifye yo.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "A ak B chak bay valè ki konsistan youn ak lòt men yo pa dakò, B anviwon 3°C pi ba. San referans kalibre nou pa konnen kilès ki egzak. Tcheke nan dlo/bath referans oswa kont tèmomèt kalibre, repete mezi ansanm.",
      "rubric": "2 pwen: separe konsistans ak presizyon, rekonèt dezakò apeprè 3°C epi sijere verifikasyon ak referans kalibre/repete; 1 pwen pou analiz pasyèl; 0 sinon."
    },
    {
      "id": "NS4-V2-18",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon komite ap chwazi ant de plan pou redui fatra. Plan A koute 20,000 goud epi tès yon mwa diminye fatra 12%; Plan B koute 12,000 goud epi tès la diminye fatra 7%. Tès yo te fèt nan lekòl diferan ki gen kantite elèv diferan. Nan 3–5 fraz, rekòmande yon fason pou deside, konpare done yo san depase sa yo di, epi pwopoze mezi pou yon tès jis.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "A gen pi gwo rediksyon rapòte ak pi gwo pri; B pi bon mache. Pa ka konpare efikasite san kantite baz/echèl lekòl yo. Repete nan menm oswa lekòl konparab, kalkile fatra pa elèv ak pri pou chak pousantaj oswa kantite redui, evalye sou plis pase yon mwa.",
      "rubric": "2 pwen: konsidere tou de rediksyon ak pri, idantifye echèl lekòl kòm limit, pwopoze mezi nòmalize/tès konparab; 1 pwen pou repons pasyèl; 0 sinon."
    },
    {
      "id": "NS4-V2-19",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Nan yon klas, 16 elèv te chwazi mache lekòl epi 9 te chwazi bis. Elèv ki mache yo te rapòte mwayèn 8 minit reta chak semèn; sa ki nan bis yo, 5 minit. Orè lekòl ak distans kay pa te mezire. Nan 3–5 fraz, evalye si done yo jistifye pou blame bis la pou reta, dekri de lòt enfliyans posib, epi di ki done pou ranmase.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Non; mache yo gen plis reta mwayèn nan done yo, kidonk yo pa jistifye blame bis la. Distans, move tan, orè, wout oswa definisyon reta ka enfliyanse. Ranmase distans, reta endividyèl sou plizyè jou, kondisyon ak lè depa.",
      "rubric": "2 pwen: itilize konparezon an san move entèpretasyon, evite koz san prèv, bay lòt varyab epi pwopoze done konparatif; 1 pwen pou kèk eleman; 0 sinon."
    },
    {
      "id": "NS4-V2-20",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon kanpay afiche de chif pou sipòte yon pwogram manje midi: 90 elèv te enskri epi sondaj la di 80% moun ki te reponn yo renmen meni an. Sondaj la te voye sèlman bay elèv ki te pran manje a, epi 45 sou 90 te reponn. Nan 3–5 fraz, di kisa chif yo soutni, kisa yo pa soutni, epi konseye yon fason pou jwenn opinyon ki pi reprezantan.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "90 enskri; 80% nan 45 repondan renmen meni an (36 moun si pousantaj egzak). Sa pa reprezante tout lekòl la oswa moun ki pa manje a; patipri repons. Sondaj anonim pou tout elèv, plizyè fason reponn, rapòte to repons ak gwoup.",
      "rubric": "2 pwen: entèprete denominatè 45 kòrèkteman, idantifye patipri echantiyon/repons, epi bay metòd pi reprezantan; 1 pwen si gen kèk eleman; 0 sinon."
    },
    {
      "id": "NS4-V2-21",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Nan yon eksperyans sou jèrm, gwoup ki te gen limyè te bay 18, 20, 17 jèrm; gwoup nan fènwa te bay 12, 13, 11. Twa plato nan limyè a te resevwa plis dlo pase plato fènwa yo. Nan 3–5 fraz, entèprete diferans lan, eksplike poukisa li pa izole efè limyè a, epi bay yon koreksyon nan metòd la.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Gwoup limyè a gen plis jèrm nan obsèvasyon sa yo (mwayèn 18.3 kont 12), men dlo a se yon varyab konfonn. Bay menm kantite dlo, menm grenn/plato, repete tès la; sèlman limyè chanje.",
      "rubric": "2 pwen: entèprete tandans ak/oswa mwayèn byen, idantifye dlo kòm konfizyon, pwopoze metòd kontwole; 1 pwen pou de nan twa eleman; 0 sinon."
    },
    {
      "id": "NS4-V2-22",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon jounal anonse: ‘Tès nouvo fason pou anseye a te yon siksè.’ Nan tès final la, 22 sou 30 elèv te jwenn omwen 70%; pa gen nòt anvan, gwoup konparezon, ni done sou elèv ki te absan yo. Nan 3–5 fraz, evalye si mo ‘siksè’ a jistifye, sèvi ak fraksyon an, epi presize ki prèv siplemantè ki ta ranfòse jijman an.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "22/30 apeprè 73.3% te rive nan papòt la, men san nòt anvan oswa gwoup konparezon pa ka di nouvo metòd la lakòz sa. Absans ak nivo difikilte tès la pa konnen. Bezwen mezi anvan-apre, klas konparezon konparab, ak prezans/done tout elèv.",
      "rubric": "2 pwen: kalkile/entèprete anviwon 73%, kritike reklamasyon koz/siksè ak limit yo, epi mande prèv konparezon apwopriye; 1 pwen pou analiz pasyèl; 0 sinon."
    },
    {
      "id": "NS4-V2-23",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon klas teste twa materyèl pou kenbe glas frèt pandan 30 minit. Ogmantasyon tanperati a: twal 6°C, papye 9°C, papye aliminyòm 7°C. Yo te sèvi ak yon sèl kib glas pou chak materyèl, epi kib yo pa t menm gwosè. Nan 3–5 fraz, idantifye materyèl ki te bay pi bon rezilta nan done sa yo, eksplike limit konparezon an, epi konsevwa tès repete ki pi jis.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Twal la te gen pi piti ogmantasyon tanperati nan mezi sa yo. Gwo diferans nan gwosè kib la ak yon sèl esè fè konparezon an ensèten. Sèvi ak kib menm mas, menm kote/tan, materyèl menm epesè, plizyè esè ak mwayèn.",
      "rubric": "2 pwen: chwazi twal dapre pi piti ogmantasyon an, idantifye gwosè/repete kòm limit, pwopoze kontwòl ak plizyè esè; 1 pwen pou kèk eleman; 0 sinon."
    },
    {
      "id": "NS4-V2-24",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon rapò di zòn ki toupre wout prensipal la gen 14 ka tous pa 100 moun, tandiske zòn ki lwen an gen 8 ka pa 100. Done yo te kolekte nan de sezon diferan, epi rapò a pa bay laj moun yo ni kantite jou siveyans lan. Nan 3–5 fraz, bay yon konklizyon pridan, nonmen limit ki pi enpòtan yo, epi pwopoze kijan pou teste si ekspozisyon bò wout la gen relasyon ak tous.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Rapòte pi gwo pousantaj nan zòn bò wout la, men diferans lan pa pwouve kòz. Sezon, laj, dire siveyans ak lòt faktè ka chanje risk. Mezire toude zòn an menm sezon/dire, ajiste oswa matche laj, pran mezi lè/polisyon epi kolekte plis done.",
      "rubric": "2 pwen: fè konparezon 14 vs 8 san deklarasyon koz, idantifye limit sezon/laj/dire, pwopoze etid konparatif kontwole; 1 pwen pou analiz pasyèl; 0 sinon."
    },
    {
      "id": "NS4-V2-25",
      "subject": "Refleksyon",
      "language": "ht",
      "type": "long",
      "prompt": "Yon lekòl gen bidjè pou swa mete plis limyè nan lakou a, swa anboche yon siveyan anplis. Nan sondaj 40 elèv, 26 di yo santi yo pi an sekirite ak bon limyè; nan dosye ensidan yo, 3 ensidan te fèt nan lakou a pandan sis mwa, men pa gen enfòmasyon sou lè oswa kote egzak yo. Nan 3–5 fraz, bay yon premye desizyon oswa rekòmandasyon pou pilòt, sèvi ak done yo, rekonèt sa ki manke, epi chwazi yon rezilta pou kontwole.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Nenpòt rekòmandasyon pridan ak jistifikasyon akseptab. Sondaj la se 65% nan moun ki reponn; twa ensidan pa konekte klèman ak limyè/siveyans. Manke detay tan/kote, reprezantan sondaj. Pilòt limyè/siveyan, suiv ensidan kote/tan, sondaj anonim repete ak mezi itilizasyon.",
      "rubric": "2 pwen: pozisyon/pilòt klè, sèvi ak done san twòp reklamasyon, nonmen limit epi bay mezi rezilta ki enpòtan; 1 pwen pou pati nan sa yo; 0 sinon."
    },
    {
      "id": "NS4-V2-26",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon lekòl achte 18 bwat kreyon; chak bwat gen 24 kreyon. Li distribye 275 kreyon epi mete sa ki rete yo egalman nan 7 sal. Konbyen kreyon chak sal resevwa, epi konbyen ki rete apre distribisyon an? Montre etap kalkil yo. Montre tout etap yo, jistifye fòmil la, konsève inite yo, epi tcheke repons lan ak yon estimasyon oswa yon kalkil ranvèse.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "18 × 24 = 432 kreyon. 432 − 275 = 157. 157 ÷ 7 = 22 rès 3. Chak sal resevwa 22; 3 rete.",
      "rubric": "2 pwen pou repons ak etap kòrèk (22 chak, 3 rete); 1 pwen si metòd prensipal bon men gen yon erè aritmetik limite; 0 si pa gen metòd/repons itil."
    },
    {
      "id": "NS4-V2-27",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon tank gen 240 lit dlo. Premye jou a yo sèvi ak 3/8 dlo ki te nan tank lan; dezyèm jou a yo sèvi ak 25% dlo ki rete apre premye jou a. Konbyen lit ki rete apre de jou yo? Montre chak etap. Montre tout etap yo, jistifye fòmil la, konsève inite yo, epi tcheke repons lan ak yon estimasyon oswa yon kalkil ranvèse.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Premye jou: (3/8) × 240 = 90 L; rete 150 L. Dezyèm jou: 25% × 150 = 37.5 L; rete 112.5 L.",
      "rubric": "2 pwen pou kalkil etap yo ak 112.5 L; 1 pwen si youn nan etap yo kòrèk men gen erè kalkil; 0 si pa gen rezònman valab."
    },
    {
      "id": "NS4-V2-28",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Pri yon valiz se 2,400 goud. Magazen an bay 15% rabè, epi apre rabè a li ajoute 10% taks sou nouvo pri a. Ki pri final la? Montre poukisa ou pa ka senpleman soustrè 5% nan pri orijinal la. Montre tout etap yo, jistifye fòmil la, konsève inite yo, epi tcheke repons lan ak yon estimasyon oswa yon kalkil ranvèse.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Rabè: 0.15 × 2400 = 360; nouvo pri 2040 goud. Taks: 0.10 × 2040 = 204; total 2244 goud. Pousantaj yo aplike sou baz diferan; pri final la pa 95% pri orijinal la.",
      "rubric": "2 pwen pou aplike taks sou pri apre rabè epi jwenn 2,244 goud ak eksplikasyon; 1 pwen si metòd la prèske kòrèk men gen erè; 0 sinon."
    },
    {
      "id": "NS4-V2-29",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Pou yon aktivite, twa fwa plis tikè timoun pase tikè granmoun te vann. Yo vann 96 tikè an total. Tikè timoun koute 150 goud epi tikè granmoun koute 250 goud. Jwenn kantite chak kalite tikè ak lajan total yo ranmase. Montre ekwasyon oswa etap ou yo. Montre tout etap yo, jistifye fòmil la, konsève inite yo, epi tcheke repons lan ak yon estimasyon oswa yon kalkil ranvèse.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Se pou granmoun x, timoun 3x. 4x = 96, x = 24 granmoun; 72 timoun. Revni = 24×250 + 72×150 = 6000 + 10800 = 16800 goud.",
      "rubric": "2 pwen pou kantite yo (24 ak 72) ak revni 16,800 goud; 1 pwen pou ekwasyon/relasyon bon men ak yon erè; 0 sinon."
    },
    {
      "id": "NS4-V2-30",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon jaden rektangilè mezire 12 m pa 8 m. Yo vle mete kloti toutotou li men yo kite yon ouvèti 2 m pou pòtay la. Kloti a koute 350 goud pa mèt. Konbyen mèt kloti yo bezwen, epi ki pri total la? Si yo gen 14,000 goud, konbyen lajan k ap rete? Montre kalkil yo. Montre tout etap yo, jistifye fòmil la, konsève inite yo, epi tcheke repons lan ak yon estimasyon oswa yon kalkil ranvèse.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Perimèt = 2(12+8)=40 m. Kloti nesesè=40−2=38 m. Pri=38×350=13,300 goud. Rès=14,000−13,300=700 goud.",
      "rubric": "2 pwen pou perimèt, soustraksyon ouvèti, pri ak rès kòrèk (38 m; 13,300; 700); 1 pwen pou metòd prensipal bon men erè limite; 0 sinon."
    },
    {
      "id": "NS4-V2-31",
      "subject": "Anglè",
      "language": "en",
      "type": "short",
      "prompt": "Maya read 18 pages on Monday and 27 pages on Tuesday. How many more pages did she read on Tuesday than on Monday? Use the context and grammatical evidence carefully; distinguish the best supported interpretation from a guess and do not add facts.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "9 pages.",
      "rubric": "1 point for 9 pages (or 9); 0 otherwise."
    },
    {
      "id": "NS4-V2-32",
      "subject": "Anglè",
      "language": "en",
      "type": "short",
      "prompt": "Choose the correct word to complete the sentence: ‘The children ___ their project before the bell rang.’ Write only the missing word. Use the context and grammatical evidence carefully; distinguish the best supported interpretation from a guess and do not add facts.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "finished",
      "rubric": "1 point for ‘finished’; 0 otherwise."
    },
    {
      "id": "NS4-V2-33",
      "subject": "Anglè",
      "language": "en",
      "type": "short",
      "prompt": "A notice says, ‘Return borrowed books by Friday so other students can use them.’ What is the main reason students should return the books by Friday? Use the context and grammatical evidence carefully; distinguish the best supported interpretation from a guess and do not add facts.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "So other students can use the books.",
      "rubric": "1 point for stating that other students need/use the books; 0 otherwise."
    },
    {
      "id": "NS4-V2-34",
      "subject": "Panyòl",
      "language": "es",
      "type": "short",
      "prompt": "Lucía tenía 14 lápices y prestó 5 a su amiga. ¿Cuántos lápices le quedan? Usa el contexto y las pistas gramaticales; distingue la interpretación mejor sustentada de una suposición y no añadas datos.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "9 lápices.",
      "rubric": "1 punto por 9; 0 en caso contrario."
    },
    {
      "id": "NS4-V2-35",
      "subject": "Panyòl",
      "language": "es",
      "type": "short",
      "prompt": "Completa la oración con la forma correcta: ‘Ayer nosotros ___ al parque.’ (ir) Usa el contexto y las pistas gramaticales; distingue la interpretación mejor sustentada de una suposición y no añadas datos.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "fuimos",
      "rubric": "1 punto por ‘fuimos’; 0 en caso contrario."
    },
    {
      "id": "NS4-V2-36",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Noe a, ki gwo estrikti Noe te bati pou pwoteje fanmi li ak bèt yo kont delij la? Separe sa kestyon an di ak entèpretasyon; sèvi ak detay oswa prensip ki pi solid pou soutni repons lan.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Bwat la / lach la.",
      "rubric": "1 pwen pou ‘bwat’ oswa ‘lach’; 0 sinon."
    },
    {
      "id": "NS4-V2-37",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa David ak Golyat la, ak ki zouti David te frape Golyat anvan li te pran epe a? Separe sa kestyon an di ak entèpretasyon; sèvi ak detay oswa prensip ki pi solid pou soutni repons lan.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yon fistibal ak yon wòch.",
      "rubric": "1 pwen si repons lan mansyone fistibal ak wòch; 0 sinon."
    },
    {
      "id": "NS4-V2-38",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan ki vil yo rakonte Jezi te fèt, dapre istwa Nwèl ki nan Evanjil yo? Separe sa kestyon an di ak entèpretasyon; sèvi ak detay oswa prensip ki pi solid pou soutni repons lan.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Betleyèm.",
      "rubric": "1 pwen pou Betleyèm; 0 sinon."
    },
    {
      "id": "NS4-V2-39",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa parabòl bon Samariten an, ki kalite aksyon Samariten an te fè pou ede moun ki te blese a? Bay yon egzanp aksyon li te fè. Separe sa kestyon an di ak entèpretasyon; sèvi ak detay oswa prensip ki pi solid pou soutni repons lan.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Li te pran swen blesi li, transpòte li, mennen li nan yon otèl/abri, oswa peye pou swen li.",
      "rubric": "1 pwen pou omwen yon aksyon èd ki koresponn ak istwa a; 0 sinon."
    },
    {
      "id": "NS4-V2-40",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Egzòd la, ki lanmè pèp Izrayèl la te travèse pandan y ap kite peyi Lejip? Separe sa kestyon an di ak entèpretasyon; sèvi ak detay oswa prensip ki pi solid pou soutni repons lan.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Lanmè Wouj la (oswa Lanmè Reed/Siv la, selon tradiksyon).",
      "rubric": "1 pwen pou Lanmè Wouj oswa ekivalan tradiksyon an; 0 sinon."
    },
    {
      "id": "NS4-V2-41",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Jona a, ki kalite gwo bèt ki te vale Jona? Separe sa kestyon an di ak entèpretasyon; sèvi ak detay oswa prensip ki pi solid pou soutni repons lan.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Yon gwo pwason (tèks la pa presize espès la).",
      "rubric": "1 pwen pou ‘gwo pwason’ oswa ‘gwo bèt lanmè’; 0 sinon."
    },
    {
      "id": "NS4-V2-42",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Dapre istwa kreyasyon an nan Jenèz, konbyen jou yo dekri anvan jou repo a, lè Bondye te sispann travay la? Separe sa kestyon an di ak entèpretasyon; sèvi ak detay oswa prensip ki pi solid pou soutni repons lan.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Sis jou travay, apre sa setyèm jou a kòm jou repo.",
      "rubric": "1 pwen pou sis jou anvan setyèm jou repo a; 0 sinon."
    },
    {
      "id": "NS4-V2-43",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Moyiz kòm tibebe a, ki kote manman li te mete panyen an pou kache li? Separe sa kestyon an di ak entèpretasyon; sèvi ak detay oswa prensip ki pi solid pou soutni repons lan.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Nan mitan wozo/boujon yo bò rivyè a (Nil la).",
      "rubric": "1 pwen pou nan wozo yo bò larivyè; 0 sinon."
    },
    {
      "id": "NS4-V2-44",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Ki disip Bib la rakonte ki te nye li te konnen Jezi twa fwa anvan kòk la chante? Separe sa kestyon an di ak entèpretasyon; sèvi ak detay oswa prensip ki pi solid pou soutni repons lan.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Pyè.",
      "rubric": "1 pwen pou Pyè; 0 sinon."
    },
    {
      "id": "NS4-V2-45",
      "subject": "Bib",
      "language": "ht",
      "type": "short",
      "prompt": "Nan istwa Jezi bay foul la manje a, ki de kalite manje yo te pataje an kantite limite anvan anpil moun te manje? Separe sa kestyon an di ak entèpretasyon; sèvi ak detay oswa prensip ki pi solid pou soutni repons lan.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Pen ak pwason.",
      "rubric": "1 pwen si repons lan bay pen ak pwason; 0 sinon."
    },
    {
      "id": "NS4-V2-46",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Nan fraz ‘Pwofesè a bay timoun yo liv yo’, idantifye vèb la. Analize nuans mo yo nan kontèks la, esplike chwa a byen presi, epi pa ajoute yon siyifikasyon fraz la pa genyen.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "bay",
      "rubric": "1 pwen pou ‘bay’; 0 sinon."
    },
    {
      "id": "NS4-V2-47",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Ekri mo ‘vit’ la nan fòm konparatif pou di yon bagay pi vit pase yon lòt. Analize nuans mo yo nan kontèks la, esplike chwa a byen presi, epi pa ajoute yon siyifikasyon fraz la pa genyen.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "pi vit",
      "rubric": "1 pwen pou ‘pi vit’; 0 sinon."
    },
    {
      "id": "NS4-V2-48",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Mete siy ponktiyasyon ki apwopriye nan fen kesyon sa a: ‘Ki lè bis la rive’ Analize nuans mo yo nan kontèks la, esplike chwa a byen presi, epi pa ajoute yon siyifikasyon fraz la pa genyen.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "?",
      "rubric": "1 pwen pou pwen entèwogasyon; 0 sinon."
    },
    {
      "id": "NS4-V2-49",
      "subject": "Franse",
      "language": "fr",
      "type": "short",
      "prompt": "Complète avec le bon article: ‘___ école est près de la maison.’ Analysez le contexte et les indices grammaticaux; retenez l’interprétation la mieux fondée sans ajouter de faits.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "L’ (L’école).",
      "rubric": "1 point pour ‘L’ ou ‘L’école’; 0 sinon."
    },
    {
      "id": "NS4-V2-50",
      "subject": "Franse",
      "language": "fr",
      "type": "short",
      "prompt": "Paul a 12 oranges et en donne 4 à sa sœur. Combien d’oranges lui reste-t-il? Analysez le contexte et les indices grammaticaux; retenez l’interprétation la mieux fondée sans ajouter de faits.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "8 oranges.",
      "rubric": "1 point pour 8; 0 sinon."
    }
  ]
};
