export type AssessmentQuestionType = "mcq" | "short" | "long";
export type AdmissionAssessmentAnswer = { questionId: string; value: number | string | null };
export type AssessmentQuestion = {
  id: string; subject: string; language: "ht" | "fr" | "en" | "es"; type: AssessmentQuestionType;
  prompt: string; choices: string[]; correctIndex: number; answerGuide: string; rubric: string;
};

import { extendedAssessmentBank } from "./admissionAssessmentBankV2";

const privateBank: Record<string, AssessmentQuestion[]> = {
  "7e AF": [
    {
      "id": "7eAF-01",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki mo ki vle di kontrè ak «rapid»?",
      "choices": [
        "vit",
        "dousman",
        "fò",
        "byen"
      ],
      "correctIndex": 1,
      "answerGuide": "dousman",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-02",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yè, apre lekòl, timoun yo ___ nan lakou a.",
      "choices": [
        "te jwe",
        "ap jwe",
        "jwe",
        "pral jwe"
      ],
      "correctIndex": 0,
      "answerGuide": "te jwe",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-03",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan fraz «Mika pote yon liv», kiyès ki fè aksyon pote a?",
      "choices": [
        "Mika",
        "liv",
        "pote",
        "yon"
      ],
      "correctIndex": 0,
      "answerGuide": "Mika",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-04",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Lapli t ap tonbe, se poutèt sa Naya pran parapli li. Poukisa Naya pran parapli a?",
      "choices": [
        "Paske lapli t ap tonbe",
        "Paske li t ap fè cho",
        "Paske li t ap dòmi",
        "Paske li t ap manje"
      ],
      "correctIndex": 0,
      "answerGuide": "Paske lapli t ap tonbe",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-05",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki fraz ki poze yon kesyon epi ki gen ponktiyasyon kòrèk?",
      "choices": [
        "Ki lè bis la rive?",
        "Ki lè bis la rive.",
        "Ki lè bis la rive,",
        "Ki lè bis la rive!"
      ],
      "correctIndex": 0,
      "answerGuide": "Ki lè bis la rive?",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-06",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Complète la phrase : « Nous ___ à l'école chaque matin. »",
      "choices": [
        "allez",
        "allons",
        "va",
        "vais"
      ],
      "correctIndex": 1,
      "answerGuide": "allons",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-07",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Complète la phrase : « ___ arbre du jardin est très grand. »",
      "choices": [
        "Le",
        "La",
        "L'",
        "Les"
      ],
      "correctIndex": 2,
      "answerGuide": "L'",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-08",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Complète la phrase : « Les enfants ___ dans la cour. »",
      "choices": [
        "joue",
        "jouent",
        "jouons",
        "jouez"
      ],
      "correctIndex": 1,
      "answerGuide": "jouent",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-09",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Quel mot signifie presque la même chose que « heureux » ?",
      "choices": [
        "content",
        "fatigué",
        "inquiet",
        "malade"
      ],
      "correctIndex": 0,
      "answerGuide": "content",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-10",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Malo possède 12 billes. Il en donne 5 à sa sœur. Combien de billes lui reste-t-il ?",
      "choices": [
        "5",
        "6",
        "7",
        "17"
      ],
      "correctIndex": 2,
      "answerGuide": "7",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-11",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Konbyen twa ka nan 20 egal?",
      "choices": [
        "5",
        "10",
        "15",
        "18"
      ],
      "correctIndex": 2,
      "answerGuide": "15",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-12",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Si 2x + 5 = 17, ki valè x genyen?",
      "choices": [
        "5",
        "6",
        "11",
        "22"
      ],
      "correctIndex": 1,
      "answerGuide": "6",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-13",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon rektang gen longè 8 cm ak lajè 5 cm. Ki perimèt li?",
      "choices": [
        "13 cm",
        "26 cm",
        "40 cm",
        "80 cm"
      ],
      "correctIndex": 1,
      "answerGuide": "26 cm",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-14",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki rezilta 2,35 + 1,8?",
      "choices": [
        "4,05",
        "4,15",
        "3,15",
        "4,25"
      ],
      "correctIndex": 1,
      "answerGuide": "4,15",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-15",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki nonb ki vini apre nan seri sa a: 4, 7, 10, 13, ___?",
      "choices": [
        "14",
        "15",
        "16",
        "17"
      ],
      "correctIndex": 2,
      "answerGuide": "16",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-16",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan presyon nòmal, nan ki tanperati dlo pi jele?",
      "choices": [
        "0 °C",
        "10 °C",
        "100 °C",
        "−10 °C"
      ],
      "correctIndex": 0,
      "answerGuide": "0 °C",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-17",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon elèv mete de plant menm kalite nan menm kondisyon, men youn rete nan fè nwa. Ki faktè elèv la ap chanje pou teste efè limyè a?",
      "choices": [
        "Kantite limyè",
        "Kalite plant lan",
        "Kantite dlo pou chak plant",
        "Gwosè po yo"
      ],
      "correctIndex": 0,
      "answerGuide": "Kantite limyè",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-18",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan chèn alimantè zèb → lapen → malfini, ki òganis ki pwodui pwòp manje li?",
      "choices": [
        "Zèb",
        "Lapen",
        "Malfini",
        "Tout twa"
      ],
      "correctIndex": 0,
      "answerGuide": "Zèb",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-19",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki mouvman Latè sou pwòp aks li ki lakòz lajounen ak lannuit?",
      "choices": [
        "Wotasyon",
        "Revolisyon alantou Solèy la",
        "Vibrasyon",
        "Elajisman"
      ],
      "correctIndex": 0,
      "answerGuide": "Wotasyon",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "7eAF-20",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan seri 2, 4, 7, 8, 10, ki nonb ki pa suiv menm kalite règ ak lòt yo, paske li se yon nonb enpè?",
      "choices": [
        "2",
        "4",
        "7",
        "8"
      ],
      "correctIndex": 2,
      "answerGuide": "7",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    }
  ],
  "8e AF": [
    {
      "id": "8eAF-01",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki mo ki pi pre sans mo « rapid » la?",
      "choices": [
        "Vit",
        "Dous",
        "Lou",
        "Trankil"
      ],
      "correctIndex": 0,
      "answerGuide": "Vit",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-02",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yè, elèv yo ___ yon liv nan bibliyotèk la.",
      "choices": [
        "li",
        "te li",
        "ap li",
        "pral li"
      ],
      "correctIndex": 1,
      "answerGuide": "te li",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-03",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Mika te pran parapli paske syèl la te nwa e lapli t ap tonbe. Poukisa Mika te pran parapli?",
      "choices": [
        "Paske li t ap ale lekòl",
        "Paske lapli t ap tonbe",
        "Paske solèy la t ap boule",
        "Paske li te bezwen li pou pote liv"
      ],
      "correctIndex": 1,
      "answerGuide": "Paske lapli t ap tonbe",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-04",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki fraz ki ekri kòrèkteman?",
      "choices": [
        "Lendi, nou pral vizite mize a.",
        "lendi nou pral vizite mize a",
        "Lendi nou pral vizite mize a,",
        "lendi, Nou pral vizite mize a."
      ],
      "correctIndex": 0,
      "answerGuide": "Lendi, nou pral vizite mize a.",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-05",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan fraz «Ti zwazo a chante dousman», ki mo ki dekri fason zwazo a chante?",
      "choices": [
        "Ti",
        "Zwazo",
        "Chante",
        "Dousman"
      ],
      "correctIndex": 3,
      "answerGuide": "Dousman",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-06",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Complète la phrase : « Les élèves ___ leurs devoirs après le cours. »",
      "choices": [
        "fait",
        "fais",
        "font",
        "faisons"
      ],
      "correctIndex": 2,
      "answerGuide": "font",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-07",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Quel mot signifie presque la même chose que « heureux » ?",
      "choices": [
        "Joyeux",
        "Fatigué",
        "Lent",
        "Froid"
      ],
      "correctIndex": 0,
      "answerGuide": "Joyeux",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-08",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Complète la phrase : « Hier, nous ___ au marché. »",
      "choices": [
        "sommes allés",
        "allons",
        "irons",
        "allez"
      ],
      "correctIndex": 0,
      "answerGuide": "sommes allés",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-09",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Le train part à 8 h. Lina arrive à la gare à 7 h 30. Combien de temps avant le départ arrive-t-elle ?",
      "choices": [
        "15 minutes",
        "30 minutes",
        "1 heure",
        "1 heure 30 minutes"
      ],
      "correctIndex": 1,
      "answerGuide": "30 minutes",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-10",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Choisis l'adjectif qui complète correctement la phrase : « Elle porte une robe ___. »",
      "choices": [
        "bleu",
        "bleue",
        "bleus",
        "bleues"
      ],
      "correctIndex": 1,
      "answerGuide": "bleue",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-11",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Konbyen 3/4 + 1/8 bay?",
      "choices": [
        "4/12",
        "5/8",
        "7/8",
        "1"
      ],
      "correctIndex": 2,
      "answerGuide": "7/8",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-12",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Rezoud ekwasyon an: 3x + 5 = 20. Ki valè x?",
      "choices": [
        "3",
        "5",
        "8",
        "15"
      ],
      "correctIndex": 1,
      "answerGuide": "5",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-13",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon rektang mezire 9 cm longè ak 4 cm lajè. Ki perimèt li?",
      "choices": [
        "13 cm",
        "18 cm",
        "26 cm",
        "36 cm"
      ],
      "correctIndex": 2,
      "answerGuide": "26 cm",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-14",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Kat kaye koute 200 goud an total, epi yo tout gen menm pri. Konbyen yon kaye koute?",
      "choices": [
        "25 goud",
        "50 goud",
        "100 goud",
        "800 goud"
      ],
      "correctIndex": 1,
      "answerGuide": "50 goud",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-15",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki pwochen nonb nan seri sa a: 2, 5, 8, 11, ___?",
      "choices": [
        "12",
        "13",
        "14",
        "15"
      ],
      "correctIndex": 2,
      "answerGuide": "14",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-16",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki sous enèji prensipal plant vèt yo itilize pou fabrike manje yo?",
      "choices": [
        "Limyè solèy",
        "Son",
        "Van",
        "Lalin"
      ],
      "correctIndex": 0,
      "answerGuide": "Limyè solèy",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-17",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Lè dlo likid chofe ase epi li tounen vapè, ki chanjman ki fèt?",
      "choices": [
        "Li tounen glas",
        "Li evapore",
        "Li vin tè",
        "Li disparèt nèt"
      ],
      "correctIndex": 1,
      "answerGuide": "Li evapore",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-18",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki mouvman Latè ki lakòz lajounen ak lannuit?",
      "choices": [
        "Latè ap vire sou aks li",
        "Latè ap elaji",
        "Lalin ap vire sou aks li",
        "Solèy la ap vire toutotou Latè"
      ],
      "correctIndex": 0,
      "answerGuide": "Latè ap vire sou aks li",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-19",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Tout mamifè respire. Balèn se yon mamifè. Ki konklizyon ki lojik?",
      "choices": [
        "Balèn respire",
        "Balèn se yon pwason ki pa respire",
        "Se sèlman balèn ki respire",
        "Balèn pa bezwen lè"
      ],
      "correctIndex": 0,
      "answerGuide": "Balèn respire",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "8eAF-20",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon charyo kanpe. Ki aksyon ki ka fè charyo a kòmanse deplase?",
      "choices": [
        "Pouse charyo a",
        "Gade charyo a",
        "Mezire charyo a",
        "Kouvri charyo a"
      ],
      "correctIndex": 0,
      "answerGuide": "Pouse charyo a",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    }
  ],
  "9e AF": [
    {
      "id": "9eAF-01",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan fraz «Kouri vit pou w rive alè», ki sans mo «vit» genyen?",
      "choices": [
        "Rapidman",
        "An silans",
        "Byen lwen",
        "Dousman"
      ],
      "correctIndex": 0,
      "answerGuide": "Rapidman",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-02",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Chwazi fraz ki ekri kòrèkteman.",
      "choices": [
        "Timoun yo ap li liv la.",
        "Timoun yo li ap liv la.",
        "Timoun yo ap liv la li.",
        "Timoun ap li yo liv la."
      ],
      "correctIndex": 0,
      "answerGuide": "Timoun yo ap li liv la.",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-03",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki fraz ki pale de yon sèl zwazo?",
      "choices": [
        "Zwazo a ap chante.",
        "Zwazo yo ap chante.",
        "Plizyè zwazo ap chante.",
        "Anpil zwazo ap chante."
      ],
      "correctIndex": 0,
      "answerGuide": "Zwazo a ap chante.",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-04",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ranpli fraz la ak mo ki pi apwopriye a: «Mwen te vle soti, ___ lapli t ap tonbe.»",
      "choices": [
        "men",
        "paske",
        "epi",
        "oswa"
      ],
      "correctIndex": 0,
      "answerGuide": "men",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-05",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Lina mete grenn yo nan tè. Apre sa, li wouze yo chak jou. Ki sa Lina fè an premye?",
      "choices": [
        "Li mete grenn yo nan tè.",
        "Li wouze grenn yo chak jou.",
        "Li ranmase fwi yo.",
        "Li retire grenn yo nan tè a."
      ],
      "correctIndex": 0,
      "answerGuide": "Li mete grenn yo nan tè.",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-06",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Complétez la phrase : « Nous ___ au marché chaque samedi. »",
      "choices": [
        "allons",
        "allez",
        "vont",
        "aller"
      ],
      "correctIndex": 0,
      "answerGuide": "allons",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-07",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Complétez correctement : « Les fleurs sont ___. »",
      "choices": [
        "belles",
        "beau",
        "belle",
        "beaux"
      ],
      "correctIndex": 0,
      "answerGuide": "belles",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-08",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Quel est le contraire du verbe « commencer » ?",
      "choices": [
        "finir",
        "continuer",
        "entrer",
        "chercher"
      ],
      "correctIndex": 0,
      "answerGuide": "finir",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-09",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Paul a fermé la fenêtre parce qu'il faisait froid. Pourquoi a-t-il fermé la fenêtre ?",
      "choices": [
        "Parce qu'il faisait froid.",
        "Parce qu'il pleuvait.",
        "Parce qu'il faisait chaud.",
        "Parce qu'il voulait ouvrir la porte."
      ],
      "correctIndex": 0,
      "answerGuide": "Parce qu'il faisait froid.",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-10",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Complétez la phrase : « Nous avons besoin ___ dictionnaire. »",
      "choices": [
        "d'un",
        "de un",
        "à un",
        "un de"
      ],
      "correctIndex": 0,
      "answerGuide": "d'un",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-11",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Konbyen 3/4 + 1/8 egal?",
      "choices": [
        "7/8",
        "4/12",
        "5/8",
        "1"
      ],
      "correctIndex": 0,
      "answerGuide": "7/8",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-12",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Rezoud ekwasyon sa a: 3x + 5 = 20. Ki valè x?",
      "choices": [
        "5",
        "15",
        "25/3",
        "3"
      ],
      "correctIndex": 0,
      "answerGuide": "5",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-13",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon rektang gen longè 8 cm ak lajè 5 cm. Ki perimèt rektang lan?",
      "choices": [
        "26 cm",
        "13 cm",
        "40 cm",
        "16 cm"
      ],
      "correctIndex": 0,
      "answerGuide": "26 cm",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-14",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Konbyen 15% nan 200 ye?",
      "choices": [
        "30",
        "15",
        "20",
        "45"
      ],
      "correctIndex": 0,
      "answerGuide": "30",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-15",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon bisiklèt fè 36 km nan 3 èdtan ak menm vitès pandan tout vwayaj la. Ki vitès mwayèn li?",
      "choices": [
        "12 km/h",
        "9 km/h",
        "33 km/h",
        "108 km/h"
      ],
      "correctIndex": 0,
      "answerGuide": "12 km/h",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-16",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki gaz plant yo pran nan lè a pou fè fotosentèz?",
      "choices": [
        "Gaz kabonik",
        "Oksijèn",
        "Azòt",
        "Idwojèn"
      ],
      "correctIndex": 0,
      "answerGuide": "Gaz kabonik",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-17",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Lè dlo likid resevwa ase chalè epi li tounen vapè, ki pwosesis sa a rele?",
      "choices": [
        "Evaporasyon",
        "Kondansasyon",
        "Konjelasyon",
        "Fizyon"
      ],
      "correctIndex": 0,
      "answerGuide": "Evaporasyon",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-18",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon sikwi senp ki gen pil, fil ak anpoul, ki kondisyon ki nesesè pou anpoul la limen?",
      "choices": [
        "Sikwi a dwe fèmen.",
        "Fil la dwe koupe.",
        "Pa dwe gen pil.",
        "Anpoul la dwe dekonekte ak fil la."
      ],
      "correctIndex": 0,
      "answerGuide": "Sikwi a dwe fèmen.",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-19",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki nonb ki dwe vini apre nan sekans sa a: 2, 4, 8, 16, ___?",
      "choices": [
        "32",
        "24",
        "18",
        "20"
      ],
      "correctIndex": 0,
      "answerGuide": "32",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    },
    {
      "id": "9eAF-20",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Lè solèy la pi ba nan syèl la, ki jan lonbraj yon poto vètikal gen tandans ye konpare ak lè solèy la wo?",
      "choices": [
        "Li gen tandans vin pi long.",
        "Li vin toujou pi kout.",
        "Li disparèt nèt.",
        "Li rete menm longè a nan tout ka."
      ],
      "correctIndex": 0,
      "answerGuide": "Li gen tandans vin pi long.",
      "rubric": "1 pwen pou bon repons lan; 0 pou move repons lan."
    }
  ],
  "NS1": [
    {
      "id": "NS1-01",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Li pasaj la: ‘Lè lapli a sispann, Nadège pa t prese soti. Li te gade si dlo a te fin koule nan lari a, paske li te konnen bisiklèt li te ka glise sou wout mouye a.’ Ki pi bon rezon ki fè Nadège te tann?",
      "choices": [
        "Li t ap tann yon zanmi pote bisiklèt la.",
        "Li t ap evite danje pou bisiklèt la glise.",
        "Li pa t vle ale lekòl jou sa a.",
        "Li t ap tann lapli a rekòmanse."
      ],
      "correctIndex": 1,
      "answerGuide": "Li tann paske wout la te mouye e bisiklèt la te ka glise.",
      "rubric": "1 mak si repons lan idantifye risk glisad la; 0 sinon."
    },
    {
      "id": "NS1-02",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Chwazi fòm vèb ki kòrèk la: ‘Si nou te konnen reyinyon an te ranvwaye, nou ____ lakay nou.’",
      "choices": [
        "rete",
        "t ap rete",
        "ap rete",
        "te rete"
      ],
      "correctIndex": 1,
      "answerGuide": "t ap rete",
      "rubric": "1 mak pou chwa ki montre konsekans kondisyonèl ki pa t rive; 0 sinon."
    },
    {
      "id": "NS1-03",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan fraz ‘Malgre van an te fò, bato a rive nan pò a’, ki sans mo ‘malgre’ bay?",
      "choices": [
        "Li montre yon kòz.",
        "Li montre yon kontrast oswa yon obstak ki pa anpeche aksyon an.",
        "Li montre yon objektif.",
        "Li montre yon konsekans dirèk."
      ],
      "correctIndex": 1,
      "answerGuide": "‘Malgre’ prezante yon kontrast: van an te fò, men bato a rive kanmenm.",
      "rubric": "1 mak si repons lan di kontrast/obstak san anpeche aksyon an; 0 sinon."
    },
    {
      "id": "NS1-04",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Ekri fraz sa a nan tan pase: ‘Timoun yo ap plante pye bwa nan lakou lekòl la.’",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Timoun yo t ap plante pye bwa nan lakou lekòl la.",
      "rubric": "1 mak si tan pase a byen fòme epi sans fraz la rete menm; 0 si non."
    },
    {
      "id": "NS1-05",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Lisez le texte : « Inès a emprunté un livre à la bibliothèque. Elle voulait d’abord consulter le chapitre sur les volcans, puis elle a rendu le livre avant la fermeture. » Pourquoi Inès est-elle allée à la bibliothèque ?",
      "choices": [
        "Pour emprunter un livre et consulter le chapitre sur les volcans.",
        "Pour rendre un livre qu’elle n’avait jamais emprunté.",
        "Pour rencontrer l’auteur du livre.",
        "Pour étudier la fermeture de la bibliothèque."
      ],
      "correctIndex": 0,
      "answerGuide": "Elle est allée emprunter un livre afin de consulter le chapitre sur les volcans.",
      "rubric": "1 point si la réponse mentionne l’emprunt du livre et le chapitre sur les volcans; 0 sinon."
    },
    {
      "id": "NS1-06",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Complétez correctement : « Hier, mes cousines ____ leurs devoirs avant le dîner. »",
      "choices": [
        "finissent",
        "ont fini",
        "finiront",
        "finissaient demain"
      ],
      "correctIndex": 1,
      "answerGuide": "ont fini",
      "rubric": "1 point pour le passé composé correct avec l’auxiliaire et le participe passé; 0 sinon."
    },
    {
      "id": "NS1-07",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Choisissez la phrase dans laquelle l’adjectif s’accorde correctement avec le nom.",
      "choices": [
        "Les exercices difficile sont terminés.",
        "Les exercice difficiles sont terminés.",
        "Les exercices difficiles sont terminés.",
        "Les exercices difficiles est terminés."
      ],
      "correctIndex": 2,
      "answerGuide": "Les exercices difficiles sont terminés.",
      "rubric": "1 point si la phrase choisie respecte les accords du nom, de l’adjectif et du verbe; 0 sinon."
    },
    {
      "id": "NS1-08",
      "subject": "Franse",
      "language": "fr",
      "type": "short",
      "prompt": "Mettez la phrase au futur simple : « Nous choisissons une expérience pour la classe. »",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Nous choisirons une expérience pour la classe.",
      "rubric": "1 point si « choisirons » est correctement conjugué au futur simple et le reste de la phrase est conservé; 0 sinon."
    },
    {
      "id": "NS1-09",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki valè ki egal ak 3/4 nan 28?",
      "choices": [
        "18",
        "21",
        "24",
        "7"
      ],
      "correctIndex": 1,
      "answerGuide": "3/4 × 28 = 3 × 7 = 21.",
      "rubric": "1 mak pou 21; 0 sinon."
    },
    {
      "id": "NS1-10",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon jakèt ki te koute 800 goud gen yon rabè 15%. Konbyen goud rabè a ye?",
      "choices": [
        "80 goud",
        "100 goud",
        "120 goud",
        "680 goud"
      ],
      "correctIndex": 2,
      "answerGuide": "0.15 × 800 = 120 goud.",
      "rubric": "1 mak pou 120 goud; 0 sinon."
    },
    {
      "id": "NS1-11",
      "subject": "Matematik",
      "language": "ht",
      "type": "short",
      "prompt": "Rezoud ekwasyon an: 3x − 5 = 16. Bay valè x la.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "3x = 21, kidonk x = 7.",
      "rubric": "1 mak si x = 7; 0 sinon."
    },
    {
      "id": "NS1-12",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon jaden rektangilè mezire 8 m nan longè ak 5 m nan lajè. Kalkile perimèt jaden an ak sipèfisi li. Montre fòmil oswa etap kalkil yo epi bay inite yo.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Perimèt = 2 × (8 + 5) = 26 m. Sipèfisi = 8 × 5 = 40 m².",
      "rubric": "2 mak total: 1 mak pou perimèt 26 m avèk metòd kòrèk; 1 mak pou sipèfisi 40 m² avèk metòd kòrèk. Bay 0 pou chak pati ki pa kòrèk."
    },
    {
      "id": "NS1-13",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon blòk gen mas 120 g ak volim 40 cm³. Ki dansite blòk la?",
      "choices": [
        "0.33 g/cm³",
        "3 g/cm³",
        "80 g/cm³",
        "4,800 g/cm³"
      ],
      "correctIndex": 1,
      "answerGuide": "Dansite = mas ÷ volim = 120 g ÷ 40 cm³ = 3 g/cm³.",
      "rubric": "1 mak pou 3 g/cm³; 0 sinon."
    },
    {
      "id": "NS1-14",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon elèv vle teste si limyè afekte kwasans plant. Ki plan ki pi bon pou konpare rezilta yo?",
      "choices": [
        "Bay yon plant dlo chak jou epi kite lòt la san dlo ak san limyè.",
        "Mete de plant menm kalite nan menm tè, bay yo menm kantite dlo, men bay youn limyè epi lòt la pa bay limyè.",
        "Sèvi ak de plant diferan, diferan kantite tè ak diferan kantite dlo.",
        "Mezire yon plant yon sèl fwa san note kantite limyè li resevwa."
      ],
      "correctIndex": 1,
      "answerGuide": "Kenbe lòt kondisyon yo menm, epi chanje sèlman ekspozisyon ak limyè a.",
      "rubric": "1 mak si repons lan chwazi plan kote limyè se sèl varyab ki chanje; 0 sinon."
    },
    {
      "id": "NS1-15",
      "subject": "Syans",
      "language": "ht",
      "type": "short",
      "prompt": "Yon bisiklèt vwayaje 36 km nan 2 èdtan ak vitès mwayèn konstan. Ki vitès mwayèn li an km/h?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Vitès mwayèn = distans ÷ tan = 36 ÷ 2 = 18 km/h.",
      "rubric": "1 mak si repons lan se 18 km/h; 0 sinon."
    },
    {
      "id": "NS1-16",
      "subject": "Syans",
      "language": "ht",
      "type": "long",
      "prompt": "Nan yon eksperyans, yon elèv mezire longè yon plant chak semèn pandan twa semèn. Plant A resevwa 100 mL dlo pa jou; plant B resevwa 200 mL pa jou. Toude plant yo nan menm kalite po, menm tè ak menm kote ki resevwa menm limyè. Idantifye varyab endepandan an ak yon varyab depandan an. Eksplike yon bagay elèv la dwe kenbe menm pou konparezon an jis.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Varyab endepandan an se kantite dlo pa jou. Yon varyab depandan se longè/kwasans plant lan. Pou konparezon an jis, kenbe menm kalite plant la, menm tè/po, menm limyè ak menm dire mezi a (omwen youn nan sa yo).",
      "rubric": "2 mak total: 1 mak pou idantifye kantite dlo kòm varyab endepandan; 1 mak pou bay longè/kwasans kòm depandan epi/oswa eksplike kòrèkteman yon kondisyon pou kenbe menm (bay mak sa a si youn nan de eleman sa yo kòrèk)."
    },
    {
      "id": "NS1-17",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki nonb ki dwe vini apre nan sekans sa a? 4, 7, 13, 22, 34, ____",
      "choices": [
        "46",
        "47",
        "49",
        "52"
      ],
      "correctIndex": 2,
      "answerGuide": "Diferans yo se +3, +6, +9, +12; pwochen diferans lan se +15. 34 + 15 = 49.",
      "rubric": "1 mak pou 49; 0 sinon."
    },
    {
      "id": "NS1-18",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Tout manm klib syans lan pote yon kat idantite. Lila se manm klib syans lan. Ki konklizyon ki nesesèman vre?",
      "choices": [
        "Lila pote yon kat idantite.",
        "Tout moun ki gen kat idantite se manm klib syans lan.",
        "Lila se prezidant klib la.",
        "Gen kèk manm ki pa pote kat idantite."
      ],
      "correctIndex": 0,
      "answerGuide": "Paske tout manm klib la pote kat idantite epi Lila se manm, Lila pote kat idantite.",
      "rubric": "1 mak pou dediksyon ki nesesè a; 0 sinon."
    },
    {
      "id": "NS1-19",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon kòd gen fòm sa a: ▲, ●, ●, ▲, ●, ●, ▲, ____. Ki siy ki vini apre?",
      "choices": [
        "▲",
        "●",
        "■",
        "◆"
      ],
      "correctIndex": 1,
      "answerGuide": "Modèl la repete yon triyang ki swiv de sèk; apre dènye triyang lan, vini yon sèk.",
      "rubric": "1 mak pou ●; 0 sinon."
    },
    {
      "id": "NS1-20",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Twa bwat gen etikèt ‘Pòm’, ‘Zoranj’ ak ‘Melanje’. Yo konnen tout etikèt yo mal plase. Ou ka pran yon sèl fwi nan yon sèl bwat, san gade anndan. Nan ki bwat ou dwe pran fwi a pou kapab idantifye sa ki nan tout twa bwat yo?",
      "choices": [
        "Bwat ki make ‘Pòm’.",
        "Bwat ki make ‘Zoranj’.",
        "Bwat ki make ‘Melanje’.",
        "Nenpòt bwat; youn pa pi bon pase lòt."
      ],
      "correctIndex": 2,
      "answerGuide": "Pran nan bwat ‘Melanje’ a. Paske etikèt la mal plase, bwat sa a pa melanje; fwi a montre si se pòm sèlman oswa zoranj sèlman. Lè sa a, règ etikèt ki mal plase yo pèmèt idantifye de lòt bwat yo.",
      "rubric": "1 mak pou chwazi bwat ‘Melanje’; 0 sinon."
    }
  ],
  "NS2": [
    {
      "id": "NS2-01",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Li pasaj la: «Lè Natacha rive nan depo a, li remake dlo t ap koule anba pòt la. Olye li tann responsab la, li mete bwat grenn yo sou etajè ki pi wo a epi li deplase sak siman yo.» Ki pi bon dediksyon sou sa ki te motive Natacha?",
      "choices": [
        "Li t ap chèche kache grenn yo pou pèsonn pa jwenn yo.",
        "Li te vle pwoteje materyèl yo kont dlo a anvan domaj la vin pi grav.",
        "Li te bezwen fè plas pou responsab la antre.",
        "Li te kwè sak siman yo t ap absòbe dlo a nèt."
      ],
      "correctIndex": 1,
      "answerGuide": "Natacha deplase bwat ak sak yo paske dlo a ka domaje yo; li aji san pèdi tan pou pwoteje materyèl yo.",
      "rubric": "1 pwen si chwa a se 1; sinon 0."
    },
    {
      "id": "NS2-02",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Chwazi fòm vèb ki pi byen konplete fraz la: «Yè, pandan m t ap li rapò a, telefòn nan ___ de fwa.»",
      "choices": [
        "sonnen",
        "t ap sonnen",
        "sonnenn",
        "ap sonnen"
      ],
      "correctIndex": 0,
      "answerGuide": "sonnen. Aksyon kout ki te rive pandan yon lòt aksyon t ap kontinye a pran fòm pase senp la nan kontèks sa a.",
      "rubric": "1 pwen si chwa a se 0; sinon 0."
    },
    {
      "id": "NS2-03",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Chwazi fraz ki byen konstwi a.",
      "choices": [
        "Malgre lapli a te fò, ekip la kontinye travay sou pon an.",
        "Malgre lapli a te fò, men ekip la kontinye travay sou pon an.",
        "Malgre ekip la kontinye travay, poutèt lapli a te fò.",
        "Malgre lapli a fò, ekip la te kontinye travay yè demen."
      ],
      "correctIndex": 0,
      "answerGuide": "«Malgre lapli a te fò, ekip la kontinye travay sou pon an» sèvi ak makè opozisyon an san doub konektè oswa kontradiksyon tan.",
      "rubric": "1 pwen si chwa a se 0; sinon 0."
    },
    {
      "id": "NS2-04",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Li pasaj la: «Lè Natacha rive nan depo a, li remake dlo t ap koule anba pòt la. Olye li tann responsab la, li mete bwat grenn yo sou etajè ki pi wo a epi li deplase sak siman yo.» Bay yon detay nan pasaj la ki montre Natacha te pran inisyativ.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Li aji san tann responsab la: li mete bwat grenn yo anlè epi/oswa li deplase sak siman yo.",
      "rubric": "1 pwen pou yon detay kòrèk ki montre aksyon pa li san li pa t tann; 0 si repons lan pa apiye sou pasaj la. Maksimòm 1 pwen."
    },
    {
      "id": "NS2-05",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Lis ce passage : «Même si le car avait déjà quitté le village, Élise est retournée chercher le carnet oublié. Elle savait que l'équipe en aurait besoin pour vérifier les mesures avant la réunion.» Quelle conclusion est la mieux appuyée par le texte ?",
      "choices": [
        "Élise voulait retarder la réunion parce qu'elle n'avait pas pris les mesures.",
        "Élise jugeait le carnet nécessaire au travail de l'équipe.",
        "Le car est revenu au village pour rapporter le carnet.",
        "L'équipe avait décidé d'annuler la vérification des mesures."
      ],
      "correctIndex": 1,
      "answerGuide": "Élise juge le carnet nécessaire : le texte précise que l'équipe en a besoin pour vérifier les mesures.",
      "rubric": "1 point si le choix est 1 ; sinon 0."
    },
    {
      "id": "NS2-06",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Choisis la forme verbale qui complète correctement la phrase : « Quand la technicienne est arrivée, les élèves ___ déjà le circuit. »",
      "choices": [
        "ont terminé",
        "terminaient",
        "avaient terminé",
        "termineront"
      ],
      "correctIndex": 2,
      "answerGuide": "avaient terminé : le plus-que-parfait indique que l'action était achevée avant l'arrivée de la technicienne.",
      "rubric": "1 point si le choix est 2 ; sinon 0."
    },
    {
      "id": "NS2-07",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Choisis la phrase correctement construite.",
      "choices": [
        "Si nous avions davantage de temps, nous vérifierons chaque résultat.",
        "Si nous aurions davantage de temps, nous vérifierions chaque résultat.",
        "Si nous avions davantage de temps, nous vérifierions chaque résultat.",
        "Si nous avons davantage de temps, nous vérifierions chaque résultat hier."
      ],
      "correctIndex": 2,
      "answerGuide": "Avec si + imparfait pour une hypothèse, la principale se met au conditionnel présent : « nous vérifierions ».",
      "rubric": "1 point si le choix est 2 ; sinon 0."
    },
    {
      "id": "NS2-08",
      "subject": "Franse",
      "language": "fr",
      "type": "short",
      "prompt": "Lis le passage : « Même si le car avait déjà quitté le village, Élise est retournée chercher le carnet oublié. Elle savait que l'équipe en aurait besoin pour vérifier les mesures avant la réunion. » Cite un élément du passage qui montre qu'Élise agit pour aider l'équipe.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Elle est retournée chercher le carnet parce que l'équipe en aurait besoin pour vérifier les mesures.",
      "rubric": "1 point pour un élément exact qui relie son retour au besoin de l'équipe ; 0 sinon. Maximum 1 point."
    },
    {
      "id": "NS2-09",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Rezoud ekwasyon an: 3(2x − 1) = 2x + 13.",
      "choices": [
        "x = 3",
        "x = 4",
        "x = 5",
        "x = 8"
      ],
      "correctIndex": 1,
      "answerGuide": "3(2x−1)=2x+13 bay 6x−3=2x+13, kidonk 4x=16 epi x=4.",
      "rubric": "1 pwen si chwa a se 1; sinon 0."
    },
    {
      "id": "NS2-10",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Apre yo fin bay yon rabè 20%, yon valiz koute 960 goud. Ki pri valiz la te genyen anvan rabè a?",
      "choices": [
        "1 152 goud",
        "1 180 goud",
        "1 200 goud",
        "1 920 goud"
      ],
      "correctIndex": 2,
      "answerGuide": "960 goud reprezante 80% pri orijinal la; 960 ÷ 0,8 = 1 200 goud.",
      "rubric": "1 pwen si chwa a se 2; sinon 0."
    },
    {
      "id": "NS2-11",
      "subject": "Matematik",
      "language": "ht",
      "type": "short",
      "prompt": "Nan yon bwat gen boul wouj ak ble nan rapò 3:5. Gen 64 boul an tout. Konbyen boul wouj ki genyen? Montre kalkil esansyèl la.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Gen 3+5=8 pati; chak pati se 64÷8=8 boul. Boul wouj yo se 3×8=24.",
      "rubric": "1 pwen pou repons 24 ak metòd ki montre 3/8 × 64 oswa kalkil pati ekivalan; 0 sinon. Maksimòm 1 pwen."
    },
    {
      "id": "NS2-12",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon tank gen dlo ki rive nan 3/5 kapasite li. Apre yo ajoute 24 lit dlo, li rive nan 9/10 kapasite li. Kalkile kapasite total tank la ak kantite dlo ki te ladan l anvan yo ajoute dlo a. Montre etap kalkil yo.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Diferans lan se 9/10−3/5 = 9/10−6/10 = 3/10 kapasite tank la. Kidonk 3/10 C=24, C=80 lit. Kantite inisyal la se 3/5×80=48 lit.",
      "rubric": "1 pwen pou jwenn 3/10 C=24 epi kapasite a 80 lit; 1 pwen pou kalkile kantite inisyal la kòm 48 lit ak etap valab. Maksimòm 2 pwen."
    },
    {
      "id": "NS2-13",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon kiyè metal rete nan yon chodyè soup cho pandan kèk minit. Manch kiyè a vin cho, menm si li pa nan soup la. Ki prensip ki esplike sa pi byen?",
      "choices": [
        "Chalè deplase nan metal la pa kondiksyon.",
        "Likid soup la deplase nan manch lan pa konveksyon.",
        "Manch lan pwodui chalè pa fotosentèz.",
        "Chalè a deplase sèlman nan vakyòm pa radyasyon."
      ],
      "correctIndex": 0,
      "answerGuide": "Metal la fè chalè pase soti nan pati ki pi cho a pou rive nan manch lan pa kondiksyon.",
      "rubric": "1 pwen si chwa a se 0; sinon 0."
    },
    {
      "id": "NS2-14",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "De anpoul konekte youn apre lòt nan yon sèl bouk elektrik fèmen (an seri). Si youn nan anpoul yo devise, kisa k ap rive lòt la, epi poukisa?",
      "choices": [
        "Lòt la ap rete limen, paske kouran an divize ant anpoul yo.",
        "Lòt la ap etenn, paske devise anpoul la kase sèl chemen kouran an.",
        "Lòt la ap vin pi klere, paske vòltaj la double otomatikman.",
        "Lòt la ap etenn sèlman si pil la fini."
      ],
      "correctIndex": 1,
      "answerGuide": "Nan yon sikwi an seri, tout konpozan yo pataje menm chemen; retire youn nan kase sikwi a epi sispann kouran an.",
      "rubric": "1 pwen si chwa a se 1; sinon 0."
    },
    {
      "id": "NS2-15",
      "subject": "Syans",
      "language": "ht",
      "type": "short",
      "prompt": "Nan yon ekosistèm, chèn alimantè a se: fèy plant → cheni → krapo. Si pestisid diminye kantite cheni yo anpil, ki chanjman dirèk ou prevwa nan kantite krapo yo, epi poukisa?",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Kantite krapo yo ka diminye paske y ap jwenn mwens cheni pou manje.",
      "rubric": "1 pwen pou predi krapo yo diminye epi bay mank cheni kòm rezon; 0 sinon. Maksimòm 1 pwen."
    },
    {
      "id": "NS2-16",
      "subject": "Syans",
      "language": "ht",
      "type": "long",
      "prompt": "Yo mete menm kantite dlo cho nan de tas ki idantik. Yo vlope premye tas la ak lenn, men yo kite dezyèm nan san kouvèti. Apre 10 minit, ki tas ou prevwa ki ap pi cho? Eksplike ak prensip transfè chalè a, epi site yon mezi yo dwe kenbe menm pou konparezon an jis.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Tas ki vlope ak lenn lan ta dwe rete pi cho. Lenn se yon bon izolan: li ralanti pèt chalè nan anviwònman an (sitou pa kondiksyon ak mouvman lè). Pou tès la jis, kenbe menm tan an, menm volim ak menm tanperati inisyal dlo a, menm tas yo, oswa menm kote a.",
      "rubric": "1 pwen pou predi tas lenn lan rete pi cho epi bay eksplikasyon izolasyon/pèt chalè; 1 pwen pou nonmen omwen yon varyab kontwole ki apwopriye. Maksimòm 2 pwen."
    },
    {
      "id": "NS2-17",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki nonb ki dwe vini apre nan seri a: 2, 6, 12, 20, 30, ___ ?",
      "choices": [
        "36",
        "40",
        "42",
        "44"
      ],
      "correctIndex": 2,
      "answerGuide": "Diferans yo se 4, 6, 8, 10; pwochen diferans lan se 12, donk 30+12=42.",
      "rubric": "1 pwen si chwa a se 2; sinon 0."
    },
    {
      "id": "NS2-18",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Kat elèv klase dapre nòt yo. Nòt C pi wo pase nòt A; nòt A pi wo pase nòt B; nòt D pi ba pase nòt B. Kiyès ki nesesèman gen pi gwo nòt la?",
      "choices": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctIndex": 2,
      "answerGuide": "Paske C>A>B>D, C nesesèman gen pi gwo nòt la.",
      "rubric": "1 pwen si chwa a se 2; sinon 0."
    },
    {
      "id": "NS2-19",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon kòd fèt an de etap: premye etap la ranplase chak lèt ak lèt ki vini tousuit apre li nan alfabè a; dezyèm etap la ranvèse lòd lèt yo. Pa egzanp, KAT vin UBL. Kijan mo SOL ap ekri nan kòd la?",
      "choices": [
        "TPM",
        "MPT",
        "NPM",
        "MQU"
      ],
      "correctIndex": 1,
      "answerGuide": "Avanse chak lèt yon plas: SOL vin TPM; ranvèse lòd la pou jwenn MPT.",
      "rubric": "1 pwen si chwa a se 1; sinon 0."
    },
    {
      "id": "NS2-20",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon sistèm, si alam nan sonnen, gad la louvri baryè a; si baryè a louvri, limyè avètisman an limen. Kounye a, limyè a etenn. Ki konklizyon ki nesesè dapre règ sa yo?",
      "choices": [
        "Alam nan sonnen, men gad la pa tande li.",
        "Baryè a louvri, men limyè a pa fonksyone.",
        "Alam nan pa t sonnen, epi baryè a pa t louvri.",
        "Nou pa ka dedui anyen sou alam nan oswa baryè a."
      ],
      "correctIndex": 2,
      "answerGuide": "Si limyè a etenn, baryè a pa t louvri (kontrpozisyon dezyèm règ la); donk alam nan pa t sonnen (kontrpozisyon premye règ la).",
      "rubric": "1 pwen si chwa a se 2; sinon 0."
    }
  ],
  "NS3": [
    {
      "id": "NS3-01",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Li pasaj la: «Lè bibliyotèk katye a fèmen bonè, se pa sèlman liv yo ki vin mwens aksesib; se opòtinite pou jèn yo travay ansanm tou ki diminye. Konsèy la ta dwe teste yon orè pwolonje pandan peryòd egzamen an anvan li deside si sa vo lapenn.» Ki pozisyon otè a pran?",
      "choices": [
        "Li mande pou bibliyotèk la rete ouvè tout lannuit pandan tout ane a.",
        "Li pwopoze teste yon orè ki pi long pandan yon peryòd limite.",
        "Li kwè bibliyotèk la pa itil jèn ki ap prepare egzamen.",
        "Li mande pou konsèy la fèmen bibliyotèk la pandan egzamen yo."
      ],
      "correctIndex": 1,
      "answerGuide": "Otè a sipòte yon esè limite pou orè pwolonje pandan peryòd egzamen an, pa yon chanjman pèmanan tousuit.",
      "rubric": "1 pwen si chwa B; 0 pwen sinon."
    },
    {
      "id": "NS3-02",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan pasaj sa a, ki wòl mo «men» jwe? «Nou dakò pou repare teren an, men nou dwe konnen davans kiyès ki pral pran swen li apre reparasyon an.»",
      "choices": [
        "Li ajoute yon lòt rezon ki soutni menm lide a.",
        "Li entwodui yon opozisyon oswa yon rezèv sou lide ki vini anvan an.",
        "Li montre yon konsekans ki deja rive.",
        "Li bay yon egzanp pou esplike mo teren an."
      ],
      "correctIndex": 1,
      "answerGuide": "«Men» make yon kontrast: yo dakò sou reparasyon an, men yo poze yon kondisyon oswa yon kesyon sou antretyen.",
      "rubric": "1 pwen si chwa B; 0 pwen sinon."
    },
    {
      "id": "NS3-03",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Chwazi fraz kote akò ant sijè a ak vèb la kòrèk, epi kote pwonon «yo» a gen yon referans klè.",
      "choices": [
        "Komite a, ansanm ak de konseye yo, deside yo pral pibliye rapò pa li.",
        "Komite a ak de konseye yo deside yo pral pibliye rapò pa yo.",
        "Komite a ak de konseye yo deside yo pral pibliye rapò pa yo a.",
        "Komite a ak de konseye yo deside l pral pibliye rapò pa li."
      ],
      "correctIndex": 1,
      "answerGuide": "Lè de gwoup yo konekte ak «ak», yo fòme yon sijè pliryèl; «yo» refere ak komite a ansanm ak konseye yo.",
      "rubric": "1 pwen si chwa B; 0 pwen sinon."
    },
    {
      "id": "NS3-04",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Nan 2–3 fraz, esplike diferans ant reklamasyon prensipal otè pasaj NS3-01 la ak prèv li bay. Site yon detay nan pasaj la epi di poukisa li soutni reklamasyon an.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Reklamasyon an se bibliyotèk la ta dwe teste yon orè pwolonje pandan egzamen. Detay/prèv la se fèmti bonè diminye aksè ak liv epi opòtinite pou jèn yo travay ansanm. Eksplikasyon an dwe konekte limit aksè sa yo ak rezon pou eseye lòt orè a.",
      "rubric": "0.5 pwen pou idantifye reklamasyon an; 0.5 pwen pou bay yon detay ki enpòtan epi eksplike koneksyon li. Maksimòm 1 pwen."
    },
    {
      "id": "NS3-05",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Choisissez la phrase dont l'accord du participe passé est correct.",
      "choices": [
        "Les lettres que Mari a écrit seront envoyées demain.",
        "Les lettres que Mari a écrites seront envoyées demain.",
        "Les lettres que Mari a écrite seront envoyées demain.",
        "Les lettres que Mari a écrits seront envoyées demain."
      ],
      "correctIndex": 1,
      "answerGuide": "Avec l'auxiliaire avoir, le participe passé s'accorde avec le COD placé avant le verbe. «Que» reprend «les lettres», féminin pluriel : écrites.",
      "rubric": "1 point si la réponse B est choisie; 0 sinon."
    },
    {
      "id": "NS3-06",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Dans cette phrase, que signifie «cependant»? «L'équipe avait peu de temps; cependant, elle a vérifié chaque résultat avant de publier le tableau.»",
      "choices": [
        "La vérification est la cause du manque de temps.",
        "La seconde proposition oppose une difficulté à l'action accomplie.",
        "La vérification aura lieu après la publication.",
        "Le mot annonce une liste d'exemples."
      ],
      "correctIndex": 1,
      "answerGuide": "«Cependant» est un connecteur d'opposition/concession : malgré le peu de temps, l'équipe a vérifié les résultats.",
      "rubric": "1 point si la réponse B est choisie; 0 sinon."
    },
    {
      "id": "NS3-07",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Quelle transformation au discours indirect respecte les temps et la personne? Léa dit : «Je terminerai l'expérience demain.» Le lendemain, Léa a dit…",
      "choices": [
        "qu'elle terminera l'expérience demain.",
        "qu'elle terminerait l'expérience le lendemain.",
        "que je terminerais l'expérience le lendemain.",
        "qu'elle avait terminé l'expérience la veille."
      ],
      "correctIndex": 1,
      "answerGuide": "Dans le récit au passé, le futur devient généralement le conditionnel présent; «je» devient «elle» et «demain» devient «le lendemain».",
      "rubric": "1 point si la réponse B est choisie; 0 sinon."
    },
    {
      "id": "NS3-08",
      "subject": "Franse",
      "language": "fr",
      "type": "short",
      "prompt": "En deux ou trois phrases, distingue la thèse et l'argument dans cette affirmation : «Les écoles devraient prévoir un temps hebdomadaire de lecture personnelle, car lire régulièrement aide les élèves à interpréter des textes complexes.»",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "La thèse est que les écoles devraient réserver chaque semaine un temps de lecture personnelle. L'argument est que la lecture régulière aide à interpréter des textes complexes.",
      "rubric": "0,5 point pour la thèse et 0,5 point pour l'argument correctement distingués. Maximum 1 point."
    },
    {
      "id": "NS3-09",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon boutik diminye pri yon sak 20%, epi li ajoute yon taks 10% sou nouvo pri a. Si pri inisyal la se 2 500 goud, ki pri final la?",
      "choices": [
        "2 000 goud",
        "2 200 goud",
        "2 250 goud",
        "2 750 goud"
      ],
      "correctIndex": 1,
      "answerGuide": "Apre rabè a: 2 500 × 0,80 = 2 000 goud. Taks la: 2 000 × 1,10 = 2 200 goud.",
      "rubric": "1 pwen si chwa B; 0 pwen sinon."
    },
    {
      "id": "NS3-10",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon triyang, de ang yo mezire x + 15° ak 2x − 5°. Twazyèm ang lan mezire 50°. Ki valè x?",
      "choices": [
        "30°",
        "35°",
        "40°",
        "45°"
      ],
      "correctIndex": 2,
      "answerGuide": "(x + 15) + (2x − 5) + 50 = 180; 3x + 60 = 180; 3x = 120; x = 40°. Ang yo mezire 55°, 75° ak 50°, ki fè 180°.",
      "rubric": "1 pwen si repons lan kòrèk; 0 pwen sinon."
    },
    {
      "id": "NS3-11",
      "subject": "Matematik",
      "language": "ht",
      "type": "short",
      "prompt": "Yon melanj ji gen rapò ji konsantre ak dlo 3:5. Si yo prepare 2 lit melanj, konbyen lit dlo ladan l? Montre kalkil la.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Rapò total pati a se 3 + 5 = 8. Dlo a se 5/8 × 2 = 10/8 = 1,25 lit.",
      "rubric": "0,5 pwen pou jwenn 8 pati epi idantifye 5 pati dlo; 0,5 pwen pou kalkile 1,25 lit. Maksimòm 1 pwen."
    },
    {
      "id": "NS3-12",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon jaden rektangilè gen longè ki 4 m plis pase lajè li. Perimèt li se 44 m. Kalkile lajè a, longè a ak sipèfisi a. Ekri ekwasyon ou itilize a epi montre etap rezònman yo.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Se pou lajè a x m; longè a x + 4 m. 2[x + (x + 4)] = 44; 4x + 8 = 44; 4x = 36; x = 9 m. Longè a = 13 m. Sipèfisi a = 9 × 13 = 117 m².",
      "rubric": "1 pwen pou modèl/ekwasyon kòrèk ak rezoud li pou lajè 9 m ak longè 13 m; 1 pwen pou sipèfisi 117 m² ak etap ki montre rezònman an. Maksimòm 2 pwen."
    },
    {
      "id": "NS3-13",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon elèv teste kijan kantite limyè afekte kwasans plant. Li mete 3 plant menm espès nan limyè fèb ak 3 nan limyè fò, ak menm kalite tè, menm kantite dlo ak menm dire eksperyans lan. Ki mezi ki pi byen sèvi kòm varyab depandan an?",
      "choices": [
        "Kantite limyè plant yo resevwa.",
        "Wotè chak plant apre 14 jou.",
        "Kalite tè tout plant yo genyen.",
        "Kantite dlo yo bay chak jou."
      ],
      "correctIndex": 1,
      "answerGuide": "Wotè plant la se rezilta yo mezire, kidonk se varyab depandan an. Kantite limyè a se varyab endepandan; tè ak dlo se varyab kontwole.",
      "rubric": "1 pwen si chwa B; 0 pwen sinon."
    },
    {
      "id": "NS3-14",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon bwat ki peze 4 kg akselere a 3 m/s² sou yon plan san friksyon. Dapre F = ma, ki fòs nèt ki aji sou bwat la?",
      "choices": [
        "1,33 N",
        "7 N",
        "12 N",
        "24 N"
      ],
      "correctIndex": 2,
      "answerGuide": "F = ma = 4 kg × 3 m/s² = 12 N.",
      "rubric": "1 pwen si chwa C; 0 pwen sinon."
    },
    {
      "id": "NS3-15",
      "subject": "Syans",
      "language": "ht",
      "type": "short",
      "prompt": "Yon aparèy transfòme 600 J enèji elektrik an 450 J enèji itil. Konbyen enèji ki pa sèvi itilman? Bay repons lan an joul epi ekri soustraksyon an.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Enèji ki pa sèvi itilman = enèji antre − enèji itil = 600 J − 450 J = 150 J.",
      "rubric": "0,5 pwen pou mete relasyon an kòrèk; 0,5 pwen pou repons 150 J. Maksimòm 1 pwen."
    },
    {
      "id": "NS3-16",
      "subject": "Syans",
      "language": "ht",
      "type": "long",
      "prompt": "Yon elèv vle teste si tanperati dlo a chanje vitès yon grenn ki fonn. Dekri yon eksperyans jis ak de tanperati dlo diferan. Idantifye varyab endepandan an, varyab depandan an, omwen de varyab pou kenbe menm jan, epi di kijan repete tès la amelyore konklizyon an.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Varyab endepandan: tanperati dlo a. Varyab depandan: tan/grenn pran pou fonn (oswa yon mezi estanda vitès). Kenbe menm volim dlo, menm kalite ak mas grenn, menm veso, menm fason pou brase, epi konpare tanperati ki fikse. Repete plizyè tès pou chak tanperati, kalkile mwayèn, epi konpare rezilta yo; sa redui efè chans/erè mezi. Pa konkli tanperati se kòz chanjman si lòt kondisyon yo pa kontwole.",
      "rubric": "1 pwen pou yon konsepsyon konparatif ki idantifye kòrèkteman varyab endepandan/depanndan an epi kontwole omwen de lòt faktè; 1 pwen pou repete tès yo, konpare mwayèn/oswa konsistans rezilta yo, epi esplike kijan sa rann konklizyon an pi fyab. Maksimòm 2 pwen."
    },
    {
      "id": "NS3-17",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Tout manm ekip rechèch la te li rapò a. Gen kèk manm ekip rechèch la ki te prezante rezilta yo. Ki deklarasyon ki dwe vre?",
      "choices": [
        "Tout moun ki te li rapò a te prezante rezilta yo.",
        "Gen kèk moun ki te prezante rezilta yo ki te li rapò a.",
        "Okenn moun ki te li rapò a pa t prezante rezilta yo.",
        "Tout prezantatè yo te chèchè, men yo pa t li rapò a."
      ],
      "correctIndex": 1,
      "answerGuide": "Moun ki te prezante yo se kèk manm ekip rechèch la, epi tout manm ekip la te li rapò a. Kidonk kèk prezantatè te li rapò a.",
      "rubric": "1 pwen si chwa B; 0 pwen sinon."
    },
    {
      "id": "NS3-18",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Senk fichye A, B, C, D, E klase youn apre lòt. A vini anvan C; D vini tousuit apre B; E vini apre C. Ki lòd ki posib?",
      "choices": [
        "A, B, D, C, E",
        "B, D, C, E, A",
        "C, A, B, D, E",
        "A, C, E, D, B"
      ],
      "correctIndex": 0,
      "answerGuide": "Nan A, B, D, C, E, A vini anvan C; D vini tousuit apre B; epi E vini apre C. Lòt opsyon yo vyole omwen youn nan kondisyon sa yo.",
      "rubric": "1 pwen si chwa A; 0 pwen sinon."
    },
    {
      "id": "NS3-19",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Si laboratwa a louvri, swa Mira oswa Jo ap antre ladan l. Laboratwa a louvri, epi Mira pa antre. Ki konklizyon ki lojikman swiv?",
      "choices": [
        "Jo antre nan laboratwa a.",
        "Jo pa antre nan laboratwa a.",
        "Mira ak Jo antre ansanm.",
        "Laboratwa a pa t louvri."
      ],
      "correctIndex": 0,
      "answerGuide": "Pwopozisyon an garanti omwen youn nan Mira oswa Jo antre. Piske Mira pa antre, Jo dwe antre.",
      "rubric": "1 pwen si chwa A; 0 pwen sinon."
    },
    {
      "id": "NS3-20",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Tablo a montre kantite pwoblèm yon elèv rezoud kòrèkteman nan twa tès ki gen menm kantite kesyon: Lendi 18, Mèkredi 21, Vandredi 24. Ki konklizyon done yo jistifye pi byen?",
      "choices": [
        "Nòt la ogmante 3 pwoblèm chak fwa yo fè tès la, men done sa yo poukont yo pa pwouve poukisa.",
        "Kantite pwoblèm yo ogmante paske tès Vandredi a te pi fasil.",
        "Elèv la ap toujou ajoute 3 repons kòrèk chak fwa, san eksepsyon.",
        "Elèv la te fè 24 repons kòrèk nan Mèkredi."
      ],
      "correctIndex": 0,
      "answerGuide": "Done yo montre diferans +3 ant Lendi ak Mèkredi, epi +3 ant Mèkredi ak Vandredi. Yo pa bay enfòmasyon sou kòz la ni yo pa jistifye yon prediksyon san limit.",
      "rubric": "1 pwen si chwa A; 0 pwen sinon."
    }
  ],
  "NS4": [
    {
      "id": "NS4-01",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Li agiman sa a: ‘Lekòl la ta dwe mete yon demièdtan lekti lib nan orè a. Elèv ki li regilyèman rankontre plis vokabilè epi yo pratike konprann lide yo. Se poutèt sa, lekti lib ka ede elèv yo devlope konpetans lang yo.’ Ki konklizyon prensipal agiman an soutni?",
      "choices": [
        "Tout elèv ki li chak jou ap jwenn menm nòt nan tout matyè.",
        "Lekòl la ta dwe konsidere mete lekti lib nan orè a pou ede konpetans lang elèv yo.",
        "Vokabilè se sèl konpetans yon elèv bezwen pou reyisi.",
        "Lekti lib dwe ranplase tout lòt aktivite nan lekòl la."
      ],
      "correctIndex": 1,
      "answerGuide": "Konklizyon an se lekòl la ta dwe konsidere lekti lib paske sa ka ede devlopman konpetans lang.",
      "rubric": "1 pwen pou chwazi repons ki idantifye konklizyon agiman an; 0 sinon."
    },
    {
      "id": "NS4-02",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan fraz ‘Malgre lapli a te tonbe fò, ekip la kontinye travay jiskaske yo fini’, ki relasyon ekspresyon ‘malgre’ a mete ant de pati fraz la?",
      "choices": [
        "Kòz ak konsekans nòmal",
        "Kontras ant yon obstak ak aksyon ki fèt kanmenm",
        "De aksyon ki fèt youn apre lòt san kontradiksyon",
        "Yon kondisyon ki dwe rive anvan aksyon an"
      ],
      "correctIndex": 1,
      "answerGuide": "‘Malgre’ make opozisyon oswa kontras: lapli a se yon obstak, men ekip la kontinye.",
      "rubric": "1 pwen pou repons ki montre relasyon kontras la; 0 sinon."
    },
    {
      "id": "NS4-03",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "mcq",
      "prompt": "Ki fraz ki gen pi bon akò gramatikal epi ki pi klè?",
      "choices": [
        "Chak nan elèv yo pote kaye pa yo nan laboratwa a.",
        "Elèv yo chak pote kaye pa li nan laboratwa a.",
        "Chak elèv pote kaye pa li nan laboratwa a.",
        "Chak elèv yo pote kaye pa yo nan laboratwa a."
      ],
      "correctIndex": 2,
      "answerGuide": "Fòm ‘Chak elèv pote kaye pa li’ kenbe sijè sengilye ‘chak elèv’ ak referans sengilye ‘li’.",
      "rubric": "1 pwen pou chwazi fraz ki gen akò ak referans ki pi klè; 0 sinon."
    },
    {
      "id": "NS4-04",
      "subject": "Kreyòl",
      "language": "ht",
      "type": "short",
      "prompt": "Ekri de fraz ki fòme yon ti paragraf sou yon desizyon lekòl ou ta renmen amelyore. Fè yon fraz bay pozisyon ou, epi lòt la bay yon rezon presi. Itilize omwen yon konektè lojik.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Repons lan dwe prezante yon pozisyon ki konprann, yon rezon ki gen rapò avè l, epi yon konektè apwopriye tankou ‘paske’, ‘kidonk’ oswa ‘sepandan’.",
      "rubric": "1 pwen: pozisyon klè ak rezon ki enpòtan; 0 pwen: youn nan de eleman sa yo manke oswa repons lan pa konprann."
    },
    {
      "id": "NS4-05",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Dans la phrase « Bien que les résultats soient encourageants, l'équipe doit répéter l'expérience », quel est le rôle de « bien que » ?",
      "choices": [
        "Exprimer une cause certaine",
        "Introduire une concession ou une opposition",
        "Indiquer une conséquence directe",
        "Présenter une condition nécessaire"
      ],
      "correctIndex": 1,
      "answerGuide": "« Bien que » introduit une concession : les résultats sont encourageants, mais une répétition reste nécessaire.",
      "rubric": "1 point pour l'identification de la concession ou de l'opposition; 0 sinon."
    },
    {
      "id": "NS4-06",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Choisissez la phrase dont l'accord est correct.",
      "choices": [
        "Les données que nous avons recueilli confirment l'hypothèse.",
        "Les données que nous avons recueillies confirment l'hypothèse.",
        "Les données que nous avons recueillies confirme l'hypothèse.",
        "Les donnée que nous avons recueillies confirment l'hypothèse."
      ],
      "correctIndex": 1,
      "answerGuide": "« Données » est féminin pluriel; le participe passé de « recueillir » s'accorde avec le complément direct placé avant, et le verbe « confirment » s'accorde avec le sujet pluriel.",
      "rubric": "1 point pour la phrase correctement accordée; 0 sinon."
    },
    {
      "id": "NS4-07",
      "subject": "Franse",
      "language": "fr",
      "type": "mcq",
      "prompt": "Une enquête indique que 62 % des élèves interrogés préfèrent commencer les cours plus tard. Quelle conclusion est la plus rigoureuse ?",
      "choices": [
        "Tous les élèves de la région veulent commencer plus tard.",
        "Dans le groupe interrogé, une majorité préfère commencer plus tard.",
        "Commencer plus tard améliore nécessairement les résultats scolaires.",
        "Les élèves qui préfèrent commencer plus tard sont moins motivés."
      ],
      "correctIndex": 1,
      "answerGuide": "La conclusion respecte les données et leur portée: elles concernent le groupe interrogé et indiquent une majorité.",
      "rubric": "1 point pour une conclusion limitée aux répondants et fidèle au pourcentage; 0 sinon."
    },
    {
      "id": "NS4-08",
      "subject": "Franse",
      "language": "fr",
      "type": "short",
      "prompt": "En deux ou trois phrases, défendez une mesure concrète qui pourrait réduire les déchets dans votre école. Donnez un argument et utilisez au moins un connecteur logique.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Toute proposition réalisable et cohérente convient, par exemple installer des points de tri parce qu'ils facilitent le recyclage. Le texte doit présenter la mesure, un argument pertinent et un connecteur logique.",
      "rubric": "1 point: mesure concrète et argument pertinent, exprimés dans un français compréhensible; 0 point si la mesure ou l'argument manque, ou si la réponse est incompréhensible."
    },
    {
      "id": "NS4-09",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Fonksyon an defini pa f(x)=2x²−3x+1. Ki valè f(−2)?",
      "choices": [
        "3",
        "9",
        "15",
        "11"
      ],
      "correctIndex": 2,
      "answerGuide": "f(−2)=2(−2)²−3(−2)+1=2·4+6+1=15.",
      "rubric": "1 pwen pou repons 15; 0 sinon."
    },
    {
      "id": "NS4-10",
      "subject": "Matematik",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon triyang rektang gen de kote ki fòme ang dwat la ki mezire 9 cm ak 12 cm. Ki longè ipotenuz la?",
      "choices": [
        "13 cm",
        "15 cm",
        "18 cm",
        "21 cm"
      ],
      "correctIndex": 1,
      "answerGuide": "Dapre teyorèm Pitagò: c²=9²+12²=81+144=225, kidonk c=15 cm.",
      "rubric": "1 pwen pou 15 cm; 0 sinon."
    },
    {
      "id": "NS4-11",
      "subject": "Matematik",
      "language": "ht",
      "type": "short",
      "prompt": "Rezoud ekwasyon 3(2x−1)=2x+13. Bay valè x la epi montre yon liy kalkil ki jistifye repons lan.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "6x−3=2x+13; 4x=16; x=4.",
      "rubric": "1 pwen: x=4 epi gen omwen yon etap kalkil kòrèk ki mennen nan repons lan; 0 pwen: repons lan oswa rezònman an pa kòrèk."
    },
    {
      "id": "NS4-12",
      "subject": "Matematik",
      "language": "ht",
      "type": "long",
      "prompt": "Yon klib lekòl ap vann tikè pou yon aktivite. Pri nòmal la se 250 goud pou chak tikè, epi gen yon frè fiks 1 500 goud pou lwe sal la. Depans total yo se 6 500 goud. Klib la vann x tikè epi revni nèt la (lajan ki rete apre depans) se R(x)=250x−6 500. (a) Ekri fonksyon pou revni total avan depans yo. (b) Konbyen tikè klib la dwe vann pou revni nèt li rive 3 500 goud? (c) Si li vann 40 tikè, èske li fè pwofi oswa pèt, e konbyen? Montre kalkil yo.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "(a) Revni total la se V(x)=250x. (b) 250x−6 500=3 500; 250x=10 000; x=40 tikè. (c) R(40)=250(40)−6 500=10 000−6 500=3 500 goud; se pwofi 3 500 goud.",
      "rubric": "2 pwen total: 1 pwen pou V(x)=250x ak ekwasyon/rezolisyon ki bay x=40; 1 pwen pou kalkil R(40)=3 500 goud ak konklizyon pwofi 3 500 goud. Bay pwen pasyèl pou etap ki kòrèk yo menm si gen yon ti erè aritmetik pita."
    },
    {
      "id": "NS4-13",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Yon elèv vle teste si kantite limyè afekte kwasans plant pwa. Ki konsepsyon eksperyans ki pi bon pou teste sa?",
      "choices": [
        "Mete yon plant nan solèy ak yon lòt nan lonbraj, men wouze yo diferan epi sèvi ak tè diferan.",
        "Sèvi ak plizyè plant ki sanble, bay yo menm dlo, tè ak tanperati, varye kantite limyè sèlman, epi mezire kwasans yo sou menm dire a.",
        "Mete yon plant nan solèy epi mezire wotè li yon sèl fwa, san konparezon.",
        "Chwazi plant ki deja pi wo yo pou mete nan limyè epi pi piti yo nan fènwa."
      ],
      "correctIndex": 1,
      "answerGuide": "Bon konsepsyon an varye yon sèl faktè endepandan (limyè), kontwole lòt kondisyon yo, epi mezire rezilta sou plizyè plant pandan menm dire a.",
      "rubric": "1 pwen pou konsepsyon ki izole kantite limyè kòm sèl varyab epi pèmèt konparezon; 0 sinon."
    },
    {
      "id": "NS4-14",
      "subject": "Syans",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon rapò, yon ekip mezire tan yon boul pran pou desann yon ranp: 2.1 s, 2.0 s, 2.2 s. Yon lòt ekip jwenn 3.0 s, men boul pa yo te gen yon lòt mas. Ki pi bon fason pou ekip la prezante rezilta pa l yo?",
      "choices": [
        "Ekri sèlman 2.0 s paske se tan ki pi kout la.",
        "Bay twa mezi yo, kalkile mwayèn nan (2.1 s), epi presize mas boul la ak lòt kondisyon mezi yo.",
        "Konbine tout mezi toude ekip yo epi deklare mwayèn nan pou menm boul la.",
        "Kache mezi ki pi diferan nan chak seri pou rapò a parèt pi pwòp."
      ],
      "correctIndex": 1,
      "answerGuide": "Mwayèn twa mezi yo se (2.1+2.0+2.2)/3=6.3/3=2.1 s. Rapò a dwe bay mezi yo ak kondisyon eksperyans lan; rezilta boul ki gen lòt mas la pa dwe melanje san kontwòl.",
      "rubric": "1 pwen pou chwazi prezantasyon transparan ak mwayèn kòrèk 2.1 s; 0 sinon."
    },
    {
      "id": "NS4-15",
      "subject": "Syans",
      "language": "ht",
      "type": "short",
      "prompt": "Yon siklis vwayaje 150 mèt nan 12 segonn ak vitès ki rete konstan. Kalkile vitès mwayèn li an m/s, epi ekri fòmil ou itilize a.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Vitès = distans ÷ tan = 150 m ÷ 12 s = 12.5 m/s.",
      "rubric": "1 pwen: fòmil vitès=distans/tan ak repons 12.5 m/s; 0 pwen si valè oswa inite a pa kòrèk."
    },
    {
      "id": "NS4-16",
      "subject": "Syans",
      "language": "ht",
      "type": "long",
      "prompt": "Nan yon etid sou fotosentèz, elèv yo mezire kantite bul oksijèn yon plant akwatik pwodui nan yon minit. Yo jwenn mwayèn sa yo: 5 bul/min nan limyè fèb, 12 bul/min nan limyè mwayen, 18 bul/min nan limyè fò. Eksplike modèl done yo, bay yon konklizyon ki limite ak sa done yo soutni, epi pwopoze yon amelyorasyon pou fè eksperyans lan pi fyab. Montre kijan pwopozisyon ou a ta ede.",
      "choices": [],
      "correctIndex": -1,
      "answerGuide": "Done yo montre pwodiksyon bul la ogmante lè entansite limyè a pase fèb pou rive fò (5, 12, 18 bul/min). Sa soutni lide ke nan kondisyon tès sa a plis limyè te asosye ak plis pwodiksyon oksijèn; li pa pwouve sa ap kontinye ogmante san limit ni pou tout plant. Repete mezi yo plizyè fwa pou chak nivo limyè epi kalkile mwayèn (kenbe lòt faktè tankou tanperati ak distans fiks) ta diminye efè erè aza epi ogmante fyab la.",
      "rubric": "2 pwen total: 1 pwen pou dekri tandans done yo epi bay konklizyon ki pa depase prèv la; 1 pwen pou yon amelyorasyon apwopriye (tankou repete mezi oswa kontwole lòt varyab) ak eksplikasyon kijan li amelyore fyab la."
    },
    {
      "id": "NS4-17",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Tout manm klib deba yo li omwen yon atik pa semèn. Nadia se manm klib deba a. Ki konklizyon ki suiv lojikman?",
      "choices": [
        "Nadia li omwen yon atik pa semèn.",
        "Nadia li egzakteman yon atik pa semèn.",
        "Tout moun ki li atik yo se manm klib deba a.",
        "Nadia li yon atik chak jou."
      ],
      "correctIndex": 0,
      "answerGuide": "Règ la aplike pou tout manm klib la, epi Nadia se manm; kidonk li li omwen yon atik pa semèn.",
      "rubric": "1 pwen pou konklizyon ki nesesè a; 0 sinon."
    },
    {
      "id": "NS4-18",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Si yon rapò egzakteman ekilibre, pwa bò gòch la egal pwa bò dwat la. Nan rapò P a, bò gòch la pi lou pase bò dwat la. Ki konklizyon ki valab?",
      "choices": [
        "Rapò P a egzakteman ekilibre.",
        "Rapò P a pa egzakteman ekilibre.",
        "Bò dwat rapò P a pi lou.",
        "De bò yo gen menm pwa."
      ],
      "correctIndex": 1,
      "answerGuide": "Si pwa yo pa egal, kondisyon pou ekilib egzak la pa satisfè.",
      "rubric": "1 pwen pou dedwi rapò a pa ekilibre; 0 sinon."
    },
    {
      "id": "NS4-19",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Nan yon kòd, chak lèt ranplase ak pwochen lèt nan alfabè a: A vin B, B vin C, elatriye, epi Z vin A. Dapre menm règ la, ki sa mo ‘LAK’ vin?",
      "choices": [
        "MBL",
        "KZJ",
        "MAL",
        "LBK"
      ],
      "correctIndex": 0,
      "answerGuide": "L vin M, A vin B, K vin L; kidonk LAK vin MBL.",
      "rubric": "1 pwen pou MBL; 0 sinon."
    },
    {
      "id": "NS4-20",
      "subject": "Rezònman",
      "language": "ht",
      "type": "mcq",
      "prompt": "Twa dosye A, B ak C klase nan twa plas youn dèyè lòt. A vini anvan B, epi C vini apre B. Ki lòd ki satisfè toude kondisyon yo?",
      "choices": [
        "A, B, C",
        "B, A, C",
        "C, B, A",
        "A, C, B"
      ],
      "correctIndex": 0,
      "answerGuide": "A dwe vini anvan B; C dwe vini apre B. Se sèlman lòd A, B, C ki satisfè toude kondisyon yo.",
      "rubric": "1 pwen pou A, B, C; 0 sinon."
    }
  ]
};

