import { GrammarExplanation } from '../../types/curriculum';

export const germanGrammarExplanations: Record<string, GrammarExplanation> = {
  // ─── A1 ───────────────────────────────────────────────────────────────

  de_a1_01: {
    rule: {
      en: 'Regular verbs in the present tense: remove -en from the infinitive and add the endings -e, -st, -t, -en, -t, -en (e.g. machen → mache, machst, macht, machen, macht, machen). The present tense expresses habits, general truths, and actions happening now or in the near future.\nSignal words: jetzt, heute, immer, jeden Tag, normalerweise. If the stem ends in -t, -d, -chn, -ffn, an extra -e- is inserted before -st and -t: arbeiten → du arbeitest, er arbeitet.\nCommon mistake: forgetting this extra -e- with stems ending in -t/-d.',
      es: 'Verbos regulares en presente: se quita -en del infinitivo y se añaden las terminaciones -e, -st, -t, -en, -t, -en (ej. machen → mache, machst, macht, machen, macht, machen). El presente expresa hábitos, verdades generales y acciones actuales o del futuro cercano.\nIndicadores: jetzt, heute, immer, jeden Tag, normalerweise. Si la raíz termina en -t, -d, -chn, -ffn, se intercala una -e- antes de -st y -t: arbeiten → du arbeitest, er arbeitet.\nError frecuente: olvidar esta -e- adicional con raíces en -t/-d.',
      fr: 'Verbes réguliers au présent : on retire -en de l\'infinitif et on ajoute -e, -st, -t, -en, -t, -en (ex. machen → mache, machst, macht, machen, macht, machen). Le présent exprime des habitudes, des vérités générales et des actions en cours ou dans un futur proche.\nMots-clés : jetzt, heute, immer, jeden Tag, normalerweise. Si le radical se termine en -t, -d, -chn, -ffn, un -e- supplémentaire est inséré avant -st et -t : arbeiten → du arbeitest, er arbeitet.\nErreur fréquente : oublier ce -e- avec les radicaux en -t/-d.',
      de: 'Regelmäßige Verben im **Präsens**: -en vom Infinitiv entfernen und die Endungen -e, -st, -t, -en, -t, -en anhängen (z.B. machen → mache, machst, macht, machen, macht, machen). Das **Präsens** drückt Gewohnheiten, allgemeine Wahrheiten und aktuelle oder nahe zukünftige Handlungen aus.\nSignalwörter: jetzt, heute, immer, jeden Tag, normalerweise. Endet der Stamm auf -t, -d, -chn, -ffn, wird vor -st und -t ein -e- eingefügt: arbeiten → du arbeitest, er arbeitet.\nHäufiger Fehler: dieses -e- bei Stämmen auf -t/-d vergessen.',
    },
    examples: [
      {
        sentence: 'Ich mache meine Hausaufgaben.',
        translation: { en: 'I do my homework.', es: 'Hago mis deberes.', fr: 'Je fais mes devoirs.', de: 'Ich mache meine Hausaufgaben.' },
      },
      {
        sentence: 'Du spielst Fußball.',
        translation: { en: 'You play football.', es: 'Juegas al fútbol.', fr: 'Tu joues au football.', de: 'Du spielst Fußball.' },
      },
      {
        sentence: 'Er arbeitet jeden Tag im Büro.',
        translation: { en: 'He works in the office every day.', es: 'Trabaja en la oficina todos los días.', fr: 'Il travaille au bureau tous les jours.', de: 'Er arbeitet jeden Tag im Büro.' },
      },
    ],
  },

  de_a1_02: {
    rule: {
      en: 'Sein (to be) is fully irregular: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind. Sein is one of the most important German verbs — it is used for identity (Ich bin Anna), nationality (Er ist Deutscher), profession (Sie ist Ärztin), descriptions (Das ist schön), and as an auxiliary in the **Perfekt** for verbs of movement and state change. Unlike English, German does not use "sein" for age — use "sein + number + Jahre alt" (Ich bin 30 Jahre alt).\nCommon mistake: confusing "ist" (3rd person) with "bist" (2nd person).',
      es: 'Sein (ser/estar) es completamente irregular: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind. Sein es uno de los verbos más importantes del alemán — se usa para identidad (Ich bin Anna), nacionalidad (Er ist Deutscher), profesión (Sie ist Ärztin), descripciones (Das ist schön) y como auxiliar en el **Perfekt** con verbos de movimiento y cambio de estado. A diferencia del español, la edad se expresa con "sein + número + Jahre alt" (Ich bin 30 Jahre alt).\nError frecuente: confundir "ist" (3.ª persona) con "bist" (2.ª persona).',
      fr: 'Sein (être) est complètement irrégulier : ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind. Sein est l\'un des verbes les plus importants — il sert pour l\'identité (Ich bin Anna), la nationalité (Er ist Deutscher), la profession (Sie ist Ärztin), les descriptions (Das ist schön) et comme auxiliaire au **Perfekt** avec les verbes de mouvement et de changement d\'état. Contrairement au français, l\'âge s\'exprime avec "sein + nombre + Jahre alt" (Ich bin 30 Jahre alt).\nErreur fréquente : confondre "ist" (3e personne) et "bist" (2e personne).',
      de: 'Sein ist vollständig unregelmäßig: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind. Sein ist eines der wichtigsten deutschen Verben — es wird für Identität (Ich bin Anna), Nationalität (Er ist Deutscher), Beruf (Sie ist Ärztin), Beschreibungen (Das ist schön) und als Hilfsverb im **Perfekt** bei Bewegungs- und Zustandsverben verwendet. Anders als im Englischen wird das Alter mit "sein + Zahl + Jahre alt" ausgedrückt (Ich bin 30 Jahre alt).\nHäufiger Fehler: "ist" (3. Person) mit "bist" (2. Person) verwechseln.',
    },
    examples: [
      {
        sentence: 'Ich bin Lehrer.',
        translation: { en: 'I am a teacher.', es: 'Soy profesor.', fr: 'Je suis professeur.', de: 'Ich bin Lehrer.' },
      },
      {
        sentence: 'Wir sind aus Deutschland.',
        translation: { en: 'We are from Germany.', es: 'Somos de Alemania.', fr: 'Nous sommes d\'Allemagne.', de: 'Wir sind aus Deutschland.' },
      },
      {
        sentence: 'Du bist sehr nett.',
        translation: { en: 'You are very nice.', es: 'Eres muy simpático.', fr: 'Tu es très gentil.', de: 'Du bist sehr nett.' },
      },
    ],
  },

  de_a1_03: {
    rule: {
      en: 'Haben (to have) is slightly irregular: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.\nNote the vowel changes in the 2nd and 3rd person singular (hast, hat instead of *habst, *habt). Haben is used for possession (Ich habe ein Auto), as an auxiliary in the **Perfekt** for most verbs (Ich habe gegessen), and in many fixed expressions (Hunger haben, Angst haben, Recht haben, Lust haben).\nCommon mistake: using "hat" instead of "hast" for the du-form.\nContrast with sein: haben takes accusative objects (Ich habe einen Hund), while sein takes nominative predicates (Ich bin Lehrer).',
      es: 'Haben (tener) es ligeramente irregular: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.\nNótense los cambios vocálicos en la 2.ª y 3.ª persona del singular (hast, hat en vez de *habst, *habt). Haben se usa para posesión (Ich habe ein Auto), como auxiliar en el **Perfekt** con la mayoría de verbos (Ich habe gegessen) y en muchas expresiones fijas (Hunger haben, Angst haben, Recht haben, Lust haben).\nError frecuente: usar "hat" en vez de "hast" para la forma de du.\nContraste con sein: haben rige acusativo (Ich habe einen Hund), mientras que sein rige nominativo (Ich bin Lehrer).',
      fr: 'Haben (avoir) est légèrement irrégulier : ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.\nNotez les changements vocaliques aux 2e et 3e personnes du singulier (hast, hat au lieu de *habst, *habt). Haben sert pour la possession (Ich habe ein Auto), comme auxiliaire au **Perfekt** pour la plupart des verbes (Ich habe gegessen) et dans de nombreuses expressions figées (Hunger haben, Angst haben, Recht haben, Lust haben).\nErreur fréquente : utiliser "hat" au lieu de "hast" pour la forme du.\nContraste avec sein : haben régit l\'accusatif (Ich habe einen Hund), tandis que sein régit le nominatif (Ich bin Lehrer).',
      de: 'Haben ist leicht unregelmäßig: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.\nBeachte die Vokalveränderungen in der 2. und 3. Person Singular (hast, hat statt *habst, *habt). Haben wird für Besitz (Ich habe ein Auto), als Hilfsverb im **Perfekt** bei den meisten Verben (Ich habe gegessen) und in vielen festen Wendungen verwendet (Hunger haben, Angst haben, Recht haben, Lust haben).\nHäufiger Fehler: "hat" statt "hast" für die Du-Form verwenden.\nKontrast mit sein: haben verlangt **Akkusativ** (Ich habe einen Hund), sein verlangt **Nominativ** (Ich bin Lehrer).',
    },
    examples: [
      {
        sentence: 'Ich habe einen Hund.',
        translation: { en: 'I have a dog.', es: 'Tengo un perro.', fr: 'J\'ai un chien.', de: 'Ich habe einen Hund.' },
      },
      {
        sentence: 'Er hat keine Zeit.',
        translation: { en: 'He has no time.', es: 'No tiene tiempo.', fr: 'Il n\'a pas le temps.', de: 'Er hat keine Zeit.' },
      },
      {
        sentence: 'Wir haben großen Hunger.',
        translation: { en: 'We are very hungry.', es: 'Tenemos mucha hambre.', fr: 'Nous avons très faim.', de: 'Wir haben großen Hunger.' },
      },
    ],
  },

  de_a1_04: {
    rule: {
      en: 'In the **Perfekt**, sein is the auxiliary for intransitive verbs of movement (gehen → ist gegangen, kommen → ist gekommen, fahren → ist gefahren, fliegen → ist geflogen) and state change (werden → ist geworden, einschlafen → ist eingeschlafen, sterben → ist gestorben). Haben is used for all transitive verbs and most other intransitive verbs.\nAlso use sein with: sein (ist gewesen), bleiben (ist geblieben), passieren (ist passiert), and gelingen (ist gelungen).\nCommon mistake: using "hat gegangen" instead of "ist gegangen".\nA helpful rule: if the verb expresses a change of place or state and has no direct object, use sein.',
      es: 'En el **Perfekt**, sein es el auxiliar para verbos intransitivos de movimiento (gehen → ist gegangen, kommen → ist gekommen, fahren → ist gefahren, fliegen → ist geflogen) y cambio de estado (werden → ist geworden, einschlafen → ist eingeschlafen, sterben → ist gestorben). Haben se usa con todos los verbos transitivos y la mayoría de los intransitivos.\nTambién se usa sein con: sein (ist gewesen), bleiben (ist geblieben), passieren (ist passiert) y gelingen (ist gelungen).\nError frecuente: usar "hat gegangen" en lugar de "ist gegangen".\nRegla útil: si el verbo expresa cambio de lugar o estado y no tiene objeto directo, se usa sein.',
      fr: 'Au **Perfekt**, sein est l\'auxiliaire pour les verbes intransitifs de mouvement (gehen → ist gegangen, kommen → ist gekommen, fahren → ist gefahren, fliegen → ist geflogen) et de changement d\'état (werden → ist geworden, einschlafen → ist eingeschlafen, sterben → ist gestorben). Haben s\'utilise pour tous les verbes transitifs et la plupart des autres intransitifs.\nOn utilise aussi sein avec : sein (ist gewesen), bleiben (ist geblieben), passieren (ist passiert) et gelingen (ist gelungen).\nErreur fréquente : dire "hat gegangen" au lieu de "ist gegangen".\nRègle utile : si le verbe exprime un changement de lieu ou d\'état sans objet direct, on utilise sein.',
      de: 'Im **Perfekt** steht sein als Hilfsverb bei intransitiven Verben der Bewegung (gehen → ist gegangen, kommen → ist gekommen, fahren → ist gefahren, fliegen → ist geflogen) und der Zustandsveränderung (werden → ist geworden, einschlafen → ist eingeschlafen, sterben → ist gestorben). Haben steht bei allen transitiven Verben und den meisten anderen intransitiven Verben.\nEbenfalls mit sein: sein (ist gewesen), bleiben (ist geblieben), passieren (ist passiert), gelingen (ist gelungen).\nHäufiger Fehler: "hat gegangen" statt "ist gegangen".\nFaustregel: Drückt das Verb einen Orts- oder Zustandswechsel aus und hat kein direktes Objekt, nimmt es sein.',
    },
    examples: [
      {
        sentence: 'Ich bin nach Hause gegangen.',
        translation: { en: 'I went home.', es: 'Fui a casa.', fr: 'Je suis rentré à la maison.', de: 'Ich bin nach Hause gegangen.' },
      },
      {
        sentence: 'Sie hat ein Buch gelesen.',
        translation: { en: 'She read a book.', es: 'Ella ha leído un libro.', fr: 'Elle a lu un livre.', de: 'Sie hat ein Buch gelesen.' },
      },
      {
        sentence: 'Das Kind ist schnell eingeschlafen.',
        translation: { en: 'The child fell asleep quickly.', es: 'El niño se durmió rápido.', fr: 'L\'enfant s\'est endormi rapidement.', de: 'Das Kind ist schnell eingeschlafen.' },
      },
    ],
  },

  de_a1_05: {
    rule: {
      en: 'German has three grammatical genders: masculine (der), feminine (die), and neuter (das). The plural article is always "die" regardless of gender.\nThere are some patterns:\n• nouns ending in -ung, -heit, -keit, -schaft, -tion are feminine (die Zeitung, die Freiheit)\n• nouns ending in -chen, -lein are neuter (das Mädchen)\n• nouns ending in -er, -ling are often masculine (der Lehrer, der Frühling). However, natural gender often overrides these rules. The gender must be memorized with each noun — always learn the article together with the noun.\nCommon mistake: assuming "das Mädchen" is feminine because it means "girl" — the -chen suffix makes it neuter.',
      es: 'El alemán tiene tres géneros gramaticales: masculino (der), femenino (die) y neutro (das). El artículo plural es siempre "die" sin importar el género.\nExisten algunos patrones:\n• sustantivos terminados en -ung, -heit, -keit, -schaft, -tion son femeninos (die Zeitung, die Freiheit)\n• terminados en -chen, -lein son neutros (das Mädchen)\n• terminados en -er, -ling suelen ser masculinos (der Lehrer, der Frühling). Sin embargo, el género natural a menudo prevalece. El género debe memorizarse con cada sustantivo — aprende siempre el artículo junto con el nombre.\nError frecuente: asumir que "das Mädchen" es femenino porque significa "chica" — el sufijo -chen lo hace neutro.',
      fr: 'L\'allemand a trois genres grammaticaux : masculin (der), féminin (die) et neutre (das). L\'article pluriel est toujours "die" quel que soit le genre.\nIl existe quelques règles :\n• les noms terminés en -ung, -heit, -keit, -schaft, -tion sont féminins (die Zeitung, die Freiheit)\n• en -chen, -lein sont neutres (das Mädchen)\n• en -er, -ling sont souvent masculins (der Lehrer, der Frühling). Cependant, le genre naturel prime souvent. Le genre doit être mémorisé avec chaque nom — apprenez toujours l\'article avec le nom.\nErreur fréquente : croire que "das Mädchen" est féminin parce qu\'il signifie "fille" — le suffixe -chen le rend neutre.',
      de: 'Deutsch hat drei grammatische Geschlechter: maskulin (der), feminin (die) und neutral (das). Der Pluralartikel ist immer "die" unabhängig vom Genus.\nEs gibt Muster:\n• Substantive auf -ung, -heit, -keit, -schaft, -tion sind feminin (die Zeitung, die Freiheit)\n• auf -chen, -lein sind neutral (das Mädchen)\n• auf -er, -ling sind oft maskulin (der Lehrer, der Frühling). Das natürliche Geschlecht kann diese Regeln aber überlagern. Das Genus muss mit jedem Substantiv gelernt werden — immer den Artikel zusammen mit dem Nomen lernen.\nHäufiger Fehler: "das Mädchen" für feminin halten, weil es ein Mädchen bezeichnet — das Suffix -chen macht es neutral.',
    },
    examples: [
      {
        sentence: 'Der Mann liest die Zeitung.',
        translation: { en: 'The man reads the newspaper.', es: 'El hombre lee el periódico.', fr: 'L\'homme lit le journal.', de: 'Der Mann liest die Zeitung.' },
      },
      {
        sentence: 'Das Kind spielt im Garten.',
        translation: { en: 'The child plays in the garden.', es: 'El niño juega en el jardín.', fr: 'L\'enfant joue dans le jardin.', de: 'Das Kind spielt im Garten.' },
      },
      {
        sentence: 'Die Freiheit ist wichtig.',
        translation: { en: 'Freedom is important.', es: 'La libertad es importante.', fr: 'La liberté est importante.', de: 'Die Freiheit ist wichtig.' },
      },
    ],
  },

  de_a1_06: {
    rule: {
      en: 'Many common German verbs have a vowel change in the 2nd and 3rd person singular present tense.\nThe three patterns are: e→i (sprechen → sprichst, spricht; geben → gibst, gibt; helfen → hilfst, hilft), e→ie (sehen → siehst, sieht; lesen → liest, liest; empfehlen → empfiehlst, empfiehlt), and a→ä (fahren → fährst, fährt; schlafen → schläfst, schläft; tragen → trägst, trägt). The wir, ihr, and sie/Sie forms keep the original vowel. These changes must be memorized — there is no rule to predict which pattern a verb follows.\nCommon mistake: regularizing these verbs (*er sprecht, *du fahrst).',
      es: 'Muchos verbos alemanes comunes cambian la vocal en la 2.ª y 3.ª persona del singular del presente.\nLos tres patrones son: e→i (sprechen → sprichst, spricht; geben → gibst, gibt; helfen → hilfst, hilft), e→ie (sehen → siehst, sieht; lesen → liest, liest; empfehlen → empfiehlst, empfiehlt) y a→ä (fahren → fährst, fährt; schlafen → schläfst, schläft; tragen → trägst, trägt). Las formas de wir, ihr y sie/Sie mantienen la vocal original. Estos cambios deben memorizarse — no hay regla para predecir qué patrón sigue un verbo.\nError frecuente: regularizar estos verbos (*er sprecht, *du fahrst).',
      fr: 'De nombreux verbes allemands courants subissent un changement de voyelle aux 2e et 3e personnes du singulier au présent.\nLes trois schémas sont : e→i (sprechen → sprichst, spricht ; geben → gibst, gibt ; helfen → hilfst, hilft), e→ie (sehen → siehst, sieht ; lesen → liest, liest ; empfehlen → empfiehlst, empfiehlt) et a→ä (fahren → fährst, fährt ; schlafen → schläfst, schläft ; tragen → trägst, trägt). Les formes wir, ihr et sie/Sie gardent la voyelle originale. Ces changements doivent être mémorisés — il n\'y a pas de règle pour prédire le schéma d\'un verbe.\nErreur fréquente : régulariser ces verbes (*er sprecht, *du fahrst).',
      de: 'Viele häufige deutsche Verben haben einen Vokalwechsel in der 2. und 3. Person Singular **Präsens**.\nDie drei Muster sind: e→i (sprechen → sprichst, spricht; geben → gibst, gibt; helfen → hilfst, hilft), e→ie (sehen → siehst, sieht; lesen → liest, liest; empfehlen → empfiehlst, empfiehlt) und a→ä (fahren → fährst, fährt; schlafen → schläfst, schläft; tragen → trägst, trägt). Die Formen von wir, ihr und sie/Sie behalten den ursprünglichen Vokal. Diese Wechsel müssen auswendig gelernt werden — es gibt keine Regel, welchem Muster ein Verb folgt.\nHäufiger Fehler: diese Verben regelmäßig zu konjugieren (*er sprecht, *du fahrst).',
    },
    examples: [
      {
        sentence: 'Er spricht drei Sprachen.',
        translation: { en: 'He speaks three languages.', es: 'Habla tres idiomas.', fr: 'Il parle trois langues.', de: 'Er spricht drei Sprachen.' },
      },
      {
        sentence: 'Sie sieht einen Film.',
        translation: { en: 'She watches a movie.', es: 'Ella ve una película.', fr: 'Elle regarde un film.', de: 'Sie sieht einen Film.' },
      },
      {
        sentence: 'Er fährt jeden Tag mit dem Zug.',
        translation: { en: 'He takes the train every day.', es: 'Viaja en tren todos los días.', fr: 'Il prend le train tous les jours.', de: 'Er fährt jeden Tag mit dem Zug.' },
      },
    ],
  },

  de_a1_07: {
    rule: {
      en: 'Separable verbs (trennbare Verben) split in main clauses in the present and **Präteritum**: the prefix moves to the end of the sentence (anfangen → Ich fange an, aufstehen → Er steht auf). Common separable prefixes: ab-, an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-.\nIn subordinate clauses with weil, dass, wenn, the verb stays together at the end: Ich weiß, dass er morgen anfängt. In the **Perfekt**, -ge- is inserted between prefix and stem: aufgemacht, angefangen.\nCommon mistake: forgetting to move the prefix to the end in main clauses, or separating the verb in subordinate clauses.',
      es: 'Los verbos separables (trennbare Verben) se dividen en oraciones principales en presente y **Präteritum**: el prefijo se mueve al final de la oración (anfangen → Ich fange an, aufstehen → Er steht auf). Prefijos separables comunes: ab-, an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-. En oraciones subordinadas con weil, dass, wenn, el verbo permanece unido al final: Ich weiß, dass er morgen anfängt. En el **Perfekt**, se inserta -ge- entre prefijo y raíz: aufgemacht, angefangen.\nError frecuente: olvidar mover el prefijo al final en oraciones principales, o separar el verbo en subordinadas.',
      fr: 'Les verbes à particule séparable (trennbare Verben) se séparent dans les propositions principales au présent et au **Präteritum** : le préfixe se déplace à la fin de la phrase (anfangen → Ich fange an, aufstehen → Er steht auf). Préfixes séparables courants : ab-, an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-.\nDans les subordonnées avec weil, dass, wenn, le verbe reste entier à la fin : Ich weiß, dass er morgen anfängt. Au **Perfekt**, -ge- s\'insère entre le préfixe et le radical : aufgemacht, angefangen.\nErreur fréquente : oublier de déplacer le préfixe en principale, ou séparer le verbe en subordonnée.',
      de: 'Trennbare Verben werden im Hauptsatz im **Präsens** und **Präteritum** getrennt: Das Präfix wandert ans Satzende (anfangen → Ich fange an, aufstehen → Er steht auf). Häufige trennbare Präfixe: ab-, an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-.\nIn Nebensätzen mit weil, dass, wenn bleibt das Verb am Ende zusammen: Ich weiß, dass er morgen anfängt. Im **Perfekt** wird -ge- zwischen Präfix und Stamm eingefügt: aufgemacht, angefangen.\nHäufiger Fehler: im Hauptsatz das Präfix nicht ans Ende zu stellen, oder in Nebensätzen das Verb zu trennen.',
    },
    examples: [
      {
        sentence: 'Ich stehe um sieben Uhr auf.',
        translation: { en: 'I get up at seven o\'clock.', es: 'Me levanto a las siete.', fr: 'Je me lève à sept heures.', de: 'Ich stehe um sieben Uhr auf.' },
      },
      {
        sentence: 'Er ruft seine Mutter an.',
        translation: { en: 'He calls his mother.', es: 'Llama a su madre.', fr: 'Il appelle sa mère.', de: 'Er ruft seine Mutter an.' },
      },
      {
        sentence: 'Ich weiß, dass der Film um acht anfängt.',
        translation: { en: 'I know that the movie starts at eight.', es: 'Sé que la película empieza a las ocho.', fr: 'Je sais que le film commence à huit heures.', de: 'Ich weiß, dass der Film um acht anfängt.' },
      },
    ],
  },

  de_a1_08: {
    rule: {
      en: 'The imperative has three forms depending on the addressee:\n• du-form (informal singular — drop -st ending: Mach! Komm! Lies!)\n• ihr-form (informal plural — same as present tense: Macht! Kommt! Lest!)\n• Sie-form (formal — verb + Sie: Machen Sie! Kommen Sie! Lesen Sie!). Verbs with e→i vowel change keep it in the du-imperative: Sprich! Gib! Hilf! But verbs with a→ä do NOT keep the Umlaut: Fahr! (not *Fähr!). Separable verbs split: Steh auf! Mach die Tür zu!\nCommon mistake: adding an Umlaut to a→ä verbs in the imperative (*Fähr!, *Schläf!).',
      es: 'El imperativo tiene tres formas según el destinatario:\n• forma du (informal singular — se quita -st: Mach! Komm! Lies!)\n• forma ihr (informal plural — igual que el presente: Macht! Kommt! Lest!)\n• forma Sie (formal — verbo + Sie: Machen Sie! Kommen Sie! Lesen Sie!). Los verbos con cambio vocálico e→i lo mantienen en el imperativo de du: Sprich! Gib! Hilf! Pero los verbos con a→ä NO mantienen la diéresis: Fahr! (no *Fähr!). Los verbos separables se dividen: Steh auf! Mach die Tür zu!\nError frecuente: añadir diéresis a verbos con a→ä en el imperativo (*Fähr!, *Schläf!).',
      fr: 'L\'impératif a trois formes selon le destinataire :\n• forme du (informel singulier — on retire -st : Mach! Komm! Lies!)\n• forme ihr (informel pluriel — identique au présent : Macht! Kommt! Lest!)\n• forme Sie (formel — verbe + Sie : Machen Sie! Kommen Sie! Lesen Sie!). Les verbes avec changement e→i le conservent à l\'impératif du : Sprich! Gib! Hilf! Mais les verbes avec a→ä ne gardent PAS le tréma : Fahr! (pas *Fähr!). Les verbes séparables se divisent : Steh auf! Mach die Tür zu!\nErreur fréquente : ajouter un tréma aux verbes a→ä à l\'impératif (*Fähr!, *Schläf!).',
      de: 'Der **Imperativ** hat drei Formen je nach Adressat:\n• Du-Form (informell Singular — -st weglassen: Mach! Komm! Lies!)\n• Ihr-Form (informell Plural — wie **Präsens**: Macht! Kommt! Lest!)\n• Sie-Form (formell — Verb + Sie: Machen Sie! Kommen Sie! Lesen Sie!). Verben mit Vokalwechsel e→i behalten ihn im Du-**Imperativ**: Sprich! Gib! Hilf! Aber Verben mit a→ä behalten den Umlaut NICHT: Fahr! (nicht *Fähr!). Trennbare Verben werden getrennt: Steh auf! Mach die Tür zu!\nHäufiger Fehler: bei Verben mit a→ä im **Imperativ** einen Umlaut setzen (*Fähr!, *Schläf!).',
    },
    examples: [
      {
        sentence: 'Komm bitte her!',
        translation: { en: 'Come here please!', es: '¡Ven aquí, por favor!', fr: 'Viens ici s\'il te plaît !', de: 'Komm bitte her!' },
      },
      {
        sentence: 'Geben Sie mir das Buch!',
        translation: { en: 'Give me the book!', es: '¡Deme el libro!', fr: 'Donnez-moi le livre !', de: 'Geben Sie mir das Buch!' },
      },
      {
        sentence: 'Lies den Text laut vor!',
        translation: { en: 'Read the text out loud!', es: '¡Lee el texto en voz alta!', fr: 'Lis le texte à voix haute !', de: 'Lies den Text laut vor!' },
      },
    ],
  },

  de_a1_09: {
    rule: {
      en: '"**Nicht**" negates verbs, adjectives, and adverbs — it is placed after the conjugated verb and before the element being negated (Ich komme nicht, Er ist nicht groß). "**Kein**" negates nouns that would take ein/eine/einen in positive sentences — it replaces the indefinite article (Ich habe einen Hund → Ich habe keinen Hund). **Kein** is declined like ein: keinen (Akk. m.), keine (Akk./Nom. f.), kein (Akk./Nom. n.). "**Nicht**" goes to the end of the sentence if negating the whole statement, or directly before the element if negating a specific part.\nCommon mistake: using "nicht ein" instead of "kein" (*Ich habe nicht einen Hund).',
      es: '"**Nicht**" niega verbos, adjetivos y adverbios — se coloca después del verbo conjugado y antes del elemento negado (Ich komme nicht, Er ist nicht groß). "**Kein**" niega sustantivos que llevarían ein/eine/einen en oraciones positivas — reemplaza el artículo indefinido (Ich habe einen Hund → Ich habe keinen Hund). **Kein** se declina como ein: keinen (Acus. m.), keine (Acus./Nom. f.), kein (Acus./Nom. n.). "**Nicht**" va al final de la oración si niega toda la frase, o directamente antes del elemento si niega una parte específica.\nError frecuente: usar "nicht ein" en vez de "kein" (*Ich habe nicht einen Hund).',
      fr: '"**Nicht**" nie les verbes, adjectifs et adverbes — il se place après le verbe conjugué et avant l\'élément nié (Ich komme nicht, Er ist nicht groß). "**Kein**" nie les noms qui prendraient ein/eine/einen dans une phrase positive — il remplace l\'article indéfini (Ich habe einen Hund → Ich habe keinen Hund). **Kein** se décline comme ein : keinen (Acc. m.), keine (Acc./Nom. f.), kein (Acc./Nom. n.). "**Nicht**" va à la fin de la phrase s\'il nie tout l\'énoncé, ou directement avant l\'élément s\'il nie une partie spécifique.\nErreur fréquente : utiliser "nicht ein" au lieu de "kein" (*Ich habe nicht einen Hund).',
      de: '"**Nicht**" verneint Verben, Adjektive und Adverbien — es steht nach dem konjugierten Verb und vor dem verneinten Element (Ich komme nicht, Er ist nicht groß). "**Kein**" verneint Substantive, die in positiven Sätzen ein/eine/einen hätten — es ersetzt den unbestimmten Artikel (Ich habe einen Hund → Ich habe keinen Hund). **Kein** wird wie ein dekliniert: keinen (Akk. m.), keine (Akk./Nom. f.), kein (Akk./Nom. n.). "**Nicht**" steht am Satzende, wenn die gesamte Aussage verneint wird, oder direkt vor dem Element, wenn nur ein Teil verneint wird.\nHäufiger Fehler: "nicht ein" statt "kein" verwenden (*Ich habe nicht einen Hund).',
    },
    examples: [
      {
        sentence: 'Ich habe keinen Hund.',
        translation: { en: 'I don\'t have a dog.', es: 'No tengo un perro.', fr: 'Je n\'ai pas de chien.', de: 'Ich habe keinen Hund.' },
      },
      {
        sentence: 'Er kommt nicht aus Berlin.',
        translation: { en: 'He is not from Berlin.', es: 'No es de Berlín.', fr: 'Il ne vient pas de Berlin.', de: 'Er kommt nicht aus Berlin.' },
      },
      {
        sentence: 'Das ist keine gute Idee.',
        translation: { en: 'That is not a good idea.', es: 'Eso no es una buena idea.', fr: 'Ce n\'est pas une bonne idée.', de: 'Das ist keine gute Idee.' },
      },
    ],
  },

  // ─── A2 ───────────────────────────────────────────────────────────────

  de_a2_01: {
    rule: {
      en: 'The **Perfekt** is formed with haben or sein + past participle (**Partizip II**). For regular (weak) verbs: ge- + stem + -t (machen → gemacht, lernen → gelernt). Verbs ending in -ieren omit ge- (studieren → studiert, telefonieren → telefoniert). Inseparable prefix verbs (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) also omit ge- (verstehen → verstanden, besuchen → besucht). The past participle always goes to the end of the sentence: Ich habe gestern Deutsch gelernt.\nSignal words: gestern, letzte Woche, schon, bereits, noch nie.\nCommon mistake: adding ge- to verbs with inseparable prefixes (*geverstanden, *gebesucht).',
      es: 'El **Perfekt** se forma con haben o sein + participio pasado (**Partizip II**). Para verbos regulares (débiles): ge- + raíz + -t (machen → gemacht, lernen → gelernt). Los verbos terminados en -ieren omiten ge- (studieren → studiert, telefonieren → telefoniert). Los verbos con prefijo inseparable (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) también omiten ge- (verstehen → verstanden, besuchen → besucht). El participio siempre va al final de la oración: Ich habe gestern Deutsch gelernt.\nIndicadores: gestern, letzte Woche, schon, bereits, noch nie.\nError frecuente: añadir ge- a verbos con prefijo inseparable (*geverstanden, *gebesucht).',
      fr: 'Le **Perfekt** se forme avec haben ou sein + participe passé (**Partizip II**). Pour les verbes réguliers (faibles) : ge- + radical + -t (machen → gemacht, lernen → gelernt). Les verbes en -ieren omettent ge- (studieren → studiert, telefonieren → telefoniert). Les verbes à préfixe inséparable (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) omettent aussi ge- (verstehen → verstanden, besuchen → besucht). Le participe se place toujours à la fin de la phrase : Ich habe gestern Deutsch gelernt.\nMots-clés : gestern, letzte Woche, schon, bereits, noch nie.\nErreur fréquente : ajouter ge- aux verbes à préfixe inséparable (*geverstanden, *gebesucht).',
      de: 'Das **Perfekt** wird mit haben oder sein + **Partizip II** gebildet. Bei regelmäßigen (schwachen) Verben: ge- + Stamm + -t (machen → gemacht, lernen → gelernt). Verben auf -ieren bilden das Partizip ohne ge- (studieren → studiert, telefonieren → telefoniert). Verben mit untrennbarem Präfix (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) bilden das Partizip ebenfalls ohne ge- (verstehen → verstanden, besuchen → besucht). Das **Partizip II** steht immer am Satzende: Ich habe gestern Deutsch gelernt.\nSignalwörter: gestern, letzte Woche, schon, bereits, noch nie.\nHäufiger Fehler: ge- bei Verben mit untrennbarem Präfix hinzufügen (*geverstanden, *gebesucht).',
    },
    examples: [
      {
        sentence: 'Ich habe Deutsch gelernt.',
        translation: { en: 'I have learned German.', es: 'He aprendido alemán.', fr: 'J\'ai appris l\'allemand.', de: 'Ich habe Deutsch gelernt.' },
      },
      {
        sentence: 'Sie hat ein Kleid gekauft.',
        translation: { en: 'She bought a dress.', es: 'Ella ha comprado un vestido.', fr: 'Elle a acheté une robe.', de: 'Sie hat ein Kleid gekauft.' },
      },
      {
        sentence: 'Er hat die Frage nicht verstanden.',
        translation: { en: 'He didn\'t understand the question.', es: 'No entendió la pregunta.', fr: 'Il n\'a pas compris la question.', de: 'Er hat die Frage nicht verstanden.' },
      },
    ],
  },

  de_a2_02: {
    rule: {
      en: 'Irregular (strong) verbs form the **Partizip II** with ge- + changed stem + -en: gehen → gegangen, sprechen → gesprochen, schreiben → geschrieben, trinken → getrunken. The vowel change in the past participle follows patterns but must be memorized: ei→ie (schreiben → geschrieben), i→u (trinken → getrunken), e→o (sprechen → gesprochen). Mixed verbs combine a stem change with the weak ending -t: bringen → gebracht, denken → gedacht, kennen → gekannt, wissen → gewusst.\nCommon mistake: applying weak endings to strong verbs (*gegeht, *gesprecht) or regularizing the stem (*geschreibt).',
      es: 'Los verbos irregulares (fuertes) forman el **Partizip II** con ge- + raíz modificada + -en: gehen → gegangen, sprechen → gesprochen, schreiben → geschrieben, trinken → getrunken. El cambio vocálico sigue patrones pero debe memorizarse: ei→ie (schreiben → geschrieben), i→u (trinken → getrunken), e→o (sprechen → gesprochen). Los verbos mixtos combinan un cambio de raíz con la terminación débil -t: bringen → gebracht, denken → gedacht, kennen → gekannt, wissen → gewusst.\nError frecuente: aplicar terminaciones débiles a verbos fuertes (*gegeht, *gesprecht) o regularizar la raíz (*geschreibt).',
      fr: 'Les verbes irréguliers (forts) forment le **Partizip II** avec ge- + radical modifié + -en : gehen → gegangen, sprechen → gesprochen, schreiben → geschrieben, trinken → getrunken. Le changement de voyelle suit des schémas mais doit être mémorisé : ei→ie (schreiben → geschrieben), i→u (trinken → getrunken), e→o (sprechen → gesprochen). Les verbes mixtes combinent un changement de radical avec la terminaison faible -t : bringen → gebracht, denken → gedacht, kennen → gekannt, wissen → gewusst.\nErreur fréquente : appliquer des terminaisons faibles aux verbes forts (*gegeht, *gesprecht) ou régulariser le radical (*geschreibt).',
      de: 'Unregelmäßige (starke) Verben bilden das **Partizip II** mit ge- + verändertem Stamm + -en: gehen → gegangen, sprechen → gesprochen, schreiben → geschrieben, trinken → getrunken. Der Vokalwechsel folgt Mustern, muss aber auswendig gelernt werden: ei→ie (schreiben → geschrieben), i→u (trinken → getrunken), e→o (sprechen → gesprochen). Gemischte Verben kombinieren einen Stammwechsel mit der schwachen Endung -t: bringen → gebracht, denken → gedacht, kennen → gekannt, wissen → gewusst.\nHäufiger Fehler: schwache Endungen auf starke Verben anwenden (*gegeht, *gesprecht) oder den Stamm regularisieren (*geschreibt).',
    },
    examples: [
      {
        sentence: 'Er ist nach Berlin gefahren.',
        translation: { en: 'He drove to Berlin.', es: 'Ha ido a Berlín.', fr: 'Il est allé à Berlin.', de: 'Er ist nach Berlin gefahren.' },
      },
      {
        sentence: 'Wir haben den Film gesehen.',
        translation: { en: 'We watched the movie.', es: 'Hemos visto la película.', fr: 'Nous avons vu le film.', de: 'Wir haben den Film gesehen.' },
      },
      {
        sentence: 'Sie hat an ihre Mutter gedacht.',
        translation: { en: 'She thought of her mother.', es: 'Pensó en su madre.', fr: 'Elle a pensé à sa mère.', de: 'Sie hat an ihre Mutter gedacht.' },
      },
    ],
  },

  de_a2_03: {
    rule: {
      en: 'The **Präteritum** (simple past) is mainly used in written German and with sein, haben, and modal verbs in spoken German. Regular verbs: stem + -te, -test, -te, -ten, -tet, -ten (machte, machtest, machte, machten, machtet, machten). If the stem ends in -t or -d, add -ete: arbeiten → arbeitete. Irregular verbs change their stem vowel and take different endings: gehen → ging, kommen → kam, sehen → sah. Sein: war, warst, war, waren, wart, waren. Haben: hatte, hattest, hatte, hatten, hattet, hatten.\nSignal words: gestern, damals, früher, letztes Jahr.\nCommon mistake: using **Perfekt** with sein/haben/modals in speech where **Präteritum** sounds more natural (say "ich war" not "ich bin gewesen").',
      es: 'El **Präteritum** (pasado simple) se usa principalmente en alemán escrito y con sein, haben y verbos modales en el habla. Verbos regulares: raíz + -te, -test, -te, -ten, -tet, -ten (machte, machtest, machte, machten, machtet, machten). Si la raíz termina en -t o -d, se añade -ete: arbeiten → arbeitete. Los verbos irregulares cambian la vocal de la raíz: gehen → ging, kommen → kam, sehen → sah. Sein: war, warst, war, waren, wart, waren. Haben: hatte, hattest, hatte, hatten, hattet, hatten.\nIndicadores: gestern, damals, früher, letztes Jahr.\nError frecuente: usar **Perfekt** con sein/haben/modales en el habla donde el **Präteritum** suena más natural (se dice "ich war", no "ich bin gewesen").',
      fr: 'Le **Präteritum** (passé simple) s\'utilise surtout à l\'écrit et avec sein, haben et les verbes modaux à l\'oral. Verbes réguliers : radical + -te, -test, -te, -ten, -tet, -ten (machte, machtest, machte, machten, machtet, machten). Si le radical se termine en -t ou -d, on ajoute -ete : arbeiten → arbeitete. Les verbes irréguliers changent la voyelle du radical : gehen → ging, kommen → kam, sehen → sah. Sein : war, warst, war, waren, wart, waren. Haben : hatte, hattest, hatte, hatten, hattet, hatten.\nMots-clés : gestern, damals, früher, letztes Jahr.\nErreur fréquente : utiliser le **Perfekt** avec sein/haben/modaux à l\'oral, alors que le **Präteritum** sonne plus naturel (on dit "ich war", pas "ich bin gewesen").',
      de: 'Das **Präteritum** wird hauptsächlich im Schriftdeutschen und bei sein, haben und Modalverben auch mündlich verwendet. Regelmäßige Verben: Stamm + -te, -test, -te, -ten, -tet, -ten (machte, machtest, machte, machten, machtet, machten). Endet der Stamm auf -t oder -d, wird -ete angehängt: arbeiten → arbeitete. Unregelmäßige Verben ändern den Stammvokal: gehen → ging, kommen → kam, sehen → sah. Sein: war, warst, war, waren, wart, waren. Haben: hatte, hattest, hatte, hatten, hattet, hatten.\nSignalwörter: gestern, damals, früher, letztes Jahr.\nHäufiger Fehler: im Gespräch **Perfekt** bei sein/haben/Modalverben verwenden, wo das **Präteritum** natürlicher klingt (man sagt "ich war", nicht "ich bin gewesen").',
    },
    examples: [
      {
        sentence: 'Ich war gestern krank.',
        translation: { en: 'I was sick yesterday.', es: 'Estuve enfermo ayer.', fr: 'J\'étais malade hier.', de: 'Ich war gestern krank.' },
      },
      {
        sentence: 'Sie machte ihre Hausaufgaben.',
        translation: { en: 'She did her homework.', es: 'Ella hizo sus deberes.', fr: 'Elle a fait ses devoirs.', de: 'Sie machte ihre Hausaufgaben.' },
      },
      {
        sentence: 'Er konnte nicht kommen.',
        translation: { en: 'He couldn\'t come.', es: 'No pudo venir.', fr: 'Il ne pouvait pas venir.', de: 'Er konnte nicht kommen.' },
      },
    ],
  },

  de_a2_04: {
    rule: {
      en: 'The **Präteritum** is preferred in written German (narratives, reports, news) and is used in speech for sein (war), haben (hatte), and modal verbs (konnte, musste, wollte, sollte, durfte, mochte). The **Perfekt** is preferred in spoken German for most other verbs (Ich habe gegessen, not *Ich aß). In Southern German and Austrian German, the **Perfekt** is used even more broadly. In Northern German, the **Präteritum** appears more often in speech. For storytelling in writing, the **Präteritum** creates narrative flow — switching to **Perfekt** would sound choppy.\nCommon mistake: mixing the two tenses randomly in a text instead of maintaining consistency.',
      es: 'El **Präteritum** se prefiere en alemán escrito (narrativas, informes, noticias) y se usa en el habla con sein (war), haben (hatte) y verbos modales (konnte, musste, wollte, sollte, durfte, mochte). El **Perfekt** se prefiere en el habla para la mayoría de los demás verbos (Ich habe gegessen, no *Ich aß). En el alemán del sur y austríaco, el **Perfekt** se usa aún más ampliamente. En el norte de Alemania, el **Präteritum** aparece más en el habla. En la narración escrita, el **Präteritum** crea fluidez narrativa — cambiar al **Perfekt** sonaría entrecortado.\nError frecuente: mezclar los dos tiempos aleatoriamente en un texto en vez de mantener la coherencia.',
      fr: 'Le **Präteritum** est préféré à l\'écrit (récits, rapports, actualités) et s\'utilise à l\'oral avec sein (war), haben (hatte) et les verbes modaux (konnte, musste, wollte, sollte, durfte, mochte). Le **Perfekt** est préféré à l\'oral pour la plupart des autres verbes (Ich habe gegessen, pas *Ich aß). En allemand du sud et en autrichien, le **Perfekt** est encore plus utilisé. En allemand du nord, le **Präteritum** apparaît plus souvent à l\'oral. Dans les récits écrits, le **Präteritum** crée un flux narratif — passer au **Perfekt** sonnerait haché.\nErreur fréquente : mélanger les deux temps de manière aléatoire dans un texte au lieu de maintenir la cohérence.',
      de: 'Das **Präteritum** wird im Schriftdeutschen (Erzählungen, Berichte, Nachrichten) bevorzugt und wird mündlich bei sein (war), haben (hatte) und Modalverben (konnte, musste, wollte, sollte, durfte, mochte) verwendet. Das **Perfekt** wird im gesprochenen Deutsch für die meisten anderen Verben bevorzugt (Ich habe gegessen, nicht *Ich aß). Im süddeutschen und österreichischen Deutsch wird das **Perfekt** noch breiter eingesetzt. Im Norddeutschen erscheint das **Präteritum** häufiger in der Umgangssprache. In schriftlichen Erzählungen schafft das **Präteritum** erzählerischen Fluss — ein Wechsel zum **Perfekt** würde abgehackt klingen.\nHäufiger Fehler: die beiden Zeiten willkürlich in einem Text mischen, statt konsistent zu bleiben.',
    },
    examples: [
      {
        sentence: 'Ich hatte Hunger. (Präteritum)',
        translation: { en: 'I was hungry.', es: 'Tenía hambre.', fr: 'J\'avais faim.', de: 'Ich hatte Hunger.' },
      },
      {
        sentence: 'Ich habe Pizza gegessen. (Perfekt)',
        translation: { en: 'I ate pizza.', es: 'Comí pizza.', fr: 'J\'ai mangé de la pizza.', de: 'Ich habe Pizza gegessen.' },
      },
      {
        sentence: 'Er wollte nach Berlin fahren, aber er konnte nicht.',
        translation: { en: 'He wanted to go to Berlin, but he couldn\'t.', es: 'Quería ir a Berlín, pero no pudo.', fr: 'Il voulait aller à Berlin, mais il ne pouvait pas.', de: 'Er wollte nach Berlin fahren, aber er konnte nicht.' },
      },
    ],
  },

  de_a2_05: {
    rule: {
      en: 'German has four cases: \n• **Nominative** (subject — Wer/Was?)\n• **Accusative** (direct object — Wen/Was?)\n• **Dative** (indirect object — Wem?)\n• **Genitive** (possession — Wessen?). The accusative changes only the masculine article: der→den, ein→einen, kein→keinen. The dative changes all genders: dem (m./n.), der (f.), den + -n (plural). Some verbs always take dative despite seeming like direct objects: helfen (Ich helfe dem Mann), danken (Ich danke dir), gefallen (Das gefällt mir), gehören (Das gehört mir), glauben, folgen, antworten.\nCommon mistake: using accusative after dative verbs (*Ich helfe den Mann instead of dem Mann).',
      es: 'El alemán tiene cuatro casos: \n• **Nominativo** (sujeto — Wer/Was?)\n• **Acusativo** (objeto directo — Wen/Was?)\n• **Dativo** (objeto indirecto — Wem?)\n• **Genitivo** (posesión — Wessen?). El acusativo solo cambia el artículo masculino: der→den, ein→einen, kein→keinen. El dativo cambia todos los géneros: dem (m./n.), der (f.), den + -n (plural). Algunos verbos siempre rigen dativo aunque parezcan tener objeto directo: helfen (Ich helfe dem Mann), danken (Ich danke dir), gefallen (Das gefällt mir), gehören (Das gehört mir), glauben, folgen, antworten.\nError frecuente: usar acusativo tras verbos de dativo (*Ich helfe den Mann en vez de dem Mann).',
      fr: 'L\'allemand a quatre cas : \n• **Nominatif** (sujet — Wer/Was?)\n• **Accusatif** (COD — Wen/Was?)\n• **Datif** (COI — Wem?)\n• **Génitif** (possession — Wessen?). L\'accusatif ne change que l\'article masculin : der→den, ein→einen, kein→keinen. Le datif change tous les genres : dem (m./n.), der (f.), den + -n (pluriel). Certains verbes régissent toujours le datif malgré les apparences : helfen (Ich helfe dem Mann), danken (Ich danke dir), gefallen (Das gefällt mir), gehören (Das gehört mir), glauben, folgen, antworten.\nErreur fréquente : utiliser l\'accusatif après des verbes à datif (*Ich helfe den Mann au lieu de dem Mann).',
      de: 'Deutsch hat vier Fälle: \n• **Nominativ** (Subjekt — Wer/Was?)\n• **Akkusativ** (direktes Objekt — Wen/Was?)\n• **Dativ** (indirektes Objekt — Wem?)\n• **Genitiv** (Besitz — Wessen?). Der **Akkusativ** verändert nur den maskulinen Artikel: der→den, ein→einen, kein→keinen. Der **Dativ** verändert alle Geschlechter: dem (m./n.), der (f.), den + -n (Plural). Manche Verben verlangen immer **Dativ**, obwohl sie wie direkte Objekte wirken: helfen (Ich helfe dem Mann), danken (Ich danke dir), gefallen (Das gefällt mir), gehören (Das gehört mir), glauben, folgen, antworten.\nHäufiger Fehler: **Akkusativ** nach Dativverben verwenden (*Ich helfe den Mann statt dem Mann).',
    },
    examples: [
      {
        sentence: 'Ich helfe dem Mann.',
        translation: { en: 'I help the man.', es: 'Ayudo al hombre.', fr: 'J\'aide l\'homme.', de: 'Ich helfe dem Mann.' },
      },
      {
        sentence: 'Sie kauft einen Kuchen.',
        translation: { en: 'She buys a cake.', es: 'Ella compra un pastel.', fr: 'Elle achète un gâteau.', de: 'Sie kauft einen Kuchen.' },
      },
      {
        sentence: 'Das Buch gehört der Lehrerin.',
        translation: { en: 'The book belongs to the teacher.', es: 'El libro pertenece a la profesora.', fr: 'Le livre appartient à la professeure.', de: 'Das Buch gehört der Lehrerin.' },
      },
    ],
  },

  de_a2_06: {
    rule: {
      en: 'The nine two-way prepositions (**Wechselpräpositionen**) — an, auf, hinter, in, neben, über, unter, vor, zwischen — take accusative for movement toward a destination (Wohin? — direction) and dative for location at rest (Wo? — position). Compare: Ich gehe in den Park (Akk. — movement) vs. Ich bin im Park (Dat. — location). "Im" is the contraction of "in dem", "ins" of "in das", "am" of "an dem", "ans" of "an das". The question word reveals the case: Wohin gehst du? → **Akkusativ**. Wo bist du? → **Dativ**.\nCommon mistake: using dative for movement (*Ich gehe in dem Park) or accusative for location (*Ich bin in den Park).',
      es: 'Las nueve preposiciones de doble régimen (**Wechselpräpositionen**) — an, auf, hinter, in, neben, über, unter, vor, zwischen — rigen acusativo para movimiento hacia un destino (Wohin? — dirección) y dativo para ubicación en reposo (Wo? — posición). Compara: Ich gehe in den Park (Acus. — movimiento) vs. Ich bin im Park (Dat. — ubicación). "Im" es la contracción de "in dem", "ins" de "in das", "am" de "an dem", "ans" de "an das". La palabra interrogativa revela el caso: Wohin gehst du? → **Acusativo**. Wo bist du? → **Dativo**.\nError frecuente: usar dativo para movimiento (*Ich gehe in dem Park) o acusativo para ubicación (*Ich bin in den Park).',
      fr: 'Les neuf prépositions à double régime (**Wechselpräpositionen**) — an, auf, hinter, in, neben, über, unter, vor, zwischen — régissent l\'accusatif pour un mouvement vers une destination (Wohin ? — direction) et le datif pour une position au repos (Wo ? — lieu). Comparez : Ich gehe in den Park (Acc. — mouvement) vs. Ich bin im Park (Dat. — lieu). "Im" est la contraction de "in dem", "ins" de "in das", "am" de "an dem", "ans" de "an das". Le mot interrogatif révèle le cas : Wohin gehst du? → **Accusatif**. Wo bist du? → **Datif**.\nErreur fréquente : utiliser le datif pour un mouvement (*Ich gehe in dem Park) ou l\'accusatif pour un lieu (*Ich bin in den Park).',
      de: 'Die neun **Wechselpräpositionen** — an, auf, hinter, in, neben, über, unter, vor, zwischen — stehen mit **Akkusativ** bei Bewegung zu einem Ziel (Wohin? — Richtung) und mit **Dativ** bei Ruhelage (Wo? — Ort). Vergleiche: Ich gehe in den Park (Akk. — Bewegung) vs. Ich bin im Park (Dat. — Ort). "Im" ist die Verschmelzung von "in dem", "ins" von "in das", "am" von "an dem", "ans" von "an das". Das Fragewort verrät den Fall: Wohin gehst du? → **Akkusativ**. Wo bist du? → **Dativ**.\nHäufiger Fehler: **Dativ** bei Bewegung verwenden (*Ich gehe in dem Park) oder **Akkusativ** bei Ortsangabe (*Ich bin in den Park).',
    },
    examples: [
      {
        sentence: 'Ich gehe in den Park. (Akkusativ)',
        translation: { en: 'I go to the park.', es: 'Voy al parque.', fr: 'Je vais au parc.', de: 'Ich gehe in den Park.' },
      },
      {
        sentence: 'Ich bin im Park. (Dativ)',
        translation: { en: 'I am in the park.', es: 'Estoy en el parque.', fr: 'Je suis dans le parc.', de: 'Ich bin im Park.' },
      },
      {
        sentence: 'Er hängt das Bild an die Wand. (Akkusativ)',
        translation: { en: 'He hangs the picture on the wall.', es: 'Cuelga el cuadro en la pared.', fr: 'Il accroche le tableau au mur.', de: 'Er hängt das Bild an die Wand.' },
      },
    ],
  },

  de_a2_07: {
    rule: {
      en: '**Futur I** is formed with werden (conjugated) + infinitive at the end of the sentence: ich werde kommen, du wirst kommen, er/sie/es wird kommen, wir werden kommen, ihr werdet kommen, sie/Sie werden kommen. **Futur I** expresses future plans (Ich werde morgen kommen), predictions (Es wird regnen), and assumptions about the present (Er wird wohl zu Hause sein — "He\'s probably at home").\nIn spoken German, the present tense with a time indicator is often used instead of **Futur I**: Ich komme morgen (= Ich werde morgen kommen).\nSignal words: morgen, nächste Woche, bald, in Zukunft, wahrscheinlich, wohl.\nCommon mistake: confusing werden as auxiliary (**Futur I**) with werden as main verb meaning "to become" (Er wird Arzt).',
      es: 'El **Futur I** se forma con werden (conjugado) + infinitivo al final de la oración: ich werde kommen, du wirst kommen, er/sie/es wird kommen, wir werden kommen, ihr werdet kommen, sie/Sie werden kommen. El **Futur I** expresa planes futuros (Ich werde morgen kommen), predicciones (Es wird regnen) y suposiciones sobre el presente (Er wird wohl zu Hause sein — "Probablemente está en casa").\nEn el habla, el presente con indicador temporal se usa a menudo en lugar del **Futur I**: Ich komme morgen (= Ich werde morgen kommen).\nIndicadores: morgen, nächste Woche, bald, in Zukunft, wahrscheinlich, wohl.\nError frecuente: confundir werden como auxiliar (**Futur I**) con werden como verbo principal "convertirse en" (Er wird Arzt).',
      fr: 'Le **Futur I** se forme avec werden (conjugué) + infinitif en fin de phrase : ich werde kommen, du wirst kommen, er/sie/es wird kommen, wir werden kommen, ihr werdet kommen, sie/Sie werden kommen. Le **Futur I** exprime des projets futurs (Ich werde morgen kommen), des prédictions (Es wird regnen) et des suppositions sur le présent (Er wird wohl zu Hause sein — "Il est probablement chez lui"). À l\'oral, le présent avec un indicateur temporel remplace souvent le **Futur I** : Ich komme morgen (= Ich werde morgen kommen).\nMots-clés : morgen, nächste Woche, bald, in Zukunft, wahrscheinlich, wohl.\nErreur fréquente : confondre werden comme auxiliaire (**Futur I**) avec werden verbe principal signifiant "devenir" (Er wird Arzt).',
      de: 'Das **Futur I** wird mit werden (konjugiert) + Infinitiv am Satzende gebildet: ich werde kommen, du wirst kommen, er/sie/es wird kommen, wir werden kommen, ihr werdet kommen, sie/Sie werden kommen. Das **Futur I** drückt Zukunftspläne (Ich werde morgen kommen), Vorhersagen (Es wird regnen) und Vermutungen über die Gegenwart aus (Er wird wohl zu Hause sein).\nIm gesprochenen Deutsch wird statt **Futur I** oft das **Präsens** mit Zeitangabe verwendet: Ich komme morgen (= Ich werde morgen kommen).\nSignalwörter: morgen, nächste Woche, bald, in Zukunft, wahrscheinlich, wohl.\nHäufiger Fehler: werden als Hilfsverb (**Futur I**) mit werden als Vollverb "werden zu" verwechseln (Er wird Arzt).',
    },
    examples: [
      {
        sentence: 'Ich werde morgen kommen.',
        translation: { en: 'I will come tomorrow.', es: 'Vendré mañana.', fr: 'Je viendrai demain.', de: 'Ich werde morgen kommen.' },
      },
      {
        sentence: 'Er wird wohl zu Hause sein.',
        translation: { en: 'He is probably at home.', es: 'Seguramente estará en casa.', fr: 'Il est probablement chez lui.', de: 'Er wird wohl zu Hause sein.' },
      },
      {
        sentence: 'Es wird morgen regnen.',
        translation: { en: 'It will rain tomorrow.', es: 'Lloverá mañana.', fr: 'Il pleuvra demain.', de: 'Es wird morgen regnen.' },
      },
    ],
  },

  de_a2_08: {
    rule: {
      en: 'Prepositions in German govern fixed cases. **Dative** prepositions (always dative): aus, bei, mit, nach, seit, von, zu, gegenüber — mnemonic: "aus-bei-mit nach seit-von-zu". **Accusative** prepositions (always accusative): durch, für, gegen, ohne, um — mnemonic: "durch-für-gegen ohne-um".\nContractions are common: zu dem → zum, zu der → zur, bei dem → beim, von dem → vom. After these prepositions, the article and any adjective/noun must be in the correct case.\nCommon mistake: using accusative after dative prepositions (*mit den Mann instead of mit dem Mann) or dative after accusative prepositions (*für dem Kind instead of für das Kind).',
      es: 'Las preposiciones en alemán rigen casos fijos. Preposiciones de dativo (siempre dativo): aus, bei, mit, nach, seit, von, zu, gegenüber — mnemotecnia: "aus-bei-mit nach seit-von-zu". Preposiciones de acusativo (siempre acusativo): durch, für, gegen, ohne, um — mnemotecnia: "durch-für-gegen ohne-um".\nLas contracciones son comunes: zu dem → zum, zu der → zur, bei dem → beim, von dem → vom. Tras estas preposiciones, el artículo y cualquier adjetivo/sustantivo deben estar en el caso correcto.\nError frecuente: usar acusativo tras preposiciones de dativo (*mit den Mann en vez de mit dem Mann) o dativo tras preposiciones de acusativo (*für dem Kind en vez de für das Kind).',
      fr: 'Les prépositions en allemand régissent des cas fixes. Prépositions à datif (toujours datif) : aus, bei, mit, nach, seit, von, zu, gegenüber — mnémonique : "aus-bei-mit nach seit-von-zu". Prépositions à accusatif (toujours accusatif) : durch, für, gegen, ohne, um — mnémonique : "durch-für-gegen ohne-um".\nLes contractions sont courantes : zu dem → zum, zu der → zur, bei dem → beim, von dem → vom. Après ces prépositions, l\'article et tout adjectif/nom doivent être au bon cas.\nErreur fréquente : utiliser l\'accusatif après des prépositions à datif (*mit den Mann au lieu de mit dem Mann) ou le datif après des prépositions à accusatif (*für dem Kind au lieu de für das Kind).',
      de: 'Präpositionen im Deutschen regieren feste Fälle. Dativpräpositionen (immer **Dativ**): aus, bei, mit, nach, seit, von, zu, gegenüber — Eselsbrücke: "aus-bei-mit nach seit-von-zu". Akkusativpräpositionen (immer **Akkusativ**): durch, für, gegen, ohne, um — Eselsbrücke: "durch-für-gegen ohne-um".\nVerschmelzungen sind häufig: zu dem → zum, zu der → zur, bei dem → beim, von dem → vom. Nach diesen Präpositionen müssen Artikel und eventuelle Adjektive/Nomen im richtigen Fall stehen.\nHäufiger Fehler: **Akkusativ** nach Dativpräpositionen verwenden (*mit den Mann statt mit dem Mann) oder **Dativ** nach Akkusativpräpositionen (*für dem Kind statt für das Kind).',
    },
    examples: [
      {
        sentence: 'Ich fahre mit dem Bus.',
        translation: { en: 'I travel by bus.', es: 'Viajo en autobús.', fr: 'Je voyage en bus.', de: 'Ich fahre mit dem Bus.' },
      },
      {
        sentence: 'Das Geschenk ist für dich.',
        translation: { en: 'The gift is for you.', es: 'El regalo es para ti.', fr: 'Le cadeau est pour toi.', de: 'Das Geschenk ist für dich.' },
      },
      {
        sentence: 'Sie kommt aus der Schweiz.',
        translation: { en: 'She comes from Switzerland.', es: 'Ella viene de Suiza.', fr: 'Elle vient de Suisse.', de: 'Sie kommt aus der Schweiz.' },
      },
    ],
  },

  // ─── B1 ───────────────────────────────────────────────────────────────

  de_b1_01: {
    rule: {
      en: 'The **Plusquamperfekt** (past perfect) is formed with hatte or war (**Präteritum** of haben/sein) + **Partizip II**. It describes an action completed before another past action (Vorzeitigkeit).\nStructure: Als ich ankam, hatte er schon gegessen. The choice of hatte vs. war follows the same rules as **Perfekt**: sein for movement/state-change verbs, haben for the rest.\nSignal words: bevor, nachdem, als, bereits, schon. After "nachdem" the **Plusquamperfekt** is required in the subordinate clause: Nachdem er gegessen hatte, ging er spazieren.\nCommon mistake: using **Perfekt** instead of **Plusquamperfekt** after nachdem (*Nachdem er gegessen hat, ging er).',
      es: 'El **Plusquamperfekt** (pluscuamperfecto) se forma con hatte o war (**Präteritum** de haben/sein) + **Partizip II**. Describe una acción completada antes de otra pasada (anterioridad).\nEstructura: Als ich ankam, hatte er schon gegessen. La elección de hatte vs. war sigue las mismas reglas del **Perfekt**: sein para verbos de movimiento/cambio de estado, haben para el resto.\nIndicadores: bevor, nachdem, als, bereits, schon. Tras "nachdem" el **Plusquamperfekt** es obligatorio en la subordinada: Nachdem er gegessen hatte, ging er spazieren.\nError frecuente: usar **Perfekt** en vez de **Plusquamperfekt** tras nachdem (*Nachdem er gegessen hat, ging er).',
      fr: 'Le **Plusquamperfekt** (plus-que-parfait) se forme avec hatte ou war (**Präteritum** de haben/sein) + **Partizip II**. Il décrit une action achevée avant une autre action passée (antériorité).\nStructure : Als ich ankam, hatte er schon gegessen. Le choix entre hatte et war suit les mêmes règles que le **Perfekt** : sein pour les verbes de mouvement/changement d\'état, haben pour les autres.\nMots-clés : bevor, nachdem, als, bereits, schon. Après "nachdem", le **Plusquamperfekt** est obligatoire dans la subordonnée : Nachdem er gegessen hatte, ging er spazieren.\nErreur fréquente : utiliser le **Perfekt** au lieu du **Plusquamperfekt** après nachdem (*Nachdem er gegessen hat, ging er).',
      de: 'Das **Plusquamperfekt** wird mit hatte oder war (**Präteritum** von haben/sein) + **Partizip II** gebildet. Es beschreibt eine Handlung, die vor einer anderen vergangenen Handlung abgeschlossen war (Vorzeitigkeit).\nStruktur: Als ich ankam, hatte er schon gegessen. Die Wahl zwischen hatte und war folgt denselben Regeln wie beim **Perfekt**: sein bei Bewegungs-/Zustandsverben, haben beim Rest.\nSignalwörter: bevor, nachdem, als, bereits, schon. Nach "nachdem" ist das **Plusquamperfekt** im Nebensatz obligatorisch: Nachdem er gegessen hatte, ging er spazieren.\nHäufiger Fehler: **Perfekt** statt **Plusquamperfekt** nach nachdem verwenden (*Nachdem er gegessen hat, ging er).',
    },
    examples: [
      {
        sentence: 'Ich hatte schon gegessen, als er kam.',
        translation: { en: 'I had already eaten when he arrived.', es: 'Ya había comido cuando él llegó.', fr: 'J\'avais déjà mangé quand il est arrivé.', de: 'Ich hatte schon gegessen, als er kam.' },
      },
      {
        sentence: 'Sie war schon gegangen, bevor ich ankam.',
        translation: { en: 'She had already left before I arrived.', es: 'Ella ya se había ido antes de que yo llegara.', fr: 'Elle était déjà partie avant mon arrivée.', de: 'Sie war schon gegangen, bevor ich ankam.' },
      },
      {
        sentence: 'Nachdem er den Brief geschrieben hatte, ging er zur Post.',
        translation: { en: 'After he had written the letter, he went to the post office.', es: 'Después de haber escrito la carta, fue a correos.', fr: 'Après avoir écrit la lettre, il est allé à la poste.', de: 'Nachdem er den Brief geschrieben hatte, ging er zur Post.' },
      },
    ],
  },

  de_b1_02: {
    rule: {
      en: '**Konjunktiv II** expresses wishes, hypothetical situations, and polite requests. The most common forms are: wäre (would be), hätte (would have), and würde + infinitive (would do). Irregular verbs often have their own **Konjunktiv II** forms with Umlaut: käme (from kommen), ginge (from gehen), wüsste (from wissen), bräuchte (from brauchen). For regular verbs, the **Konjunktiv II** is identical to the **Präteritum**, so würde + infinitive is used instead: *machte → würde machen. Structure for wishes: Wenn ich reich wäre, würde ich reisen. For polite requests: Könnten Sie mir helfen? Hätten Sie einen Moment?\nCommon mistake: using würde with sein/haben (*würde sein, *würde haben) instead of wäre/hätte.',
      es: 'El **Konjunktiv II** expresa deseos, situaciones hipotéticas y peticiones corteses. Las formas más comunes son: wäre (sería), hätte (tendría) y würde + infinitivo (haría). Los verbos irregulares suelen tener formas propias con diéresis: käme (de kommen), ginge (de gehen), wüsste (de wissen), bräuchte (de brauchen). Para verbos regulares, el **Konjunktiv II** es idéntico al **Präteritum**, por lo que se usa würde + infinitivo: *machte → würde machen. Estructura para deseos: Wenn ich reich wäre, würde ich reisen. Para peticiones corteses: Könnten Sie mir helfen? Hätten Sie einen Moment?\nError frecuente: usar würde con sein/haben (*würde sein, *würde haben) en vez de wäre/hätte.',
      fr: 'Le **Konjunktiv II** exprime des souhaits, des situations hypothétiques et des demandes polies. Les formes les plus courantes sont : wäre (serait), hätte (aurait) et würde + infinitif (ferait). Les verbes irréguliers ont souvent leurs propres formes avec tréma : käme (de kommen), ginge (de gehen), wüsste (de wissen), bräuchte (de brauchen). Pour les verbes réguliers, le **Konjunktiv II** est identique au **Präteritum**, on utilise donc würde + infinitif : *machte → würde machen. Structure pour les souhaits : Wenn ich reich wäre, würde ich reisen. Pour les demandes polies : Könnten Sie mir helfen? Hätten Sie einen Moment?\nErreur fréquente : utiliser würde avec sein/haben (*würde sein, *würde haben) au lieu de wäre/hätte.',
      de: 'Der **Konjunktiv II** drückt Wünsche, hypothetische Situationen und höfliche Bitten aus. Die häufigsten Formen sind: wäre (Sein), hätte (Haben) und würde + Infinitiv. Unregelmäßige Verben haben oft eigene Konjunktiv-II-Formen mit Umlaut: käme (von kommen), ginge (von gehen), wüsste (von wissen), bräuchte (von brauchen). Bei regelmäßigen Verben ist der **Konjunktiv II** identisch mit dem **Präteritum**, deshalb verwendet man würde + Infinitiv: *machte → würde machen. Struktur für Wünsche: Wenn ich reich wäre, würde ich reisen. Für höfliche Bitten: Könnten Sie mir helfen? Hätten Sie einen Moment?\nHäufiger Fehler: würde bei sein/haben verwenden (*würde sein, *würde haben) statt wäre/hätte.',
    },
    examples: [
      {
        sentence: 'Ich hätte gern ein Glas Wasser.',
        translation: { en: 'I would like a glass of water.', es: 'Me gustaría un vaso de agua.', fr: 'J\'aimerais un verre d\'eau.', de: 'Ich hätte gern ein Glas Wasser.' },
      },
      {
        sentence: 'Wenn ich reich wäre, würde ich reisen.',
        translation: { en: 'If I were rich, I would travel.', es: 'Si fuera rico, viajaría.', fr: 'Si j\'étais riche, je voyagerais.', de: 'Wenn ich reich wäre, würde ich reisen.' },
      },
      {
        sentence: 'Könnten Sie mir bitte helfen?',
        translation: { en: 'Could you please help me?', es: '¿Podría ayudarme, por favor?', fr: 'Pourriez-vous m\'aider, s\'il vous plaît ?', de: 'Könnten Sie mir bitte helfen?' },
      },
    ],
  },

  de_b1_03: {
    rule: {
      en: '**Konjunktiv II** is triggered by specific grammatical contexts: wenn-clauses for unreal conditions (Wenn ich Zeit hätte, würde ich kommen), als ob/als wenn for "as if" (Er tut so, als ob er alles wüsste), wishes with gern/lieber/am liebsten (Ich wäre gern in Paris), polite requests with modal verbs (Könnten Sie..., Dürfte ich..., Sollte ich...), and after fast/beinahe for near-misses (Fast hätte ich den Zug verpasst). In wenn-clauses, wenn can be omitted by inverting verb and subject: Hätte ich Zeit, würde ich kommen (= Wenn ich Zeit hätte...).\nCommon mistake: using Indikativ after als ob (*Er tut so, als ob er alles weiß instead of wüsste).',
      es: 'El **Konjunktiv II** se activa en contextos gramaticales específicos: cláusulas con wenn para condiciones irreales (Wenn ich Zeit hätte, würde ich kommen), als ob/als wenn para "como si" (Er tut so, als ob er alles wüsste), deseos con gern/lieber/am liebsten (Ich wäre gern in Paris), peticiones corteses con verbos modales (Könnten Sie..., Dürfte ich..., Sollte ich...) y tras fast/beinahe para casi-acciones (Fast hätte ich den Zug verpasst). En cláusulas con wenn, este puede omitirse invirtiendo verbo y sujeto: Hätte ich Zeit, würde ich kommen (= Wenn ich Zeit hätte...).\nError frecuente: usar Indikativ tras als ob (*Er tut so, als ob er alles weiß en vez de wüsste).',
      fr: 'Le **Konjunktiv II** est déclenché par des contextes grammaticaux spécifiques : subordonnées en wenn pour les conditions irréelles (Wenn ich Zeit hätte, würde ich kommen), als ob/als wenn pour "comme si" (Er tut so, als ob er alles wüsste), souhaits avec gern/lieber/am liebsten (Ich wäre gern in Paris), demandes polies avec les modaux (Könnten Sie..., Dürfte ich..., Sollte ich...) et après fast/beinahe pour les quasi-événements (Fast hätte ich den Zug verpasst).\nDans les subordonnées en wenn, wenn peut être omis en inversant verbe et sujet : Hätte ich Zeit, würde ich kommen (= Wenn ich Zeit hätte...).\nErreur fréquente : utiliser l\'indicatif après als ob (*Er tut so, als ob er alles weiß au lieu de wüsste).',
      de: 'Der **Konjunktiv II** wird durch bestimmte grammatische Kontexte ausgelöst: Wenn-Sätze für irreale Bedingungen (Wenn ich Zeit hätte, würde ich kommen), als ob/als wenn für "als ob" (Er tut so, als ob er alles wüsste), Wünsche mit gern/lieber/am liebsten (Ich wäre gern in Paris), höfliche Bitten mit Modalverben (Könnten Sie..., Dürfte ich..., Sollte ich...) und nach fast/beinahe (Fast hätte ich den Zug verpasst). In Wenn-Sätzen kann wenn weggelassen werden, indem Verb und Subjekt getauscht werden: Hätte ich Zeit, würde ich kommen (= Wenn ich Zeit hätte...).\nHäufiger Fehler: Indikativ nach als ob verwenden (*Er tut so, als ob er alles weiß statt wüsste).',
    },
    examples: [
      {
        sentence: 'Wenn ich Zeit hätte, würde ich dir helfen.',
        translation: { en: 'If I had time, I would help you.', es: 'Si tuviera tiempo, te ayudaría.', fr: 'Si j\'avais le temps, je t\'aiderais.', de: 'Wenn ich Zeit hätte, würde ich dir helfen.' },
      },
      {
        sentence: 'Er tut so, als ob er alles wüsste.',
        translation: { en: 'He acts as if he knew everything.', es: 'Actúa como si lo supiera todo.', fr: 'Il fait comme s\'il savait tout.', de: 'Er tut so, als ob er alles wüsste.' },
      },
      {
        sentence: 'Fast hätte ich den Zug verpasst.',
        translation: { en: 'I almost missed the train.', es: 'Casi pierdo el tren.', fr: 'J\'ai failli rater le train.', de: 'Fast hätte ich den Zug verpasst.' },
      },
    ],
  },

  de_b1_04: {
    rule: {
      en: 'The passive voice (**Vorgangspassiv**) is formed with werden + **Partizip II** and focuses on the action rather than the actor. Present: Das Buch wird gelesen. **Präteritum**: Das Buch wurde gelesen. **Perfekt**: Das Buch ist gelesen worden (note: worden, not geworden). The agent is introduced with "von" + dative (for people/organizations) or "durch" + accusative (for means/instruments): Das Buch wurde von dem Autor geschrieben. Die Tür wurde durch den Wind geöffnet. Not all verbs can form a passive — only transitive verbs with a direct object. Intransitive verbs can form an impersonal passive: Es wurde viel gelacht.\nCommon mistake: using "geworden" instead of "worden" in **Perfekt** passive (*Das Buch ist gelesen geworden).',
      es: 'La voz pasiva (**Vorgangspassiv**) se forma con werden + **Partizip II** y enfoca la acción en lugar del agente. Presente: Das Buch wird gelesen. **Präteritum**: Das Buch wurde gelesen. **Perfekt**: Das Buch ist gelesen worden (nota: worden, no geworden). El agente se introduce con "von" + dativo (personas/organizaciones) o "durch" + acusativo (medios/instrumentos): Das Buch wurde von dem Autor geschrieben. Die Tür wurde durch den Wind geöffnet. No todos los verbos forman pasiva — solo los transitivos con objeto directo. Los intransitivos pueden formar pasiva impersonal: Es wurde viel gelacht.\nError frecuente: usar "geworden" en vez de "worden" en el **Perfekt** pasivo (*Das Buch ist gelesen geworden).',
      fr: 'La voix passive (**Vorgangspassiv**) se forme avec werden + **Partizip II** et met l\'accent sur l\'action plutôt que sur l\'acteur. Présent : Das Buch wird gelesen. **Präteritum** : Das Buch wurde gelesen. **Perfekt** : Das Buch ist gelesen worden (attention : worden, pas geworden). L\'agent est introduit par "von" + datif (personnes/organisations) ou "durch" + accusatif (moyens/instruments) : Das Buch wurde von dem Autor geschrieben. Die Tür wurde durch den Wind geöffnet. Tous les verbes ne peuvent pas former un passif — seulement les transitifs avec un COD. Les intransitifs peuvent former un passif impersonnel : Es wurde viel gelacht.\nErreur fréquente : utiliser "geworden" au lieu de "worden" au **Perfekt** passif (*Das Buch ist gelesen geworden).',
      de: 'Das **Vorgangspassiv** wird mit werden + **Partizip II** gebildet und stellt die Handlung in den Vordergrund statt des Handelnden. **Präsens**: Das Buch wird gelesen. **Präteritum**: Das Buch wurde gelesen. **Perfekt**: Das Buch ist gelesen worden (Achtung: worden, nicht geworden). Der Handelnde wird mit "von" + **Dativ** (Personen/Organisationen) oder "durch" + **Akkusativ** (Mittel/Instrumente) eingeführt: Das Buch wurde von dem Autor geschrieben. Die Tür wurde durch den Wind geöffnet. **Nicht** alle Verben bilden ein Passiv — nur transitive mit direktem Objekt. Intransitive können ein unpersönliches Passiv bilden: Es wurde viel gelacht.\nHäufiger Fehler: "geworden" statt "worden" im **Perfekt**-Passiv verwenden (*Das Buch ist gelesen geworden).',
    },
    examples: [
      {
        sentence: 'Das Buch wird von vielen Leuten gelesen.',
        translation: { en: 'The book is read by many people.', es: 'El libro es leído por mucha gente.', fr: 'Le livre est lu par beaucoup de gens.', de: 'Das Buch wird von vielen Leuten gelesen.' },
      },
      {
        sentence: 'Die Tür wurde geschlossen.',
        translation: { en: 'The door was closed.', es: 'La puerta fue cerrada.', fr: 'La porte a été fermée.', de: 'Die Tür wurde geschlossen.' },
      },
      {
        sentence: 'Das Haus ist letztes Jahr gebaut worden.',
        translation: { en: 'The house was built last year.', es: 'La casa fue construida el año pasado.', fr: 'La maison a été construite l\'année dernière.', de: 'Das Haus ist letztes Jahr gebaut worden.' },
      },
    ],
  },

  de_b1_05: {
    rule: {
      en: 'Relative clauses provide additional information about a noun and are introduced by relative pronouns (der, die, das, etc.). The relative pronoun agrees in gender and number with its antecedent, but its case depends on its function within the relative clause. **Nominative**: Der Mann, der dort steht (who = subject). **Accusative**: Der Mann, den ich kenne (whom = direct object). **Dative**: Der Mann, dem ich helfe (to whom = indirect object). The verb in the relative clause goes to the end. Relative clauses are always separated from the main clause by commas.\nCommon mistake: using the wrong case for the relative pronoun — determine the pronoun\'s role within the relative clause, not in the main clause.',
      es: 'Las oraciones de relativo proporcionan información adicional sobre un sustantivo y se introducen con pronombres relativos (der, die, das, etc.). El pronombre relativo concuerda en género y número con su antecedente, pero su caso depende de su función dentro de la oración de relativo. **Nominativo**: Der Mann, der dort steht (que = sujeto). **Acusativo**: Der Mann, den ich kenne (que = objeto directo). **Dativo**: Der Mann, dem ich helfe (a quien = objeto indirecto). El verbo va al final de la oración de relativo. Siempre se separan con comas.\nError frecuente: usar el caso incorrecto — determina la función del pronombre dentro de la oración de relativo, no en la principal.',
      fr: 'Les propositions relatives fournissent des informations supplémentaires sur un nom et sont introduites par des pronoms relatifs (der, die, das, etc.). Le pronom relatif s\'accorde en genre et nombre avec son antécédent, mais son cas dépend de sa fonction dans la relative. **Nominatif** : Der Mann, der dort steht (qui = sujet). **Accusatif** : Der Mann, den ich kenne (que = COD). **Datif** : Der Mann, dem ich helfe (à qui = COI). Le verbe de la relative se place à la fin. Les relatives sont toujours séparées par des virgules.\nErreur fréquente : utiliser le mauvais cas — déterminez le rôle du pronom dans la relative, pas dans la principale.',
      de: 'Relativsätze liefern zusätzliche Informationen über ein Nomen und werden durch Relativpronomen (der, die, das etc.) eingeleitet. Das Relativpronomen stimmt in Genus und Numerus mit seinem Bezugswort überein, sein Kasus richtet sich aber nach seiner Funktion im Relativsatz. **Nominativ**: Der Mann, der dort steht (der = Subjekt). **Akkusativ**: Der Mann, den ich kenne (den = direktes Objekt). **Dativ**: Der Mann, dem ich helfe (dem = indirektes Objekt). Das Verb im Relativsatz steht am Ende. Relativsätze werden immer durch Kommas abgetrennt.\nHäufiger Fehler: den falschen Kasus verwenden — die Funktion des Pronomens im Relativsatz bestimmen, nicht im Hauptsatz.',
    },
    examples: [
      {
        sentence: 'Der Mann, der dort steht, ist mein Lehrer.',
        translation: { en: 'The man who is standing there is my teacher.', es: 'El hombre que está ahí es mi profesor.', fr: 'L\'homme qui se tient là-bas est mon professeur.', de: 'Der Mann, der dort steht, ist mein Lehrer.' },
      },
      {
        sentence: 'Das Buch, das ich lese, ist spannend.',
        translation: { en: 'The book that I am reading is exciting.', es: 'El libro que estoy leyendo es emocionante.', fr: 'Le livre que je lis est passionnant.', de: 'Das Buch, das ich lese, ist spannend.' },
      },
      {
        sentence: 'Die Frau, der ich geholfen habe, war sehr dankbar.',
        translation: { en: 'The woman whom I helped was very grateful.', es: 'La mujer a la que ayudé estaba muy agradecida.', fr: 'La femme que j\'ai aidée était très reconnaissante.', de: 'Die Frau, der ich geholfen habe, war sehr dankbar.' },
      },
    ],
  },

  de_b1_06: {
    rule: {
      en: 'German word order follows strict rules based on conjunction type. \n• Coordinating conjunctions (und, aber, oder, denn, sondern) do NOT change word order — the verb stays in position 2: Er kommt nicht, denn er ist krank.\n• Subordinating conjunctions (weil, dass, wenn, ob, obwohl, damit, bevor, nachdem, während, seit, als) send the conjugated verb to the END: Ich bleibe zu Hause, weil ich krank bin.\n• Adverbial conjunctions (deshalb, trotzdem, deswegen, außerdem, danach) cause inversion — verb before subject: Er ist krank, deshalb bleibt er zu Hause.\nCommon mistake: treating weil like denn (*Ich bleibe zu Hause, weil ich bin krank — verb must go to the end after weil).',
      es: 'El orden de palabras en alemán sigue reglas estrictas según el tipo de conjunción. \n• Las coordinantes (und, aber, oder, denn, sondern) NO cambian el orden — el verbo queda en posición 2: Er kommt nicht, denn er ist krank.\n• Las subordinantes (weil, dass, wenn, ob, obwohl, damit, bevor, nachdem, während, seit, als) envían el verbo conjugado al FINAL: Ich bleibe zu Hause, weil ich krank bin.\n• Las conjunciones adverbiales (deshalb, trotzdem, deswegen, außerdem, danach) causan inversión — verbo antes del sujeto: Er ist krank, deshalb bleibt er zu Hause.\nError frecuente: tratar weil como denn (*Ich bleibe zu Hause, weil ich bin krank — el verbo debe ir al final tras weil).',
      fr: 'L\'ordre des mots en allemand suit des règles strictes selon le type de conjonction. \n• Les conjonctions de coordination (und, aber, oder, denn, sondern) ne changent PAS l\'ordre — le verbe reste en position 2 : Er kommt nicht, denn er ist krank.\n• Les conjonctions de subordination (weil, dass, wenn, ob, obwohl, damit, bevor, nachdem, während, seit, als) envoient le verbe conjugué à la FIN : Ich bleibe zu Hause, weil ich krank bin.\n• Les adverbes de liaison (deshalb, trotzdem, deswegen, außerdem, danach) provoquent l\'inversion — verbe avant sujet : Er ist krank, deshalb bleibt er zu Hause.\nErreur fréquente : traiter weil comme denn (*Ich bleibe zu Hause, weil ich bin krank — le verbe doit aller à la fin après weil).',
      de: 'Die Wortstellung im Deutschen folgt strikten Regeln je nach Konjunktionstyp. \n• Koordinierende Konjunktionen (und, aber, oder, denn, sondern) ändern die Wortstellung NICHT — das Verb bleibt auf Position 2: Er kommt nicht, denn er ist krank.\n• Subordinierende Konjunktionen (weil, dass, wenn, ob, obwohl, damit, bevor, nachdem, während, seit, als) stellen das konjugierte Verb ans ENDE: Ich bleibe zu Hause, weil ich krank bin.\n• Konjunktionaladverbien (deshalb, trotzdem, deswegen, außerdem, danach) bewirken Inversion — Verb vor Subjekt: Er ist krank, deshalb bleibt er zu Hause.\nHäufiger Fehler: weil wie denn behandeln (*Ich bleibe zu Hause, weil ich bin krank — das Verb muss nach weil ans Ende).',
    },
    examples: [
      {
        sentence: 'Ich bleibe zu Hause, weil ich krank bin.',
        translation: { en: 'I stay home because I am sick.', es: 'Me quedo en casa porque estoy enfermo.', fr: 'Je reste à la maison parce que je suis malade.', de: 'Ich bleibe zu Hause, weil ich krank bin.' },
      },
      {
        sentence: 'Er kommt nicht, aber sie kommt.',
        translation: { en: 'He is not coming, but she is coming.', es: 'Él no viene, pero ella sí.', fr: 'Il ne vient pas, mais elle vient.', de: 'Er kommt nicht, aber sie kommt.' },
      },
      {
        sentence: 'Er ist krank, deshalb bleibt er zu Hause.',
        translation: { en: 'He is sick, therefore he stays home.', es: 'Está enfermo, por eso se queda en casa.', fr: 'Il est malade, c\'est pourquoi il reste à la maison.', de: 'Er ist krank, deshalb bleibt er zu Hause.' },
      },
    ],
  },

  de_b1_07: {
    rule: {
      en: 'The nine **Wechselpräpositionen** — an, auf, hinter, in, neben, über, unter, vor, zwischen — require careful attention to verb pairs that distinguish direction from position.\nKey pairs: stellen/stehen (put standing/stand), legen/liegen (put lying/lie), setzen/sitzen (put sitting/sit), hängen/hängen (hang up/hang). The movement verbs (stellen, legen, setzen) are weak, take accusative, and use haben in **Perfekt**: Ich habe das Buch auf den Tisch gelegt. The position verbs (stehen, liegen, sitzen) are strong, take dative, and use haben in **Perfekt**: Das Buch hat auf dem Tisch gelegen.\nCommon mistake: mixing up these pairs (*Das Buch steht auf den Tisch instead of auf dem Tisch).',
      es: 'Las nueve **Wechselpräpositionen** — an, auf, hinter, in, neben, über, unter, vor, zwischen — requieren atención a los pares de verbos que distinguen dirección de posición.\nPares clave: stellen/stehen (colocar de pie/estar de pie), legen/liegen (colocar tumbado/estar tumbado), setzen/sitzen (sentar/estar sentado), hängen/hängen (colgar/estar colgado). Los verbos de movimiento (stellen, legen, setzen) son débiles, rigen acusativo y usan haben en **Perfekt**: Ich habe das Buch auf den Tisch gelegt. Los verbos de posición (stehen, liegen, sitzen) son fuertes, rigen dativo y usan haben en **Perfekt**: Das Buch hat auf dem Tisch gelegen.\nError frecuente: confundir estos pares (*Das Buch steht auf den Tisch en vez de auf dem Tisch).',
      fr: 'Les neuf **Wechselpräpositionen** — an, auf, hinter, in, neben, über, unter, vor, zwischen — exigent une attention particulière aux paires de verbes distinguant direction et position.\nPaires clés : stellen/stehen (poser debout/être debout), legen/liegen (poser couché/être couché), setzen/sitzen (asseoir/être assis), hängen/hängen (accrocher/être accroché). Les verbes de mouvement (stellen, legen, setzen) sont faibles, régissent l\'accusatif et utilisent haben au **Perfekt** : Ich habe das Buch auf den Tisch gelegt. Les verbes de position (stehen, liegen, sitzen) sont forts, régissent le datif et utilisent haben au **Perfekt** : Das Buch hat auf dem Tisch gelegen.\nErreur fréquente : confondre ces paires (*Das Buch steht auf den Tisch au lieu de auf dem Tisch).',
      de: 'Die neun **Wechselpräpositionen** — an, auf, hinter, in, neben, über, unter, vor, zwischen — erfordern besondere Aufmerksamkeit bei Verbpaaren, die Richtung von Lage unterscheiden.\nWichtige Paare: stellen/stehen (hinstellen/dastehen), legen/liegen (hinlegen/daliegen), setzen/sitzen (hinsetzen/dasitzen), hängen/hängen (aufhängen/dorthängen). Die Bewegungsverben (stellen, legen, setzen) sind schwach, verlangen **Akkusativ** und bilden das **Perfekt** mit haben: Ich habe das Buch auf den Tisch gelegt. Die Lageverben (stehen, liegen, sitzen) sind stark, verlangen **Dativ** und bilden das **Perfekt** mit haben: Das Buch hat auf dem Tisch gelegen.\nHäufiger Fehler: diese Paare verwechseln (*Das Buch steht auf den Tisch statt auf dem Tisch).',
    },
    examples: [
      {
        sentence: 'Ich hänge das Bild an die Wand. (Akkusativ)',
        translation: { en: 'I hang the picture on the wall.', es: 'Cuelgo el cuadro en la pared.', fr: 'J\'accroche le tableau au mur.', de: 'Ich hänge das Bild an die Wand.' },
      },
      {
        sentence: 'Das Bild hängt an der Wand. (Dativ)',
        translation: { en: 'The picture hangs on the wall.', es: 'El cuadro está colgado en la pared.', fr: 'Le tableau est accroché au mur.', de: 'Das Bild hängt an der Wand.' },
      },
      {
        sentence: 'Sie legt das Kind ins Bett. / Das Kind liegt im Bett.',
        translation: { en: 'She puts the child to bed. / The child lies in bed.', es: 'Acuesta al niño. / El niño está acostado.', fr: 'Elle met l\'enfant au lit. / L\'enfant est couché.', de: 'Sie legt das Kind ins Bett. / Das Kind liegt im Bett.' },
      },
    ],
  },

  de_b1_08: {
    rule: {
      en: 'Separable verbs form the **Partizip II** by inserting -ge- between the prefix and the stem: aufmachen → aufgemacht, anfangen → angefangen, einkaufen → eingekauft, zurückkommen → zurückgekommen. Strong separable verbs change the stem vowel as well: anfangen → angefangen (not *angefangt), einladen → eingeladen, aufstehen → aufgestanden. Inseparable prefix verbs (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) never get ge-: verstehen → verstanden (not *geverstanden), beginnen → begonnen, empfehlen → empfohlen.\nIn subordinate clauses, separable verbs recombine at the end: Ich weiß, dass er morgen ankommt.\nCommon mistake: adding ge- to inseparable prefix verbs or forgetting it in separable verbs.',
      es: 'Los verbos separables forman el **Partizip II** insertando -ge- entre el prefijo y la raíz: aufmachen → aufgemacht, anfangen → angefangen, einkaufen → eingekauft, zurückkommen → zurückgekommen. Los verbos separables fuertes también cambian la vocal: anfangen → angefangen (no *angefangt), einladen → eingeladen, aufstehen → aufgestanden. Los verbos con prefijo inseparable (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) nunca llevan ge-: verstehen → verstanden (no *geverstanden), beginnen → begonnen, empfehlen → empfohlen.\nEn subordinadas, los verbos separables se reúnen al final: Ich weiß, dass er morgen ankommt.\nError frecuente: añadir ge- a verbos inseparables u olvidarlo en los separables.',
      fr: 'Les verbes séparables forment le **Partizip II** en insérant -ge- entre le préfixe et le radical : aufmachen → aufgemacht, anfangen → angefangen, einkaufen → eingekauft, zurückkommen → zurückgekommen. Les verbes séparables forts changent aussi la voyelle : anfangen → angefangen (pas *angefangt), einladen → eingeladen, aufstehen → aufgestanden. Les verbes à préfixe inséparable (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) ne prennent jamais ge- : verstehen → verstanden (pas *geverstanden), beginnen → begonnen, empfehlen → empfohlen.\nDans les subordonnées, les verbes séparables se recombinent à la fin : Ich weiß, dass er morgen ankommt.\nErreur fréquente : ajouter ge- aux verbes inséparables ou l\'oublier aux séparables.',
      de: 'Trennbare Verben bilden das **Partizip II**, indem -ge- zwischen Präfix und Stamm eingefügt wird: aufmachen → aufgemacht, anfangen → angefangen, einkaufen → eingekauft, zurückkommen → zurückgekommen. Starke trennbare Verben ändern zusätzlich den Stammvokal: anfangen → angefangen (nicht *angefangt), einladen → eingeladen, aufstehen → aufgestanden. Verben mit untrennbarem Präfix (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) bekommen nie ge-: verstehen → verstanden (nicht *geverstanden), beginnen → begonnen, empfehlen → empfohlen.\nIn Nebensätzen werden trennbare Verben am Ende wieder zusammengefügt: Ich weiß, dass er morgen ankommt.\nHäufiger Fehler: ge- bei untrennbaren Verben hinzufügen oder bei trennbaren Verben vergessen.',
    },
    examples: [
      {
        sentence: 'Ich habe die Tür aufgemacht.',
        translation: { en: 'I opened the door.', es: 'He abierto la puerta.', fr: 'J\'ai ouvert la porte.', de: 'Ich habe die Tür aufgemacht.' },
      },
      {
        sentence: 'Der Film hat um acht angefangen.',
        translation: { en: 'The movie started at eight.', es: 'La película empezó a las ocho.', fr: 'Le film a commencé à huit heures.', de: 'Der Film hat um acht angefangen.' },
      },
      {
        sentence: 'Sie hat das Problem nicht verstanden.',
        translation: { en: 'She didn\'t understand the problem.', es: 'No entendió el problema.', fr: 'Elle n\'a pas compris le problème.', de: 'Sie hat das Problem nicht verstanden.' },
      },
    ],
  },

  de_b1_09: {
    rule: {
      en: 'Adjective declension has three patterns depending on what precedes the adjective.\n• After definite articles (der/die/das), adjectives take -e in **Nominative** singular and -en everywhere else (weak declension): der große Mann, die große Frau, das große Kind; den großen Mann, dem großen Mann.\n• After indefinite articles (ein/eine/kein), adjectives take the ending that the article is "missing" — strong in Nom. m. (-er) and Nom./Akk. n. (-es), weak (-en) elsewhere: ein großer Mann, eine große Frau, ein großes Kind.\n• Without articles, adjectives take strong endings that mirror the definite article: großer Kaffee, große Milch, großes Bier.\nCommon mistake: using -e instead of -er/-es after ein (*ein große Mann instead of ein großer Mann).',
      es: 'La declinación del adjetivo tiene tres patrones según lo que precede al adjetivo.\n• Tras artículos definidos (der/die/das), los adjetivos toman -e en **Nominativo** singular y -en en los demás casos (declinación débil): der große Mann, die große Frau, das große Kind; den großen Mann, dem großen Mann.\n• Tras artículos indefinidos (ein/eine/kein), los adjetivos adoptan la terminación que le "falta" al artículo — fuerte en Nom. m. (-er) y Nom./Acus. n. (-es), débil (-en) en los demás: ein großer Mann, eine große Frau, ein großes Kind.\n• Sin artículo, los adjetivos llevan terminaciones fuertes que reflejan el artículo definido: großer Kaffee, große Milch, großes Bier.\nError frecuente: usar -e en vez de -er/-es tras ein (*ein große Mann en vez de ein großer Mann).',
      fr: 'La déclinaison de l\'adjectif suit trois schémas selon ce qui le précède.\n• Après les articles définis (der/die/das), les adjectifs prennent -e au **Nominatif** singulier et -en partout ailleurs (déclinaison faible) : der große Mann, die große Frau, das große Kind ; den großen Mann, dem großen Mann.\n• Après les articles indéfinis (ein/eine/kein), les adjectifs prennent la terminaison que l\'article ne montre pas — forte au Nom. m. (-er) et Nom./Acc. n. (-es), faible (-en) ailleurs : ein großer Mann, eine große Frau, ein großes Kind.\n• Sans article, les adjectifs prennent les terminaisons fortes qui reflètent l\'article défini : großer Kaffee, große Milch, großes Bier.\nErreur fréquente : utiliser -e au lieu de -er/-es après ein (*ein große Mann au lieu de ein großer Mann).',
      de: 'Die Adjektivdeklination hat drei Muster je nach dem, was vor dem Adjektiv steht.\n• Nach bestimmten Artikeln (der/die/das) nehmen Adjektive -e im **Nominativ** Singular und -en überall sonst (schwache Deklination): der große Mann, die große Frau, das große Kind; den großen Mann, dem großen Mann.\n• Nach unbestimmten Artikeln (ein/eine/kein) übernehmen Adjektive die Endung, die dem Artikel "fehlt" — stark im Nom. m. (-er) und Nom./Akk. n. (-es), schwach (-en) sonst: ein großer Mann, eine große Frau, ein großes Kind.\n• Ohne Artikel nehmen Adjektive starke Endungen, die den bestimmten Artikel spiegeln: großer Kaffee, große Milch, großes Bier.\nHäufiger Fehler: -e statt -er/-es nach ein verwenden (*ein große Mann statt ein großer Mann).',
    },
    examples: [
      {
        sentence: 'Der große Mann liest ein gutes Buch.',
        translation: { en: 'The tall man reads a good book.', es: 'El hombre alto lee un buen libro.', fr: 'Le grand homme lit un bon livre.', de: 'Der große Mann liest ein gutes Buch.' },
      },
      {
        sentence: 'Ich trinke kalten Kaffee.',
        translation: { en: 'I drink cold coffee.', es: 'Bebo café frío.', fr: 'Je bois du café froid.', de: 'Ich trinke kalten Kaffee.' },
      },
      {
        sentence: 'Sie hilft dem kleinen Kind.',
        translation: { en: 'She helps the small child.', es: 'Ayuda al niño pequeño.', fr: 'Elle aide le petit enfant.', de: 'Sie hilft dem kleinen Kind.' },
      },
    ],
  },

  de_b1_10: {
    rule: {
      en: 'Comparative: adjective + -er (schnell → schneller). Superlative: am + adjective + -sten (am schnellsten) or der/die/das + adjective + -ste (der schnellste). Short adjectives with a/o/u often get an umlaut: alt → älter, groß → größer. Irregular: gut → besser → am besten, viel → mehr → am meisten, gern → lieber → am liebsten.',
      es: 'Comparativo: adjetivo + -er (schnell → schneller). Superlativo: am + adjetivo + -sten o der/die/das + adjetivo + -ste. Los adjetivos cortos con a/o/u suelen llevar dieresis. Irregulares: gut → besser → am besten, viel → mehr → am meisten.',
      fr: 'Comparatif : adjectif + -er (schnell → schneller). Superlatif : am + adjectif + -sten ou der/die/das + adjectif + -ste. Les adjectifs courts avec a/o/u prennent souvent un trema. Irreguliers : gut → besser → am besten, viel → mehr → am meisten.',
      de: 'Komparativ: Adjektiv + -er (schnell → schneller). Superlativ: am + Adjektiv + -sten (am schnellsten) oder der/die/das + Adjektiv + -ste (der schnellste). Kurze Adjektive mit a/o/u bekommen oft Umlaut: alt → älter, groß → größer. Unregelmäßig: gut → besser → am besten, viel → mehr → am meisten, gern → lieber → am liebsten.',
    },
    examples: [
      {
        sentence: 'Mein Bruder ist älter als ich, aber meine Schwester ist am ältesten.',
        translation: { en: 'My brother is older than me, but my sister is the oldest.', es: 'Mi hermano es mayor que yo, pero mi hermana es la mayor.', fr: 'Mon frere est plus age que moi, mais ma soeur est la plus agee.', de: 'Mein Bruder ist älter als ich, aber meine Schwester ist am ältesten.' },
      },
      {
        sentence: 'Dieses Restaurant ist besser als das andere.',
        translation: { en: 'This restaurant is better than the other one.', es: 'Este restaurante es mejor que el otro.', fr: 'Ce restaurant est meilleur que l\'autre.', de: 'Dieses Restaurant ist besser als das andere.' },
      },
      {
        sentence: 'Je mehr man übt, desto besser wird man.',
        translation: { en: 'The more you practice, the better you get.', es: 'Cuanto mas practicas, mejor te vuelves.', fr: 'Plus on s\'entraine, mieux on devient.', de: 'Je mehr man übt, desto besser wird man.' },
      },
    ],
  },

  // ─── B2 ───────────────────────────────────────────────────────────────

  de_b2_01: {
    rule: {
      en: '**Konjunktiv I** is formed from the infinitive stem + endings -e, -est, -e, -en, -et, -en (haben → habe, habest, habe, haben, habet, haben). It is primarily used for indirect speech (indirekte Rede) in formal writing, news reports, and academic texts: Er sagt, er sei krank. Sie behauptet, sie habe nichts gesehen. The 3rd person singular is the most distinctive form (sei, habe, komme, gehe). When **Konjunktiv I** is identical to the indicative (which happens in 1st person singular and all plural forms), **Konjunktiv II** is used as a substitute: *Sie sagen, sie haben → Sie sagen, sie hätten. In everyday speech, dass + indicative is more common: Er sagt, dass er krank ist.\nCommon mistake: using **Konjunktiv I** in direct speech or casual conversation.',
      es: 'El **Konjunktiv I** se forma con la raíz del infinitivo + terminaciones -e, -est, -e, -en, -et, -en (haben → habe, habest, habe, haben, habet, haben). Se usa principalmente para el discurso indirecto (indirekte Rede) en escritos formales, noticias y textos académicos: Er sagt, er sei krank. Sie behauptet, sie habe nichts gesehen. La 3.ª persona del singular es la forma más distintiva (sei, habe, komme, gehe). Cuando el **Konjunktiv I** es idéntico al indicativo (en la 1.ª persona singular y todas las formas plurales), se usa el **Konjunktiv II** como sustituto: *Sie sagen, sie haben → Sie sagen, sie hätten.\nEn el habla cotidiana, dass + indicativo es más común: Er sagt, dass er krank ist.\nError frecuente: usar el **Konjunktiv I** en discurso directo o conversación casual.',
      fr: 'Le **Konjunktiv I** se forme à partir du radical de l\'infinitif + terminaisons -e, -est, -e, -en, -et, -en (haben → habe, habest, habe, haben, habet, haben). Il est principalement utilisé pour le discours indirect (indirekte Rede) dans les écrits formels, les reportages et les textes académiques : Er sagt, er sei krank. Sie behauptet, sie habe nichts gesehen. La 3e personne du singulier est la forme la plus distinctive (sei, habe, komme, gehe). Quand le **Konjunktiv I** est identique à l\'indicatif (1re personne du singulier et toutes les formes du pluriel), le **Konjunktiv II** le remplace : *Sie sagen, sie haben → Sie sagen, sie hätten. À l\'oral, dass + indicatif est plus courant : Er sagt, dass er krank ist.\nErreur fréquente : utiliser le **Konjunktiv I** en discours direct ou en conversation courante.',
      de: 'Der **Konjunktiv I** wird vom Infinitivstamm + Endungen -e, -est, -e, -en, -et, -en gebildet (haben → habe, habest, habe, haben, habet, haben). Er wird hauptsächlich für die indirekte Rede in formellen Texten, Nachrichten und akademischen Schriften verwendet: Er sagt, er sei krank. Sie behauptet, sie habe nichts gesehen. Die 3. Person Singular ist die markanteste Form (sei, habe, komme, gehe). Wenn der **Konjunktiv I** mit dem Indikativ identisch ist (1. Person Singular und alle Pluralformen), wird der **Konjunktiv II** als Ersatz verwendet: *Sie sagen, sie haben → Sie sagen, sie hätten. In der Alltagssprache ist dass + Indikativ üblicher: Er sagt, dass er krank ist.\nHäufiger Fehler: **Konjunktiv I** in direkter Rede oder alltäglicher Konversation verwenden.',
    },
    examples: [
      {
        sentence: 'Er sagt, er sei müde.',
        translation: { en: 'He says he is tired.', es: 'Dice que está cansado.', fr: 'Il dit qu\'il est fatigué.', de: 'Er sagt, er sei müde.' },
      },
      {
        sentence: 'Sie behauptet, sie habe nichts gesehen.',
        translation: { en: 'She claims she didn\'t see anything.', es: 'Afirma que no ha visto nada.', fr: 'Elle prétend n\'avoir rien vu.', de: 'Sie behauptet, sie habe nichts gesehen.' },
      },
      {
        sentence: 'Der Sprecher erklärte, die Lage sei unter Kontrolle.',
        translation: { en: 'The spokesperson stated that the situation was under control.', es: 'El portavoz declaró que la situación estaba bajo control.', fr: 'Le porte-parole a déclaré que la situation était sous contrôle.', de: 'Der Sprecher erklärte, die Lage sei unter Kontrolle.' },
      },
    ],
  },

  de_b2_02: {
    rule: {
      en: 'The passive can be formed in all tenses and with modal verbs.\n• **Präsens**: wird gemacht (is being done)\n• **Präteritum**: wurde gemacht (was done)\n• **Perfekt**: ist gemacht worden (has been done — note "worden" not "geworden")\n• **Plusquamperfekt**: war gemacht worden (had been done)\n• **Futur I**: wird gemacht werden (will be done).\nWith modals: muss gemacht werden (must be done), kann gelesen werden (can be read), soll erledigt werden (should be completed).\nIn subordinate clauses, the word order changes: Ich weiß, dass das Buch gelesen werden muss. The **Zustandspassiv** (sein + **Partizip II**) describes a state resulting from an action: Die Tür ist geschlossen (= the door is closed, as a state).\nCommon mistake: confusing **Vorgangspassiv** (werden) with **Zustandspassiv** (sein).',
      es: 'La pasiva se puede formar en todos los tiempos y con verbos modales. \n• **Präsens**: wird gemacht (se hace)\n• **Präteritum**: wurde gemacht (se hizo)\n• **Perfekt**: ist gemacht worden (se ha hecho — nota: "worden", no "geworden")\n• **Plusquamperfekt**: war gemacht worden (se había hecho)\n• **Futur I**: wird gemacht werden (se hará). Con modales: muss gemacht werden (debe hacerse), kann gelesen werden (puede leerse), soll erledigt werden (debe completarse).\nEn subordinadas, el orden cambia: Ich weiß, dass das Buch gelesen werden muss. El **Zustandspassiv** (sein + **Partizip II**) describe un estado resultante: Die Tür ist geschlossen (= la puerta está cerrada, como estado).\nError frecuente: confundir **Vorgangspassiv** (werden) con **Zustandspassiv** (sein).',
      fr: 'Le passif peut se former à tous les temps et avec les modaux. \n• Présent : wird gemacht (est fait)\n• **Präteritum** : wurde gemacht (a été fait)\n• **Perfekt** : ist gemacht worden (a été fait — attention : "worden", pas "geworden")\n• **Plusquamperfekt** : war gemacht worden (avait été fait)\n• **Futur I** : wird gemacht werden (sera fait). Avec les modaux : muss gemacht werden (doit être fait), kann gelesen werden (peut être lu), soll erledigt werden (doit être accompli).\nDans les subordonnées, l\'ordre change : Ich weiß, dass das Buch gelesen werden muss. Le **Zustandspassiv** (sein + **Partizip II**) décrit un état résultant : Die Tür ist geschlossen (= la porte est fermée, comme état).\nErreur fréquente : confondre **Vorgangspassiv** (werden) et **Zustandspassiv** (sein).',
      de: 'Das Passiv kann in allen Zeiten und mit Modalverben gebildet werden. \n• **Präsens**: wird gemacht\n• **Präteritum**: wurde gemacht\n• **Perfekt**: ist gemacht worden (Achtung: "worden", nicht "geworden")\n• **Plusquamperfekt**: war gemacht worden\n• **Futur I**: wird gemacht werden. Mit Modalverben: muss gemacht werden, kann gelesen werden, soll erledigt werden.\nIn Nebensätzen ändert sich die Wortstellung: Ich weiß, dass das Buch gelesen werden muss. Das **Zustandspassiv** (sein + **Partizip II**) beschreibt einen Zustand als Ergebnis einer Handlung: Die Tür ist geschlossen (= die Tür befindet sich im geschlossenen Zustand).\nHäufiger Fehler: **Vorgangspassiv** (werden) und **Zustandspassiv** (sein) verwechseln.',
    },
    examples: [
      {
        sentence: 'Das Haus ist letztes Jahr gebaut worden.',
        translation: { en: 'The house was built last year.', es: 'La casa fue construida el año pasado.', fr: 'La maison a été construite l\'année dernière.', de: 'Das Haus ist letztes Jahr gebaut worden.' },
      },
      {
        sentence: 'Der Brief muss sofort geschrieben werden.',
        translation: { en: 'The letter must be written immediately.', es: 'La carta debe ser escrita inmediatamente.', fr: 'La lettre doit être écrite immédiatement.', de: 'Der Brief muss sofort geschrieben werden.' },
      },
      {
        sentence: 'Die Tür ist geschlossen. (Zustandspassiv)',
        translation: { en: 'The door is closed. (state)', es: 'La puerta está cerrada. (estado)', fr: 'La porte est fermée. (état)', de: 'Die Tür ist geschlossen. (Zustandspassiv)' },
      },
    ],
  },

  de_b2_03: {
    rule: {
      en: 'In indirect speech (indirekte Rede), **Konjunktiv I** is the standard form: Er sagt, er habe keine Zeit. When **Konjunktiv I** is identical to the indicative (which mainly occurs in the 1st person singular and all plural forms), **Konjunktiv II** replaces it: *Ich sage, ich habe → Ich sage, ich hätte. *Sie sagen, sie kommen → Sie sagten, sie kämen. In the plural, **Konjunktiv II** forms are preferred: Sie berichteten, sie hätten alles versucht. Tense in indirect speech: present in original → **Konjunktiv I** present (sei, habe); past in original → **Konjunktiv I** **Perfekt** (habe gesagt, sei gekommen).\nCommon mistake: using **Konjunktiv II** when **Konjunktiv I** is clearly distinguishable from the indicative (*Er sagt, er hätte keine Zeit — correct: er habe keine Zeit).',
      es: 'En el discurso indirecto (indirekte Rede), el **Konjunktiv I** es la forma estándar: Er sagt, er habe keine Zeit. Cuando el **Konjunktiv I** es idéntico al indicativo (principalmente en la 1.ª persona singular y todas las formas plurales), el **Konjunktiv II** lo reemplaza: *Ich sage, ich habe → Ich sage, ich hätte. *Sie sagen, sie kommen → Sie sagten, sie kämen. En plural, se prefieren las formas de **Konjunktiv II**: Sie berichteten, sie hätten alles versucht. Tiempo en el discurso indirecto: presente original → **Konjunktiv I** presente (sei, habe); pasado original → **Konjunktiv I** **Perfekt** (habe gesagt, sei gekommen).\nError frecuente: usar **Konjunktiv II** cuando el **Konjunktiv I** es claramente distinguible del indicativo (*Er sagt, er hätte keine Zeit — correcto: er habe keine Zeit).',
      fr: 'Dans le discours indirect (indirekte Rede), le **Konjunktiv I** est la forme standard : Er sagt, er habe keine Zeit. Quand le **Konjunktiv I** est identique à l\'indicatif (surtout à la 1re personne du singulier et à toutes les formes du pluriel), le **Konjunktiv II** le remplace : *Ich sage, ich habe → Ich sage, ich hätte. *Sie sagen, sie kommen → Sie sagten, sie kämen. Au pluriel, les formes du **Konjunktiv II** sont préférées : Sie berichteten, sie hätten alles versucht. Temps dans le discours indirect : présent original → **Konjunktiv I** présent (sei, habe) ; passé original → **Konjunktiv I** **Perfekt** (habe gesagt, sei gekommen).\nErreur fréquente : utiliser le **Konjunktiv II** quand le **Konjunktiv I** se distingue clairement de l\'indicatif (*Er sagt, er hätte keine Zeit — correct : er habe keine Zeit).',
      de: 'In der indirekten Rede ist der **Konjunktiv I** die Standardform: Er sagt, er habe keine Zeit. Wenn der **Konjunktiv I** mit dem Indikativ identisch ist (v.a. in der 1. Person Singular und allen Pluralformen), tritt der **Konjunktiv II** an seine Stelle: *Ich sage, ich habe → Ich sage, ich hätte. *Sie sagen, sie kommen → Sie sagten, sie kämen. Im Plural werden Konjunktiv-II-Formen bevorzugt: Sie berichteten, sie hätten alles versucht. Tempus in der indirekten Rede: **Präsens** im Original → **Konjunktiv I** **Präsens** (sei, habe); Vergangenheit im Original → **Konjunktiv I** **Perfekt** (habe gesagt, sei gekommen).\nHäufiger Fehler: **Konjunktiv II** verwenden, wenn der **Konjunktiv I** klar vom Indikativ unterscheidbar ist (*Er sagt, er hätte keine Zeit — richtig: er habe keine Zeit).',
    },
    examples: [
      {
        sentence: 'Er sagte, er habe keine Zeit.',
        translation: { en: 'He said he had no time.', es: 'Dijo que no tenía tiempo.', fr: 'Il a dit qu\'il n\'avait pas le temps.', de: 'Er sagte, er habe keine Zeit.' },
      },
      {
        sentence: 'Sie sagten, sie kämen morgen. (Konj. II, da Konj. I = Indikativ)',
        translation: { en: 'They said they would come tomorrow.', es: 'Dijeron que vendrían mañana.', fr: 'Ils ont dit qu\'ils viendraient demain.', de: 'Sie sagten, sie kämen morgen.' },
      },
      {
        sentence: 'Der Arzt erklärte, der Patient sei auf dem Weg der Besserung.',
        translation: { en: 'The doctor stated that the patient was on the road to recovery.', es: 'El médico explicó que el paciente estaba mejorando.', fr: 'Le médecin a expliqué que le patient était en voie de guérison.', de: 'Der Arzt erklärte, der Patient sei auf dem Weg der Besserung.' },
      },
    ],
  },

  de_b2_04: {
    rule: {
      en: 'Nominalization converts verbs and adjectives into nouns. \n• Verb → noun with suffix -ung (feminine): untersuchen → die Untersuchung, entwickeln → die Entwicklung, entscheiden → die Entscheidung\n• Infinitives can become neuter nouns: lesen → das Lesen, schwimmen → das Schwimmen, reisen → das Reisen\n• Adjectives become nouns with article + adjective declension: gut → das Gute (the good), neu → das Neue (the new), fremd → der/die Fremde (the stranger). Nominalized adjectives are declined like adjectives: der Fremde, ein Fremder, dem Fremden. Nominalization is preferred in formal and academic German over verbal expressions: "die Durchführung des Projekts" instead of "wenn man das Projekt durchführt".\nCommon mistake: forgetting to capitalize nominalized words or declining nominalized adjectives incorrectly.',
      es: 'La nominalización convierte verbos y adjetivos en sustantivos. \n• Verbo → sustantivo con sufijo -ung (femenino): untersuchen → die Untersuchung, entwickeln → die Entwicklung, entscheiden → die Entscheidung\n• Los infinitivos se convierten en sustantivos neutros: lesen → das Lesen, schwimmen → das Schwimmen, reisen → das Reisen\n• Los adjetivos se nominalizan con artículo + declinación adjetival: gut → das Gute, neu → das Neue, fremd → der/die Fremde. Los adjetivos nominalizados se declinan como adjetivos: der Fremde, ein Fremder, dem Fremden. La nominalización se prefiere en alemán formal y académico: "die Durchführung des Projekts" en vez de "wenn man das Projekt durchführt".\nError frecuente: olvidar la mayúscula en palabras nominalizadas o declinar incorrectamente los adjetivos nominalizados.',
      fr: 'La nominalisation convertit des verbes et adjectifs en noms. \n• Verbe → nom avec suffixe -ung (féminin) : untersuchen → die Untersuchung, entwickeln → die Entwicklung, entscheiden → die Entscheidung\n• Les infinitifs deviennent des noms neutres : lesen → das Lesen, schwimmen → das Schwimmen, reisen → das Reisen\n• Les adjectifs se nominalisent avec article + déclinaison adjectivale : gut → das Gute, neu → das Neue, fremd → der/die Fremde. Les adjectifs nominalisés se déclinent comme des adjectifs : der Fremde, ein Fremder, dem Fremden. La nominalisation est préférée en allemand formel et académique : "die Durchführung des Projekts" au lieu de "wenn man das Projekt durchführt".\nErreur fréquente : oublier la majuscule aux mots nominalisés ou mal décliner les adjectifs nominalisés.',
      de: 'Nominalisierung wandelt Verben und Adjektive in Substantive um. \n• Verb → Substantiv mit Suffix -ung (feminin): untersuchen → die Untersuchung, entwickeln → die Entwicklung, entscheiden → die Entscheidung\n• Infinitive werden zu neutralen Substantiven: lesen → das Lesen, schwimmen → das Schwimmen, reisen → das Reisen\n• Adjektive werden mit Artikel + Adjektivdeklination nominalisiert: gut → das Gute, neu → das Neue, fremd → der/die Fremde. Nominalisierte Adjektive werden wie Adjektive dekliniert: der Fremde, ein Fremder, dem Fremden. Nominalisierung wird im formellen und akademischen Deutsch bevorzugt: "die Durchführung des Projekts" statt "wenn man das Projekt durchführt".\nHäufiger Fehler: bei nominalisierten Wörtern die Großschreibung vergessen oder nominalisierte Adjektive falsch deklinieren.',
    },
    examples: [
      {
        sentence: 'Die Entscheidung wurde getroffen.',
        translation: { en: 'The decision was made.', es: 'La decisión fue tomada.', fr: 'La décision a été prise.', de: 'Die Entscheidung wurde getroffen.' },
      },
      {
        sentence: 'Das Lesen ist seine Leidenschaft.',
        translation: { en: 'Reading is his passion.', es: 'Leer es su pasión.', fr: 'La lecture est sa passion.', de: 'Das Lesen ist seine Leidenschaft.' },
      },
      {
        sentence: 'Ein Fremder hat nach dir gefragt.',
        translation: { en: 'A stranger asked about you.', es: 'Un extraño preguntó por ti.', fr: 'Un étranger a demandé après toi.', de: 'Ein Fremder hat nach dir gefragt.' },
      },
    ],
  },

  de_b2_05: {
    rule: {
      en: '**Konjunktiv II** of the past (**Konjunktiv II** **Plusquamperfekt**) is formed with hätte or wäre + **Partizip II**. It expresses unreal past situations and regrets: Wenn ich das gewusst hätte, wäre ich gekommen. Hätte/wäre follows the same sein/haben rules as **Perfekt**: wäre for movement verbs (wäre gegangen, wäre gekommen) and hätte for all others (hätte gemacht, hätte gesagt). With modal verbs, a double infinitive construction is used: Er hätte das nicht machen sollen (He should not have done that). Er hätte kommen können (He could have come). The wenn can be omitted with inversion: Hätte ich das gewusst, wäre ich gekommen.\nCommon mistake: using würde + Infinitiv for past unreal situations (*Wenn ich das gewusst würde — correct: Wenn ich das gewusst hätte).',
      es: 'El **Konjunktiv II** del pasado (**Konjunktiv II** **Plusquamperfekt**) se forma con hätte o wäre + **Partizip II**. Expresa situaciones pasadas irreales y arrepentimientos: Wenn ich das gewusst hätte, wäre ich gekommen. Hätte/wäre sigue las mismas reglas de sein/haben que el **Perfekt**: wäre para verbos de movimiento (wäre gegangen, wäre gekommen), hätte para los demás (hätte gemacht, hätte gesagt). Con verbos modales se usa la construcción de doble infinitivo: Er hätte das nicht machen sollen. Er hätte kommen können. El wenn puede omitirse con inversión: Hätte ich das gewusst, wäre ich gekommen.\nError frecuente: usar würde + infinitivo para situaciones pasadas irreales (*Wenn ich das gewusst würde — correcto: Wenn ich das gewusst hätte).',
      fr: 'Le **Konjunktiv II** du passé (**Konjunktiv II** **Plusquamperfekt**) se forme avec hätte ou wäre + **Partizip II**. Il exprime des situations passées irréelles et des regrets : Wenn ich das gewusst hätte, wäre ich gekommen. Hätte/wäre suit les mêmes règles sein/haben que le **Perfekt** : wäre pour les verbes de mouvement (wäre gegangen, wäre gekommen), hätte pour les autres (hätte gemacht, hätte gesagt). Avec les modaux, on utilise une construction à double infinitif : Er hätte das nicht machen sollen. Er hätte kommen können. Le wenn peut être omis avec inversion : Hätte ich das gewusst, wäre ich gekommen.\nErreur fréquente : utiliser würde + infinitif pour des situations passées irréelles (*Wenn ich das gewusst würde — correct : Wenn ich das gewusst hätte).',
      de: 'Der **Konjunktiv II** der Vergangenheit (**Konjunktiv II** **Plusquamperfekt**) wird mit hätte oder wäre + **Partizip II** gebildet. Er drückt irreale vergangene Situationen und Bedauern aus: Wenn ich das gewusst hätte, wäre ich gekommen. Hätte/wäre folgt denselben Sein-/Haben-Regeln wie das **Perfekt**: wäre bei Bewegungsverben (wäre gegangen, wäre gekommen), hätte bei allen anderen (hätte gemacht, hätte gesagt). Bei Modalverben wird eine Doppelinfinitivkonstruktion verwendet: Er hätte das nicht machen sollen. Er hätte kommen können. Das wenn kann mit Inversion weggelassen werden: Hätte ich das gewusst, wäre ich gekommen.\nHäufiger Fehler: würde + Infinitiv für vergangene irreale Situationen verwenden (*Wenn ich das gewusst würde — richtig: Wenn ich das gewusst hätte).',
    },
    examples: [
      {
        sentence: 'Wenn ich das gewusst hätte, wäre ich gekommen.',
        translation: { en: 'If I had known that, I would have come.', es: 'Si lo hubiera sabido, habría venido.', fr: 'Si j\'avais su cela, je serais venu.', de: 'Wenn ich das gewusst hätte, wäre ich gekommen.' },
      },
      {
        sentence: 'Er hätte das nicht machen sollen.',
        translation: { en: 'He should not have done that.', es: 'No debería haberlo hecho.', fr: 'Il n\'aurait pas dû faire cela.', de: 'Er hätte das nicht machen sollen.' },
      },
      {
        sentence: 'Hätte sie früher angefangen, wäre sie rechtzeitig fertig geworden.',
        translation: { en: 'Had she started earlier, she would have finished on time.', es: 'Si hubiera empezado antes, habría terminado a tiempo.', fr: 'Si elle avait commencé plus tôt, elle aurait fini à temps.', de: 'Hätte sie früher angefangen, wäre sie rechtzeitig fertig geworden.' },
      },
    ],
  },

  de_b2_06: {
    rule: {
      en: '**Futur II** is formed with werden + **Partizip II** + haben/sein and expresses assumptions about completed actions in the past or future. For assumptions about the past: Er wird wohl schon gegessen haben (He has probably already eaten — the speaker assumes this now). For future completion: Bis morgen werde ich das Buch gelesen haben (By tomorrow I will have read the book). The choice of haben/sein follows the same rules as **Perfekt**.\nSignal words: wohl, wahrscheinlich, sicher, bestimmt, bis (morgen/nächste Woche).\nIn subordinate clauses: Ich hoffe, dass er bis dann angekommen sein wird. **Futur II** is relatively rare in spoken German — speakers often use **Perfekt** + wohl instead: Er hat wohl schon gegessen.\nCommon mistake: word order — the **Partizip II** and haben/sein go to the end, with werden conjugated in position 2.',
      es: 'El **Futur II** se forma con werden + **Partizip II** + haben/sein y expresa suposiciones sobre acciones completadas en el pasado o futuro. Para suposiciones sobre el pasado: Er wird wohl schon gegessen haben (Probablemente ya ha comido). Para una finalización futura: Bis morgen werde ich das Buch gelesen haben (Para mañana habré leído el libro). La elección de haben/sein sigue las mismas reglas del **Perfekt**.\nIndicadores: wohl, wahrscheinlich, sicher, bestimmt, bis (morgen/nächste Woche).\nEn subordinadas: Ich hoffe, dass er bis dann angekommen sein wird. El **Futur II** es relativamente raro en el habla — los hablantes suelen usar **Perfekt** + wohl: Er hat wohl schon gegessen.\nError frecuente: el orden — el **Partizip II** y haben/sein van al final, con werden conjugado en posición 2.',
      fr: 'Le **Futur II** se forme avec werden + **Partizip II** + haben/sein et exprime des suppositions sur des actions achevées dans le passé ou le futur. Pour des suppositions sur le passé : Er wird wohl schon gegessen haben (Il a probablement déjà mangé). Pour un achèvement futur : Bis morgen werde ich das Buch gelesen haben (D\'ici demain j\'aurai lu le livre). Le choix de haben/sein suit les mêmes règles que le **Perfekt**.\nMots-clés : wohl, wahrscheinlich, sicher, bestimmt, bis (morgen/nächste Woche).\nDans les subordonnées : Ich hoffe, dass er bis dann angekommen sein wird. Le **Futur II** est relativement rare à l\'oral — on utilise souvent **Perfekt** + wohl : Er hat wohl schon gegessen.\nErreur fréquente : l\'ordre — le **Partizip II** et haben/sein vont à la fin, werden conjugué en position 2.',
      de: 'Das **Futur II** wird mit werden + **Partizip II** + haben/sein gebildet und drückt Vermutungen über abgeschlossene Handlungen in der Vergangenheit oder Zukunft aus. Für Vermutungen über die Vergangenheit: Er wird wohl schon gegessen haben (Der Sprecher nimmt das jetzt an). Für zukünftige Vollendung: Bis morgen werde ich das Buch gelesen haben. Die Wahl zwischen haben und sein folgt denselben Regeln wie beim **Perfekt**.\nSignalwörter: wohl, wahrscheinlich, sicher, bestimmt, bis (morgen/nächste Woche).\nIn Nebensätzen: Ich hoffe, dass er bis dann angekommen sein wird. Das **Futur II** ist im gesprochenen Deutsch relativ selten — Sprecher verwenden oft **Perfekt** + wohl: Er hat wohl schon gegessen.\nHäufiger Fehler: die Wortstellung — **Partizip II** und haben/sein stehen am Ende, werden konjugiert auf Position 2.',
    },
    examples: [
      {
        sentence: 'Er wird das Buch schon gelesen haben.',
        translation: { en: 'He will probably have read the book already.', es: 'Probablemente ya habrá leído el libro.', fr: 'Il aura probablement déjà lu le livre.', de: 'Er wird das Buch schon gelesen haben.' },
      },
      {
        sentence: 'Sie werden wohl schon angekommen sein.',
        translation: { en: 'They have probably already arrived.', es: 'Probablemente ya habrán llegado.', fr: 'Ils seront probablement déjà arrivés.', de: 'Sie werden wohl schon angekommen sein.' },
      },
      {
        sentence: 'Bis nächste Woche werde ich den Bericht geschrieben haben.',
        translation: { en: 'By next week I will have written the report.', es: 'Para la semana que viene habré escrito el informe.', fr: 'D\'ici la semaine prochaine, j\'aurai écrit le rapport.', de: 'Bis nächste Woche werde ich den Bericht geschrieben haben.' },
      },
    ],
  },

  de_b2_07: {
    rule: {
      en: 'Relative pronouns after prepositions take the case required by the preposition, not the case of the antecedent.\nStructure: preposition + relative pronoun at the beginning of the relative clause. Der Mann, mit dem ich gesprochen habe (mit + **Dativ**). Das Thema, über das wir diskutiert haben (über + **Akkusativ**). Die Stadt, in der ich wohne (in + **Dativ** = location). **Genitive** relative pronouns (dessen for m./n., deren for f./pl.) replace a possessive: Die Frau, deren Sohn hier studiert (whose son). Der Mann, dessen Auto gestohlen wurde (whose car). For indefinite antecedents, use "was": alles, was ich weiß; etwas, was mich stört; nichts, was hilft. After whole clauses, also use "was": Er kam zu spät, was mich ärgerte.\nCommon mistake: using a personal pronoun\'s case instead of the preposition\'s case (*Der Mann, mit den ich sprach — correct: mit dem).',
      es: 'Los pronombres relativos tras preposiciones toman el caso exigido por la preposición, no el del antecedente.\nEstructura: preposición + pronombre relativo al inicio de la oración de relativo. Der Mann, mit dem ich gesprochen habe (mit + dativo). Das Thema, über das wir diskutiert haben (über + acusativo). Die Stadt, in der ich wohne (in + dativo = ubicación). Los pronombres relativos en genitivo (dessen para m./n., deren para f./pl.) reemplazan un posesivo: Die Frau, deren Sohn hier studiert (cuyo hijo). Para antecedentes indefinidos se usa "was": alles, was ich weiß; etwas, was mich stört; nichts, was hilft. Tras oraciones completas también se usa "was": Er kam zu spät, was mich ärgerte.\nError frecuente: usar el caso del pronombre personal en vez del de la preposición (*Der Mann, mit den ich sprach — correcto: mit dem).',
      fr: 'Les pronoms relatifs après des prépositions prennent le cas requis par la préposition, pas celui de l\'antécédent.\nStructure : préposition + pronom relatif en début de relative. Der Mann, mit dem ich gesprochen habe (mit + datif). Das Thema, über das wir diskutiert haben (über + accusatif). Die Stadt, in der ich wohne (in + datif = lieu). Les pronoms relatifs au génitif (dessen pour m./n., deren pour f./pl.) remplacent un possessif : Die Frau, deren Sohn hier studiert (dont le fils). Pour les antécédents indéfinis, on utilise "was" : alles, was ich weiß ; etwas, was mich stört ; nichts, was hilft. Après des propositions entières aussi : Er kam zu spät, was mich ärgerte.\nErreur fréquente : utiliser le cas du pronom personnel au lieu de celui de la préposition (*Der Mann, mit den ich sprach — correct : mit dem).',
      de: 'Relativpronomen nach Präpositionen stehen in dem Kasus, den die Präposition verlangt, nicht im Kasus des Bezugsworts.\nStruktur: Präposition + Relativpronomen am Anfang des Relativsatzes. Der Mann, mit dem ich gesprochen habe (mit + **Dativ**). Das Thema, über das wir diskutiert haben (über + **Akkusativ**). Die Stadt, in der ich wohne (in + **Dativ** = Ort). **Genitiv**-Relativpronomen (dessen für m./n., deren für f./Pl.) ersetzen ein Possessiv: Die Frau, deren Sohn hier studiert. Der Mann, dessen Auto gestohlen wurde. Bei unbestimmten Bezugswörtern wird "was" verwendet: alles, was ich weiß; etwas, was mich stört; nichts, was hilft. Nach ganzen Sätzen ebenfalls "was": Er kam zu spät, was mich ärgerte.\nHäufiger Fehler: den Kasus des Personalpronomens statt den der Präposition verwenden (*Der Mann, mit den ich sprach — richtig: mit dem).',
    },
    examples: [
      {
        sentence: 'Der Mann, mit dem ich gesprochen habe, ist Arzt.',
        translation: { en: 'The man with whom I spoke is a doctor.', es: 'El hombre con quien hablé es médico.', fr: 'L\'homme avec qui j\'ai parlé est médecin.', de: 'Der Mann, mit dem ich gesprochen habe, ist Arzt.' },
      },
      {
        sentence: 'Die Frau, deren Sohn hier studiert, ist Professorin.',
        translation: { en: 'The woman whose son studies here is a professor.', es: 'La mujer cuyo hijo estudia aquí es profesora.', fr: 'La femme dont le fils étudie ici est professeure.', de: 'Die Frau, deren Sohn hier studiert, ist Professorin.' },
      },
      {
        sentence: 'Er kam zu spät, was mich sehr ärgerte.',
        translation: { en: 'He came late, which annoyed me a lot.', es: 'Llegó tarde, lo que me molestó mucho.', fr: 'Il est arrivé en retard, ce qui m\'a beaucoup agacé.', de: 'Er kam zu spät, was mich sehr ärgerte.' },
      },
    ],
  },

  // ─── C1 ───────────────────────────────────────────────────────────────

  de_c1_01: {
    rule: {
      en: '**Konjunktiv I** is used exclusively for indirect speech (Er sagt, er sei...) and is standard in journalism, academic writing, and formal reports. **Konjunktiv II** is used for unreal conditions (Wenn ich wäre...), wishes (Ich wäre gern...), polite requests (Könnten Sie...?), and as a replacement for **Konjunktiv I** when forms are ambiguous.\nThe key distinction: **Konjunktiv I** reports what someone says (maintaining distance from the claim), while **Konjunktiv II** expresses what is contrary to fact. In indirect speech, when **Konjunktiv I** is identical to the indicative, **Konjunktiv II** replaces it: sie haben (Ind.) = sie haben (Konj. I) → sie hätten (Konj. II).\nCommon mistake: using **Konjunktiv I** for wishes or hypotheticals (*Wenn ich reich sei instead of wäre).',
      es: 'El **Konjunktiv I** se usa exclusivamente para discurso indirecto (Er sagt, er sei...) y es estándar en periodismo, escritos académicos e informes formales. El **Konjunktiv II** se usa para condiciones irreales (Wenn ich wäre...), deseos (Ich wäre gern...), peticiones corteses (Könnten Sie...?) y como sustituto del **Konjunktiv I** cuando las formas son ambiguas.\nLa distinción clave: el **Konjunktiv I** reporta lo que alguien dice (manteniendo distancia respecto a la afirmación), mientras que el **Konjunktiv II** expresa lo contrario a la realidad. En discurso indirecto, cuando el **Konjunktiv I** es idéntico al indicativo, se sustituye por el **Konjunktiv II**: sie haben (Ind.) = sie haben (Konj. I) → sie hätten (Konj. II).\nError frecuente: usar **Konjunktiv I** para deseos o hipótesis (*Wenn ich reich sei en vez de wäre).',
      fr: 'Le **Konjunktiv I** est utilisé exclusivement pour le discours indirect (Er sagt, er sei...) et est standard en journalisme, écrits académiques et rapports formels. Le **Konjunktiv II** sert pour les conditions irréelles (Wenn ich wäre...), les souhaits (Ich wäre gern...), les demandes polies (Könnten Sie...?) et comme substitut du **Konjunktiv I** quand les formes sont ambiguës.\nLa distinction clé : le **Konjunktiv I** rapporte ce que quelqu\'un dit (en gardant une distance), tandis que le **Konjunktiv II** exprime le contraire de la réalité. En discours indirect, quand le **Konjunktiv I** est identique à l\'indicatif, le **Konjunktiv II** le remplace : sie haben (Ind.) = sie haben (Konj. I) → sie hätten (Konj. II).\nErreur fréquente : utiliser le **Konjunktiv I** pour des souhaits ou hypothèses (*Wenn ich reich sei au lieu de wäre).',
      de: 'Der **Konjunktiv I** wird ausschließlich für die indirekte Rede verwendet (Er sagt, er sei...) und ist Standard in Journalismus, akademischen Texten und formellen Berichten. Der **Konjunktiv II** wird für irreale Bedingungen (Wenn ich wäre...), Wünsche (Ich wäre gern...), höfliche Bitten (Könnten Sie...?) und als Ersatz für den **Konjunktiv I** bei Formgleichheit verwendet.\nDie zentrale Unterscheidung: **Konjunktiv I** gibt wieder, was jemand sagt (mit Distanz zur Behauptung), während **Konjunktiv II** das Gegenteil der Realität ausdrückt. In der indirekten Rede, wenn **Konjunktiv I** mit dem Indikativ identisch ist, tritt **Konjunktiv II** ein: sie haben (Ind.) = sie haben (Konj. I) → sie hätten (Konj. II).\nHäufiger Fehler: **Konjunktiv I** für Wünsche oder Hypothesen verwenden (*Wenn ich reich sei statt wäre).',
    },
    examples: [
      {
        sentence: 'Er behauptet, er habe recht. (Konjunktiv I)',
        translation: { en: 'He claims he is right.', es: 'Afirma que tiene razón.', fr: 'Il prétend avoir raison.', de: 'Er behauptet, er habe recht.' },
      },
      {
        sentence: 'Wenn sie hier wäre, würde sie helfen. (Konjunktiv II)',
        translation: { en: 'If she were here, she would help.', es: 'Si ella estuviera aquí, ayudaría.', fr: 'Si elle était là, elle aiderait.', de: 'Wenn sie hier wäre, würde sie helfen.' },
      },
      {
        sentence: 'Sie sagten, sie hätten alles versucht. (Konj. II als Ersatz)',
        translation: { en: 'They said they had tried everything.', es: 'Dijeron que lo habían intentado todo.', fr: 'Ils ont dit qu\'ils avaient tout essayé.', de: 'Sie sagten, sie hätten alles versucht.' },
      },
    ],
  },

  de_c1_02: {
    rule: {
      en: 'German offers several alternatives to the standard werden-passive.\n• "Sich lassen + Infinitiv" expresses possibility: Das lässt sich machen (That can be done)\n• "Sein + zu + Infinitiv" expresses necessity or possibility: Die Aufgabe ist bis morgen zu erledigen (The task must/can be completed by tomorrow)\n• "Man + active verb" creates an impersonal active alternative: Man spricht hier Deutsch (German is spoken here)\n• Adjectives with -bar express passive possibility: machbar (doable), lösbar (solvable), essbar (edible). These alternatives are preferred in spoken German and can make sentences more concise. Sich lassen implies "it is possible," while sein + zu can imply either possibility or obligation depending on context.\nCommon mistake: using these constructions interchangeably — each has a slightly different nuance.',
      es: 'El alemán ofrece varias alternativas a la pasiva estándar con werden.\n• "Sich lassen + infinitivo" expresa posibilidad: Das lässt sich machen (Eso se puede hacer)\n• "Sein + zu + infinitivo" expresa necesidad o posibilidad: Die Aufgabe ist bis morgen zu erledigen (La tarea debe/puede completarse para mañana)\n• "Man + verbo activo" crea una alternativa activa impersonal: Man spricht hier Deutsch (Aquí se habla alemán)\n• Los adjetivos con -bar expresan posibilidad pasiva: machbar (factible), lösbar (resoluble), essbar (comestible). Estas alternativas se prefieren en el habla y pueden hacer las oraciones más concisas. Sich lassen implica "es posible", mientras que sein + zu puede implicar posibilidad u obligación según el contexto.\nError frecuente: usar estas construcciones indistintamente — cada una tiene un matiz diferente.',
      fr: 'L\'allemand offre plusieurs alternatives au passif standard avec werden.\n• "Sich lassen + infinitif" exprime la possibilité : Das lässt sich machen (Cela peut se faire)\n• "Sein + zu + infinitif" exprime la nécessité ou la possibilité : Die Aufgabe ist bis morgen zu erledigen (La tâche doit/peut être accomplie pour demain)\n• "Man + verbe actif" crée une alternative active impersonnelle : Man spricht hier Deutsch (On parle allemand ici)\n• Les adjectifs en -bar expriment une possibilité passive : machbar (faisable), lösbar (résoluble), essbar (comestible). Ces alternatives sont préférées à l\'oral et rendent les phrases plus concises. Sich lassen implique "c\'est possible", tandis que sein + zu peut impliquer possibilité ou obligation selon le contexte.\nErreur fréquente : utiliser ces constructions de manière interchangeable — chacune a une nuance différente.',
      de: 'Das Deutsche bietet mehrere Alternativen zum Standard-Werden-Passiv.\n• "Sich lassen + Infinitiv" drückt Möglichkeit aus: Das lässt sich machen\n• "Sein + zu + Infinitiv" drückt Notwendigkeit oder Möglichkeit aus: Die Aufgabe ist bis morgen zu erledigen\n• "Man + Aktivverb" schafft eine unpersönliche aktive Alternative: Man spricht hier Deutsch\n• Adjektive mit -bar drücken passive Möglichkeit aus: machbar, lösbar, essbar. Diese Alternativen werden in der Umgangssprache bevorzugt und machen Sätze prägnanter. Sich lassen impliziert "es ist möglich", während sein + zu je nach Kontext Möglichkeit oder Pflicht ausdrücken kann.\nHäufiger Fehler: diese Konstruktionen austauschbar verwenden — jede hat eine etwas andere Nuance.',
    },
    examples: [
      {
        sentence: 'Das Problem lässt sich leicht lösen.',
        translation: { en: 'The problem can be easily solved.', es: 'El problema se puede resolver fácilmente.', fr: 'Le problème peut être facilement résolu.', de: 'Das Problem lässt sich leicht lösen.' },
      },
      {
        sentence: 'Die Aufgabe ist bis morgen zu erledigen.',
        translation: { en: 'The task is to be completed by tomorrow.', es: 'La tarea debe completarse para mañana.', fr: 'La tâche doit être terminée pour demain.', de: 'Die Aufgabe ist bis morgen zu erledigen.' },
      },
      {
        sentence: 'Dieses Ergebnis ist kaum erklärbar.',
        translation: { en: 'This result is barely explainable.', es: 'Este resultado es difícilmente explicable.', fr: 'Ce résultat est à peine explicable.', de: 'Dieses Ergebnis ist kaum erklärbar.' },
      },
    ],
  },

  de_c1_03: {
    rule: {
      en: 'In formal and academic German, nominalization (**Nominalstil**) systematically replaces verbal clauses with nominal phrases. Instead of "weil er ankam" (because he arrived), write "bei seiner Ankunft" (upon his arrival). Common suffixes for creating nouns:\n• -ung (die Entwicklung — development)\n• -heit (die Freiheit — freedom)\n• -keit (die Möglichkeit — possibility)\n• -nis (das Ergebnis — result)\n• -tion (die Situation)\n• -schaft (die Gesellschaft — society). Verbal → nominal transformations: "dass er sich entschied" → "seine Entscheidung"; "nachdem man es analysiert hatte" → "nach der Analyse". Nominalized phrases use genitive or von + dative: die Verbesserung der Situation / die Verbesserung von der Situation. While **Nominalstil** is essential in academic writing, overuse makes texts dense and hard to read.\nCommon mistake: using **Nominalstil** in informal contexts where it sounds stilted.',
      es: 'En el alemán formal y académico, la nominalización (**Nominalstil**) reemplaza sistemáticamente cláusulas verbales por frases nominales. En vez de "weil er ankam" (porque llegó), se escribe "bei seiner Ankunft" (a su llegada). Sufijos comunes para crear sustantivos:\n• -ung (die Entwicklung — desarrollo)\n• -heit (die Freiheit — libertad)\n• -keit (die Möglichkeit — posibilidad)\n• -nis (das Ergebnis — resultado)\n• -tion (die Situation)\n• -schaft (die Gesellschaft — sociedad). Transformaciones verbal → nominal: "dass er sich entschied" → "seine Entscheidung"; "nachdem man es analysiert hatte" → "nach der Analyse". Las frases nominalizadas usan genitivo o von + dativo: die Verbesserung der Situation. Aunque el **Nominalstil** es esencial en escritos académicos, su uso excesivo hace los textos densos.\nError frecuente: usar **Nominalstil** en contextos informales donde suena forzado.',
      fr: 'En allemand formel et académique, la nominalisation (**Nominalstil**) remplace systématiquement les propositions verbales par des groupes nominaux. Au lieu de "weil er ankam" (parce qu\'il est arrivé), on écrit "bei seiner Ankunft" (à son arrivée). Suffixes courants :\n• -ung (die Entwicklung — développement)\n• -heit (die Freiheit — liberté)\n• -keit (die Möglichkeit — possibilité)\n• -nis (das Ergebnis — résultat)\n• -tion (die Situation)\n• -schaft (die Gesellschaft — société). Transformations verbal → nominal : "dass er sich entschied" → "seine Entscheidung" ; "nachdem man es analysiert hatte" → "nach der Analyse". Les groupes nominalisés utilisent le génitif ou von + datif : die Verbesserung der Situation. Bien que le **Nominalstil** soit essentiel en écriture académique, l\'excès rend les textes denses.\nErreur fréquente : utiliser le **Nominalstil** dans des contextes informels où il sonne guindé.',
      de: 'Im formellen und akademischen Deutsch ersetzt die Nominalisierung (**Nominalstil**) systematisch verbale Nebensätze durch Nominalphrasen. Statt "weil er ankam" schreibt man "bei seiner Ankunft". Häufige Suffixe zur Substantivbildung:\n• -ung (die Entwicklung)\n• -heit (die Freiheit)\n• -keit (die Möglichkeit)\n• -nis (das Ergebnis)\n• -tion (die Situation)\n• -schaft (die Gesellschaft). Verbal → nominal: "dass er sich entschied" → "seine Entscheidung"; "nachdem man es analysiert hatte" → "nach der Analyse". Nominalisierte Phrasen verwenden **Genitiv** oder von + **Dativ**: die Verbesserung der Situation. Obwohl der **Nominalstil** in akademischen Texten unverzichtbar ist, macht übermäßiger Gebrauch Texte dicht und schwer lesbar.\nHäufiger Fehler: **Nominalstil** in informellen Kontexten verwenden, wo er gestelzt wirkt.',
    },
    examples: [
      {
        sentence: 'Bei der Durchführung des Projekts gab es Probleme.',
        translation: { en: 'During the execution of the project, there were problems.', es: 'Durante la ejecución del proyecto hubo problemas.', fr: 'Lors de la réalisation du projet, il y a eu des problèmes.', de: 'Bei der Durchführung des Projekts gab es Probleme.' },
      },
      {
        sentence: 'Die Verbesserung der Situation ist notwendig.',
        translation: { en: 'Improving the situation is necessary.', es: 'La mejora de la situación es necesaria.', fr: 'L\'amélioration de la situation est nécessaire.', de: 'Die Verbesserung der Situation ist notwendig.' },
      },
      {
        sentence: 'Nach eingehender Prüfung der Unterlagen wurde der Antrag genehmigt.',
        translation: { en: 'After thorough examination of the documents, the application was approved.', es: 'Tras un examen exhaustivo de los documentos, se aprobó la solicitud.', fr: 'Après un examen approfondi des documents, la demande a été approuvée.', de: 'Nach eingehender Prüfung der Unterlagen wurde der Antrag genehmigt.' },
      },
    ],
  },

  de_c1_04: {
    rule: {
      en: 'German has 9 main tenses, and mastering their conjugation patterns is essential for fluency. The tenses are:\n• **Präsens** (mache)\n• **Präteritum** (machte)\n• **Perfekt** (habe gemacht)\n• **Plusquamperfekt** (hatte gemacht)\n• **Futur I** (werde machen)\n• **Futur II** (werde gemacht haben)\n• **Konjunktiv I** (mache/sei)\n• **Konjunktiv II** **Präsens** (würde machen/machte)\n• **Konjunktiv II** Vergangenheit (hätte gemacht). Each tense serves a distinct function: **Präsens** for present/near future, **Präteritum** for written narrative, **Perfekt** for spoken past, **Plusquamperfekt** for "before the past," **Futur I**/II for future and assumptions, **Konjunktiv I** for indirect speech, **Konjunktiv II** for hypotheticals. Speed drills across all tenses build automaticity so you can produce the correct form without thinking.',
      es: 'El alemán tiene 9 tiempos principales, y dominar sus patrones de conjugación es esencial para la fluidez. Los tiempos son:\n• **Präsens** (mache)\n• **Präteritum** (machte)\n• **Perfekt** (habe gemacht)\n• **Plusquamperfekt** (hatte gemacht)\n• **Futur I** (werde machen)\n• **Futur II** (werde gemacht haben)\n• **Konjunktiv I** (mache/sei)\n• **Konjunktiv II** Presente (würde machen/machte)\n• **Konjunktiv II** Pasado (hätte gemacht). Cada tiempo tiene una función distinta: **Präsens** para presente/futuro cercano, **Präteritum** para narrativa escrita, **Perfekt** para pasado oral, **Plusquamperfekt** para "antes del pasado", **Futur I**/II para futuro y suposiciones, **Konjunktiv I** para discurso indirecto, **Konjunktiv II** para hipótesis. Los ejercicios rápidos en todos los tiempos construyen automatismo para producir la forma correcta sin pensar.',
      fr: 'L\'allemand a 9 temps principaux, et maîtriser leurs schémas de conjugaison est essentiel pour la fluidité. Les temps sont :\n• **Präsens** (mache)\n• **Präteritum** (machte)\n• **Perfekt** (habe gemacht)\n• **Plusquamperfekt** (hatte gemacht)\n• **Futur I** (werde machen)\n• **Futur II** (werde gemacht haben)\n• **Konjunktiv I** (mache/sei)\n• **Konjunktiv II** Présent (würde machen/machte)\n• **Konjunktiv II** Passé (hätte gemacht). Chaque temps a une fonction distincte : **Präsens** pour le présent/futur proche, **Präteritum** pour le récit écrit, **Perfekt** pour le passé oral, **Plusquamperfekt** pour "avant le passé", **Futur I**/II pour le futur et les suppositions, **Konjunktiv I** pour le discours indirect, **Konjunktiv II** pour les hypothèses. Les exercices rapides dans tous les temps développent l\'automatisme pour produire la forme correcte sans réfléchir.',
      de: 'Deutsch hat 9 Hauptzeiten, und die Beherrschung ihrer Konjugationsmuster ist für die Sprachflüssigkeit unerlässlich. Die Zeiten sind:\n• **Präsens** (mache)\n• **Präteritum** (machte)\n• **Perfekt** (habe gemacht)\n• **Plusquamperfekt** (hatte gemacht)\n• **Futur I** (werde machen)\n• **Futur II** (werde gemacht haben)\n• **Konjunktiv I** (mache/sei)\n• **Konjunktiv II** **Präsens** (würde machen/machte)\n• **Konjunktiv II** Vergangenheit (hätte gemacht). Jede Zeit hat eine eigene Funktion: **Präsens** für Gegenwart/nahe Zukunft, **Präteritum** für schriftliche Erzählung, **Perfekt** für mündliche Vergangenheit, **Plusquamperfekt** für "vor der Vergangenheit", **Futur I**/II für Zukunft und Vermutungen, **Konjunktiv I** für indirekte Rede, **Konjunktiv II** für Hypothesen. Schnellübungen über alle Zeiten bauen Automatismus auf, damit die richtige Form ohne Nachdenken abrufbar ist.',
    },
    examples: [
      {
        sentence: 'Er macht (Präsens), er machte (Prät.), er hat gemacht (Perfekt).',
        translation: { en: 'He does, he did, he has done.', es: 'Él hace, él hizo, él ha hecho.', fr: 'Il fait, il faisait, il a fait.', de: 'Er macht, er machte, er hat gemacht.' },
      },
      {
        sentence: 'Er wird machen (Futur I), er wird gemacht haben (Futur II).',
        translation: { en: 'He will do, he will have done.', es: 'Él hará, él habrá hecho.', fr: 'Il fera, il aura fait.', de: 'Er wird machen, er wird gemacht haben.' },
      },
      {
        sentence: 'Er mache (Konj. I), er würde machen (Konj. II), er hätte gemacht (Konj. II Verg.).',
        translation: { en: 'He does (reported), he would do, he would have done.', es: 'Él hace (reportado), él haría, él habría hecho.', fr: 'Il fait (rapporté), il ferait, il aurait fait.', de: 'Er mache (Konj. I), er würde machen (Konj. II), er hätte gemacht (Konj. II Verg.).' },
      },
    ],
  },

  de_c1_05: {
    rule: {
      en: 'This mixed review combines all tenses and grammar topics at an advanced level. At C1, you should be able to switch fluently between tenses, use the correct Konjunktiv form in context, apply adjective declension automatically, choose the right case after prepositions, and construct complex sentences with multiple subordinate clauses.\nKey areas tested: **Konjunktiv II** for past unreal conditions (Wenn er mehr gelernt hätte, hätte er bestanden), passive with modals (Das muss sofort erledigt werden), relative clauses with prepositions (Der Kollege, auf den ich gewartet habe), nominalization (Die Durchführung der Prüfung), and word order in complex sentences. The goal is automaticity — producing grammatically correct German without conscious effort.',
      es: 'Este repaso mixto combina todos los tiempos y temas gramaticales a nivel avanzado. En C1, debes poder cambiar fluidamente entre tiempos, usar la forma correcta del Konjunktiv en contexto, aplicar la declinación adjetival automáticamente, elegir el caso correcto tras preposiciones y construir oraciones complejas con múltiples subordinadas.\nÁreas clave: **Konjunktiv II** para condiciones pasadas irreales (Wenn er mehr gelernt hätte, hätte er bestanden), pasiva con modales (Das muss sofort erledigt werden), oraciones de relativo con preposiciones (Der Kollege, auf den ich gewartet habe), nominalización (Die Durchführung der Prüfung) y orden de palabras en oraciones complejas. El objetivo es el automatismo — producir alemán gramaticalmente correcto sin esfuerzo consciente.',
      fr: 'Cette révision mixte combine tous les temps et sujets grammaticaux à un niveau avancé. Au C1, vous devez pouvoir alterner fluidement entre les temps, utiliser la bonne forme du Konjunktiv en contexte, appliquer la déclinaison adjectivale automatiquement, choisir le bon cas après les prépositions et construire des phrases complexes avec plusieurs subordonnées.\nDomaines clés : **Konjunktiv II** pour les conditions passées irréelles (Wenn er mehr gelernt hätte, hätte er bestanden), passif avec modaux (Das muss sofort erledigt werden), relatives avec prépositions (Der Kollege, auf den ich gewartet habe), nominalisation (Die Durchführung der Prüfung) et ordre des mots dans les phrases complexes. L\'objectif est l\'automatisme — produire un allemand grammaticalement correct sans effort conscient.',
      de: 'Diese gemischte Wiederholung kombiniert alle Zeiten und Grammatikthemen auf fortgeschrittenem Niveau. Auf C1-Niveau sollte man fließend zwischen Zeiten wechseln, die richtige Konjunktivform im Kontext verwenden, die Adjektivdeklination automatisch anwenden, den richtigen Fall nach Präpositionen wählen und komplexe Sätze mit mehreren Nebensätzen konstruieren können.\nWichtige Bereiche: **Konjunktiv II** für vergangene irreale Bedingungen (Wenn er mehr gelernt hätte, hätte er bestanden), Passiv mit Modalverben (Das muss sofort erledigt werden), Relativsätze mit Präpositionen (Der Kollege, auf den ich gewartet habe), Nominalisierung (Die Durchführung der Prüfung) und Wortstellung in komplexen Sätzen. Das Ziel ist Automatismus — grammatisch korrektes Deutsch ohne bewusste Anstrengung.',
    },
    examples: [
      {
        sentence: 'Wenn er mehr gelernt hätte, hätte er die Prüfung bestanden.',
        translation: { en: 'If he had studied more, he would have passed the exam.', es: 'Si hubiera estudiado más, habría aprobado el examen.', fr: 'S\'il avait plus étudié, il aurait réussi l\'examen.', de: 'Wenn er mehr gelernt hätte, hätte er die Prüfung bestanden.' },
      },
      {
        sentence: 'Der Kollege, auf den ich gewartet habe, ist endlich gekommen.',
        translation: { en: 'The colleague I was waiting for has finally arrived.', es: 'El colega al que esperaba por fin ha llegado.', fr: 'Le collègue que j\'attendais est enfin arrivé.', de: 'Der Kollege, auf den ich gewartet habe, ist endlich gekommen.' },
      },
      {
        sentence: 'Das muss bis Freitag erledigt werden.',
        translation: { en: 'This must be completed by Friday.', es: 'Esto debe completarse antes del viernes.', fr: 'Cela doit être terminé d\'ici vendredi.', de: 'Das muss bis Freitag erledigt werden.' },
      },
    ],
  },

  // ─── C2 ───────────────────────────────────────────────────────────────

  de_c2_01: {
    rule: {
      en: 'In complex indirect speech at C2 level, precise tense shifting and **Konjunktiv I**/II distinctions are critical. \n• Present in original speech → **Konjunktiv I** **Präsens**: "Ich bin krank" → Er sagt, er sei krank\n• Past in original → **Konjunktiv I** **Perfekt**: "Ich war krank" → Er sagt, er sei krank gewesen\n• Future in original → **Konjunktiv I** Futur: "Ich werde kommen" → Er sagt, er werde kommen. When multiple levels of embedding occur (reported speech within reported speech), maintain the Konjunktiv throughout: Er sagte, der Minister habe erklärt, die Regierung habe alle Maßnahmen ergriffen. In journalistic writing, omitting "dass" and using **Konjunktiv I** signals that the journalist is reporting, not endorsing the claim.\nCommon mistake: losing the Konjunktiv in deeply embedded indirect speech.',
      es: 'En el discurso indirecto complejo a nivel C2, los cambios de tiempo precisos y las distinciones **Konjunktiv I**/II son cruciales. \n• Presente en el discurso original → **Konjunktiv I** **Präsens**: "Ich bin krank" → Er sagt, er sei krank\n• Pasado en el original → **Konjunktiv I** **Perfekt**: "Ich war krank" → Er sagt, er sei krank gewesen\n• Futuro en el original → **Konjunktiv I** Futur: "Ich werde kommen" → Er sagt, er werde kommen. Con múltiples niveles de incrustación, se mantiene el Konjunktiv: Er sagte, der Minister habe erklärt, die Regierung habe alle Maßnahmen ergriffen. En escritura periodística, omitir "dass" y usar **Konjunktiv I** señala que el periodista reporta, no respalda la afirmación.\nError frecuente: perder el Konjunktiv en discurso indirecto profundamente incrustado.',
      fr: 'Dans le discours indirect complexe au niveau C2, les changements de temps précis et les distinctions **Konjunktiv I**/II sont essentiels. \n• Présent dans le discours original → **Konjunktiv I** **Präsens** : "Ich bin krank" → Er sagt, er sei krank\n• Passé dans l\'original → **Konjunktiv I** **Perfekt** : "Ich war krank" → Er sagt, er sei krank gewesen\n• Futur dans l\'original → **Konjunktiv I** Futur : "Ich werde kommen" → Er sagt, er werde kommen. Avec plusieurs niveaux d\'enchâssement, le Konjunktiv est maintenu : Er sagte, der Minister habe erklärt, die Regierung habe alle Maßnahmen ergriffen. En écriture journalistique, omettre "dass" et utiliser le **Konjunktiv I** signale que le journaliste rapporte sans cautionner.\nErreur fréquente : perdre le Konjunktiv dans un discours indirect profondément enchâssé.',
      de: 'In der komplexen indirekten Rede auf C2-Niveau sind präzise Tempuswechsel und die Unterscheidung **Konjunktiv I**/II entscheidend. \n• **Präsens** im Original → **Konjunktiv I** **Präsens**: "Ich bin krank" → Er sagt, er sei krank\n• Vergangenheit im Original → **Konjunktiv I** **Perfekt**: "Ich war krank" → Er sagt, er sei krank gewesen\n• Futur im Original → **Konjunktiv I** Futur: "Ich werde kommen" → Er sagt, er werde kommen. Bei mehreren Verschachtelungsebenen wird der Konjunktiv durchgehalten: Er sagte, der Minister habe erklärt, die Regierung habe alle Maßnahmen ergriffen. In journalistischen Texten signalisiert das Weglassen von "dass" mit **Konjunktiv I**, dass der Journalist berichtet und die Behauptung nicht bestätigt.\nHäufiger Fehler: den Konjunktiv in tief verschachtelter indirekter Rede verlieren.',
    },
    examples: [
      {
        sentence: 'Der Minister erklärte, die Regierung habe alle Maßnahmen ergriffen.',
        translation: { en: 'The minister stated that the government had taken all measures.', es: 'El ministro declaró que el gobierno había tomado todas las medidas.', fr: 'Le ministre a déclaré que le gouvernement avait pris toutes les mesures.', de: 'Der Minister erklärte, die Regierung habe alle Maßnahmen ergriffen.' },
      },
      {
        sentence: 'Sie berichteten, sie hätten nichts bemerkt.',
        translation: { en: 'They reported that they had not noticed anything.', es: 'Informaron que no habían notado nada.', fr: 'Ils ont rapporté qu\'ils n\'avaient rien remarqué.', de: 'Sie berichteten, sie hätten nichts bemerkt.' },
      },
      {
        sentence: 'Er sagte, er werde morgen kommen und alles regeln.',
        translation: { en: 'He said he would come tomorrow and sort everything out.', es: 'Dijo que vendría mañana y lo resolvería todo.', fr: 'Il a dit qu\'il viendrait demain et réglerait tout.', de: 'Er sagte, er werde morgen kommen und alles regeln.' },
      },
    ],
  },

  de_c2_02: {
    rule: {
      en: 'Academic German (**Wissenschaftssprache**) strongly favors nominal style over verbal style to achieve precision and objectivity. Compare: "Man untersucht das Problem" (verbal, informal) vs. "Die Untersuchung des Problems" (nominal, academic).\nKey transformations: verb → noun with -ung (untersuchen → Untersuchung), preposition replaces conjunction (weil er ankam → bei seiner Ankunft, nachdem man analysiert hatte → nach der Analyse), genitive replaces possessive clauses (dass die Situation sich verbessert → die Verbesserung der Situation). Extended participial attributes (erweiterte Partizipialattribute) are a hallmark of academic German: "die in der letzten Sitzung ausführlich besprochenen Punkte" (the points discussed in detail in the last meeting). These front-loaded modifiers can stack multiple pieces of information before the noun.\nCommon mistake: creating participial attributes so long they become incomprehensible.',
      es: 'El alemán académico (**Wissenschaftssprache**) favorece fuertemente el estilo nominal sobre el verbal para lograr precisión y objetividad. Compara: "Man untersucht das Problem" (verbal, informal) vs. "Die Untersuchung des Problems" (nominal, académico).\nTransformaciones clave: verbo → sustantivo con -ung (untersuchen → Untersuchung), preposición reemplaza conjunción (weil er ankam → bei seiner Ankunft), genitivo reemplaza cláusulas posesivas (dass die Situation sich verbessert → die Verbesserung der Situation). Los atributos participiales extendidos (erweiterte Partizipialattribute) son marca del alemán académico: "die in der letzten Sitzung ausführlich besprochenen Punkte". Estos modificadores antepuestos pueden acumular múltiples informaciones antes del sustantivo.\nError frecuente: crear atributos participiales tan largos que se vuelven incomprensibles.',
      fr: 'L\'allemand académique (**Wissenschaftssprache**) favorise fortement le style nominal pour la précision et l\'objectivité. Comparez : "Man untersucht das Problem" (verbal, informel) vs. "Die Untersuchung des Problems" (nominal, académique).\nTransformations clés : verbe → nom avec -ung (untersuchen → Untersuchung), préposition remplace conjonction (weil er ankam → bei seiner Ankunft), génitif remplace les propositions possessives (dass die Situation sich verbessert → die Verbesserung der Situation). Les attributs participiaux étendus (erweiterte Partizipialattribute) sont caractéristiques de l\'allemand académique : "die in der letzten Sitzung ausführlich besprochenen Punkte". Ces modificateurs antéposés peuvent accumuler plusieurs informations avant le nom.\nErreur fréquente : créer des attributs participiaux si longs qu\'ils deviennent incompréhensibles.',
      de: 'Akademisches Deutsch (**Wissenschaftssprache**) bevorzugt den **Nominalstil** gegenüber dem **Verbalstil** für Präzision und Objektivität. Vergleiche: "Man untersucht das Problem" (verbal, informell) vs. "Die Untersuchung des Problems" (nominal, akademisch).\nZentrale Transformationen: Verb → Substantiv mit -ung (untersuchen → Untersuchung), Präposition ersetzt Konjunktion (weil er ankam → bei seiner Ankunft), **Genitiv** ersetzt Possessiv-Nebensätze (dass die Situation sich verbessert → die Verbesserung der Situation). Erweiterte Partizipialattribute sind ein Kennzeichen des akademischen Deutsch: "die in der letzten Sitzung ausführlich besprochenen Punkte". Diese vorangestellten Modifizierer können mehrere Informationen vor dem Substantiv bündeln.\nHäufiger Fehler: Partizipialattribute so lang machen, dass sie unverständlich werden.',
    },
    examples: [
      {
        sentence: 'Die Durchführung der Analyse erfordert Sorgfalt.',
        translation: { en: 'Carrying out the analysis requires care.', es: 'La realización del análisis requiere cuidado.', fr: 'La réalisation de l\'analyse exige du soin.', de: 'Die Durchführung der Analyse erfordert Sorgfalt.' },
      },
      {
        sentence: 'Unter Berücksichtigung aller Faktoren ist eine Entscheidung zu treffen.',
        translation: { en: 'Taking all factors into account, a decision must be made.', es: 'Teniendo en cuenta todos los factores, se debe tomar una decisión.', fr: 'En tenant compte de tous les facteurs, une décision doit être prise.', de: 'Unter Berücksichtigung aller Faktoren ist eine Entscheidung zu treffen.' },
      },
      {
        sentence: 'Die in der letzten Sitzung ausführlich besprochenen Punkte sind umzusetzen.',
        translation: { en: 'The points discussed in detail in the last meeting are to be implemented.', es: 'Los puntos discutidos en detalle en la última reunión deben implementarse.', fr: 'Les points discutés en détail lors de la dernière réunion doivent être mis en œuvre.', de: 'Die in der letzten Sitzung ausführlich besprochenen Punkte sind umzusetzen.' },
      },
    ],
  },

  de_c2_03: {
    rule: {
      en: 'Advanced conjunctions add precision and nuance to complex German sentences. \n• Sofern (provided that/insofar as): Sofern er kommt, können wir anfangen\n• Indem (by doing/in that): Er verbesserte sein Deutsch, indem er täglich las\n• Zumal (especially since): Das ist schwierig, zumal er keine Erfahrung hat\n• Geschweige denn (let alone): Er kann nicht laufen, geschweige denn rennen\n• Es sei denn (unless): Ich komme, es sei denn, es regnet\n• Anstatt dass (instead of): Anstatt dass er half, sah er zu\n• Insofern als (insofar as): Insofern als die Daten stimmen, ist die Analyse korrekt. These conjunctions are essential for C2-level writing and distinguish advanced from intermediate German. Most are subordinating and send the verb to the end.\nCommon mistake: using sofern and wenn interchangeably — sofern implies a condition that may or may not be met, while wenn implies it is more likely.',
      es: 'Las conjunciones avanzadas añaden precisión y matiz a las oraciones complejas alemanas. \n• Sofern (siempre que/en la medida en que): Sofern er kommt, können wir anfangen\n• Indem (haciendo/en cuanto que): Er verbesserte sein Deutsch, indem er täglich las\n• Zumal (sobre todo porque): Das ist schwierig, zumal er keine Erfahrung hat\n• Geschweige denn (y mucho menos): Er kann nicht laufen, geschweige denn rennen\n• Es sei denn (a menos que): Ich komme, es sei denn, es regnet\n• Anstatt dass (en vez de que): Anstatt dass er half, sah er zu\n• Insofern als (en la medida en que): Insofern als die Daten stimmen, ist die Analyse korrekt. Estas conjunciones son esenciales para la escritura de nivel C2. La mayoría son subordinantes y envían el verbo al final.\nError frecuente: usar sofern y wenn indistintamente — sofern implica una condición que puede o no cumplirse, mientras que wenn implica mayor probabilidad.',
      fr: 'Les conjonctions avancées ajoutent précision et nuance aux phrases complexes allemandes.\n• Sofern (à condition que/dans la mesure où) : Sofern er kommt, können wir anfangen\n• Indem (en faisant/dans la mesure où) : Er verbesserte sein Deutsch, indem er täglich las\n• Zumal (d\'autant que) : Das ist schwierig, zumal er keine Erfahrung hat\n• Geschweige denn (encore moins) : Er kann nicht laufen, geschweige denn rennen\n• Es sei denn (à moins que) : Ich komme, es sei denn, es regnet\n• Anstatt dass (au lieu que) : Anstatt dass er half, sah er zu\n• Insofern als (dans la mesure où) : Insofern als die Daten stimmen, ist die Analyse korrekt.\nCes conjonctions sont essentielles à l\'écrit C2. La plupart sont subordonnantes et envoient le verbe à la fin.\nErreur fréquente : utiliser sofern et wenn de manière interchangeable — sofern implique une condition incertaine, wenn implique une plus grande probabilité.',
      de: 'Fortgeschrittene Konjunktionen verleihen komplexen deutschen Sätzen Präzision und Nuancen. \n• Sofern (vorausgesetzt/insofern als): Sofern er kommt, können wir anfangen\n• Indem (dadurch dass): Er verbesserte sein Deutsch, indem er täglich las\n• Zumal (besonders weil): Das ist schwierig, zumal er keine Erfahrung hat\n• Geschweige denn (und schon gar nicht): Er kann nicht laufen, geschweige denn rennen\n• Es sei denn (außer wenn): Ich komme, es sei denn, es regnet\n• Anstatt dass (statt dass): Anstatt dass er half, sah er zu\n• Insofern als (in dem Maße wie): Insofern als die Daten stimmen, ist die Analyse korrekt. Diese Konjunktionen sind für C2-Texte unverzichtbar und unterscheiden fortgeschrittenes von mittlerem Deutsch. Die meisten sind subordinierend und stellen das Verb ans Ende.\nHäufiger Fehler: sofern und wenn austauschbar verwenden — sofern impliziert eine Bedingung, die eintreten kann oder nicht, während wenn eine höhere Wahrscheinlichkeit nahelegt.',
    },
    examples: [
      {
        sentence: 'Er kann nicht laufen, geschweige denn rennen.',
        translation: { en: 'He cannot walk, let alone run.', es: 'No puede caminar, y mucho menos correr.', fr: 'Il ne peut pas marcher, encore moins courir.', de: 'Er kann nicht laufen, geschweige denn rennen.' },
      },
      {
        sentence: 'Ich komme, sofern ich Zeit habe.',
        translation: { en: 'I will come provided that I have time.', es: 'Vendré, siempre que tenga tiempo.', fr: 'Je viendrai à condition d\'avoir le temps.', de: 'Ich komme, sofern ich Zeit habe.' },
      },
      {
        sentence: 'Er verbesserte sein Deutsch, indem er jeden Tag las.',
        translation: { en: 'He improved his German by reading every day.', es: 'Mejoró su alemán leyendo todos los días.', fr: 'Il a amélioré son allemand en lisant tous les jours.', de: 'Er verbesserte sein Deutsch, indem er jeden Tag las.' },
      },
    ],
  },

  de_c2_04: {
    rule: {
      en: 'Formal register (**Amtssprache**, **Kanzleisprache**) uses several distinctive features to create distance and objectivity. \n• Impersonal passive (Es wird gebeten, das Rauchen zu unterlassen — Smoking is requested to be refrained from)\n• Sein + zu + Infinitiv for obligation (Die Frist ist einzuhalten — The deadline is to be met)\n• Extended participial attributes pack information densely before a noun: "die in der letzten Sitzung von allen Mitgliedern einstimmig beschlossenen Maßnahmen" (the measures unanimously decided by all members in the last meeting). Functional verb structures (**Funktionsverbgefüge**) replace simple verbs: "eine Entscheidung treffen" instead of "entscheiden", "in Betracht ziehen" instead of "bedenken". These features are expected in official documents, contracts, and academic papers.\nCommon mistake: using informal constructions in formal contexts, or overusing formal style in everyday communication.',
      es: 'El registro formal (**Amtssprache**, **Kanzleisprache**) usa varias características distintivas para crear distancia y objetividad. \n• Pasiva impersonal (Es wird gebeten, das Rauchen zu unterlassen)\n• Sein + zu + infinitivo para obligación (Die Frist ist einzuhalten)\n• Los atributos participiales extendidos empaquetan información densamente antes del sustantivo: "die in der letzten Sitzung von allen Mitgliedern einstimmig beschlossenen Maßnahmen". Las estructuras de verbos funcionales (**Funktionsverbgefüge**) reemplazan verbos simples: "eine Entscheidung treffen" en vez de "entscheiden", "in Betracht ziehen" en vez de "bedenken". Estas características se esperan en documentos oficiales, contratos y escritos académicos.\nError frecuente: usar construcciones informales en contextos formales, o abusar del estilo formal en la comunicación cotidiana.',
      fr: 'Le registre formel (**Amtssprache**, **Kanzleisprache**) utilise plusieurs traits distinctifs pour créer distance et objectivité. \n• Passif impersonnel (Es wird gebeten, das Rauchen zu unterlassen)\n• Sein + zu + infinitif pour l\'obligation (Die Frist ist einzuhalten)\n• Les attributs participiaux étendus condensent l\'information avant le nom : "die in der letzten Sitzung von allen Mitgliedern einstimmig beschlossenen Maßnahmen". Les structures à verbes fonctionnels (**Funktionsverbgefüge**) remplacent les verbes simples : "eine Entscheidung treffen" au lieu de "entscheiden", "in Betracht ziehen" au lieu de "bedenken". Ces traits sont attendus dans les documents officiels, contrats et écrits académiques.\nErreur fréquente : utiliser des constructions informelles dans des contextes formels, ou abuser du style formel dans la communication quotidienne.',
      de: 'Das formelle Register (**Amtssprache**, **Kanzleisprache**) verwendet mehrere markante Merkmale für Distanz und Objektivität. \n• Unpersönliches Passiv (Es wird gebeten, das Rauchen zu unterlassen)\n• Sein + zu + Infinitiv für Verpflichtung (Die Frist ist einzuhalten)\n• Erweiterte Partizipialattribute bündeln Informationen dicht vor dem Substantiv: "die in der letzten Sitzung von allen Mitgliedern einstimmig beschlossenen Maßnahmen". **Funktionsverbgefüge** ersetzen einfache Verben: "eine Entscheidung treffen" statt "entscheiden", "in Betracht ziehen" statt "bedenken". Diese Merkmale werden in amtlichen Dokumenten, Verträgen und wissenschaftlichen Arbeiten erwartet.\nHäufiger Fehler: informelle Konstruktionen in formellen Kontexten verwenden, oder den formellen Stil in der Alltagskommunikation überstrapazieren.',
    },
    examples: [
      {
        sentence: 'Es wird darauf hingewiesen, dass die Frist einzuhalten ist.',
        translation: { en: 'It is noted that the deadline must be met.', es: 'Se señala que el plazo debe cumplirse.', fr: 'Il est signalé que le délai doit être respecté.', de: 'Es wird darauf hingewiesen, dass die Frist einzuhalten ist.' },
      },
      {
        sentence: 'Die in der letzten Sitzung besprochenen Punkte sind umzusetzen.',
        translation: { en: 'The points discussed in the last meeting are to be implemented.', es: 'Los puntos discutidos en la última reunión deben implementarse.', fr: 'Les points discutés lors de la dernière réunion doivent être mis en œuvre.', de: 'Die in der letzten Sitzung besprochenen Punkte sind umzusetzen.' },
      },
      {
        sentence: 'Der Vorstand hat die Entscheidung getroffen, das Projekt in Betracht zu ziehen.',
        translation: { en: 'The board has made the decision to consider the project.', es: 'La junta ha tomado la decisión de considerar el proyecto.', fr: 'Le conseil a pris la décision de prendre le projet en considération.', de: 'Der Vorstand hat die Entscheidung getroffen, das Projekt in Betracht zu ziehen.' },
      },
    ],
  },

  de_c2_05: {
    rule: {
      en: 'Special Konjunktiv uses go beyond standard indirect speech and hypotheticals. \n• Fixed expressions (feste Wendungen) preserve historical **Konjunktiv I**: Gott sei Dank (Thank God), es lebe der König (long live the king), Ruhe in Frieden (rest in peace), koste es, was es wolle (cost what it may)\n• Formal instructions (**Rezeptsprache**) use **Konjunktiv I** for an impersonal tone: Man nehme 200 Gramm Mehl (Take 200 grams of flour)\n• Concessive Konjunktiv (konzessiver Konjunktiv): Wie dem auch sei (be that as it may), was auch immer geschehe (whatever may happen), wer es auch sei (whoever it may be)\n• Optative Konjunktiv expresses wishes: Möge er in Frieden ruhen. Hätte ich doch nur zugehört! These uses give German a literary and elevated register.\nCommon mistake: using these forms in casual speech where they sound overly formal or archaic.',
      es: 'Los usos especiales del Konjunktiv van más allá del discurso indirecto y las hipótesis estándar. \n• Las expresiones fijas (feste Wendungen) conservan el **Konjunktiv I** histórico: Gott sei Dank (gracias a Dios), es lebe der König (viva el rey), Ruhe in Frieden (descanse en paz), koste es, was es wolle (cueste lo que cueste)\n• Las instrucciones formales (**Rezeptsprache**) usan el **Konjunktiv I** para un tono impersonal: Man nehme 200 Gramm Mehl\n• El Konjunktiv concesivo: Wie dem auch sei (sea como sea), was auch immer geschehe (pase lo que pase), wer es auch sei (quienquiera que sea)\n• El Konjunktiv optativo expresa deseos: Möge er in Frieden ruhen. Hätte ich doch nur zugehört! Estos usos dan al alemán un registro literario y elevado.\nError frecuente: usar estas formas en el habla casual donde suenan excesivamente formales o arcaicas.',
      fr: 'Les utilisations spéciales du Konjunktiv vont au-delà du discours indirect et des hypothèses standard. \n• Les expressions figées (feste Wendungen) conservent le **Konjunktiv I** historique : Gott sei Dank (Dieu merci), es lebe der König (vive le roi), Ruhe in Frieden (repose en paix), koste es, was es wolle (quoi qu\'il en coûte)\n• Les instructions formelles (**Rezeptsprache**) utilisent le **Konjunktiv I** pour un ton impersonnel : Man nehme 200 Gramm Mehl\n• Le Konjunktiv concessif : Wie dem auch sei (quoi qu\'il en soit), was auch immer geschehe (quoi qu\'il arrive), wer es auch sei (qui que ce soit)\n• Le Konjunktiv optatif exprime des souhaits : Möge er in Frieden ruhen. Hätte ich doch nur zugehört ! Ces emplois confèrent à l\'allemand un registre littéraire et élevé.\nErreur fréquente : utiliser ces formes dans le langage courant où elles sonnent trop formelles ou archaïques.',
      de: 'Besondere Konjunktiv-Verwendungen gehen über indirekte Rede und Standard-Hypothesen hinaus. \n• Feste Wendungen bewahren den historischen **Konjunktiv I**: Gott sei Dank, es lebe der König, Ruhe in Frieden, koste es, was es wolle\n• Formelle Anweisungen (**Rezeptsprache**) verwenden den **Konjunktiv I** für einen unpersönlichen Ton: Man nehme 200 Gramm Mehl\n• Der konzessive Konjunktiv: Wie dem auch sei, was auch immer geschehe, wer es auch sei\n• Der optative Konjunktiv drückt Wünsche aus: Möge er in Frieden ruhen. Hätte ich doch nur zugehört! Diese Verwendungen verleihen dem Deutschen ein literarisches und gehobenes Register.\nHäufiger Fehler: diese Formen in der Umgangssprache verwenden, wo sie übermäßig formell oder archaisch wirken.',
    },
    examples: [
      {
        sentence: 'Gott sei Dank ist nichts passiert.',
        translation: { en: 'Thank God nothing happened.', es: 'Gracias a Dios no pasó nada.', fr: 'Dieu merci, rien ne s\'est passé.', de: 'Gott sei Dank ist nichts passiert.' },
      },
      {
        sentence: 'Man nehme 200 Gramm Mehl und zwei Eier.',
        translation: { en: 'Take 200 grams of flour and two eggs.', es: 'Tómese 200 gramos de harina y dos huevos.', fr: 'Prenez 200 grammes de farine et deux œufs.', de: 'Man nehme 200 Gramm Mehl und zwei Eier.' },
      },
      {
        sentence: 'Wie dem auch sei, wir müssen eine Lösung finden.',
        translation: { en: 'Be that as it may, we need to find a solution.', es: 'Sea como sea, debemos encontrar una solución.', fr: 'Quoi qu\'il en soit, nous devons trouver une solution.', de: 'Wie dem auch sei, wir müssen eine Lösung finden.' },
      },
    ],
  },

  de_c2_06: {
    rule: {
      en: 'In literary German (literarisches Deutsch), the **Präteritum** is used for ALL verbs — not just sein, haben, and modals as in colloquial speech. This creates a narrative distance (episches **Präteritum**) that is the hallmark of German prose fiction, journalism, and formal historical writing. Compare: "Er ging ins Zimmer, setzte sich ans Fenster und las ein Buch" (literary) vs. "Er ist ins Zimmer gegangen, hat sich ans Fenster gesetzt und hat ein Buch gelesen" (colloquial). The literary **Präteritum** requires mastering all strong verb forms: trat (treten), sah (sehen), sprach (sprechen), stand (stehen), fiel (fallen), rief (rufen), lief (laufen). In literary texts, the **Plusquamperfekt** provides the "past within the past": Er hatte das Buch gelesen, bevor sie kam.\nCommon mistake: mixing **Perfekt** and **Präteritum** inconsistently in narrative prose.',
      es: 'En el alemán literario (literarisches Deutsch), el **Präteritum** se usa para TODOS los verbos — no solo sein, haben y modales como en el habla coloquial. Esto crea una distancia narrativa (episches **Präteritum**) que es la marca de la prosa alemana, el periodismo y la escritura histórica formal. Compara: "Er ging ins Zimmer, setzte sich ans Fenster und las ein Buch" (literario) vs. "Er ist ins Zimmer gegangen, hat sich ans Fenster gesetzt und hat ein Buch gelesen" (coloquial). El **Präteritum** literario requiere dominar todas las formas de verbos fuertes: trat, sah, sprach, stand, fiel, rief, lief. En textos literarios, el **Plusquamperfekt** proporciona el "pasado dentro del pasado": Er hatte das Buch gelesen, bevor sie kam.\nError frecuente: mezclar **Perfekt** y **Präteritum** de manera inconsistente en prosa narrativa.',
      fr: 'En allemand littéraire (literarisches Deutsch), le **Präteritum** est utilisé pour TOUS les verbes — pas seulement sein, haben et les modaux comme dans le langage courant. Cela crée une distance narrative (episches **Präteritum**) qui est la marque de la prose allemande, du journalisme et de l\'écriture historique formelle. Comparez : "Er ging ins Zimmer, setzte sich ans Fenster und las ein Buch" (littéraire) vs. "Er ist ins Zimmer gegangen, hat sich ans Fenster gesetzt und hat ein Buch gelesen" (familier). Le **Präteritum** littéraire exige la maîtrise de toutes les formes des verbes forts : trat, sah, sprach, stand, fiel, rief, lief. Dans les textes littéraires, le **Plusquamperfekt** fournit le "passé dans le passé" : Er hatte das Buch gelesen, bevor sie kam.\nErreur fréquente : mélanger **Perfekt** et **Präteritum** de manière incohérente dans la prose narrative.',
      de: 'Im literarischen Deutsch wird das **Präteritum** für ALLE Verben verwendet — nicht nur für sein, haben und Modalverben wie in der Umgangssprache. Dies schafft eine narrative Distanz (episches **Präteritum**), die das Kennzeichen deutscher Prosaliteratur, des Journalismus und formeller historischer Texte ist. Vergleiche: "Er ging ins Zimmer, setzte sich ans Fenster und las ein Buch" (literarisch) vs. "Er ist ins Zimmer gegangen, hat sich ans Fenster gesetzt und hat ein Buch gelesen" (umgangssprachlich). Das literarische **Präteritum** erfordert die Beherrschung aller starken Verbformen: trat, sah, sprach, stand, fiel, rief, lief. In literarischen Texten liefert das **Plusquamperfekt** die "Vergangenheit in der Vergangenheit": Er hatte das Buch gelesen, bevor sie kam.\nHäufiger Fehler: **Perfekt** und **Präteritum** in erzählender Prosa inkonsistent mischen.',
    },
    examples: [
      {
        sentence: 'Er trat ins Zimmer und sah sie am Fenster stehen.',
        translation: { en: 'He entered the room and saw her standing at the window.', es: 'Entró en la habitación y la vio de pie junto a la ventana.', fr: 'Il entra dans la pièce et la vit debout près de la fenêtre.', de: 'Er trat ins Zimmer und sah sie am Fenster stehen.' },
      },
      {
        sentence: 'Die Sonne ging unter, und die Vögel verstummten.',
        translation: { en: 'The sun set, and the birds fell silent.', es: 'El sol se puso y los pájaros enmudecieron.', fr: 'Le soleil se coucha et les oiseaux se turent.', de: 'Die Sonne ging unter, und die Vögel verstummten.' },
      },
      {
        sentence: 'Sie sprach kein Wort, stand auf und verließ den Raum.',
        translation: { en: 'She didn\'t say a word, stood up, and left the room.', es: 'No dijo ni una palabra, se levantó y abandonó la sala.', fr: 'Elle ne dit pas un mot, se leva et quitta la pièce.', de: 'Sie sprach kein Wort, stand auf und verließ den Raum.' },
      },
    ],
  },

  de_c2_07: {
    rule: {
      en: 'This final review covers all major German tenses and grammar topics at mastery level. At C2, you should produce native-like German with: precise **Konjunktiv I**/II distinctions, correct passive in all tenses including with modals, fluent use of extended participial attributes, natural word order in complex sentences with multiple subordinate clauses, appropriate register shifting between formal (**Nominalstil**, **Funktionsverbgefüge**) and informal German, correct adjective declension in all three patterns without hesitation, and mastery of all strong and mixed verb forms across all tenses. The mark of C2 proficiency is not just accuracy but also stylistic range — knowing when to use "eine Entscheidung treffen" vs. "entscheiden," when **Konjunktiv II** sounds more natural than **Konjunktiv I**, and how to construct sentences that sound natural rather than merely correct.',
      es: 'Este repaso final cubre todos los tiempos y temas gramaticales principales del alemán a nivel de maestría. En C2, debes producir alemán nativo con: distinciones precisas de **Konjunktiv I**/II, pasiva correcta en todos los tiempos incluidos los modales, uso fluido de atributos participiales extendidos, orden natural de palabras en oraciones complejas con múltiples subordinadas, cambio de registro apropiado entre formal (**Nominalstil**, **Funktionsverbgefüge**) e informal, declinación adjetival correcta en los tres patrones sin vacilación, y dominio de todas las formas verbales fuertes y mixtas en todos los tiempos. La marca de competencia C2 no es solo la precisión sino también la variedad estilística — saber cuándo usar "eine Entscheidung treffen" vs. "entscheiden", cuándo el **Konjunktiv II** suena más natural que el I, y cómo construir oraciones que suenen naturales y no solo correctas.',
      fr: 'Cette révision finale couvre tous les temps et sujets grammaticaux principaux de l\'allemand au niveau de maîtrise. Au C2, vous devez produire un allemand natif avec : des distinctions précises **Konjunktiv I**/II, un passif correct à tous les temps y compris avec les modaux, un usage fluide des attributs participiaux étendus, un ordre des mots naturel dans des phrases complexes à subordonnées multiples, un changement de registre approprié entre formel (**Nominalstil**, **Funktionsverbgefüge**) et informel, une déclinaison adjectivale correcte dans les trois schémas sans hésitation, et la maîtrise de toutes les formes verbales fortes et mixtes à tous les temps. La marque du C2 n\'est pas seulement la précision mais aussi l\'éventail stylistique — savoir quand utiliser "eine Entscheidung treffen" vs. "entscheiden", quand le **Konjunktiv II** sonne plus naturel que le I, et comment construire des phrases qui sonnent naturellement et pas seulement correctement.',
      de: 'Diese abschließende Wiederholung deckt alle wichtigen deutschen Zeiten und Grammatikthemen auf Meisterschaftsniveau ab. Auf C2-Niveau sollte man muttersprachliches Deutsch produzieren mit: präzisen Konjunktiv-I/II-Unterscheidungen, korrektem Passiv in allen Zeiten einschließlich mit Modalverben, flüssigem Gebrauch erweiterter Partizipialattribute, natürlicher Wortstellung in komplexen Sätzen mit mehreren Nebensätzen, angemessenem Registerwechsel zwischen formellem (**Nominalstil**, **Funktionsverbgefüge**) und informellem Deutsch, korrekter Adjektivdeklination in allen drei Mustern ohne Zögern und Beherrschung aller starken und gemischten Verbformen in allen Zeiten. Das Kennzeichen von C2 ist nicht nur Korrektheit, sondern auch stilistische Bandbreite — zu wissen, wann "eine Entscheidung treffen" vs. "entscheiden" passt, wann **Konjunktiv II** natürlicher klingt als **Konjunktiv I** und wie man Sätze baut, die natürlich und nicht nur korrekt klingen.',
    },
    examples: [
      {
        sentence: 'Hätte er gewusst, dass sie kommt, hätte er sich vorbereitet.',
        translation: { en: 'Had he known she was coming, he would have prepared.', es: 'Si hubiera sabido que ella venía, se habría preparado.', fr: 'S\'il avait su qu\'elle venait, il se serait préparé.', de: 'Hätte er gewusst, dass sie kommt, hätte er sich vorbereitet.' },
      },
      {
        sentence: 'Die von der Kommission vorgeschlagenen Änderungen sind zeitnah umzusetzen.',
        translation: { en: 'The changes proposed by the commission are to be implemented promptly.', es: 'Los cambios propuestos por la comisión deben implementarse a la brevedad.', fr: 'Les modifications proposées par la commission doivent être mises en œuvre dans les meilleurs délais.', de: 'Die von der Kommission vorgeschlagenen Änderungen sind zeitnah umzusetzen.' },
      },
      {
        sentence: 'Er sprach fließend, als hätte er sein ganzes Leben in Deutschland verbracht.',
        translation: { en: 'He spoke fluently, as if he had spent his whole life in Germany.', es: 'Hablaba con fluidez, como si hubiera pasado toda su vida en Alemania.', fr: 'Il parlait couramment, comme s\'il avait passé toute sa vie en Allemagne.', de: 'Er sprach fließend, als hätte er sein ganzes Leben in Deutschland verbracht.' },
      },
    ],
  },

  de_a2_09: {
    rule: {
      en: 'German modal verbs: können (ability), dürfen (permission), müssen (necessity), sollen (obligation/hearsay), wollen (intention), möchten (polite wish), mögen (liking). Key contrast: "nicht müssen" = don\'t have to, "nicht dürfen" = not allowed to.',
      es: 'Verbos modales alemanes: können (capacidad), dürfen (permiso), müssen (necesidad), sollen (obligación/rumor), wollen (intención), möchten (deseo cortés), mögen (gusto). Clave: "nicht müssen" = no tener que, "nicht dürfen" = no estar permitido.',
      fr: 'Verbes modaux allemands : können (capacité), dürfen (permission), müssen (nécessité), sollen (obligation/ouï-dire), wollen (intention), möchten (souhait poli), mögen (goût). Clé : « nicht müssen » = ne pas être obligé, « nicht dürfen » = ne pas avoir le droit.',
      de: 'Deutsche Modalverben: können (Fähigkeit), dürfen (Erlaubnis), müssen (Notwendigkeit), sollen (Aufforderung/Hörensagen), wollen (Absicht), möchten (höflicher Wunsch), mögen (Vorliebe). Wichtig: „nicht müssen" = nicht nötig, „nicht dürfen" = verboten.',
    },
    examples: [
      {
        sentence: 'Darf ich hier rauchen? — Nein, hier darf man nicht rauchen.',
        translation: { en: 'May I smoke here? — No, you may not smoke here.', es: '¿Puedo fumar aquí? — No, no se puede fumar aquí.', fr: 'Puis-je fumer ici ? — Non, on n\'a pas le droit de fumer ici.', de: 'Darf ich hier rauchen? — Nein, hier darf man nicht rauchen.' },
      },
      {
        sentence: 'Du musst heute nicht arbeiten. Du hast frei.',
        translation: { en: 'You don\'t have to work today. You have the day off.', es: 'No tienes que trabajar hoy. Tienes el día libre.', fr: 'Tu n\'es pas obligé de travailler aujourd\'hui. Tu as congé.', de: 'Du musst heute nicht arbeiten. Du hast frei.' },
      },
    ],
  },

  de_b1_11: {
    rule: {
      en: 'German infinitive constructions: modal verbs, perception verbs (sehen, hören), lassen, gehen take bare infinitive. Most other verbs require zu-infinitive. Separable verbs insert zu between prefix and stem (aufzustehen). Purpose clauses use um...zu, ohne...zu (without), statt...zu (instead of).',
      es: 'Construcciones de infinitivo alemanas: verbos modales, de percepción (sehen, hören), lassen, gehen usan infinitivo sin zu. La mayoría requiere zu-infinitivo. Verbos separables insertan zu entre prefijo y raíz (aufzustehen). Propósito: um...zu, ohne...zu (sin), statt...zu (en vez de).',
      fr: 'Constructions infinitives allemandes : les modaux, verbes de perception (sehen, hören), lassen, gehen prennent l\'infinitif nu. La plupart des autres verbes exigent le zu-infinitif. Les verbes séparables insèrent zu entre préfixe et radical (aufzustehen). But : um...zu, ohne...zu (sans), statt...zu (au lieu de).',
      de: 'Infinitivkonstruktionen: Modalverben, Wahrnehmungsverben (sehen, hören), lassen, gehen stehen mit bloßem Infinitiv. Die meisten anderen Verben verlangen den zu-Infinitiv. Trennbare Verben: zu steht zwischen Präfix und Stamm (aufzustehen). Zweck: um...zu, ohne...zu (ohne), statt...zu (anstatt).',
    },
    examples: [
      {
        sentence: 'Er versucht, das Problem zu lösen.',
        translation: { en: 'He\'s trying to solve the problem.', es: 'Intenta resolver el problema.', fr: 'Il essaie de résoudre le problème.', de: 'Er versucht, das Problem zu lösen.' },
      },
      {
        sentence: 'Sie ging weg, ohne sich zu verabschieden.',
        translation: { en: 'She left without saying goodbye.', es: 'Se fue sin despedirse.', fr: 'Elle est partie sans dire au revoir.', de: 'Sie ging weg, ohne sich zu verabschieden.' },
      },
    ],
  },

  de_b2_08: {
    rule: {
      en: 'German conditional types: Real (wenn + Präsens → Präsens/Futur); Unreal present (wenn + Konjunktiv II → Konjunktiv II: wenn ich hätte, würde ich); Unreal past (wenn + hätte/wäre + PP → hätte/wäre + PP). "Falls" = if (more uncertain). Inversion can replace "wenn": Hätte ich Zeit, würde ich kommen.',
      es: 'Condicionales alemanes: Real (wenn + presente); Irreal presente (wenn + Konjunktiv II); Irreal pasado (wenn + hätte/wäre + PP). "Falls" = si (más incierto). La inversión puede reemplazar "wenn": Hätte ich Zeit, würde ich kommen.',
      fr: 'Conditionnels allemands : Réel (wenn + présent) ; Irréel présent (wenn + Konjunktiv II) ; Irréel passé (wenn + hätte/wäre + PP). « Falls » = si (plus incertain). L\'inversion peut remplacer « wenn » : Hätte ich Zeit, würde ich kommen.',
      de: 'Deutsche Konditionaltypen: Real (wenn + Präsens); Irreal Gegenwart (wenn + Konjunktiv II); Irreal Vergangenheit (wenn + hätte/wäre + PP). „Falls" = wenn (unsicherer). Inversion kann „wenn" ersetzen: Hätte ich Zeit, würde ich kommen.',
    },
    examples: [
      {
        sentence: 'Wenn ich mehr Zeit hätte, würde ich öfter reisen.',
        translation: { en: 'If I had more time, I would travel more often.', es: 'Si tuviera más tiempo, viajaría más a menudo.', fr: 'Si j\'avais plus de temps, je voyagerais plus souvent.', de: 'Wenn ich mehr Zeit hätte, würde ich öfter reisen.' },
      },
      {
        sentence: 'Hätte er gewusst, dass sie kommt, hätte er sich vorbereitet.',
        translation: { en: 'Had he known she was coming, he would have prepared.', es: 'Si hubiera sabido que ella venía, se habría preparado.', fr: 'S\'il avait su qu\'elle venait, il se serait préparé.', de: 'Hätte er gewusst, dass sie kommt, hätte er sich vorbereitet.' },
      },
    ],
  },
};
