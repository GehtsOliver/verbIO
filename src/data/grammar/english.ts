import { GrammarExplanation } from '../../types/curriculum';

export const englishGrammarExplanations: Record<string, GrammarExplanation> = {
  // ─── A1 ───────────────────────────────────────────────────────────────

  en_a1_01: {
    rule: {
      en: 'In the **present simple**, add -s to the verb for he/she/it (he works, she plays). If the verb ends in -ch, -sh, -ss, -x, or -o, add -es (watches, goes, misses). If it ends in consonant + -y, change -y to -ies (study → studies, carry → carries). All other persons (I, you, we, they) use the base form.\nFor questions, use do/does + base form: Do you like coffee? Does she speak French?\nFor negatives: I do not (don\'t) like it. She does not (doesn\'t) work here.\nSignal words: always, usually, often, sometimes, never, every day.\nCommon mistake: forgetting the -s in third person (*he work) or adding -s after does (*does he works).',
      es: 'En el **presente simple**, se añade -s al verbo para he/she/it (he works, she plays). Si el verbo termina en -ch, -sh, -ss, -x u -o, se añade -es (watches, goes, misses). Si termina en consonante + -y, se cambia -y por -ies (study → studies, carry → carries). Las demás personas (I, you, we, they) usan la forma base.\nPara preguntas: do/does + forma base: Do you like coffee? Does she speak French?\nPara negaciones: I do not (don\'t) like it. She does not (doesn\'t) work here.\nIndicadores: always, usually, often, sometimes, never, every day.\nError frecuente: olvidar la -s en tercera persona (*he work) o añadirla tras does (*does he works).',
      fr: 'Au **présent simple**, on ajoute -s au verbe pour he/she/it (he works, she plays). Si le verbe se termine par -ch, -sh, -ss, -x ou -o, on ajoute -es (watches, goes, misses). S\'il se termine par consonne + -y, on change -y en -ies (study → studies, carry → carries). Les autres personnes (I, you, we, they) utilisent la forme de base.\nPour les questions : do/does + forme de base : Do you like coffee? Does she speak French? Pour les négations : I do not (don\'t) like it. She does not (doesn\'t) work here.\nMots-clés : always, usually, often, sometimes, never, every day.\nErreur fréquente : oublier le -s à la 3e personne (*he work) ou l\'ajouter après does (*does he works).',
      de: 'Im **Simple Present** wird -s an das Verb für he/she/it angehängt (he works, she plays). Endet das Verb auf -ch, -sh, -ss, -x oder -o, wird -es angehängt (watches, goes, misses). Endet es auf Konsonant + -y, wird -y zu -ies (study → studies, carry → carries). Alle anderen Personen (I, you, we, they) verwenden die Grundform.\nFür Fragen: do/does + Grundform: Do you like coffee? Does she speak French?\nFür Verneinungen: I do not (don\'t) like it. She does not (doesn\'t) work here.\nSignalwörter: always, usually, often, sometimes, never, every day.\nHäufiger Fehler: das -s in der dritten Person vergessen (*he work) oder -s nach does hinzufügen (*does he works).',
    },
    examples: [
      {
        sentence: 'She works every day.',
        translation: { en: 'She works every day.', es: 'Ella trabaja todos los días.', fr: 'Elle travaille tous les jours.', de: 'Sie arbeitet jeden Tag.' },
      },
      {
        sentence: 'They play football on Sundays.',
        translation: { en: 'They play football on Sundays.', es: 'Ellos juegan al fútbol los domingos.', fr: 'Ils jouent au football le dimanche.', de: 'Sie spielen sonntags Fußball.' },
      },
      {
        sentence: 'He does not like coffee.',
        translation: { en: 'He does not like coffee.', es: 'A él no le gusta el café.', fr: 'Il n\'aime pas le café.', de: 'Er mag keinen Kaffee.' },
      },
    ],
  },

  en_a1_02: {
    rule: {
      en: '**TO BE** is the most irregular English verb: I am, you are, he/she/it is, we are, they are.\nContractions: I\'m, you\'re, he\'s/she\'s/it\'s, we\'re, they\'re.\nNegative: I am not (I\'m not), you are not (you aren\'t), he is not (he isn\'t).\nQuestions: Am I? Are you? Is he?\n**TO HAVE**: I/you/we/they have, he/she/it has.\nNegative: I don\'t have, he doesn\'t have (NOT *he haven\'t).\n**TO BE** is used for identity, nationality, profession, age, and descriptions.\n**TO HAVE** for possession and in many expressions (have breakfast, have a shower).\nCommon mistake: using "have" where "be" is needed (*I have 25 years old — correct: I am 25 years old).',
      es: '**TO BE** es el verbo más irregular del inglés: I am, you are, he/she/it is, we are, they are.\nContracciones: I\'m, you\'re, he\'s/she\'s/it\'s, we\'re, they\'re.\nNegativo: I am not (I\'m not), you are not (you aren\'t), he is not (he isn\'t).\nPreguntas: Am I? Are you? Is he?\n**TO HAVE**: I/you/we/they have, he/she/it has.\nNegativo: I don\'t have, he doesn\'t have (NO *he haven\'t).\n**TO BE** se usa para identidad, nacionalidad, profesión, edad y descripciones.\n**TO HAVE** para posesión y en muchas expresiones (have breakfast, have a shower).\nError frecuente: usar "have" donde se necesita "be" (*I have 25 years old — correcto: I am 25 years old).',
      fr: '**TO BE** est le verbe le plus irrégulier de l\'anglais : I am, you are, he/she/it is, we are, they are. Contractions : I\'m, you\'re, he\'s/she\'s/it\'s, we\'re, they\'re.\nNégatif : I am not (I\'m not), you are not (you aren\'t), he is not (he isn\'t). Questions : Am I? Are you? Is he? **TO HAVE** : I/you/we/they have, he/she/it has.\nNégatif : I don\'t have, he doesn\'t have (PAS *he haven\'t).\n**TO BE** sert pour l\'identité, la nationalité, la profession, l\'âge et les descriptions.\n**TO HAVE** pour la possession et dans de nombreuses expressions (have breakfast, have a shower).\nErreur fréquente : utiliser "have" où "be" est nécessaire (*I have 25 years old — correct : I am 25 years old).',
      de: '**TO BE** ist das unregelmäßigste englische Verb: I am, you are, he/she/it is, we are, they are.\nKontraktionen: I\'m, you\'re, he\'s/she\'s/it\'s, we\'re, they\'re.\nVerneinung: I am not (I\'m not), you are not (you aren\'t), he is not (he isn\'t).\nFragen: Am I? Are you? Is he?\n**TO HAVE**: I/you/we/they have, he/she/it has.\nVerneinung: I don\'t have, he doesn\'t have (NICHT *he haven\'t).\n**TO BE** wird für Identität, Nationalität, Beruf, Alter und Beschreibungen verwendet.\n**TO HAVE** für Besitz und in vielen Wendungen (have breakfast, have a shower).\nHäufiger Fehler: "have" verwenden, wo "be" nötig ist (*I have 25 years old — richtig: I am 25 years old).',
    },
    examples: [
      {
        sentence: 'I am a student.',
        translation: { en: 'I am a student.', es: 'Soy estudiante.', fr: 'Je suis étudiant(e).', de: 'Ich bin Student(in).' },
      },
      {
        sentence: 'She has two brothers.',
        translation: { en: 'She has two brothers.', es: 'Ella tiene dos hermanos.', fr: 'Elle a deux frères.', de: 'Sie hat zwei Brüder.' },
      },
      {
        sentence: 'We are happy.',
        translation: { en: 'We are happy.', es: 'Estamos contentos.', fr: 'Nous sommes heureux.', de: 'Wir sind glücklich.' },
      },
    ],
  },

  en_a1_03: {
    rule: {
      en: 'English has two indefinite articles: "a" before consonant sounds (a book, a university — "u" sounds like "yoo") and "an" before vowel sounds (an apple, an hour — "h" is silent). The definite article "the" is used for specific or previously mentioned things (the book on the table), unique items (the sun, the president), and **superlatives** (the best).\nNo article is used for general statements with plurals (Dogs are loyal) or **un**countable nouns**** (Water is essential).\nCommon mistake: using "the" for general statements (*The dogs are loyal animals — if meaning all dogs, no article is needed).\nRemember: it\'s the SOUND, not the letter that matters — "an hour" (vowel sound) but "a hotel" (consonant sound).',
      es: 'El inglés tiene dos artículos indefinidos: "a" antes de sonidos consonánticos (a book, a university — "u" suena como "yoo") y "an" antes de sonidos vocálicos (an apple, an hour — la "h" es muda). El artículo definido "the" se usa para cosas específicas o ya mencionadas (the book on the table), elementos únicos (the sun, the president) y **superlativos** (the best).\nNo se usa artículo para declaraciones generales con plurales (Dogs are loyal) o sustantivos incontables (Water is essential).\nError frecuente: usar "the" para declaraciones generales (*The dogs are loyal animals — si se refiere a todos los perros, no se necesita artículo).\nRecuerda: importa el SONIDO, no la letra — "an hour" (sonido vocálico) pero "a hotel" (sonido consonántico).',
      fr: 'L\'anglais a deux articles indéfinis : "a" devant les sons consonantiques (a book, a university — "u" se prononce "you") et "an" devant les sons vocaliques (an apple, an hour — le "h" est muet). L\'article défini "the" s\'utilise pour les choses spécifiques ou déjà mentionnées (the book on the table), les éléments uniques (the sun, the president) et les **superlatifs** (the best). Pas d\'article pour les énoncés généraux avec des pluriels (Dogs are loyal) ou des indénombrables (Water is essential).\nErreur fréquente : utiliser "the" pour des énoncés généraux (*The dogs are loyal animals — si on parle de tous les chiens, pas d\'article). Retenez : c\'est le SON qui compte, pas la lettre — "an hour" (son vocalique) mais "a hotel" (son consonantique).',
      de: 'Englisch hat zwei unbestimmte Artikel: "a" vor Konsonantenlauten (a book, a university — "u" klingt wie "juu") und "an" vor Vokallauten (an apple, an hour — das "h" ist stumm). Der bestimmte Artikel "the" wird für bestimmte oder bereits erwähnte Dinge (the book on the table), einzigartige Dinge (the sun, the president) und Superlative (the best) verwendet. Kein Artikel bei allgemeinen Aussagen mit Pluralformen (Dogs are loyal) oder unzählbaren Nomen (Water is essential).\nHäufiger Fehler: "the" bei allgemeinen Aussagen verwenden (*The dogs are loyal animals — wenn alle Hunde gemeint sind, kein Artikel nötig).\nMerke: Es kommt auf den KLANG an, nicht den Buchstaben — "an hour" (Vokallaut) aber "a hotel" (Konsonantenlaut).',
    },
    examples: [
      {
        sentence: 'I have a cat and an umbrella.',
        translation: { en: 'I have a cat and an umbrella.', es: 'Tengo un gato y un paraguas.', fr: 'J\'ai un chat et un parapluie.', de: 'Ich habe eine Katze und einen Regenschirm.' },
      },
      {
        sentence: 'The book on the table is mine.',
        translation: { en: 'The book on the table is mine.', es: 'El libro en la mesa es mío.', fr: 'Le livre sur la table est le mien.', de: 'Das Buch auf dem Tisch gehört mir.' },
      },
      {
        sentence: 'Dogs are loyal animals.',
        translation: { en: 'Dogs are loyal animals.', es: 'Los perros son animales leales.', fr: 'Les chiens sont des animaux fidèles.', de: 'Hunde sind treue Tiere.' },
      },
    ],
  },

  en_a1_04: {
    rule: {
      en: 'Some common verbs have irregular third-person forms in the **present simple**: go → goes, do → does, have → has. Verbs ending in consonant + -y change to -ies: study → studies, try → tries, fly → flies. But verbs ending in vowel + -y just add -s: play → plays, say → says, stay → stays, enjoy → enjoys. Verbs ending in -s, -sh, -ch, -x, -z, or -o add -es: miss → misses, wash → washes, watch → watches, fix → fixes, go → goes. These spelling rules only apply to the third-person singular (he/she/it) in positive statements — after does/doesn\'t, always use the base form.\nCommon mistake: applying the -ies rule to vowel + -y verbs (*he plaies instead of he plays).',
      es: 'Algunos verbos comunes tienen formas irregulares en la tercera persona del **presente simple**: go → goes, do → does, have → has. Los verbos terminados en consonante + -y cambian a -ies: study → studies, try → tries, fly → flies. Pero los terminados en vocal + -y solo añaden -s: play → plays, say → says, stay → stays, enjoy → enjoys. Los terminados en -s, -sh, -ch, -x, -z u -o añaden -es: miss → misses, wash → washes, watch → watches, fix → fixes, go → goes. Estas reglas ortográficas solo se aplican a la tercera persona singular (he/she/it) en oraciones positivas — tras does/doesn\'t, siempre se usa la forma base.\nError frecuente: aplicar la regla -ies a verbos con vocal + -y (*he plaies en vez de he plays).',
      fr: 'Certains verbes courants ont des formes irrégulières à la 3e personne du **présent simple** : go → goes, do → does, have → has. Les verbes terminés par consonne + -y changent en -ies : study → studies, try → tries, fly → flies. Mais les verbes terminés par voyelle + -y ajoutent simplement -s : play → plays, say → says, stay → stays, enjoy → enjoys. Les verbes terminés par -s, -sh, -ch, -x, -z ou -o ajoutent -es : miss → misses, wash → washes, watch → watches, fix → fixes, go → goes. Ces règles ne s\'appliquent qu\'à la 3e personne du singulier (he/she/it) dans les phrases affirmatives — après does/doesn\'t, on utilise toujours la forme de base.\nErreur fréquente : appliquer la règle -ies aux verbes voyelle + -y (*he plaies au lieu de he plays).',
      de: 'Einige häufige Verben haben unregelmäßige Formen in der dritten Person **Simple Present**: go → goes, do → does, have → has. Verben auf Konsonant + -y werden zu -ies: study → studies, try → tries, fly → flies. Aber Verben auf Vokal + -y bekommen nur -s: play → plays, say → says, stay → stays, enjoy → enjoys. Verben auf -s, -sh, -ch, -x, -z oder -o bekommen -es: miss → misses, wash → washes, watch → watches, fix → fixes, go → goes. Diese Schreibregeln gelten nur für die dritte Person Singular (he/she/it) in positiven Aussagen — nach does/doesn\'t immer die Grundform.\nHäufiger Fehler: die -ies-Regel auf Vokal + -y-Verben anwenden (*he plaies statt he plays).',
    },
    examples: [
      {
        sentence: 'He goes to school by bus.',
        translation: { en: 'He goes to school by bus.', es: 'Él va a la escuela en autobús.', fr: 'Il va à l\'école en bus.', de: 'Er fährt mit dem Bus zur Schule.' },
      },
      {
        sentence: 'She does her homework after dinner.',
        translation: { en: 'She does her homework after dinner.', es: 'Ella hace su tarea después de cenar.', fr: 'Elle fait ses devoirs après le dîner.', de: 'Sie macht ihre Hausaufgaben nach dem Abendessen.' },
      },
      {
        sentence: 'He studies hard and tries his best.',
        translation: { en: 'He studies hard and tries his best.', es: 'Estudia mucho e intenta dar lo mejor de sí.', fr: 'Il étudie dur et fait de son mieux.', de: 'Er lernt fleißig und gibt sein Bestes.' },
      },
    ],
  },

  en_a1_05: {
    rule: {
      en: 'The **present continuous** (also called **present progressive**) is formed with am/is/are + verb-ing. It describes actions happening right now (I am reading a book), temporary situations (She is living with her parents this month), and changing/developing situations (The weather is getting warmer).\nSpelling rules for -ing: drop silent -e (make → making, write → writing), double the final consonant after a short vowel in stressed syllables (run → running, sit → sitting, swim → swimming), but NOT after long vowels or unstressed syllables (read → reading, open → opening).\nSignal words: now, right now, at the moment, currently, today, this week.\nCommon mistake: using **present continuous** for habits (*I am going to work every day — correct: I go to work every day).',
      es: 'El **presente continuo** (también llamado **presente progresivo**) se forma con am/is/are + verbo-ing. Describe acciones que ocurren ahora mismo (I am reading a book), situaciones temporales (She is living with her parents this month) y situaciones cambiantes (The weather is getting warmer).\nReglas ortográficas para -ing: se elimina la -e muda (make → making, write → writing), se duplica la consonante final tras vocal corta en sílaba acentuada (run → running, sit → sitting, swim → swimming), pero NO tras vocales largas o sílabas átonas (read → reading, open → opening).\nIndicadores: now, right now, at the moment, currently, today, this week.\nError frecuente: usar **presente continuo** para hábitos (*I am going to work every day — correcto: I go to work every day).',
      fr: 'Le **présent continu** (aussi appelé **présent progressif**) se forme avec am/is/are + verbe-ing. Il décrit des actions en cours (I am reading a book), des situations temporaires (She is living with her parents this month) et des situations en évolution (The weather is getting warmer). Règles d\'orthographe pour -ing : on supprime le -e muet (make → making, write → writing), on double la consonne finale après une voyelle courte en syllabe accentuée (run → running, sit → sitting, swim → swimming), mais PAS après les voyelles longues ou syllabes atones (read → reading, open → opening).\nMots-clés : now, right now, at the moment, currently, today, this week.\nErreur fréquente : utiliser le **présent continu** pour les habitudes (*I am going to work every day — correct : I go to work every day).',
      de: 'Das **Present Continuous** (auch **Present Progressive**) wird mit am/is/are + Verb-ing gebildet. Es beschreibt Handlungen, die gerade stattfinden (I am reading a book), vorübergehende Situationen (She is living with her parents this month) und sich verändernde Situationen (The weather is getting warmer).\nSchreibregeln für -ing: stummes -e weglassen (make → making, write → writing), Endkonsonant nach kurzem Vokal in betonter Silbe verdoppeln (run → running, sit → sitting, swim → swimming), aber NICHT nach langen Vokalen oder unbetonten Silben (read → reading, open → opening).\nSignalwörter: now, right now, at the moment, currently, today, this week.\nHäufiger Fehler: **Present Continuous** für Gewohnheiten verwenden (*I am going to work every day — richtig: I go to work every day).',
    },
    examples: [
      {
        sentence: 'I am reading a book right now.',
        translation: { en: 'I am reading a book right now.', es: 'Estoy leyendo un libro ahora mismo.', fr: 'Je suis en train de lire un livre.', de: 'Ich lese gerade ein Buch.' },
      },
      {
        sentence: 'She is working from home this week.',
        translation: { en: 'She is working from home this week.', es: 'Ella está trabajando desde casa esta semana.', fr: 'Elle travaille de chez elle cette semaine.', de: 'Sie arbeitet diese Woche von zu Hause.' },
      },
      {
        sentence: 'They are playing in the garden.',
        translation: { en: 'They are playing in the garden.', es: 'Están jugando en el jardín.', fr: 'Ils jouent dans le jardin.', de: 'Sie spielen im Garten.' },
      },
    ],
  },

  en_a1_06: {
    rule: {
      en: 'The key distinction between **present simple** and **present continuous**: **present simple** describes habits, routines, facts, and permanent states (I drink coffee every morning, The earth revolves around the sun). Present continuous describes actions happening now, temporary situations, and changing situations (I am drinking coffee right now, She is staying at a hotel this week).\nSome verbs (**stative verbs**) are rarely used in the continuous form because they describe states, not actions: know, like, love, hate, want, need, believe, understand, prefer, remember, belong, mean, seem. You can say "I know the answer" but NOT *"I am knowing the answer." Exception: some **stative verbs** can be used in continuous form with a different meaning (I\'m thinking about it = considering, vs I think it\'s good = opinion).',
      es: 'La distinción clave entre **presente simple** y **presente continuo**: el simple describe hábitos, rutinas, hechos y estados permanentes (I drink coffee every morning, The earth revolves around the sun). El continuo describe acciones que ocurren ahora, situaciones temporales y cambiantes (I am drinking coffee right now, She is staying at a hotel this week).\nAlgunos verbos (**verbos de estado**) rara vez se usan en forma continua porque describen estados, no acciones: know, like, love, hate, want, need, believe, understand, prefer, remember, belong, mean, seem. Se puede decir "I know the answer" pero NO *"I am knowing the answer." Excepción: algunos **verbos de estado** pueden usarse en continuo con significado diferente (I\'m thinking about it = considerando, vs I think it\'s good = opinión).',
      fr: 'La distinction clé entre **présent simple** et **présent continu** : le simple décrit les habitudes, routines, faits et états permanents (I drink coffee every morning, The earth revolves around the sun). Le continu décrit les actions en cours, les situations temporaires et changeantes (I am drinking coffee right now, She is staying at a hotel this week). Certains verbes (verbes d\'état) sont rarement utilisés au continu car ils décrivent des états, pas des actions : know, like, love, hate, want, need, believe, understand, prefer, remember, belong, mean, seem. On peut dire "I know the answer" mais PAS *"I am knowing the answer." Exception : certains verbes d\'état peuvent s\'utiliser au continu avec un sens différent (I\'m thinking about it = je réfléchis, vs I think it\'s good = opinion).',
      de: 'Die zentrale Unterscheidung zwischen **Simple Present** und **Present Continuous**: **Simple Present** beschreibt Gewohnheiten, Routinen, Fakten und dauerhafte Zustände (I drink coffee every morning, The earth revolves around the sun). **Present Continuous** beschreibt gerade stattfindende Handlungen, vorübergehende und sich verändernde Situationen (I am drinking coffee right now, She is staying at a hotel this week).\nManche Verben (**Zustandsverben**) werden selten in der Verlaufsform verwendet, da sie Zustände, keine Handlungen beschreiben: know, like, love, hate, want, need, believe, understand, prefer, remember, belong, mean, seem. Man kann sagen "I know the answer", aber NICHT *"I am knowing the answer." Ausnahme: Einige **Zustandsverben** können in der Verlaufsform mit anderer Bedeutung stehen (I\'m thinking about it = nachdenken, vs I think it\'s good = Meinung).',
    },
    examples: [
      {
        sentence: 'I usually drink tea, but today I am drinking coffee.',
        translation: { en: 'I usually drink tea, but today I am drinking coffee.', es: 'Normalmente bebo té, pero hoy estoy tomando café.', fr: 'D\'habitude je bois du thé, mais aujourd\'hui je bois du café.', de: 'Normalerweise trinke ich Tee, aber heute trinke ich Kaffee.' },
      },
      {
        sentence: 'She speaks French fluently.',
        translation: { en: 'She speaks French fluently.', es: 'Ella habla francés con fluidez.', fr: 'Elle parle français couramment.', de: 'Sie spricht fließend Französisch.' },
      },
      {
        sentence: 'Look! It is raining.',
        translation: { en: 'Look! It is raining.', es: '¡Mira! Está lloviendo.', fr: 'Regarde ! Il pleut.', de: 'Schau! Es regnet.' },
      },
    ],
  },

  en_a1_07: {
    rule: {
      en: 'English distinguishes between **countable nouns** (things you can count: a book, two books, three cars) and **un**countable nouns**** (things you cannot count: water, information, advice, furniture, luggage, news, homework). Countable nouns have singular and plural forms and can take a/an. Un**countable nouns** have no plural and cannot take a/an — say "some water" not *"a water." Use "much" and "how much" with **un**countable nouns**** (How much water?). Use "many" and "how many" with **countable nouns** (How many books?). "A lot of," "some," and "any" work with both types. "Any" is used in questions and negatives (Do you have any milk? I don\'t have any money).\nCommon mistake: making **un**countable nouns**** plural (*informations, *advices, *furnitures — these have no plural form).',
      es: 'El inglés distingue entre sustantivos contables (cosas que se pueden contar: a book, two books, three cars) e incontables (cosas que no se pueden contar: water, information, advice, furniture, luggage, news, homework). Los contables tienen singular y plural y pueden llevar a/an. Los incontables no tienen plural y no llevan a/an — se dice "some water", no *"a water." Se usa "much" y "how much" con incontables (How much water?). "Many" y "how many" con contables (How many books?). "A lot of," "some" y "any" funcionan con ambos tipos. "Any" se usa en preguntas y negaciones (Do you have any milk? I don\'t have any money).\nError frecuente: poner incontables en plural (*informations, *advices, *furnitures — no tienen forma plural).',
      fr: 'L\'anglais distingue les noms dénombrables (qu\'on peut compter : a book, two books, three cars) et les indénombrables (qu\'on ne peut pas compter : water, information, advice, furniture, luggage, news, homework). Les dénombrables ont un singulier et un pluriel et peuvent prendre a/an. Les indénombrables n\'ont pas de pluriel et ne prennent pas a/an — on dit "some water", pas *"a water." On utilise "much" et "how much" avec les indénombrables (How much water?). "Many" et "how many" avec les dénombrables (How many books?). "A lot of," "some" et "any" fonctionnent avec les deux. "Any" s\'utilise dans les questions et négations.\nErreur fréquente : mettre les indénombrables au pluriel (*informations, *advices, *furnitures — ils n\'ont pas de forme plurielle).',
      de: 'Englisch unterscheidet zwischen zählbaren Nomen (Dinge, die man zählen kann: a book, two books, three cars) und unzählbaren Nomen (Dinge, die man nicht zählen kann: water, information, advice, furniture, luggage, news, homework). Zählbare Nomen haben Singular und Plural und können a/an tragen. Unzählbare Nomen haben keinen Plural und kein a/an — man sagt "some water", nicht *"a water." "Much" und "how much" bei Unzählbaren (How much water?). "Many" und "how many" bei Zählbaren (How many books?). "A lot of," "some" und "any" funktionieren mit beiden Typen. "Any" wird in Fragen und Verneinungen verwendet.\nHäufiger Fehler: Unzählbare in den Plural setzen (*informations, *advices, *furnitures — diese haben keine Pluralform).',
    },
    examples: [
      {
        sentence: 'There are many books on the shelf.',
        translation: { en: 'There are many books on the shelf.', es: 'Hay muchos libros en la estantería.', fr: 'Il y a beaucoup de livres sur l\'étagère.', de: 'Es gibt viele Bücher im Regal.' },
      },
      {
        sentence: 'How much water do you drink per day?',
        translation: { en: 'How much water do you drink per day?', es: '¿Cuánta agua bebes al día?', fr: 'Combien d\'eau bois-tu par jour ?', de: 'Wie viel Wasser trinkst du pro Tag?' },
      },
      {
        sentence: 'I don\'t have any money.',
        translation: { en: 'I don\'t have any money.', es: 'No tengo nada de dinero.', fr: 'Je n\'ai pas d\'argent.', de: 'Ich habe kein Geld.' },
      },
    ],
  },

  en_a1_08: {
    rule: {
      en: 'A1 tense review: Present simple for habits, routines, facts, and permanent states — add -s/-es/-ies for he/she/it, use do/does for questions and negatives. Present continuous for actions happening now or temporary situations — am/is/are + verb-ing.\nKey contrasts: "I work in a bank" (my job) vs "I am working from home today" (temporary). "She speaks French" (ability) vs "She is speaking French right now" (current action). Remember the **stative verbs** that resist the continuous form: know, want, like, love, need, believe, understand.\nQuestions: "Do you speak English?" (general) vs "Are you speaking English?" (right now). The **present simple** can also express future timetables: The train leaves at 9 am.',
      es: 'Repaso de tiempos A1: **Presente simple** para hábitos, rutinas, hechos y estados permanentes — se añade -s/-es/-ies para he/she/it, se usa do/does para preguntas y negaciones. **Presente continuo** para acciones que ocurren ahora o situaciones temporales — am/is/are + verbo-ing.\nContrastes clave: "I work in a bank" (mi trabajo) vs "I am working from home today" (temporal). "She speaks French" (habilidad) vs "She is speaking French right now" (acción actual). Recuerda los **verbos de estado** que resisten la forma continua: know, want, like, love, need, believe, understand.\nPreguntas: "Do you speak English?" (general) vs "Are you speaking English?" (ahora mismo). El **presente simple** también puede expresar horarios futuros: The train leaves at 9 am.',
      fr: 'Révision des temps A1 : **Présent simple** pour les habitudes, routines, faits et états permanents — on ajoute -s/-es/-ies pour he/she/it, on utilise do/does pour les questions et négations. **Présent continu** pour les actions en cours ou situations temporaires — am/is/are + verbe-ing.\nContrastes clés : "I work in a bank" (mon travail) vs "I am working from home today" (temporaire). "She speaks French" (capacité) vs "She is speaking French right now" (action en cours). Rappel des verbes d\'état qui résistent au continu : know, want, like, love, need, believe, understand. Questions : "Do you speak English?" (général) vs "Are you speaking English?" (maintenant). Le **présent simple** peut aussi exprimer des horaires futurs : The train leaves at 9 am.',
      de: 'A1-Zeitenwiederholung: **Simple Present** für Gewohnheiten, Routinen, Fakten und dauerhafte Zustände — -s/-es/-ies für he/she/it, do/does für Fragen und Verneinungen. **Present Continuous** für gerade stattfindende Handlungen oder vorübergehende Situationen — am/is/are + Verb-ing.\nWichtige Kontraste: "I work in a bank" (mein Beruf) vs "I am working from home today" (vorübergehend). "She speaks French" (Fähigkeit) vs "She is speaking French right now" (aktuelle Handlung). **Zustandsverben**, die die Verlaufsform ablehnen: know, want, like, love, need, believe, understand.\nFragen: "Do you speak English?" (allgemein) vs "Are you speaking English?" (gerade jetzt). **Simple Present** kann auch zukünftige Fahrpläne ausdrücken: The train leaves at 9 am.',
    },
    examples: [
      {
        sentence: 'He usually walks to work, but today he is taking the bus.',
        translation: { en: 'He usually walks to work, but today he is taking the bus.', es: 'Normalmente va al trabajo a pie, pero hoy está tomando el autobús.', fr: 'D\'habitude il va au travail à pied, mais aujourd\'hui il prend le bus.', de: 'Normalerweise geht er zu Fuß zur Arbeit, aber heute nimmt er den Bus.' },
      },
      {
        sentence: 'Do you speak English?',
        translation: { en: 'Do you speak English?', es: '¿Hablas inglés?', fr: 'Parles-tu anglais ?', de: 'Sprichst du Englisch?' },
      },
      {
        sentence: 'The train leaves at 9 o\'clock tomorrow.',
        translation: { en: 'The train leaves at 9 o\'clock tomorrow.', es: 'El tren sale a las 9 mañana.', fr: 'Le train part à 9 heures demain.', de: 'Der Zug fährt morgen um 9 Uhr ab.' },
      },
    ],
  },

  // ─── A2 ───────────────────────────────────────────────────────────────

  en_a2_01: {
    rule: {
      en: 'The **past simple** of regular verbs is formed by adding -ed to the base form: work → worked, play → played, watch → watched.\nSpelling rules: if the verb ends in -e, just add -d (live → lived, dance → danced); if it ends in consonant + -y, change -y to -ied (study → studied, carry → carried); if it ends in a single vowel + single consonant in a stressed syllable, double the consonant (stop → stopped, plan → planned).\nPronunciation of -ed: /t/ after voiceless sounds (worked, watched), /d/ after voiced sounds (played, opened), /ɪd/ after -t or -d (wanted, needed).\nFor questions and negatives, use did + base form: Did you see that? I didn\'t know.\nCommon mistake: using the past form after did (*Did you went? — correct: Did you go?).',
      es: 'El **pasado simple** de los verbos regulares se forma añadiendo -ed a la forma base: work → worked, play → played, watch → watched.\nReglas ortográficas: si el verbo termina en -e, solo se añade -d (live → lived, dance → danced); si termina en consonante + -y, se cambia -y por -ied (study → studied, carry → carried); si termina en vocal + consonante en sílaba acentuada, se duplica la consonante (stop → stopped, plan → planned).\nPronunciación de -ed: /t/ tras sonidos sordos (worked, watched), /d/ tras sonidos sonoros (played, opened), /ɪd/ tras -t o -d (wanted, needed).\nPara preguntas y negaciones: did + forma base: Did you see that? I didn\'t know.\nError frecuente: usar la forma pasada tras did (*Did you went? — correcto: Did you go?).',
      fr: 'Le **passé simple** des verbes réguliers se forme en ajoutant -ed à la forme de base : work → worked, play → played, watch → watched. Règles d\'orthographe : si le verbe se termine par -e, on ajoute juste -d (live → lived, dance → danced) ; par consonne + -y, on change -y en -ied (study → studied, carry → carried) ; par voyelle + consonne en syllabe accentuée, on double la consonne (stop → stopped, plan → planned).\nPrononciation de -ed : /t/ après sons sourds (worked, watched), /d/ après sons sonores (played, opened), /ɪd/ après -t ou -d (wanted, needed).\nPour les questions et négations : did + forme de base : Did you see that? I didn\'t know.\nErreur fréquente : utiliser la forme passée après did (*Did you went? — correct : Did you go?).',
      de: 'Das **Simple Past** regelmäßiger Verben wird durch Anhängen von -ed an die Grundform gebildet: work → worked, play → played, watch → watched.\nSchreibregeln: endet das Verb auf -e, nur -d anhängen (live → lived, dance → danced); auf Konsonant + -y, -y zu -ied ändern (study → studied, carry → carried); auf einzelnen Vokal + einzelnen Konsonant in betonter Silbe, Konsonant verdoppeln (stop → stopped, plan → planned).\nAussprache von -ed: /t/ nach stimmlosen Lauten (worked, watched), /d/ nach stimmhaften (played, opened), /ɪd/ nach -t oder -d (wanted, needed). Fragen und Verneinungen: did + Grundform: Did you see that? I didn\'t know.\nHäufiger Fehler: die Vergangenheitsform nach did verwenden (*Did you went? — richtig: Did you go?).',
    },
    examples: [
      {
        sentence: 'I walked to the park yesterday.',
        translation: { en: 'I walked to the park yesterday.', es: 'Caminé al parque ayer.', fr: 'J\'ai marché jusqu\'au parc hier.', de: 'Ich bin gestern zum Park gelaufen.' },
      },
      {
        sentence: 'She cooked dinner last night.',
        translation: { en: 'She cooked dinner last night.', es: 'Ella preparó la cena anoche.', fr: 'Elle a préparé le dîner hier soir.', de: 'Sie hat gestern Abend das Abendessen gekocht.' },
      },
      {
        sentence: 'Did you watch the movie?',
        translation: { en: 'Did you watch the movie?', es: '¿Viste la película?', fr: 'As-tu regardé le film ?', de: 'Hast du den Film gesehen?' },
      },
    ],
  },

  en_a2_02: {
    rule: {
      en: 'Many common English verbs have irregular **past simple** forms that do not follow the -ed pattern and must be memorized. The most frequent groups: vowel change (come → came, give → gave, drink → drank, swim → swam, begin → began, sing → sang, run → ran), vowel + consonant change (go → went, eat → ate, take → took, speak → spoke, write → wrote, drive → drove, see → saw), same form (put → put, cut → cut, let → let, shut → shut, hit → hit, set → set), and unique forms (be → was/were, have → had, do → did, say → said, make → made, buy → bought, think → thought, bring → brought, catch → caught, teach → taught).\nAfter did/didn\'t, always use the base form: I didn\'t go (NOT *I didn\'t went).\nCommon mistake: regularizing irregular verbs (*goed, *eated, *writed).',
      es: 'Muchos verbos ingleses comunes tienen formas irregulares en **pasado simple** que no siguen el patrón -ed y deben memorizarse. Los grupos más frecuentes: cambio vocálico (come → came, give → gave, drink → drank, swim → swam, begin → began, sing → sang, run → ran), cambio vocal + consonante (go → went, eat → ate, take → took, speak → spoke, write → wrote, drive → drove, see → saw), misma forma (put → put, cut → cut, let → let, shut → shut, hit → hit, set → set) y formas únicas (be → was/were, have → had, do → did, say → said, make → made, buy → bought, think → thought, bring → brought, catch → caught, teach → taught).\nTras did/didn\'t, siempre forma base: I didn\'t go (NO *I didn\'t went).\nError frecuente: regularizar verbos irregulares (*goed, *eated, *writed).',
      fr: 'De nombreux verbes anglais courants ont des formes irrégulières au **passé simple** qui ne suivent pas le schéma -ed et doivent être mémorisées. Les groupes les plus fréquents : changement de voyelle (come → came, give → gave, drink → drank, swim → swam, begin → began, sing → sang, run → ran), changement voyelle + consonne (go → went, eat → ate, take → took, speak → spoke, write → wrote, drive → drove, see → saw), même forme (put → put, cut → cut, let → let, shut → shut, hit → hit, set → set) et formes uniques (be → was/were, have → had, do → did, say → said, make → made, buy → bought, think → thought, bring → brought, catch → caught, teach → taught). Après did/didn\'t, toujours la forme de base : I didn\'t go (PAS *I didn\'t went).\nErreur fréquente : régulariser les verbes irréguliers (*goed, *eated, *writed).',
      de: 'Viele häufige englische Verben haben unregelmäßige Simple-Past-Formen, die nicht dem -ed-Muster folgen und auswendig gelernt werden müssen. Die häufigsten Gruppen: Vokalwechsel (come → came, give → gave, drink → drank, swim → swam, begin → began, sing → sang, run → ran), Vokal- + Konsonantenwechsel (go → went, eat → ate, take → took, speak → spoke, write → wrote, drive → drove, see → saw), gleiche Form (put → put, cut → cut, let → let, shut → shut, hit → hit, set → set) und einzigartige Formen (be → was/were, have → had, do → did, say → said, make → made, buy → bought, think → thought, bring → brought, catch → caught, teach → taught).\nNach did/didn\'t immer Grundform: I didn\'t go (NICHT *I didn\'t went).\nHäufiger Fehler: unregelmäßige Verben regularisieren (*goed, *eated, *writed).',
    },
    examples: [
      {
        sentence: 'I went to the cinema last Friday.',
        translation: { en: 'I went to the cinema last Friday.', es: 'Fui al cine el viernes pasado.', fr: 'Je suis allé(e) au cinéma vendredi dernier.', de: 'Ich bin letzten Freitag ins Kino gegangen.' },
      },
      {
        sentence: 'She ate breakfast at seven o\'clock.',
        translation: { en: 'She ate breakfast at seven o\'clock.', es: 'Ella desayunó a las siete.', fr: 'Elle a pris le petit-déjeuner à sept heures.', de: 'Sie hat um sieben Uhr gefrühstückt.' },
      },
      {
        sentence: 'They spoke to the manager.',
        translation: { en: 'They spoke to the manager.', es: 'Hablaron con el gerente.', fr: 'Ils ont parlé au directeur.', de: 'Sie sprachen mit dem Manager.' },
      },
    ],
  },

  en_a2_03: {
    rule: {
      en: 'The **past continuous** is formed with was/were + verb-ing (I was reading, they were playing). It describes actions that were in progress at a specific past time (At 5 pm yesterday, I was cooking dinner), background actions in a narrative (The sun was shining and the birds were singing), and actions interrupted by another event (I was sleeping when the phone rang). Use "was" for I/he/she/it, "were" for you/we/they. The **past continuous** is frequently used with "while" (While I was cooking, he was cleaning) and "when" (I was reading when the doorbell rang).\nThe interrupted action is in the **past continuous**; the interrupting event is in the **past simple**.\nCommon mistake: using **past continuous** for completed actions (*I was going to the shop yesterday — correct: I went to the shop yesterday).',
      es: 'El **pasado continuo** se forma con was/were + verbo-ing (I was reading, they were playing). Describe acciones en progreso en un momento específico del pasado (At 5 pm yesterday, I was cooking dinner), acciones de fondo en una narrativa (The sun was shining and the birds were singing) y acciones interrumpidas por otro evento (I was sleeping when the phone rang). Se usa "was" para I/he/she/it, "were" para you/we/they. Se usa frecuentemente con "while" (While I was cooking, he was cleaning) y "when" (I was reading when the doorbell rang).\nLa acción interrumpida va en **pasado continuo**; el evento interruptor en **pasado simple**.\nError frecuente: usar **pasado continuo** para acciones completadas (*I was going to the shop yesterday — correcto: I went to the shop yesterday).',
      fr: 'Le **passé continu** se forme avec was/were + verbe-ing (I was reading, they were playing). Il décrit des actions en cours à un moment précis du passé (At 5 pm yesterday, I was cooking dinner), des actions d\'arrière-plan dans un récit (The sun was shining and the birds were singing) et des actions interrompues par un autre événement (I was sleeping when the phone rang). On utilise "was" pour I/he/she/it, "were" pour you/we/they. Il s\'emploie fréquemment avec "while" (While I was cooking, he was cleaning) et "when" (I was reading when the doorbell rang). L\'action interrompue est au **passé continu** ; l\'événement interrupteur au **passé simple**.\nErreur fréquente : utiliser le **passé continu** pour des actions achevées (*I was going to the shop yesterday — correct : I went to the shop yesterday).',
      de: 'Das **Past Continuous** wird mit was/were + Verb-ing gebildet (I was reading, they were playing). Es beschreibt Handlungen, die zu einem bestimmten Zeitpunkt in der Vergangenheit im Gange waren (At 5 pm yesterday, I was cooking dinner), Hintergrundhandlungen in einer Erzählung (The sun was shining and the birds were singing) und durch ein anderes Ereignis unterbrochene Handlungen (I was sleeping when the phone rang). "Was" für I/he/she/it, "were" für you/we/they. Häufig mit "while" (While I was cooking, he was cleaning) und "when" (I was reading when the doorbell rang). Die unterbrochene Handlung steht im **Past Continuous**; das unterbrechende Ereignis im **Simple Past**.\nHäufiger Fehler: **Past Continuous** für abgeschlossene Handlungen verwenden (*I was going to the shop yesterday — richtig: I went to the shop yesterday).',
    },
    examples: [
      {
        sentence: 'I was reading when the phone rang.',
        translation: { en: 'I was reading when the phone rang.', es: 'Estaba leyendo cuando sonó el teléfono.', fr: 'Je lisais quand le téléphone a sonné.', de: 'Ich las gerade, als das Telefon klingelte.' },
      },
      {
        sentence: 'They were playing football at 5 pm.',
        translation: { en: 'They were playing football at 5 pm.', es: 'Estaban jugando al fútbol a las 5 de la tarde.', fr: 'Ils jouaient au football à 17 heures.', de: 'Sie spielten um 17 Uhr Fußball.' },
      },
      {
        sentence: 'While she was cooking, the children were doing their homework.',
        translation: { en: 'While she was cooking, the children were doing their homework.', es: 'Mientras ella cocinaba, los niños hacían sus deberes.', fr: 'Pendant qu\'elle cuisinait, les enfants faisaient leurs devoirs.', de: 'Während sie kochte, machten die Kinder ihre Hausaufgaben.' },
      },
    ],
  },

  en_a2_04: {
    rule: {
      en: 'Past simple describes completed actions and main events in a story: I arrived at 8 pm. She opened the door. Past continuous describes background actions, actions in progress when something else happened, or two parallel ongoing actions.\n"When" typically introduces the short, completed action (**past simple**): When the phone rang, I was sleeping.\n"While" typically introduces the longer, background action (**past continuous**): While I was walking home, it started to rain.\nTwo simultaneous ongoing actions both use **past continuous**: While I was cooking, she was reading.\nA sequence of completed events uses **past simple** throughout: I came home, opened the door, and sat down.\nCommon mistake: using **past continuous** for the interrupting event (*While I was cooking, the phone was ringing — correct: the phone rang).',
      es: 'El **pasado simple** describe acciones completadas y eventos principales: I arrived at 8 pm. She opened the door. El **pasado continuo** describe acciones de fondo, acciones en progreso cuando algo más ocurrió, o dos acciones paralelas en curso.\n"When" típicamente introduce la acción corta y completada (**pasado simple**): When the phone rang, I was sleeping.\n"While" introduce la acción más larga de fondo (**pasado continuo**): While I was walking home, it started to rain.\nDos acciones simultáneas en curso usan ambas **pasado continuo**: While I was cooking, she was reading.\nUna secuencia de eventos completados usa todo en **pasado simple**: I came home, opened the door, and sat down.\nError frecuente: usar **pasado continuo** para el evento interruptor (*While I was cooking, the phone was ringing — correcto: the phone rang).',
      fr: 'Le **passé simple** décrit les actions achevées et les événements principaux : I arrived at 8 pm. She opened the door. Le **passé continu** décrit les actions d\'arrière-plan, les actions en cours quand autre chose s\'est produit, ou deux actions parallèles.\n"When" introduit typiquement l\'action courte et achevée (**passé simple**) : When the phone rang, I was sleeping.\n"While" introduit l\'action plus longue d\'arrière-plan (**passé continu**) : While I was walking home, it started to rain. Deux actions simultanées en cours utilisent toutes deux le **passé continu** : While I was cooking, she was reading. Une séquence d\'événements achevés utilise le **passé simple** : I came home, opened the door, and sat down.\nErreur fréquente : utiliser le **passé continu** pour l\'événement interrupteur (*While I was cooking, the phone was ringing — correct : the phone rang).',
      de: '**Simple Past** beschreibt abgeschlossene Handlungen und Hauptereignisse: I arrived at 8 pm. She opened the door. **Past Continuous** beschreibt Hintergrundhandlungen, laufende Handlungen, als etwas anderes geschah, oder zwei parallele laufende Handlungen.\n"When" leitet typisch die kurze, abgeschlossene Handlung ein (**Simple Past**): When the phone rang, I was sleeping.\n"While" leitet die längere Hintergrundhandlung ein (**Past Continuous**): While I was walking home, it started to rain. Zwei gleichzeitige laufende Handlungen stehen beide im **Past Continuous**: While I was cooking, she was reading. Eine Folge abgeschlossener Ereignisse steht durchgehend im **Simple Past**: I came home, opened the door, and sat down.\nHäufiger Fehler: **Past Continuous** für das unterbrechende Ereignis verwenden (*While I was cooking, the phone was ringing — richtig: the phone rang).',
    },
    examples: [
      {
        sentence: 'While I was cooking, the doorbell rang.',
        translation: { en: 'While I was cooking, the doorbell rang.', es: 'Mientras cocinaba, sonó el timbre.', fr: 'Pendant que je cuisinais, la sonnette a retenti.', de: 'Während ich kochte, klingelte es an der Tür.' },
      },
      {
        sentence: 'She was walking home when it started to rain.',
        translation: { en: 'She was walking home when it started to rain.', es: 'Ella caminaba a casa cuando empezó a llover.', fr: 'Elle rentrait chez elle à pied quand il a commencé à pleuvoir.', de: 'Sie ging nach Hause, als es anfing zu regnen.' },
      },
      {
        sentence: 'I met John while I was travelling in Italy.',
        translation: { en: 'I met John while I was travelling in Italy.', es: 'Conocí a John mientras viajaba por Italia.', fr: 'J\'ai rencontré John pendant que je voyageais en Italie.', de: 'Ich traf John, während ich in Italien reiste.' },
      },
    ],
  },

  en_a2_05: {
    rule: {
      en: '**Comparatives** compare two things; **superlatives** compare three or more. Short adjectives (1 syllable, or 2 syllables ending in -y): add -er/-est (tall → taller → tallest, happy → happier → happiest). Spelling: double the consonant after short vowel (big → bigger → biggest, hot → hotter → hottest); change -y to -ier/-iest (easy → easier → easiest).\nLong adjectives (2+ syllables): use more/most (beautiful → more beautiful → most beautiful, interesting → more interesting → most interesting).\nIrregular forms: good → better → best, bad → worse → worst, far → further/farther → furthest/farthest, little → less → least, much/many → more → most. Use "than" after **comparatives**: She is taller than me. Use "the" before **superlatives**: She is the tallest in the class.\nCommon mistake: double comparison (*more bigger, *most tallest).',
      es: 'Los **comparativos** comparan dos cosas; los **superlativos** tres o más. Adjetivos cortos (1 sílaba, o 2 sílabas terminadas en -y): se añade -er/-est (tall → taller → tallest, happy → happier → happiest). Ortografía: se duplica la consonante tras vocal corta (big → bigger → biggest, hot → hotter → hottest); se cambia -y por -ier/-iest (easy → easier → easiest).\nAdjetivos largos (2+ sílabas): se usa more/most (beautiful → more beautiful → most beautiful).\nIrregulares: good → better → best, bad → worse → worst, far → further/farther → furthest/farthest, little → less → least, much/many → more → most. Se usa "than" tras **comparativos**: She is taller than me. Se usa "the" antes de **superlativos**: She is the tallest in the class.\nError frecuente: doble comparación (*more bigger, *most tallest).',
      fr: 'Les **comparatifs** comparent deux choses ; les **superlatifs** trois ou plus. Adjectifs courts (1 syllabe, ou 2 syllabes terminées en -y) : on ajoute -er/-est (tall → taller → tallest, happy → happier → happiest). Orthographe : on double la consonne après voyelle courte (big → bigger → biggest, hot → hotter → hottest) ; on change -y en -ier/-iest (easy → easier → easiest).\nAdjectifs longs (2+ syllabes) : on utilise more/most (beautiful → more beautiful → most beautiful). Irréguliers : good → better → best, bad → worse → worst, far → further/farther → furthest/farthest, little → less → least, much/many → more → most. On utilise "than" après les **comparatifs** : She is taller than me. On utilise "the" avant les **superlatifs** : She is the tallest in the class.\nErreur fréquente : double comparaison (*more bigger, *most tallest).',
      de: '**Komparative** vergleichen zwei Dinge; Superlative drei oder mehr. Kurze Adjektive (1 Silbe oder 2 Silben auf -y): -er/-est anhängen (tall → taller → tallest, happy → happier → happiest). Schreibung: Konsonant nach kurzem Vokal verdoppeln (big → bigger → biggest, hot → hotter → hottest); -y zu -ier/-iest ändern (easy → easier → easiest).\nLange Adjektive (2+ Silben): more/most verwenden (beautiful → more beautiful → most beautiful). Unregelmäßig: good → better → best, bad → worse → worst, far → further/farther → furthest/farthest, little → less → least, much/many → more → most. "Than" nach **Komparative**n: She is taller than me. "The" vor Superlativen: She is the tallest in the class.\nHäufiger Fehler: Doppelvergleich (*more bigger, *most tallest).',
    },
    examples: [
      {
        sentence: 'My house is bigger than yours.',
        translation: { en: 'My house is bigger than yours.', es: 'Mi casa es más grande que la tuya.', fr: 'Ma maison est plus grande que la tienne.', de: 'Mein Haus ist größer als deines.' },
      },
      {
        sentence: 'This is the most interesting book I have ever read.',
        translation: { en: 'This is the most interesting book I have ever read.', es: 'Este es el libro más interesante que he leído.', fr: 'C\'est le livre le plus intéressant que j\'aie jamais lu.', de: 'Das ist das interessanteste Buch, das ich je gelesen habe.' },
      },
      {
        sentence: 'She is better at maths than her brother.',
        translation: { en: 'She is better at maths than her brother.', es: 'Ella es mejor en matemáticas que su hermano.', fr: 'Elle est meilleure en maths que son frère.', de: 'Sie ist besser in Mathe als ihr Bruder.' },
      },
    ],
  },

  en_a2_06: {
    rule: {
      en: 'Prepositions of time: "at" for specific times and festivals (at 5 pm, at noon, at midnight, at Christmas, at the weekend — British), "in" for longer periods: months (in June), years (in 2024), seasons (in summer), parts of the day (in the morning/afternoon/evening — but: at night), "on" for specific days and dates (on Monday, on 5th May, on my birthday, on Christmas Day).\nPrepositions of place: "at" for a specific point (at the bus stop, at the door, at the office), "in" for enclosed or 3D spaces (in the room, in the box, in London, in the car), "on" for surfaces and lines (on the table, on the wall, on the left, on the bus/train/plane).\nNo preposition: this/last/next/every (this morning, last week, next year).\nCommon mistake: confusing "in" and "on" (*in Monday — correct: on Monday) or "at" and "in" (*at the morning — correct: in the morning).',
      es: 'Preposiciones de tiempo: "at" para horas específicas y festividades (at 5 pm, at noon, at midnight, at Christmas, at the weekend), "in" para períodos más largos: meses (in June), años (in 2024), estaciones (in summer), partes del día (in the morning/afternoon/evening — pero: at night), "on" para días y fechas específicos (on Monday, on 5th May, on my birthday, on Christmas Day).\nPreposiciones de lugar: "at" para un punto específico (at the bus stop, at the door, at the office), "in" para espacios cerrados o 3D (in the room, in the box, in London, in the car), "on" para superficies y líneas (on the table, on the wall, on the left, on the bus/train/plane).\nSin preposición: this/last/next/every (this morning, last week, next year).\nError frecuente: confundir "in" y "on" (*in Monday — correcto: on Monday) o "at" e "in" (*at the morning — correcto: in the morning).',
      fr: 'Prépositions de temps : "at" pour les heures précises et les fêtes (at 5 pm, at noon, at midnight, at Christmas, at the weekend), "in" pour les périodes plus longues : mois (in June), années (in 2024), saisons (in summer), parties de la journée (in the morning/afternoon/evening — mais : at night), "on" pour les jours et dates spécifiques (on Monday, on 5th May, on my birthday, on Christmas Day).\nPrépositions de lieu : "at" pour un point précis (at the bus stop, at the door, at the office), "in" pour les espaces fermés ou 3D (in the room, in the box, in London, in the car), "on" pour les surfaces et lignes (on the table, on the wall, on the left, on the bus/train/plane). Pas de préposition : this/last/next/every (this morning, last week, next year).\nErreur fréquente : confondre "in" et "on" (*in Monday — correct : on Monday) ou "at" et "in" (*at the morning — correct : in the morning).',
      de: 'Zeitpräpositionen: "at" für bestimmte Uhrzeiten und Feste (at 5 pm, at noon, at midnight, at Christmas, at the weekend), "in" für längere Zeiträume: Monate (in June), Jahre (in 2024), Jahreszeiten (in summer), Tageszeiten (in the morning/afternoon/evening — aber: at night), "on" für bestimmte Tage und Daten (on Monday, on 5th May, on my birthday, on Christmas Day).\nOrtspräpositionen: "at" für einen bestimmten Punkt (at the bus stop, at the door, at the office), "in" für geschlossene oder 3D-Räume (in the room, in the box, in London, in the car), "on" für Oberflächen und Linien (on the table, on the wall, on the left, on the bus/train/plane). Keine Präposition: this/last/next/every (this morning, last week, next year).\nHäufiger Fehler: "in" und "on" verwechseln (*in Monday — richtig: on Monday) oder "at" und "in" (*at the morning — richtig: in the morning).',
    },
    examples: [
      {
        sentence: 'The meeting is at 3 pm on Friday.',
        translation: { en: 'The meeting is at 3 pm on Friday.', es: 'La reunión es a las 3 de la tarde el viernes.', fr: 'La réunion est à 15 heures vendredi.', de: 'Das Meeting ist am Freitag um 15 Uhr.' },
      },
      {
        sentence: 'She was born in March.',
        translation: { en: 'She was born in March.', es: 'Ella nació en marzo.', fr: 'Elle est née en mars.', de: 'Sie wurde im März geboren.' },
      },
      {
        sentence: 'The keys are on the table.',
        translation: { en: 'The keys are on the table.', es: 'Las llaves están en la mesa.', fr: 'Les clés sont sur la table.', de: 'Die Schlüssel sind auf dem Tisch.' },
      },
    ],
  },

  en_a2_07: {
    rule: {
      en: '"Will" expresses spontaneous decisions made at the moment of speaking (I\'ll help you), predictions based on opinion (I think it will rain), promises (I will always love you), offers (I\'ll carry that for you), and requests (Will you open the window?). "Going to" (am/is/are going to + base form) expresses pre-planned intentions (We are going to visit Paris next summer — already decided) and predictions based on present evidence (Look at those clouds — it is going to rain — you can see the evidence).\nKey difference: "I\'ll have a coffee" (just decided now) vs "I\'m going to have a coffee" (already planned). Both can express predictions, but "going to" implies visible evidence while "will" implies personal opinion.\nCommon mistake: using "will" for plans already made (*I will go to the dentist tomorrow — if already planned, say: I am going to go to the dentist tomorrow).',
      es: '"Will" expresa decisiones espontáneas tomadas en el momento (I\'ll help you), predicciones basadas en opinión (I think it will rain), promesas (I will always love you), ofrecimientos (I\'ll carry that for you) y peticiones (Will you open the window?). "Going to" (am/is/are going to + forma base) expresa intenciones planificadas previamente (We are going to visit Paris next summer — ya decidido) y predicciones basadas en evidencia presente (Look at those clouds — it is going to rain — se ve la evidencia).\nDiferencia clave: "I\'ll have a coffee" (acabo de decidir) vs "I\'m going to have a coffee" (ya planeado). Ambos pueden expresar predicciones, pero "going to" implica evidencia visible mientras "will" implica opinión personal.\nError frecuente: usar "will" para planes ya hechos (*I will go to the dentist tomorrow — si ya está planeado: I am going to go to the dentist tomorrow).',
      fr: '"Will" exprime des décisions spontanées prises au moment de parler (I\'ll help you), des prédictions basées sur l\'opinion (I think it will rain), des promesses (I will always love you), des offres (I\'ll carry that for you) et des demandes (Will you open the window?). "Going to" (am/is/are going to + forme de base) exprime des intentions planifiées (We are going to visit Paris next summer — déjà décidé) et des prédictions basées sur des preuves présentes (Look at those clouds — it is going to rain — on voit les preuves).\nDifférence clé : "I\'ll have a coffee" (je viens de décider) vs "I\'m going to have a coffee" (déjà prévu). Les deux peuvent exprimer des prédictions, mais "going to" implique une preuve visible tandis que "will" implique une opinion.\nErreur fréquente : utiliser "will" pour des plans déjà faits (*I will go to the dentist tomorrow — si déjà prévu : I am going to go to the dentist tomorrow).',
      de: '"Will" drückt spontane Entscheidungen im Moment des Sprechens aus (I\'ll help you), Vorhersagen basierend auf Meinung (I think it will rain), Versprechen (I will always love you), Angebote (I\'ll carry that for you) und Bitten (Will you open the window?). "Going to" (am/is/are going to + Grundform) drückt vorab geplante Absichten aus (We are going to visit Paris next summer — schon entschieden) und Vorhersagen basierend auf gegenwärtiger Evidenz (Look at those clouds — it is going to rain — man sieht die Anzeichen).\nHauptunterschied: "I\'ll have a coffee" (gerade entschieden) vs "I\'m going to have a coffee" (schon geplant). Beide können Vorhersagen ausdrücken, aber "going to" impliziert sichtbare Belege, "will" persönliche Meinung.\nHäufiger Fehler: "will" für bereits gemachte Pläne verwenden (*I will go to the dentist tomorrow — wenn schon geplant: I am going to go to the dentist tomorrow).',
    },
    examples: [
      {
        sentence: 'I will help you with that.',
        translation: { en: 'I will help you with that.', es: 'Te ayudaré con eso.', fr: 'Je vais t\'aider avec ça.', de: 'Ich werde dir dabei helfen.' },
      },
      {
        sentence: 'We are going to visit Paris next summer.',
        translation: { en: 'We are going to visit Paris next summer.', es: 'Vamos a visitar París el próximo verano.', fr: 'Nous allons visiter Paris l\'été prochain.', de: 'Wir werden nächsten Sommer Paris besuchen.' },
      },
      {
        sentence: 'Look at those clouds — it is going to rain.',
        translation: { en: 'Look at those clouds — it is going to rain.', es: 'Mira esas nubes — va a llover.', fr: 'Regarde ces nuages — il va pleuvoir.', de: 'Schau dir die Wolken an — es wird regnen.' },
      },
    ],
  },

  en_a2_08: {
    rule: {
      en: 'A2 past tense review: Past simple for completed, finished actions with a clear time reference — I went shopping yesterday. Past continuous for actions in progress at a past moment — At 8 pm, I was watching TV.\nCombine them: **past continuous** for the background action, **past simple** for the interrupting event — While I was studying, my friend called. Regular past: add -ed (walked, played, studied). Irregular past: memorize (went, saw, came, took, made, bought, thought).\nQuestions: Did you go? Were you going? Negatives: I didn\'t go. I wasn\'t going.\nKey signal words: yesterday, last week, ago, at that time, when, while.\nRemember: two completed sequential events both use **past simple** (I came home AND sat down), two simultaneous ongoing events both use **past continuous** (While I was cooking, she was reading).',
      es: 'Repaso de tiempos pasados A2: **Pasado simple** para acciones completadas con referencia temporal clara — I went shopping yesterday. **Pasado continuo** para acciones en progreso en un momento pasado — At 8 pm, I was watching TV.\nCombínalos: **pasado continuo** para la acción de fondo, **pasado simple** para el evento interruptor — While I was studying, my friend called. Pasado regular: añadir -ed (walked, played, studied). Pasado irregular: memorizar (went, saw, came, took, made, bought, thought).\nPreguntas: Did you go? Were you going? Negaciones: I didn\'t go. I wasn\'t going.\nIndicadores clave: yesterday, last week, ago, at that time, when, while.\nRecuerda: dos eventos secuenciales completados usan ambos **pasado simple** (I came home AND sat down), dos acciones simultáneas en curso usan ambas **pasado continuo** (While I was cooking, she was reading).',
      fr: 'Révision des temps passés A2 : **Passé simple** pour les actions achevées avec une référence temporelle claire — I went shopping yesterday. **Passé continu** pour les actions en cours à un moment passé — At 8 pm, I was watching TV. Combinaison : **passé continu** pour l\'action d\'arrière-plan, **passé simple** pour l\'événement interrupteur — While I was studying, my friend called. Passé régulier : ajouter -ed (walked, played, studied). Passé irrégulier : mémoriser (went, saw, came, took, made, bought, thought). Questions : Did you go? Were you going? Négations : I didn\'t go. I wasn\'t going.\nMots-clés : yesterday, last week, ago, at that time, when, while. Rappel : deux événements séquentiels achevés utilisent le **passé simple** (I came home AND sat down), deux actions simultanées en cours utilisent le **passé continu** (While I was cooking, she was reading).',
      de: 'A2-Vergangenheitszeitenwiederholung: **Simple Past** für abgeschlossene Handlungen mit klarer Zeitangabe — I went shopping yesterday. **Past Continuous** für Handlungen, die zu einem vergangenen Zeitpunkt im Gange waren — At 8 pm, I was watching TV. Kombination: **Past Continuous** für die Hintergrundhandlung, **Simple Past** für das unterbrechende Ereignis — While I was studying, my friend called. Regelmäßige Vergangenheit: -ed anhängen (walked, played, studied). Unregelmäßige: auswendig lernen (went, saw, came, took, made, bought, thought).\nFragen: Did you go? Were you going? Verneinungen: I didn\'t go. I wasn\'t going.\nSignalwörter: yesterday, last week, ago, at that time, when, while.\nMerke: zwei aufeinanderfolgende abgeschlossene Ereignisse stehen beide im **Simple Past** (I came home AND sat down), zwei gleichzeitige laufende Handlungen beide im **Past Continuous** (While I was cooking, she was reading).',
    },
    examples: [
      {
        sentence: 'I was studying when my friend called.',
        translation: { en: 'I was studying when my friend called.', es: 'Estaba estudiando cuando mi amigo llamó.', fr: 'J\'étudiais quand mon ami a appelé.', de: 'Ich lernte gerade, als mein Freund anrief.' },
      },
      {
        sentence: 'We didn\'t see the accident because we were looking the other way.',
        translation: { en: 'We didn\'t see the accident because we were looking the other way.', es: 'No vimos el accidente porque estábamos mirando hacia otro lado.', fr: 'Nous n\'avons pas vu l\'accident parce que nous regardions ailleurs.', de: 'Wir haben den Unfall nicht gesehen, weil wir in die andere Richtung geschaut haben.' },
      },
      {
        sentence: 'She came home, took off her shoes, and sat on the sofa.',
        translation: { en: 'She came home, took off her shoes, and sat on the sofa.', es: 'Llegó a casa, se quitó los zapatos y se sentó en el sofá.', fr: 'Elle est rentrée, a enlevé ses chaussures et s\'est assise sur le canapé.', de: 'Sie kam nach Hause, zog ihre Schuhe aus und setzte sich aufs Sofa.' },
      },
    ],
  },

  en_a2_09: {
    rule: {
      en: '"**Used to + infinitive**" describes past habits or states that are no longer true: I used to play tennis every day (but I don\'t anymore). She used to live in Paris (but she doesn\'t now).\nNegative: I didn\'t use to like coffee (note: "use to" without -d after didn\'t).\nQuestions: Did you use to smoke? Don\'t confuse with two similar structures: "be used to + -ing" means "be accustomed to" (I am used to waking up early = I\'m accustomed to it), and "get used to + -ing" means "become accustomed to" (I am getting used to the cold weather = I\'m adapting). Note the difference: "I used to drive on the left" (past habit, no longer true) vs "I am used to driving on the left" (I\'m accustomed to it now).\nCommon mistake: writing *"use to" in positive sentences (correct: I used to, NOT *I use to).',
      es: '"**Used to + infinitivo**" describe hábitos o estados pasados que ya no son ciertos: I used to play tennis every day (pero ya no). She used to live in Paris (pero ya no).\nNegativo: I didn\'t use to like coffee (nota: "use to" sin -d tras didn\'t).\nPreguntas: Did you use to smoke? No confundir con dos estructuras similares: "be used to + -ing" significa "estar acostumbrado a" (I am used to waking up early = estoy acostumbrado), y "get used to + -ing" significa "acostumbrarse a" (I am getting used to the cold weather = me estoy adaptando). Nota la diferencia: "I used to drive on the left" (hábito pasado, ya no cierto) vs "I am used to driving on the left" (estoy acostumbrado ahora).\nError frecuente: escribir *"use to" en oraciones positivas (correcto: I used to, NO *I use to).',
      fr: '"**Used to + infinitif**" décrit des habitudes ou états passés qui ne sont plus vrais : I used to play tennis every day (mais plus maintenant). She used to live in Paris (mais plus maintenant).\nNégatif : I didn\'t use to like coffee (note : "use to" sans -d après didn\'t). Questions : Did you use to smoke? Ne pas confondre avec deux structures similaires : "be used to + -ing" signifie "être habitué à" (I am used to waking up early = j\'y suis habitué), et "get used to + -ing" signifie "s\'habituer à" (I am getting used to the cold weather = je m\'adapte). Notez la différence : "I used to drive on the left" (habitude passée, plus vraie) vs "I am used to driving on the left" (j\'y suis habitué maintenant).\nErreur fréquente : écrire *"use to" dans les phrases affirmatives (correct : I used to, PAS *I use to).',
      de: '"**Used to + Infinitiv**" beschreibt vergangene Gewohnheiten oder Zustände, die nicht mehr zutreffen: I used to play tennis every day (aber jetzt nicht mehr). She used to live in Paris (aber jetzt nicht mehr).\nVerneinung: I didn\'t use to like coffee (beachte: "use to" ohne -d nach didn\'t).\nFragen: Did you use to smoke? Nicht verwechseln mit: "be used to + -ing" bedeutet "gewöhnt sein an" (I am used to waking up early = ich bin daran gewöhnt), und "get used to + -ing" bedeutet "sich gewöhnen an" (I am getting used to the cold weather = ich passe mich an). Beachte den Unterschied: "I used to drive on the left" (vergangene Gewohnheit, nicht mehr wahr) vs "I am used to driving on the left" (ich bin jetzt daran gewöhnt).\nHäufiger Fehler: *"use to" in positiven Sätzen schreiben (richtig: I used to, NICHT *I use to).',
    },
    examples: [
      {
        sentence: 'I used to play tennis every day.',
        translation: { en: 'I used to play tennis every day.', es: 'Solía jugar al tenis todos los días.', fr: 'J\'avais l\'habitude de jouer au tennis tous les jours.', de: 'Ich habe früher jeden Tag Tennis gespielt.' },
      },
      {
        sentence: 'She didn\'t use to like coffee.',
        translation: { en: 'She didn\'t use to like coffee.', es: 'A ella no le gustaba el café antes.', fr: 'Elle n\'aimait pas le café avant.', de: 'Sie mochte früher keinen Kaffee.' },
      },
      {
        sentence: 'I am used to waking up early.',
        translation: { en: 'I am used to waking up early.', es: 'Estoy acostumbrado a levantarme temprano.', fr: 'J\'ai l\'habitude de me lever tôt.', de: 'Ich bin es gewohnt, früh aufzustehen.' },
      },
    ],
  },

  en_a2_10: {
    rule: {
      en: '**"There is/are"** introduces the existence of something:\n• **There is + singular:** "There is a cat on the table."\n• **There are + plural:** "There are many people here."\n• **Negative:** "There isn\'t any milk." / "There aren\'t any chairs."\n• **Question:** "Is there a bank nearby?" / "Are there any shops?"\n• **Past:** "There was a party." / "There were many guests."\n• **Future:** "There will be a meeting tomorrow."\n• **Present perfect:** "There has been an accident." / "There have been many changes."\n**There is vs. It is:** "There is a problem" (existence) vs. "It is cold" (description). NEVER *"It has a problem."\n**Agreement:** First noun determines verb: "There is a book and two pens" (book = singular → is).\n**For German speakers:** "Es gibt" literally translates as "it gives" — NEVER say *"It gives a cat on the table." Use "there is/are."',
      es: '**"There is/are"** introduce la existencia de algo:\n• **There is + singular:** "There is a cat on the table."\n• **There are + plural:** "There are many people here."\n• **Negativo:** "There isn\'t any milk."\n• **Pregunta:** "Is there a bank nearby?"\n• **Pasado:** "There was/were."\n• **Futuro:** "There will be."\n**There is vs. It is:** "There is a problem" (existencia) vs. "It is cold" (descripción).\n**Para hispanohablantes:** "Hay" = "There is/are" pero en inglés hay concordancia de número.',
      fr: '**« There is/are »** introduit l\'existence de quelque chose :\n• **There is + singulier :** « There is a cat on the table. »\n• **There are + pluriel :** « There are many people here. »\n• **Négatif :** « There isn\'t any milk. »\n• **Question :** « Is there a bank nearby? »\n• **Passé :** « There was/were. »\n**There is vs. It is :** « There is a problem » (existence) vs. « It is cold » (description).\n**Pour francophones :** « il y a » ne change pas pour singulier/pluriel, mais « there is/are » OUI.',
      de: '**„There is/are"** führt die Existenz von etwas ein:\n• **There is + Singular:** „There is a cat on the table."\n• **There are + Plural:** „There are many people here."\n• **Negativ:** „There isn\'t any milk." / „There aren\'t any chairs."\n• **Frage:** „Is there a bank nearby?" / „Are there any shops?"\n• **Vergangenheit:** „There was a party." / „There were many guests."\n• **Futur:** „There will be a meeting tomorrow."\n• **Present Perfect:** „There has been an accident." / „There have been many changes."\n**There is vs. It is:** „There is a problem" (Existenz) vs. „It is cold" (Beschreibung). NIE *„It has a problem."\n**Übereinstimmung:** Erstes Nomen bestimmt das Verb: „There is a book and two pens" (book = Singular → is).\n**Für Deutsche:** „Es gibt" heißt wörtlich „it gives" — sage NIE *„It gives a cat on the table." Verwende „there is/are."',
    },
    examples: [
      {
        sentence: 'There are three parks in our neighbourhood.',
        translation: { en: 'There are three parks in our neighbourhood.', es: 'Hay tres parques en nuestro barrio.', fr: 'Il y a trois parcs dans notre quartier.', de: 'Es gibt drei Parks in unserer Nachbarschaft.' },
      },
      {
        sentence: 'Is there a pharmacy near here?',
        translation: { en: 'Is there a pharmacy near here?', es: '¿Hay una farmacia cerca de aquí?', fr: 'Est-ce qu\'il y a une pharmacie près d\'ici ?', de: 'Gibt es hier in der Nähe eine Apotheke?' },
      },
      {
        sentence: 'There will be a lot of people at the concert.',
        translation: { en: 'There will be a lot of people at the concert.', es: 'Habrá mucha gente en el concierto.', fr: 'Il y aura beaucoup de monde au concert.', de: 'Es wird viele Leute beim Konzert geben.' },
      },
    ],
  },

  // ─── B1 ───────────────────────────────────────────────────────────────

  en_b1_01: {
    rule: {
      en: 'The **present perfect** is formed with have/has + past participle (3rd column of irregular verb tables). It connects a past action or experience to the present moment.\nThree main uses: (1) Life experience up to now — I have visited Paris (at some point in my life, unspecified when). (2) Unfinished time periods — I have eaten three apples today (today is not over). (3) Recent past with present relevance — She has just left (she left moments ago and is not here now).\nKey signal words: ever, never, already, yet, just, recently, so far, this week/month/year. Use "for" with duration (for ten years) and "since" with a starting point (since 2015).\nCommon mistake: using **present perfect** with a specific past time (*I have gone yesterday — correct: I went yesterday).',
      es: 'El **present perfect** se forma con have/has + participio pasado (3.ª columna de las tablas de verbos irregulares). Conecta una acción o experiencia pasada con el momento presente.\nTres usos principales: (1) Experiencia vital hasta ahora — I have visited Paris (en algún momento de mi vida, sin especificar cuándo). (2) Períodos de tiempo no terminados — I have eaten three apples today (hoy no ha terminado). (3) Pasado reciente con relevancia presente — She has just left (se fue hace momentos y no está aquí).\nIndicadores clave: ever, never, already, yet, just, recently, so far, this week/month/year. Se usa "for" con duración (for ten years) y "since" con punto de inicio (since 2015).\nError frecuente: usar **present perfect** con un tiempo pasado específico (*I have gone yesterday — correcto: I went yesterday).',
      fr: 'Le **present perfect** se forme avec have/has + participe passé (3e colonne des tableaux de verbes irréguliers). Il relie une action ou expérience passée au moment présent. Trois utilisations principales : (1) Expérience de vie jusqu\'à maintenant — I have visited Paris (à un moment de ma vie, sans préciser quand). (2) Périodes de temps non terminées — I have eaten three apples today (aujourd\'hui n\'est pas fini). (3) Passé récent avec pertinence présente — She has just left (elle vient de partir).\nMots-clés : ever, never, already, yet, just, recently, so far, this week/month/year. On utilise "for" avec une durée (for ten years) et "since" avec un point de départ (since 2015).\nErreur fréquente : utiliser le **present perfect** avec un temps passé spécifique (*I have gone yesterday — correct : I went yesterday).',
      de: 'Das **Present Perfect** wird mit have/has + Partizip Perfekt (3. Spalte der unregelmäßigen Verbtabellen) gebildet. Es verbindet eine vergangene Handlung oder Erfahrung mit dem gegenwärtigen Moment. Drei Hauptverwendungen: (1) Lebenserfahrung bis jetzt — I have visited Paris (irgendwann in meinem Leben, ohne Angabe wann). (2) Nicht abgeschlossene Zeiträume — I have eaten three apples today (heute ist noch nicht vorbei). (3) Kürzliche Vergangenheit mit Gegenwartsrelevanz — She has just left (sie ist gerade gegangen und nicht hier).\nSignalwörter: ever, never, already, yet, just, recently, so far, this week/month/year. "For" mit Dauer (for ten years), "since" mit Startpunkt (since 2015).\nHäufiger Fehler: **Present Perfect** mit bestimmter Zeitangabe verwenden (*I have gone yesterday — richtig: I went yesterday).',
    },
    examples: [
      {
        sentence: 'I have never been to Japan.',
        translation: { en: 'I have never been to Japan.', es: 'Nunca he estado en Japón.', fr: 'Je ne suis jamais allé(e) au Japon.', de: 'Ich war noch nie in Japan.' },
      },
      {
        sentence: 'She has just finished her homework.',
        translation: { en: 'She has just finished her homework.', es: 'Ella acaba de terminar su tarea.', fr: 'Elle vient de finir ses devoirs.', de: 'Sie hat gerade ihre Hausaufgaben beendet.' },
      },
      {
        sentence: 'We have lived here for ten years.',
        translation: { en: 'We have lived here for ten years.', es: 'Hemos vivido aquí durante diez años.', fr: 'Nous vivons ici depuis dix ans.', de: 'Wir leben seit zehn Jahren hier.' },
      },
    ],
  },

  en_b1_02: {
    rule: {
      en: 'Present perfect vs **past simple**: use **present perfect** when the TIME is not specified or not important — the focus is on the experience or result (I have seen that film — experience). Use **past simple** when a specific TIME is given (I saw that film yesterday — specific time).\nKey markers that require **present perfect**: already, yet, just, ever, never, recently, so far, today (if today is not over).\nKey markers that require **past simple**: yesterday, last week/month/year, in 2020, ago, when I was young, at 5 pm.\nCompare: "Have you ever been to Paris?" (experience — any time in your life) vs "Did you go to Paris last summer?" (specific time). "I have lost my keys" (result: I can\'t find them now) vs "I lost my keys yesterday" (specific time).\nCommon mistake: using **present perfect** with "ago" (*I have arrived two hours ago — correct: I arrived two hours ago).',
      es: 'Present perfect vs **pasado simple**: se usa **present perfect** cuando el TIEMPO no se especifica o no importa — el enfoque está en la experiencia o resultado (I have seen that film — experiencia). Se usa **pasado simple** cuando se da un TIEMPO específico (I saw that film yesterday — tiempo específico).\nMarcadores que requieren **present perfect**: already, yet, just, ever, never, recently, so far, today (si hoy no ha terminado).\nMarcadores que requieren **pasado simple**: yesterday, last week/month/year, in 2020, ago, when I was young, at 5 pm.\nCompara: "Have you ever been to Paris?" (experiencia — cualquier momento) vs "Did you go to Paris last summer?" (tiempo específico). "I have lost my keys" (resultado: no las encuentro ahora) vs "I lost my keys yesterday" (tiempo específico).\nError frecuente: usar **present perfect** con "ago" (*I have arrived two hours ago — correcto: I arrived two hours ago).',
      fr: 'Present perfect vs **passé simple** : on utilise le **present perfect** quand le TEMPS n\'est pas spécifié ou n\'est pas important — l\'accent est sur l\'expérience ou le résultat (I have seen that film — expérience). On utilise le **passé simple** quand un TEMPS spécifique est donné (I saw that film yesterday — temps spécifique). Marqueurs exigeant le **present perfect** : already, yet, just, ever, never, recently, so far, today (si aujourd\'hui n\'est pas fini). Marqueurs exigeant le **passé simple** : yesterday, last week/month/year, in 2020, ago, when I was young, at 5 pm.\nComparez : "Have you ever been to Paris?" (expérience — n\'importe quand) vs "Did you go to Paris last summer?" (temps spécifique).\nErreur fréquente : utiliser le **present perfect** avec "ago" (*I have arrived two hours ago — correct : I arrived two hours ago).',
      de: '**Present Perfect** vs **Simple Past**: **Present Perfect** wenn die ZEIT nicht angegeben oder unwichtig ist — Fokus auf Erfahrung oder Ergebnis (I have seen that film — Erfahrung). **Simple Past** wenn eine bestimmte ZEIT angegeben ist (I saw that film yesterday — bestimmte Zeit). Signalwörter für **Present Perfect**: already, yet, just, ever, never, recently, so far, today (wenn heute nicht vorbei ist). Signalwörter für **Simple Past**: yesterday, last week/month/year, in 2020, ago, when I was young, at 5 pm.\nVergleiche: "Have you ever been to Paris?" (Erfahrung — jederzeit im Leben) vs "Did you go to Paris last summer?" (bestimmte Zeit). "I have lost my keys" (Ergebnis: ich finde sie jetzt nicht) vs "I lost my keys yesterday" (bestimmte Zeit).\nHäufiger Fehler: **Present Perfect** mit "ago" verwenden (*I have arrived two hours ago — richtig: I arrived two hours ago).',
    },
    examples: [
      {
        sentence: 'Have you ever tried sushi? — Yes, I tried it last year.',
        translation: { en: 'Have you ever tried sushi? — Yes, I tried it last year.', es: '¿Has probado alguna vez el sushi? — Sí, lo probé el año pasado.', fr: 'As-tu déjà goûté des sushis ? — Oui, j\'en ai goûté l\'année dernière.', de: 'Hast du jemals Sushi probiert? — Ja, ich habe es letztes Jahr probiert.' },
      },
      {
        sentence: 'I have already seen that movie.',
        translation: { en: 'I have already seen that movie.', es: 'Ya he visto esa película.', fr: 'J\'ai déjà vu ce film.', de: 'Ich habe diesen Film schon gesehen.' },
      },
      {
        sentence: 'I have lost my keys — I can\'t find them anywhere.',
        translation: { en: 'I have lost my keys — I can\'t find them anywhere.', es: 'He perdido mis llaves — no las encuentro.', fr: 'J\'ai perdu mes clés — je ne les trouve nulle part.', de: 'Ich habe meine Schlüssel verloren — ich finde sie nirgends.' },
      },
    ],
  },

  en_b1_03: {
    rule: {
      en: 'Conditionals express cause and effect. **First conditional** (real/likely future): If + **present simple**, will + base form — used for situations that are likely or possible: If it rains tomorrow, I will take an umbrella. If you study hard, you will pass the exam.\n**Second conditional** (unreal/hypothetical present or future): If + **past simple**, would + base form — used for unlikely or imaginary situations: If I won the lottery, I would travel the world. If I were you, I would accept the offer (note: "were" is used for all persons in formal English, though "was" is common in informal speech).\n**Zero conditional** (general truths): If + present, present — If you heat water to 100°C, it boils.\nCommon mistake: using "would" in the if-clause (*If I would win the lottery — correct: If I won the lottery).',
      es: 'Los condicionales expresan causa y efecto. **Primer condicional** (futuro real/probable): If + **presente simple**, will + forma base — para situaciones probables o posibles: If it rains tomorrow, I will take an umbrella. If you study hard, you will pass the exam.\n**Segundo condicional** (presente o futuro irreal/hipotético): If + **pasado simple**, would + forma base — para situaciones improbables o imaginarias: If I won the lottery, I would travel the world. If I were you, I would accept the offer (nota: "were" se usa para todas las personas en inglés formal).\n**Condicional cero** (verdades generales): If + presente, presente — If you heat water to 100°C, it boils.\nError frecuente: usar "would" en la cláusula con if (*If I would win the lottery — correcto: If I won the lottery).',
      fr: 'Les conditionnels expriment la cause et l\'effet. **Premier conditionnel** (futur réel/probable) : If + **présent simple**, will + forme de base — pour les situations probables : If it rains tomorrow, I will take an umbrella. Deuxième conditionnel (présent ou futur irréel/hypothétique) : If + **passé simple**, would + forme de base — pour les situations improbables ou imaginaires : If I won the lottery, I would travel the world. If I were you, I would accept the offer (note : "were" s\'utilise pour toutes les personnes en anglais formel). **Conditionnel zéro** (vérités générales) : If + présent, présent — If you heat water to 100°C, it boils.\nErreur fréquente : utiliser "would" dans la proposition avec if (*If I would win the lottery — correct : If I won the lottery).',
      de: 'Konditionale drücken Ursache und Wirkung aus. **Erster Konditional** (reale/wahrscheinliche Zukunft): If + **Simple Present**, will + Grundform — für wahrscheinliche oder mögliche Situationen: If it rains tomorrow, I will take an umbrella.\n**Zweiter Konditional** (irreale/hypothetische Gegenwart oder Zukunft): If + **Simple Past**, would + Grundform — für unwahrscheinliche oder imaginäre Situationen: If I won the lottery, I would travel the world. If I were you, I would accept the offer (Hinweis: "were" wird im formellen Englisch für alle Personen verwendet).\n**Nullkonditional** (allgemeine Wahrheiten): If + Präsens, Präsens — If you heat water to 100°C, it boils.\nHäufiger Fehler: "would" im If-Satz verwenden (*If I would win the lottery — richtig: If I won the lottery).',
    },
    examples: [
      {
        sentence: 'If it rains, I will take an umbrella.',
        translation: { en: 'If it rains, I will take an umbrella.', es: 'Si llueve, llevaré un paraguas.', fr: 'S\'il pleut, je prendrai un parapluie.', de: 'Wenn es regnet, nehme ich einen Regenschirm mit.' },
      },
      {
        sentence: 'If I won the lottery, I would travel the world.',
        translation: { en: 'If I won the lottery, I would travel the world.', es: 'Si ganara la lotería, viajaría por el mundo.', fr: 'Si je gagnais à la loterie, je voyagerais autour du monde.', de: 'Wenn ich im Lotto gewinnen würde, würde ich die Welt bereisen.' },
      },
      {
        sentence: 'If I were you, I would accept the offer.',
        translation: { en: 'If I were you, I would accept the offer.', es: 'Si fuera tú, aceptaría la oferta.', fr: 'Si j\'étais toi, j\'accepterais l\'offre.', de: 'Wenn ich du wäre, würde ich das Angebot annehmen.' },
      },
    ],
  },

  en_b1_04: {
    rule: {
      en: '**Modal verbs** express ability, permission, obligation, possibility, and advice. They are followed by the base form (no "to"), do not change for person (no -s), and form questions/negatives without do/does. **Can** (ability: I can swim; permission: Can I go?; possibility: It can be cold in winter). **Could** (past ability: I could swim when I was 5; polite requests: Could you help me?; possibility: It could rain). **May/Might** (possibility, with might being less certain: It may/might rain tomorrow; formal permission: May I come in?). **Must** (strong obligation: You must wear a seatbelt; logical deduction: She must be tired — she worked all day). **Should** (advice: You should see a doctor; expectation: The bus should arrive soon). **Have to** (external obligation: I have to work tomorrow — differs from must in that must implies personal or internal obligation).\nCommon mistake: adding "to" after modals (*I can to swim — correct: I can swim).',
      es: 'Los **verbos modales** expresan habilidad, permiso, obligación, posibilidad y consejo. Van seguidos de la forma base (sin "to"), no cambian según la persona (sin -s) y forman preguntas/negaciones sin do/does. **Can** (habilidad: I can swim; permiso: Can I go?; posibilidad: It can be cold in winter). **Could** (habilidad pasada: I could swim when I was 5; peticiones corteses: Could you help me?; posibilidad: It could rain). May/Might (posibilidad, might siendo menos cierto: It may/might rain tomorrow; permiso formal: May I come in?). **Must** (obligación fuerte: You must wear a seatbelt; deducción lógica: She must be tired). **Should** (consejo: You should see a doctor; expectativa: The bus should arrive soon). **Have to** (obligación externa: I have to work tomorrow — a diferencia de must que implica obligación personal).\nError frecuente: añadir "to" tras modales (*I can to swim — correcto: I can swim).',
      fr: 'Les **verbes modaux** expriment la capacité, la permission, l\'obligation, la possibilité et le conseil. Ils sont suivis de la forme de base (sans "to"), ne changent pas selon la personne (pas de -s) et forment questions/négations sans do/does. **Can** (capacité : I can swim ; permission : Can I go? ; possibilité : It can be cold in winter). **Could** (capacité passée : I could swim when I was 5 ; demandes polies : Could you help me? ; possibilité : It could rain). **May/Might** (possibilité, might étant moins certain : It may/might rain tomorrow ; permission formelle : May I come in?). **Must** (obligation forte : You must wear a seatbelt ; déduction logique : She must be tired). **Should** (conseil : You should see a doctor ; attente : The bus should arrive soon). **Have to** (obligation externe : I have to work tomorrow — diffère de must qui implique une obligation personnelle).\nErreur fréquente : ajouter "to" après les modaux (*I can to swim — correct : I can swim).',
      de: '**Modalverben** drücken Fähigkeit, Erlaubnis, Verpflichtung, Möglichkeit und Rat aus. Sie werden von der Grundform gefolgt (kein "to"), ändern sich nicht nach Person (kein -s) und bilden Fragen/Verneinungen ohne do/does. **Can** (Fähigkeit: I can swim; Erlaubnis: Can I go?; Möglichkeit: It can be cold in winter). **Could** (vergangene Fähigkeit: I could swim when I was 5; höfliche Bitten: Could you help me?; Möglichkeit: It could rain). **May/Might** (Möglichkeit, might weniger sicher: It may/might rain tomorrow; formelle Erlaubnis: May I come in?). **Must** (starke Verpflichtung: You must wear a seatbelt; logische Schlussfolgerung: She must be tired). **Should** (Rat: You should see a doctor; Erwartung: The bus should arrive soon). **Have to** (externe Verpflichtung: I have to work tomorrow — unterscheidet sich von must, das persönliche Verpflichtung impliziert).\nHäufiger Fehler: "to" nach **Modalverben** hinzufügen (*I can to swim — richtig: I can swim).',
    },
    examples: [
      {
        sentence: 'You must wear a seatbelt in the car.',
        translation: { en: 'You must wear a seatbelt in the car.', es: 'Debes llevar cinturón de seguridad en el coche.', fr: 'Tu dois porter la ceinture de sécurité en voiture.', de: 'Du musst im Auto einen Sicherheitsgurt tragen.' },
      },
      {
        sentence: 'She can speak three languages.',
        translation: { en: 'She can speak three languages.', es: 'Ella puede hablar tres idiomas.', fr: 'Elle peut parler trois langues.', de: 'Sie kann drei Sprachen sprechen.' },
      },
      {
        sentence: 'You should see a doctor.',
        translation: { en: 'You should see a doctor.', es: 'Deberías ir al médico.', fr: 'Tu devrais voir un médecin.', de: 'Du solltest einen Arzt aufsuchen.' },
      },
    ],
  },

  en_b1_05: {
    rule: {
      en: 'The **passive voice** shifts focus from WHO does the action to WHAT receives it. It is formed with be + past participle. Present simple passive: is/are + pp (English is spoken worldwide). Past simple passive: was/were + pp (The house was built in 1990). Present continuous passive: is/are being + pp (The road is being repaired). Present perfect passive: has/have been + pp (The report has been finished).\nThe agent (who does the action) is introduced with "by" and is often omitted when unknown or unimportant: The window was broken (by someone unknown).\nUse passive when: the actor is unknown, unimportant, or obvious; you want to emphasize the action or result; in formal/scientific writing.\nNot all verbs can be passive — only transitive verbs (with a direct object).\nCommon mistake: using passive with intransitive verbs (*He was died — correct: He died).',
      es: 'La **voz pasiva** cambia el enfoque de QUIÉN hace la acción a QUÉ la recibe. Se forma con be + participio pasado. **Presente simple** pasivo: is/are + pp (English is spoken worldwide). **Pasado simple** pasivo: was/were + pp (The house was built in 1990). **Presente continuo** pasivo: is/are being + pp (The road is being repaired). Presente perfecto pasivo: has/have been + pp (The report has been finished).\nEl agente se introduce con "by" y a menudo se omite cuando es desconocido o poco importante: The window was broken.\nSe usa pasiva cuando: el actor es desconocido, poco importante u obvio; se quiere enfatizar la acción o resultado; en escritura formal/científica.\nNo todos los verbos pueden ser pasivos — solo los transitivos.\nError frecuente: usar pasiva con verbos intransitivos (*He was died — correcto: He died).',
      fr: 'La **voix passive** déplace l\'accent de QUI fait l\'action à CE QUI la reçoit. Elle se forme avec be + participe passé. **Présent simple** passif : is/are + pp (English is spoken worldwide). **Passé simple** passif : was/were + pp (The house was built in 1990). **Présent continu** passif : is/are being + pp (The road is being repaired). Present perfect passif : has/have been + pp (The report has been finished). L\'agent est introduit par "by" et est souvent omis quand il est inconnu ou sans importance : The window was broken. On utilise le passif quand : l\'acteur est inconnu, sans importance ou évident ; on veut mettre l\'accent sur l\'action ou le résultat ; en écriture formelle/scientifique. Tous les verbes ne peuvent pas être passifs — seulement les transitifs.\nErreur fréquente : utiliser le passif avec des verbes intransitifs (*He was died — correct : He died).',
      de: 'Das Passiv verschiebt den Fokus von WER die Handlung ausführt zu WAS sie empfängt. Es wird mit be + Partizip Perfekt gebildet. **Simple Present** Passiv: is/are + pp (English is spoken worldwide). **Simple Past** Passiv: was/were + pp (The house was built in 1990). **Present Continuous** Passiv: is/are being + pp (The road is being repaired). **Present Perfect** Passiv: has/have been + pp (The report has been finished). Der Handelnde wird mit "by" eingeführt und oft weggelassen, wenn unbekannt oder unwichtig: The window was broken. Passiv wird verwendet wenn: der Handelnde unbekannt, unwichtig oder offensichtlich ist; die Handlung oder das Ergebnis betont werden soll; in formeller/wissenschaftlicher Sprache. Nicht alle Verben können im Passiv stehen — nur transitive.\nHäufiger Fehler: Passiv bei intransitiven Verben verwenden (*He was died — richtig: He died).',
    },
    examples: [
      {
        sentence: 'The house was built in 1990.',
        translation: { en: 'The house was built in 1990.', es: 'La casa fue construida en 1990.', fr: 'La maison a été construite en 1990.', de: 'Das Haus wurde 1990 gebaut.' },
      },
      {
        sentence: 'English is spoken all over the world.',
        translation: { en: 'English is spoken all over the world.', es: 'El inglés se habla en todo el mundo.', fr: 'L\'anglais est parlé dans le monde entier.', de: 'Englisch wird auf der ganzen Welt gesprochen.' },
      },
      {
        sentence: 'The road is being repaired right now.',
        translation: { en: 'The road is being repaired right now.', es: 'La carretera está siendo reparada ahora mismo.', fr: 'La route est en train d\'être réparée.', de: 'Die Straße wird gerade repariert.' },
      },
    ],
  },

  en_b1_06: {
    rule: {
      en: '**Relative clauses** add information about a noun using relative pronouns: "who" for people (The woman who lives next door), "which" for things (The book which I bought), "that" for both people and things (The man that called / The book that I read), "whose" for possession (The student whose essay won), "where" for places (The city where I was born), "when" for times (The day when we met). **Defining **relative clauses**** identify which person/thing we mean — they are essential and use no commas: The woman who lives next door is a doctor.\n**Non-defining **relative clauses**** add extra, non-essential information and MUST use commas: My sister, who lives in London, is visiting us. "That" CANNOT be used in non-defining clauses (*My sister, that lives in London — correct: who lives in London).\nIn defining clauses, the pronoun can be omitted when it is the object: The book (that/which) I read was great.\nCommon mistake: omitting the pronoun when it is the subject (*The woman lives next door is a doctor — wrong).',
      es: 'Las cláusulas relativas añaden información sobre un sustantivo usando pronombres relativos: "who" para personas, "which" para cosas, "that" para ambos, "whose" para posesión, "where" para lugares, "when" para tiempos. Las definitorias identifican qué persona/cosa — son esenciales y no llevan comas: The woman who lives next door is a doctor.\nLas no definitorias añaden información extra no esencial y DEBEN llevar comas: My sister, who lives in London, is visiting us. "That" NO puede usarse en cláusulas no definitorias (*My sister, that lives in London — correcto: who lives in London).\nEn las definitorias, el pronombre puede omitirse cuando es objeto: The book (that/which) I read was great.\nError frecuente: omitir el pronombre cuando es sujeto (*The woman lives next door is a doctor — incorrecto).',
      fr: 'Les propositions relatives ajoutent des informations sur un nom à l\'aide de pronoms relatifs : "who" pour les personnes, "which" pour les choses, "that" pour les deux, "whose" pour la possession, "where" pour les lieux, "when" pour les moments. Les définissantes identifient quelle personne/chose — elles sont essentielles et sans virgules : The woman who lives next door is a doctor. Les non définissantes ajoutent des informations supplémentaires non essentielles et DOIVENT avoir des virgules : My sister, who lives in London, is visiting us. "That" NE PEUT PAS être utilisé dans les non définissantes (*My sister, that lives in London — correct : who lives in London). Dans les définissantes, le pronom peut être omis quand il est COD : The book (that/which) I read was great.\nErreur fréquente : omettre le pronom quand il est sujet (*The woman lives next door is a doctor — incorrect).',
      de: '**Relativsätze** fügen Informationen über ein Nomen hinzu mithilfe von Relativpronomen: "who" für Personen, "which" für Dinge, "that" für beides, "whose" für Besitz, "where" für Orte, "when" für Zeiten. Bestimmende **Relativsätze** identifizieren welche Person/Sache — sie sind wesentlich und ohne Kommas: The woman who lives next door is a doctor.\nNicht-bestimmende **Relativsätze** fügen zusätzliche, nicht-wesentliche Information hinzu und MÜSSEN Kommas haben: My sister, who lives in London, is visiting us. "That" kann NICHT in nicht-bestimmenden Sätzen verwendet werden (*My sister, that lives in London — richtig: who lives in London). In bestimmenden Sätzen kann das Pronomen weggelassen werden, wenn es Objekt ist: The book (that/which) I read was great.\nHäufiger Fehler: das Pronomen weglassen, wenn es Subjekt ist (*The woman lives next door is a doctor — falsch).',
    },
    examples: [
      {
        sentence: 'The woman who lives next door is a doctor.',
        translation: { en: 'The woman who lives next door is a doctor.', es: 'La mujer que vive al lado es médica.', fr: 'La femme qui habite à côté est médecin.', de: 'Die Frau, die nebenan wohnt, ist Ärztin.' },
      },
      {
        sentence: 'This is the book that I was telling you about.',
        translation: { en: 'This is the book that I was telling you about.', es: 'Este es el libro del que te hablaba.', fr: 'C\'est le livre dont je te parlais.', de: 'Das ist das Buch, von dem ich dir erzählt habe.' },
      },
      {
        sentence: 'My sister, who lives in London, is visiting us.',
        translation: { en: 'My sister, who lives in London, is visiting us.', es: 'Mi hermana, que vive en Londres, nos visita.', fr: 'Ma sœur, qui habite à Londres, nous rend visite.', de: 'Meine Schwester, die in London lebt, besucht uns.' },
      },
    ],
  },

  en_b1_07: {
    rule: {
      en: 'Some verbs are followed by a gerund (-ing form): enjoy, avoid, finish, mind, suggest, consider, practise, deny, imagine, risk, keep, miss.\nOthers are followed by an infinitive (to + verb): want, decide, hope, plan, agree, refuse, learn, promise, offer, expect, manage, pretend.\nSome verbs accept both but with a CHANGE IN MEANING: stop doing (cease the action — He stopped smoking = He quit) vs stop to do (pause in order to — He stopped to smoke = He paused for a cigarette). Remember doing (recall a past event — I remember meeting her) vs remember to do (don\'t forget — Remember to call your mother). Try doing (experiment — Try adding salt) vs try to do (attempt — I tried to open the door). Forget doing (forget about a past event) vs forget to do (neglect to do).\nCommon mistake: using the wrong form (*I enjoy to read — correct: I enjoy reading. *I want reading — correct: I want to read).',
      es: 'Algunos verbos van seguidos de gerundio (-ing): enjoy, avoid, finish, mind, suggest, consider, practise, deny, imagine, risk, keep, miss.\nOtros de infinitivo (to + verbo): want, decide, hope, plan, agree, refuse, learn, promise, offer, expect, manage, pretend.\nAlgunos aceptan ambos con CAMBIO DE SIGNIFICADO: stop doing (cesar — He stopped smoking = dejó de fumar) vs stop to do (detenerse para — He stopped to smoke = se detuvo para fumar). Remember doing (recordar algo pasado — I remember meeting her) vs remember to do (no olvidar — Remember to call your mother). Try doing (experimentar — Try adding salt) vs try to do (intentar — I tried to open the door).\nError frecuente: usar la forma incorrecta (*I enjoy to read — correcto: I enjoy reading. *I want reading — correcto: I want to read).',
      fr: 'Certains verbes sont suivis du gérondif (-ing) : enjoy, avoid, finish, mind, suggest, consider, practise, deny, imagine, risk, keep, miss. D\'autres de l\'infinitif (to + verbe) : want, decide, hope, plan, agree, refuse, learn, promise, offer, expect, manage, pretend.\nCertains acceptent les deux avec un CHANGEMENT DE SENS : stop doing (cesser — He stopped smoking = il a arrêté de fumer) vs stop to do (s\'arrêter pour — He stopped to smoke = il s\'est arrêté pour fumer). Remember doing (se rappeler — I remember meeting her) vs remember to do (ne pas oublier — Remember to call your mother). Try doing (expérimenter — Try adding salt) vs try to do (tenter — I tried to open the door).\nErreur fréquente : utiliser la mauvaise forme (*I enjoy to read — correct : I enjoy reading. *I want reading — correct : I want to read).',
      de: 'Manche Verben werden vom Gerundium (-ing) gefolgt: enjoy, avoid, finish, mind, suggest, consider, practise, deny, imagine, risk, keep, miss. Andere vom Infinitiv (to + Verb): want, decide, hope, plan, agree, refuse, learn, promise, offer, expect, manage, pretend.\nManche akzeptieren beides mit BEDEUTUNGSUNTERSCHIED: stop doing (aufhören — He stopped smoking = er hörte auf zu rauchen) vs stop to do (anhalten um zu — He stopped to smoke = er hielt an, um zu rauchen). Remember doing (sich erinnern — I remember meeting her) vs remember to do (nicht vergessen — Remember to call your mother). Try doing (ausprobieren — Try adding salt) vs try to do (versuchen — I tried to open the door).\nHäufiger Fehler: die falsche Form verwenden (*I enjoy to read — richtig: I enjoy reading. *I want reading — richtig: I want to read).',
    },
    examples: [
      {
        sentence: 'I enjoy reading before bed.',
        translation: { en: 'I enjoy reading before bed.', es: 'Disfruto leyendo antes de dormir.', fr: 'J\'aime lire avant de me coucher.', de: 'Ich lese gerne vor dem Schlafen.' },
      },
      {
        sentence: 'She decided to study medicine.',
        translation: { en: 'She decided to study medicine.', es: 'Ella decidió estudiar medicina.', fr: 'Elle a décidé d\'étudier la médecine.', de: 'Sie hat sich entschieden, Medizin zu studieren.' },
      },
      {
        sentence: 'He stopped smoking last year.',
        translation: { en: 'He stopped smoking last year.', es: 'Él dejó de fumar el año pasado.', fr: 'Il a arrêté de fumer l\'année dernière.', de: 'Er hat letztes Jahr aufgehört zu rauchen.' },
      },
    ],
  },

  en_b1_08: {
    rule: {
      en: 'B1 tense review — choosing the right tense depends on understanding time relationships and signal words. Present simple: habits and facts (I work every day). Present continuous: now, temporary (I am working today). Past simple: completed, specific time (I worked yesterday). Past continuous: background/interrupted (I was working when...). Present perfect: experience/result/unfinished time (I have worked here for 5 years). Will: spontaneous decisions, predictions (I will work harder). Going to: pre-planned intentions, evidence-based predictions (I am going to work abroad next year). "For" measures duration (for three years), "since" marks a starting point (since 2020), "ago" marks distance from now (two years ago — always with **past simple**). Combine tenses naturally: "I have lived here since 2015 (**present perfect** — started in the past, still true), and I am still enjoying it (**present continuous** — current feeling)." Common mistake: mixing incompatible tense + time marker (*I have seen him yesterday — correct: I saw him yesterday).',
      es: 'Repaso de tiempos B1 — elegir el tiempo correcto depende de entender las relaciones temporales y los indicadores. **Presente simple**: hábitos y hechos (I work every day). **Presente continuo**: ahora, temporal (I am working today). **Pasado simple**: completado, tiempo específico (I worked yesterday). **Pasado continuo**: fondo/interrumpido (I was working when...). Present perfect: experiencia/resultado/tiempo no terminado (I have worked here for 5 years). Will: decisiones espontáneas, predicciones (I will work harder). Going to: intenciones planificadas, predicciones con evidencia (I am going to work abroad next year). "For" mide duración (for three years), "since" marca punto de inicio (since 2020), "ago" marca distancia desde ahora (two years ago — siempre con **pasado simple**).\nError frecuente: mezclar tiempo + indicador incompatibles (*I have seen him yesterday — correcto: I saw him yesterday).',
      fr: 'Révision des temps B1 — choisir le bon temps dépend de la compréhension des relations temporelles et des marqueurs. **Présent simple** : habitudes et faits (I work every day). **Présent continu** : maintenant, temporaire (I am working today). **Passé simple** : achevé, temps spécifique (I worked yesterday). **Passé continu** : arrière-plan/interrompu (I was working when...). Present perfect : expérience/résultat/temps inachevé (I have worked here for 5 years). Will : décisions spontanées, prédictions (I will work harder). Going to : intentions planifiées, prédictions basées sur des preuves (I am going to work abroad next year). "For" mesure la durée (for three years), "since" marque un point de départ (since 2020), "ago" marque la distance depuis maintenant (two years ago — toujours avec le **passé simple**).\nErreur fréquente : mélanger temps + marqueur incompatibles (*I have seen him yesterday — correct : I saw him yesterday).',
      de: 'B1-Zeitenwiederholung — die richtige Zeitwahl hängt vom Verständnis der Zeitbeziehungen und Signalwörter ab. **Simple Present**: Gewohnheiten und Fakten (I work every day). **Present Continuous**: jetzt, vorübergehend (I am working today). **Simple Past**: abgeschlossen, bestimmte Zeit (I worked yesterday). **Past Continuous**: Hintergrund/unterbrochen (I was working when...). **Present Perfect**: Erfahrung/Ergebnis/unabgeschlossene Zeit (I have worked here for 5 years). Will: spontane Entscheidungen, Vorhersagen (I will work harder). Going to: geplante Absichten, evidenzbasierte Vorhersagen (I am going to work abroad next year). "For" misst Dauer (for three years), "since" markiert Startpunkt (since 2020), "ago" markiert Abstand von jetzt (two years ago — immer mit **Simple Past**).\nHäufiger Fehler: inkompatible Zeit + Zeitangabe mischen (*I have seen him yesterday — richtig: I saw him yesterday).',
    },
    examples: [
      {
        sentence: 'I have lived here since 2015, and I am still enjoying it.',
        translation: { en: 'I have lived here since 2015, and I am still enjoying it.', es: 'He vivido aquí desde 2015 y todavía lo disfruto.', fr: 'J\'habite ici depuis 2015 et j\'apprécie toujours.', de: 'Ich lebe seit 2015 hier und genieße es immer noch.' },
      },
      {
        sentence: 'Yesterday I went shopping, and tomorrow I will visit my parents.',
        translation: { en: 'Yesterday I went shopping, and tomorrow I will visit my parents.', es: 'Ayer fui de compras, y mañana visitaré a mis padres.', fr: 'Hier je suis allé(e) faire les courses, et demain je rendrai visite à mes parents.', de: 'Gestern war ich einkaufen, und morgen werde ich meine Eltern besuchen.' },
      },
      {
        sentence: 'She has been studying English for three years.',
        translation: { en: 'She has been studying English for three years.', es: 'Lleva estudiando inglés tres años.', fr: 'Elle étudie l\'anglais depuis trois ans.', de: 'Sie lernt seit drei Jahren Englisch.' },
      },
    ],
  },

  en_b1_09: {
    rule: {
      en: '**Ago, for, since** — three time words, three different uses:\n• **Ago** = past simple, counts BACK from now: "I moved here three years ago." Always AFTER the time expression.\n• **For** = duration (how long): "I have lived here for five years." Works with present perfect (ongoing) or past simple (completed).\n• **Since** = starting point (when it began): "I have been here since 2020." / "since Monday" / "since I was a child." Always present perfect.\n**Key rules:**\n→ ago + past simple: "I saw her two days ago." (NOT *"I have seen her two days ago.")\n→ for + present perfect: "I have known him for ten years." (ongoing)\n→ since + point in time: "She has worked here since January." (NOT *"since three months")\n**During vs. for:** "during" = within a period: "I fell asleep during the movie." "for" = length: "I slept for two hours."\n**For German speakers:** *"Since three years" is WRONG — "since" needs a point, not a duration. Use "for three years."',
      es: '**Ago, for, since** — tres palabras de tiempo, tres usos:\n• **Ago** = pasado simple, cuenta HACIA ATRÁS: "I moved here three years ago."\n• **For** = duración (cuánto tiempo): "I have lived here for five years."\n• **Since** = punto de inicio: "I have been here since 2020."\n**Reglas clave:**\n→ ago + past simple: "I saw her two days ago."\n→ for + present perfect: "I have known him for ten years."\n→ since + punto en el tiempo: "She has worked here since January."',
      fr: '**Ago, for, since** — trois mots temporels, trois emplois :\n• **Ago** = passé simple, compte EN ARRIÈRE : « I moved here three years ago. »\n• **For** = durée (combien de temps) : « I have lived here for five years. »\n• **Since** = point de départ : « I have been here since 2020. »\n**Règles clés :**\n→ ago + past simple : « I saw her two days ago. »\n→ for + present perfect : « I have known him for ten years. »\n→ since + moment précis : « She has worked here since January. »',
      de: '**Ago, for, since** — drei Zeitwörter, drei verschiedene Verwendungen:\n• **Ago** = Past Simple, zählt ZURÜCK von jetzt: „I moved here three years ago." (= vor drei Jahren). Steht immer NACH der Zeitangabe.\n• **For** = Dauer (wie lange): „I have lived here for five years." (= seit fünf Jahren). Funktioniert mit Present Perfect (andauernd) oder Past Simple (abgeschlossen).\n• **Since** = Startpunkt (wann es begann): „I have been here since 2020." / „since Monday" / „since I was a child." Immer Present Perfect.\n**Wichtige Regeln:**\n→ ago + Past Simple: „I saw her two days ago." (NICHT *„I have seen her two days ago.")\n→ for + Present Perfect: „I have known him for ten years." (andauernd)\n→ since + Zeitpunkt: „She has worked here since January." (NICHT *„since three months")\n**During vs. for:** „during" = innerhalb einer Zeitspanne: „I fell asleep during the movie." „for" = Länge: „I slept for two hours."\n**Für Deutsche:** *„Since three years" ist FALSCH — „since" braucht einen Zeitpunkt, keine Dauer. Verwende „for three years."',
    },
    examples: [
      {
        sentence: 'I graduated from university five years ago.',
        translation: { en: 'I graduated from university five years ago.', es: 'Me gradué de la universidad hace cinco años.', fr: 'J\'ai obtenu mon diplôme il y a cinq ans.', de: 'Ich habe vor fünf Jahren mein Studium abgeschlossen.' },
      },
      {
        sentence: 'We have been friends for over twenty years.',
        translation: { en: 'We have been friends for over twenty years.', es: 'Somos amigos desde hace más de veinte años.', fr: 'Nous sommes amis depuis plus de vingt ans.', de: 'Wir sind seit über zwanzig Jahren befreundet.' },
      },
      {
        sentence: 'She has lived in London since 2018.',
        translation: { en: 'She has lived in London since 2018.', es: 'Vive en Londres desde 2018.', fr: 'Elle habite à Londres depuis 2018.', de: 'Sie lebt seit 2018 in London.' },
      },
    ],
  },

  en_b1_10: {
    rule: {
      en: '**Present Perfect Continuous** (have/has been + -ing) expresses an action that started in the past and is STILL ongoing or has just stopped:\n• "I have been waiting for two hours." (still waiting)\n• "She has been crying." (just stopped — evidence visible)\n• "How long have you been learning English?" (ongoing)\n**Simple vs. Continuous for duration:**\n→ **Stative verbs** (know, love, have, see, hear, believe) use SIMPLE: "I have known him for 10 years." (NOT *"I have been knowing.")\n→ **Dynamic verbs** use CONTINUOUS: "I have been running for an hour."\n**Result vs. Duration:**\n→ Result (how many) = simple: "I have read three books this week."\n→ Duration (how long) = continuous: "I have been reading all day."\n**For German speakers:** German uses PRESENT tense for ongoing duration: "Ich lerne seit 3 Jahren Englisch." English requires Present Perfect Continuous: "I have been learning English for 3 years." Using present tense (*"I learn English since 3 years") is a very common error.',
      es: '**Present Perfect Continuous** (have/has been + -ing) expresa una acción que empezó en el pasado y SIGUE en curso:\n• "I have been waiting for two hours." (sigo esperando)\n• "How long have you been learning English?" (en curso)\n**Simple vs. Continuous:**\n→ **Verbos de estado** (know, love, have) usan SIMPLE: "I have known him for 10 years."\n→ **Verbos dinámicos** usan CONTINUOUS: "I have been running for an hour."\n**Para hispanohablantes:** "Llevo 3 años aprendiendo inglés" = "I have been learning English for 3 years."',
      fr: '**Present Perfect Continuous** (have/has been + -ing) exprime une action commencée dans le passé et TOUJOURS en cours :\n• « I have been waiting for two hours. » (j\'attends toujours)\n• « How long have you been learning English? » (en cours)\n**Simple vs. Continuous :**\n→ **Verbes d\'état** (know, love, have) utilisent SIMPLE : « I have known him for 10 years. »\n→ **Verbes d\'action** utilisent CONTINUOUS : « I have been running for an hour. »\n**Pour francophones :** « J\'apprends le français depuis 3 ans » = « I have been learning French for 3 years. » Le présent ne marche PAS en anglais.',
      de: '**Present Perfect Continuous** (have/has been + -ing) drückt eine Handlung aus, die in der Vergangenheit begann und NOCH andauert oder gerade aufgehört hat:\n• „I have been waiting for two hours." (warte immer noch)\n• „She has been crying." (hat gerade aufgehört — Spuren sichtbar)\n• „How long have you been learning English?" (andauernd)\n**Simple vs. Continuous für Dauer:**\n→ **Zustandsverben** (know, love, have, see, hear, believe) nutzen SIMPLE: „I have known him for 10 years." (NICHT *„I have been knowing.")\n→ **Dynamische Verben** nutzen CONTINUOUS: „I have been running for an hour."\n**Ergebnis vs. Dauer:**\n→ Ergebnis (wie viele) = Simple: „I have read three books this week."\n→ Dauer (wie lange) = Continuous: „I have been reading all day."\n**Kritisch für Deutsche:** Deutsch nutzt PRÄSENS für andauernde Dauer: „Ich lerne seit 3 Jahren Englisch." Englisch ERFORDERT Present Perfect Continuous: „I have been learning English for 3 years." Präsens verwenden (*„I learn English since 3 years") ist ein sehr häufiger Fehler.',
    },
    examples: [
      {
        sentence: 'I have been living in Berlin for three years.',
        translation: { en: 'I have been living in Berlin for three years.', es: 'Llevo tres años viviendo en Berlín.', fr: 'J\'habite à Berlin depuis trois ans.', de: 'Ich lebe seit drei Jahren in Berlin.' },
      },
      {
        sentence: 'How long have you been waiting?',
        translation: { en: 'How long have you been waiting?', es: '¿Cuánto tiempo llevas esperando?', fr: 'Depuis combien de temps attends-tu ?', de: 'Wie lange wartest du schon?' },
      },
      {
        sentence: 'She has been working here since January.',
        translation: { en: 'She has been working here since January.', es: 'Trabaja aquí desde enero.', fr: 'Elle travaille ici depuis janvier.', de: 'Sie arbeitet seit Januar hier.' },
      },
    ],
  },

  // ─── B2 ───────────────────────────────────────────────────────────────

  en_b2_01: {
    rule: {
      en: 'The **past perfect** (had + past participle) establishes the earlier of two past events — it\'s "the past before the past." When I arrived at the station, the train had already left (leaving happened BEFORE arriving). It is essential after "by the time" (By the time I got there, they had finished), "before" (She had never seen snow before she moved to Canada), and "after" (After I had eaten, I went for a walk). The **past perfect** is often used with "already," "just," "never," and "yet." In **reported speech**, **present perfect** becomes **past perfect**: "I have finished" → He said he had finished.\nWithout **past perfect**, two **past simple** verbs imply a sequence: "When I arrived, the train left" (the train left at the moment of arrival). With **past perfect**: "When I arrived, the train had left" (the train left before arrival).\nCommon mistake: using **past perfect** when there is only one past event (*I had gone to the cinema last night — correct: I went).',
      es: 'El **past perfect** (had + participio pasado) establece el más antiguo de dos eventos pasados — es "el pasado antes del pasado." When I arrived at the station, the train had already left (irse ocurrió ANTES de llegar). Es esencial tras "by the time" (By the time I got there, they had finished), "before" (She had never seen snow before she moved to Canada) y "after" (After I had eaten, I went for a walk). Se usa a menudo con "already," "just," "never" y "yet." En **discurso indirecto**, el **present perfect** se convierte en **past perfect**: "I have finished" → He said he had finished.\nSin **past perfect**, dos verbos en **pasado simple** implican secuencia: "When I arrived, the train left" (el tren se fue al momento de llegar). Con **past perfect**: "When I arrived, the train had left" (el tren se fue antes).\nError frecuente: usar **past perfect** con un solo evento pasado (*I had gone to the cinema last night — correcto: I went).',
      fr: 'Le **past perfect** (had + participe passé) établit le plus ancien de deux événements passés — c\'est "le passé avant le passé." When I arrived at the station, the train had already left (le départ a eu lieu AVANT l\'arrivée). Il est essentiel après "by the time" (By the time I got there, they had finished), "before" (She had never seen snow before she moved to Canada) et "after" (After I had eaten, I went for a walk). Il s\'utilise souvent avec "already," "just," "never" et "yet." En discours rapporté, le **present perfect** devient **past perfect** : "I have finished" → He said he had finished. Sans **past perfect**, deux verbes au **passé simple** impliquent une séquence : "When I arrived, the train left" (le train est parti au moment de l\'arrivée). Avec le **past perfect** : "When I arrived, the train had left" (le train était parti avant).\nErreur fréquente : utiliser le **past perfect** avec un seul événement passé (*I had gone to the cinema last night — correct : I went).',
      de: 'Das **Past Perfect** (had + Partizip Perfekt) legt das frühere von zwei vergangenen Ereignissen fest — es ist "die Vergangenheit vor der Vergangenheit." When I arrived at the station, the train had already left (das Abfahren geschah VOR dem Ankommen). Es ist wesentlich nach "by the time" (By the time I got there, they had finished), "before" (She had never seen snow before she moved to Canada) und "after" (After I had eaten, I went for a walk). Es wird oft mit "already," "just," "never" und "yet" verwendet.\nIn der **indirekten Rede** wird **Present Perfect** zu **Past Perfect**: "I have finished" → He said he had finished.\nOhne **Past Perfect** implizieren zwei Simple-Past-Verben eine Abfolge: "When I arrived, the train left" (der Zug fuhr im Moment der Ankunft). Mit **Past Perfect**: "When I arrived, the train had left" (der Zug war vorher abgefahren).\nHäufiger Fehler: **Past Perfect** bei nur einem vergangenen Ereignis verwenden (*I had gone to the cinema last night — richtig: I went).',
    },
    examples: [
      {
        sentence: 'When I arrived, the train had already left.',
        translation: { en: 'When I arrived, the train had already left.', es: 'Cuando llegué, el tren ya se había ido.', fr: 'Quand je suis arrivé(e), le train était déjà parti.', de: 'Als ich ankam, war der Zug schon abgefahren.' },
      },
      {
        sentence: 'She had never seen snow before she moved to Canada.',
        translation: { en: 'She had never seen snow before she moved to Canada.', es: 'Ella nunca había visto la nieve antes de mudarse a Canadá.', fr: 'Elle n\'avait jamais vu la neige avant de déménager au Canada.', de: 'Sie hatte noch nie Schnee gesehen, bevor sie nach Kanada zog.' },
      },
      {
        sentence: 'I had finished the report before the deadline.',
        translation: { en: 'I had finished the report before the deadline.', es: 'Había terminado el informe antes de la fecha límite.', fr: 'J\'avais terminé le rapport avant la date limite.', de: 'Ich hatte den Bericht vor der Frist fertiggestellt.' },
      },
    ],
  },

  en_b2_02: {
    rule: {
      en: 'The ******present perfect** continu**ous** (have/has been + verb-ing) emphasizes the DURATION or ONGOING NATURE of an action that started in the past and continues to now, or has just recently stopped with visible results.\nCompare: "I have read three books this month" (**present perfect** — focus on completed result: three books) vs "I have been reading all morning" (******present perfect** continu**ous** — focus on the duration: all morning, probably still reading or just stopped). Use "for" with duration (I have been waiting for two hours) and "since" with a starting point (She has been working here since January).\nVisible results: "You\'re out of breath — have you been running?" (evidence of recent activity). "Already," "yet," and "just" prefer **present perfect** simple.\nKey difference: **present perfect** = result/completion, ******present perfect** continu**ous** = duration/activity.\nCommon mistake: using ******present perfect** continu**ous** with **stative verbs** (*I have been knowing him for years — correct: I have known him for years).',
      es: 'El ******present perfect** continu**ous** (have/has been + verbo-ing) enfatiza la DURACIÓN o NATURALEZA CONTINUA de una acción que empezó en el pasado y continúa ahora, o acaba de detenerse con resultados visibles.\nCompara: "I have read three books this month" (**present perfect** — enfoque en resultado completado: tres libros) vs "I have been reading all morning" (******present perfect** continu**ous** — enfoque en duración: toda la mañana). Se usa "for" con duración (I have been waiting for two hours) y "since" con punto de inicio (She has been working here since January).\nResultados visibles: "You\'re out of breath — have you been running?" "Already," "yet" y "just" prefieren **present perfect** simple.\nDiferencia clave: **present perfect** = resultado/completitud, ******present perfect** continu**ous** = duración/actividad.\nError frecuente: usar ******present perfect** continu**ous** con **verbos de estado** (*I have been knowing him for years — correcto: I have known him for years).',
      fr: 'Le ****present perfect** continu** (have/has been + verbe-ing) met l\'accent sur la DURÉE ou la NATURE CONTINUE d\'une action commencée dans le passé et qui continue maintenant, ou vient juste de s\'arrêter avec des résultats visibles.\nComparez : "I have read three books this month" (**present perfect** — accent sur le résultat : trois livres) vs "I have been reading all morning" (****present perfect** continu** — accent sur la durée : toute la matinée). On utilise "for" avec une durée (I have been waiting for two hours) et "since" avec un point de départ (She has been working here since January). Résultats visibles : "You\'re out of breath — have you been running?" "Already," "yet" et "just" préfèrent le **present perfect** simple.\nDifférence clé : **present perfect** = résultat, ****present perfect** continu** = durée/activité.\nErreur fréquente : utiliser le ****present perfect** continu** avec des verbes d\'état (*I have been knowing him for years — correct : I have known him for years).',
      de: 'Das ****Present Perfect** Continuous** (have/has been + Verb-ing) betont die DAUER oder den LAUFENDEN CHARAKTER einer Handlung, die in der Vergangenheit begann und bis jetzt andauert, oder gerade erst aufgehört hat mit sichtbaren Ergebnissen.\nVergleiche: "I have read three books this month" (**Present Perfect** — Fokus auf Ergebnis: drei Bücher) vs "I have been reading all morning" (****Present Perfect** Continuous** — Fokus auf Dauer: den ganzen Morgen). "For" mit Dauer (I have been waiting for two hours), "since" mit Startpunkt (She has been working here since January). Sichtbare Ergebnisse: "You\'re out of breath — have you been running?" "Already," "yet" und "just" bevorzugen **Present Perfect** Simple.\nHauptunterschied: **Present Perfect** = Ergebnis/Abschluss, ****Present Perfect** Continuous** = Dauer/Aktivität.\nHäufiger Fehler: ****Present Perfect** Continuous** mit **Zustandsverben** verwenden (*I have been knowing him for years — richtig: I have known him for years).',
    },
    examples: [
      {
        sentence: 'I have been working here since January.',
        translation: { en: 'I have been working here since January.', es: 'He estado trabajando aquí desde enero.', fr: 'Je travaille ici depuis janvier.', de: 'Ich arbeite seit Januar hier.' },
      },
      {
        sentence: 'She has already finished the project.',
        translation: { en: 'She has already finished the project.', es: 'Ella ya ha terminado el proyecto.', fr: 'Elle a déjà terminé le projet.', de: 'Sie hat das Projekt schon fertiggestellt.' },
      },
      {
        sentence: 'Have you eaten yet?',
        translation: { en: 'Have you eaten yet?', es: '¿Has comido ya?', fr: 'As-tu déjà mangé ?', de: 'Hast du schon gegessen?' },
      },
    ],
  },

  en_b2_03: {
    rule: {
      en: '**Third conditional** (past unreal): If + **past perfect**, would have + past participle. It expresses hypothetical outcomes of events that did NOT happen: If I had studied harder, I would have passed the exam (but I didn\'t study hard, so I failed). If she had left earlier, she wouldn\'t have missed the train (but she left late). The contraction: I\'d have = I would have; she\'d have = she would have.\nCan also use could have/might have for less certain outcomes: If I had known, I might have acted differently.\n**Mixed conditionals** combine different time frames: If + **past perfect** (past condition), would + base form (present result): If she had taken the job, she would be living in New York now (she didn\'t take it in the past, so she\'s not there now).\nInverted form (formal): Had I known, I would have come (= If I had known).\nCommon mistake: using "would have" in the if-clause (*If I would have known — correct: If I had known).',
      es: '**Tercer condicional** (pasado irreal): If + **past perfect**, would have + participio pasado. Expresa resultados hipotéticos de eventos que NO ocurrieron: If I had studied harder, I would have passed the exam (pero no estudié, así que suspendí). Contracción: I\'d have = I would have.\nTambién se puede usar could have/might have para resultados menos seguros: If I had known, I might have acted differently.\n**Condicionales mixtos** combinan marcos temporales: If + **past perfect** (condición pasada), would + forma base (resultado presente): If she had taken the job, she would be living in New York now (no la aceptó en el pasado, así que no está allí ahora).\nForma invertida (formal): Had I known, I would have come (= If I had known).\nError frecuente: usar "would have" en la cláusula con if (*If I would have known — correcto: If I had known).',
      fr: '**Troisième conditionnel** (passé irréel) : If + **past perfect**, would have + participe passé. Il exprime des résultats hypothétiques d\'événements qui NE SE SONT PAS produits : If I had studied harder, I would have passed the exam (mais je n\'ai pas assez étudié). Contraction : I\'d have = I would have. On peut aussi utiliser could have/might have pour des résultats moins certains : If I had known, I might have acted differently. **Conditionnels mixtes** : If + **past perfect** (condition passée), would + forme de base (résultat présent) : If she had taken the job, she would be living in New York now. Forme inversée (formelle) : Had I known, I would have come (= If I had known).\nErreur fréquente : utiliser "would have" dans la proposition avec if (*If I would have known — correct : If I had known).',
      de: '**Dritter Konditional** (irreale Vergangenheit): If + **Past Perfect**, would have + Partizip Perfekt. Er drückt hypothetische Ergebnisse von Ereignissen aus, die NICHT stattfanden: If I had studied harder, I would have passed the exam (aber ich habe nicht gelernt, also bin ich durchgefallen). Kontraktion: I\'d have = I would have. Auch could have/might have für weniger sichere Ergebnisse: If I had known, I might have acted differently.\n**Gemischte Konditionale** verbinden verschiedene Zeitrahmen: If + **Past Perfect** (vergangene Bedingung), would + Grundform (gegenwärtiges Ergebnis): If she had taken the job, she would be living in New York now. Invertierte Form (formell): Had I known, I would have come (= If I had known).\nHäufiger Fehler: "would have" im If-Satz verwenden (*If I would have known — richtig: If I had known).',
    },
    examples: [
      {
        sentence: 'If I had studied harder, I would have passed the exam.',
        translation: { en: 'If I had studied harder, I would have passed the exam.', es: 'Si hubiera estudiado más, habría aprobado el examen.', fr: 'Si j\'avais étudié davantage, j\'aurais réussi l\'examen.', de: 'Wenn ich härter gelernt hätte, hätte ich die Prüfung bestanden.' },
      },
      {
        sentence: 'If she had taken the job, she would be living in New York now.',
        translation: { en: 'If she had taken the job, she would be living in New York now.', es: 'Si hubiera aceptado el trabajo, estaría viviendo en Nueva York ahora.', fr: 'Si elle avait accepté le poste, elle vivrait à New York maintenant.', de: 'Wenn sie den Job angenommen hätte, würde sie jetzt in New York leben.' },
      },
      {
        sentence: 'Had I known about the delay, I would have left later.',
        translation: { en: 'Had I known about the delay, I would have left later.', es: 'De haber sabido del retraso, habría salido más tarde.', fr: 'Si j\'avais su le retard, je serais parti plus tard.', de: 'Hätte ich von der Verspätung gewusst, wäre ich später losgegangen.' },
      },
    ],
  },

  en_b2_04: {
    rule: {
      en: 'In **reported speech** (indirect speech), tenses shift back one step when the reporting verb is past: **present simple** → **past simple** ("I like coffee" → She said she liked coffee), **present continuous** → **past continuous** ("I am working" → He said he was working), **past simple** → **past perfect** ("I went" → She said she had gone), **present perfect** → **past perfect** ("I have finished" → He said he had finished), will → would ("I will come" → She said she would come), can → could, may → might.\nPronouns and time/place expressions change: I → he/she, now → then, today → that day, here → there, tomorrow → the next day, yesterday → the day before.\nReported questions use statement word order (no do/does/did): "Where do you live?" → She asked me where I lived.\nYes/no questions use if/whether: "Do you like coffee?" → He asked if I liked coffee.\nCommon mistake: keeping the original tense (*He said he is tired — should be: He said he was tired).',
      es: 'En el **discurso indirecto**, los tiempos retroceden un paso cuando el verbo de reporte está en pasado: **presente simple** → **pasado simple** ("I like coffee" → She said she liked coffee), **presente continuo** → **pasado continuo**, **pasado simple** → **past perfect**, **present perfect** → **past perfect**, will → would, can → could, may → might.\nLos pronombres y expresiones de tiempo/lugar cambian: I → he/she, now → then, today → that day, here → there, tomorrow → the next day, yesterday → the day before.\nLas preguntas indirectas usan orden de afirmación (sin do/does/did): "Where do you live?" → She asked me where I lived.\nLas preguntas sí/no usan if/whether: "Do you like coffee?" → He asked if I liked coffee.\nError frecuente: mantener el tiempo original (*He said he is tired — debe ser: He said he was tired).',
      fr: 'Au discours rapporté (**discours indirect**), les temps reculent d\'un cran quand le verbe introducteur est au passé : **présent simple** → **passé simple** ("I like coffee" → She said she liked coffee), **présent continu** → **passé continu**, **passé simple** → **past perfect**, **present perfect** → **past perfect**, will → would, can → could, may → might. Les pronoms et expressions de temps/lieu changent : I → he/she, now → then, today → that day, here → there, tomorrow → the next day, yesterday → the day before.\nLes questions indirectes utilisent l\'ordre affirmatif (sans do/does/did) : "Where do you live?" → She asked me where I lived. Les questions oui/non utilisent if/whether : "Do you like coffee?" → He asked if I liked coffee.\nErreur fréquente : garder le temps original (*He said he is tired — doit être : He said he was tired).',
      de: 'In der **indirekten Rede** verschieben sich die Zeiten um eine Stufe zurück, wenn das Berichtsverb in der Vergangenheit steht: **Simple Present** → **Simple Past** ("I like coffee" → She said she liked coffee), **Present Continuous** → **Past Continuous**, **Simple Past** → **Past Perfect**, **Present Perfect** → **Past Perfect**, will → would, can → could, may → might. Pronomen und Zeit-/Ortsangaben ändern sich: I → he/she, now → then, today → that day, here → there, tomorrow → the next day, yesterday → the day before.\nIndirekte Fragen verwenden Aussagesatzstellung (kein do/does/did): "Where do you live?" → She asked me where I lived. Ja/Nein-Fragen verwenden if/whether: "Do you like coffee?" → He asked if I liked coffee.\nHäufiger Fehler: die Originalzeit beibehalten (*He said he is tired — muss sein: He said he was tired).',
    },
    examples: [
      {
        sentence: 'She said that she was going to the cinema.',
        translation: { en: 'She said that she was going to the cinema.', es: 'Ella dijo que iba al cine.', fr: 'Elle a dit qu\'elle allait au cinéma.', de: 'Sie sagte, dass sie ins Kino gehen würde.' },
      },
      {
        sentence: 'He told me he had finished the work.',
        translation: { en: 'He told me he had finished the work.', es: 'Me dijo que había terminado el trabajo.', fr: 'Il m\'a dit qu\'il avait fini le travail.', de: 'Er sagte mir, er hätte die Arbeit beendet.' },
      },
      {
        sentence: 'She asked me where I lived.',
        translation: { en: 'She asked me where I lived.', es: 'Me preguntó dónde vivía.', fr: 'Elle m\'a demandé où j\'habitais.', de: 'Sie fragte mich, wo ich wohne.' },
      },
    ],
  },

  en_b2_05: {
    rule: {
      en: 'Advanced passive constructions extend the basic passive to modals, causatives, and informal usage. Passive with modals: must be done, should be repaired, can be found, might be delayed, has to be completed.\n**Get-passive** is informal and emphasizes the process or a negative experience: He got fired (fired is negative), She got promoted (positive but informal), The window got broken.\nCausative "have/get something done" means you arrange for someone else to do the action: I had my car repaired (a mechanic did it), I got my hair cut (a hairdresser did it). Note: "I cut my hair" = I did it myself; "I had my hair cut" = someone did it for me.\nWith personal agent: "I had the mechanic repair my car" (have + person + base form). "I got my friend to help" (get + person + to + infinitive).\nCommon mistake: confusing "I had my car repaired" (causative — someone else did it) with "I had repaired my car" (**past perfect** — I did it myself).',
      es: 'Las construcciones pasivas avanzadas extienden la pasiva básica a modales, causativos y uso informal. Pasiva con modales: must be done, should be repaired, can be found, might be delayed, has to be completed.\n**Get-passive** es informal y enfatiza el proceso o una experiencia negativa: He got fired, She got promoted, The window got broken.\nEl causativo "have/get something done" significa que organizas que alguien más haga la acción: I had my car repaired (un mecánico lo hizo), I got my hair cut (un peluquero lo hizo). Nota: "I cut my hair" = lo hice yo mismo; "I had my hair cut" = alguien lo hizo por mí.\nCon agente personal: "I had the mechanic repair my car" (have + persona + forma base). "I got my friend to help" (get + persona + to + infinitivo).\nError frecuente: confundir "I had my car repaired" (causativo — alguien más lo hizo) con "I had repaired my car" (**past perfect** — lo hice yo mismo).',
      fr: 'Les constructions passives avancées étendent le passif de base aux modaux, causatifs et registre informel. Passif avec modaux : must be done, should be repaired, can be found, might be delayed, has to be completed.\n**Get-passive** est informel et met l\'accent sur le processus ou une expérience négative : He got fired, She got promoted, The window got broken.\nLe causatif "have/get something done" signifie qu\'on fait faire l\'action par quelqu\'un d\'autre : I had my car repaired (un mécanicien l\'a fait), I got my hair cut (un coiffeur l\'a fait). Note : "I cut my hair" = je l\'ai fait moi-même ; "I had my hair cut" = quelqu\'un l\'a fait pour moi. Avec agent personnel : "I had the mechanic repair my car" (have + personne + forme de base). "I got my friend to help" (get + personne + to + infinitif).\nErreur fréquente : confondre "I had my car repaired" (causatif) et "I had repaired my car" (**past perfect**).',
      de: 'Erweiterte Passivkonstruktionen dehnen das Grundpassiv auf **Modalverben**, Kausative und informellen Gebrauch aus. Passiv mit **Modalverben**: must be done, should be repaired, can be found, might be delayed, has to be completed. Get-Passiv ist informell und betont den Prozess oder eine negative Erfahrung: He got fired, She got promoted, The window got broken.\nKausativ "have/get something done" bedeutet, dass man jemand anderen die Handlung ausführen lässt: I had my car repaired (ein Mechaniker tat es), I got my hair cut (ein Friseur tat es). Beachte: "I cut my hair" = ich selbst; "I had my hair cut" = jemand anderes für mich. Mit persönlichem Agens: "I had the mechanic repair my car" (have + Person + Grundform). "I got my friend to help" (get + Person + to + Infinitiv).\nHäufiger Fehler: "I had my car repaired" (Kausativ — jemand anderes) mit "I had repaired my car" (**Past Perfect** — ich selbst) verwechseln.',
    },
    examples: [
      {
        sentence: 'This report must be finished by Friday.',
        translation: { en: 'This report must be finished by Friday.', es: 'Este informe debe estar terminado para el viernes.', fr: 'Ce rapport doit être terminé d\'ici vendredi.', de: 'Dieser Bericht muss bis Freitag fertig sein.' },
      },
      {
        sentence: 'He got promoted last month.',
        translation: { en: 'He got promoted last month.', es: 'Lo ascendieron el mes pasado.', fr: 'Il a été promu le mois dernier.', de: 'Er wurde letzten Monat befördert.' },
      },
      {
        sentence: 'I had my hair cut yesterday.',
        translation: { en: 'I had my hair cut yesterday.', es: 'Me corté el pelo ayer.', fr: 'Je me suis fait couper les cheveux hier.', de: 'Ich habe mir gestern die Haare schneiden lassen.' },
      },
    ],
  },

  en_b2_06: {
    rule: {
      en: '**Phrasal verbs** combine a verb with one or two particles (preposition/adverb) to create an idiomatic meaning often unrelated to the original verb. Types: (1) Separable transitive — the object can go between verb and particle or after: turn off the light / turn the light off. With pronouns, the object MUST go between: turn it off (NOT *turn off it). (2) Inseparable transitive — the object always goes after: look after the children (NOT *look the children after). (3) Intransitive — no object: break down (the car broke down), come back, get up, grow up.\nCommon separable: turn on/off, pick up, put on/off, take off, give up, look up, work out, figure out, fill in.\nCommon inseparable: look after, look into, get over, come across, run into, look forward to, put up with.\nCommon mistake: separating inseparable **phrasal verbs** (*She looks the children after — correct: She looks after the children).',
      es: 'Los **phrasal verbs** combinan un verbo con una o dos partículas (preposición/adverbio) para crear un significado idiomático a menudo no relacionado con el verbo original. Tipos: (1) Transitivos separables — el objeto puede ir entre verbo y partícula o después: turn off the light / turn the light off. Con pronombres, el objeto DEBE ir entre medio: turn it off (NO *turn off it). (2) Transitivos inseparables — el objeto siempre va después: look after the children (NO *look the children after). (3) Intransitivos — sin objeto: break down, come back, get up, grow up.\nSeparables comunes: turn on/off, pick up, put on/off, take off, give up, look up, work out, figure out, fill in.\nInseparables comunes: look after, look into, get over, come across, run into, look forward to, put up with.\nError frecuente: separar **phrasal verbs** inseparables (*She looks the children after — correcto: She looks after the children).',
      fr: 'Les **phrasal verbs** combinent un verbe avec une ou deux particules (préposition/adverbe) pour créer un sens idiomatique souvent sans rapport avec le verbe original. Types : (1) Transitifs séparables — l\'objet peut aller entre le verbe et la particule ou après : turn off the light / turn the light off. Avec les pronoms, l\'objet DOIT aller entre les deux : turn it off (PAS *turn off it). (2) Transitifs inséparables — l\'objet va toujours après : look after the children (PAS *look the children after). (3) Intransitifs — sans objet : break down, come back, get up, grow up. Séparables courants : turn on/off, pick up, put on/off, take off, give up, look up, work out, figure out, fill in. Inséparables courants : look after, look into, get over, come across, run into, look forward to, put up with.\nErreur fréquente : séparer les **phrasal verbs** inséparables (*She looks the children after — correct : She looks after the children).',
      de: '**Phrasal Verbs** verbinden ein Verb mit einer oder zwei Partikeln (Präposition/Adverb) zu einer idiomatischen Bedeutung, die oft nichts mit dem ursprünglichen Verb zu tun hat. Typen: (1) Trennbare transitive — das Objekt kann zwischen Verb und Partikel oder danach stehen: turn off the light / turn the light off. Bei Pronomen MUSS das Objekt dazwischen: turn it off (NICHT *turn off it). (2) Untrennbare transitive — das Objekt steht immer danach: look after the children (NICHT *look the children after). (3) Intransitive — ohne Objekt: break down, come back, get up, grow up.\nHäufige trennbare: turn on/off, pick up, put on/off, take off, give up, look up, work out, figure out, fill in.\nHäufige untrennbare: look after, look into, get over, come across, run into, look forward to, put up with.\nHäufiger Fehler: untrennbare **Phrasal Verbs** trennen (*She looks the children after — richtig: She looks after the children).',
    },
    examples: [
      {
        sentence: 'She gave up smoking two years ago.',
        translation: { en: 'She gave up smoking two years ago.', es: 'Ella dejó de fumar hace dos años.', fr: 'Elle a arrêté de fumer il y a deux ans.', de: 'Sie hat vor zwei Jahren aufgehört zu rauchen.' },
      },
      {
        sentence: 'Can you look after my cat while I am away?',
        translation: { en: 'Can you look after my cat while I am away?', es: '¿Puedes cuidar a mi gato mientras estoy fuera?', fr: 'Peux-tu t\'occuper de mon chat pendant mon absence ?', de: 'Kannst du auf meine Katze aufpassen, während ich weg bin?' },
      },
      {
        sentence: 'They put off the meeting until next week.',
        translation: { en: 'They put off the meeting until next week.', es: 'Pospusieron la reunión hasta la semana que viene.', fr: 'Ils ont reporté la réunion à la semaine prochaine.', de: 'Sie haben das Meeting auf nächste Woche verschoben.' },
      },
    ],
  },

  en_b2_07: {
    rule: {
      en: 'Many adjectives, verbs, and nouns in English require specific prepositions (**dependent prepositions**) that must be memorized as fixed combinations.\nAdjective + preposition: interested in, good/bad at, afraid of, responsible for, different from, similar to, proud of, tired of, worried about, keen on, fond of, bored with.\nVerb + preposition: depend on, believe in, consist of, belong to, succeed in, insist on, apologize for, suffer from, dream of/about, result in, concentrate on, complain about.\nNoun + preposition: reason for, increase/decrease in, advantage/disadvantage of, solution to, effect on, damage to, need for, example of.\nAfter prepositions, verbs take the -ing form: interested in learning, good at swimming, tired of waiting.\nCommon mistake: using the wrong preposition (*interested for instead of interested in, *good in instead of good at, *depend of instead of depend on).',
      es: 'Muchos adjetivos, verbos y sustantivos en inglés requieren preposiciones específicas (**preposiciones dependientes**) que deben memorizarse como combinaciones fijas.\nAdjetivo + preposición: interested in, good/bad at, afraid of, responsible for, different from, similar to, proud of, tired of, worried about, keen on, fond of, bored with.\nVerbo + preposición: depend on, believe in, consist of, belong to, succeed in, insist on, apologize for, suffer from, dream of/about, result in, concentrate on, complain about.\nSustantivo + preposición: reason for, increase/decrease in, advantage/disadvantage of, solution to, effect on, damage to, need for, example of.\nTras preposiciones, los verbos llevan -ing: interested in learning, good at swimming, tired of waiting.\nError frecuente: usar la preposición incorrecta (*interested for en vez de interested in, *good in en vez de good at, *depend of en vez de depend on).',
      fr: 'De nombreux adjectifs, verbes et noms en anglais nécessitent des prépositions spécifiques (prépositions dépendantes) qui doivent être mémorisées comme des combinaisons fixes. Adjectif + préposition : interested in, good/bad at, afraid of, responsible for, different from, similar to, proud of, tired of, worried about, keen on, fond of, bored with. Verbe + préposition : depend on, believe in, consist of, belong to, succeed in, insist on, apologize for, suffer from, dream of/about, result in, concentrate on, complain about. Nom + préposition : reason for, increase/decrease in, advantage/disadvantage of, solution to, effect on, damage to, need for, example of. Après les prépositions, les verbes prennent la forme -ing : interested in learning, good at swimming, tired of waiting.\nErreur fréquente : utiliser la mauvaise préposition (*interested for au lieu de interested in, *good in au lieu de good at, *depend of au lieu de depend on).',
      de: 'Viele Adjektive, Verben und Nomen im Englischen erfordern bestimmte Präpositionen (abhängige Präpositionen), die als feste Kombinationen gelernt werden müssen.\nAdjektiv + Präposition: interested in, good/bad at, afraid of, responsible for, different from, similar to, proud of, tired of, worried about, keen on, fond of, bored with.\nVerb + Präposition: depend on, believe in, consist of, belong to, succeed in, insist on, apologize for, suffer from, dream of/about, result in, concentrate on, complain about.\nNomen + Präposition: reason for, increase/decrease in, advantage/disadvantage of, solution to, effect on, damage to, need for, example of.\nNach Präpositionen nehmen Verben die -ing-Form: interested in learning, good at swimming, tired of waiting.\nHäufiger Fehler: die falsche Präposition verwenden (*interested for statt interested in, *good in statt good at, *depend of statt depend on).',
    },
    examples: [
      {
        sentence: 'She is very good at mathematics.',
        translation: { en: 'She is very good at mathematics.', es: 'Ella es muy buena en matemáticas.', fr: 'Elle est très bonne en mathématiques.', de: 'Sie ist sehr gut in Mathematik.' },
      },
      {
        sentence: 'The result depends on many factors.',
        translation: { en: 'The result depends on many factors.', es: 'El resultado depende de muchos factores.', fr: 'Le résultat dépend de nombreux facteurs.', de: 'Das Ergebnis hängt von vielen Faktoren ab.' },
      },
      {
        sentence: 'I apologized for being late.',
        translation: { en: 'I apologized for being late.', es: 'Me disculpé por llegar tarde.', fr: 'Je me suis excusé(e) d\'être en retard.', de: 'Ich habe mich für die Verspätung entschuldigt.' },
      },
    ],
  },

  // ─── C1 ───────────────────────────────────────────────────────────────

  en_c1_01: {
    rule: {
      en: 'The **future perfect** (will have + past participle) describes an action that will be completed before a specific future point: By 2030, I will have finished my degree. By the time you arrive, we will have eaten dinner. The **future continuous** (will be + verb-ing) describes an action that will be in progress at a specific future time: This time tomorrow, I will be flying to Paris. At 8 pm tonight, I will be watching the match. The **future continuous** can also be used for polite inquiries about plans: Will you be attending the meeting? (more polite than "Are you attending?").\nCombine them: By the time you arrive, I will have been waiting for two hours (****future perfect** continuous** — emphasizes duration up to a future point).\nSignal words: by (the time), by then, by next year, this time tomorrow, at 8 pm tonight.\nCommon mistake: confusing **future perfect** (completed by then) with **future continuous** (in progress at that time).',
      es: 'El **futuro perfecto** (will have + participio pasado) describe una acción completada antes de un punto futuro específico: By 2030, I will have finished my degree. El **futuro continuo** (will be + verbo-ing) describe una acción en progreso en un momento futuro específico: This time tomorrow, I will be flying to Paris. El **futuro continuo** también puede usarse para consultas corteses sobre planes: Will you be attending the meeting? (más cortés que "Are you attending?").\nCombínalos: By the time you arrive, I will have been waiting for two hours (****futuro perfecto** continuo** — enfatiza duración hasta un punto futuro).\nIndicadores: by (the time), by then, by next year, this time tomorrow, at 8 pm tonight.\nError frecuente: confundir **futuro perfecto** (completado para entonces) con **futuro continuo** (en progreso en ese momento).',
      fr: 'Le **futur antérieur** (will have + participe passé) décrit une action achevée avant un point futur spécifique : By 2030, I will have finished my degree. Le **futur continu** (will be + verbe-ing) décrit une action en cours à un moment futur spécifique : This time tomorrow, I will be flying to Paris. Le **futur continu** peut aussi servir pour des questions polies sur les projets : Will you be attending the meeting? (plus poli que "Are you attending?"). Combinaison : By the time you arrive, I will have been waiting for two hours (****futur antérieur** continu** — met l\'accent sur la durée).\nMots-clés : by (the time), by then, by next year, this time tomorrow, at 8 pm tonight.\nErreur fréquente : confondre **futur antérieur** (achevé d\'ici là) et **futur continu** (en cours à ce moment-là).',
      de: 'Das **Future Perfect** (will have + Partizip Perfekt) beschreibt eine Handlung, die vor einem bestimmten zukünftigen Zeitpunkt abgeschlossen sein wird: By 2030, I will have finished my degree. Das **Future Continuous** (will be + Verb-ing) beschreibt eine Handlung, die zu einem bestimmten zukünftigen Zeitpunkt im Gange sein wird: This time tomorrow, I will be flying to Paris. Das **Future Continuous** kann auch für höfliche Nachfragen zu Plänen verwendet werden: Will you be attending the meeting? (höflicher als "Are you attending?"). Kombination: By the time you arrive, I will have been waiting for two hours (****Future Perfect** Continuous** — betont Dauer).\nSignalwörter: by (the time), by then, by next year, this time tomorrow, at 8 pm tonight.\nHäufiger Fehler: **Future Perfect** (bis dahin abgeschlossen) und **Future Continuous** (zu dem Zeitpunkt im Gange) verwechseln.',
    },
    examples: [
      {
        sentence: 'By next year, I will have graduated from university.',
        translation: { en: 'By next year, I will have graduated from university.', es: 'Para el año que viene, me habré graduado de la universidad.', fr: 'D\'ici l\'année prochaine, j\'aurai obtenu mon diplôme universitaire.', de: 'Bis nächstes Jahr werde ich meinen Universitätsabschluss gemacht haben.' },
      },
      {
        sentence: 'This time tomorrow, I will be flying to Paris.',
        translation: { en: 'This time tomorrow, I will be flying to Paris.', es: 'Mañana a esta hora, estaré volando a París.', fr: 'Demain à cette heure, je serai en train de voler vers Paris.', de: 'Morgen um diese Zeit werde ich nach Paris fliegen.' },
      },
      {
        sentence: 'By the time you arrive, we will have finished dinner.',
        translation: { en: 'By the time you arrive, we will have finished dinner.', es: 'Para cuando llegues, habremos terminado de cenar.', fr: 'Quand tu arriveras, nous aurons fini de dîner.', de: 'Bis du ankommst, werden wir mit dem Abendessen fertig sein.' },
      },
    ],
  },

  en_c1_02: {
    rule: {
      en: '**Modal verbs** can express deductions about past events with "modal + have + past participle." **Must have + pp** expresses near-certainty that something happened: She must have forgotten (I\'m almost sure she forgot). Can\'t/couldn\'t have + pp expresses near-certainty that something did NOT happen: He can\'t have finished already (I\'m almost sure he didn\'t). **Might/could have + pp** expresses possibility: They might have got lost (it\'s possible). **Should have + pp** expresses regret or criticism about the past — something that was expected but didn\'t happen: You should have told me earlier (but you didn\'t, and I wish you had). Needn\'t have + pp means something was done but wasn\'t necessary: You needn\'t have bought so much food (you bought it, but it wasn\'t needed). Compare with "didn\'t need to" which means it wasn\'t necessary and may or may not have been done.\nCommon mistake: confusing "must have" (deduction) with "had to" (obligation): She must have left = I deduce she left; She had to leave = she was obliged to leave.',
      es: 'Los **verbos modales** pueden expresar deducciones sobre eventos pasados con "modal + have + participio pasado." **Must have + pp** expresa casi certeza de que algo ocurrió: She must have forgotten (estoy casi seguro de que olvidó). Can\'t/couldn\'t have + pp expresa casi certeza de que algo NO ocurrió: He can\'t have finished already. **Might/could have + pp** expresa posibilidad: They might have got lost. **Should have + pp** expresa arrepentimiento o crítica sobre el pasado: You should have told me earlier (pero no lo hiciste). Needn\'t have + pp significa que algo se hizo pero no era necesario: You needn\'t have bought so much food (lo compraste, pero no hacía falta). Compara con "didn\'t need to" que significa que no era necesario y puede o no haberse hecho.\nError frecuente: confundir "must have" (deducción) con "had to" (obligación): She must have left = deduzco que se fue; She had to leave = estaba obligada a irse.',
      fr: 'Les **verbes modaux** peuvent exprimer des déductions sur des événements passés avec "modal + have + participe passé." **Must have + pp** exprime une quasi-certitude qu\'un événement s\'est produit : She must have forgotten. Can\'t/couldn\'t have + pp exprime une quasi-certitude qu\'un événement NE S\'EST PAS produit : He can\'t have finished already. **Might/could have + pp** exprime la possibilité : They might have got lost. **Should have + pp** exprime le regret ou la critique sur le passé : You should have told me earlier (mais tu ne l\'as pas fait). Needn\'t have + pp signifie que quelque chose a été fait mais n\'était pas nécessaire : You needn\'t have bought so much food (tu l\'as acheté, mais ce n\'était pas nécessaire). Comparez avec "didn\'t need to" qui signifie que ce n\'était pas nécessaire et qui a pu ou non être fait.\nErreur fréquente : confondre "must have" (déduction) et "had to" (obligation).',
      de: '**Modalverben** können Schlussfolgerungen über vergangene Ereignisse ausdrücken mit "Modal + have + Partizip Perfekt." **Must have + pp** drückt fast sichere Gewissheit aus, dass etwas geschah: She must have forgotten. Can\'t/couldn\'t have + pp drückt fast sichere Gewissheit aus, dass etwas NICHT geschah: He can\'t have finished already. **Might/could have + pp** drückt Möglichkeit aus: They might have got lost. **Should have + pp** drückt Bedauern oder Kritik über die Vergangenheit aus: You should have told me earlier (aber du hast es nicht getan). Needn\'t have + pp bedeutet, dass etwas getan wurde, aber nicht nötig war: You needn\'t have bought so much food (du hast es gekauft, aber es war nicht nötig). Vergleiche mit "didn\'t need to", das bedeutet, es war nicht nötig und wurde möglicherweise getan oder nicht.\nHäufiger Fehler: "must have" (Schlussfolgerung) mit "had to" (Verpflichtung) verwechseln.',
    },
    examples: [
      {
        sentence: 'She must have forgotten about the meeting.',
        translation: { en: 'She must have forgotten about the meeting.', es: 'Debe haberse olvidado de la reunión.', fr: 'Elle a dû oublier la réunion.', de: 'Sie muss das Meeting vergessen haben.' },
      },
      {
        sentence: 'He can\'t have finished already — he only started an hour ago.',
        translation: { en: 'He can\'t have finished already — he only started an hour ago.', es: 'No puede haber terminado ya — solo empezó hace una hora.', fr: 'Il ne peut pas avoir déjà fini — il n\'a commencé qu\'il y a une heure.', de: 'Er kann noch nicht fertig sein — er hat erst vor einer Stunde angefangen.' },
      },
      {
        sentence: 'You should have told me earlier.',
        translation: { en: 'You should have told me earlier.', es: 'Deberías habérmelo dicho antes.', fr: 'Tu aurais dû me le dire plus tôt.', de: 'Du hättest es mir früher sagen sollen.' },
      },
    ],
  },

  en_c1_03: {
    rule: {
      en: 'Advanced **phrasal verbs** include multi-word combinations and register distinctions.\nThree-word **phrasal verbs**: look forward to (anticipate), come up with (devise), get along with (have a good relationship), put up with (tolerate), make up for (compensate), look down on (regard as inferior), run out of (exhaust supply), get away with (avoid punishment), keep up with (maintain pace), look up to (admire).\nFormal equivalents: put off → postpone, find out → discover, give up → abandon/relinquish, bring up → raise/mention, carry out → conduct/execute, set up → establish, turn down → reject/decline, break down → analyze/decompose.\nIn formal writing, prefer the Latin/French-origin verb over the phrasal verb: "The committee will carry out an investigation" (neutral) vs "The committee will conduct an investigation" (more formal).\nCommon mistake: forgetting that "look forward to" takes -ing, not the infinitive (*I look forward to see you — correct: to seeing you, because "to" is a preposition here).',
      es: 'Los **phrasal verbs** avanzados incluyen combinaciones de varias palabras y distinciones de registro. **Phrasal verbs** de tres palabras: look forward to (anticipar), come up with (idear), get along with (llevarse bien), put up with (tolerar), make up for (compensar), look down on (menospreciar), run out of (agotar), get away with (evitar castigo), keep up with (mantener el ritmo), look up to (admirar).\nEquivalentes formales: put off → postpone, find out → discover, give up → abandon/relinquish, bring up → raise/mention, carry out → conduct/execute, set up → establish, turn down → reject/decline.\nEn escritura formal, prefiere el verbo de origen latino/francés: "The committee will carry out an investigation" (neutral) vs "conduct an investigation" (más formal).\nError frecuente: olvidar que "look forward to" lleva -ing, no infinitivo (*I look forward to see you — correcto: to seeing you, porque "to" es preposición aquí).',
      fr: 'Les **phrasal verbs** avancés incluent des combinaisons de plusieurs mots et des distinctions de registre. **Phrasal verbs** à trois mots : look forward to (anticiper), come up with (imaginer), get along with (bien s\'entendre), put up with (tolérer), make up for (compenser), look down on (mépriser), run out of (épuiser), get away with (s\'en tirer), keep up with (suivre le rythme), look up to (admirer). Équivalents formels : put off → postpone, find out → discover, give up → abandon/relinquish, bring up → raise/mention, carry out → conduct/execute, set up → establish, turn down → reject/decline.\nEn écriture formelle, préférez le verbe d\'origine latine/française.\nErreur fréquente : oublier que "look forward to" prend -ing, pas l\'infinitif (*I look forward to see you — correct : to seeing you, car "to" est une préposition ici).',
      de: 'Fortgeschrittene **Phrasal Verbs** umfassen Mehrwortkombinationen und Registerunterschiede.\nDreiwortige **Phrasal Verbs**: look forward to (sich freuen auf), come up with (sich ausdenken), get along with (sich verstehen mit), put up with (ertragen), make up for (wiedergutmachen), look down on (herabsehen auf), run out of (ausgehen), get away with (davonkommen mit), keep up with (Schritt halten), look up to (aufschauen zu).\nFormelle Entsprechungen: put off → postpone, find out → discover, give up → abandon/relinquish, bring up → raise/mention, carry out → conduct/execute, set up → establish, turn down → reject/decline.\nIn formeller Sprache das lateinisch/französisch-stämmige Verb bevorzugen.\nHäufiger Fehler: vergessen, dass "look forward to" -ing nimmt, nicht den Infinitiv (*I look forward to see you — richtig: to seeing you, weil "to" hier Präposition ist).',
    },
    examples: [
      {
        sentence: 'I am looking forward to the holiday.',
        translation: { en: 'I am looking forward to the holiday.', es: 'Estoy deseando que lleguen las vacaciones.', fr: 'J\'ai hâte d\'être en vacances.', de: 'Ich freue mich auf den Urlaub.' },
      },
      {
        sentence: 'She came up with a brilliant idea.',
        translation: { en: 'She came up with a brilliant idea.', es: 'Se le ocurrió una idea brillante.', fr: 'Elle a eu une idée brillante.', de: 'Sie hatte eine brillante Idee.' },
      },
      {
        sentence: 'I can\'t put up with this noise any longer.',
        translation: { en: 'I can\'t put up with this noise any longer.', es: 'No puedo soportar este ruido más tiempo.', fr: 'Je ne peux plus supporter ce bruit.', de: 'Ich kann diesen Lärm nicht mehr ertragen.' },
      },
    ],
  },

  en_c1_04: {
    rule: {
      en: 'Inversion after negative/restrictive adverbs places the auxiliary before the subject, creating a formal, emphatic effect. Never have I seen such a thing (= I have never seen such a thing). Hardly/Scarcely had she arrived when it started raining (= She had hardly arrived when...). Seldom/Rarely do we see such talent (= We seldom see...). Not only did she win, but she also broke the record. No sooner had I sat down than the phone rang. Under no circumstances should you open the door. Little did he know what was about to happen. Only after/when/if + inversion in the main clause: Only after I left did I realize my mistake. Not until she spoke did I recognize her. At no time was the public in danger. In no way can this be justified.\nThis structure is primarily used in formal writing, literary texts, journalism, and emphatic spoken language.\nCommon mistake: using inversion without a negative/restrictive trigger, or using it in everyday casual speech where it sounds unnatural.',
      es: 'La inversión tras adverbios negativos/restrictivos coloca el auxiliar antes del sujeto, creando un efecto formal y enfático. Never have I seen such a thing. Hardly/Scarcely had she arrived when it started raining. Seldom/Rarely do we see such talent. Not only did she win, but she also broke the record. No sooner had I sat down than the phone rang. Under no circumstances should you open the door. Little did he know what was about to happen. Only after/when/if + inversión en la cláusula principal: Only after I left did I realize my mistake. Not until she spoke did I recognize her.\nEsta estructura se usa principalmente en escritura formal, textos literarios, periodismo y lenguaje hablado enfático.\nError frecuente: usar inversión sin un desencadenante negativo/restrictivo, o usarla en el habla casual donde suena artificial.',
      fr: 'L\'inversion après des adverbes négatifs/restrictifs place l\'auxiliaire avant le sujet, créant un effet formel et emphatique. Never have I seen such a thing. Hardly/Scarcely had she arrived when it started raining. Seldom/Rarely do we see such talent. Not only did she win, but she also broke the record. No sooner had I sat down than the phone rang. Under no circumstances should you open the door. Little did he know what was about to happen. Only after/when/if + inversion dans la proposition principale : Only after I left did I realize my mistake. Not until she spoke did I recognize her. Cette structure est principalement utilisée en écriture formelle, textes littéraires, journalisme et langage parlé emphatique.\nErreur fréquente : utiliser l\'inversion sans déclencheur négatif/restrictif, ou l\'utiliser dans le langage courant où elle sonne artificielle.',
      de: 'Inversion nach negativen/einschränkenden Adverbien stellt das Hilfsverb vor das Subjekt und erzeugt einen formellen, betonten Effekt. Never have I seen such a thing. Hardly/Scarcely had she arrived when it started raining. Seldom/Rarely do we see such talent. Not only did she win, but she also broke the record. No sooner had I sat down than the phone rang. Under no circumstances should you open the door. Little did he know what was about to happen. Only after/when/if + Inversion im Hauptsatz: Only after I left did I realize my mistake. Not until she spoke did I recognize her. Diese Struktur wird hauptsächlich in formeller Sprache, literarischen Texten, Journalismus und betonter gesprochener Sprache verwendet.\nHäufiger Fehler: Inversion ohne negativen/einschränkenden Auslöser verwenden oder in der Alltagssprache einsetzen, wo sie unnatürlich klingt.',
    },
    examples: [
      {
        sentence: 'Never have I seen such a beautiful sunset.',
        translation: { en: 'Never have I seen such a beautiful sunset.', es: 'Nunca he visto un atardecer tan hermoso.', fr: 'Jamais je n\'ai vu un si beau coucher de soleil.', de: 'Nie habe ich einen so schönen Sonnenuntergang gesehen.' },
      },
      {
        sentence: 'Hardly had we left the house when it started to rain.',
        translation: { en: 'Hardly had we left the house when it started to rain.', es: 'Apenas habíamos salido de casa cuando empezó a llover.', fr: 'À peine avions-nous quitté la maison qu\'il a commencé à pleuvoir.', de: 'Kaum hatten wir das Haus verlassen, als es anfing zu regnen.' },
      },
      {
        sentence: 'Not only did she win the race, but she also broke the record.',
        translation: { en: 'Not only did she win the race, but she also broke the record.', es: 'No solo ganó la carrera, sino que también batió el récord.', fr: 'Non seulement elle a gagné la course, mais elle a aussi battu le record.', de: 'Sie hat nicht nur das Rennen gewonnen, sondern auch den Rekord gebrochen.' },
      },
    ],
  },

  en_c1_05: {
    rule: {
      en: 'C1 tense review — at this level, fluent selection between all tenses should be automatic. Future perfect continuous (will have been + -ing) expresses duration up to a future point: By the time he retires, he will have been working for 40 years. **Past perfect continu**ous (had been + -ing) emphasizes duration before a past event: She had been waiting for two hours when the bus finally arrived.\nModal perfects express deduction and regret about the past: must have been (She must have been waiting — I\'m sure), could have been (It could have been worse — possible), should have been (It should have been finished by now — expected).\nCombine complex tenses naturally: "By the time we arrived, they had already been discussing the proposal for hours, and they still hadn\'t reached a decision." The key at C1 is not just knowing the rules but choosing tenses instinctively based on meaning, time relationships, and emphasis.',
      es: 'Repaso de tiempos C1 — a este nivel, la selección fluida entre todos los tiempos debe ser automática. Futuro perfecto continuo (will have been + -ing) expresa duración hasta un punto futuro: By the time he retires, he will have been working for 40 years. Pasado perfecto continuo (had been + -ing) enfatiza duración antes de un evento pasado: She had been waiting for two hours when the bus finally arrived.\nModales perfectos expresan deducción y arrepentimiento: must have been, could have been, should have been.\nCombina tiempos complejos naturalmente: "By the time we arrived, they had already been discussing the proposal for hours, and they still hadn\'t reached a decision." La clave en C1 no es solo conocer las reglas sino elegir los tiempos instintivamente según significado, relaciones temporales y énfasis.',
      fr: 'Révision des temps C1 — à ce niveau, le choix fluide entre tous les temps doit être automatique. ****Futur antérieur** continu** (will have been + -ing) exprime la durée jusqu\'à un point futur : By the time he retires, he will have been working for 40 years. **Past perfect continu** (had been + -ing) met l\'accent sur la durée avant un événement passé : She had been waiting for two hours when the bus finally arrived.\nModaux au passé expriment déduction et regret : must have been, could have been, should have been. Combinez les temps complexes naturellement : "By the time we arrived, they had already been discussing the proposal for hours, and they still hadn\'t reached a decision." La clé au C1 n\'est pas seulement de connaître les règles mais de choisir les temps instinctivement selon le sens, les relations temporelles et l\'emphase.',
      de: 'C1-Zeitenwiederholung — auf diesem Niveau sollte die fließende Wahl zwischen allen Zeiten automatisch sein. ****Future Perfect** Continuous** (will have been + -ing) drückt Dauer bis zu einem zukünftigen Zeitpunkt aus: By the time he retires, he will have been working for 40 years. ****Past Perfect** Continuous** (had been + -ing) betont Dauer vor einem vergangenen Ereignis: She had been waiting for two hours when the bus finally arrived.\nModale Perfektformen drücken Schlussfolgerung und Bedauern aus: must have been, could have been, should have been. Komplexe Zeiten natürlich kombinieren: "By the time we arrived, they had already been discussing the proposal for hours, and they still hadn\'t reached a decision." Der Schlüssel auf C1 ist nicht nur die Regeln zu kennen, sondern Zeiten instinktiv nach Bedeutung, Zeitbeziehungen und Betonung zu wählen.',
    },
    examples: [
      {
        sentence: 'By the time he retires, he will have been working for 40 years.',
        translation: { en: 'By the time he retires, he will have been working for 40 years.', es: 'Para cuando se jubile, habrá estado trabajando durante 40 años.', fr: 'Au moment de sa retraite, il aura travaillé pendant 40 ans.', de: 'Wenn er in Rente geht, wird er 40 Jahre lang gearbeitet haben.' },
      },
      {
        sentence: 'She must have been waiting for over an hour.',
        translation: { en: 'She must have been waiting for over an hour.', es: 'Debe haber estado esperando más de una hora.', fr: 'Elle a dû attendre plus d\'une heure.', de: 'Sie muss über eine Stunde gewartet haben.' },
      },
      {
        sentence: 'They had been living in London for five years before they moved.',
        translation: { en: 'They had been living in London for five years before they moved.', es: 'Llevaban viviendo en Londres cinco años antes de mudarse.', fr: 'Ils vivaient à Londres depuis cinq ans avant de déménager.', de: 'Sie hatten fünf Jahre in London gelebt, bevor sie umzogen.' },
      },
    ],
  },

  en_c1_06: {
    rule: {
      en: '**Causative constructions** express that someone arranges for an action to be done, either by another person or by getting someone to do it. "Have + object + past participle" — the most common causative: I had my car repaired (a mechanic did it for me). "Get + object + past participle" — informal: I got my hair cut. "Have + person + bare infinitive" — make someone do something (neutral): I had the plumber fix the leak. "Get + person + to + infinitive" — persuade/arrange: I got my friend to help me move. "Make + person + bare infinitive" — force/compel: The teacher made the students rewrite the essay. "Let + person + bare infinitive" — allow: He let me borrow his car.\nNote: in passive, "make" takes "to": He was made to wait (NOT *He was made wait).\n"Have something happen" can also express an unplanned/unfortunate event: She had her wallet stolen (it happened to her, she didn\'t arrange it).\nCommon mistake: confusing the causative "I had my car repaired" (someone else did it) with "I repaired my car" (I did it myself).',
      es: 'Las **construcciones causativas** expresan que alguien organiza que una acción sea realizada, por otra persona o consiguiendo que alguien lo haga. "Have + objeto + participio" — el causativo más común: I had my car repaired (un mecánico lo hizo por mí). "Get + objeto + participio" — informal: I got my hair cut. "Have + persona + infinitivo sin to" — hacer que alguien haga algo: I had the plumber fix the leak. "Get + persona + to + infinitivo" — persuadir/organizar: I got my friend to help me move. "Make + persona + infinitivo sin to" — forzar/obligar: The teacher made the students rewrite the essay. "Let + persona + infinitivo sin to" — permitir: He let me borrow his car.\nEn pasiva, "make" lleva "to": He was made to wait.\n"Have something happen" también puede expresar un evento imprevisto/desafortunado: She had her wallet stolen (le pasó, no lo organizó).\nError frecuente: confundir el causativo "I had my car repaired" (alguien más lo hizo) con "I repaired my car" (lo hice yo).',
      fr: 'Les **constructions causatives** expriment que quelqu\'un organise qu\'une action soit faite, par une autre personne ou en obtenant que quelqu\'un le fasse. "Have + objet + participe passé" — le causatif le plus courant : I had my car repaired (un mécanicien l\'a fait). "Get + objet + participe passé" — informel : I got my hair cut. "Have + personne + infinitif nu" — faire faire : I had the plumber fix the leak. "Get + personne + to + infinitif" — persuader/organiser : I got my friend to help me move. "Make + personne + infinitif nu" — forcer : The teacher made the students rewrite the essay. "Let + personne + infinitif nu" — permettre : He let me borrow his car.\nAu passif, "make" prend "to" : He was made to wait.\n"Have something happen" peut aussi exprimer un événement imprévu : She had her wallet stolen.\nErreur fréquente : confondre le causatif "I had my car repaired" (quelqu\'un d\'autre l\'a fait) et "I repaired my car" (je l\'ai fait moi-même).',
      de: '**Kausativkonstruktionen** drücken aus, dass jemand eine Handlung veranlasst, entweder durch eine andere Person oder indem man jemanden dazu bringt. "Have + Objekt + Partizip Perfekt" — das häufigste Kausativ: I had my car repaired (ein Mechaniker tat es für mich). "Get + Objekt + Partizip Perfekt" — informell: I got my hair cut. "Have + Person + Infinitiv ohne to" — jemanden etwas tun lassen: I had the plumber fix the leak. "Get + Person + to + Infinitiv" — überreden/organisieren: I got my friend to help me move. "Make + Person + Infinitiv ohne to" — zwingen: The teacher made the students rewrite the essay. "Let + Person + Infinitiv ohne to" — erlauben: He let me borrow his car. Im Passiv nimmt "make" "to": He was made to wait.\n"Have something happen" kann auch ein ungeplantes Ereignis ausdrücken: She had her wallet stolen (es passierte ihr, sie hat es nicht veranlasst).\nHäufiger Fehler: das Kausativ "I had my car repaired" (jemand anderes) mit "I repaired my car" (ich selbst) verwechseln.',
    },
    examples: [
      {
        sentence: 'I had my suit cleaned before the wedding.',
        translation: { en: 'I had my suit cleaned before the wedding.', es: 'Hice limpiar mi traje antes de la boda.', fr: 'J\'ai fait nettoyer mon costume avant le mariage.', de: 'Ich ließ meinen Anzug vor der Hochzeit reinigen.' },
      },
      {
        sentence: 'The teacher made the students rewrite the essay.',
        translation: { en: 'The teacher made the students rewrite the essay.', es: 'La profesora hizo que los estudiantes reescribieran el ensayo.', fr: 'La professeure a fait réécrire la dissertation aux étudiants.', de: 'Die Lehrerin ließ die Schüler den Aufsatz umschreiben.' },
      },
      {
        sentence: 'I got my friend to help me move.',
        translation: { en: 'I got my friend to help me move.', es: 'Conseguí que mi amigo me ayudara a mudarme.', fr: 'J\'ai convaincu mon ami de m\'aider à déménager.', de: 'Ich brachte meinen Freund dazu, mir beim Umzug zu helfen.' },
      },
    ],
  },

  // ─── C2 ───────────────────────────────────────────────────────────────

  en_c2_01: {
    rule: {
      en: 'Formal register in English uses specific linguistic features to create distance, objectivity, and authority.\nAdvanced connectors: furthermore (addition), nevertheless/nonetheless (contrast despite expectations), notwithstanding (in spite of), whereas (contrast), consequently (result), hitherto (until now), thereby (by that means), insofar as (to the extent that).\nImpersonal constructions avoid "I/you": "It is widely acknowledged that..." (not "Everyone knows"), "One might argue that..." (not "You could say"), "It has been suggested that..." (passive + reporting).\nHedging language softens claims: "It would appear that...", "This could arguably be attributed to...", "The evidence tends to suggest..." Avoid contractions (cannot, not can\'t), colloquialisms, and **phrasal verbs** (use "investigate" not "look into," "tolerate" not "put up with"). The **passive voice** is preferred in academic writing: "The experiment was conducted" (not "We conducted the experiment").\nCommon mistake: mixing formal and informal register within the same text.',
      es: 'El registro formal en inglés usa características lingüísticas específicas para crear distancia, objetividad y autoridad.\nConectores avanzados: furthermore (adición), nevertheless/nonetheless (contraste pese a expectativas), notwithstanding (a pesar de), whereas (contraste), consequently (resultado), hitherto (hasta ahora), thereby (por ese medio), insofar as (en la medida en que).\nConstrucciones impersonales evitan "I/you": "It is widely acknowledged that...", "One might argue that...", "It has been suggested that..." Lenguaje atenuador suaviza afirmaciones: "It would appear that...", "This could arguably be attributed to..." Evitar contracciones (cannot, no can\'t), coloquialismos y **phrasal verbs** (usar "investigate" no "look into"). La **voz pasiva** se prefiere en escritura académica.\nError frecuente: mezclar registro formal e informal en el mismo texto.',
      fr: 'Le registre formel en anglais utilise des caractéristiques linguistiques spécifiques pour créer distance, objectivité et autorité. Connecteurs avancés : furthermore (ajout), nevertheless/nonetheless (contraste malgré les attentes), notwithstanding (malgré), whereas (contraste), consequently (résultat), hitherto (jusqu\'ici), thereby (par ce moyen), insofar as (dans la mesure où). Constructions impersonnelles évitant "I/you" : "It is widely acknowledged that...", "One might argue that...", "It has been suggested that..." Langage de nuance : "It would appear that...", "This could arguably be attributed to..." Éviter les contractions (cannot, pas can\'t), les familiarités et les **phrasal verbs** (utiliser "investigate" plutôt que "look into"). La **voix passive** est préférée en écriture académique.\nErreur fréquente : mélanger registre formel et informel dans le même texte.',
      de: 'Das formelle Register im Englischen verwendet spezifische sprachliche Merkmale für Distanz, Objektivität und Autorität.\nGehobene Konnektoren: furthermore (Ergänzung), nevertheless/nonetheless (Kontrast trotz Erwartung), notwithstanding (trotz), whereas (Kontrast), consequently (Ergebnis), hitherto (bisher), thereby (dadurch), insofar as (insofern als). Unpersönliche Konstruktionen vermeiden "I/you": "It is widely acknowledged that...", "One might argue that...", "It has been suggested that..." Abschwächende Sprache mildert Aussagen: "It would appear that...", "This could arguably be attributed to..." Kontraktionen vermeiden (cannot, nicht can\'t), Umgangssprache und **Phrasal Verbs** (stattdessen "investigate" statt "look into"). Passiv wird im akademischen Schreiben bevorzugt.\nHäufiger Fehler: formelles und informelles Register im selben Text mischen.',
    },
    examples: [
      {
        sentence: 'It is widely acknowledged that education plays a crucial role in society.',
        translation: { en: 'It is widely acknowledged that education plays a crucial role in society.', es: 'Es ampliamente reconocido que la educación desempeña un papel crucial en la sociedad.', fr: 'Il est largement reconnu que l\'éducation joue un rôle crucial dans la société.', de: 'Es ist allgemein anerkannt, dass Bildung eine entscheidende Rolle in der Gesellschaft spielt.' },
      },
      {
        sentence: 'Nevertheless, the findings suggest a different conclusion.',
        translation: { en: 'Nevertheless, the findings suggest a different conclusion.', es: 'Sin embargo, los hallazgos sugieren una conclusión diferente.', fr: 'Néanmoins, les résultats suggèrent une conclusion différente.', de: 'Dennoch deuten die Ergebnisse auf eine andere Schlussfolgerung hin.' },
      },
      {
        sentence: 'One might argue that the benefits outweigh the drawbacks.',
        translation: { en: 'One might argue that the benefits outweigh the drawbacks.', es: 'Se podría argumentar que los beneficios superan las desventajas.', fr: 'On pourrait soutenir que les avantages l\'emportent sur les inconvénients.', de: 'Man könnte argumentieren, dass die Vorteile die Nachteile überwiegen.' },
      },
    ],
  },

  en_c2_02: {
    rule: {
      en: 'Advanced **reported speech** goes beyond basic tense shifting to use specific reporting verbs that capture the speaker\'s intention, tone, and speech act.\nEach verb has its own grammatical pattern: advise someone to do (She advised me to rest), warn someone not to do (He warned us not to go out), deny doing/having done (She denied having taken the money — gerund after deny), admit doing/to doing (He admitted making a mistake), suggest doing/that someone (should) do (I suggested going / I suggested that he go), insist on doing/that someone do (She insisted on paying / She insisted that he leave), accuse someone of doing (They accused him of cheating), congratulate someone on doing (I congratulated her on passing), remind someone to do (She reminded me to call), encourage someone to do (The coach encouraged us to keep trying), threaten to do (He threatened to leave), promise to do (She promised to help), offer to do (He offered to drive).\nCommon mistake: using the wrong pattern (*She denied to take the money — correct: She denied taking/having taken the money).',
      es: 'El **discurso indirecto** avanzado va más allá del cambio básico de tiempos para usar verbos de reporte específicos que capturan la intención, tono y acto de habla del hablante.\nCada verbo tiene su propio patrón gramatical: advise someone to do, warn someone not to do, deny doing/having done (She denied having taken the money — gerundio tras deny), admit doing/to doing, suggest doing/that someone (should) do, insist on doing/that someone do, accuse someone of doing, congratulate someone on doing, remind someone to do, encourage someone to do, threaten to do, promise to do, offer to do.\nError frecuente: usar el patrón incorrecto (*She denied to take the money — correcto: She denied taking/having taken the money).',
      fr: 'Le discours rapporté avancé va au-delà du simple changement de temps pour utiliser des verbes de rapport spécifiques qui capturent l\'intention, le ton et l\'acte de parole.\nChaque verbe a son propre schéma grammatical : advise someone to do, warn someone not to do, deny doing/having done (She denied having taken the money — gérondif après deny), admit doing/to doing, suggest doing/that someone (should) do, insist on doing/that someone do, accuse someone of doing, congratulate someone on doing, remind someone to do, encourage someone to do, threaten to do, promise to do, offer to do.\nErreur fréquente : utiliser le mauvais schéma (*She denied to take the money — correct : She denied taking/having taken the money).',
      de: 'Erweiterte **indirekte Rede** geht über einfache Zeitverschiebung hinaus und verwendet spezifische Berichtsverben, die die Absicht, den Ton und die Sprechhandlung des Sprechers erfassen.\nJedes Verb hat sein eigenes grammatisches Muster: advise someone to do, warn someone not to do, deny doing/having done (She denied having taken the money — Gerundium nach deny), admit doing/to doing, suggest doing/that someone (should) do, insist on doing/that someone do, accuse someone of doing, congratulate someone on doing, remind someone to do, encourage someone to do, threaten to do, promise to do, offer to do.\nHäufiger Fehler: das falsche Muster verwenden (*She denied to take the money — richtig: She denied taking/having taken the money).',
    },
    examples: [
      {
        sentence: 'She denied having taken the money.',
        translation: { en: 'She denied having taken the money.', es: 'Ella negó haber tomado el dinero.', fr: 'Elle a nié avoir pris l\'argent.', de: 'Sie bestritt, das Geld genommen zu haben.' },
      },
      {
        sentence: 'He warned me not to walk alone at night.',
        translation: { en: 'He warned me not to walk alone at night.', es: 'Me advirtió que no caminara solo por la noche.', fr: 'Il m\'a averti de ne pas marcher seul la nuit.', de: 'Er warnte mich davor, nachts allein zu gehen.' },
      },
      {
        sentence: 'The doctor advised her to rest for a week.',
        translation: { en: 'The doctor advised her to rest for a week.', es: 'El médico le aconsejó descansar una semana.', fr: 'Le médecin lui a conseillé de se reposer pendant une semaine.', de: 'Der Arzt riet ihr, eine Woche zu ruhen.' },
      },
    ],
  },

  en_c2_03: {
    rule: {
      en: 'Advanced conditional structures go beyond the standard if-clauses by using alternative conditional words and formal inversions. Unless = if...not: I won\'t go unless you come with me (= if you don\'t come).\nProvided that / As long as = only if (positive condition): You can borrow it as long as you return it by Friday.\nEven if = whether or not: Even if it rains, we\'ll go.\nSuppose/Supposing = what if: Suppose you lost your job, what would you do?\nWere to (formal hypothetical): If the company were to fail, thousands would lose their jobs (more formal/distant than "if the company failed"). Formal inversion replaces "if" by fronting the auxiliary: Should you need help, call me (= If you should need help). Were I to know the answer, I would tell you (= If I knew). Had I known, I would have come (= If I had known).\n"But for" + noun = "If it weren\'t for": But for your help, I would have failed.\nCommon mistake: using inversion in informal speech where it sounds overly stiff.',
      es: 'Las estructuras condicionales avanzadas van más allá de las cláusulas con if estándar usando palabras condicionales alternativas e inversiones formales. Unless = if...not: I won\'t go unless you come with me.\nProvided that / As long as = solo si: You can borrow it as long as you return it by Friday.\nEven if = ya sea que: Even if it rains, we\'ll go.\nSuppose/Supposing = qué si: Suppose you lost your job, what would you do?\nWere to (hipotético formal): If the company were to fail, thousands would lose their jobs. La inversión formal reemplaza "if" anteponiendo el auxiliar: Should you need help, call me. Were I to know the answer, I would tell you. Had I known, I would have come.\n"But for" + sustantivo = "Si no fuera por": But for your help, I would have failed.\nError frecuente: usar inversión en el habla informal donde suena demasiado rígida.',
      fr: 'Les structures conditionnelles avancées vont au-delà des propositions avec if standard en utilisant des mots conditionnels alternatifs et des inversions formelles. Unless = if...not : I won\'t go unless you come with me.\nProvided that / As long as = seulement si : You can borrow it as long as you return it by Friday.\nEven if = même si : Even if it rains, we\'ll go.\nSuppose/Supposing = et si : Suppose you lost your job, what would you do? Were to (hypothétique formel) : If the company were to fail, thousands would lose their jobs. L\'inversion formelle remplace "if" en antéposant l\'auxiliaire : Should you need help, call me. Were I to know the answer, I would tell you. Had I known, I would have come.\n"But for" + nom = "Sans" : But for your help, I would have failed.\nErreur fréquente : utiliser l\'inversion dans le langage courant où elle sonne trop guindée.',
      de: 'Fortgeschrittene Konditionalstrukturen gehen über Standard-If-Sätze hinaus durch alternative Konditionalwörter und formelle Inversionen. Unless = if...not: I won\'t go unless you come with me.\nProvided that / As long as = nur wenn: You can borrow it as long as you return it by Friday.\nEven if = selbst wenn: Even if it rains, we\'ll go.\nSuppose/Supposing = was wäre wenn: Suppose you lost your job, what would you do? Were to (formell hypothetisch): If the company were to fail, thousands would lose their jobs. Formelle Inversion ersetzt "if" durch Voranstellung des Hilfsverbs: Should you need help, call me. Were I to know the answer, I would tell you. Had I known, I would have come.\n"But for" + Nomen = "Ohne": But for your help, I would have failed.\nHäufiger Fehler: Inversion in der Umgangssprache verwenden, wo sie zu steif klingt.',
    },
    examples: [
      {
        sentence: 'You can borrow my car as long as you drive carefully.',
        translation: { en: 'You can borrow my car as long as you drive carefully.', es: 'Puedes tomar mi coche prestado siempre que conduzcas con cuidado.', fr: 'Tu peux emprunter ma voiture à condition de conduire prudemment.', de: 'Du kannst mein Auto leihen, solange du vorsichtig fährst.' },
      },
      {
        sentence: 'Should you require any further information, please do not hesitate to contact us.',
        translation: { en: 'Should you require any further information, please do not hesitate to contact us.', es: 'Si necesitara más información, no dude en contactarnos.', fr: 'Si vous avez besoin de plus d\'informations, n\'hésitez pas à nous contacter.', de: 'Sollten Sie weitere Informationen benötigen, zögern Sie nicht, uns zu kontaktieren.' },
      },
      {
        sentence: 'Were I to have more time, I would learn another language.',
        translation: { en: 'Were I to have more time, I would learn another language.', es: 'Si tuviera más tiempo, aprendería otro idioma.', fr: 'Si j\'avais plus de temps, j\'apprendrais une autre langue.', de: 'Hätte ich mehr Zeit, würde ich eine weitere Sprache lernen.' },
      },
    ],
  },

  en_c2_04: {
    rule: {
      en: '**Cleft sentences** and fronting are advanced emphasis techniques.\n**It-clefts**: "It was John who broke the window" (emphasizes JOHN, not someone else). "It is this problem that concerns me most" (emphasizes THIS PROBLEM).\n**What-clefts** (pseudo-clefts): "What I need is a holiday" (emphasizes the need). "What surprised me was her reaction" (emphasizes the surprise).\n**All-cleft**: "All I want is some peace and quiet" (emphasizes the simplicity of the desire).\nThe thing/reason cleft: "The reason I\'m late is that my car broke down." Fronting moves an element to the beginning for emphasis: "This problem, we must solve immediately" (object fronted). "Brilliant, she was" (complement fronted — informal). "Not a single word did he say" (negative fronting with inversion).\nThese structures allow writers and speakers to control information flow, placing known information first and new/important information in the emphasized position.\nCommon mistake: overusing **cleft sentences**, which makes prose sound overly dramatic or artificial.',
      es: 'Las oraciones hendidas y el fronting son técnicas avanzadas de énfasis.\n**It-clefts**: "It was John who broke the window" (enfatiza JOHN). "It is this problem that concerns me most." **What-clefts** (pseudo-hendidas): "What I need is a holiday" (enfatiza la necesidad). "What surprised me was her reaction." **All-cleft**: "All I want is some peace and quiet." The thing/reason cleft: "The reason I\'m late is that my car broke down." El fronting mueve un elemento al principio para énfasis: "This problem, we must solve immediately" (objeto antepuesto). "Not a single word did he say" (fronting negativo con inversión).\nEstas estructuras permiten controlar el flujo de información, colocando información conocida primero e información nueva/importante en la posición enfatizada.\nError frecuente: abusar de las oraciones hendidas, que hacen la prosa demasiado dramática o artificial.',
      fr: 'Les phrases clivées et le fronting sont des techniques d\'emphase avancées. **It-clefts** : "It was John who broke the window" (met l\'accent sur JOHN).\n**What-clefts** (pseudo-clivées) : "What I need is a holiday" (met l\'accent sur le besoin).\n**All-cleft** : "All I want is some peace and quiet." The thing/reason cleft : "The reason I\'m late is that my car broke down." Le fronting déplace un élément en début de phrase pour l\'emphase : "This problem, we must solve immediately" (objet antéposé). "Not a single word did he say" (fronting négatif avec inversion).\nCes structures permettent de contrôler le flux d\'information, plaçant l\'information connue en premier et l\'information nouvelle/importante en position emphatique.\nErreur fréquente : abuser des phrases clivées, ce qui rend la prose trop dramatique ou artificielle.',
      de: '**Spaltsätze** und Fronting sind fortgeschrittene Betonungstechniken. It-**Spaltsätze**: "It was John who broke the window" (betont JOHN). What-**Spaltsätze** (Pseudo-**Spaltsätze**): "What I need is a holiday" (betont den Bedarf). All-Spaltsatz: "All I want is some peace and quiet." The thing/reason Spaltsatz: "The reason I\'m late is that my car broke down." Fronting verschiebt ein Element an den Anfang zur Betonung: "This problem, we must solve immediately" (Objekt vorangestellt). "Not a single word did he say" (negatives Fronting mit Inversion).\nDiese Strukturen ermöglichen die Kontrolle des Informationsflusses, wobei bekannte Information zuerst und neue/wichtige Information in der betonten Position steht.\nHäufiger Fehler: **Spaltsätze** übermäßig verwenden, was die Prosa übertrieben dramatisch oder künstlich wirken lässt.',
    },
    examples: [
      {
        sentence: 'It was the manager who made the final decision.',
        translation: { en: 'It was the manager who made the final decision.', es: 'Fue el gerente quien tomó la decisión final.', fr: 'C\'est le directeur qui a pris la décision finale.', de: 'Es war der Manager, der die endgültige Entscheidung traf.' },
      },
      {
        sentence: 'What surprised me was her calm reaction.',
        translation: { en: 'What surprised me was her calm reaction.', es: 'Lo que me sorprendió fue su reacción tranquila.', fr: 'Ce qui m\'a surpris, c\'est sa réaction calme.', de: 'Was mich überraschte, war ihre ruhige Reaktion.' },
      },
      {
        sentence: 'Rarely do we see such dedication.',
        translation: { en: 'Rarely do we see such dedication.', es: 'Rara vez vemos tal dedicación.', fr: 'Rarement voyons-nous un tel dévouement.', de: 'Selten sehen wir solch eine Hingabe.' },
      },
    ],
  },

  en_c2_05: {
    rule: {
      en: 'At C2 level, the gerund vs infinitive distinction requires mastering verbs that change meaning depending on the form. Stop doing = cease the action permanently: He stopped smoking (= He quit smoking). Stop to do = pause one activity to start another: He stopped to smoke (= He paused what he was doing in order to have a cigarette). Remember doing = have a memory of a past action: I remember locking the door (= I can recall doing it). Remember to do = not forget a future obligation: Remember to lock the door (= Don\'t forget). Try doing = experiment to see what happens: Try adding more salt (= See if it improves). Try to do = make an effort to accomplish: I tried to open the door but it was stuck (= I attempted but failed). Regret doing = feel sorry about a past action: I regret telling her the truth (= I wish I hadn\'t). Regret to inform = formal present expression of bad news: I regret to inform you that your application was unsuccessful. Forget doing = lose the memory: I\'ll never forget meeting you. Forget to do = neglect: I forgot to call. Go on doing = continue the same activity. Go on to do = move to the next activity.\nCommon mistake: not recognizing the meaning shift when switching between forms.',
      es: 'A nivel C2, la distinción gerundio vs infinitivo requiere dominar los verbos que cambian de significado según la forma. Stop doing = cesar la acción permanentemente: He stopped smoking (= dejó de fumar). Stop to do = pausar una actividad para empezar otra: He stopped to smoke (= se detuvo para fumar). Remember doing = tener un recuerdo de una acción pasada: I remember locking the door. Remember to do = no olvidar una obligación futura: Remember to lock the door. Try doing = experimentar para ver qué pasa: Try adding more salt. Try to do = hacer un esfuerzo para lograr: I tried to open the door but it was stuck. Regret doing = lamentar una acción pasada: I regret telling her the truth. Regret to inform = expresión formal de malas noticias: I regret to inform you that your application was unsuccessful. Forget doing = perder el recuerdo: I\'ll never forget meeting you. Forget to do = descuidar: I forgot to call. Go on doing = continuar la misma actividad. Go on to do = pasar a la siguiente.\nError frecuente: no reconocer el cambio de significado al cambiar entre formas.',
      fr: 'Au niveau C2, la distinction gérondif vs infinitif exige la maîtrise des verbes qui changent de sens selon la forme. Stop doing = cesser l\'action définitivement : He stopped smoking. Stop to do = faire une pause pour faire autre chose : He stopped to smoke. Remember doing = avoir un souvenir d\'une action passée : I remember locking the door. Remember to do = ne pas oublier une obligation future : Remember to lock the door. Try doing = expérimenter : Try adding more salt. Try to do = faire un effort : I tried to open the door but it was stuck. Regret doing = regretter une action passée : I regret telling her the truth. Regret to inform = expression formelle de mauvaises nouvelles : I regret to inform you that your application was unsuccessful. Forget doing = perdre le souvenir : I\'ll never forget meeting you. Forget to do = négliger : I forgot to call. Go on doing = continuer la même activité. Go on to do = passer à la suivante.\nErreur fréquente : ne pas reconnaître le changement de sens en passant d\'une forme à l\'autre.',
      de: 'Auf C2-Niveau erfordert die Gerundium-vs-Infinitiv-Unterscheidung die Beherrschung von Verben, die je nach Form ihre Bedeutung ändern. Stop doing = die Handlung dauerhaft beenden: He stopped smoking (= Er hörte auf zu rauchen). Stop to do = eine Aktivität unterbrechen, um eine andere zu beginnen: He stopped to smoke (= Er hielt an, um zu rauchen). Remember doing = eine Erinnerung an eine vergangene Handlung haben: I remember locking the door. Remember to do = eine zukünftige Pflicht nicht vergessen: Remember to lock the door. Try doing = experimentieren: Try adding more salt. Try to do = sich bemühen: I tried to open the door but it was stuck. Regret doing = eine vergangene Handlung bereuen: I regret telling her the truth. Regret to inform = formeller Ausdruck schlechter Nachrichten: I regret to inform you that your application was unsuccessful. Forget doing = die Erinnerung verlieren: I\'ll never forget meeting you. Forget to do = versäumen: I forgot to call. Go on doing = dieselbe Aktivität fortsetzen. Go on to do = zur nächsten übergehen.\nHäufiger Fehler: den Bedeutungswechsel beim Formwechsel nicht erkennen.',
    },
    examples: [
      {
        sentence: 'I remember locking the door. (= I recall doing it)',
        translation: { en: 'I remember locking the door. (= I recall doing it)', es: 'Recuerdo haber cerrado la puerta. (= lo recuerdo)', fr: 'Je me souviens d\'avoir fermé la porte. (= je me le rappelle)', de: 'Ich erinnere mich daran, die Tür abgeschlossen zu haben. (= ich erinnere mich)' },
      },
      {
        sentence: 'Remember to lock the door when you leave. (= don\'t forget)',
        translation: { en: 'Remember to lock the door when you leave. (= don\'t forget)', es: 'Recuerda cerrar la puerta cuando salgas. (= no olvides)', fr: 'N\'oublie pas de fermer la porte en partant. (= n\'oublie pas)', de: 'Denk daran, die Tür abzuschließen, wenn du gehst. (= vergiss nicht)' },
      },
      {
        sentence: 'She stopped to buy a coffee. (= She paused in order to buy coffee)',
        translation: { en: 'She stopped to buy a coffee. (= She paused in order to buy coffee)', es: 'Se detuvo para comprar un café. (= hizo una pausa para comprar)', fr: 'Elle s\'est arrêtée pour acheter un café. (= elle a fait une pause pour acheter)', de: 'Sie hielt an, um einen Kaffee zu kaufen. (= sie machte eine Pause, um zu kaufen)' },
      },
    ],
  },

  en_c2_06: {
    rule: {
      en: 'Advanced **relative clauses** include reduced relatives, formal preposition placement, and quantifier constructions.\n**Reduced relatives** omit the pronoun and "be" verb: "The man sitting there" = "The man who is sitting there" (active participle). "The report written by the committee" = "The report which was written by the committee" (passive participle).\nFormal preposition + which/whom places the preposition before the pronoun: "The house in which I grew up" (formal) vs "The house I grew up in" (informal). "The colleague with whom I work" vs "The colleague I work with." Quantifier + of which/whom: "Several of whom were teachers," "Many of which had been damaged," "Neither of whom could help," "All of which suggests..." Nominal **relative clauses** with "whatever/whoever/wherever/however": Whatever you decide, I\'ll support you. Whoever finishes first can leave.\nThe distinction between "which" (referring to a specific thing) and "what" (= the thing that) is critical: "She told me what happened" (= the thing that happened), NOT *"She told me which happened."',
      es: 'Las cláusulas relativas avanzadas incluyen relativas reducidas, colocación formal de preposiciones y construcciones con cuantificadores.\nRelativas reducidas omiten el pronombre y "be": "The man sitting there" = "The man who is sitting there" (participio activo). "The report written by the committee" = "The report which was written by the committee" (participio pasivo).\nPreposición formal + which/whom coloca la preposición antes del pronombre: "The house in which I grew up" (formal) vs "The house I grew up in" (informal).\nCuantificador + of which/whom: "Several of whom were teachers," "Many of which had been damaged." Cláusulas relativas nominales con "whatever/whoever/wherever/however": Whatever you decide, I\'ll support you.\nLa distinción entre "which" (refiriéndose a algo específico) y "what" (= lo que) es crítica: "She told me what happened" (= lo que pasó), NO *"She told me which happened."',
      fr: 'Les propositions relatives avancées incluent les relatives réduites, le placement formel des prépositions et les constructions avec quantifieurs.\nRelatives réduites : on omet le pronom et "be" : "The man sitting there" = "The man who is sitting there" (participe actif). "The report written by the committee" = "The report which was written" (participe passif). Préposition formelle + which/whom : "The house in which I grew up" (formel) vs "The house I grew up in" (informel). Quantifieur + of which/whom : "Several of whom were teachers," "Many of which had been damaged." Relatives nominales avec "whatever/whoever/wherever/however" : Whatever you decide, I\'ll support you. La distinction entre "which" (se référant à quelque chose de spécifique) et "what" (= ce qui/que) est essentielle : "She told me what happened" (= ce qui s\'est passé), PAS *"She told me which happened."',
      de: 'Fortgeschrittene **Relativsätze** umfassen verkürzte **Relativsätze**, formelle Präpositionsstellung und Quantifikatorkonstruktionen.\nVerkürzte **Relativsätze** lassen Pronomen und "be" weg: "The man sitting there" = "The man who is sitting there" (aktives Partizip). "The report written by the committee" = "The report which was written" (passives Partizip). Formelle Präposition + which/whom stellt die Präposition vor das Pronomen: "The house in which I grew up" (formell) vs "The house I grew up in" (informell). Quantifikator + of which/whom: "Several of whom were teachers," "Many of which had been damaged." Nominale **Relativsätze** mit "whatever/whoever/wherever/however": Whatever you decide, I\'ll support you. Die Unterscheidung zwischen "which" (bezieht sich auf etwas Bestimmtes) und "what" (= das, was) ist entscheidend: "She told me what happened" (= das, was passierte), NICHT *"She told me which happened."',
    },
    examples: [
      {
        sentence: 'The passengers waiting at the gate were informed of the delay.',
        translation: { en: 'The passengers waiting at the gate were informed of the delay.', es: 'Los pasajeros que esperaban en la puerta fueron informados del retraso.', fr: 'Les passagers attendant à la porte ont été informés du retard.', de: 'Die am Gate wartenden Passagiere wurden über die Verspätung informiert.' },
      },
      {
        sentence: 'The company for which she works is based in London.',
        translation: { en: 'The company for which she works is based in London.', es: 'La empresa para la que trabaja tiene su sede en Londres.', fr: 'L\'entreprise pour laquelle elle travaille est basée à Londres.', de: 'Das Unternehmen, für das sie arbeitet, hat seinen Sitz in London.' },
      },
      {
        sentence: 'There were fifty guests, most of whom had travelled from abroad.',
        translation: { en: 'There were fifty guests, most of whom had travelled from abroad.', es: 'Había cincuenta invitados, la mayoría de los cuales habían viajado desde el extranjero.', fr: 'Il y avait cinquante invités, dont la plupart avaient voyagé depuis l\'étranger.', de: 'Es gab fünfzig Gäste, von denen die meisten aus dem Ausland angereist waren.' },
      },
    ],
  },

  en_c2_07: {
    rule: {
      en: 'C2 mastery review integrates all tenses and structures into fluent, nuanced English.\nAt this level, you should seamlessly combine: all 12 tenses (simple, continuous, perfect, perfect continuous × past, present, future), all 4 conditionals (0, 1, 2, 3) plus mixed conditionals and formal inversions, active and **passive voice** in all tenses including with modals and causatives, **reported speech** with specific reporting verbs and pattern awareness, **relative clauses** including reduced forms, formal preposition placement, and quantifier constructions, gerund vs infinitive with awareness of meaning changes, formal register including hedging, impersonal constructions, and advanced connectors, and emphasis techniques including **cleft sentences**, fronting, and negative inversion.\nThe mark of C2 is not just grammatical accuracy but stylistic range — knowing when formal is appropriate and when it would sound stilted, choosing between a phrasal verb and its Latinate equivalent based on register, and producing English that sounds natural to native speakers rather than merely correct.',
      es: 'El repaso de maestría C2 integra todos los tiempos y estructuras en un inglés fluido y matizado.\nA este nivel, debes combinar fluidamente: los 12 tiempos, los 4 condicionales más mixtos e inversiones formales, voz activa y pasiva en todos los tiempos, **discurso indirecto** con verbos de reporte específicos, cláusulas relativas en todas sus formas, gerundio vs infinitivo con conciencia de cambios de significado, registro formal y técnicas de énfasis.\nLa marca del C2 no es solo precisión gramatical sino variedad estilística — saber cuándo lo formal es apropiado y cuándo sonaría forzado, elegir entre un phrasal verb y su equivalente latino según el registro, y producir inglés que suene natural para hablantes nativos, no solo correcto.',
      fr: 'La révision de maîtrise C2 intègre tous les temps et structures dans un anglais fluide et nuancé. À ce niveau, vous devez combiner harmonieusement : les 12 temps, les 4 conditionnels plus les mixtes et inversions formelles, la voix active et passive à tous les temps, le discours rapporté avec des verbes de rapport spécifiques, les relatives dans toutes leurs formes, le gérondif vs l\'infinitif avec conscience des changements de sens, le registre formel et les techniques d\'emphase. La marque du C2 n\'est pas seulement la précision grammaticale mais l\'éventail stylistique — savoir quand le formel est approprié et quand il sonnerait guindé, choisir entre un phrasal verb et son équivalent latin selon le registre, et produire un anglais qui sonne naturel pour les natifs.',
      de: 'Die C2-Meisterschaftswiederholung integriert alle Zeiten und Strukturen in fließendes, nuanciertes Englisch.\nAuf diesem Niveau sollte man nahtlos kombinieren: alle 12 Zeiten, alle 4 Konditionale plus gemischte und formelle Inversionen, Aktiv und Passiv in allen Zeiten, **indirekte Rede** mit spezifischen Berichtsverben, **Relativsätze** in allen Formen, Gerundium vs Infinitiv mit Bewusstsein für Bedeutungswechsel, formelles Register und Betonungstechniken.\nDas Kennzeichen von C2 ist nicht nur grammatische Korrektheit, sondern stilistische Bandbreite — zu wissen, wann Formalität angemessen ist und wann sie gestelzt wirkt, zwischen Phrasal Verb und lateinischer Entsprechung je nach Register zu wählen, und Englisch zu produzieren, das für Muttersprachler natürlich klingt und nicht nur korrekt.',
    },
    examples: [
      {
        sentence: 'Had it not been for your help, I would never have succeeded.',
        translation: { en: 'Had it not been for your help, I would never have succeeded.', es: 'De no haber sido por tu ayuda, nunca habría tenido éxito.', fr: 'Sans votre aide, je n\'aurais jamais réussi.', de: 'Ohne deine Hilfe hätte ich niemals Erfolg gehabt.' },
      },
      {
        sentence: 'It is the dedication of the team that has made this project a success.',
        translation: { en: 'It is the dedication of the team that has made this project a success.', es: 'Es la dedicación del equipo lo que ha hecho de este proyecto un éxito.', fr: 'C\'est le dévouement de l\'équipe qui a fait de ce projet un succès.', de: 'Es ist das Engagement des Teams, das dieses Projekt zum Erfolg gemacht hat.' },
      },
      {
        sentence: 'Were she to be offered the position, she would undoubtedly accept.',
        translation: { en: 'Were she to be offered the position, she would undoubtedly accept.', es: 'Si le ofrecieran el puesto, sin duda lo aceptaría.', fr: 'Si on lui proposait le poste, elle accepterait sans aucun doute.', de: 'Würde ihr die Stelle angeboten, würde sie zweifellos annehmen.' },
      },
    ],
  },

  en_b2_08: {
    rule: {
      en: 'English discourse connectors link ideas: concession (however, nevertheless, nonetheless, yet, although, even though, despite + noun/-ing, in spite of), consequence (therefore, consequently, as a result, hence, thus, accordingly), contrast (in contrast, on the other hand, by contrast, whereas, on the contrary), addition (furthermore, moreover, in addition, besides, what is more).',
      es: 'Conectores discursivos ingleses: concesión (however, nevertheless, despite, although), consecuencia (therefore, consequently, as a result), contraste (in contrast, on the other hand, whereas), adición (furthermore, moreover, in addition, besides).',
      fr: 'Connecteurs discursifs anglais : concession (however, nevertheless, despite, although), conséquence (therefore, consequently, as a result), contraste (in contrast, on the other hand, whereas), addition (furthermore, moreover, in addition, besides).',
      de: 'Englische Diskurskonnektoren: Konzession (however, nevertheless, despite, although), Konsequenz (therefore, consequently, as a result), Kontrast (in contrast, on the other hand, whereas), Ergänzung (furthermore, moreover, in addition, besides).',
    },
    examples: [
      {
        sentence: 'Despite the rain, the event was a great success.',
        translation: { en: 'Despite the rain, the event was a great success.', es: 'A pesar de la lluvia, el evento fue un gran éxito.', fr: 'Malgré la pluie, l\'événement a été un grand succès.', de: 'Trotz des Regens war die Veranstaltung ein großer Erfolg.' },
      },
      {
        sentence: 'The salary is low. Furthermore, the working hours are long.',
        translation: { en: 'The salary is low. Furthermore, the working hours are long.', es: 'El salario es bajo. Además, las horas de trabajo son largas.', fr: 'Le salaire est bas. De plus, les heures de travail sont longues.', de: 'Das Gehalt ist niedrig. Darüber hinaus sind die Arbeitszeiten lang.' },
      },
    ],
  },
};
