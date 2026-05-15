import { GrammarExplanation } from '../../types/curriculum';

export const englishGrammarExplanations: Record<string, GrammarExplanation> = {
  // ─── A1 ───────────────────────────────────────────────────────────────

  en_a1_01: {
    rule: {
      en: 'In the present simple, add -s or -es to the verb for he/she/it. Other persons use the base form. Use do/does for questions and negatives.',
      es: 'En el presente simple, se añade -s o -es al verbo para he/she/it. Las demás personas usan la forma base. Se usa do/does para preguntas y negaciones.',
      fr: 'Au présent simple, on ajoute -s ou -es au verbe pour he/she/it. Les autres personnes utilisent la forme de base. On utilise do/does pour les questions et négations.',
      de: 'Im Simple Present wird -s oder -es an das Verb für he/she/it angehängt. Andere Personen verwenden die Grundform. Für Fragen und Verneinungen benutzt man do/does.',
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
      en: 'TO BE is conjugated: I am, you are, he/she/it is, we/they are. TO HAVE: I/you/we/they have, he/she/it has.',
      es: 'TO BE se conjuga: I am, you are, he/she/it is, we/they are. TO HAVE: I/you/we/they have, he/she/it has.',
      fr: 'TO BE se conjugue : I am, you are, he/she/it is, we/they are. TO HAVE : I/you/we/they have, he/she/it has.',
      de: 'TO BE wird konjugiert: I am, you are, he/she/it is, we/they are. TO HAVE: I/you/we/they have, he/she/it has.',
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
      en: 'Use "a" before consonant sounds, "an" before vowel sounds. Use "the" for specific or previously mentioned things. No article for general plurals and uncountables.',
      es: 'Se usa "a" antes de sonidos consonánticos, "an" antes de sonidos vocálicos. "The" para cosas específicas o ya mencionadas. Sin artículo para plurales generales e incontables.',
      fr: 'On utilise "a" devant un son consonne, "an" devant un son voyelle. "The" pour les choses spécifiques ou déjà mentionnées. Pas d\'article pour les pluriels généraux et les indénombrables.',
      de: 'Man verwendet "a" vor Konsonantenlauten, "an" vor Vokallauten. "The" für bestimmte oder bereits erwähnte Dinge. Kein Artikel bei allgemeinen Pluralformen und unzählbaren Nomen.',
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
      en: 'Some verbs have irregular third-person forms: go → goes, do → does, have → has, say → says. These must be memorized.',
      es: 'Algunos verbos tienen formas irregulares en tercera persona: go → goes, do → does, have → has, say → says. Hay que memorizarlos.',
      fr: 'Certains verbes ont des formes irrégulières à la troisième personne : go → goes, do → does, have → has, say → says. Il faut les mémoriser.',
      de: 'Manche Verben haben unregelmäßige Formen in der dritten Person: go → goes, do → does, have → has, say → says. Diese muss man auswendig lernen.',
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
        sentence: 'He says hello every morning.',
        translation: { en: 'He says hello every morning.', es: 'Él dice hola cada mañana.', fr: 'Il dit bonjour chaque matin.', de: 'Er sagt jeden Morgen Hallo.' },
      },
    ],
  },

  en_a1_05: {
    rule: {
      en: 'The present continuous is formed with am/is/are + verb-ing. It describes actions happening right now or temporary situations.',
      es: 'El presente continuo se forma con am/is/are + verbo-ing. Describe acciones que ocurren ahora mismo o situaciones temporales.',
      fr: 'Le présent continu se forme avec am/is/are + verbe-ing. Il décrit des actions en cours ou des situations temporaires.',
      de: 'Das Present Continuous wird mit am/is/are + Verb-ing gebildet. Es beschreibt Handlungen, die gerade stattfinden, oder vorübergehende Situationen.',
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
      en: 'Use present simple for habits, routines, and general facts. Use present continuous for actions happening now or temporary situations. Some verbs (know, like, want) are rarely used in continuous form.',
      es: 'Se usa el presente simple para hábitos, rutinas y hechos generales. El presente continuo para acciones que ocurren ahora o situaciones temporales. Algunos verbos (know, like, want) rara vez se usan en forma continua.',
      fr: 'On utilise le présent simple pour les habitudes, routines et faits généraux. Le présent continu pour les actions en cours ou temporaires. Certains verbes (know, like, want) sont rarement utilisés au continu.',
      de: 'Das Simple Present wird für Gewohnheiten, Routinen und allgemeine Fakten verwendet. Das Present Continuous für Handlungen, die gerade passieren, oder vorübergehende Situationen. Manche Verben (know, like, want) werden selten in der Verlaufsform benutzt.',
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
      en: 'Countable nouns have singular and plural forms (a book, two books). Uncountable nouns have no plural (water, information). Use "much" and "how much" with uncountable; "many" and "how many" with countable. "Some" and "any" work with both.',
      es: 'Los sustantivos contables tienen singular y plural (a book, two books). Los incontables no tienen plural (water, information). Se usa "much/how much" con incontables; "many/how many" con contables. "Some" y "any" funcionan con ambos.',
      fr: 'Les noms dénombrables ont un singulier et un pluriel (a book, two books). Les indénombrables n\'ont pas de pluriel (water, information). On utilise "much/how much" avec les indénombrables ; "many/how many" avec les dénombrables. "Some" et "any" fonctionnent avec les deux.',
      de: 'Zählbare Nomen haben Singular und Plural (a book, two books). Unzählbare Nomen haben keinen Plural (water, information). Man verwendet "much/how much" bei unzählbaren; "many/how many" bei zählbaren. "Some" und "any" funktionieren mit beiden.',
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
      en: 'Review: present simple for habits and facts (I work), present continuous for now (I am working). Remember: third-person -s (he works), do/does for questions, am/is/are + -ing for continuous.',
      es: 'Repaso: presente simple para hábitos y hechos (I work), presente continuo para ahora (I am working). Recuerda: -s en tercera persona (he works), do/does para preguntas, am/is/are + -ing para continuo.',
      fr: 'Révision : présent simple pour les habitudes et faits (I work), présent continu pour maintenant (I am working). Rappel : -s à la troisième personne (he works), do/does pour les questions, am/is/are + -ing pour le continu.',
      de: 'Wiederholung: Simple Present für Gewohnheiten und Fakten (I work), Present Continuous für jetzt (I am working). Merke: -s in der dritten Person (he works), do/does für Fragen, am/is/are + -ing für Verlaufsform.',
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
    ],
  },

  // ─── A2 ───────────────────────────────────────────────────────────────

  en_a2_01: {
    rule: {
      en: 'The past simple of regular verbs is formed by adding -ed to the base form. Use "did" for questions and negatives, with the base form of the verb.',
      es: 'El pasado simple de los verbos regulares se forma añadiendo -ed a la forma base. Se usa "did" para preguntas y negaciones, con la forma base del verbo.',
      fr: 'Le passé simple des verbes réguliers se forme en ajoutant -ed à la forme de base. On utilise "did" pour les questions et négations, avec la forme de base du verbe.',
      de: 'Das Simple Past regelmäßiger Verben wird gebildet, indem man -ed an die Grundform anhängt. Für Fragen und Verneinungen verwendet man "did" mit der Grundform des Verbs.',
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
      en: 'Many common verbs have irregular past forms that must be memorized: go → went, see → saw, come → came, take → took, give → gave, eat → ate, drink → drank, write → wrote, speak → spoke, read → read.',
      es: 'Muchos verbos comunes tienen formas irregulares en pasado que hay que memorizar: go → went, see → saw, come → came, take → took, give → gave, eat → ate, drink → drank, write → wrote, speak → spoke, read → read.',
      fr: 'Beaucoup de verbes courants ont des formes irrégulières au passé qu\'il faut mémoriser : go → went, see → saw, come → came, take → took, give → gave, eat → ate, drink → drank, write → wrote, speak → spoke, read → read.',
      de: 'Viele häufige Verben haben unregelmäßige Vergangenheitsformen, die man auswendig lernen muss: go → went, see → saw, come → came, take → took, give → gave, eat → ate, drink → drank, write → wrote, speak → spoke, read → read.',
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
      en: 'The past continuous is formed with was/were + verb-ing. It describes actions that were in progress at a specific time in the past.',
      es: 'El pasado continuo se forma con was/were + verbo-ing. Describe acciones que estaban en progreso en un momento específico del pasado.',
      fr: 'Le passé continu se forme avec was/were + verbe-ing. Il décrit des actions qui étaient en cours à un moment précis du passé.',
      de: 'Das Past Continuous wird mit was/were + Verb-ing gebildet. Es beschreibt Handlungen, die zu einem bestimmten Zeitpunkt in der Vergangenheit im Gange waren.',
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
    ],
  },

  en_a2_04: {
    rule: {
      en: 'Use past simple for completed actions and main events. Use past continuous for background actions or actions interrupted by another event. "While" often introduces the continuous; "when" often introduces the simple.',
      es: 'Se usa el pasado simple para acciones completadas y eventos principales. El pasado continuo para acciones de fondo o interrumpidas. "While" suele introducir el continuo; "when" el simple.',
      fr: 'On utilise le passé simple pour les actions terminées et les événements principaux. Le passé continu pour les actions d\'arrière-plan ou interrompues. "While" introduit souvent le continu ; "when" le simple.',
      de: 'Das Simple Past wird für abgeschlossene Handlungen und Hauptereignisse verwendet. Das Past Continuous für Hintergrundhandlungen oder unterbrochene Handlungen. "While" leitet oft die Verlaufsform ein; "when" die einfache Form.',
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
      en: 'Comparatives: short adjectives add -er (taller), long adjectives use "more" (more beautiful). Superlatives: short adjectives add -est (tallest), long adjectives use "most" (most beautiful). Irregular: good → better → best, bad → worse → worst.',
      es: 'Comparativos: adjetivos cortos añaden -er (taller), largos usan "more" (more beautiful). Superlativos: cortos añaden -est (tallest), largos usan "most" (most beautiful). Irregulares: good → better → best, bad → worse → worst.',
      fr: 'Comparatifs : les adjectifs courts ajoutent -er (taller), les longs utilisent "more" (more beautiful). Superlatifs : les courts ajoutent -est (tallest), les longs utilisent "most" (most beautiful). Irréguliers : good → better → best, bad → worse → worst.',
      de: 'Komparativ: kurze Adjektive erhalten -er (taller), lange verwenden "more" (more beautiful). Superlativ: kurze erhalten -est (tallest), lange verwenden "most" (most beautiful). Unregelmäßig: good → better → best, bad → worse → worst.',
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
      en: 'Prepositions of time: "at" for clock times and holidays (at 5 pm, at Christmas), "in" for months, years, seasons (in June, in 2024), "on" for days and dates (on Monday, on 5th May). Prepositions of place: "at" for a point (at the bus stop), "in" for enclosed spaces (in the room), "on" for surfaces (on the table).',
      es: 'Preposiciones de tiempo: "at" para horas y festividades (at 5 pm, at Christmas), "in" para meses, años, estaciones (in June, in 2024), "on" para días y fechas (on Monday, on 5th May). De lugar: "at" para un punto (at the bus stop), "in" para espacios cerrados (in the room), "on" para superficies (on the table).',
      fr: 'Prépositions de temps : "at" pour les heures et fêtes (at 5 pm, at Christmas), "in" pour les mois, années, saisons (in June, in 2024), "on" pour les jours et dates (on Monday, on 5th May). De lieu : "at" pour un point (at the bus stop), "in" pour les espaces fermés (in the room), "on" pour les surfaces (on the table).',
      de: 'Zeitpräpositionen: "at" für Uhrzeiten und Feiertage (at 5 pm, at Christmas), "in" für Monate, Jahre, Jahreszeiten (in June, in 2024), "on" für Tage und Daten (on Monday, on 5th May). Ortspräpositionen: "at" für einen Punkt (at the bus stop), "in" für geschlossene Räume (in the room), "on" für Oberflächen (on the table).',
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
      en: '"Will" is used for spontaneous decisions, predictions, and promises. "Going to" (am/is/are going to + verb) is used for pre-planned intentions and predictions based on evidence.',
      es: '"Will" se usa para decisiones espontáneas, predicciones y promesas. "Going to" (am/is/are going to + verbo) se usa para intenciones planificadas y predicciones basadas en evidencia.',
      fr: '"Will" s\'utilise pour les décisions spontanées, prédictions et promesses. "Going to" (am/is/are going to + verbe) s\'utilise pour les intentions planifiées et prédictions basées sur des preuves.',
      de: '"Will" wird für spontane Entscheidungen, Vorhersagen und Versprechen verwendet. "Going to" (am/is/are going to + Verb) wird für geplante Absichten und Vorhersagen basierend auf Anzeichen verwendet.',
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
      en: 'Review: past simple for completed actions (I went), past continuous for background actions (I was going). Regular past: add -ed. Irregular past: memorize forms. Questions with did + base form.',
      es: 'Repaso: pasado simple para acciones completadas (I went), pasado continuo para acciones de fondo (I was going). Pasado regular: añadir -ed. Pasado irregular: memorizar formas. Preguntas con did + forma base.',
      fr: 'Révision : passé simple pour les actions terminées (I went), passé continu pour les actions d\'arrière-plan (I was going). Passé régulier : ajouter -ed. Passé irrégulier : mémoriser les formes. Questions avec did + forme de base.',
      de: 'Wiederholung: Simple Past für abgeschlossene Handlungen (I went), Past Continuous für Hintergrundhandlungen (I was going). Regelmäßige Vergangenheit: -ed anhängen. Unregelmäßige: Formen auswendig lernen. Fragen mit did + Grundform.',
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
    ],
  },

  en_a2_09: {
    rule: {
      en: '"Used to + infinitive" describes past habits or states that are no longer true. Negative: didn\'t use to (no -d). Questions: Did you use to...? Don\'t confuse with "be used to + -ing" (be accustomed to) or "get used to + -ing" (become accustomed to).',
      es: '"Used to + infinitivo" describe habitos o estados pasados que ya no son ciertos. Negativo: didn\'t use to. No confundir con "be used to + -ing" (estar acostumbrado a).',
      fr: '"Used to + infinitif" decrit des habitudes ou etats passes qui ne sont plus vrais. Negatif : didn\'t use to. Ne pas confondre avec "be used to + -ing" (etre habitue a).',
      de: '"Used to + Infinitiv" beschreibt vergangene Gewohnheiten, die nicht mehr zutreffen. Verneint: didn\'t use to. Nicht verwechseln mit "be used to + -ing" (gewöhnt sein an).',
    },
    examples: [
      {
        sentence: 'I used to play tennis every day.',
        translation: { en: 'I used to play tennis every day.', es: 'Solia jugar al tenis todos los dias.', fr: 'J\'avais l\'habitude de jouer au tennis tous les jours.', de: 'Ich habe früher jeden Tag Tennis gespielt.' },
      },
      {
        sentence: 'She didn\'t use to like coffee.',
        translation: { en: 'She didn\'t use to like coffee.', es: 'A ella no le gustaba el cafe antes.', fr: 'Elle n\'aimait pas le cafe avant.', de: 'Sie mochte früher keinen Kaffee.' },
      },
      {
        sentence: 'I am used to waking up early.',
        translation: { en: 'I am used to waking up early.', es: 'Estoy acostumbrado a levantarme temprano.', fr: 'J\'ai l\'habitude de me lever tot.', de: 'Ich bin es gewohnt, früh aufzustehen.' },
      },
    ],
  },

  // ─── B1 ───────────────────────────────────────────────────────────────

  en_b1_01: {
    rule: {
      en: 'The present perfect is formed with have/has + past participle. It connects past actions to the present: experience (I have visited Paris), unfinished time (I have eaten today), and recent events (She has just left).',
      es: 'El presente perfecto se forma con have/has + participio pasado. Conecta acciones pasadas con el presente: experiencia (I have visited Paris), tiempo inacabado (I have eaten today) y eventos recientes (She has just left).',
      fr: 'Le present perfect se forme avec have/has + participe passé. Il relie des actions passées au présent : expérience (I have visited Paris), temps inachevé (I have eaten today) et événements récents (She has just left).',
      de: 'Das Present Perfect wird mit have/has + Partizip Perfekt gebildet. Es verbindet vergangene Handlungen mit der Gegenwart: Erfahrung (I have visited Paris), unabgeschlossene Zeiträume (I have eaten today) und kürzliche Ereignisse (She has just left).',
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
      en: 'Use present perfect for unspecified past time or when the time is not important (I have seen that film). Use past simple when the time is specified (I saw that film yesterday). Key markers: already/yet/just/ever/never → perfect; yesterday/last week/in 2020 → simple.',
      es: 'Se usa el presente perfecto para tiempo pasado no especificado o cuando el tiempo no importa (I have seen that film). El pasado simple cuando el tiempo es específico (I saw that film yesterday). Marcadores: already/yet/just/ever/never → perfecto; yesterday/last week/in 2020 → simple.',
      fr: 'On utilise le present perfect pour un temps passé non précisé ou quand le moment n\'est pas important (I have seen that film). Le passé simple quand le temps est précisé (I saw that film yesterday). Marqueurs : already/yet/just/ever/never → perfect ; yesterday/last week/in 2020 → simple.',
      de: 'Das Present Perfect wird für unbestimmte Vergangenheit verwendet oder wenn die Zeit unwichtig ist (I have seen that film). Das Simple Past wenn die Zeit angegeben ist (I saw that film yesterday). Signalwörter: already/yet/just/ever/never → Perfect; yesterday/last week/in 2020 → Simple.',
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
    ],
  },

  en_b1_03: {
    rule: {
      en: 'First conditional (real/possible): If + present simple, will + base form. Used for likely future situations. Second conditional (unreal/hypothetical): If + past simple, would + base form. Used for unlikely or imaginary situations.',
      es: 'Primer condicional (real/posible): If + presente simple, will + forma base. Para situaciones futuras probables. Segundo condicional (irreal/hipotético): If + pasado simple, would + forma base. Para situaciones improbables o imaginarias.',
      fr: 'Premier conditionnel (réel/possible) : If + présent simple, will + forme de base. Pour les situations futures probables. Deuxième conditionnel (irréel/hypothétique) : If + passé simple, would + forme de base. Pour les situations improbables ou imaginaires.',
      de: 'Erster Konditional (real/möglich): If + Simple Present, will + Grundform. Für wahrscheinliche zukünftige Situationen. Zweiter Konditional (irreal/hypothetisch): If + Simple Past, would + Grundform. Für unwahrscheinliche oder imaginäre Situationen.',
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
      en: 'Modal verbs: can/could (ability, permission), may/might (possibility), must (strong obligation, logical deduction), should (advice, recommendation). Modals are followed by the base form and do not change for person.',
      es: 'Verbos modales: can/could (habilidad, permiso), may/might (posibilidad), must (obligación fuerte, deducción lógica), should (consejo, recomendación). Los modales van seguidos de la forma base y no cambian según la persona.',
      fr: 'Verbes modaux : can/could (capacité, permission), may/might (possibilité), must (obligation forte, déduction logique), should (conseil, recommandation). Les modaux sont suivis de la forme de base et ne changent pas selon la personne.',
      de: 'Modalverben: can/could (Fähigkeit, Erlaubnis), may/might (Möglichkeit), must (starke Verpflichtung, logische Schlussfolgerung), should (Rat, Empfehlung). Modalverben werden von der Grundform gefolgt und ändern sich nicht nach Person.',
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
      en: 'The passive voice is formed with be + past participle. The focus shifts from who does the action to what receives it. Present: is/are + pp (The letter is written). Past: was/were + pp (The letter was written). Continuous: is/are being + pp.',
      es: 'La voz pasiva se forma con be + participio pasado. El enfoque cambia de quién realiza la acción a qué la recibe. Presente: is/are + pp. Pasado: was/were + pp. Continuo: is/are being + pp.',
      fr: 'La voix passive se forme avec be + participe passé. L\'accent passe de qui fait l\'action à ce qui la reçoit. Présent : is/are + pp. Passé : was/were + pp. Continu : is/are being + pp.',
      de: 'Das Passiv wird mit be + Partizip Perfekt gebildet. Der Fokus verschiebt sich von wer die Handlung ausführt zu was sie empfängt. Präsens: is/are + pp. Vergangenheit: was/were + pp. Verlaufsform: is/are being + pp.',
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
      en: 'Relative clauses add information about a noun. "Who" for people, "which" for things, "that" for both, "whose" for possession, "where" for places. Defining clauses (no commas) are essential; non-defining clauses (with commas) add extra information.',
      es: 'Las cláusulas relativas añaden información sobre un sustantivo. "Who" para personas, "which" para cosas, "that" para ambos, "whose" para posesión, "where" para lugares. Las definitorias (sin comas) son esenciales; las no definitorias (con comas) añaden información extra.',
      fr: 'Les propositions relatives ajoutent des informations sur un nom. "Who" pour les personnes, "which" pour les choses, "that" pour les deux, "whose" pour la possession, "where" pour les lieux. Les définissantes (sans virgules) sont essentielles ; les non définissantes (avec virgules) ajoutent des informations supplémentaires.',
      de: 'Relativsätze fügen Informationen über ein Nomen hinzu. "Who" für Personen, "which" für Dinge, "that" für beides, "whose" für Besitz, "where" für Orte. Bestimmende Sätze (ohne Kommas) sind wesentlich; nicht-bestimmende (mit Kommas) fügen Zusatzinformationen hinzu.',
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
      en: 'Some verbs are followed by a gerund (-ing): enjoy, avoid, finish, mind, suggest. Others by an infinitive (to + verb): want, decide, hope, plan, agree. Some accept both with a change in meaning: stop doing (cease) vs stop to do (pause in order to).',
      es: 'Algunos verbos van seguidos de gerundio (-ing): enjoy, avoid, finish, mind, suggest. Otros de infinitivo (to + verbo): want, decide, hope, plan, agree. Algunos aceptan ambos con cambio de significado: stop doing (cesar) vs stop to do (detenerse para).',
      fr: 'Certains verbes sont suivis du gérondif (-ing) : enjoy, avoid, finish, mind, suggest. D\'autres de l\'infinitif (to + verbe) : want, decide, hope, plan, agree. Certains acceptent les deux avec un changement de sens : stop doing (cesser) vs stop to do (s\'arrêter pour).',
      de: 'Manche Verben werden vom Gerundium (-ing) gefolgt: enjoy, avoid, finish, mind, suggest. Andere vom Infinitiv (to + Verb): want, decide, hope, plan, agree. Manche akzeptieren beides mit Bedeutungsunterschied: stop doing (aufhören) vs stop to do (anhalten, um zu).',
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
      en: 'Review: choose correctly between present simple, present continuous, past simple, past continuous, present perfect, will, and going to. Pay attention to time markers and context to select the right tense.',
      es: 'Repaso: elige correctamente entre presente simple, presente continuo, pasado simple, pasado continuo, presente perfecto, will y going to. Presta atención a los marcadores temporales y al contexto para elegir el tiempo correcto.',
      fr: 'Révision : choisissez correctement entre présent simple, présent continu, passé simple, passé continu, present perfect, will et going to. Faites attention aux marqueurs temporels et au contexte pour choisir le bon temps.',
      de: 'Wiederholung: Wähle korrekt zwischen Simple Present, Present Continuous, Simple Past, Past Continuous, Present Perfect, will und going to. Achte auf Zeitangaben und Kontext, um die richtige Zeitform zu wählen.',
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
    ],
  },

  // ─── B2 ───────────────────────────────────────────────────────────────

  en_b2_01: {
    rule: {
      en: 'The past perfect (had + past participle) describes an action that happened before another past action. It establishes the earlier of two past events.',
      es: 'El pasado perfecto (had + participio pasado) describe una acción que ocurrió antes de otra acción pasada. Establece la más temprana de dos eventos pasados.',
      fr: 'Le past perfect (had + participe passé) décrit une action qui s\'est produite avant une autre action passée. Il établit le plus ancien de deux événements passés.',
      de: 'Das Past Perfect (had + Partizip Perfekt) beschreibt eine Handlung, die vor einer anderen vergangenen Handlung stattfand. Es legt die frühere von zwei vergangenen Ereignissen fest.',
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
      en: 'Advanced present perfect: use "for" with a duration (for three years), "since" with a starting point (since 2020). "Just" for very recent, "already" for sooner than expected, "yet" in questions and negatives. Present perfect continuous (have been + -ing) emphasizes the duration of an ongoing action.',
      es: 'Presente perfecto avanzado: "for" con duración (for three years), "since" con punto de inicio (since 2020). "Just" para muy reciente, "already" para antes de lo esperado, "yet" en preguntas y negaciones. Presente perfecto continuo (have been + -ing) enfatiza la duración de una acción en curso.',
      fr: 'Present perfect avancé : "for" avec une durée (for three years), "since" avec un point de départ (since 2020). "Just" pour très récent, "already" pour plus tôt que prévu, "yet" dans les questions et négations. Present perfect continu (have been + -ing) souligne la durée d\'une action en cours.',
      de: 'Erweitertes Present Perfect: "for" mit Dauer (for three years), "since" mit Startpunkt (since 2020). "Just" für gerade eben, "already" für früher als erwartet, "yet" in Fragen und Verneinungen. Present Perfect Continuous (have been + -ing) betont die Dauer einer laufenden Handlung.',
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
      en: 'Third conditional (past unreal): If + past perfect, would have + past participle. It describes hypothetical results of past events that did not happen. Mixed conditionals combine different time frames: If + past perfect, would + base form (past condition, present result).',
      es: 'Tercer condicional (pasado irreal): If + pasado perfecto, would have + participio pasado. Describe resultados hipotéticos de eventos pasados que no ocurrieron. Condicionales mixtas combinan diferentes marcos temporales: If + pasado perfecto, would + forma base (condición pasada, resultado presente).',
      fr: 'Troisième conditionnel (passé irréel) : If + past perfect, would have + participe passé. Il décrit des résultats hypothétiques d\'événements passés qui ne se sont pas produits. Les conditionnels mixtes combinent des cadres temporels différents : If + past perfect, would + forme de base (condition passée, résultat présent).',
      de: 'Dritter Konditional (irreale Vergangenheit): If + Past Perfect, would have + Partizip Perfekt. Er beschreibt hypothetische Ergebnisse vergangener Ereignisse, die nicht stattfanden. Gemischte Konditionale kombinieren verschiedene Zeitrahmen: If + Past Perfect, would + Grundform (vergangene Bedingung, gegenwärtiges Ergebnis).',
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
    ],
  },

  en_b2_04: {
    rule: {
      en: 'In reported speech, tenses shift back: present → past, past → past perfect, will → would. Pronouns and time expressions also change. "He said: \'I am tired\'" → "He said that he was tired." Questions become statements with normal word order.',
      es: 'En el estilo indirecto, los tiempos retroceden: presente → pasado, pasado → pasado perfecto, will → would. Los pronombres y expresiones de tiempo también cambian. "He said: \'I am tired\'" → "He said that he was tired." Las preguntas se convierten en afirmaciones con orden normal.',
      fr: 'Au discours rapporté, les temps reculent : présent → passé, passé → past perfect, will → would. Les pronoms et expressions de temps changent aussi. "He said: \'I am tired\'" → "He said that he was tired." Les questions deviennent des affirmations avec un ordre normal.',
      de: 'In der indirekten Rede verschieben sich die Zeiten zurück: Präsens → Vergangenheit, Vergangenheit → Past Perfect, will → would. Pronomen und Zeitausdrücke ändern sich ebenfalls. "He said: \'I am tired\'" → "He said that he was tired." Fragen werden zu Aussagen mit normaler Wortstellung.',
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
      en: 'Advanced passive: with modals (It must be done, It should be repaired). Get-passive for informal speech (He got fired). Causative "have/get something done" when someone else does the action for you (I had my car repaired).',
      es: 'Pasiva avanzada: con modales (It must be done, It should be repaired). Get-passive para registro informal (He got fired). Causativo "have/get something done" cuando alguien hace la acción por ti (I had my car repaired).',
      fr: 'Passif avancé : avec les modaux (It must be done, It should be repaired). Get-passive pour le registre informel (He got fired). Causatif "have/get something done" quand quelqu\'un fait l\'action pour vous (I had my car repaired).',
      de: 'Erweitertes Passiv: mit Modalverben (It must be done, It should be repaired). Get-Passiv für informelle Sprache (He got fired). Kausativ "have/get something done", wenn jemand anderes die Handlung für einen ausführt (I had my car repaired).',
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
      en: 'Phrasal verbs combine a verb with a preposition or adverb to create a new meaning. Some are separable (turn off the light / turn the light off), others are inseparable (look after the children). Common ones: give up (quit), look after (care for), put off (postpone), turn down (reject), carry on (continue).',
      es: 'Los phrasal verbs combinan un verbo con una preposición o adverbio para crear un nuevo significado. Algunos son separables (turn off the light / turn the light off), otros inseparables (look after the children). Comunes: give up (abandonar), look after (cuidar), put off (posponer), turn down (rechazar), carry on (continuar).',
      fr: 'Les phrasal verbs combinent un verbe avec une préposition ou adverbe pour créer un nouveau sens. Certains sont séparables (turn off the light / turn the light off), d\'autres inséparables (look after the children). Courants : give up (abandonner), look after (s\'occuper de), put off (reporter), turn down (refuser), carry on (continuer).',
      de: 'Phrasal Verbs verbinden ein Verb mit einer Präposition oder einem Adverb und bilden eine neue Bedeutung. Manche sind trennbar (turn off the light / turn the light off), andere untrennbar (look after the children). Häufige: give up (aufgeben), look after (sich kümmern um), put off (verschieben), turn down (ablehnen), carry on (weitermachen).',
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
      en: 'Many adjectives, verbs, and nouns require specific prepositions: interested in, good at, depend on, afraid of, apologize for, believe in, succeed in, responsible for. These dependent prepositions must be memorized.',
      es: 'Muchos adjetivos, verbos y sustantivos requieren preposiciones específicas: interested in, good at, depend on, afraid of, apologize for, believe in, succeed in, responsible for. Estas preposiciones dependientes hay que memorizarlas.',
      fr: 'De nombreux adjectifs, verbes et noms nécessitent des prépositions spécifiques : interested in, good at, depend on, afraid of, apologize for, believe in, succeed in, responsible for. Ces prépositions dépendantes doivent être mémorisées.',
      de: 'Viele Adjektive, Verben und Nomen erfordern bestimmte Präpositionen: interested in, good at, depend on, afraid of, apologize for, believe in, succeed in, responsible for. Diese abhängigen Präpositionen muss man auswendig lernen.',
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
      en: 'Future perfect (will have + past participle) describes an action completed before a future point: "By 2030, I will have finished." Future continuous (will be + -ing) describes an action in progress at a future time: "At 8 pm, I will be studying."',
      es: 'El futuro perfecto (will have + participio pasado) describe una acción completada antes de un punto futuro: "By 2030, I will have finished." El futuro continuo (will be + -ing) describe una acción en progreso en un momento futuro: "At 8 pm, I will be studying."',
      fr: 'Le futur antérieur (will have + participe passé) décrit une action accomplie avant un point futur : "By 2030, I will have finished." Le futur continu (will be + -ing) décrit une action en cours à un moment futur : "At 8 pm, I will be studying."',
      de: 'Das Future Perfect (will have + Partizip Perfekt) beschreibt eine Handlung, die vor einem zukünftigen Zeitpunkt abgeschlossen sein wird: "By 2030, I will have finished." Das Future Continuous (will be + -ing) beschreibt eine laufende Handlung zu einem zukünftigen Zeitpunkt: "At 8 pm, I will be studying."',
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
      en: 'Advanced modal deductions about the past: must have + pp (certain something happened), can\'t have + pp (certain it didn\'t happen), might/could have + pp (possible). Should have + pp expresses regret or criticism about the past.',
      es: 'Deducciones modales avanzadas sobre el pasado: must have + pp (seguridad de que algo ocurrió), can\'t have + pp (seguridad de que no ocurrió), might/could have + pp (posibilidad). Should have + pp expresa arrepentimiento o crítica sobre el pasado.',
      fr: 'Déductions modales avancées sur le passé : must have + pp (certitude que quelque chose s\'est passé), can\'t have + pp (certitude que non), might/could have + pp (possibilité). Should have + pp exprime le regret ou la critique sur le passé.',
      de: 'Erweiterte modale Schlussfolgerungen über die Vergangenheit: must have + pp (Gewissheit, dass etwas geschah), can\'t have + pp (Gewissheit, dass es nicht geschah), might/could have + pp (Möglichkeit). Should have + pp drückt Bedauern oder Kritik über die Vergangenheit aus.',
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
      en: 'Advanced phrasal verbs include formal/informal register distinctions (put up with = tolerate, come across = find by chance) and three-word combinations (look forward to, come up with, get along with, put up with, make up for).',
      es: 'Los phrasal verbs avanzados incluyen distinciones de registro formal/informal (put up with = tolerar, come across = encontrar por casualidad) y combinaciones de tres palabras (look forward to, come up with, get along with, put up with, make up for).',
      fr: 'Les phrasal verbs avancés incluent des distinctions de registre formel/informel (put up with = tolérer, come across = trouver par hasard) et des combinaisons de trois mots (look forward to, come up with, get along with, put up with, make up for).',
      de: 'Fortgeschrittene Phrasal Verbs umfassen formelle/informelle Registerdistinktionen (put up with = ertragen, come across = zufällig finden) und Dreiwortkombinationen (look forward to, come up with, get along with, put up with, make up for).',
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
      en: 'After negative adverbs at the start of a sentence (never, hardly, seldom, rarely, not only, no sooner), the subject and auxiliary verb are inverted. "Never have I seen such a thing." "Hardly had she arrived when it started raining."',
      es: 'Después de adverbios negativos al inicio de la oración (never, hardly, seldom, rarely, not only, no sooner), se invierte el sujeto y el verbo auxiliar. "Never have I seen such a thing." "Hardly had she arrived when it started raining."',
      fr: 'Après les adverbes négatifs en début de phrase (never, hardly, seldom, rarely, not only, no sooner), le sujet et l\'auxiliaire sont inversés. "Never have I seen such a thing." "Hardly had she arrived when it started raining."',
      de: 'Nach negativen Adverbien am Satzanfang (never, hardly, seldom, rarely, not only, no sooner) werden Subjekt und Hilfsverb invertiert. "Never have I seen such a thing." "Hardly had she arrived when it started raining."',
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
      en: 'Review: choose correctly between all advanced tenses — future perfect, future continuous, past perfect, present perfect continuous, and modal perfects. Pay attention to time relationships between events.',
      es: 'Repaso: elige correctamente entre todos los tiempos avanzados — futuro perfecto, futuro continuo, pasado perfecto, presente perfecto continuo y modales perfectos. Presta atención a las relaciones temporales entre eventos.',
      fr: 'Révision : choisissez correctement entre tous les temps avancés — futur antérieur, futur continu, past perfect, present perfect continu et modaux au passé. Faites attention aux relations temporelles entre les événements.',
      de: 'Wiederholung: Wähle korrekt zwischen allen fortgeschrittenen Zeitformen — Future Perfect, Future Continuous, Past Perfect, Present Perfect Continuous und modalen Perfektformen. Achte auf die zeitlichen Beziehungen zwischen Ereignissen.',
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
    ],
  },

  en_c1_06: {
    rule: {
      en: 'Causative constructions: "have + object + past participle" (I had my car repaired), "get + object + past participle" (I got my hair cut), "have + person + bare infinitive" (I had him fix it), "get + person + to + infinitive" (I got her to help), "make + person + bare infinitive" (She made me wait), "let + person + bare infinitive" (He let me go).',
      es: 'Construcciones causativas: "have + objeto + participio" (I had my car repaired), "get + objeto + participio" (I got my hair cut), "have + persona + infinitivo" (I had him fix it), "make + persona + infinitivo" (She made me wait), "let + persona + infinitivo" (He let me go).',
      fr: 'Constructions causatives : "have + objet + participe passe" (I had my car repaired), "get + objet + participe passe" (I got my hair cut), "have + personne + infinitif" (I had him fix it), "make + personne + infinitif" (She made me wait), "let + personne + infinitif" (He let me go).',
      de: 'Kausativkonstruktionen: "have + Objekt + Partizip" (I had my car repaired), "get + Objekt + Partizip" (I got my hair cut), "have + Person + Infinitiv" (I had him fix it), "make + Person + Infinitiv" (She made me wait), "let + Person + Infinitiv" (He let me go).',
    },
    examples: [
      {
        sentence: 'I had my suit cleaned before the wedding.',
        translation: { en: 'I had my suit cleaned before the wedding.', es: 'Hice limpiar mi traje antes de la boda.', fr: 'J\'ai fait nettoyer mon costume avant le mariage.', de: 'Ich ließ meinen Anzug vor der Hochzeit reinigen.' },
      },
      {
        sentence: 'The teacher made the students rewrite the essay.',
        translation: { en: 'The teacher made the students rewrite the essay.', es: 'La profesora hizo que los estudiantes reescribieran el ensayo.', fr: 'La professeure a fait reecrire la dissertation aux etudiants.', de: 'Die Lehrerin ließ die Schüler den Aufsatz umschreiben.' },
      },
      {
        sentence: 'I got my friend to help me move.',
        translation: { en: 'I got my friend to help me move.', es: 'Consegui que mi amigo me ayudara a mudarme.', fr: 'J\'ai convaincu mon ami de m\'aider a demenager.', de: 'Ich brachte meinen Freund dazu, mir beim Umzug zu helfen.' },
      },
    ],
  },

  // ─── C2 ───────────────────────────────────────────────────────────────

  en_c2_01: {
    rule: {
      en: 'Formal register uses advanced connectors (furthermore, nevertheless, notwithstanding, whereas), impersonal constructions (It is widely acknowledged that..., One might argue that...), and avoids contractions and colloquialisms.',
      es: 'El registro formal usa conectores avanzados (furthermore, nevertheless, notwithstanding, whereas), construcciones impersonales (It is widely acknowledged that..., One might argue that...) y evita contracciones y coloquialismos.',
      fr: 'Le registre formel utilise des connecteurs avancés (furthermore, nevertheless, notwithstanding, whereas), des constructions impersonnelles (It is widely acknowledged that..., One might argue that...) et évite les contractions et les familiarités.',
      de: 'Das formelle Register verwendet gehobene Konnektoren (furthermore, nevertheless, notwithstanding, whereas), unpersönliche Konstruktionen (It is widely acknowledged that..., One might argue that...) und vermeidet Kontraktionen und Umgangssprache.',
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
      en: 'Advanced reported speech uses specific reporting verbs with different patterns: advise someone to do, warn someone not to do, deny doing/having done, admit doing, suggest doing, insist on doing, accuse someone of doing, congratulate someone on doing.',
      es: 'El estilo indirecto avanzado usa verbos de reporte específicos con diferentes patrones: advise someone to do, warn someone not to do, deny doing/having done, admit doing, suggest doing, insist on doing, accuse someone of doing, congratulate someone on doing.',
      fr: 'Le discours rapporté avancé utilise des verbes de rapport spécifiques avec différents schémas : advise someone to do, warn someone not to do, deny doing/having done, admit doing, suggest doing, insist on doing, accuse someone of doing, congratulate someone on doing.',
      de: 'Die erweiterte indirekte Rede verwendet spezifische Berichtsverben mit verschiedenen Mustern: advise someone to do, warn someone not to do, deny doing/having done, admit doing, suggest doing, insist on doing, accuse someone of doing, congratulate someone on doing.',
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
      en: 'Advanced conditionals use alternatives to "if": unless (= if not), provided that / as long as (= only if), were to (formal hypothetical), should + subject (formal, inverted: "Should you need help, call me"). "Were I to know" = "If I knew" (formal inversion).',
      es: 'Los condicionales avanzados usan alternativas a "if": unless (= si no), provided that / as long as (= solo si), were to (hipotético formal), should + sujeto (formal, invertido: "Should you need help, call me"). "Were I to know" = "If I knew" (inversión formal).',
      fr: 'Les conditionnels avancés utilisent des alternatives à "if" : unless (= si ne pas), provided that / as long as (= seulement si), were to (hypothétique formel), should + sujet (formel, inversé : "Should you need help, call me"). "Were I to know" = "If I knew" (inversion formelle).',
      de: 'Fortgeschrittene Konditionale verwenden Alternativen zu "if": unless (= wenn nicht), provided that / as long as (= nur wenn), were to (formell hypothetisch), should + Subjekt (formell, invertiert: "Should you need help, call me"). "Were I to know" = "If I knew" (formelle Inversion).',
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
      en: 'Cleft sentences add emphasis: "It was John who broke the window" (not someone else). "What I need is a holiday" (emphasis on the need). Fronting moves elements to the start for emphasis: "This problem, we must solve immediately."',
      es: 'Las oraciones hendidas añaden énfasis: "It was John who broke the window" (no otra persona). "What I need is a holiday" (énfasis en la necesidad). El fronting mueve elementos al inicio para enfatizar: "This problem, we must solve immediately."',
      fr: 'Les phrases clivées ajoutent de l\'emphase : "It was John who broke the window" (pas quelqu\'un d\'autre). "What I need is a holiday" (emphase sur le besoin). Le fronting déplace des éléments en début de phrase pour l\'emphase : "This problem, we must solve immediately."',
      de: 'Spaltsätze fügen Betonung hinzu: "It was John who broke the window" (nicht jemand anderes). "What I need is a holiday" (Betonung des Bedarfs). Fronting verschiebt Elemente an den Anfang zur Betonung: "This problem, we must solve immediately."',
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
      en: 'Some verbs change meaning depending on gerund or infinitive: "stop doing" (cease the action) vs "stop to do" (pause to start another action); "remember doing" (recall a past action) vs "remember to do" (not forget to do); "try doing" (experiment) vs "try to do" (attempt); "regret doing" (about the past) vs "regret to inform" (formal present).',
      es: 'Algunos verbos cambian de significado según gerundio o infinitivo: "stop doing" (cesar la acción) vs "stop to do" (detenerse para hacer otra cosa); "remember doing" (recordar algo pasado) vs "remember to do" (no olvidar hacer); "try doing" (experimentar) vs "try to do" (intentar); "regret doing" (sobre el pasado) vs "regret to inform" (presente formal).',
      fr: 'Certains verbes changent de sens selon le gérondif ou l\'infinitif : "stop doing" (cesser l\'action) vs "stop to do" (s\'arrêter pour faire autre chose) ; "remember doing" (se souvenir d\'une action passée) vs "remember to do" (ne pas oublier de faire) ; "try doing" (expérimenter) vs "try to do" (tenter) ; "regret doing" (à propos du passé) vs "regret to inform" (présent formel).',
      de: 'Manche Verben ändern ihre Bedeutung je nach Gerundium oder Infinitiv: "stop doing" (aufhören) vs "stop to do" (anhalten, um etwas zu tun); "remember doing" (sich an Vergangenes erinnern) vs "remember to do" (nicht vergessen zu tun); "try doing" (ausprobieren) vs "try to do" (versuchen); "regret doing" (über die Vergangenheit) vs "regret to inform" (formelle Gegenwart).',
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
      en: 'Advanced relative clauses: reduced relatives omit the pronoun and verb "be" (The man sitting there = The man who is sitting there). Preposition + which/whom in formal style (The house in which I grew up). Quantifiers + of which/whom (Several of whom were teachers).',
      es: 'Cláusulas relativas avanzadas: las reducidas omiten el pronombre y el verbo "be" (The man sitting there = The man who is sitting there). Preposición + which/whom en estilo formal (The house in which I grew up). Cuantificadores + of which/whom (Several of whom were teachers).',
      fr: 'Propositions relatives avancées : les réduites omettent le pronom et le verbe "be" (The man sitting there = The man who is sitting there). Préposition + which/whom en style formel (The house in which I grew up). Quantifieurs + of which/whom (Several of whom were teachers).',
      de: 'Fortgeschrittene Relativsätze: Verkürzte Relativsätze lassen Pronomen und "be" weg (The man sitting there = The man who is sitting there). Präposition + which/whom im formellen Stil (The house in which I grew up). Quantifikatoren + of which/whom (Several of whom were teachers).',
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
      en: 'Mastery review: integrate all tenses and structures — simple, continuous, perfect, perfect continuous in all time frames; conditionals (0-3 + mixed); passive voice; reported speech; modals; relative clauses; gerund vs infinitive; formal register; inversion and cleft sentences.',
      es: 'Repaso de maestría: integra todos los tiempos y estructuras — simple, continuo, perfecto, perfecto continuo en todos los marcos temporales; condicionales (0-3 + mixtos); voz pasiva; estilo indirecto; modales; cláusulas relativas; gerundio vs infinitivo; registro formal; inversión y oraciones hendidas.',
      fr: 'Révision de maîtrise : intégrez tous les temps et structures — simple, continu, parfait, parfait continu dans tous les cadres temporels ; conditionnels (0-3 + mixtes) ; voix passive ; discours rapporté ; modaux ; propositions relatives ; gérondif vs infinitif ; registre formel ; inversion et phrases clivées.',
      de: 'Meisterschaftswiederholung: Integriere alle Zeitformen und Strukturen — einfach, Verlaufsform, Perfekt, Perfekt-Verlaufsform in allen Zeitrahmen; Konditionale (0-3 + gemischt); Passiv; indirekte Rede; Modalverben; Relativsätze; Gerundium vs Infinitiv; formelles Register; Inversion und Spaltsätze.',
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
