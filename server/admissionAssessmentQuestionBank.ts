export const ADMISSION_ASSESSMENT_SUBJECTS = [
  "Français",
  "Bible",
  "Mathématiques",
  "Sciences expérimentales",
  "Sciences sociales",
] as const;

export type AdmissionAssessmentSubject = typeof ADMISSION_ASSESSMENT_SUBJECTS[number];
export type AdmissionAssessmentGradeBand = "7e–9e AF" | "NS1–NS4";
export type AdmissionAssessmentDifficulty = "base" | "intermédiaire" | "avancé";

export type AdmissionMCQQuestion = {
  id: string;
  subject: AdmissionAssessmentSubject;
  gradeBand: AdmissionAssessmentGradeBand;
  language: "fr";
  difficulty: AdmissionAssessmentDifficulty;
  prompt: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
};

export const admissionAssessmentQuestionBank: AdmissionMCQQuestion[] = [
  {
    "choices": [
      "lisent",
      "un roman",
      "roman",
      "Les élèves"
    ],
    "correctIndex": 3,
    "difficulty": "base",
    "explanation": "« Les élèves » est le groupe nominal qui accomplit l’action de lire.",
    "gradeBand": "7e–9e AF",
    "id": "FRA-001",
    "language": "fr",
    "prompt": "Dans la phrase « Les élèves lisent un roman », quel est le sujet du verbe ?",
    "subject": "Français"
  },
  {
    "choices": [
      "chèvre",
      "traverse",
      "chemin",
      "petite"
    ],
    "correctIndex": 3,
    "difficulty": "base",
    "explanation": "« Petite » caractérise le nom « chèvre ».",
    "gradeBand": "7e–9e AF",
    "id": "FRA-002",
    "language": "fr",
    "prompt": "Quel mot est un adjectif qualificatif dans « La petite chèvre traverse le chemin » ?",
    "subject": "Français"
  },
  {
    "choices": [
      "finit",
      "finis",
      "finissent",
      "finissez"
    ],
    "correctIndex": 2,
    "difficulty": "base",
    "explanation": "Le sujet « Mes sœurs » est à la troisième personne du pluriel : « finissent ».",
    "gradeBand": "7e–9e AF",
    "id": "FRA-003",
    "language": "fr",
    "prompt": "Complète correctement : « Mes sœurs ___ leurs devoirs après le repas. »",
    "subject": "Français"
  },
  {
    "choices": [
      "des journals",
      "des journales",
      "des journau",
      "des journaux"
    ],
    "correctIndex": 3,
    "difficulty": "base",
    "explanation": "Le pluriel de « journal » s’écrit « journaux ».",
    "gradeBand": "7e–9e AF",
    "id": "FRA-004",
    "language": "fr",
    "prompt": "Quel est le pluriel correctement orthographié de « un journal » ?",
    "subject": "Français"
  },
  {
    "choices": [
      "content",
      "inquiet",
      "lent",
      "fragile"
    ],
    "correctIndex": 0,
    "difficulty": "base",
    "explanation": "« Content » signifie éprouver de la joie, comme « joyeux ».",
    "gradeBand": "7e–9e AF",
    "id": "FRA-005",
    "language": "fr",
    "prompt": "Quel mot est un synonyme de « joyeux » ?",
    "subject": "Français"
  },
  {
    "choices": [
      "Nous partirons demain.",
      "Nous avons terminé le travail.",
      "Nous terminons le travail.",
      "Nous terminions le travail."
    ],
    "correctIndex": 1,
    "difficulty": "base",
    "explanation": "Le passé composé se forme ici avec l’auxiliaire « avons » et le participe passé « terminé ».",
    "gradeBand": "7e–9e AF",
    "id": "FRA-006",
    "language": "fr",
    "prompt": "Dans quelle phrase le verbe est-il au passé composé ?",
    "subject": "Français"
  },
  {
    "choices": [
      "tu",
      "m’",
      "le livre",
      "intéressant"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "Le pronom relatif « que » reprend le nom « livre ».",
    "gradeBand": "7e–9e AF",
    "id": "FRA-007",
    "language": "fr",
    "prompt": "Dans « Le livre que tu m’as prêté est intéressant », quel est l’antécédent du pronom relatif « que » ?",
    "subject": "Français"
  },
  {
    "choices": [
      "ces",
      "c’est",
      "s’est",
      "ses"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "« Ses » est un déterminant possessif qui indique que les affaires lui appartiennent; devant un nom féminin pluriel, on écrit « ses affaires ».",
    "gradeBand": "7e–9e AF",
    "id": "FRA-008",
    "language": "fr",
    "prompt": "Choisis la forme correcte : « Elle a rangé ___ affaires avant de sortir. »",
    "subject": "Français"
  },
  {
    "choices": [
      "Le chat dort sous la table.",
      "Le chat semble calme.",
      "Le chat poursuit la souris.",
      "Le chat miaule doucement."
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "« Sous la table » indique le lieu où le chat dort.",
    "gradeBand": "7e–9e AF",
    "id": "FRA-009",
    "language": "fr",
    "prompt": "Quelle phrase contient un complément circonstanciel de lieu ?",
    "subject": "Français"
  },
  {
    "choices": [
      "pouvoir",
      "prendre",
      "partir",
      "mettre"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "« Prenez » est une forme conjuguée du verbe « prendre ».",
    "gradeBand": "7e–9e AF",
    "id": "FRA-010",
    "language": "fr",
    "prompt": "Quel est l’infinitif du verbe conjugué dans « Vous prenez le bus chaque matin » ?",
    "subject": "Français"
  },
  {
    "choices": [
      "mais",
      "ou",
      "donc",
      "ni"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "« Donc » exprime la conséquence de la pluie : rester à l’intérieur.",
    "gradeBand": "7e–9e AF",
    "id": "FRA-011",
    "language": "fr",
    "prompt": "Quel mot complète correctement la phrase ? « Il pleut, ___ nous resterons à l’intérieur. »",
    "subject": "Français"
  },
  {
    "choices": [
      "heureusee",
      "heureux",
      "heureusse",
      "heureuse"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Le féminin de « heureux » s’écrit « heureuse ».",
    "gradeBand": "7e–9e AF",
    "id": "FRA-012",
    "language": "fr",
    "prompt": "Quel est le féminin de l’adjectif « heureux » ?",
    "subject": "Français"
  },
  {
    "choices": [
      "jouent dans la cour",
      "Les enfants",
      "dans la cour",
      "la cour"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "Le groupe verbal comprend le verbe « jouent » et son complément « dans la cour ».",
    "gradeBand": "7e–9e AF",
    "id": "FRA-013",
    "language": "fr",
    "prompt": "Dans « Les enfants jouent dans la cour », quel est le groupe verbal ?",
    "subject": "Français"
  },
  {
    "choices": [
      "Mina dit « Je rentre tôt ».",
      "Mina dit : « Je rentre tôt. »",
      "Mina dit, « Je rentre tôt ».",
      "Mina dit : Je rentre tôt ?"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Les deux-points annoncent les paroles, encadrées par des guillemets; le point final se place dans les guillemets.",
    "gradeBand": "7e–9e AF",
    "id": "FRA-014",
    "language": "fr",
    "prompt": "Choisis la phrase correctement ponctuée au discours direct.",
    "subject": "Français"
  },
  {
    "choices": [
      "ajouter",
      "grandir",
      "diminuer",
      "multiplier"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "« Diminuer » signifie devenir moins grand ou moins important, contrairement à « augmenter ».",
    "gradeBand": "7e–9e AF",
    "id": "FRA-015",
    "language": "fr",
    "prompt": "Quel est le contraire de « augmenter » ?",
    "subject": "Français"
  },
  {
    "choices": [
      "Les fleurs que j’ai cueilli sont jaunes.",
      "Les fleurs que j’ai cueillies sont jaune.",
      "Les fleurs que j’ai cueillies sont jaunes.",
      "Les fleurs que j’ai cueillies est jaunes."
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "« Fleurs » est féminin pluriel; le participe passé précédé du COD « que » s’accorde en « cueillies », et « jaunes » s’accorde aussi avec « fleurs ».",
    "gradeBand": "7e–9e AF",
    "id": "FRA-016",
    "language": "fr",
    "prompt": "Dans quelle phrase l’accord du participe passé est-il correct ?",
    "subject": "Français"
  },
  {
    "choices": [
      "doucement",
      "Paul",
      "parle",
      "aucun"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "« Doucement » précise la manière dont Paul parle; c’est un adverbe.",
    "gradeBand": "7e–9e AF",
    "id": "FRA-017",
    "language": "fr",
    "prompt": "Dans « Paul parle doucement », quel mot est un adverbe ?",
    "subject": "Français"
  },
  {
    "choices": [
      "sommes",
      "étions",
      "serons",
      "fûmes"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Dans cette hypothèse, la proposition introduite par « si » est à l’imparfait : « si nous étions prêts ».",
    "gradeBand": "7e–9e AF",
    "id": "FRA-018",
    "language": "fr",
    "prompt": "Quelle forme du verbe « être » complète cette phrase ? « Si nous ___ prêts, nous commencerions. »",
    "subject": "Français"
  },
  {
    "choices": [
      "puisque",
      "ainsi",
      "pourtant",
      "ensuite"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "« Pourtant » introduit une idée opposée ou inattendue par rapport à ce qui précède.",
    "gradeBand": "7e–9e AF",
    "id": "FRA-019",
    "language": "fr",
    "prompt": "Quel mot de liaison exprime une opposition ?",
    "subject": "Français"
  },
  {
    "choices": [
      "superlatif absolu",
      "superlatif relatif",
      "comparatif d’infériorité",
      "comparatif de supériorité"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "La construction « plus … que » exprime le comparatif de supériorité.",
    "gradeBand": "7e–9e AF",
    "id": "FRA-020",
    "language": "fr",
    "prompt": "Dans « Cette robe est plus longue que la mienne », quel degré de l’adjectif est employé ?",
    "subject": "Français"
  },
  {
    "choices": [
      "une subordonnée circonstancielle de concession",
      "une subordonnée relative",
      "une subordonnée complétive sujet",
      "une proposition principale"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "« Bien que » introduit une subordonnée circonstancielle qui exprime la concession.",
    "gradeBand": "NS1–NS4",
    "id": "FRA-021",
    "language": "fr",
    "prompt": "Dans « Bien qu’il soit fatigué, il poursuit son travail », quelle est la nature de la proposition introduite par « bien que » ?",
    "subject": "Français"
  },
  {
    "choices": [
      "Je pense qu’elle vient demain.",
      "Il faut que vous soyez attentifs.",
      "Nous savons qu’il puisse réussir.",
      "Elle affirme qu’ils aient terminé."
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "L’expression impersonnelle « il faut que » commande normalement le subjonctif : « soyez ».",
    "gradeBand": "NS1–NS4",
    "id": "FRA-022",
    "language": "fr",
    "prompt": "Dans quelle phrase le subjonctif est-il correctement employé ?",
    "subject": "Français"
  },
  {
    "choices": [
      "Cette nouvelle",
      "a bouleversé",
      "la classe",
      "aucun complément"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "La nouvelle a bouleversé qui ? « La classe » est le complément d’objet direct.",
    "gradeBand": "NS1–NS4",
    "id": "FRA-023",
    "language": "fr",
    "prompt": "Dans « Cette nouvelle a bouleversé la classe », quel est le complément d’objet direct ?",
    "subject": "Français"
  },
  {
    "choices": [
      "écrit",
      "écrite",
      "écrits",
      "écrites"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Le COD « qu’ » reprend « lettres », placé avant l’auxiliaire; le participe passé s’accorde au féminin pluriel : « écrites ».",
    "gradeBand": "NS1–NS4",
    "id": "FRA-024",
    "language": "fr",
    "prompt": "Choisis l’orthographe correcte : « Les lettres qu’elle a ___ hier sont déjà parties. »",
    "subject": "Français"
  },
  {
    "choices": [
      "Le rapport a été rédigé par la secrétaire.",
      "La secrétaire rédige le rapport.",
      "La secrétaire rédige rapidement.",
      "Le rapport semble complet."
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "La phrase passive se forme avec « être » et un participe passé; l’agent est introduit par « par ».",
    "gradeBand": "NS1–NS4",
    "id": "FRA-025",
    "language": "fr",
    "prompt": "Quelle phrase est à la voix passive ?",
    "subject": "Français"
  },
  {
    "choices": [
      "complément d’objet direct",
      "complément d’objet indirect",
      "complément circonstanciel de lieu",
      "attribut du sujet"
    ],
    "correctIndex": 1,
    "difficulty": "avancé",
    "explanation": "Le groupe répond à « expliquer à qui ? »; il est complément d’objet indirect.",
    "gradeBand": "NS1–NS4",
    "id": "FRA-026",
    "language": "fr",
    "prompt": "Dans « Le professeur expliqua la règle aux élèves », quelle est la fonction de « aux élèves » ?",
    "subject": "Français"
  },
  {
    "choices": [
      "en revanche",
      "bien que",
      "par conséquent",
      "tandis que"
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "« Par conséquent » introduit le résultat logique des révisions.",
    "gradeBand": "NS1–NS4",
    "id": "FRA-027",
    "language": "fr",
    "prompt": "Quel connecteur convient pour exprimer une conséquence ? « Il avait soigneusement révisé; ___, il a réussi l’épreuve. »",
    "subject": "Français"
  },
  {
    "choices": [
      "J’aurais préféré que tu viens plus tôt.",
      "J’aurais préférer que tu viennes plus tôt.",
      "J’aurai préféré que tu viennes plus tôt.",
      "J’aurais préféré que tu viennes plus tôt."
    ],
    "correctIndex": 3,
    "difficulty": "avancé",
    "explanation": "« J’aurais préféré » est au conditionnel passé; après cette expression de souhait non réalisé, le subjonctif « viennes » convient.",
    "gradeBand": "NS1–NS4",
    "id": "FRA-028",
    "language": "fr",
    "prompt": "Quelle phrase utilise correctement le conditionnel passé pour exprimer un regret ?",
    "subject": "Français"
  },
  {
    "choices": [
      "dont",
      "qui",
      "que",
      "où"
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "Le pronom relatif « dont » reprend un complément construit avec « de » : discuter de la décision.",
    "gradeBand": "NS1–NS4",
    "id": "FRA-029",
    "language": "fr",
    "prompt": "Dans « La décision dont nous discutons sera annoncée demain », quel élément remplace « de la décision » ?",
    "subject": "Français"
  },
  {
    "choices": [
      "Le livre que tu lis est ancien.",
      "Je crois qu’elle a compris la consigne.",
      "Quand la cloche sonne, les élèves sortent.",
      "Malgré la pluie, ils avancent."
    ],
    "correctIndex": 1,
    "difficulty": "avancé",
    "explanation": "« Qu’elle a compris la consigne » complète le verbe « crois »; c’est une subordonnée complétive.",
    "gradeBand": "NS1–NS4",
    "id": "FRA-030",
    "language": "fr",
    "prompt": "Quelle phrase contient une proposition subordonnée complétive ?",
    "subject": "Français"
  },
  {
    "choices": [
      "Il a corrigé le texte au lieu de le traduire.",
      "Il n’a corrigé ni traduit le texte.",
      "Il a corrigé le texte et l’a traduit également.",
      "Il a traduit le texte sans le corriger."
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "La locution « ne… pas seulement » indique que la correction s’ajoute à une autre action, la traduction.",
    "gradeBand": "NS1–NS4",
    "id": "FRA-031",
    "language": "fr",
    "prompt": "Quelle reformulation conserve le sens de « Il n’a pas seulement corrigé le texte; il l’a aussi traduit » ?",
    "subject": "Français"
  },
  {
    "choices": [
      "Elles se sont lavé les mains.",
      "Elles se sont lavées les mains.",
      "Elle s’est lavés les mains.",
      "Elles se sont laver les mains."
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "Le COD « les mains » suit le verbe; le pronom « se » est ici complément indirect, donc « lavé » reste invariable.",
    "gradeBand": "NS1–NS4",
    "id": "FRA-032",
    "language": "fr",
    "prompt": "Quelle phrase respecte l’accord du participe passé avec un verbe pronominal ?",
    "subject": "Français"
  },
  {
    "choices": [
      "elle exprime la cause de la phrase entière",
      "elle complète le nom « vent » comme une relative",
      "elle est le sujet de « s’est calmé »",
      "elle rapporte des paroles au discours indirect"
    ],
    "correctIndex": 1,
    "difficulty": "avancé",
    "explanation": "Introduite par « qui », la proposition relative apporte une précision sur son antécédent « vent ».",
    "gradeBand": "NS1–NS4",
    "id": "FRA-033",
    "language": "fr",
    "prompt": "Dans « Le vent, qui soufflait depuis l’aube, s’est calmé », quel rôle joue la proposition « qui soufflait depuis l’aube » ?",
    "subject": "Français"
  },
  {
    "choices": [
      "partent",
      "partiront",
      "partaient",
      "soient parties"
    ],
    "correctIndex": 3,
    "difficulty": "avancé",
    "explanation": "Le verbe « douter que » appelle le subjonctif; l’action de partir est antérieure au moment évoqué, d’où le subjonctif passé « soient parties ».",
    "gradeBand": "NS1–NS4",
    "id": "FRA-034",
    "language": "fr",
    "prompt": "Complète la phrase en respectant le mode exigé et l’antériorité de l’action : « Je doute qu’elles ___ déjà parties à cette heure-là. »",
    "subject": "Français"
  },
  {
    "choices": [
      "« Je reviendrai demain, répondit-il, si le temps le permet. »",
      "« Je reviendrai demain répondit-il si le temps le permet. »",
      "« Je reviendrai demain, répondit-il si le temps le permet. »",
      "« Je reviendrai demain répondit-il, si le temps le permet. »"
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "L’incise « répondit-il » est isolée par des virgules à l’intérieur des guillemets.",
    "gradeBand": "NS1–NS4",
    "id": "FRA-035",
    "language": "fr",
    "prompt": "Quelle phrase est correctement ponctuée pour encadrer une incise ?",
    "subject": "Français"
  },
  {
    "choices": [
      "la condition",
      "la concession",
      "la conséquence",
      "la comparaison"
    ],
    "correctIndex": 1,
    "difficulty": "avancé",
    "explanation": "« Quoiqu’ » (bien que) introduit une concession : la vérification se fait malgré sa connaissance du sujet.",
    "gradeBand": "NS1–NS4",
    "id": "FRA-036",
    "language": "fr",
    "prompt": "Dans « Quoiqu’il connaisse bien le sujet, il vérifie ses sources », quelle relation logique est exprimée ?",
    "subject": "Français"
  },
  {
    "choices": [
      "La mer est agitée ce matin.",
      "Le navire avance comme une flèche.",
      "Cette enfant est un rayon de soleil.",
      "Le soleil brille au-dessus du port."
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "« Un rayon de soleil » attribue directement à l’enfant une image valorisante sans outil de comparaison : c’est une métaphore.",
    "gradeBand": "NS1–NS4",
    "id": "FRA-037",
    "language": "fr",
    "prompt": "Quelle phrase contient une métaphore ?",
    "subject": "Français"
  },
  {
    "choices": [
      "Paul dit qu’il terminait ce travail le lendemain.",
      "Paul a dit qu’il terminerait ce travail demain.",
      "Paul dit qu’il terminera ce travail le lendemain.",
      "Paul dit qu’il terminera ce travail demain."
    ],
    "correctIndex": 3,
    "difficulty": "avancé",
    "explanation": "Avec un verbe introducteur au présent, le futur reste au futur et « demain » reste inchangé.",
    "gradeBand": "NS1–NS4",
    "id": "FRA-038",
    "language": "fr",
    "prompt": "Quelle phrase transforme correctement en discours indirect : Paul dit : « Je terminerai ce travail demain. » ?",
    "subject": "Français"
  },
  {
    "choices": [
      "subjonctif",
      "indicatif",
      "conditionnel",
      "impératif"
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "L’expression impersonnelle « il est essentiel que » exige ici le subjonctif : « respecte ».",
    "gradeBand": "NS1–NS4",
    "id": "FRA-039",
    "language": "fr",
    "prompt": "Quel est le mode du verbe en majuscules dans « Il est essentiel que chacun RESPECTE les consignes » ?",
    "subject": "Français"
  },
  {
    "choices": [
      "Quoi que malade, elle a terminé son devoir.",
      "Quoique malade, elle a terminé son devoir.",
      "Quoiqu’elle malade, elle a terminé son devoir.",
      "Quoi que elle soit malade, elle a terminé son devoir."
    ],
    "correctIndex": 1,
    "difficulty": "avancé",
    "explanation": "« Quoique » signifie « bien que » et introduit une concession; devant l’adjectif « malade », il s’écrit en un seul mot.",
    "gradeBand": "NS1–NS4",
    "id": "FRA-040",
    "language": "fr",
    "prompt": "Quelle phrase emploie correctement « quoique » en un seul mot ?",
    "subject": "Français"
  },
  {
    "choices": [
      "Six jours",
      "Sept jours",
      "Quatre jours",
      "Huit jours"
    ],
    "correctIndex": 0,
    "difficulty": "base",
    "explanation": "Le récit de la Genèse présente la création en six jours, suivis d’un jour de repos.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-001",
    "language": "fr",
    "prompt": "Selon le récit de la Genèse, en combien de jours Dieu créa-t-il le monde avant le jour de repos ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Abraham",
      "Noé",
      "Moïse",
      "Jacob"
    ],
    "correctIndex": 1,
    "difficulty": "base",
    "explanation": "Dans la Genèse, Noé reçoit l’instruction de construire l’arche avant le déluge.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-002",
    "language": "fr",
    "prompt": "Quel personnage construisit une arche pour abriter sa famille et des animaux pendant le déluge ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Le Jourdain",
      "La mer Morte",
      "La mer Rouge",
      "Le lac de Tibériade"
    ],
    "correctIndex": 2,
    "difficulty": "base",
    "explanation": "Le récit de l’Exode raconte la traversée de la mer Rouge par les Israélites.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-003",
    "language": "fr",
    "prompt": "Quel plan d’eau les Israélites traversèrent-ils dans le récit de leur sortie d’Égypte ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Salomon",
      "Saül",
      "Jonathan",
      "David"
    ],
    "correctIndex": 3,
    "difficulty": "base",
    "explanation": "David affronta Goliath avec une fronde et une pierre, selon le récit de 1 Samuel 17.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-004",
    "language": "fr",
    "prompt": "Quel jeune berger vainquit Goliath ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Jonas",
      "Élie",
      "Ésaïe",
      "Amos"
    ],
    "correctIndex": 0,
    "difficulty": "base",
    "explanation": "Le livre de Jonas raconte qu’un grand poisson l’avala et qu’il y resta trois jours et trois nuits.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-005",
    "language": "fr",
    "prompt": "Quel prophète fut avalé par un grand poisson après avoir fui sa mission ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Nazareth",
      "Bethléem",
      "Jérusalem",
      "Capernaüm"
    ],
    "correctIndex": 1,
    "difficulty": "base",
    "explanation": "Les récits de Matthieu et de Luc situent la naissance de Jésus à Bethléem.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-006",
    "language": "fr",
    "prompt": "Dans quelle ville Jésus est-il né, selon les récits de Matthieu et de Luc ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Dix",
      "Sept",
      "Douze",
      "Quatorze"
    ],
    "correctIndex": 2,
    "difficulty": "base",
    "explanation": "Les Évangiles rapportent que Jésus choisit douze apôtres.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-007",
    "language": "fr",
    "prompt": "Combien d’apôtres Jésus choisit-il parmi ses disciples, selon les Évangiles ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Aaron",
      "Josué",
      "Samuel",
      "Moïse"
    ],
    "correctIndex": 3,
    "difficulty": "base",
    "explanation": "Moïse conduit le peuple d’Israël hors d’Égypte dans le récit de l’Exode.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-008",
    "language": "fr",
    "prompt": "Quel homme conduisit les Israélites hors d’Égypte dans le récit de l’Exode ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Matthieu",
      "Marc",
      "Luc",
      "Jean"
    ],
    "correctIndex": 0,
    "difficulty": "base",
    "explanation": "La visite des mages est racontée dans Matthieu 2.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-009",
    "language": "fr",
    "prompt": "Dans quel évangile se trouve le récit de la visite des mages à l’enfant Jésus ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Un prêtre",
      "Un Samaritain",
      "Un soldat romain",
      "Un marchand"
    ],
    "correctIndex": 1,
    "difficulty": "base",
    "explanation": "Dans la parabole de Jésus, c’est un Samaritain qui soigne l’homme blessé.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-010",
    "language": "fr",
    "prompt": "Dans la parabole, qui s’arrête pour aider l’homme blessé sur la route de Jéricho ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Ne pas voler",
      "Ne pas porter de faux témoignage",
      "Honore ton père et ta mère",
      "Ne pas convoiter"
    ],
    "correctIndex": 2,
    "difficulty": "base",
    "explanation": "« Honore ton père et ta mère » fait partie des Dix Commandements.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-011",
    "language": "fr",
    "prompt": "Quel commandement demande d’honorer son père et sa mère ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Des olives",
      "Du poisson",
      "Des figues",
      "La manne"
    ],
    "correctIndex": 3,
    "difficulty": "base",
    "explanation": "Le livre de l’Exode rapporte que les Israélites recueillaient la manne dans le désert.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-012",
    "language": "fr",
    "prompt": "Quel aliment, décrit comme une fine couche sur le sol, les Israélites recueillaient-ils dans le désert ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Il calma le vent et la mer",
      "Il transforma l’eau en vin",
      "Il fit apparaître du pain dans la barque",
      "Il marcha jusqu’à Jérusalem"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "Les récits des Évangiles racontent que Jésus calma le vent et la mer.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-013",
    "language": "fr",
    "prompt": "Quel miracle Jésus accomplit-il lorsque ses disciples étaient dans une barque au milieu d’une tempête ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Bethléem",
      "Damas",
      "Rome",
      "Antioche"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Actes 9 rapporte que Saul se rendait à Damas lorsqu’il eut sa rencontre avec Jésus.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-014",
    "language": "fr",
    "prompt": "Vers quelle ville Saul se rendait-il lorsqu’il eut la vision qui transforma sa vie ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Matthieu",
      "Marc",
      "Jean",
      "Luc"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "Le récit des noces de Cana se trouve en Jean 2.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-015",
    "language": "fr",
    "prompt": "Dans quel évangile trouve-t-on le récit des noces de Cana, où Jésus change l’eau en vin ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "La Pâque",
      "La fête des Tabernacles",
      "La fête des Trompettes",
      "La Pentecôte"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Actes 2 situe cet événement le jour de la Pentecôte.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-016",
    "language": "fr",
    "prompt": "Quelle fête est célébrée lorsque, selon le livre des Actes, le Saint-Esprit descend sur les disciples à Jérusalem ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Daniel",
      "Ézéchiel",
      "Jérémie",
      "Osée"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "Daniel 6 raconte que Daniel fut jeté dans la fosse aux lions et en sortit sain et sauf.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-017",
    "language": "fr",
    "prompt": "Quel prophète fut jeté dans une fosse aux lions, selon le livre qui porte son nom ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Bartimée",
      "Zachée",
      "Nicodème",
      "Lazare"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Luc 19 raconte que Zachée monta dans un sycomore pour voir Jésus.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-018",
    "language": "fr",
    "prompt": "Quel collecteur d’impôts monta dans un arbre pour voir Jésus passer à Jéricho ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Thomas",
      "André",
      "Le disciple que Jésus aimait",
      "Philippe"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "Dans Jean 21, le disciple que Jésus aimait dit à Pierre : « C’est le Seigneur ! »",
    "gradeBand": "7e–9e AF",
    "id": "BIB-019",
    "language": "fr",
    "prompt": "Qui reconnut Jésus après la pêche miraculeuse, lorsqu’il se tenait sur le rivage, selon Jean 21 ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Aux mages",
      "Aux prêtres du Temple",
      "Aux pêcheurs de Galilée",
      "Aux bergers"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Luc 2 raconte que l’annonce de la naissance de Jésus fut faite à des bergers.",
    "gradeBand": "7e–9e AF",
    "id": "BIB-020",
    "language": "fr",
    "prompt": "Selon l’évangile de Luc, à qui un ange annonça-t-il la naissance de Jésus alors qu’ils gardaient leurs troupeaux la nuit ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Vingt",
      "Dix",
      "Trente",
      "Quarante"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "Genèse 37:28 précise que Joseph fut vendu pour vingt pièces d’argent.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-021",
    "language": "fr",
    "prompt": "Pour combien de pièces d’argent Joseph fut-il vendu par ses frères à des marchands, selon Genèse 37 ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Les grenouilles",
      "La mort des premiers-nés",
      "Les sauterelles",
      "Les ténèbres"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Exode 12 décrit la mort des premiers-nés comme la dixième plaie.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-022",
    "language": "fr",
    "prompt": "Quelle fut la dixième plaie d’Égypte, selon le livre de l’Exode ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Caleb",
      "Aaron",
      "Josué",
      "Gédéon"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "Le livre de Josué présente celui-ci comme le successeur de Moïse à la tête du peuple.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-023",
    "language": "fr",
    "prompt": "Qui succéda à Moïse pour conduire les Israélites vers le pays de Canaan ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Sa sœur",
      "Sa fille",
      "Sa tante",
      "Sa belle-mère"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Ruth était la belle-fille de Naomi; le récit présente leur lien familial après la mort des maris.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-024",
    "language": "fr",
    "prompt": "Qui était Naomi par rapport à Ruth ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Le mont Carmel",
      "Le mont Sinaï",
      "Le mont des Oliviers",
      "Le mont Nébo"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "1 Rois 18 situe l’épreuve entre Élie et les prophètes de Baal sur le mont Carmel.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-025",
    "language": "fr",
    "prompt": "Sur quelle montagne Élie affronta-t-il les prophètes de Baal, selon 1 Rois 18 ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Le Temple de Salomon",
      "La muraille de la ville",
      "Le palais royal",
      "L’autel de Béthel"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Le livre de Néhémie raconte la reconstruction des murailles de Jérusalem.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-026",
    "language": "fr",
    "prompt": "Quel ouvrage Nehemie entreprit-il de rebâtir à Jérusalem après son retour d’exil ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Esther",
      "Ruth",
      "Néhémie",
      "Job"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "Néhémie 8 décrit Esdras lisant le livre de la Loi devant l’assemblée.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-027",
    "language": "fr",
    "prompt": "Dans quel livre Esdras lit-il le livre de la Loi au peuple rassemblé à Jérusalem ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Haman",
      "Assuérus",
      "Esdras",
      "Mardochée"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Le livre d’Esther rapporte que Mardochée prit Esther sous sa protection et l’éleva.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-028",
    "language": "fr",
    "prompt": "Quel parent de la reine Esther l’éleva et lui conseilla de ne pas révéler son origine au début du récit ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Berger et cultivateur de sycomores",
      "Pêcheur et constructeur de bateaux",
      "Prêtre et scribe",
      "Soldat et gouverneur"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "Amos 7:14 le décrit comme gardien de troupeaux et cultivateur de sycomores.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-029",
    "language": "fr",
    "prompt": "Quel métier ou activité Amos mentionne-t-il à propos de son origine en Amos 7:14 ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Nahum",
      "Michée",
      "Malachie",
      "Sophonie"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Michée 5:1 (ou 5:2 selon la numérotation) mentionne Bethléem Ephrata et un dirigeant pour Israël.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-030",
    "language": "fr",
    "prompt": "Quel prophète nomme Bethléem comme lieu d’où sortira un dirigeant pour Israël ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Jérusalem",
      "Éphèse",
      "Antioche",
      "Corinthe"
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "Actes 13:1–3 situe cette communauté à Antioche, d’où Barnabas et Saul furent envoyés.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-031",
    "language": "fr",
    "prompt": "Dans quelle ville l’assemblée envoya-t-elle Barnabas et Saul en mission après avoir jeûné et prié, selon Actes 13 ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Pierre",
      "Jean",
      "Paul",
      "Philippe"
    ],
    "correctIndex": 3,
    "difficulty": "avancé",
    "explanation": "Actes 8 raconte que Philippe expliqua le passage puis baptisa l’eunuque éthiopien.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-032",
    "language": "fr",
    "prompt": "Quel apôtre baptisa l’eunuque éthiopien après lui avoir expliqué un passage d’Ésaïe ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "À celui qui en reçut cinq",
      "À celui qui en reçut deux",
      "À celui qui en reçut un",
      "À celui qui n’en reçut aucun"
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "Dans Matthieu 25, le maître confie cinq talents au premier serviteur, deux au deuxième et un au troisième.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-033",
    "language": "fr",
    "prompt": "Dans la parabole des talents, à quel serviteur le maître confia-t-il le plus grand nombre de talents ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "En changeant de ville",
      "Par le renouvellement de l’intelligence",
      "En observant les fêtes civiles",
      "En accumulant des richesses"
    ],
    "correctIndex": 1,
    "difficulty": "avancé",
    "explanation": "Romains 12:2 appelle à être transformé par le renouvellement de l’intelligence.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-034",
    "language": "fr",
    "prompt": "Selon Romains 12:2, par quel moyen le croyant est-il appelé à être transformé ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Sagesse, richesse, santé et pouvoir",
      "Courage, patience, savoir et force",
      "Amour, joie, paix et patience",
      "Foi, jeûne, guérison et prophétie"
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "Galates 5:22 commence la liste par l’amour, la joie, la paix et la patience.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-035",
    "language": "fr",
    "prompt": "Laquelle de ces listes correspond aux premiers éléments du fruit de l’Esprit énumérés en Galates 5:22 ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Au grand prêtre",
      "Au gouverneur de Syrie",
      "Au conseil de Jérusalem",
      "À César"
    ],
    "correctIndex": 3,
    "difficulty": "avancé",
    "explanation": "Actes 25:11–12 rapporte que Paul en appela à César et que Festus accepta cet appel.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-036",
    "language": "fr",
    "prompt": "À quelle autorité Paul en appela-t-il après avoir été interrogé par Festus, selon Actes 25 ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Une ferme assurance des choses qu’on espère et une démonstration de celles qu’on ne voit pas",
      "Une liste de règles pour le culte",
      "Une preuve obtenue par l’observation des astres",
      "Un récit des voyages des apôtres"
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "Hébreux 11:1 définit la foi comme une ferme assurance des choses espérées et une démonstration de celles qui ne sont pas vues.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-037",
    "language": "fr",
    "prompt": "Quelle image Hébreux 11:1 emploie-t-il pour décrire la foi ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Des rouleaux de la Loi",
      "Des animaux de toutes sortes",
      "Des lampes allumées",
      "Des couronnes d’or"
    ],
    "correctIndex": 1,
    "difficulty": "avancé",
    "explanation": "Actes 10 décrit un grand linge contenant toutes sortes d’animaux, purs et impurs selon le récit.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-038",
    "language": "fr",
    "prompt": "Dans la vision de Pierre en Actes 10, que voit-il descendre du ciel dans un grand linge ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Reconstruire le Temple de Jérusalem",
      "Choisir un nouveau roi pour Israël",
      "Faire des disciples de toutes les nations et les enseigner",
      "Retourner chacun dans sa ville sans prêcher"
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "Matthieu 28:19–20 rapporte l’ordre de faire des disciples de toutes les nations et de leur enseigner.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-039",
    "language": "fr",
    "prompt": "Dans Matthieu 28, quelle mission Jésus confie-t-il à ses disciples ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "Elle est comme une lampe placée sur un support",
      "Elle est plus grande qu’un grain de moutarde",
      "Elle est semblable à une maison sur le roc",
      "Elle est morte"
    ],
    "correctIndex": 3,
    "difficulty": "avancé",
    "explanation": "Jacques 2:17 affirme que la foi, si elle n’a pas les œuvres, est morte.",
    "gradeBand": "NS1–NS4",
    "id": "BIB-040",
    "language": "fr",
    "prompt": "Quelle formule Jacques emploie-t-il pour décrire une foi qui ne se traduit pas par des actes ?",
    "subject": "Bible"
  },
  {
    "choices": [
      "12",
      "18",
      "24",
      "30"
    ],
    "correctIndex": 0,
    "difficulty": "base",
    "explanation": "12 est divisible à la fois par 4 et par 6, et aucun plus petit nombre positif ne l’est.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-01",
    "language": "fr",
    "prompt": "Quel est le plus petit multiple commun de 4 et de 6 ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "3/9",
      "5/6",
      "1/2",
      "1"
    ],
    "correctIndex": 1,
    "difficulty": "base",
    "explanation": "En prenant le dénominateur commun 6, on obtient 4/6 + 1/6 = 5/6.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-02",
    "language": "fr",
    "prompt": "Calculez : 2/3 + 1/6.",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "15",
      "25",
      "30",
      "35"
    ],
    "correctIndex": 2,
    "difficulty": "base",
    "explanation": "15 % de 200 correspond à 0,15 × 200 = 30.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-03",
    "language": "fr",
    "prompt": "Combien vaut 15 % de 200 ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "5",
      "6",
      "8",
      "7"
    ],
    "correctIndex": 3,
    "difficulty": "base",
    "explanation": "En ajoutant 5 puis en divisant par 3, on trouve x = 21/3 = 7.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-04",
    "language": "fr",
    "prompt": "Quelle est la solution de l’équation 3x − 5 = 16 ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "26 cm",
      "40 cm",
      "13 cm",
      "80 cm"
    ],
    "correctIndex": 0,
    "difficulty": "base",
    "explanation": "Le périmètre vaut 2 × (8 + 5) = 26 cm.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-05",
    "language": "fr",
    "prompt": "Un rectangle mesure 8 cm de longueur et 5 cm de largeur. Quel est son périmètre ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "240 m",
      "2 400 m",
      "24 000 m",
      "24 m"
    ],
    "correctIndex": 1,
    "difficulty": "base",
    "explanation": "Un kilomètre vaut 1 000 mètres, donc 2,4 km = 2 400 m.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-06",
    "language": "fr",
    "prompt": "À combien de mètres correspondent 2,4 kilomètres ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "8",
      "12",
      "15",
      "25"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "Le rapport comporte 8 parts au total; la première part vaut 3/8 × 40 = 15.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-07",
    "language": "fr",
    "prompt": "On partage 40 objets selon le rapport 3:5. Combien d’objets revient à la première part ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "55°",
      "75°",
      "67°",
      "65°"
    ],
    "correctIndex": 3,
    "difficulty": "base",
    "explanation": "La somme des angles d’un triangle est 180°; 180° − 48° − 67° = 65°.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-08",
    "language": "fr",
    "prompt": "Deux angles d’un triangle mesurent 48° et 67°. Quelle est la mesure du troisième angle ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "40",
      "16",
      "58",
      "4"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "7² − 3² = 49 − 9 = 40.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-09",
    "language": "fr",
    "prompt": "Calculez 7² − 3².",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "7",
      "8",
      "9",
      "10"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "La somme est 40 et il y a 5 nombres; la moyenne est 40 ÷ 5 = 8.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-10",
    "language": "fr",
    "prompt": "Quelle est la moyenne de 4, 6, 8, 10 et 12 ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "3/5",
      "5/8",
      "3/8",
      "7/20"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "0,375 = 375/1 000, et la réduction donne 3/8.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-11",
    "language": "fr",
    "prompt": "Quelle fraction irréductible est égale à 0,375 ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "200 m",
      "20 km",
      "500 m",
      "2 km"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "4 × 50 000 cm = 200 000 cm, soit 2 000 m ou 2 km.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-12",
    "language": "fr",
    "prompt": "Sur une carte à l’échelle 1:50 000, une distance mesure 4 cm. Quelle distance réelle cela représente-t-il ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "9",
      "8",
      "40",
      "225"
    ],
    "correctIndex": 0,
    "difficulty": "base",
    "explanation": "En divisant les deux membres par 5, on obtient x = 45 ÷ 5 = 9.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-13",
    "language": "fr",
    "prompt": "Résolvez l’équation 5x = 45.",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "16 cm³",
      "64 cm³",
      "48 cm³",
      "12 cm³"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Le volume du cube est 4³ = 64 cm³.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-14",
    "language": "fr",
    "prompt": "Quel est le volume d’un cube dont chaque arête mesure 4 cm ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "30°",
      "45°",
      "10°",
      "40°"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "Un angle droit mesure 90°; 90° ÷ 9 = 10° par angle.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-15",
    "language": "fr",
    "prompt": "Un angle droit est partagé en 9 angles égaux. Quelle est la mesure de chacun ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "Premier",
      "Troisième",
      "Quatrième",
      "Deuxième"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "L’abscisse est négative et l’ordonnée positive, ce qui situe le point dans le deuxième quadrant.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-16",
    "language": "fr",
    "prompt": "Dans quel quadrant du plan se trouve le point (−3 ; 4) ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "600 gourdes",
      "625 gourdes",
      "700 gourdes",
      "200 gourdes"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "La réduction vaut 0,25 × 800 = 200 gourdes; le prix final est 800 − 200 = 600 gourdes.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-17",
    "language": "fr",
    "prompt": "Un article coûte 800 gourdes. Son prix est réduit de 25 %. Quel est son prix après réduction ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "12",
      "14",
      "15",
      "17,5"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "35 ÷ 5 = 7, puis 7 × 2 = 14.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-18",
    "language": "fr",
    "prompt": "Combien vaut 2/5 de 35 ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "75",
      "80",
      "90",
      "150"
    ],
    "correctIndex": 2,
    "difficulty": "base",
    "explanation": "1,5 × 60 = 90 minutes.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-19",
    "language": "fr",
    "prompt": "Combien de minutes y a-t-il dans 1,5 heure ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "12",
      "13",
      "15",
      "14"
    ],
    "correctIndex": 3,
    "difficulty": "base",
    "explanation": "On ajoute 3 à chaque terme; le terme suivant est 11 + 3 = 14.",
    "gradeBand": "7e–9e AF",
    "id": "MAT-7A-20",
    "language": "fr",
    "prompt": "Quel est le terme suivant de la suite 2, 5, 8, 11, … ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "2 et 3",
      "−2 et −3",
      "1 et 6",
      "−1 et −6"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "Le trinôme se factorise en (x − 2)(x − 3); ses racines sont 2 et 3.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-01",
    "language": "fr",
    "prompt": "Quelles sont les solutions de l’équation x² − 5x + 6 = 0 ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "x = 2, y = 3",
      "x = 3, y = 1",
      "x = 4, y = −1",
      "x = 1, y = 5"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "En additionnant les équations, 3x = 9, donc x = 3; puis y = 1.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-02",
    "language": "fr",
    "prompt": "Résolvez le système : 2x + y = 7 et x − y = 2.",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "0,4",
      "0,5",
      "0,6",
      "0,8"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "Le sinus vaut côté opposé ÷ hypoténuse, soit 6/10 = 0,6.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-03",
    "language": "fr",
    "prompt": "Dans un triangle rectangle, le côté opposé à un angle θ mesure 6 cm et l’hypoténuse 10 cm. Quelle est la valeur de sin θ ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "29",
      "30",
      "31",
      "32"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Le dixième terme vaut 5 + (10 − 1) × 3 = 32.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-04",
    "language": "fr",
    "prompt": "Une suite arithmétique a pour premier terme 5 et pour raison 3. Quel est son dixième terme ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "2",
      "−2",
      "4",
      "−4"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "Pour ax² + bx + c, l’abscisse du sommet est −b/(2a); ici, 8/4 = 2.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-05",
    "language": "fr",
    "prompt": "Quelle est l’abscisse du sommet de la parabole définie par f(x) = 2x² − 8x + 3 ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "1/12",
      "1/6",
      "1/3",
      "7/36"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Six des 36 couples possibles donnent une somme de 7; la probabilité est 6/36 = 1/6.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-06",
    "language": "fr",
    "prompt": "On lance deux dés équilibrés à six faces. Quelle est la probabilité que la somme des résultats soit 7 ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "4",
      "6",
      "5",
      "16"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "Comme 2⁵ = 32, on a log₂(32) = 5.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-07",
    "language": "fr",
    "prompt": "Quelle est la valeur de log₂(32) ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "−1",
      "5",
      "11",
      "1"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Le déterminant est 2 × 3 − 1 × 5 = 1.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-08",
    "language": "fr",
    "prompt": "Calculez le déterminant de la matrice [[2, 1], [5, 3]].",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "96",
      "48",
      "192",
      "64"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "Le sixième terme est 3 × 2⁵ = 96.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-09",
    "language": "fr",
    "prompt": "Une suite géométrique commence par 3 et a pour raison 2. Quel est son sixième terme ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "La distance vaut √((4 − 1)² + (6 − 2)²) = √25 = 5.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-10",
    "language": "fr",
    "prompt": "Quelle est la distance entre les points A(1 ; 2) et B(4 ; 6) ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "2",
      "5",
      "3",
      "4"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "81 = 3⁴, donc x + 1 = 4 et x = 3.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-11",
    "language": "fr",
    "prompt": "Résolvez 3^(x + 1) = 81.",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "16 200 gourdes",
      "16 000 gourdes",
      "16 800 gourdes",
      "16 224 gourdes"
    ],
    "correctIndex": 3,
    "difficulty": "avancé",
    "explanation": "Le montant est 15 000 × 1,04² = 16 224 gourdes.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-12",
    "language": "fr",
    "prompt": "Un capital de 15 000 gourdes est placé à intérêts composés de 4 % par an pendant 2 ans. Quel est le montant final ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "1/6",
      "2/9",
      "1/3",
      "4/9"
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "La probabilité est (4/9) × (3/8) = 12/72 = 1/6.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-13",
    "language": "fr",
    "prompt": "Un sac contient 4 boules rouges et 5 boules d’autres couleurs. On tire deux boules sans remise. Quelle est la probabilité que les deux soient rouges ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "y = 3x − 5",
      "y = −3x + 7",
      "y = −3x − 5",
      "y = 3x + 7"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Avec y − 1 = −3(x − 2), on obtient y = −3x + 7.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-14",
    "language": "fr",
    "prompt": "Quelle est l’équation de la droite de pente −3 qui passe par le point (2 ; 1) ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "18",
      "21",
      "24",
      "36"
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "La raison est 1/2; la somme vaut 12/(1 − 1/2) = 24.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-15",
    "language": "fr",
    "prompt": "Quelle est la somme de la série géométrique infinie 12 + 6 + 3 + … ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "x = 2 ou x = −3",
      "x = 3 ou x = 2",
      "x = −2 ou x = 3",
      "x = 3 ou x = −2"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "On résout 2x − 1 = 5 ou 2x − 1 = −5, ce qui donne x = 3 ou x = −2.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-16",
    "language": "fr",
    "prompt": "Quelles sont les solutions de l’équation |2x − 1| = 5 ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "1/2 et −2",
      "−1/2 et 2",
      "1 et −2",
      "1/2 et 2"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "La factorisation (2x − 1)(x + 2) = 0 donne x = 1/2 et x = −2.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-17",
    "language": "fr",
    "prompt": "Quelles sont les racines de 2x² + 3x − 2 = 0 ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "12π cm²",
      "6π cm²",
      "18π cm²",
      "36π cm²"
    ],
    "correctIndex": 1,
    "difficulty": "avancé",
    "explanation": "L’aire est 60/360 de l’aire du cercle, soit (1/6) × 36π = 6π cm².",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-18",
    "language": "fr",
    "prompt": "Quelle est l’aire d’un secteur de cercle de rayon 6 cm et d’angle au centre de 60° ?",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "x = 8",
      "x = 9",
      "x = 10",
      "x = 7"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "L’équation équivaut à x − 1 = 3² = 9, donc x = 10.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-19",
    "language": "fr",
    "prompt": "Résolvez log₃(x − 1) = 2.",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "x < −2",
      "x < 2",
      "x > 2",
      "x > −2"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "En soustrayant 3 puis en divisant par −2, on inverse le sens de l’inégalité : x > −2.",
    "gradeBand": "NS1–NS4",
    "id": "MAT-NS-20",
    "language": "fr",
    "prompt": "Résolvez l’inéquation 3 − 2x < 7.",
    "subject": "Mathématiques"
  },
  {
    "choices": [
      "La quantité de lumière reçue",
      "Le type de pot utilisé",
      "La quantité d’eau donnée",
      "La durée de l’expérience"
    ],
    "correctIndex": 0,
    "difficulty": "base",
    "explanation": "Pour tester l’effet de la lumière, elle doit faire varier l’exposition lumineuse.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-001",
    "language": "fr",
    "prompt": "Une élève veut vérifier si la lumière influence la croissance de jeunes plants. Quel élément doit-elle modifier entre les deux groupes de plants ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Une balance",
      "Un thermomètre",
      "Une règle graduée",
      "Un chronomètre"
    ],
    "correctIndex": 1,
    "difficulty": "base",
    "explanation": "Le thermomètre mesure la température.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-002",
    "language": "fr",
    "prompt": "Quel instrument convient le mieux pour mesurer la température de l’eau ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "La distillation",
      "La décantation suivie d’une évaporation complète",
      "La filtration",
      "La fusion"
    ],
    "correctIndex": 2,
    "difficulty": "base",
    "explanation": "Le filtre retient les grains de sable et laisse passer l’eau.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-003",
    "language": "fr",
    "prompt": "On mélange du sable et de l’eau. Quelle méthode permet le mieux de séparer le sable de l’eau ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Goûter le liquide pour l’identifier",
      "Diriger l’ouverture du récipient vers soi",
      "Laisser le récipient sans surveillance",
      "Éloigner son visage et utiliser une pince adaptée"
    ],
    "correctIndex": 3,
    "difficulty": "base",
    "explanation": "Éloigner le visage et manipuler avec une pince réduit le risque de brûlure ou de projection.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-004",
    "language": "fr",
    "prompt": "Quelle règle de sécurité faut-il appliquer lorsqu’on chauffe un liquide en laboratoire ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "À l’état liquide",
      "À l’état solide",
      "À l’état gazeux uniquement",
      "À la fois solide et plasma"
    ],
    "correctIndex": 0,
    "difficulty": "base",
    "explanation": "À 20 °C, l’eau pure est généralement liquide.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-005",
    "language": "fr",
    "prompt": "À la pression atmosphérique normale, sous quelle forme l’eau se trouve-t-elle généralement à 20 °C ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Le litre",
      "Le gramme",
      "Le degré Celsius",
      "Le mètre"
    ],
    "correctIndex": 1,
    "difficulty": "base",
    "explanation": "La masse d’un petit objet se mesure couramment en grammes.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-006",
    "language": "fr",
    "prompt": "Quelles unités sont les plus appropriées pour mesurer la masse d’un petit objet ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "8 m/s",
      "0,5 m/s",
      "2 m/s",
      "4 m/s"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "La vitesse moyenne est la distance divisée par le temps : 2 ÷ 4 = 0,5 m/s.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-007",
    "language": "fr",
    "prompt": "Une voiture-jouet parcourt 2 mètres en 4 secondes. Quelle est sa vitesse moyenne ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Retirer la pile",
      "Remplacer le fil par une règle en bois",
      "Ouvrir davantage l’interrupteur",
      "Fermer l’interrupteur"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Fermer l’interrupteur établit un chemin continu pour le courant électrique.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-008",
    "language": "fr",
    "prompt": "Dans un circuit simple, une ampoule ne s’allume pas parce que l’interrupteur est ouvert. Que faut-il faire pour fermer le circuit ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "De l’herbe",
      "De la grenouille",
      "Du soleil directement",
      "De l’eau seulement"
    ],
    "correctIndex": 0,
    "difficulty": "base",
    "explanation": "La flèche indique ici que la sauterelle se nourrit de l’herbe.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-009",
    "language": "fr",
    "prompt": "Dans la chaîne alimentaire herbe → sauterelle → grenouille, de quel organisme la sauterelle se nourrit-elle ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "L’estomac",
      "Les poumons",
      "Les reins",
      "Le foie"
    ],
    "correctIndex": 1,
    "difficulty": "base",
    "explanation": "Les échanges d’oxygène et de dioxyde de carbone se font principalement dans les poumons.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-010",
    "language": "fr",
    "prompt": "Quel organe permet principalement aux humains d’absorber l’oxygène de l’air ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Une image toujours plus grande que l’objet",
      "Une source de lumière nouvelle",
      "Une ombre",
      "Un arc-en-ciel"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "Un objet opaque bloque une partie de la lumière et produit une ombre.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-011",
    "language": "fr",
    "prompt": "Un élève place un objet opaque devant une lampe. Qu’est-ce qui se forme sur l’écran situé derrière l’objet ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Fabriquer les graines",
      "Attirer les insectes par leurs couleurs",
      "Produire la lumière",
      "Absorber l’eau et les sels minéraux du sol"
    ],
    "correctIndex": 3,
    "difficulty": "base",
    "explanation": "Les racines prélèvent notamment l’eau et les sels minéraux et ancrent la plante.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-012",
    "language": "fr",
    "prompt": "Quel est le rôle principal des racines chez la plupart des plantes ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "La quantité de sucre et le volume d’eau",
      "La température des deux récipients",
      "La vitesse de dissolution observée",
      "Le résultat attendu"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "Pour isoler l’effet de la température, il faut garder identiques la quantité de sucre et le volume d’eau.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-013",
    "language": "fr",
    "prompt": "Pour comparer la dissolution du sucre dans l’eau chaude et dans l’eau froide, que faut-il garder identique ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Un thermomètre",
      "Une règle graduée",
      "Une éprouvette",
      "Une balance"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Une règle graduée permet de mesurer la longueur de la plante.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-014",
    "language": "fr",
    "prompt": "Un élève note la longueur d’une plante chaque jour pendant une semaine. Quel outil est le plus approprié ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "La goûter en petite quantité",
      "La sentir directement de près",
      "Ne pas la goûter et suivre les consignes de l’enseignant",
      "La mélanger immédiatement à un produit ménager"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "Il ne faut jamais goûter une substance inconnue; on suit les consignes de sécurité.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-015",
    "language": "fr",
    "prompt": "On observe une poudre blanche inconnue au laboratoire. Quelle action est sûre ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "La condensation",
      "L’évaporation",
      "La solidification",
      "La fusion"
    ],
    "correctIndex": 3,
    "difficulty": "base",
    "explanation": "La fusion est le passage de l’état solide à l’état liquide.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-016",
    "language": "fr",
    "prompt": "Quelle transformation de l’eau se produit lorsque de la glace fond ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "15 mL",
      "40 mL",
      "55 mL",
      "95 mL"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "Le volume déplacé vaut 55 − 40 = 15 mL; il correspond au volume de la pierre.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-017",
    "language": "fr",
    "prompt": "Une éprouvette contient 40 mL d’eau. Après immersion d’une pierre, le niveau monte à 55 mL. Quel est le volume de la pierre ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "La couleur du récipient",
      "Le volume d’eau qui s’écoule après avoir versé le même volume sur chaque sol",
      "La forme des étiquettes",
      "La longueur de la table"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Comparer le volume écoulé après le même apport renseigne sur l’eau retenue par chaque sol.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-018",
    "language": "fr",
    "prompt": "Pour déterminer si un sol retient plus d’eau qu’un autre, quelle mesure est la plus directement utile ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Une feuille de papier",
      "Un morceau de bois",
      "Un clou en fer",
      "Un morceau de verre"
    ],
    "correctIndex": 2,
    "difficulty": "base",
    "explanation": "Le fer est un matériau attiré par un aimant.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-019",
    "language": "fr",
    "prompt": "Quel objet est généralement attiré par un aimant ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "3 °C",
      "4 °C",
      "6 °C",
      "5 °C"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "L’augmentation est de 29 − 24 = 5 °C.",
    "gradeBand": "7e–9e AF",
    "id": "SCI-020",
    "language": "fr",
    "prompt": "Un relevé indique que la température de l’air est passée de 24 °C à 29 °C. De combien a-t-elle augmenté ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Utiliser plusieurs plants par concentration et garder les autres conditions constantes",
      "Changer à la fois l’engrais, la lumière et l’arrosage",
      "Choisir après coup les plants qui confirment l’hypothèse",
      "Mesurer uniquement le plant le plus grand de chaque groupe"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "Des répétitions et le contrôle des autres facteurs rendent la comparaison plus fiable.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-021",
    "language": "fr",
    "prompt": "Un groupe teste l’effet de trois concentrations d’engrais sur la croissance de plants. Quelle démarche améliore le plus la validité de la comparaison ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "0,37 g/cm³",
      "2,7 g/cm³",
      "34 g/cm³",
      "1 080 g/cm³"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "La masse volumique est masse ÷ volume : 54 ÷ 20 = 2,7 g/cm³.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-022",
    "language": "fr",
    "prompt": "Un objet a une masse de 54 g et un volume de 20 cm³. Quelle est sa masse volumique ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "4 m/s",
      "9 m/s",
      "3 m/s",
      "36 m/s"
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "La pente vaut la variation de distance divisée par celle du temps : 12 ÷ 3 = 4 m/s.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-023",
    "language": "fr",
    "prompt": "Dans un graphique de la distance parcourue en fonction du temps, une droite passe de 0 m à 12 m entre 0 s et 3 s. Quelle vitesse constante représente sa pente ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "2 mol de HCl pour 1 mol de NaOH",
      "1 mol de HCl pour 2 mol de NaOH",
      "1 mol de HCl pour 1 mol de NaOH",
      "3 mol de HCl pour 1 mol de NaOH"
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "Les coefficients de l’équation équilibrée sont 1 et 1; les réactifs réagissent dans un rapport molaire 1:1.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-024",
    "language": "fr",
    "prompt": "Lors d’un titrage, 25,0 mL d’une solution d’acide sont neutralisés par 25,0 mL d’une solution de base de même concentration. Selon l’équation HCl + NaOH → NaCl + H₂O, quel rapport molaire est mis en jeu ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "La solution de pH 5 est plus acide",
      "Elles ont exactement la même acidité",
      "La solution de pH 3 est deux fois plus acide",
      "La solution de pH 3 a une concentration en ions H⁺ cent fois plus élevée"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Une différence de deux unités de pH correspond à un facteur 100 pour la concentration en ions H⁺.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-025",
    "language": "fr",
    "prompt": "Une solution a un pH de 3 et une autre un pH de 5. À température égale, quelle affirmation est correcte au sujet de leur acidité ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Le nombre de feuilles au début seulement",
      "Le volume d’oxygène produit par unité de temps",
      "La couleur du pot",
      "La masse du sol avant l’arrosage"
    ],
    "correctIndex": 1,
    "difficulty": "avancé",
    "explanation": "La production d’oxygène au cours du temps est un indicateur direct de l’activité photosynthétique.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-026",
    "language": "fr",
    "prompt": "Dans une expérience sur la photosynthèse, des plantes identiques sont éclairées à des intensités différentes. Quel indicateur permet le plus directement d’estimer le taux de photosynthèse sur une durée donnée ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Calculer d’abord la moyenne en ignorant toute vérification",
      "Modifier les trois mesures proches pour les rendre égales",
      "Vérifier l’enregistrement et répéter la mesure suspecte en documentant l’écart",
      "Supprimer automatiquement la valeur la plus éloignée sans justification"
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "Une valeur suspecte doit être vérifiée et l’écart documenté plutôt que supprimé sans raison.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-027",
    "language": "fr",
    "prompt": "Un laboratoire obtient les mesures 10,1; 10,2; 10,1 et 12,8 cm pour une même longueur, alors que la valeur attendue est proche de 10,1 cm. Quelle démarche est la plus appropriée ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "0 %",
      "25 %",
      "50 %",
      "75 %"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Le croisement Aa × Aa donne les génotypes AA, Aa, Aa et aa; un sur quatre est aa.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-028",
    "language": "fr",
    "prompt": "Dans un modèle simple de transmission d’un caractère, deux parents hétérozygotes Aa sont croisés; A est dominant sur a. Quelle proportion théorique de descendants est aa ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Il augmente dans tous les composants",
      "Il circule seulement dans la pile",
      "Il reste identique grâce à l’air",
      "Il ne circule plus dans le circuit"
    ],
    "correctIndex": 3,
    "difficulty": "avancé",
    "explanation": "Un circuit ouvert ne fournit plus de chemin fermé au courant.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-029",
    "language": "fr",
    "prompt": "Dans un circuit en série alimenté par une pile idéale, que devient le courant dans les autres composants si une ampoule est retirée et que le circuit est ainsi ouvert ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "0,25 mol/L",
      "1,0 mol/L",
      "2,5 mol/L",
      "4,0 mol/L"
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "La concentration molaire est n ÷ V : 0,50 ÷ 2,0 = 0,25 mol/L.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-030",
    "language": "fr",
    "prompt": "Une solution préparée en dissolvant 0,50 mol de soluté pour obtenir un volume final de 2,0 L a quelle concentration molaire ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Verser rapidement l’eau dans l’acide",
      "Ajouter lentement l’acide à l’eau en agitant, avec les protections adaptées",
      "Chauffer le mélange avant d’ajouter l’eau",
      "Fermer hermétiquement le récipient pendant le mélange"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "On ajoute lentement l’acide à l’eau, jamais l’inverse, tout en portant les protections requises.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-031",
    "language": "fr",
    "prompt": "Un protocole demande de diluer un acide concentré avec de l’eau. Quelle pratique de sécurité réduit le risque d’éclaboussures dues à l’échauffement ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "20 g",
      "32 g",
      "44 g",
      "384 g"
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "Dans un système fermé, la masse se conserve : 12 g + 32 g = 44 g de dioxyde de carbone.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-032",
    "language": "fr",
    "prompt": "Lors d’une réaction, 12 g de carbone réagissent complètement avec 32 g de dioxygène dans un récipient fermé pour former du dioxyde de carbone. Quelle masse de produit est attendue ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "La concentration en sel choisie",
      "Le type de graines utilisé",
      "Le nombre de graines qui germent après une durée fixée",
      "La quantité de lumière maintenue constante"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "La variable dépendante est le résultat mesuré, ici le nombre de graines germées.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-033",
    "language": "fr",
    "prompt": "Un élève veut déterminer si la concentration en sel modifie la germination. Quelle variable est la variable dépendante ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Elle peut être projetée sur un écran.",
      "Elle est toujours droite et virtuelle.",
      "Elle est toujours plus grande que l’objet.",
      "Elle reste nécessairement du même côté que l’objet."
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "Une image réelle peut être recueillie sur un écran; sa taille et son orientation dépendent de la position de l’objet et de la lentille.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-034",
    "language": "fr",
    "prompt": "Lorsqu’une lentille convergente forme une image réelle d’un objet sur un écran, quelle propriété décrit correctement une image réelle ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Les bactéries sensibles se transforment volontairement en résistantes",
      "L’antibiotique crée toujours exactement la mutation nécessaire chez chaque bactérie",
      "Les bactéries résistantes survivent davantage et transmettent leur caractère à leur descendance",
      "La résistance apparaît uniquement parce que les bactéries grandissent"
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "La sélection favorise les bactéries déjà résistantes, qui peuvent transmettre ce caractère à leur descendance.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-035",
    "language": "fr",
    "prompt": "Dans une population bactérienne, un antibiotique élimine surtout les individus sensibles; quelques individus résistants survivent et se reproduisent. Quelle explication décrit le mieux l’augmentation ultérieure de la résistance ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "100",
      "200",
      "250",
      "400"
    ],
    "correctIndex": 1,
    "difficulty": "avancé",
    "explanation": "N ≈ (40 × 50) ÷ 10 = 200 individus.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-036",
    "language": "fr",
    "prompt": "Une population d’animaux contient 40 individus marqués. Plus tard, un échantillon de 50 animaux en comprend 10 marqués. En supposant un mélange adéquat et des conditions satisfaisantes, quelle estimation de la population donne la méthode capture-marquage-recapture ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "La pression du gaz",
      "Le nombre de particules",
      "Le volume du récipient",
      "La masse du gaz"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "À volume constant, le chauffage accroît l’agitation des particules et généralement la pression.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-037",
    "language": "fr",
    "prompt": "Lorsqu’on chauffe un gaz dans un récipient rigide et fermé, quelle grandeur augmente généralement si la quantité de gaz reste constante ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Un récipient identique avec le même milieu nutritif, mais sans microbes, manipulé de la même manière",
      "Un second récipient avec une quantité double de microbes",
      "Un récipient exposé à un autre type de lumière sans autre contrôle",
      "Un récipient sans milieu nutritif ni microbes"
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "Un témoin négatif identique, avec le même milieu mais sans microbes, permet de vérifier si la turbidité apparaît sans croissance microbienne.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-038",
    "language": "fr",
    "prompt": "Dans une expérience de respiration cellulaire, quel témoin négatif convient le mieux pour vérifier qu’une hausse de turbidité provient de la croissance microbienne ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "1/2",
      "1/4",
      "1/8",
      "1/16"
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "Dix-huit heures correspondent à trois demi-vies; la fraction restante est (1/2)³ = 1/8.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-039",
    "language": "fr",
    "prompt": "Un échantillon radioactif a une demi-vie de 6 heures. Quelle fraction de la quantité initiale reste après 18 heures ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Pour empêcher le papier de se plier",
      "Pour éviter que l’échantillon se dissolve directement dans le bain au lieu de migrer avec le solvant",
      "Pour rendre le solvant plus dense",
      "Pour maintenir l’échantillon à température constante"
    ],
    "correctIndex": 1,
    "difficulty": "avancé",
    "explanation": "Si le dépôt est immergé, l’échantillon se dissout dans le bain plutôt que de se séparer en migrant sur le papier.",
    "gradeBand": "NS1–NS4",
    "id": "SCI-040",
    "language": "fr",
    "prompt": "Pour une expérience de chromatographie sur papier, pourquoi le niveau du solvant doit-il rester sous la ligne où l’échantillon a été déposé ?",
    "subject": "Sciences expérimentales"
  },
  {
    "choices": [
      "Cuba",
      "La Hispaniola",
      "La Jamaïque",
      "Porto Rico"
    ],
    "correctIndex": 1,
    "difficulty": "base",
    "explanation": "Haïti et la République dominicaine occupent toutes deux l’île de la Hispaniola.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-001",
    "language": "fr",
    "prompt": "Sur quelle île se trouvent Haïti et la République dominicaine ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Port-au-Prince",
      "Cap-Haïtien",
      "Les Cayes",
      "Gonaïves"
    ],
    "correctIndex": 0,
    "difficulty": "base",
    "explanation": "Port-au-Prince est la capitale d’Haïti.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-002",
    "language": "fr",
    "prompt": "Quelle est la capitale d’Haïti ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "La mer Méditerranée",
      "La mer Rouge",
      "La mer des Caraïbes",
      "La mer du Nord"
    ],
    "correctIndex": 2,
    "difficulty": "base",
    "explanation": "La côte sud d’Haïti donne sur la mer des Caraïbes.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-003",
    "language": "fr",
    "prompt": "Quelle mer borde la côte sud d’Haïti ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Le fleuve du Sud",
      "La Grande-Anse",
      "La rivière du Massacre",
      "Le fleuve Artibonite"
    ],
    "correctIndex": 3,
    "difficulty": "base",
    "explanation": "L’Artibonite est le plus long fleuve du pays.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-004",
    "language": "fr",
    "prompt": "Quel fleuve est généralement considéré comme le plus long d’Haïti ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Jean-Jacques Dessalines",
      "Henri Christophe",
      "Toussaint Louverture",
      "Alexandre Pétion"
    ],
    "correctIndex": 0,
    "difficulty": "base",
    "explanation": "Jean-Jacques Dessalines proclama l’indépendance d’Haïti en 1804.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-005",
    "language": "fr",
    "prompt": "Quel chef haïtien a proclamé l’indépendance le 1er janvier 1804 ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "La Nouvelle-France",
      "Saint-Domingue",
      "La Louisiane",
      "La Martinique"
    ],
    "correctIndex": 1,
    "difficulty": "base",
    "explanation": "La colonie française de Saint-Domingue devint Haïti après l’indépendance.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-006",
    "language": "fr",
    "prompt": "Quel était le nom de la colonie française qui occupait la partie occidentale de l’île avant l’indépendance d’Haïti ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Huit",
      "Douze",
      "Dix",
      "Neuf"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "Le territoire haïtien est divisé en dix départements.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-007",
    "language": "fr",
    "prompt": "Combien de départements compte Haïti ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Le peso haïtien",
      "Le dollar haïtien",
      "Le franc haïtien",
      "La gourde"
    ],
    "correctIndex": 3,
    "difficulty": "base",
    "explanation": "La gourde est la monnaie nationale d’Haïti.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-008",
    "language": "fr",
    "prompt": "Quelle monnaie est utilisée en Haïti ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Le créole haïtien et le français",
      "Le français et l’espagnol",
      "Le créole haïtien et l’anglais",
      "L’espagnol et l’anglais"
    ],
    "correctIndex": 0,
    "difficulty": "base",
    "explanation": "La Constitution reconnaît le créole haïtien et le français comme langues officielles.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-009",
    "language": "fr",
    "prompt": "Quels sont les deux langues officielles d’Haïti ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Au sud",
      "Au nord",
      "À l’ouest",
      "Au centre-est"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Cap-Haïtien est une ville située dans le nord d’Haïti.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-010",
    "language": "fr",
    "prompt": "Dans quelle partie d’Haïti se trouve Cap-Haïtien ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "À indiquer la date de naissance des habitants",
      "À donner le prix des lieux",
      "À expliquer les symboles utilisés sur la carte",
      "À remplacer l’échelle"
    ],
    "correctIndex": 2,
    "difficulty": "base",
    "explanation": "La légende donne la signification des signes et des couleurs représentés sur une carte.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-011",
    "language": "fr",
    "prompt": "À quoi sert principalement la légende d’une carte ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Mesurer la population",
      "Calculer l’altitude",
      "Indiquer la distance entre deux villes",
      "Aider à repérer les directions"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Une boussole permet de s’orienter en indiquant les directions, notamment le nord.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-012",
    "language": "fr",
    "prompt": "Quel est le rôle principal d’une boussole lors d’une lecture de carte ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Dans le Nord",
      "Dans le Sud-Est",
      "Dans la Grand’Anse",
      "Dans les Nippes"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "La Citadelle Laferrière se trouve dans le département du Nord, près de Milot.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-013",
    "language": "fr",
    "prompt": "La Citadelle Laferrière est un monument historique situé dans quelle région d’Haïti ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Alexandre Pétion",
      "Henri Christophe",
      "Jean-Jacques Dessalines",
      "Anténor Firmin"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Henri Christophe fit construire la Citadelle pour défendre le territoire après l’indépendance.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-014",
    "language": "fr",
    "prompt": "Quel dirigeant haïtien fit construire la Citadelle Laferrière après l’indépendance ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Le pouvoir judiciaire",
      "Le pouvoir législatif",
      "Le pouvoir exécutif",
      "La presse"
    ],
    "correctIndex": 2,
    "difficulty": "base",
    "explanation": "Le pouvoir exécutif met en œuvre les lois et dirige l’administration publique.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-015",
    "language": "fr",
    "prompt": "Quel organe de l’État a pour fonction principale de faire appliquer les lois et de diriger l’administration ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Déposer des déchets dans les caniveaux",
      "Détruire les panneaux de signalisation",
      "Empêcher l’accès aux autres habitants",
      "Utiliser les poubelles et respecter les équipements collectifs"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Respecter les équipements communs et jeter les déchets correctement aide à préserver l’espace public.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-016",
    "language": "fr",
    "prompt": "Quel comportement contribue directement à la protection d’un espace public dans une commune ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Une carte",
      "Un calendrier",
      "Un recensement",
      "Une constitution"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "Une carte représente des éléments géographiques d’un territoire.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-017",
    "language": "fr",
    "prompt": "Comment appelle-t-on une représentation dessinée qui montre les régions, les villes ou les routes d’un territoire ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "L’île de la Tortue",
      "L’île de la Gonâve",
      "L’île-à-Vache",
      "La Navasse"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "L’île de la Gonâve se trouve dans le golfe de la Gonâve, à l’ouest de Port-au-Prince.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-018",
    "language": "fr",
    "prompt": "Quel est le nom de la grande île située au large de la côte ouest de Port-au-Prince ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Le 18 mai",
      "Le 17 octobre",
      "Le 1er janvier",
      "Le 18 novembre"
    ],
    "correctIndex": 2,
    "difficulty": "base",
    "explanation": "L’indépendance d’Haïti fut proclamée le 1er janvier 1804.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-019",
    "language": "fr",
    "prompt": "Quel jour Haïti célèbre-t-il son indépendance ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Parce que le pays ne possède aucun cours d’eau",
      "Parce que tout le territoire est plat",
      "Parce que les sols sont toujours gelés",
      "Parce que de nombreuses zones sont montagneuses et peuvent subir de fortes pluies"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Les pentes montagneuses peuvent devenir instables lorsque les pluies abondantes saturent les sols.",
    "gradeBand": "7e–9e AF",
    "id": "SOC-020",
    "language": "fr",
    "prompt": "Pourquoi de nombreuses routes et localités haïtiennes sont-elles exposées à des risques de glissement de terrain ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Le morne du Cap",
      "Le Pic la Selle",
      "Le morne l’Hôpital",
      "Le morne Jean-Noël"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Le Pic la Selle, dans le massif de la Selle, est le point culminant d’Haïti.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-021",
    "language": "fr",
    "prompt": "Quelle est la plus haute montagne d’Haïti ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Département, arrondissement, commune, section communale",
      "Commune, département, section communale, arrondissement",
      "Arrondissement, commune, département, section communale",
      "Département, commune, section communale, arrondissement"
    ],
    "correctIndex": 0,
    "difficulty": "intermédiaire",
    "explanation": "La hiérarchie administrative va du département à l’arrondissement, puis à la commune et à la section communale.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-022",
    "language": "fr",
    "prompt": "En allant de l’unité territoriale la plus vaste vers la plus locale, quel ordre administratif est correct en Haïti ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Une économie autarcique sans commerce",
      "Une économie industrielle fondée sur l’automobile",
      "Une économie de plantation tournée vers l’exportation",
      "Une économie de services numériques"
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "Les plantations coloniales produisaient des denrées destinées principalement à l’exportation.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-023",
    "language": "fr",
    "prompt": "Un document historique indique qu’un produit agricole était cultivé en grande quantité dans la colonie de Saint-Domingue et exporté vers l’Europe. Quel modèle économique cela illustre-t-il le mieux ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "La proclamation de l’indépendance",
      "L’abolition de l’esclavage par la Convention nationale française",
      "La création de la République dominicaine",
      "Le soulèvement des personnes réduites en esclavage dans la colonie de Saint-Domingue"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Le soulèvement de 1791 à Saint-Domingue marque le début de la Révolution haïtienne.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-024",
    "language": "fr",
    "prompt": "Quel événement est généralement associé au début de la Révolution haïtienne en 1791 ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "200 habitants par km²",
      "20 habitants par km²",
      "2 000 habitants par km²",
      "11,5 habitants par km²"
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "La densité se calcule en divisant la population par la superficie : 48 000 ÷ 240 = 200 habitants par km².",
    "gradeBand": "NS1–NS4",
    "id": "SOC-025",
    "language": "fr",
    "prompt": "La population d’une commune est de 48 000 habitants et sa superficie de 240 km². Quelle est sa densité moyenne ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "300 m",
      "30 km",
      "3 km",
      "300 km"
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "À cette échelle, 1 cm représente 100 000 cm, soit 1 km; 3 cm représentent donc 3 km.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-026",
    "language": "fr",
    "prompt": "Sur une carte à l’échelle 1:100 000, une route mesure 3 cm. Quelle distance réelle cela représente-t-il ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Un lac glaciaire naturel",
      "Un réservoir créé par un barrage",
      "Une baie côtière",
      "Un marais salé"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Le lac de Péligre est un réservoir artificiel formé par la mise en place du barrage de Péligre sur l’Artibonite.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-027",
    "language": "fr",
    "prompt": "À quoi correspond principalement le lac de Péligre dans le bassin de l’Artibonite ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Il tranche les litiges en appliquant le droit",
      "Il commande les forces naturelles",
      "Il organise les élections à lui seul",
      "Il débat et adopte les lois"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Le pouvoir législatif a notamment pour fonction de discuter et d’adopter les lois.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-028",
    "language": "fr",
    "prompt": "Quel énoncé décrit le mieux la fonction du pouvoir législatif dans un régime à séparation des pouvoirs ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Un bassin versant",
      "Un plateau continental",
      "Une frontière maritime",
      "Un bassin sédimentaire uniquement"
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "Un bassin versant est la surface dont les eaux s’écoulent vers un même cours d’eau ou exutoire.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-029",
    "language": "fr",
    "prompt": "Une carte montre que plusieurs cours d’eau descendent des montagnes vers une même rivière principale. Comment appelle-t-on l’espace terrestre drainé par ce réseau ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Haïti est au-delà du cercle polaire et connaît un climat polaire",
      "Haïti se trouve dans la zone tropicale, entre l’équateur et le tropique du Cancer",
      "Haïti est dans la zone tempérée froide de l’hémisphère Sud",
      "Haïti se situe à l’équateur exact"
    ],
    "correctIndex": 1,
    "difficulty": "intermédiaire",
    "explanation": "Haïti se situe dans les tropiques de l’hémisphère Nord, entre l’équateur et le tropique du Cancer.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-030",
    "language": "fr",
    "prompt": "Quelle relation entre la latitude d’Haïti et son climat général est la plus juste ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "La faible pente des plaines côtières",
      "La présence de plages de sable",
      "La combinaison de fortes pentes et de pluies",
      "La proximité de la frontière"
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "Sur un versant dénudé, l’eau de pluie ruisselle plus facilement et emporte les particules du sol vers l’aval.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-031",
    "language": "fr",
    "prompt": "Quel facteur géographique augmente fortement le risque d’érosion des sols sur les versants haïtiens lorsque la végétation est retirée ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Il remplace les cartes topographiques",
      "Il établit la météo pour les années à venir",
      "Il indique automatiquement les préférences politiques de chacun",
      "Il fournit des données sur le nombre et la répartition des habitants"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Les données de recensement aident à estimer les besoins et à répartir les services selon la population.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-032",
    "language": "fr",
    "prompt": "Quel est le principal intérêt d’un recensement de la population pour la planification publique ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Vérifier que les cartes ont des échelles et des définitions comparables",
      "Comparer uniquement les couleurs utilisées",
      "Supposer que toutes les limites sont restées identiques",
      "Utiliser la carte la plus ancienne comme référence exacte"
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "Des échelles ou des critères différents peuvent produire une apparence de changement qui n’est pas directement comparable.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-033",
    "language": "fr",
    "prompt": "Un chercheur compare deux cartes d’Haïti publiées à des dates différentes. Quelle précaution est essentielle avant de conclure que l’étendue d’une zone urbaine a changé ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Combien de pages comporte-t-elle ?",
      "Qui l’a produite, à quelle époque et dans quel but ?",
      "Est-elle imprimée en couleur ?",
      "Son titre est-il court ?"
    ],
    "correctIndex": 1,
    "difficulty": "avancé",
    "explanation": "L’identité de l’auteur, le contexte et l’objectif permettent d’interroger le point de vue et les limites d’une source.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-034",
    "language": "fr",
    "prompt": "Dans l’analyse d’une source historique, quelle question aide le mieux à évaluer son point de vue ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Pour confier toutes les décisions à une seule autorité",
      "Pour rendre les lois impossibles à modifier",
      "Pour répartir les fonctions de l’État et limiter la concentration du pouvoir",
      "Pour supprimer le rôle des tribunaux"
    ],
    "correctIndex": 2,
    "difficulty": "avancé",
    "explanation": "La séparation répartit les fonctions publiques et contribue à éviter qu’un seul organe concentre tous les pouvoirs.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-035",
    "language": "fr",
    "prompt": "Dans une démocratie, pourquoi la séparation des pouvoirs est-elle importante ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Conclure un traité entre deux États",
      "Définir la politique monétaire nationale",
      "Rendre un jugement pénal définitif",
      "Organiser l’entretien de certaines voies et de services locaux"
    ],
    "correctIndex": 3,
    "difficulty": "intermédiaire",
    "explanation": "Les autorités communales s’occupent de responsabilités liées aux services et à la gestion locale, dans le cadre des lois nationales.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-036",
    "language": "fr",
    "prompt": "Laquelle de ces situations relève le plus directement de l’action d’une administration communale ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Elle comprend des terres alluviales et des zones irriguées favorables à la culture",
      "Elle est située au sommet du Pic la Selle",
      "Elle est une île séparée du territoire",
      "Elle ne reçoit jamais d’eau de rivière"
    ],
    "correctIndex": 0,
    "difficulty": "avancé",
    "explanation": "La plaine de l’Artibonite bénéficie de sols et d’aménagements hydrauliques qui soutiennent les activités agricoles.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-037",
    "language": "fr",
    "prompt": "Pourquoi la plaine de l’Artibonite est-elle importante pour l’agriculture haïtienne ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "La densité élevée prouve que tous les habitants y travaillent",
      "La carte montre une concentration spatiale, mais ne suffit pas à en expliquer les causes",
      "La population y est nécessairement en baisse",
      "La carte prouve que les autres communes sont inhabitées"
    ],
    "correctIndex": 1,
    "difficulty": "avancé",
    "explanation": "Une carte de densité décrit une répartition spatiale, mais des données supplémentaires sont nécessaires pour expliquer les causes.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-038",
    "language": "fr",
    "prompt": "Quelle conclusion est justifiée si une carte thématique indique une forte densité de population autour de Port-au-Prince, mais ne présente ni données d’emploi ni données migratoires ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Le commerce extérieur",
      "Le tourisme de passage",
      "La migration interne",
      "La transhumance internationale"
    ],
    "correctIndex": 2,
    "difficulty": "intermédiaire",
    "explanation": "Un déplacement de résidence à l’intérieur des frontières d’un même pays est une migration interne.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-039",
    "language": "fr",
    "prompt": "Quel terme désigne le déplacement d’une personne qui quitte durablement son lieu de résidence pour s’installer ailleurs dans son propre pays ?",
    "subject": "Sciences sociales"
  },
  {
    "choices": [
      "Une éruption volcanique",
      "Une avalanche de neige",
      "Un tsunami causé par les marées ordinaires",
      "Une crue rapide ou une inondation"
    ],
    "correctIndex": 3,
    "difficulty": "avancé",
    "explanation": "Un lit de rivière peut se remplir rapidement lors de fortes pluies, exposant les constructions aux crues et aux inondations.",
    "gradeBand": "NS1–NS4",
    "id": "SOC-040",
    "language": "fr",
    "prompt": "Dans une commune côtière, des maisons sont construites dans un lit de rivière asséché. Quel risque est particulièrement accru lors de pluies intenses en amont ?",
    "subject": "Sciences sociales"
  }
];