export function getAdmissionAssessmentQuestions(grade: string, durationMinutes = 30): AssessmentQuestion[] {
  const questions = durationMinutes >= 90 ? extendedAssessmentBank[grade] : privateBank[grade];
  if (!questions) throw new Error(`No admission assessment bank for ${grade}`);
  return questions;
}

export function getPublicAssessmentQuestions(grade: string, durationMinutes = 30) {
  return getAdmissionAssessmentQuestions(grade, durationMinutes).map(({ id, subject, language, type, prompt, choices }) => ({
    id, subject, language, type, prompt, choices,
  }));
}

export function getAdmissionAssessmentWrittenMaximum(grade: string, durationMinutes = 30) {
  return getAdmissionAssessmentQuestions(grade, durationMinutes).reduce(
    (total, question) => total + (question.type === "short" ? 1 : question.type === "long" ? 2 : 0),
    0,
  );
}

export function scoreAdmissionAssessment(grade: string, answers: AdmissionAssessmentAnswer[], durationMinutes = 30) {
  const questions = getAdmissionAssessmentQuestions(grade, durationMinutes);
  if (!Array.isArray(answers) || answers.length !== questions.length)
    throw new Error(`Exactly ${questions.length} assessment answers are required`);
  const answersById = new Map<string, number | string | null>();
  for (const answer of answers) {
    if (!answer || typeof answer.questionId !== "string" || answersById.has(answer.questionId))
      throw new Error("Assessment responses contain an invalid or duplicate question ID");
    answersById.set(answer.questionId, answer.value);
  }
  if (answersById.size !== questions.length || questions.some(question => !answersById.has(question.id)))
    throw new Error("Assessment responses do not match this question set");
  let autoScore = 0;
  for (const question of questions) {
    const value = answersById.get(question.id);
    if (question.type === "mcq") {
      if (value === null) continue;
      if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > 3)
        throw new Error("Every multiple-choice question requires one valid selected option");
      if (value === question.correctIndex) autoScore += 1;
    } else {
      if (value === null) continue;
      if (typeof value !== "string") throw new Error("Written responses must be text");
      const maxLength = question.type === "short" ? 1000 : 4000;
      if (value.length > maxLength) throw new Error("A written response exceeds its allowed length");
    }
  }
  return autoScore;
}