export const ADMISSION_ASSESSMENT_CLASSES = [
  "7e AF", "8e AF", "9e AF", "NS1", "NS2", "NS3", "NS4",
] as const;

export function getAdmissionAssessmentGradeBand(grade: string): AdmissionAssessmentGradeBand {
  if ((ADMISSION_ASSESSMENT_CLASSES as readonly string[]).includes(grade))
    return grade.startsWith("NS") ? "NS1–NS4" : "7e–9e AF";
  throw new Error("This class is not eligible for an admission assessment");
}

export function getAdmissionAssessmentQuestionPool(grade: string) {
  const band = getAdmissionAssessmentGradeBand(grade);
  return admissionAssessmentQuestionBank.filter(question => question.gradeBand === band);
}

export function getAdmissionAssessmentQuestionsByIds(questionIds: string[], grade?: string) {
  if (!Array.isArray(questionIds) || questionIds.length < 1 || questionIds.length > 100)
    throw new Error("A question set must contain between 1 and 100 questions");
  if (new Set(questionIds).size !== questionIds.length)
    throw new Error("A question set contains duplicate IDs");
  const allowedIds = grade
    ? new Set(getAdmissionAssessmentQuestionPool(grade).map(question => question.id))
    : null;
  const byId = new Map(admissionAssessmentQuestionBank.map(question => [question.id, question]));
  return questionIds.map(id => {
    const question = byId.get(id);
    if (!question || (allowedIds && !allowedIds.has(id)))
      throw new Error("A question ID is not available for this class");
    return question;
  });
}

export function parseAdmissionAssessmentQuestionIds(serialized: string): string[] {
  let value: unknown;
  try {
    value = JSON.parse(serialized);
  } catch {
    throw new Error("The saved admission question set is invalid");
  }
  if (!Array.isArray(value) || value.some(item => typeof item !== "string"))
    throw new Error("The saved admission question set is invalid");
  const ids = value as string[];
  getAdmissionAssessmentQuestionsByIds(ids);
  return ids;
}

export function getDefaultAdmissionAssessmentQuestionIds(grade: string) {
  const band = getAdmissionAssessmentGradeBand(grade);
  const perSubject = band === "NS1–NS4" ? 10 : 4;
  const pool = admissionAssessmentQuestionBank.filter(question => question.gradeBand === band);
  const selected = ADMISSION_ASSESSMENT_SUBJECTS.flatMap(subject =>
    pool.filter(question => question.subject === subject).slice(0, perSubject).map(question => question.id)
  );
  if (selected.length !== perSubject * ADMISSION_ASSESSMENT_SUBJECTS.length)
    throw new Error("The default admission assessment question set is incomplete");
  return selected;
}

export function scoreAdmissionMCQAssessment(
  questions: AdmissionMCQQuestion[],
  answers: Array<{ questionId: string; value: number | string | null }>,
) {
  if (!Array.isArray(answers) || answers.length !== questions.length)
    throw new Error("Exactly one response per question is required");
  const answersById = new Map<string, number | string | null>();
  for (const answer of answers) {
    if (!answer || typeof answer.questionId !== "string" || answersById.has(answer.questionId))
      throw new Error("Assessment responses contain an invalid or duplicate question ID");
    answersById.set(answer.questionId, answer.value);
  }
  if (answersById.size !== questions.length || questions.some(question => !answersById.has(question.id)))
    throw new Error("Assessment responses do not match this question set");
  let score = 0;
  for (const question of questions) {
    const value = answersById.get(question.id);
    if (value === null) continue;
    if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value >= question.choices.length)
      throw new Error("Every multiple-choice response must be one valid choice");
    if (value === question.correctIndex) score += 1;
  }
  return score;
}

