import { GrammarExplanation } from '../../types/curriculum';

export const spanishGrammarExplanations: Record<string, GrammarExplanation> = {
  // ─── A1 ───────────────────────────────────────────────────────────────

  es_a1_01: {
    rule: {
      en: 'Regular -ar verbs in the present tense: remove -ar from the infinitive and add the endings -o, -as, -a, -amos, -áis, -an (e.g. hablar → hablo, hablas, habla, hablamos, habláis, hablan).\nThe present tense expresses habits, general truths, and actions happening now.\nSignal words: siempre, todos los días, normalmente, a menudo.\nCommon mistake: confusing the nosotros form (-amos) with -er/-ir verbs (-emos/-imos).',
      es: 'Verbos regulares en -ar en presente: se quita -ar del infinitivo y se añaden las terminaciones -o, -as, -a, -amos, -áis, -an (ej. hablar → hablo, hablas, habla, hablamos, habláis, hablan).\nEl presente expresa hábitos, verdades generales y acciones actuales.\nIndicadores: siempre, todos los días, normalmente, a menudo.\nError frecuente: confundir la forma de nosotros (-amos) con la de verbos en -er/-ir (-emos/-imos).',
      fr: 'Verbes réguliers en -ar au présent : on retire -ar de l\'infinitif et on ajoute -o, -as, -a, -amos, -áis, -an (ex. hablar → hablo, hablas, habla, hablamos, habláis, hablan).\nLe présent exprime des habitudes, des vérités générales et des actions en cours.\nMots-clés : siempre, todos los días, normalmente.\nErreur fréquente : confondre la forme nosotros (-amos) avec celle des verbes en -er/-ir (-emos/-imos).',
      de: 'Regelmäßige -ar-Verben im Präsens: -ar vom Infinitiv entfernen und die Endungen -o, -as, -a, -amos, -áis, -an anhängen (z.B. hablar → hablo, hablas, habla, hablamos, habláis, hablan).\nDas Präsens drückt Gewohnheiten, allgemeine Wahrheiten und aktuelle Handlungen aus.\nSignalwörter: siempre, todos los días, normalmente, a menudo.\nHäufiger Fehler: die Nosotros-Form (-amos) mit -er/-ir-Verben (-emos/-imos) verwechseln.',
    },
    examples: [
      {
        sentence: 'Yo hablo español todos los días.',
        translation: { en: 'I speak Spanish every day.', es: 'Yo hablo español todos los días.', fr: 'Je parle espagnol tous les jours.', de: 'Ich spreche jeden Tag Spanisch.' },
      },
      {
        sentence: 'Ellos trabajan mucho.',
        translation: { en: 'They work a lot.', es: 'Ellos trabajan mucho.', fr: 'Ils travaillent beaucoup.', de: 'Sie arbeiten viel.' },
      },
      {
        sentence: 'Nosotros miramos la televisión por la noche.',
        translation: { en: 'We watch television in the evening.', es: 'Nosotros miramos la televisión por la noche.', fr: 'Nous regardons la télévision le soir.', de: 'Wir schauen abends fern.' },
      },
    ],
  },

  es_a1_02: {
    rule: {
      en: 'Regular -er verbs: remove -er, add -o, -es, -e, -emos, -éis, -en (comer → como, comes, come, comemos, coméis, comen). Regular -ir verbs: remove -ir, add -o, -es, -e, -imos, -ís, -en (vivir → vivo, vives, vive, vivimos, vivís, viven).\nThe only difference between -er and -ir is in the nosotros (-emos vs -imos) and vosotros (-éis vs -ís) forms. All other endings are identical.',
      es: 'Verbos regulares en -er: se quita -er y se añade -o, -es, -e, -emos, -éis, -en (comer → como, comes, come, comemos, coméis, comen). Verbos en -ir: se quita -ir y se añade -o, -es, -e, -imos, -ís, -en (vivir → vivo, vives, vive, vivimos, vivís, viven).\nLa única diferencia entre -er e -ir está en nosotros (-emos vs -imos) y vosotros (-éis vs -ís). Las demás terminaciones son idénticas.',
      fr: 'Verbes en -er : retirer -er, ajouter -o, -es, -e, -emos, -éis, -en (comer → como, comes, come, comemos, coméis, comen). Verbes en -ir : retirer -ir, ajouter -o, -es, -e, -imos, -ís, -en (vivir → vivo, vives, vive, vivimos, vivís, viven).\nLa seule différence entre -er et -ir se trouve aux formes nosotros (-emos vs -imos) et vosotros (-éis vs -ís).',
      de: '-er-Verben: -er entfernen, -o, -es, -e, -emos, -éis, -en anhängen (comer → como, comes, come, comemos, coméis, comen). -ir-Verben: -ir entfernen, -o, -es, -e, -imos, -ís, -en anhängen (vivir → vivo, vives, vive, vivimos, vivís, viven).\nDer einzige Unterschied zwischen -er und -ir liegt in den Formen für nosotros (-emos vs -imos) und vosotros (-éis vs -ís). Alle anderen Endungen sind identisch.',
    },
    examples: [
      {
        sentence: 'Ella come una manzana.',
        translation: { en: 'She eats an apple.', es: 'Ella come una manzana.', fr: 'Elle mange une pomme.', de: 'Sie isst einen Apfel.' },
      },
      {
        sentence: 'Nosotros vivimos en Madrid.',
        translation: { en: 'We live in Madrid.', es: 'Nosotros vivimos en Madrid.', fr: 'Nous vivons à Madrid.', de: 'Wir leben in Madrid.' },
      },
      {
        sentence: 'Tú escribes una carta.',
        translation: { en: 'You write a letter.', es: 'Tú escribes una carta.', fr: 'Tu écris une lettre.', de: 'Du schreibst einen Brief.' },
      },
    ],
  },

  es_a1_03: {
    rule: {
      en: '**SER** is irregular: soy, eres, es, somos, sois, son. Use **SER** for:\n• identity (Soy María)\n• nationality/origin (Es de España)\n• profession (Es médico)\n• physical description (Es alto)\n• material (Es de madera)\n• time/date (Son las tres)\n• personality (Es amable)\n• events (La fiesta es aquí).\n**SER** expresses what something IS — characteristics that define the subject.\nNever use **SER** for location of people/objects (use **ESTAR** instead).',
      es: '**SER** es irregular: soy, eres, es, somos, sois, son. Se usa para:\n• identidad (Soy María)\n• nacionalidad/origen (Es de España)\n• profesión (Es médico)\n• descripción física (Es alto)\n• material (Es de madera)\n• hora/fecha (Son las tres)\n• personalidad (Es amable)\n• eventos (La fiesta es aquí).\n**SER** expresa lo que algo ES — características que definen al sujeto.\nNunca se usa para ubicación de personas/objetos (se usa **ESTAR**).',
      fr: '**SER** est irrégulier : soy, eres, es, somos, sois, son. On utilise **SER** pour :\n• l\'identité (Soy María)\n• la nationalité/l\'origine (Es de España)\n• la profession (Es médico)\n• la description physique (Es alto)\n• la matière (Es de madera)\n• l\'heure/la date (Son las tres)\n• la personnalité (Es amable)\n• les événements (La fiesta es aquí).\n**SER** exprime ce que quelque chose EST — les caractéristiques qui définissent le sujet.',
      de: '**SER** ist unregelmäßig: soy, eres, es, somos, sois, son. **SER** wird verwendet für:\n• Identität (Soy María)\n• Nationalität/Herkunft (Es de España)\n• Beruf (Es médico)\n• physische Beschreibung (Es alto)\n• Material (Es de madera)\n• Uhrzeit/Datum (Son las tres)\n• Persönlichkeit (Es amable)\n• Veranstaltungen (La fiesta es aquí).\n**SER** drückt aus, was etwas **IST** — definierende Eigenschaften des Subjekts.\nNie für Ortsangaben von Personen/Gegenständen verwenden (dafür **ESTAR**).',
    },
    examples: [
      {
        sentence: 'Yo soy profesor.',
        translation: { en: 'I am a teacher.', es: 'Yo soy profesor.', fr: 'Je suis professeur.', de: 'Ich bin Lehrer.' },
      },
      {
        sentence: 'Ella es de Colombia.',
        translation: { en: 'She is from Colombia.', es: 'Ella es de Colombia.', fr: 'Elle est de Colombie.', de: 'Sie ist aus Kolumbien.' },
      },
      {
        sentence: 'Son las ocho de la mañana.',
        translation: { en: 'It is eight in the morning.', es: 'Son las ocho de la mañana.', fr: 'Il est huit heures du matin.', de: 'Es ist acht Uhr morgens.' },
      },
    ],
  },

  es_a1_04: {
    rule: {
      en: '**ESTAR** is irregular: estoy, estás, está, estamos, estáis, están. Use **ESTAR** for:\n• location of people/objects (Estoy en casa)\n• temporary states and conditions (Está cansado)\n• emotions and moods (Estoy contento)\n• weather as felt (Está nublado)\n• result of a change (La puerta está abierta)\n• progressive tenses (Estoy hablando).\n**ESTAR** expresses HOW something is right now — states that can change. Remember: location is always **ESTAR**, even for buildings (El banco está en la calle Mayor).',
      es: '**ESTAR** es irregular: estoy, estás, está, estamos, estáis, están. Se usa para:\n• ubicación de personas/objetos (Estoy en casa)\n• estados temporales (Está cansado)\n• emociones y ánimo (Estoy contento)\n• clima percibido (Está nublado)\n• resultado de un cambio (La puerta está abierta)\n• tiempos progresivos (Estoy hablando).\n**ESTAR** expresa **CÓMO** está algo ahora — estados que pueden cambiar. Recuerda: la ubicación siempre lleva **ESTAR**, incluso para edificios (El banco está en la calle Mayor).',
      fr: '**ESTAR** est irrégulier : estoy, estás, está, estamos, estáis, están. On utilise **ESTAR** pour :\n• la localisation des personnes/objets (Estoy en casa)\n• les états temporaires (Está cansado)\n• les émotions (Estoy contento)\n• le temps ressenti (Está nublado)\n• le résultat d\'un changement (La puerta está abierta)\n• les temps progressifs (Estoy hablando).\n**ESTAR** exprime COMMENT quelque chose est maintenant — des états qui peuvent changer.',
      de: '**ESTAR** ist unregelmäßig: estoy, estás, está, estamos, estáis, están. **ESTAR** wird verwendet für:\n• Ort von Personen/Gegenständen (Estoy en casa)\n• vorübergehende Zustände (Está cansado)\n• Emotionen und Stimmungen (Estoy contento)\n• gefühltes Wetter (Está nublado)\n• Ergebnis einer Veränderung (La puerta está abierta)\n• Verlaufsformen (Estoy hablando).\n**ESTAR** drückt aus, **WIE** etwas gerade ist — Zustände, die sich ändern können.\nMerke: Ortsangaben immer mit **ESTAR**, auch für Gebäude.',
    },
    examples: [
      {
        sentence: 'Estoy en casa.',
        translation: { en: 'I am at home.', es: 'Estoy en casa.', fr: 'Je suis à la maison.', de: 'Ich bin zu Hause.' },
      },
      {
        sentence: 'Ella está cansada hoy.',
        translation: { en: 'She is tired today.', es: 'Ella está cansada hoy.', fr: 'Elle est fatiguée aujourd\'hui.', de: 'Sie ist heute müde.' },
      },
      {
        sentence: 'La puerta está abierta.',
        translation: { en: 'The door is open.', es: 'La puerta está abierta.', fr: 'La porte est ouverte.', de: 'Die Tür ist offen.' },
      },
    ],
  },

  es_a1_05: {
    rule: {
      en: '**SER** vs **ESTAR** — the key contrast: **SER** defines WHAT something is (identity, nature), **ESTAR** describes HOW or WHERE it is (state, location).\nSome adjectives change meaning: "ser listo" = clever, "estar listo" = ready; "ser bueno" = good (person), "estar bueno" = tasty/attractive; "ser aburrido" = boring, "estar aburrido" = bored; "ser malo" = bad (person), "estar malo" = sick.\nRule of thumb: if the quality could change tomorrow, use **ESTAR**.\nException: "La fiesta es aquí" — events use **SER** for location because it defines the event.',
      es: '**SER** vs **ESTAR** — el contraste clave: **SER** define **QUÉ** es algo (identidad, naturaleza), **ESTAR** describe **CÓMO o DÓNDE** está (estado, ubicación).\nAlgunos adjetivos cambian de significado: "ser listo" = inteligente, "estar listo" = preparado; "ser bueno" = buena persona, "estar bueno" = sabroso/atractivo; "ser aburrido" = que aburre, "estar aburrido" = que siente aburrimiento; "ser malo" = mala persona, "estar malo" = enfermo.\nRegla práctica: si la cualidad puede cambiar mañana, usa **ESTAR**.\nExcepción: "La fiesta es aquí" — los eventos usan **SER** para el lugar porque lo define.',
      fr: '**SER** vs **ESTAR** — le contraste clé : **SER** définit CE QUE quelque chose est (identité, nature), **ESTAR** décrit COMMENT ou OÙ il est (état, lieu).\nCertains adjectifs changent de sens : "ser listo" = intelligent, "estar listo" = prêt ; "ser bueno" = bon (personne), "estar bueno" = savoureux/attirant ; "ser aburrido" = ennuyeux, "estar aburrido" = s\'ennuyer ; "ser malo" = mauvais, "estar malo" = malade.\nRègle : si la qualité peut changer demain, utiliser **ESTAR**. Exception : "La fiesta es aquí" — les événements utilisent **SER**.',
      de: '**SER** vs **ESTAR** — der Schlüsselkontrast: **SER** definiert, **WAS** etwas ist (Identität, Natur), **ESTAR** beschreibt, **WIE** oder **WO** es ist (Zustand, Ort).\nManche Adjektive ändern die Bedeutung: "ser listo" = klug, "estar listo" = bereit; "ser bueno" = guter Mensch, "estar bueno" = lecker/attraktiv; "ser aburrido" = langweilig, "estar aburrido" = gelangweilt; "ser malo" = böse, "estar malo" = krank.\nFaustregel: Wenn sich die Eigenschaft morgen ändern könnte, **ESTAR** verwenden.\nAusnahme: "La fiesta es aquí" — Veranstaltungen nutzen **SER** für den Ort.',
    },
    examples: [
      {
        sentence: 'María es alta. María está enferma.',
        translation: { en: 'María is tall (permanent). María is sick (temporary).', es: 'María es alta (permanente). María está enferma (temporal).', fr: 'María est grande (permanent). María est malade (temporaire).', de: 'María ist groß (dauerhaft). María ist krank (vorübergehend).' },
      },
      {
        sentence: 'La fiesta es en mi casa. Yo estoy en la fiesta.',
        translation: { en: 'The party is at my house (event). I am at the party (location).', es: 'La fiesta es en mi casa (evento). Yo estoy en la fiesta (ubicación).', fr: 'La fête est chez moi (événement). Je suis à la fête (lieu).', de: 'Die Party ist bei mir (Veranstaltung). Ich bin auf der Party (Ort).' },
      },
      {
        sentence: 'Este libro es aburrido. Yo estoy aburrido.',
        translation: { en: 'This book is boring. I am bored.', es: 'Este libro es aburrido. Yo estoy aburrido.', fr: 'Ce livre est ennuyeux. Je m\'ennuie.', de: 'Dieses Buch ist langweilig. Ich bin gelangweilt.' },
      },
    ],
  },

  es_a1_06: {
    rule: {
      en: 'Spanish has definite articles (el, la, los, las = the) and indefinite articles (un, una, unos, unas = a/some). They agree in gender and number with the noun: el libro (m.sg.), la casa (f.sg.), los libros (m.pl.), las casas (f.pl.).\nUnlike English, Spanish uses the definite article with: general concepts (Me gusta el café), days of the week (El lunes trabajo), titles (El señor García), languages after hablar (but not after "en": en español).\nBefore feminine nouns starting with stressed a-/ha-, use "el" instead of "la": el agua, el águila — but they remain feminine (el agua fría).',
      es: 'El español tiene artículos definidos (el, la, los, las) e indefinidos (un, una, unos, unas). Concuerdan en género y número con el sustantivo: el libro (m.sg.), la casa (f.sg.), los libros (m.pl.), las casas (f.pl.).\nA diferencia del inglés, el español usa el artículo definido con: conceptos generales (Me gusta el café), días de la semana (El lunes trabajo), títulos (El señor García), idiomas tras hablar (pero no tras "en": en español).\nAnte sustantivos femeninos que empiezan con a-/ha- tónica, se usa "el": el agua, el águila — pero siguen siendo femeninos (el agua fría).',
      fr: 'L\'espagnol a des articles définis (el, la, los, las = le/la/les) et indéfinis (un, una, unos, unas). Ils s\'accordent en genre et nombre avec le nom : el libro (m.sg.), la casa (f.sg.), los libros (m.pl.), las casas (f.pl.).\nContrairement au français, l\'article défini s\'utilise avec les concepts généraux (Me gusta el café), les jours de la semaine (El lunes), les titres (El señor García).\nDevant un nom féminin commençant par a-/ha- accentué, on utilise "el" : el agua, el águila — mais ils restent féminins (el agua fría).',
      de: 'Spanisch hat bestimmte Artikel (el, la, los, las) und unbestimmte Artikel (un, una, unos, unas). Sie stimmen in Geschlecht und Zahl mit dem Nomen überein: el libro (m.Sg.), la casa (f.Sg.), los libros (m.Pl.), las casas (f.Pl.).\nAnders als im Deutschen verwendet Spanisch den bestimmten Artikel bei: allgemeinen Konzepten (Me gusta el café), Wochentagen (El lunes trabajo), Titeln (El señor García), Sprachen nach hablar.\nVor femininen Nomen mit betontem a-/ha- steht "el" statt "la": el agua, el águila — sie bleiben aber feminin (el agua fría).',
    },
    examples: [
      {
        sentence: 'El gato está en la mesa.',
        translation: { en: 'The cat is on the table.', es: 'El gato está en la mesa.', fr: 'Le chat est sur la table.', de: 'Die Katze ist auf dem Tisch.' },
      },
      {
        sentence: 'Me gusta el café, pero no me gusta el té.',
        translation: { en: 'I like coffee, but I don\'t like tea.', es: 'Me gusta el café, pero no me gusta el té.', fr: 'J\'aime le café, mais je n\'aime pas le thé.', de: 'Ich mag Kaffee, aber ich mag keinen Tee.' },
      },
      {
        sentence: 'El agua está fría.',
        translation: { en: 'The water is cold.', es: 'El agua está fría.', fr: 'L\'eau est froide.', de: 'Das Wasser ist kalt.' },
      },
    ],
  },

  es_a1_07: {
    rule: {
      en: 'Key irregular verbs in present tense — these must be memorized individually: **IR** (voy, vas, va, vamos, vais, van), **TENER** (tengo, tienes, tiene, tenemos, tenéis, tienen), **HACER** (hago, haces, hace, hacemos, hacéis, hacen), **PODER** (puedo, puedes, puede, podemos, podéis, pueden), **QUERER** (quiero, quieres, quiere, queremos, queréis, quieren).\nPattern: many irregular verbs only change in the yo form (hago, tengo) or have stem changes e→ie (quiero) / o→ue (puedo) in all forms EXCEPT nosotros and vosotros. Nosotros/vosotros always keep the original stem.',
      es: 'Verbos irregulares clave en presente — deben memorizarse: **IR** (voy, vas, va, vamos, vais, van), **TENER** (tengo, tienes, tiene, tenemos, tenéis, tienen), **HACER** (hago, haces, hace, hacemos, hacéis, hacen), **PODER** (puedo, puedes, puede, podemos, podéis, pueden), **QUERER** (quiero, quieres, quiere, queremos, queréis, quieren).\nPatrón: muchos verbos irregulares solo cambian en yo (hago, tengo) o tienen cambio de raíz e→ie (quiero) / o→ue (puedo) en todas las formas **EXCEPTO** nosotros y vosotros, que mantienen la raíz original.',
      fr: 'Verbes irréguliers clés au présent — à mémoriser : **IR** (voy, vas, va, vamos, vais, van), **TENER** (tengo, tienes, tiene...), **HACER** (hago, haces...), **PODER** (puedo, puedes...), **QUERER** (quiero, quieres...).\nSchéma : beaucoup de verbes irréguliers ne changent qu\'à la 1re personne (hago, tengo) ou ont un changement de radical e→ie (quiero) / o→ue (puedo) dans toutes les formes SAUF nosotros et vosotros, qui gardent le radical original.',
      de: 'Wichtige unregelmäßige Verben im Präsens — müssen einzeln gelernt werden: **IR** (voy, vas, va, vamos, vais, van), **TENER** (tengo, tienes, tiene, tenemos, tenéis, tienen), **HACER** (hago, haces, hace, hacemos, hacéis, hacen), **PODER** (puedo, puedes, puede, podemos, podéis, pueden), **QUERER** (quiero, quieres, quiere, queremos, queréis, quieren).\nMuster: Viele unregelmäßige Verben ändern sich nur in der Yo-Form (hago, tengo) oder haben Stammwechsel e→ie (quiero) / o→ue (puedo) in allen Formen **AUSSER** nosotros und vosotros — diese behalten den Originalstamm.',
    },
    examples: [
      {
        sentence: 'Yo voy al colegio todos los días.',
        translation: { en: 'I go to school every day.', es: 'Yo voy al colegio todos los días.', fr: 'Je vais à l\'école tous les jours.', de: 'Ich gehe jeden Tag zur Schule.' },
      },
      {
        sentence: 'Ella tiene tres hijos.',
        translation: { en: 'She has three children.', es: 'Ella tiene tres hijos.', fr: 'Elle a trois enfants.', de: 'Sie hat drei Kinder.' },
      },
      {
        sentence: '¿Qué haces hoy? — No puedo salir, quiero estudiar.',
        translation: { en: 'What are you doing today? — I can\'t go out, I want to study.', es: '¿Qué haces hoy? — No puedo salir, quiero estudiar.', fr: 'Que fais-tu aujourd\'hui ? — Je ne peux pas sortir, je veux étudier.', de: 'Was machst du heute? — Ich kann nicht rausgehen, ich will lernen.' },
      },
    ],
  },

  es_a1_08: {
    rule: {
      en: 'The present continuous (presente continuo) = **ESTAR** (conjugated) + gerund. The gerund is formed by replacing -ar with -ando (hablando) and -er/-ir with -iendo (comiendo, viviendo).\nIt describes actions happening right now, at this very moment.\nIrregular gerunds: decir → diciendo, dormir → durmiendo, leer → leyendo, ir → yendo, poder → pudiendo.\nObject pronouns can attach to the gerund (Estoy haciéndolo) or go before estar (Lo estoy haciendo).\nDo not use the continuous for habits or general truths — use the simple present instead.',
      es: 'El presente continuo = **ESTAR** (conjugado) + gerundio. El gerundio se forma reemplazando -ar por -ando (hablando) y -er/-ir por -iendo (comiendo, viviendo).\nDescribe acciones que ocurren ahora mismo, en este momento.\nGerundios irregulares: decir → diciendo, dormir → durmiendo, leer → leyendo, ir → yendo, poder → pudiendo.\nLos pronombres pueden ir pegados al gerundio (Estoy haciéndolo) o antes de estar (Lo estoy haciendo).\nNo uses el continuo para hábitos o verdades generales — usa el presente simple.',
      fr: 'Le présent continu = **ESTAR** (conjugué) + gérondif. Le gérondif se forme en remplaçant -ar par -ando (hablando) et -er/-ir par -iendo (comiendo, viviendo).\nIl décrit des actions qui se passent en ce moment même.\nGérondifs irréguliers : decir → diciendo, dormir → durmiendo, leer → leyendo, ir → yendo.\nLes pronoms peuvent s\'attacher au gérondif (Estoy haciéndolo) ou précéder estar (Lo estoy haciendo). Ne pas utiliser le continu pour les habitudes — employer le présent simple.',
      de: 'Presente Continuo = **ESTAR** (konjugiert) + Gerundium. Das Gerundium wird gebildet, indem -ar durch -ando (hablando) und -er/-ir durch -iendo (comiendo, viviendo) ersetzt wird. Es beschreibt Handlungen, die genau jetzt stattfinden.\nUnregelmäßige Gerundien: decir → diciendo, dormir → durmiendo, leer → leyendo, ir → yendo.\nObjektpronomen können ans Gerundium angehängt (Estoy haciéndolo) oder vor estar gestellt werden (Lo estoy haciendo). Das Continuo nicht für Gewohnheiten verwenden — dafür das einfache Präsens nutzen.',
    },
    examples: [
      {
        sentence: 'Estoy hablando por teléfono.',
        translation: { en: 'I am talking on the phone.', es: 'Estoy hablando por teléfono.', fr: 'Je suis en train de parler au téléphone.', de: 'Ich telefoniere gerade.' },
      },
      {
        sentence: 'Ellos están comiendo en el restaurante.',
        translation: { en: 'They are eating at the restaurant.', es: 'Ellos están comiendo en el restaurante.', fr: 'Ils sont en train de manger au restaurant.', de: 'Sie essen gerade im Restaurant.' },
      },
      {
        sentence: 'El niño está durmiendo.',
        translation: { en: 'The child is sleeping.', es: 'El niño está durmiendo.', fr: 'L\'enfant est en train de dormir.', de: 'Das Kind schläft gerade.' },
      },
    ],
  },

  es_a1_09: {
    rule: {
      en: 'Gustar-type verbs work backwards compared to English: the thing liked is the grammatical subject, and the person who likes uses an indirect object pronoun (me/te/le/nos/os/les). Use **GUSTA** + singular noun or infinitive (Me gusta el café, Me gusta bailar), **GUSTAN** + plural noun (Me gustan los perros).\nTo emphasize or clarify, add "a + person": A mí me gusta, A ella le gustan.\nOther gustar-type verbs: encantar (love), interesar (interest), molestar (bother), importar (matter), doler (hurt), parecer (seem), faltar (lack), quedar (remain), sobrar (be left over).\nCommon mistake: saying "Yo gusto" instead of "Me gusta".',
      es: 'Los verbos tipo gustar funcionan al revés del inglés: lo que gusta es el sujeto gramatical, y la persona que gusta usa pronombre de objeto indirecto (me/te/le/nos/os/les). Se usa **GUSTA** + sustantivo singular o infinitivo (Me gusta el café, Me gusta bailar), **GUSTAN** + sustantivo plural (Me gustan los perros).\nPara enfatizar o aclarar, se añade "a + persona": A mí me gusta, A ella le gustan.\nOtros verbos tipo gustar: encantar, interesar, molestar, importar, doler, parecer, faltar, quedar, sobrar.\nError frecuente: decir "Yo gusto" en vez de "Me gusta".',
      fr: 'Les verbes comme gustar fonctionnent à l\'envers par rapport au français : ce qui plaît est le sujet grammatical, et la personne utilise un pronom COI (me/te/le/nos/os/les). On utilise **GUSTA** + nom singulier ou infinitif (Me gusta el café), **GUSTAN** + nom pluriel (Me gustan los perros).\nPour insister ou préciser : "a + personne" (A mí me gusta, A ella le gustan).\nAutres verbes similaires : encantar, interesar, molestar, importar, doler, parecer, faltar, quedar, sobrar.\nErreur fréquente : dire "Yo gusto" au lieu de "Me gusta".',
      de: 'Gustar-Verben funktionieren umgekehrt: Das, was gefällt, ist das grammatische Subjekt, und die Person verwendet ein indirektes Objektpronomen (me/te/le/nos/os/les). **GUSTA** + Singular-Nomen oder Infinitiv (Me gusta el café, Me gusta bailar), **GUSTAN** + Plural-Nomen (Me gustan los perros).\nZur Betonung oder Klärung: "a + Person" (A mí me gusta, A ella le gustan).\nWeitere Gustar-Verben: encantar (lieben), interesar (interessieren), molestar (stören), importar (wichtig sein), doler (schmerzen), parecer (scheinen), faltar (fehlen), quedar (übrig bleiben).\nHäufiger Fehler: "Yo gusto" statt "Me gusta".',
    },
    examples: [
      {
        sentence: 'Me gustan los deportes.',
        translation: { en: 'I like sports.', es: 'Me gustan los deportes.', fr: 'J\'aime les sports.', de: 'Ich mag Sport.' },
      },
      {
        sentence: 'A ella le encanta bailar.',
        translation: { en: 'She loves to dance.', es: 'A ella le encanta bailar.', fr: 'Elle adore danser.', de: 'Sie liebt es zu tanzen.' },
      },
      {
        sentence: 'Nos interesan las ciencias.',
        translation: { en: 'We are interested in science.', es: 'Nos interesan las ciencias.', fr: 'Les sciences nous intéressent.', de: 'Uns interessieren die Wissenschaften.' },
      },
    ],
  },

  // ─── A2 ───────────────────────────────────────────────────────────────

  es_a2_01: {
    rule: {
      en: 'The pretérito indefinido (simple past) describes completed, one-time actions in the past with a clear beginning and end. Regular endings: -ar verbs → -é, -aste, -ó, -amos, -asteis, -aron; -er/-ir verbs → -í, -iste, -ió, -imos, -isteis, -ieron.\nSignal words: ayer, anoche, la semana pasada, el año pasado, en 2020, una vez, de repente.\nNote the accent marks on yo (-é/-í) and él/ella (-ó/-ió) — they distinguish past from present (hablo = I speak, habló = he spoke).\nThe nosotros form of -ar and -ir verbs is identical to the present tense (hablamos, vivimos) — context clarifies.',
      es: 'El pretérito indefinido describe acciones pasadas completadas con un inicio y final claros. Terminaciones regulares: verbos -ar → -é, -aste, -ó, -amos, -asteis, -aron; verbos -er/-ir → -í, -iste, -ió, -imos, -isteis, -ieron.\nIndicadores: ayer, anoche, la semana pasada, el año pasado, en 2020, una vez, de repente.\nNota los acentos en yo (-é/-í) y él/ella (-ó/-ió) — distinguen pasado de presente (hablo = hablo, habló = él habló).\nLa forma de nosotros en verbos -ar e -ir es idéntica al presente (hablamos, vivimos) — el contexto aclara.',
      fr: 'Le pretérito indefinido (passé simple espagnol) décrit des actions passées terminées avec un début et une fin clairs. Terminaisons régulières : -ar → -é, -aste, -ó, -amos, -asteis, -aron ; -er/-ir → -í, -iste, -ió, -imos, -isteis, -ieron.\nMots-clés : ayer, anoche, la semana pasada, el año pasado, en 2020, una vez, de repente.\nNotez les accents sur yo (-é/-í) et él/ella (-ó/-ió) — ils distinguent le passé du présent (hablo = je parle, habló = il parla).\nLa forme nosotros des verbes -ar et -ir est identique au présent.',
      de: 'Das Pretérito Indefinido beschreibt abgeschlossene, einmalige Handlungen in der Vergangenheit mit klarem Anfang und Ende. Regelmäßige Endungen: -ar-Verben → -é, -aste, -ó, -amos, -asteis, -aron; -er/-ir-Verben → -í, -iste, -ió, -imos, -isteis, -ieron.\nSignalwörter: ayer, anoche, la semana pasada, el año pasado, en 2020, una vez, de repente.\nBeachte die Akzente bei yo (-é/-í) und él/ella (-ó/-ió) — sie unterscheiden Vergangenheit von Gegenwart (hablo = ich spreche, habló = er sprach).\nDie Nosotros-Form von -ar- und -ir-Verben ist identisch mit dem Präsens.',
    },
    examples: [
      {
        sentence: 'Ayer hablé con mi madre.',
        translation: { en: 'Yesterday I spoke with my mother.', es: 'Ayer hablé con mi madre.', fr: 'Hier j\'ai parlé avec ma mère.', de: 'Gestern sprach ich mit meiner Mutter.' },
      },
      {
        sentence: 'Ellos comieron en un restaurante.',
        translation: { en: 'They ate at a restaurant.', es: 'Ellos comieron en un restaurante.', fr: 'Ils ont mangé dans un restaurant.', de: 'Sie aßen in einem Restaurant.' },
      },
      {
        sentence: 'De repente, el teléfono sonó.',
        translation: { en: 'Suddenly, the phone rang.', es: 'De repente, el teléfono sonó.', fr: 'Soudain, le téléphone a sonné.', de: 'Plötzlich klingelte das Telefon.' },
      },
    ],
  },

  es_a2_02: {
    rule: {
      en: 'Many common verbs have completely irregular stems in the indefinido.\nThree groups:\n• (1) U-stem: tener → tuve, estar → estuve, poder → pude, poner → puse, saber → supe, haber → hube, andar → anduve\n• (2) I-stem: hacer → hice (hizo in 3rd sg.), querer → quise, venir → vine, decir → dije, traer → traje\n• (3) Totally irregular: ir/ser → fui, fuiste, fue, fuimos, fuisteis, fueron (ir and ser share the same form — context clarifies).\nAll irregular verbs share the same set of unstressed endings: -e, -iste, -o, -imos, -isteis, -ieron/-eron.\nNote: NO accent marks on irregular forms (tuve, not *tuvé).',
      es: 'Muchos verbos comunes tienen raíces completamente irregulares en indefinido.\nTres grupos:\n• (1) Raíz en U: tener → tuve, estar → estuve, poder → pude, poner → puse, saber → supe, andar → anduve\n• (2) Raíz en I: hacer → hice (hizo en 3.ª sg.), querer → quise, venir → vine, decir → dije, traer → traje\n• (3) Totalmente irregulares: ir/ser → fui, fuiste, fue, fuimos, fuisteis, fueron (ir y ser comparten la misma forma).\nTodos los irregulares comparten terminaciones átonas: -e, -iste, -o, -imos, -isteis, -ieron/-eron.\nNota: SIN acentos en formas irregulares (tuve, no *tuvé).',
      fr: 'Beaucoup de verbes courants ont des radicaux complètement irréguliers au indefinido.\nTrois groupes :\n• (1) Radical en U : tener → tuve, estar → estuve, poder → pude, poner → puse, saber → supe \n• (2) Radical en I : hacer → hice (hizo à la 3e sg.), querer → quise, venir → vine, decir → dije, traer → traje \n• (3) Totalement irréguliers : ir/ser → fui, fuiste, fue, fuimos, fuisteis, fueron (ir et ser partagent la même forme).\nToutes les formes irrégulières utilisent des terminaisons atones : -e, -iste, -o, -imos, -isteis, -ieron. Note : PAS d\'accents sur les formes irrégulières (tuve, pas *tuvé).',
      de: 'Viele häufige Verben haben komplett unregelmäßige Stämme im Indefinido.\nDrei Gruppen:\n• (1) U-Stamm: tener → tuve, estar → estuve, poder → pude, poner → puse, saber → supe, andar → anduve\n• (2) I-Stamm: hacer → hice (hizo in 3. Sg.), querer → quise, venir → vine, decir → dije, traer → traje\n• (3) Völlig unregelmäßig: ir/ser → fui, fuiste, fue, fuimos, fuisteis, fueron (ir und ser haben die gleiche Form — Kontext klärt).\nAlle unregelmäßigen Verben teilen unbetonte Endungen: -e, -iste, -o, -imos, -isteis, -ieron.\nBeachte: **KEINE** Akzente bei unregelmäßigen Formen (tuve, nicht *tuvé).',
    },
    examples: [
      {
        sentence: 'Fui al cine anoche.',
        translation: { en: 'I went to the cinema last night.', es: 'Fui al cine anoche.', fr: 'Je suis allé au cinéma hier soir.', de: 'Ich ging gestern Abend ins Kino.' },
      },
      {
        sentence: 'Ella hizo la tarea y después puso la mesa.',
        translation: { en: 'She did the homework and then set the table.', es: 'Ella hizo la tarea y después puso la mesa.', fr: 'Elle a fait les devoirs puis a mis la table.', de: 'Sie machte die Hausaufgabe und deckte dann den Tisch.' },
      },
      {
        sentence: 'No pude dormir porque tuve mucho estrés.',
        translation: { en: 'I couldn\'t sleep because I had a lot of stress.', es: 'No pude dormir porque tuve mucho estrés.', fr: 'Je n\'ai pas pu dormir parce que j\'avais beaucoup de stress.', de: 'Ich konnte nicht schlafen, weil ich viel Stress hatte.' },
      },
    ],
  },

  es_a2_03: {
    rule: {
      en: 'The pretérito imperfecto describes habitual, repeated, or ongoing actions in the past — what "used to happen" or "was happening". Regular endings: -ar verbs → -aba, -abas, -aba, -ábamos, -abais, -aban; -er/-ir verbs → -ía, -ías, -ía, -íamos, -íais, -ían. Only three irregular verbs: ser (era, eras, era, éramos, erais, eran), ir (iba, ibas, iba, íbamos, ibais, iban), ver (veía, veías, veía, veíamos, veíais, veían).\nSignal words: siempre, todos los días, a menudo, de niño, cuando era joven, mientras, normalmente, antes.\nAlso used for:\n• descriptions in the past (era alto)\n• time/weather (eran las tres, hacía frío)\n• age (tenía 10 años)\n• ongoing states (estaba cansado).',
      es: 'El pretérito imperfecto describe acciones habituales, repetidas o continuas en el pasado — lo que "solía pasar" o "estaba pasando". Terminaciones regulares: -ar → -aba, -abas, -aba, -ábamos, -abais, -aban; -er/-ir → -ía, -ías, -ía, -íamos, -íais, -ían. Solo tres verbos irregulares: ser (era...), ir (iba...), ver (veía...).\nIndicadores: siempre, todos los días, a menudo, de niño, cuando era joven, mientras, normalmente, antes.\nTambién se usa para:\n• descripciones en pasado (era alto)\n• hora/clima (eran las tres, hacía frío)\n• edad (tenía 10 años)\n• estados continuos (estaba cansado).',
      fr: 'L\'imparfait décrit des actions habituelles, répétées ou continues dans le passé — ce qui « se passait d\'habitude ». Terminaisons régulières : -ar → -aba, -abas, -aba, -ábamos, -abais, -aban ; -er/-ir → -ía, -ías, -ía, -íamos, -íais, -ían. Seulement trois verbes irréguliers : ser (era...), ir (iba...), ver (veía...).\nMots-clés : siempre, todos los días, a menudo, de niño, mientras, normalmente.\nAussi utilisé pour :\n• descriptions au passé (era alto)\n• heure/météo (eran las tres, hacía frío)\n• âge (tenía 10 años)\n• états continus (estaba cansado).',
      de: 'Das Imperfecto beschreibt gewohnheitsmäßige, wiederholte oder andauernde Handlungen in der Vergangenheit — was „zu geschehen pflegte" oder „gerade geschah". Regelmäßige Endungen: -ar → -aba, -abas, -aba, -ábamos, -abais, -aban; -er/-ir → -ía, -ías, -ía, -íamos, -íais, -ían. Nur drei unregelmäßige Verben: ser (era...), ir (iba...), ver (veía...).\nSignalwörter: siempre, todos los días, a menudo, de niño, cuando era joven, mientras, normalmente.\nAuch verwendet für:\n• Beschreibungen in der Vergangenheit (era alto)\n• Uhrzeit/Wetter (eran las tres, hacía frío)\n• Alter (tenía 10 años)\n• andauernde Zustände (estaba cansado).',
    },
    examples: [
      {
        sentence: 'De niño, jugaba en el parque todos los días.',
        translation: { en: 'As a child, I used to play in the park every day.', es: 'De niño, jugaba en el parque todos los días.', fr: 'Enfant, je jouais dans le parc tous les jours.', de: 'Als Kind spielte ich jeden Tag im Park.' },
      },
      {
        sentence: 'Ella siempre comía a las dos.',
        translation: { en: 'She always ate at two.', es: 'Ella siempre comía a las dos.', fr: 'Elle mangeait toujours à deux heures.', de: 'Sie aß immer um zwei Uhr.' },
      },
      {
        sentence: 'Cuando era joven, vivía en Barcelona.',
        translation: { en: 'When I was young, I lived in Barcelona.', es: 'Cuando era joven, vivía en Barcelona.', fr: 'Quand j\'étais jeune, je vivais à Barcelone.', de: 'Als ich jung war, lebte ich in Barcelona.' },
      },
    ],
  },

  es_a2_04: {
    rule: {
      en: 'Indefinido vs Imperfecto — the most important distinction in Spanish past tenses. **INDEFINIDO**: completed actions, specific time, sequence of events, interruptions (Ayer compré un libro. De repente sonó el teléfono). **IMPERFECTO**: ongoing background, habits, descriptions, simultaneous actions (Llovía cuando salí. De niño leía mucho).\nIn narrative, the imperfecto sets the scene (era de noche, hacía frío) and the indefinido advances the plot (de repente, alguien llamó a la puerta).\nWhen both appear together: the imperfecto is the background action that was already happening, the indefinido is the new action that interrupts it (Dormía cuando sonó el teléfono).',
      es: 'Indefinido vs Imperfecto — la distinción más importante en los tiempos pasados del español. **INDEFINIDO**: acciones completadas, tiempo específico, secuencia de eventos, interrupciones (Ayer compré un libro. De repente sonó el teléfono). **IMPERFECTO**: fondo continuo, hábitos, descripciones, acciones simultáneas (Llovía cuando salí. De niño leía mucho).\nEn narrativa, el imperfecto establece la escena (era de noche, hacía frío) y el indefinido avanza la trama (de repente, alguien llamó a la puerta).\nCuando aparecen juntos: el imperfecto es la acción de fondo que ya estaba ocurriendo, el indefinido es la acción nueva que la interrumpe (Dormía cuando sonó el teléfono).',
      fr: 'Indefinido vs Imperfecto — la distinction la plus importante dans les temps passés espagnols. **INDEFINIDO** : actions terminées, moment précis, séquence d\'événements (Ayer compré un libro). **IMPERFECTO** : arrière-plan continu, habitudes, descriptions (Llovía cuando salí. De niño leía mucho).\nDans un récit, l\'imperfecto plante le décor (era de noche, hacía frío) et l\'indefinido fait avancer l\'action (de repente, alguien llamó).\nEnsemble : l\'imperfecto est l\'action de fond déjà en cours, l\'indefinido est l\'action nouvelle qui l\'interrompt (Dormía cuando sonó el teléfono).',
      de: 'Indefinido vs Imperfecto — die wichtigste Unterscheidung in den spanischen Vergangenheitszeiten. **INDEFINIDO**: abgeschlossene Handlungen, bestimmter Zeitpunkt, Ereignisfolge, Unterbrechungen (Ayer compré un libro). **IMPERFECTO**: andauernder Hintergrund, Gewohnheiten, Beschreibungen, gleichzeitige Handlungen (Llovía cuando salí. De niño leía mucho).\nIn Erzählungen setzt das Imperfecto die Szene (era de noche, hacía frío) und das Indefinido treibt die Handlung voran (de repente, alguien llamó a la puerta).\nZusammen: Das Imperfecto ist die Hintergrundhandlung, die bereits lief, das Indefinido ist die neue Handlung, die sie unterbricht (Dormía cuando sonó el teléfono).',
    },
    examples: [
      {
        sentence: 'Llovía cuando salí de casa.',
        translation: { en: 'It was raining (background) when I left (event) the house.', es: 'Llovía (fondo) cuando salí (evento) de casa.', fr: 'Il pleuvait (arrière-plan) quand je suis sorti (événement).', de: 'Es regnete (Hintergrund), als ich das Haus verließ (Ereignis).' },
      },
      {
        sentence: 'Ayer compré un libro. De joven leía mucho.',
        translation: { en: 'Yesterday I bought a book (completed). As a young person I used to read a lot (habit).', es: 'Ayer compré un libro (completado). De joven leía mucho (hábito).', fr: 'Hier j\'ai acheté un livre (achevé). Jeune, je lisais beaucoup (habitude).', de: 'Gestern kaufte ich ein Buch (abgeschlossen). Als junger Mensch las ich viel (Gewohnheit).' },
      },
    ],
  },

  es_a2_05: {
    rule: {
      en: '**POR** and **PARA** both translate to "for" in English but have distinct uses.\n**POR**: cause/reason (por el tráfico = because of traffic), exchange (pagué 10€ por el libro), duration (estudié por dos horas), movement through (caminé por el parque), means (por teléfono, por internet), agent in passive (escrito por Cervantes), "per" (dos veces por semana), time of day (por la mañana).\n**PARA**: purpose/goal (estudio para aprender), recipient (este regalo es para ti), deadline (para el lunes), destination (salgo para Madrid), opinion (para mí, es fácil), comparison to expected (para un niño, habla bien). Common confusion: "Gracias por" (thanks FOR something done) vs "Es para ti" (it\'s FOR you = recipient).',
      es: '**POR** y **PARA** se traducen como "for" en inglés pero tienen usos distintos.\n**POR**: causa/razón (por el tráfico), intercambio (pagué 10€ por el libro), duración (estudié por dos horas), movimiento a través (caminé por el parque), medio (por teléfono), agente en pasiva (escrito por Cervantes), "por cada" (dos veces por semana), momento del día (por la mañana).\n**PARA**: propósito/meta (estudio para aprender), destinatario (este regalo es para ti), plazo (para el lunes), destino (salgo para Madrid), opinión (para mí, es fácil), comparación con lo esperado (para un niño, habla bien). Confusión frecuente: "Gracias por" (gracias por algo hecho) vs "Es para ti" (es para ti = destinatario).',
      fr: '**POR** et **PARA** se traduisent tous deux par « pour » mais ont des emplois distincts.\n**POR** : cause (por el tráfico), échange (pagué 10€ por el libro), durée (estudié por dos horas), mouvement à travers (caminé por el parque), moyen (por teléfono), agent au passif (escrito por Cervantes), fréquence (dos veces por semana), moment de la journée (por la mañana).\n**PARA** : but (estudio para aprender), destinataire (es para ti), échéance (para el lunes), destination (salgo para Madrid), opinion (para mí), comparaison (para un niño, habla bien).\nConfusion fréquente : "Gracias por" (merci pour quelque chose) vs "Es para ti" (c\'est pour toi = destinataire).',
      de: '**POR** und **PARA** werden beide mit „für" übersetzt, haben aber unterschiedliche Verwendungen.\n**POR**: Ursache/Grund (por el tráfico = wegen des Verkehrs), Tausch (pagué 10€ por el libro), Dauer (estudié por dos horas), Bewegung durch (caminé por el parque), Mittel (por teléfono), Agens im Passiv (escrito por Cervantes), „pro" (dos veces por semana), Tageszeit (por la mañana).\n**PARA**: Zweck/Ziel (estudio para aprender), Empfänger (es para ti), Frist (para el lunes), Richtung (salgo para Madrid), Meinung (para mí, es fácil), Vergleich mit Erwartetem (para un niño, habla bien). Häufige Verwechslung: "Gracias por" (Danke für etwas Getanes) vs "Es para ti" (Es ist für dich = Empfänger).',
    },
    examples: [
      {
        sentence: 'Estudio por la mañana. Estudio para el examen.',
        translation: { en: 'I study in the morning (time). I study for the exam (purpose).', es: 'Estudio por la mañana (tiempo). Estudio para el examen (propósito).', fr: 'J\'étudie le matin (temps). J\'étudie pour l\'examen (but).', de: 'Ich lerne am Morgen (Zeit). Ich lerne für die Prüfung (Zweck).' },
      },
      {
        sentence: 'Este regalo es para ti. Gracias por el regalo.',
        translation: { en: 'This gift is for you (recipient). Thanks for the gift (cause).', es: 'Este regalo es para ti (destinatario). Gracias por el regalo (causa).', fr: 'Ce cadeau est pour toi (destinataire). Merci pour le cadeau (cause).', de: 'Dieses Geschenk ist für dich (Empfänger). Danke für das Geschenk (Grund).' },
      },
      {
        sentence: 'Caminé por el parque para llegar a la estación.',
        translation: { en: 'I walked through the park (through) to get to the station (purpose).', es: 'Caminé por el parque (a través) para llegar a la estación (propósito).', fr: 'J\'ai marché à travers le parc (à travers) pour arriver à la gare (but).', de: 'Ich ging durch den Park (durch), um zum Bahnhof zu kommen (Zweck).' },
      },
    ],
  },

  es_a2_06: {
    rule: {
      en: 'Direct object pronouns replace the noun that directly receives the action: me (me), te (you), lo/la (him/her/it/you-formal), nos (us), os (you-pl.), los/las (them/you-all-formal).\nPlacement: before the conjugated verb (Lo veo), attached to infinitives (Quiero verlo or Lo quiero ver), attached to gerunds (Estoy haciéndolo or Lo estoy haciendo), attached to affirmative commands (¡Hazlo!), before negative commands (¡No lo hagas!). "Lo" can also mean "it" for abstract concepts (Lo sé = I know it).\nIn Spain, "le/les" is often used instead of "lo/los" for male persons (leísmo) — this is accepted in standard Spanish for direct objects referring to male people.',
      es: 'Los pronombres de objeto directo sustituyen al sustantivo que recibe directamente la acción: me, te, lo/la, nos, os, los/las.\nPosición: antes del verbo conjugado (Lo veo), pegados al infinitivo (Quiero verlo o Lo quiero ver), al gerundio (Estoy haciéndolo o Lo estoy haciendo), a los imperativos afirmativos (¡Hazlo!), antes de imperativos negativos (¡No lo hagas!). "Lo" también puede significar "eso" para conceptos abstractos (Lo sé).\nEn España, "le/les" se usa a menudo en lugar de "lo/los" para personas masculinas (leísmo) — es aceptado en español estándar para objetos directos masculinos de persona.',
      fr: 'Les pronoms COD remplacent le nom qui reçoit directement l\'action : me, te, lo/la, nos, os, los/las.\nPosition : avant le verbe conjugué (Lo veo), attachés à l\'infinitif (Quiero verlo ou Lo quiero ver), au gérondif (Estoy haciéndolo ou Lo estoy haciendo), à l\'impératif affirmatif (¡Hazlo!), avant l\'impératif négatif (¡No lo hagas!). "Lo" peut aussi signifier « ça » pour des concepts abstraits (Lo sé = je le sais).\nEn Espagne, "le/les" remplace souvent "lo/los" pour les hommes (leísmo).',
      de: 'Direkte Objektpronomen ersetzen das Nomen, das die Handlung direkt empfängt: me (mich), te (dich), lo/la (ihn/sie/es), nos (uns), os (euch), los/las (sie). Position: vor dem konjugierten Verb (Lo veo), angehängt an Infinitive (Quiero verlo oder Lo quiero ver), an Gerundien (Estoy haciéndolo oder Lo estoy haciendo), an bejahende Imperative (¡Hazlo!), vor verneinten Imperativen (¡No lo hagas!). "Lo" kann auch „es" für abstrakte Konzepte bedeuten (Lo sé = Ich weiß es).\nIn Spanien wird "le/les" oft statt "lo/los" für männliche Personen verwendet (Leísmo) — im Standardspanischen akzeptiert.',
    },
    examples: [
      {
        sentence: '¿El libro? Lo tengo aquí.',
        translation: { en: 'The book? I have it here.', es: '¿El libro? Lo tengo aquí.', fr: 'Le livre ? Je l\'ai ici.', de: 'Das Buch? Ich habe es hier.' },
      },
      {
        sentence: 'Veo a María. → La veo.',
        translation: { en: 'I see María. → I see her.', es: 'Veo a María. → La veo.', fr: 'Je vois María. → Je la vois.', de: 'Ich sehe María. → Ich sehe sie.' },
      },
      {
        sentence: 'Quiero comprar las flores. → Quiero comprarlas.',
        translation: { en: 'I want to buy the flowers. → I want to buy them.', es: 'Quiero comprar las flores. → Quiero comprarlas.', fr: 'Je veux acheter les fleurs. → Je veux les acheter.', de: 'Ich will die Blumen kaufen. → Ich will sie kaufen.' },
      },
    ],
  },

  es_a2_07: {
    rule: {
      en: 'The future simple (futuro simple) uses the **FULL INFINITIVE** as stem + endings: -é, -ás, -á, -emos, -éis, -án (same for all conjugation groups). Example: hablar → hablaré, hablarás, hablará, hablaremos, hablaréis, hablarán.\nTwelve verbs have irregular stems (but the endings stay the same): tener → tendr-, venir → vendr-, poner → pondr-, salir → saldr-, valer → valdr- (drop vowel + d); poder → podr-, saber → sabr-, haber → habr-, querer → querr-, caber → cabr- (drop vowel); hacer → har-, decir → dir- (shortened).\nUses: future actions (Mañana estudiaré), predictions (Lloverá), promises (Te llamaré), probability about the present (¿Dónde estará? = Where could he be?).',
      es: 'El futuro simple usa el **INFINITIVO COMPLETO** como raíz + terminaciones: -é, -ás, -á, -emos, -éis, -án (iguales para todos los grupos). Ejemplo: hablar → hablaré, hablarás, hablará, hablaremos, hablaréis, hablarán.\nDoce verbos tienen raíces irregulares (pero las terminaciones no cambian): tener → tendr-, venir → vendr-, poner → pondr-, salir → saldr-, valer → valdr-; poder → podr-, saber → sabr-, haber → habr-, querer → querr-, caber → cabr-; hacer → har-, decir → dir-.\nUsos: acciones futuras (Mañana estudiaré), predicciones (Lloverá), promesas (Te llamaré), probabilidad sobre el presente (¿Dónde estará? = ¿Dónde puede estar?).',
      fr: 'Le futur simple utilise l\'**INFINITIF COMPLET** comme radical + terminaisons : -é, -ás, -á, -emos, -éis, -án (identiques pour tous les groupes). Exemple : hablar → hablaré, hablarás...\nDouze verbes ont des radicaux irréguliers : tener → tendr-, venir → vendr-, poner → pondr-, salir → saldr-, valer → valdr- ; poder → podr-, saber → sabr-, haber → habr-, querer → querr- ; hacer → har-, decir → dir-.\nEmplois : actions futures (Mañana estudiaré), prédictions (Lloverá), promesses (Te llamaré), probabilité au présent (¿Dónde estará? = Où peut-il bien être ?).',
      de: 'Das Futuro Simple verwendet den **VOLLSTÄNDIGEN INFINITIV** als Stamm + Endungen: -é, -ás, -á, -emos, -éis, -án (gleich für alle Konjugationsgruppen). Beispiel: hablar → hablaré, hablarás, hablará, hablaremos, hablaréis, hablarán.\nZwölf Verben haben unregelmäßige Stämme (Endungen bleiben gleich): tener → tendr-, venir → vendr-, poner → pondr-, salir → saldr-, valer → valdr-; poder → podr-, saber → sabr-, haber → habr-, querer → querr-; hacer → har-, decir → dir-.\nVerwendung: zukünftige Handlungen (Mañana estudiaré), Vorhersagen (Lloverá), Versprechen (Te llamaré), Vermutungen über die Gegenwart (¿Dónde estará? = Wo mag er wohl sein?).',
    },
    examples: [
      {
        sentence: 'Mañana hablaré con él.',
        translation: { en: 'Tomorrow I will speak with him.', es: 'Mañana hablaré con él.', fr: 'Demain je parlerai avec lui.', de: 'Morgen werde ich mit ihm sprechen.' },
      },
      {
        sentence: 'Ellos vendrán a las cinco.',
        translation: { en: 'They will come at five.', es: 'Ellos vendrán a las cinco.', fr: 'Ils viendront à cinq heures.', de: 'Sie werden um fünf kommen.' },
      },
      {
        sentence: '¿Qué hora será? — Serán las diez.',
        translation: { en: 'What time could it be? — It must be about ten.', es: '¿Qué hora será? — Serán las diez.', fr: 'Quelle heure peut-il être ? — Il doit être dix heures.', de: 'Wie spät mag es wohl sein? — Es wird wohl zehn Uhr sein.' },
      },
    ],
  },

  es_a2_08: {
    rule: {
      en: 'Comparisons in Spanish use three structures.\n• Superiority/inferiority: más/menos + adjective + que (Ella es más alta que yo, Este libro es menos interesante que ese).\n• Equality: tan + adjective + como (Es tan grande como tu casa), tanto/a/os/as + noun + como (Tengo tantos libros como tú).\n• Superlative: el/la/los/las + más/menos + adjective + de (Es el más alto de la clase).\nIrregular comparatives: bueno → mejor (better, not *más bueno), malo → peor (worse), grande → mayor (older/greater), pequeño → menor (younger/lesser).\nNote: "más bueno" exists but means "kind/good-natured", not "better quality".',
      es: 'Las comparaciones en español usan tres estructuras.\n• Superioridad/inferioridad: más/menos + adjetivo + que (Ella es más alta que yo).\n• Igualdad: tan + adjetivo + como (Es tan grande como tu casa), tanto/a/os/as + sustantivo + como (Tengo tantos libros como tú).\n• Superlativo: el/la/los/las + más/menos + adjetivo + de (Es el más alto de la clase).\nComparativos irregulares: bueno → mejor, malo → peor, grande → mayor, pequeño → menor.\nNota: "más bueno" existe pero significa "buena persona", no "de mejor calidad".',
      fr: 'Les comparaisons en espagnol utilisent trois structures.\n• Supériorité/infériorité : más/menos + adjectif + que (Ella es más alta que yo).\n• Égalité : tan + adjectif + como (Es tan grande como tu casa), tanto/a/os/as + nom + como (Tengo tantos libros como tú).\n• Superlatif : el/la/los/las + más/menos + adjectif + de (Es el más alto de la clase).\nComparatifs irréguliers : bueno → mejor, malo → peor, grande → mayor, pequeño → menor. Note : "más bueno" existe mais signifie « gentil », pas « de meilleure qualité ».',
      de: 'Vergleiche im Spanischen nutzen drei Strukturen.\n• Überlegenheit/Unterlegenheit: más/menos + Adjektiv + que (Ella es más alta que yo).\n• Gleichheit: tan + Adjektiv + como (Es tan grande como tu casa), tanto/a/os/as + Nomen + como (Tengo tantos libros como tú). Superlativ: el/la/los/las + más/menos + Adjektiv + de (Es el más alto de la clase).\nUnregelmäßige Komparative: bueno → mejor (besser, nicht *más bueno), malo → peor, grande → mayor (älter/größer), pequeño → menor (jünger/kleiner).\nHinweis: "más bueno" existiert, bedeutet aber „gutherzig", nicht „besser".',
    },
    examples: [
      {
        sentence: 'Ella es más alta que yo.',
        translation: { en: 'She is taller than me.', es: 'Ella es más alta que yo.', fr: 'Elle est plus grande que moi.', de: 'Sie ist größer als ich.' },
      },
      {
        sentence: 'Este libro es tan interesante como ese.',
        translation: { en: 'This book is as interesting as that one.', es: 'Este libro es tan interesante como ese.', fr: 'Ce livre est aussi intéressant que celui-là.', de: 'Dieses Buch ist so interessant wie jenes.' },
      },
      {
        sentence: 'Mi hermano mayor es mejor que yo en matemáticas.',
        translation: { en: 'My older brother is better than me at math.', es: 'Mi hermano mayor es mejor que yo en matemáticas.', fr: 'Mon frère aîné est meilleur que moi en maths.', de: 'Mein älterer Bruder ist besser als ich in Mathematik.' },
      },
    ],
  },

  es_a2_09: {
    rule: {
      en: '**"Hay"** is the impersonal form of "haber" meaning "there is/there are." It NEVER changes for singular/plural: "Hay un gato" / "Hay tres gatos."\n**Key rule:** "Hay" is for EXISTENCE (introduces new/unknown things), "está/están" is for LOCATION of known things. "Hay un banco cerca" (There\'s a bank nearby) vs. "El banco está cerca" (The bank is nearby).\n**Never use hay + definite article:** *"Hay el libro" is WRONG.\n**Tenses:** hay (present), había (imperfect), hubo (preterite), habrá (future), haya (subjunctive). All impersonal — always singular.\n**Hay que + infinitive** = impersonal obligation: "Hay que estudiar" (One must study).',
      es: '**"Hay"** es la forma impersonal de "haber" para existencia. NUNCA cambia para singular/plural: "Hay un gato" / "Hay tres gatos."\n**Regla clave:** "Hay" = existencia (introduce cosas nuevas/desconocidas), "está/están" = ubicación de cosas conocidas. "Hay un banco cerca" vs. "El banco está cerca."\n**Nunca hay + artículo definido:** *"Hay el libro" es INCORRECTO.\n**Tiempos:** hay, había, hubo, habrá, haya. Todos impersonales — siempre singular.\n**Hay que + infinitivo** = obligación impersonal: "Hay que estudiar."',
      fr: '**"Hay"** est la forme impersonnelle de "haber" signifiant « il y a ». Il ne change JAMAIS pour singulier/pluriel : "Hay un gato" / "Hay tres gatos."\n**Règle clé :** "Hay" = existence (introduit des choses nouvelles), "está/están" = localisation de choses connues.\n**Jamais hay + article défini :** *"Hay el libro" est FAUX.\n**Temps :** hay, había, hubo, habrá, haya. Tous impersonnels — toujours singulier.\n**Hay que + infinitif** = obligation impersonnelle.',
      de: '**„Hay"** ist die unpersönliche Form von „haber" für „es gibt." Sie ändert sich NIE für Singular/Plural: „Hay un gato" / „Hay tres gatos."\n**Kernregel:** „Hay" = Existenz (führt Neues/Unbekanntes ein), „está/están" = Ort bekannter Dinge. „Hay un banco cerca" (Es gibt eine Bank in der Nähe) vs. „El banco está cerca" (Die Bank ist in der Nähe).\n**Nie hay + bestimmter Artikel:** *„Hay el libro" ist FALSCH.\n**Zeiten:** hay (Präsens), había (Imperfekt), hubo (Indefinido), habrá (Futur), haya (Subjuntivo). Alle unpersönlich — immer Singular.\n**Hay que + Infinitiv** = unpersönliche Pflicht: „Hay que estudiar" (Man muss lernen).',
    },
    examples: [
      {
        sentence: 'Hay muchos estudiantes en la clase.',
        translation: { en: 'There are many students in the class.', es: 'Hay muchos estudiantes en la clase.', fr: 'Il y a beaucoup d\'étudiants dans la classe.', de: 'Es gibt viele Schüler in der Klasse.' },
      },
      {
        sentence: 'Hay que llegar temprano mañana.',
        translation: { en: 'One must arrive early tomorrow.', es: 'Hay que llegar temprano mañana.', fr: 'Il faut arriver tôt demain.', de: 'Man muss morgen früh ankommen.' },
      },
      {
        sentence: 'Antes había un parque aquí, pero ahora hay un edificio.',
        translation: { en: 'There used to be a park here, but now there\'s a building.', es: 'Antes había un parque aquí, pero ahora hay un edificio.', fr: 'Avant il y avait un parc ici, mais maintenant il y a un immeuble.', de: 'Früher gab es hier einen Park, aber jetzt gibt es ein Gebäude.' },
      },
    ],
  },

  es_a2_10: {
    rule: {
      en: '**"Hace"** is used for time expressions meaning "ago" or "for (duration)." Three key structures:\n• (1) **Hace + time + que + PRESENT:** "Hace tres años que vivo aquí" = I\'ve been living here for 3 years. (The verb is in PRESENT, not past!)\n• (2) **Hace + time (after past tense):** "Lo vi hace tres días" = I saw him 3 days ago.\n• (3) **Desde hace + time:** "Vivo aquí desde hace cinco años" = I\'ve been living here for 5 years (= since 5 years ago).\n**Question:** ¿Cuánto (tiempo) hace que…? = How long…?\n**Past:** Hacía tres horas que esperaba = I had been waiting for 3 hours.\n**Do NOT confuse** "hace" (time) with "hay" (existence) — both come from "haber/hacer" but serve different purposes.',
      es: '**"Hace"** se usa para expresiones de tiempo. Tres estructuras clave:\n• (1) **Hace + tiempo + que + PRESENTE:** "Hace tres años que vivo aquí" = Llevo 3 años viviendo aquí. (¡El verbo va en PRESENTE!)\n• (2) **Hace + tiempo (con pasado):** "Lo vi hace tres días" = Lo vi 3 días atrás.\n• (3) **Desde hace + tiempo:** "Vivo aquí desde hace cinco años" = desde hace 5 años.\n**Pregunta:** ¿Cuánto (tiempo) hace que…?\n**Pasado:** Hacía tres horas que esperaba.\n**No confundir** "hace" (tiempo) con "hay" (existencia).',
      fr: '**"Hace"** sert aux expressions de temps (= « il y a » temporel en français). Trois structures clés :\n• (1) **Hace + temps + que + PRÉSENT :** "Hace tres años que vivo aquí" = J\'habite ici depuis 3 ans. (Le verbe est au PRÉSENT !)\n• (2) **Hace + temps (après un passé) :** "Lo vi hace tres días" = Je l\'ai vu il y a 3 jours.\n• (3) **Desde hace + temps :** "Vivo aquí desde hace cinco años."\n**Question :** ¿Cuánto hace que…? = Depuis combien de temps… ?\n**Passé :** Hacía tres horas que esperaba.',
      de: '**„Hace"** wird für Zeitausdrücke verwendet — „vor (Zeitraum)" oder „seit (Dauer)." Drei Hauptstrukturen:\n• (1) **Hace + Zeit + que + PRÄSENS:** „Hace tres años que vivo aquí" = Ich lebe seit 3 Jahren hier. (Das Verb steht im PRÄSENS, nicht Vergangenheit!)\n• (2) **Hace + Zeit (nach Vergangenheit):** „Lo vi hace tres días" = Ich habe ihn vor 3 Tagen gesehen.\n• (3) **Desde hace + Zeit:** „Vivo aquí desde hace cinco años" = Ich lebe hier seit 5 Jahren.\n**Frage:** ¿Cuánto (tiempo) hace que…? = Wie lange…?\n**Vergangenheit:** Hacía tres horas que esperaba = Ich wartete seit 3 Stunden.\n**Nicht verwechseln:** „hace" (Zeit) vs. „hay" (Existenz).',
    },
    examples: [
      {
        sentence: 'Hace dos años que estudio español.',
        translation: { en: 'I\'ve been studying Spanish for two years.', es: 'Hace dos años que estudio español.', fr: 'J\'étudie l\'espagnol depuis deux ans.', de: 'Ich lerne seit zwei Jahren Spanisch.' },
      },
      {
        sentence: 'Llegamos a Madrid hace una semana.',
        translation: { en: 'We arrived in Madrid a week ago.', es: 'Llegamos a Madrid hace una semana.', fr: 'Nous sommes arrivés à Madrid il y a une semaine.', de: 'Wir sind vor einer Woche in Madrid angekommen.' },
      },
      {
        sentence: '¿Cuánto hace que no ves a tu hermano?',
        translation: { en: 'How long has it been since you last saw your brother?', es: '¿Cuánto hace que no ves a tu hermano?', fr: 'Depuis combien de temps n\'as-tu pas vu ton frère ?', de: 'Wie lange ist es her, dass du deinen Bruder gesehen hast?' },
      },
    ],
  },

  // ─── B1 ───────────────────────────────────────────────────────────────

  es_b1_01: {
    rule: {
      en: 'The pretérito perfecto (present perfect) = **HABER** in present tense (he, has, ha, hemos, habéis, han) + past participle. Regular participles: -ar → -ado (hablado), -er/-ir → -ido (comido, vivido).\nIrregular participles: hacer → hecho, decir → dicho, escribir → escrito, ver → visto, poner → puesto, volver → vuelto, abrir → abierto, romper → roto, morir → muerto, cubrir → cubierto.\nThe participle NEVER changes form (no gender/number agreement).\nNothing can go between haber and the participle — object pronouns go BEFORE haber (Lo he visto, not *He lo visto). Used for:\n• recent past (He comido hoy)\n• experience (¿Has viajado a Japón?)\n• actions with present relevance (He perdido mis llaves = I\'ve lost my keys, i.e. they\'re still missing).',
      es: 'El pretérito perfecto = **HABER** en presente (he, has, ha, hemos, habéis, han) + participio pasado. Participios regulares: -ar → -ado (hablado), -er/-ir → -ido (comido, vivido).\nParticipios irregulares: hacer → hecho, decir → dicho, escribir → escrito, ver → visto, poner → puesto, volver → vuelto, abrir → abierto, romper → roto, morir → muerto, cubrir → cubierto. El participio **NUNCA** cambia de forma (sin concordancia de género/número).\nNada puede ir entre haber y el participio — los pronombres van **ANTES** de haber (Lo he visto, no *He lo visto).\nUsos: pasado reciente (He comido hoy), experiencia (¿Has viajado a Japón?), acciones con relevancia presente (He perdido mis llaves).',
      fr: 'Le pretérito perfecto (passé composé espagnol) = **HABER** au présent (he, has, ha, hemos, habéis, han) + participe passé. Participes réguliers : -ar → -ado (hablado), -er/-ir → -ido (comido, vivido).\nParticipes irréguliers : hacer → hecho, decir → dicho, escribir → escrito, ver → visto, poner → puesto, volver → vuelto, abrir → abierto, romper → roto. Le participe ne change **JAMAIS** de forme (pas d\'accord en genre/nombre).\nRien ne peut s\'intercaler entre haber et le participe.\nEmplois : passé récent (He comido hoy), expérience (¿Has viajado?), actions avec pertinence présente (He perdido mis llaves).',
      de: 'Das Pretérito Perfecto = **HABER** im Präsens (he, has, ha, hemos, habéis, han) + Partizip. Regelmäßige Partizipien: -ar → -ado (hablado), -er/-ir → -ido (comido, vivido).\nUnregelmäßige Partizipien: hacer → hecho, decir → dicho, escribir → escrito, ver → visto, poner → puesto, volver → vuelto, abrir → abierto, romper → roto, morir → muerto. Das Partizip ändert sich **NIE** (keine Genus-/Numerusanpassung).\nZwischen haber und Partizip darf nichts stehen — Pronomen kommen VOR haber (Lo he visto, nicht *He lo visto).\nVerwendung: jüngste Vergangenheit (He comido hoy), Erfahrung (¿Has viajado a Japón?), Handlungen mit Gegenwartsbezug (He perdido mis llaves = Ich habe meine Schlüssel verloren, d.h. sie fehlen noch).',
    },
    examples: [
      {
        sentence: 'He comido paella hoy.',
        translation: { en: 'I have eaten paella today.', es: 'He comido paella hoy.', fr: 'J\'ai mangé de la paella aujourd\'hui.', de: 'Ich habe heute Paella gegessen.' },
      },
      {
        sentence: '¿Has visto la película?',
        translation: { en: 'Have you seen the movie?', es: '¿Has visto la película?', fr: 'As-tu vu le film ?', de: 'Hast du den Film gesehen?' },
      },
      {
        sentence: 'Nunca he escrito una carta.',
        translation: { en: 'I have never written a letter.', es: 'Nunca he escrito una carta.', fr: 'Je n\'ai jamais écrit de lettre.', de: 'Ich habe nie einen Brief geschrieben.' },
      },
    ],
  },

  es_b1_02: {
    rule: {
      en: 'The pluperfect (pluscuamperfecto) = **HABER** in imperfect (había, habías, había, habíamos, habíais, habían) + past participle. It describes an action completed BEFORE another past action — the "past of the past".\nSignal words: ya (already), todavía no (not yet), nunca (never), antes (before), cuando (when).\nCompare: "Cuando llegué (indefinido), ella ya había salido (pluperfect)" — her leaving happened first, my arrival happened second. The pluperfect always refers to the earlier of two past events.\nUnlike the present perfect, there is NO regional variation — all Spanish speakers use the pluperfect the same way.',
      es: 'El pluscuamperfecto = **HABER** en imperfecto (había, habías, había, habíamos, habíais, habían) + participio. Describe una acción completada **ANTES** de otra acción pasada — el "pasado del pasado".\nIndicadores: ya, todavía no, nunca, antes, cuando.\nCompara: "Cuando llegué (indefinido), ella ya había salido (pluscuamperfecto)" — su salida ocurrió primero, mi llegada después. El pluscuamperfecto siempre se refiere al evento anterior de dos eventos pasados.\nA diferencia del pretérito perfecto, NO hay variación regional — todos los hispanohablantes usan el pluscuamperfecto de la misma manera.',
      fr: 'Le plus-que-parfait = **HABER** à l\'imparfait (había, habías, había, habíamos, habíais, habían) + participe passé. Il décrit une action accomplie **AVANT** une autre action passée — le « passé du passé ».\nMots-clés : ya (déjà), todavía no (pas encore), nunca (jamais), antes (avant), cuando (quand).\nComparer : "Cuando llegué, ella ya había salido" — son départ a eu lieu en premier, mon arrivée en second. Le plus-que-parfait se réfère toujours à l\'événement antérieur de deux événements passés.',
      de: 'Das Pluscuamperfecto = **HABER** im Imperfekt (había, habías, había, habíamos, habíais, habían) + Partizip. Es beschreibt eine Handlung, die VOR einer anderen vergangenen Handlung abgeschlossen wurde — die „Vorvergangenheit".\nSignalwörter: ya (schon), todavía no (noch nicht), nunca (nie), antes (vorher), cuando (als).\nVergleiche: "Cuando llegué (Indefinido), ella ya había salido (Pluscuamperfecto)" — ihr Weggehen geschah zuerst, meine Ankunft danach. Das Pluscuamperfecto bezieht sich immer auf das frühere von zwei vergangenen Ereignissen.',
    },
    examples: [
      {
        sentence: 'Cuando llegué, ella ya había salido.',
        translation: { en: 'When I arrived, she had already left.', es: 'Cuando llegué, ella ya había salido.', fr: 'Quand je suis arrivé, elle était déjà partie.', de: 'Als ich ankam, war sie schon gegangen.' },
      },
      {
        sentence: 'Nunca había visto algo así.',
        translation: { en: 'I had never seen anything like that.', es: 'Nunca había visto algo así.', fr: 'Je n\'avais jamais vu quelque chose comme ça.', de: 'Ich hatte so etwas noch nie gesehen.' },
      },
      {
        sentence: 'No pude entrar porque había perdido la llave.',
        translation: { en: 'I couldn\'t get in because I had lost the key.', es: 'No pude entrar porque había perdido la llave.', fr: 'Je n\'ai pas pu entrer parce que j\'avais perdu la clé.', de: 'Ich konnte nicht rein, weil ich den Schlüssel verloren hatte.' },
      },
    ],
  },

  es_b1_03: {
    rule: {
      en: 'The conditional (condicional simple) uses the **FULL INFINITIVE** as stem + endings: -ía, -ías, -ía, -íamos, -íais, -ían (same for all conjugation groups — the endings are identical to the imperfect of -er/-ir verbs). Irregular stems are the SAME as the future tense: tener → tendría, poder → podría, hacer → haría, decir → diría, saber → sabría, etc.\nUses:\n• (1) hypothetical situations (Si tuviera dinero, viajaría)\n• (2) polite requests (¿Podrías ayudarme?)\n• (3) wishes and desires (Me gustaría ir)\n• (4) advice (Yo que tú, estudiaría más = If I were you, I\'d study more)\n• (5) probability in the past (Serían las diez cuando llegó = It was probably ten when he arrived).\nThe conditional is NOT used with "si" — the "si" clause uses subjunctive.',
      es: 'El condicional simple usa el **INFINITIVO COMPLETO** como raíz + terminaciones: -ía, -ías, -ía, -íamos, -íais, -ían (iguales para todos los grupos — las terminaciones son idénticas al imperfecto de verbos -er/-ir). Las raíces irregulares son las **MISMAS** del futuro: tener → tendría, poder → podría, hacer → haría, decir → diría, saber → sabría.\nUsos:\n• (1) situaciones hipotéticas (Si tuviera dinero, viajaría)\n• (2) peticiones corteses (¿Podrías ayudarme?)\n• (3) deseos (Me gustaría ir)\n• (4) consejos (Yo que tú, estudiaría más)\n• (5) probabilidad en pasado (Serían las diez cuando llegó).\nEl condicional NO se usa con "si" — la cláusula "si" usa subjuntivo.',
      fr: 'Le conditionnel utilise l\'**INFINITIF COMPLET** comme radical + terminaisons : -ía, -ías, -ía, -íamos, -íais, -ían (identiques pour tous les groupes — mêmes terminaisons que l\'imparfait des verbes -er/-ir). Les radicaux irréguliers sont les **MÊMES** qu\'au futur : tener → tendría, poder → podría, hacer → haría, decir → diría.\nEmplois :\n• (1) situations hypothétiques (Si tuviera dinero, viajaría)\n• (2) requêtes polies (¿Podrías ayudarme?)\n• (3) souhaits (Me gustaría ir)\n• (4) conseils (Yo que tú, estudiaría más)\n• (5) probabilité au passé.\nLe conditionnel ne s\'utilise PAS après "si" — la clause "si" prend le subjonctif.',
      de: 'Das Konditional (Condicional Simple) verwendet den **VOLLSTÄNDIGEN INFINITIV** als Stamm + Endungen: -ía, -ías, -ía, -íamos, -íais, -ían (gleich für alle Gruppen — die Endungen sind identisch mit dem Imperfekt der -er/-ir-Verben). Unregelmäßige Stämme sind **DIESELBEN** wie im Futur: tener → tendría, poder → podría, hacer → haría, decir → diría, saber → sabría.\nVerwendung:\n• (1) hypothetische Situationen (Si tuviera dinero, viajaría)\n• (2) höfliche Bitten (¿Podrías ayudarme?)\n• (3) Wünsche (Me gustaría ir)\n• (4) Ratschläge (Yo que tú, estudiaría más)\n• (5) Vermutung in der Vergangenheit (Serían las diez).\nDas Konditional wird **NICHT** mit "si" verwendet — der "si"-Satz steht im Subjuntivo.',
    },
    examples: [
      {
        sentence: 'Me gustaría viajar a Japón.',
        translation: { en: 'I would like to travel to Japan.', es: 'Me gustaría viajar a Japón.', fr: 'J\'aimerais voyager au Japon.', de: 'Ich würde gerne nach Japan reisen.' },
      },
      {
        sentence: '¿Podrías ayudarme?',
        translation: { en: 'Could you help me?', es: '¿Podrías ayudarme?', fr: 'Pourrais-tu m\'aider ?', de: 'Könntest du mir helfen?' },
      },
      {
        sentence: 'Yo que tú, estudiaría más para el examen.',
        translation: { en: 'If I were you, I would study more for the exam.', es: 'Yo que tú, estudiaría más para el examen.', fr: 'À ta place, j\'étudierais plus pour l\'examen.', de: 'An deiner Stelle würde ich mehr für die Prüfung lernen.' },
      },
    ],
  },

  es_b1_04: {
    rule: {
      en: 'The present subjunctive is formed by "swapping" the vowel: -ar verbs take -e endings (-e, -es, -e, -emos, -éis, -en), -er/-ir verbs take -a endings (-a, -as, -a, -amos, -áis, -an). Base: the yo form of the present indicative, drop the -o: tengo → teng- → tenga, digo → dig- → diga, conozco → conozc- → conozca.\nFully irregular: ser → sea, ir → vaya, haber → haya, saber → sepa, estar → esté, dar → dé.\nStem-changing verbs keep their changes EXCEPT nosotros/vosotros of -ir verbs (sentir → sintamos, dormir → durmamos).\nThe subjunctive is NEVER used alone — it always appears in a subordinate clause introduced by "que" after a main verb or expression that triggers it.',
      es: 'El subjuntivo presente se forma "intercambiando" la vocal: los verbos -ar toman -e (-e, -es, -e, -emos, -éis, -en), los -er/-ir toman -a (-a, -as, -a, -amos, -áis, -an). Base: la forma yo del presente de indicativo, se quita la -o: tengo → teng- → tenga, digo → dig- → diga, conozco → conozc- → conozca.\nTotalmente irregulares: ser → sea, ir → vaya, haber → haya, saber → sepa, estar → esté, dar → dé.\nLos verbos con cambio de raíz mantienen sus cambios **EXCEPTO** en nosotros/vosotros de verbos -ir (sentir → sintamos, dormir → durmamos).\nEl subjuntivo **NUNCA** se usa solo — siempre aparece en una cláusula subordinada con "que".',
      fr: 'Le subjonctif présent se forme en « échangeant » la voyelle : les verbes -ar prennent -e (-e, -es, -e, -emos, -éis, -en), les -er/-ir prennent -a (-a, -as, -a, -amos, -áis, -an). Base : la forme yo du présent de l\'indicatif, on enlève le -o : tengo → teng- → tenga, digo → dig- → diga.\nEntièrement irréguliers : ser → sea, ir → vaya, haber → haya, saber → sepa, estar → esté, dar → dé.\n Le subjonctif n\'est **JAMAIS** utilisé seul — il apparaît toujours dans une subordonnée introduite par "que".',
      de: 'Der Subjuntivo Presente wird durch „Vokalwechsel" gebildet: -ar-Verben nehmen -e-Endungen (-e, -es, -e, -emos, -éis, -en), -er/-ir-Verben nehmen -a-Endungen (-a, -as, -a, -amos, -áis, -an). Basis: die Yo-Form des Indikativ Präsens, -o entfernen: tengo → teng- → tenga, digo → dig- → diga, conozco → conozc- → conozca.\nKomplett unregelmäßig: ser → sea, ir → vaya, haber → haya, saber → sepa, estar → esté, dar → dé. Stammwechsel-Verben behalten ihre Änderungen **AUSSER** bei nosotros/vosotros der -ir-Verben (sentir → sintamos).\nDer Subjuntivo wird **NIE** allein verwendet — er steht immer in einem Nebensatz mit "que".',
    },
    examples: [
      {
        sentence: 'Quiero que vengas a mi fiesta.',
        translation: { en: 'I want you to come to my party.', es: 'Quiero que vengas a mi fiesta.', fr: 'Je veux que tu viennes à ma fête.', de: 'Ich will, dass du zu meiner Party kommst.' },
      },
      {
        sentence: 'Es importante que estudies todos los días.',
        translation: { en: 'It is important that you study every day.', es: 'Es importante que estudies todos los días.', fr: 'Il est important que tu étudies tous les jours.', de: 'Es ist wichtig, dass du jeden Tag lernst.' },
      },
      {
        sentence: 'No creo que él tenga razón.',
        translation: { en: 'I don\'t think he is right.', es: 'No creo que él tenga razón.', fr: 'Je ne crois pas qu\'il ait raison.', de: 'Ich glaube nicht, dass er Recht hat.' },
      },
    ],
  },

  es_b1_05: {
    rule: {
      en: 'The subjunctive is triggered by specific categories of expressions in the main clause:\n• (1) **WISHES/DESIRES**: querer que, desear que, esperar que, preferir que, ojalá (que)\n• (2) **EMOTIONS**: me alegra que, me sorprende que, es una pena que, me da miedo que, me molesta que\n• (3) **DOUBT/DENIAL**: dudar que, no creer que, no pensar que, no estar seguro de que, es posible/probable que\n• (4) **IMPERSONAL EXPRESSIONS**: es necesario que, es importante que, es mejor que, es normal que, hace falta que\n• (5) **COMMANDS/REQUESTS**: pedir que, ordenar que, prohibir que, recomendar que, aconsejar que, sugerir que.\nKey contrast: "Creo que viene" (indicative — certainty) vs "No creo que venga" (subjunctive — doubt).\nAfter "quizás/tal vez", both moods are possible: subjunctive for more doubt, indicative for more certainty.',
      es: 'El subjuntivo se activa con categorías específicas en la cláusula principal:\n• (1) **DESEOS**: querer que, desear que, esperar que, preferir que, ojalá (que)\n• (2) **EMOCIONES**: me alegra que, me sorprende que, es una pena que, me molesta que\n• (3) **DUDA/NEGACIÓN**: dudar que, no creer que, no pensar que, es posible/probable que\n• (4) **EXPRESIONES IMPERSONALES**: es necesario que, es importante que, es mejor que, hace falta que\n• (5) **MANDATOS/PETICIONES**: pedir que, ordenar que, prohibir que, recomendar que, aconsejar que, sugerir que.\nContraste clave: "Creo que viene" (indicativo — certeza) vs "No creo que venga" (subjuntivo — duda).\nTras "quizás/tal vez", ambos modos son posibles.',
      fr: 'Le subjonctif est déclenché par des catégories spécifiques :\n• (1) **SOUHAITS** : querer que, desear que, esperar que, ojalá\n• (2) **ÉMOTIONS** : me alegra que, me sorprende que, es una pena que\n• (3) **DOUTE/NÉGATION** : dudar que, no creer que, es posible/probable que\n• (4) **EXPRESSIONS IMPERSONNELLES** : es necesario que, es importante que, es mejor que\n• (5) **ORDRES/DEMANDES** : pedir que, ordenar que, prohibir que, recomendar que, sugerir que. Contraste clé : "Creo que viene" (indicatif — certitude) vs "No creo que venga" (subjonctif — doute).\nAprès "quizás/tal vez", les deux modes sont possibles.',
      de: 'Der Subjuntivo wird durch bestimmte Kategorien im Hauptsatz ausgelöst:\n• (1) **WÜNSCHE**: querer que, desear que, esperar que, preferir que, ojalá (que)\n• (2) **EMOTIONEN**: me alegra que, me sorprende que, es una pena que, me molesta que\n• (3) **ZWEIFEL/VERNEINUNG**: dudar que, no creer que, no pensar que, es posible/probable que\n• (4) **UNPERSÖNLICHE AUSDRÜCKE**: es necesario que, es importante que, es mejor que, hace falta que\n• (5) **BEFEHLE/BITTEN**: pedir que, ordenar que, prohibir que, recomendar que, sugerir que.\nSchlüsselkontrast: „Creo que viene" (Indikativ — Sicherheit) vs „No creo que venga" (Subjuntivo — Zweifel).\nNach „quizás/tal vez" sind beide Modi möglich.',
    },
    examples: [
      {
        sentence: 'Espero que llueva mañana.',
        translation: { en: 'I hope it rains tomorrow.', es: 'Espero que llueva mañana.', fr: 'J\'espère qu\'il pleuve demain.', de: 'Ich hoffe, es regnet morgen.' },
      },
      {
        sentence: 'No creo que él tenga razón.',
        translation: { en: 'I don\'t think he is right.', es: 'No creo que él tenga razón.', fr: 'Je ne crois pas qu\'il ait raison.', de: 'Ich glaube nicht, dass er Recht hat.' },
      },
      {
        sentence: 'El médico recomienda que duermas ocho horas.',
        translation: { en: 'The doctor recommends that you sleep eight hours.', es: 'El médico recomienda que duermas ocho horas.', fr: 'Le médecin recommande que tu dormes huit heures.', de: 'Der Arzt empfiehlt, dass du acht Stunden schläfst.' },
      },
    ],
  },

  es_b1_06: {
    rule: {
      en: 'Advanced **POR/PARA** distinctions:\n• (1) "por + infinitive" = reason for something still undone (La casa está por pintar = The house is yet to be painted)\n• (2) "para + infinitive" = purpose (Salió para comprar pan = He went out to buy bread)\n• (3) "estar para" = about to (Estoy para salir = I\'m about to leave)\n• (4) "estar por" = feeling inclined / not yet done (Estoy por ir = I feel like going; El trabajo está por hacer = The work remains to be done)\n• (5) "por lo visto" = apparently, "por si acaso" = just in case, "por más que" = no matter how much, "para colmo" = to top it off, "por supuesto" = of course, "por fin" = finally, "para empezar" = to begin with.\nThese fixed expressions must be memorized as units.',
      es: 'Distinciones avanzadas **POR/PARA**:\n• (1) "por + infinitivo" = pendiente (La casa está por pintar)\n• (2) "para + infinitivo" = propósito (Salió para comprar pan)\n• (3) "estar para" = a punto de (Estoy para salir)\n• (4) "estar por" = tener ganas / sin hacer (Estoy por ir; El trabajo está por hacer)\n• (5) Expresiones fijas: "por lo visto" = al parecer, "por si acaso" = por precaución, "por más que" = por mucho que, "para colmo" = encima, "por supuesto" = claro, "por fin" = finalmente, "para empezar" = en primer lugar.\nEstas expresiones fijas deben memorizarse como unidades.',
      fr: 'Distinctions avancées **POR/PARA** :\n• (1) "por + infinitif" = pas encore fait (La casa está por pintar)\n• (2) "para + infinitif" = but (Salió para comprar pan)\n• (3) "estar para" = sur le point de (Estoy para salir)\n• (4) "estar por" = avoir envie / pas encore fait (Estoy por ir; El trabajo está por hacer)\n• (5) Expressions figées : "por lo visto" = apparemment, "por si acaso" = au cas où, "por más que" = malgré, "para colmo" = pour comble, "por supuesto" = bien sûr, "por fin" = enfin, "para empezar" = pour commencer.',
      de: 'Fortgeschrittene **POR/PARA**-Unterscheidungen:\n• (1) „por + Infinitiv" = noch zu erledigen (La casa está por pintar = Das Haus muss noch gestrichen werden)\n• (2) „para + Infinitiv" = Zweck (Salió para comprar pan)\n• (3) „estar para" = kurz davor (Estoy para salir)\n• (4) „estar por" = Lust haben / noch nicht erledigt (Estoy por ir; El trabajo está por hacer)\n• (5) Feste Wendungen: „por lo visto" = anscheinend, „por si acaso" = für alle Fälle, „por más que" = egal wie sehr, „para colmo" = obendrein, „por supuesto" = natürlich, „por fin" = endlich, „para empezar" = zunächst einmal.',
    },
    examples: [
      {
        sentence: 'El trabajo está por hacer.',
        translation: { en: 'The work is still to be done.', es: 'El trabajo está por hacer.', fr: 'Le travail reste à faire.', de: 'Die Arbeit ist noch zu erledigen.' },
      },
      {
        sentence: 'Salió para comprar pan.',
        translation: { en: 'He went out to buy bread.', es: 'Salió para comprar pan.', fr: 'Il est sorti pour acheter du pain.', de: 'Er ging raus, um Brot zu kaufen.' },
      },
      {
        sentence: 'Lleva un paraguas por si acaso.',
        translation: { en: 'Take an umbrella just in case.', es: 'Lleva un paraguas por si acaso.', fr: 'Prends un parapluie au cas où.', de: 'Nimm einen Regenschirm für alle Fälle mit.' },
      },
    ],
  },

  es_b1_07: {
    rule: {
      en: 'Indirect object pronouns indicate TO/FOR WHOM an action is done: me (to me), te (to you), le (to him/her/you-formal), nos (to us), os (to you-pl.), les (to them/you-all-formal). Placement follows the same rules as direct object pronouns. When BOTH direct and indirect object pronouns appear together, the indirect comes FIRST: Te lo doy (I give it to you). When le/les would precede lo/la/los/las, le/les changes to SE: Le doy el libro → Se lo doy (not *Le lo doy). To clarify the ambiguous "se", add "a él/ella/ellos/ellas/usted/ustedes": Se lo doy a ella. Verbs that commonly take indirect objects: dar, decir, pedir, preguntar, explicar, enviar, mostrar, enseñar, regalar, contar.',
      es: 'Los pronombres de objeto indirecto indican A/**PARA QUIÉN** se realiza la acción: me, te, le, nos, os, les. Siguen las mismas reglas de posición que los directos. Cuando ambos aparecen juntos, el indirecto va **PRIMERO**: Te lo doy. Cuando le/les precederían a lo/la/los/las, le/les cambia a SE: Le doy el libro → Se lo doy (no *Le lo doy). Para aclarar el ambiguo "se", se añade "a él/ella/ellos/ellas/usted": Se lo doy a ella. Verbos que comúnmente llevan objeto indirecto: dar, decir, pedir, preguntar, explicar, enviar, mostrar, enseñar, regalar, contar.',
      fr: 'Les pronoms COI indiquent À/**POUR QUI** l\'action est faite : me, te, le, nos, os, les. Ils suivent les mêmes règles de placement que les COD. Quand les deux apparaissent ensemble, le COI vient EN **PREMIER** : Te lo doy. Quand le/les précéderaient lo/la/los/las, le/les devient SE : Le doy el libro → Se lo doy. Pour clarifier le "se" ambigu, ajouter "a él/ella" : Se lo doy a ella. Verbes courants avec COI : dar, decir, pedir, preguntar, explicar, enviar, mostrar, enseñar.',
      de: 'Indirekte Objektpronomen zeigen, **FÜR WEN/WEM** eine Handlung ausgeführt wird: me (mir), te (dir), le (ihm/ihr/Ihnen), nos (uns), os (euch), les (ihnen/Ihnen). Sie folgen denselben Positionsregeln wie direkte Objektpronomen. Wenn **BEIDE** zusammen auftreten, kommt das indirekte **ZUERST**: Te lo doy (Ich gebe es dir). Wenn le/les vor lo/la/los/las stünde, wird le/les zu SE: Le doy el libro → Se lo doy (nicht *Le lo doy). Zur Klärung des mehrdeutigen „se" wird „a él/ella/ellos" ergänzt: Se lo doy a ella. Häufige Verben mit indirektem Objekt: dar, decir, pedir, preguntar, explicar, enviar, mostrar, enseñar.',
    },
    examples: [
      {
        sentence: 'Le doy el libro a María. → Se lo doy.',
        translation: { en: 'I give the book to María. → I give it to her.', es: 'Le doy el libro a María. → Se lo doy.', fr: 'Je donne le livre à María. → Je le lui donne.', de: 'Ich gebe María das Buch. → Ich gebe es ihr.' },
      },
      {
        sentence: '¿Me puedes decir la hora?',
        translation: { en: 'Can you tell me the time?', es: '¿Me puedes decir la hora?', fr: 'Tu peux me dire l\'heure ?', de: 'Kannst du mir die Uhrzeit sagen?' },
      },
      {
        sentence: 'Les expliqué el problema a mis padres.',
        translation: { en: 'I explained the problem to my parents.', es: 'Les expliqué el problema a mis padres.', fr: 'J\'ai expliqué le problème à mes parents.', de: 'Ich erklärte meinen Eltern das Problem.' },
      },
    ],
  },

  es_b1_08: {
    rule: {
      en: 'The affirmative imperative (giving commands/instructions): TÚ form = 3rd person singular present indicative (habla, come, vive). **USTED** form = 3rd person singular present subjunctive (hable, coma, viva). **NOSOTROS** = 1st person plural subjunctive (hablemos, comamos). **VOSOTROS** = replace final -r of infinitive with -d (hablad, comed, vivid). **USTEDES** = 3rd person plural subjunctive (hablen, coman).\nEight irregular TÚ forms: ven (venir), ten (tener), pon (poner), sal (salir), haz (hacer), di (decir), sé (ser), ve (ir).\nObject pronouns **ATTACH** to the end of affirmative commands: ¡Dímelo! ¡Hazlo! ¡Siéntate! (add accent to maintain original stress).\nWith reflexive nosotros commands, drop the -s before "nos": sentémonos (not *sentemosnos).',
      es: 'El imperativo afirmativo: TÚ = 3.ª persona singular del presente de indicativo (habla, come, vive). **USTED** = 3.ª persona singular del subjuntivo (hable, coma). **NOSOTROS** = 1.ª persona plural del subjuntivo (hablemos). **VOSOTROS** = se reemplaza la -r final del infinitivo por -d (hablad, comed). **USTEDES** = 3.ª persona plural del subjuntivo (hablen).\nOcho irregulares en TÚ: ven, ten, pon, sal, haz, di, sé, ve.\nLos pronombres se **PEGAN** al final: ¡Dímelo! ¡Hazlo! ¡Siéntate! (se añade tilde para mantener el acento original).\nCon reflexivos en nosotros, se quita la -s antes de "nos": sentémonos (no *sentemosnos).',
      fr: 'L\'impératif affirmatif : TÚ = 3e personne singulier du présent de l\'indicatif (habla, come, vive). **USTED** = 3e personne singulier du subjonctif (hable, coma). **NOSOTROS** = 1re personne pluriel du subjonctif (hablemos). **VOSOTROS** = remplacer le -r final de l\'infinitif par -d (hablad). **USTEDES** = 3e personne pluriel du subjonctif (hablen).\nHuit irréguliers au TÚ : ven, ten, pon, sal, haz, di, sé, ve.\nLes pronoms s\'**ATTACHENT** à la fin : ¡Dímelo! ¡Siéntate! (ajouter un accent pour maintenir l\'accentuation).\nAvec le réfléchi nosotros, on supprime le -s devant "nos" : sentémonos.',
      de: 'Der bejahende Imperativ: TÚ-Form = 3. Person Singular Präsens Indikativ (habla, come, vive). **USTED** = 3. Person Singular Subjuntivo (hable, coma). **NOSOTROS** = 1. Person Plural Subjuntivo (hablemos). **VOSOTROS** = finales -r des Infinitivs durch -d ersetzen (hablad, comed). **USTEDES** = 3. Person Plural Subjuntivo (hablen).\nAcht unregelmäßige TÚ-Formen: ven, ten, pon, sal, haz, di, sé, ve.\nObjektpronomen werden **ANS ENDE** angehängt: ¡Dímelo! ¡Hazlo! ¡Siéntate! (Akzent zur Erhaltung der ursprünglichen Betonung).\nBei reflexiven Nosotros-Befehlen fällt das -s vor „nos" weg: sentémonos.',
    },
    examples: [
      {
        sentence: '¡Habla más despacio, por favor!',
        translation: { en: 'Speak more slowly, please!', es: '¡Habla más despacio, por favor!', fr: 'Parle plus lentement, s\'il te plaît !', de: 'Sprich bitte langsamer!' },
      },
      {
        sentence: '¡Ven aquí! ¡Haz tu tarea!',
        translation: { en: 'Come here! Do your homework!', es: '¡Ven aquí! ¡Haz tu tarea!', fr: 'Viens ici ! Fais tes devoirs !', de: 'Komm her! Mach deine Hausaufgabe!' },
      },
      {
        sentence: '¡Dímelo! ¡Siéntate aquí!',
        translation: { en: 'Tell me! Sit down here!', es: '¡Dímelo! ¡Siéntate aquí!', fr: 'Dis-le-moi ! Assieds-toi ici !', de: 'Sag es mir! Setz dich hier hin!' },
      },
    ],
  },

  es_b1_12: {
    rule: {
      en: '"Let\'s…" in Spanish uses TWO structures:\n• (1) **Vamos a + infinitive** — everyday/informal: ¡Vamos a comer! ¡Vamos a bailar! This is the default in speech.\n• (2) **Nosotros subjunctive** — formal/emphatic: ¡Comamos! ¡Bailemos! Used in literature, speeches, or for urgency.\n**Negative "Let\'s not…" ALWAYS requires subjunctive:** ¡No comamos eso! ¡No vayamos allí! You CANNOT say *"No vamos a comer" as a cohortative.\n**Reflexive:** drop the -s before -nos and add an accent: sentemos + nos → ¡Sentémonos! (not *sentemosnos).\n**"Vamos" vs. "Vayamos":** For "ir" specifically, "vamos" is standard ("¡Vamos al cine!"), while "vayamos" sounds overly formal. But in the negative: "¡No vayamos!" (never *"No vamos").',
      es: '"Lass uns…" en español usa DOS estructuras:\n• (1) **Vamos a + infinitivo** — cotidiano/informal: ¡Vamos a comer! Es la forma por defecto en el habla.\n• (2) **Subjuntivo nosotros** — formal/enfático: ¡Comamos! ¡Bailemos! Se usa en literatura, discursos o con urgencia.\n**Negativo "No hagamos…" SIEMPRE requiere subjuntivo:** ¡No comamos eso! ¡No vayamos allí! NO se puede decir *"No vamos a comer" con sentido cohortativo.\n**Reflexivo:** se quita la -s antes de -nos y se añade tilde: sentemos + nos → ¡Sentémonos! (no *sentemosnos).\n**"Vamos" vs. "Vayamos":** Para "ir", "vamos" es estándar ("¡Vamos al cine!"), "vayamos" suena formal. Pero en negativo: "¡No vayamos!" (nunca *"No vamos").',
      fr: '« Let\'s… » en espagnol utilise DEUX structures :\n• (1) **Vamos a + infinitif** — quotidien/informel : ¡Vamos a comer! C\'est la forme par défaut à l\'oral.\n• (2) **Subjonctif nosotros** — formel/emphatique : ¡Comamos! ¡Bailemos! Utilisé en littérature ou pour l\'urgence.\n**Négatif « Ne…pas » EXIGE TOUJOURS le subjonctif :** ¡No comamos eso! On NE PEUT PAS dire *"No vamos a comer" en sens cohortatif.\n**Réfléchi :** on supprime le -s devant -nos et on ajoute un accent : sentemos + nos → ¡Sentémonos!\n**"Vamos" vs. "Vayamos" :** Pour « ir », « vamos » est standard, « vayamos » trop formel. Mais au négatif : « ¡No vayamos! ».',
      de: '„Lass uns…" wird im Spanischen mit ZWEI Strukturen ausgedrückt:\n• (1) **Vamos a + Infinitiv** — Alltag/informell: ¡Vamos a comer! ¡Vamos a bailar! Das ist die Standardform in der gesprochenen Sprache.\n• (2) **Subjuntivo nosotros** — formell/betont: ¡Comamos! ¡Bailemos! Wird in Literatur, Reden oder bei Dringlichkeit verwendet.\n**Negativ „Lass uns nicht…" verlangt IMMER den Subjuntivo:** ¡No comamos eso! ¡No vayamos allí! Man kann NICHT *„No vamos a comer" als Aufforderung verwenden.\n**Reflexiv:** Das -s fällt vor -nos weg, Akzent wird hinzugefügt: sentemos + nos → ¡Sentémonos! (nicht *sentemosnos).\n**„Vamos" vs. „Vayamos":** Bei „ir" ist „vamos" Standard („¡Vamos al cine!"), „vayamos" klingt überformell. Aber im Negativen: „¡No vayamos!" (nie *„No vamos").',
    },
    examples: [
      {
        sentence: '¡Vamos a comer algo! / ¡Comamos algo!',
        translation: { en: 'Let\'s eat something! (informal / formal)', es: '¡Vamos a comer algo! / ¡Comamos algo!', fr: 'Mangeons quelque chose ! (informel / formel)', de: 'Lass uns etwas essen! (informell / formell)' },
      },
      {
        sentence: '¡No perdamos más tiempo!',
        translation: { en: 'Let\'s not waste any more time!', es: '¡No perdamos más tiempo!', fr: 'Ne perdons plus de temps !', de: 'Lass uns keine Zeit mehr verlieren!' },
      },
      {
        sentence: '¡Sentémonos aquí!',
        translation: { en: 'Let\'s sit down here!', es: '¡Sentémonos aquí!', fr: 'Asseyons-nous ici !', de: 'Setzen wir uns hier hin!' },
      },
    ],
  },

  es_b1_13: {
    rule: {
      en: '**"Llevar + time + gerundio"** expresses ongoing duration — the Spanish equivalent of "I\'ve been doing X for Y time."\n• **Llevar + time + gerundio:** "Llevo tres años viviendo aquí" = I\'ve been living here for 3 years.\n• **Llevar + time + sin + infinitivo:** "Llevo dos días sin dormir" = I haven\'t slept for 2 days.\n• **Past:** "Llevaba una hora esperando" = I had been waiting for an hour.\n• **Desde hace + present:** "Estudio español desde hace tres años" = same as "Llevo tres años estudiando."\n• **Desde que + verb:** "Desde que llegué, no he parado" = Since I arrived, I haven\'t stopped.\n**Key for German speakers:** German uses "seit + Präsens" (Ich lerne seit 3 Jahren). Spanish uses "llevar + gerundio" — a completely different structure for the same meaning.',
      es: '**"Llevar + tiempo + gerundio"** expresa duración continua.\n• **Llevar + tiempo + gerundio:** "Llevo tres años viviendo aquí."\n• **Llevar + tiempo + sin + infinitivo:** "Llevo dos días sin dormir."\n• **Pasado:** "Llevaba una hora esperando."\n• **Desde hace + presente:** "Estudio español desde hace tres años" = igual que "Llevo tres años estudiando."\n• **Desde que + verbo:** "Desde que llegué, no he parado."',
      fr: '**"Llevar + temps + gérondif"** exprime la durée en cours — l\'équivalent espagnol de « je fais X depuis Y temps ».\n• **Llevar + temps + gérondif :** "Llevo tres años viviendo aquí" = J\'habite ici depuis 3 ans.\n• **Llevar + temps + sin + infinitif :** "Llevo dos días sin dormir" = Je n\'ai pas dormi depuis 2 jours.\n• **Passé :** "Llevaba una hora esperando" = J\'attendais depuis une heure.\n• **Desde hace + présent :** "Estudio español desde hace tres años."\n• **Desde que + verbe :** "Desde que llegué, no he parado."',
      de: '**„Llevar + Zeit + Gerundio"** drückt eine andauernde Dauer aus — das spanische Äquivalent zu „Ich mache X seit Y."\n• **Llevar + Zeit + Gerundio:** „Llevo tres años viviendo aquí" = Ich lebe seit 3 Jahren hier.\n• **Llevar + Zeit + sin + Infinitiv:** „Llevo dos días sin dormir" = Ich habe seit 2 Tagen nicht geschlafen.\n• **Vergangenheit:** „Llevaba una hora esperando" = Ich wartete seit einer Stunde.\n• **Desde hace + Präsens:** „Estudio español desde hace tres años" = dasselbe wie „Llevo tres años estudiando."\n• **Desde que + Verb:** „Desde que llegué, no he parado" = Seit ich ankam, habe ich nicht aufgehört.\n**Wichtig für Deutsche:** Deutsch nutzt „seit + Präsens" (Ich lerne seit 3 Jahren). Spanisch nutzt „llevar + Gerundio" — komplett andere Struktur für dieselbe Bedeutung.',
    },
    examples: [
      {
        sentence: 'Llevo cinco años trabajando en esta empresa.',
        translation: { en: 'I\'ve been working at this company for five years.', es: 'Llevo cinco años trabajando en esta empresa.', fr: 'Je travaille dans cette entreprise depuis cinq ans.', de: 'Ich arbeite seit fünf Jahren in dieser Firma.' },
      },
      {
        sentence: 'Llevaba dos horas esperando cuando llegaste.',
        translation: { en: 'I had been waiting for two hours when you arrived.', es: 'Llevaba dos horas esperando cuando llegaste.', fr: 'J\'attendais depuis deux heures quand tu es arrivé.', de: 'Ich wartete seit zwei Stunden, als du kamst.' },
      },
      {
        sentence: 'Llevo una semana sin hablar con ella.',
        translation: { en: 'I haven\'t spoken to her for a week.', es: 'Llevo una semana sin hablar con ella.', fr: 'Je n\'ai pas parlé avec elle depuis une semaine.', de: 'Ich habe seit einer Woche nicht mit ihr gesprochen.' },
      },
    ],
  },

  // ─── B2 ───────────────────────────────────────────────────────────────

  es_b2_01: {
    rule: {
      en: 'The imperfect subjunctive (subjuntivo imperfecto) is formed from the 3rd person plural of the indefinido: take the ellos form, drop -ron, add -ra, -ras, -ra, -ramos, -rais, -ran (the -ra form is more common in speech) or -se, -ses, -se, -semos, -seis, -sen (the -se form is more literary). Examples: hablaron → habla- → hablara; tuvieron → tuvie- → tuviera; fueran → fue- → fuera.\nUses:\n• (1) "si" clauses for unreal present/future conditions (Si tuviera dinero, viajaría)\n• (2) wishes about the present (Ojalá estuviera aquí)\n• (3) after past-tense triggers requiring subjunctive (Quería que vinieras)\n• (4) polite softening (Quisiera un café = I\'d like a coffee).\nThe nosotros form always carries an accent: habláramos, tuviéramos.',
      es: 'El subjuntivo imperfecto se forma desde la 3.ª persona plural del indefinido: se toma la forma de ellos, se quita -ron, se añade -ra, -ras, -ra, -ramos, -rais, -ran (la forma -ra es más común en el habla) o -se, -ses, -se, -semos, -seis, -sen (la forma -se es más literaria). Ejemplos: hablaron → habla- → hablara; tuvieron → tuvie- → tuviera; fueron → fue- → fuera.\nUsos:\n• (1) cláusulas "si" para condiciones irreales (Si tuviera dinero, viajaría)\n• (2) deseos sobre el presente (Ojalá estuviera aquí)\n• (3) tras activadores en pasado (Quería que vinieras)\n• (4) atenuación cortés (Quisiera un café).\nLa forma de nosotros siempre lleva tilde: habláramos, tuviéramos.',
      fr: 'Le subjonctif imparfait se forme à partir de la 3e personne pluriel du indefinido : prendre la forme ellos, enlever -ron, ajouter -ra, -ras, -ra, -ramos, -rais, -ran (forme -ra plus courante) ou -se, -ses, -se, -semos, -seis, -sen (forme -se plus littéraire). Exemples : hablaron → hablara ; tuvieron → tuviera ; fueron → fuera.\nEmplois :\n• (1) clauses "si" pour conditions irréelles (Si tuviera dinero, viajaría)\n• (2) souhaits au présent (Ojalá estuviera aquí)\n• (3) après déclencheurs au passé (Quería que vinieras)\n• (4) politesse (Quisiera un café).\nLa forme nosotros porte toujours un accent : habláramos.',
      de: 'Der Subjuntivo Imperfecto wird von der 3. Person Plural des Indefinido abgeleitet: Ellos-Form nehmen, -ron entfernen, -ra, -ras, -ra, -ramos, -rais, -ran anhängen (die -ra-Form ist in der gesprochenen Sprache häufiger) oder -se, -ses, -se, -semos, -seis, -sen (die -se-Form ist literarischer). Beispiele: hablaron → habla- → hablara; tuvieron → tuvie- → tuviera; fueron → fue- → fuera.\nVerwendung:\n• (1) „si"-Sätze für irreale Bedingungen (Si tuviera dinero, viajaría)\n• (2) Wünsche über die Gegenwart (Ojalá estuviera aquí)\n• (3) nach Auslösern in der Vergangenheit (Quería que vinieras)\n• (4) höfliche Abschwächung (Quisiera un café).\nDie Nosotros-Form trägt immer einen Akzent: habláramos, tuviéramos.',
    },
    examples: [
      {
        sentence: 'Si tuviera dinero, viajaría por el mundo.',
        translation: { en: 'If I had money, I would travel the world.', es: 'Si tuviera dinero, viajaría por el mundo.', fr: 'Si j\'avais de l\'argent, je voyagerais autour du monde.', de: 'Wenn ich Geld hätte, würde ich um die Welt reisen.' },
      },
      {
        sentence: 'Quería que me ayudaras con la mudanza.',
        translation: { en: 'I wanted you to help me with the move.', es: 'Quería que me ayudaras con la mudanza.', fr: 'Je voulais que tu m\'aides pour le déménagement.', de: 'Ich wollte, dass du mir beim Umzug hilfst.' },
      },
      {
        sentence: 'Ojalá estuviera de vacaciones.',
        translation: { en: 'I wish I were on vacation.', es: 'Ojalá estuviera de vacaciones.', fr: 'Si seulement j\'étais en vacances.', de: 'Wäre ich doch im Urlaub.' },
      },
    ],
  },

  es_b2_02: {
    rule: {
      en: 'The conditional perfect (condicional compuesto) = habría + past participle. It expresses what WOULD HAVE HAPPENED under different circumstances. Often paired with the pluperfect subjunctive in "si" clauses about the past: "Si hubiera estudiado (pluperfect subj.), habría aprobado (conditional perfect)".\nOther uses:\n• (1) regret about the past (Habría ido, pero estaba enfermo)\n• (2) past probability (Habrían sido las diez = It must have been about ten)\n• (3) reported future in the past (Dijo que habría terminado para las cinco = He said he would have finished by five).\nNote: in colloquial speech, the pluperfect subjunctive can replace the conditional perfect in the result clause: "Si hubiera estudiado, hubiera aprobado" (though this is considered less formal).',
      es: 'El condicional compuesto = habría + participio. Expresa lo que **HABRÍA OCURRIDO** en otras circunstancias. Se combina frecuentemente con el pluscuamperfecto de subjuntivo en cláusulas "si" sobre el pasado: "Si hubiera estudiado, habría aprobado".\nOtros usos:\n• (1) arrepentimiento (Habría ido, pero estaba enfermo)\n• (2) probabilidad en pasado (Habrían sido las diez)\n• (3) futuro reportado en el pasado (Dijo que habría terminado para las cinco).\nNota: en el habla coloquial, el pluscuamperfecto de subjuntivo puede reemplazar al condicional compuesto: "Si hubiera estudiado, hubiera aprobado" (aunque se considera menos formal).',
      fr: 'Le conditionnel passé = habría + participe passé. Il exprime ce qui SE **SERAIT PASS**É dans d\'autres circonstances. Souvent combiné avec le plus-que-parfait du subjonctif dans les clauses "si" au passé : "Si hubiera estudiado, habría aprobado".\nAutres emplois :\n• (1) regret (Habría ido, pero estaba enfermo)\n• (2) probabilité au passé (Habrían sido las diez)\n• (3) futur rapporté au passé. Note : en langue familière, le plus-que-parfait du subjonctif peut remplacer le conditionnel passé : "Si hubiera estudiado, hubiera aprobado".',
      de: 'Das Konditional Perfekt (Condicional Compuesto) = habría + Partizip. Es drückt aus, was unter anderen Umständen **PASSIERT WÄRE**. Wird oft mit dem Subjuntivo Plusquamperfekt in „si"-Sätzen über die Vergangenheit kombiniert: „Si hubiera estudiado, habría aprobado".\nWeitere Verwendungen:\n• (1) Bedauern (Habría ido, pero estaba enfermo)\n• (2) Vermutung über die Vergangenheit (Habrían sido las diez)\n• (3) berichtete Zukunft in der Vergangenheit.\nHinweis: In der Umgangssprache kann der Subjuntivo Plusquamperfekt den Condicional Compuesto ersetzen: „Si hubiera estudiado, hubiera aprobado" (gilt als weniger formal).',
    },
    examples: [
      {
        sentence: 'Habría ido, pero estaba enfermo.',
        translation: { en: 'I would have gone, but I was sick.', es: 'Habría ido, pero estaba enfermo.', fr: 'J\'y serais allé, mais j\'étais malade.', de: 'Ich wäre gegangen, aber ich war krank.' },
      },
      {
        sentence: 'Si hubiera estudiado, habría aprobado.',
        translation: { en: 'If I had studied, I would have passed.', es: 'Si hubiera estudiado, habría aprobado.', fr: 'Si j\'avais étudié, j\'aurais réussi.', de: 'Wenn ich gelernt hätte, hätte ich bestanden.' },
      },
      {
        sentence: 'Dijo que habría terminado para las cinco.',
        translation: { en: 'He said he would have finished by five.', es: 'Dijo que habría terminado para las cinco.', fr: 'Il a dit qu\'il aurait terminé à cinq heures.', de: 'Er sagte, er würde bis fünf fertig sein.' },
      },
    ],
  },

  es_b2_03: {
    rule: {
      en: 'The perfect subjunctive (subjuntivo perfecto) = **HAYA** + past participle (haya, hayas, haya, hayamos, hayáis, hayan + participle). It is used when a subjunctive trigger refers to a completed action — the subordinate action has already happened.\nCompare: "Espero que vengas" (present subj. — the coming hasn\'t happened yet) vs "Espero que hayas venido" (perfect subj. — the coming already happened). Common uses: "Espero que hayas dormido bien" (I hope you slept well), "No creo que hayan llegado" (I don\'t think they\'ve arrived), "Es posible que haya perdido el tren" (It\'s possible he missed the train), "Me alegro de que hayas aprobado" (I\'m glad you passed).',
      es: 'El subjuntivo perfecto = **HAYA** + participio (haya, hayas, haya, hayamos, hayáis, hayan + participio). Se usa cuando un activador del subjuntivo se refiere a una acción completada — la acción subordinada ya ha ocurrido.\nCompara: "Espero que vengas" (subj. presente — todavía no ha venido) vs "Espero que hayas venido" (subj. perfecto — ya vino). Usos comunes: "Espero que hayas dormido bien", "No creo que hayan llegado", "Es posible que haya perdido el tren", "Me alegro de que hayas aprobado".',
      fr: 'Le subjonctif passé = **HAYA** + participe passé (haya, hayas, haya, hayamos, hayáis, hayan + participe). Il s\'utilise quand un déclencheur du subjonctif se réfère à une action accomplie — l\'action subordonnée s\'est déjà produite.\nComparer : "Espero que vengas" (subj. présent — pas encore venu) vs "Espero que hayas venido" (subj. passé — déjà venu). Emplois courants : "Espero que hayas dormido bien", "No creo que hayan llegado", "Es posible que haya perdido el tren".',
      de: 'Der Subjuntivo Perfecto = **HAYA** + Partizip (haya, hayas, haya, hayamos, hayáis, hayan + Partizip). Er wird verwendet, wenn ein Subjuntivo-Auslöser sich auf eine bereits abgeschlossene Handlung bezieht.\nVergleiche: „Espero que vengas" (Subj. Präsens — das Kommen ist noch nicht geschehen) vs „Espero que hayas venido" (Subj. Perfekt — das Kommen ist bereits geschehen). Häufige Verwendungen: „Espero que hayas dormido bien", „No creo que hayan llegado", „Es posible que haya perdido el tren", „Me alegro de que hayas aprobado".',
    },
    examples: [
      {
        sentence: 'Espero que hayas entendido la lección.',
        translation: { en: 'I hope you have understood the lesson.', es: 'Espero que hayas entendido la lección.', fr: 'J\'espère que tu as compris la leçon.', de: 'Ich hoffe, du hast die Lektion verstanden.' },
      },
      {
        sentence: 'Dudo que hayan terminado a tiempo.',
        translation: { en: 'I doubt they have finished on time.', es: 'Dudo que hayan terminado a tiempo.', fr: 'Je doute qu\'ils aient terminé à temps.', de: 'Ich bezweifle, dass sie rechtzeitig fertig geworden sind.' },
      },
      {
        sentence: 'Me alegro de que hayas aprobado el examen.',
        translation: { en: 'I\'m glad you passed the exam.', es: 'Me alegro de que hayas aprobado el examen.', fr: 'Je suis content que tu aies réussi l\'examen.', de: 'Ich freue mich, dass du die Prüfung bestanden hast.' },
      },
    ],
  },

  es_b2_04: {
    rule: {
      en: 'Subjunctive vs Indicative — the mood depends on the main clause.\n**INDICATIVE** (certainty/facts): creo que, es verdad que, es cierto que, es seguro que, es evidente que, está claro que, sé que.\n**SUBJUNCTIVE** (doubt/negation/emotion/wish): no creo que, dudo que, es posible que, es probable que, no es verdad que, no está claro que, no sé si (+ subjunctive when expressing doubt).\nKey pairs: "Creo que viene" vs "No creo que venga"; "Es seguro que es así" vs "No es seguro que sea así"; "Es verdad que trabaja mucho" vs "No es verdad que trabaje tanto". After "el hecho de que" (the fact that), the subjunctive is still used in standard Spanish despite the apparent certainty.',
      es: 'Subjuntivo vs Indicativo — el modo depende de la cláusula principal.\n**INDICATIVO** (certeza/hechos): creo que, es verdad que, es cierto que, es seguro que, es evidente que, sé que.\n**SUBJUNTIVO** (duda/negación/emoción/deseo): no creo que, dudo que, es posible que, es probable que, no es verdad que, no está claro que.\nPares clave: "Creo que viene" vs "No creo que venga"; "Es seguro que es así" vs "No es seguro que sea así". Tras "el hecho de que", se usa subjuntivo en español estándar a pesar de la aparente certeza.',
      fr: 'Subjonctif vs Indicatif — le mode dépend de la proposition principale.\n**INDICATIF** (certitude/faits) : creo que, es verdad que, es cierto que, es seguro que, sé que.\n**SUBJONCTIF** (doute/négation/émotion/souhait) : no creo que, dudo que, es posible que, no es verdad que, no está claro que. Paires clés : "Creo que viene" vs "No creo que venga". Après "el hecho de que" (le fait que), le subjonctif est encore utilisé malgré la certitude apparente.',
      de: 'Subjuntivo vs Indikativ — der Modus hängt vom Hauptsatz ab.\n**INDIKATIV** (Sicherheit/Fakten): creo que, es verdad que, es cierto que, es seguro que, es evidente que, sé que.\n**SUBJUNTIVO** (Zweifel/Verneinung/Emotion/Wunsch): no creo que, dudo que, es posible que, es probable que, no es verdad que, no está claro que.\nSchlüsselpaare: „Creo que viene" vs „No creo que venga"; „Es seguro que es así" vs „No es seguro que sea así". Nach „el hecho de que" (die Tatsache, dass) steht im Standardspanischen trotz der scheinbaren Sicherheit der Subjuntivo.',
    },
    examples: [
      {
        sentence: 'Creo que tiene razón. / No creo que tenga razón.',
        translation: { en: 'I think he\'s right. / I don\'t think he\'s right.', es: 'Creo que tiene razón. / No creo que tenga razón.', fr: 'Je crois qu\'il a raison. / Je ne crois pas qu\'il ait raison.', de: 'Ich glaube, er hat Recht. / Ich glaube nicht, dass er Recht hat.' },
      },
      {
        sentence: 'Es seguro que viene. / Es posible que venga.',
        translation: { en: 'It\'s certain he\'s coming. / It\'s possible he\'ll come.', es: 'Es seguro que viene. / Es posible que venga.', fr: 'Il est sûr qu\'il vient. / Il est possible qu\'il vienne.', de: 'Es ist sicher, dass er kommt. / Es ist möglich, dass er kommt.' },
      },
    ],
  },

  es_b2_05: {
    rule: {
      en: 'Gerund vs Infinitive — two non-finite verb forms with distinct uses.\n**GERUND** (-ando/-iendo): used with estar (Estoy comiendo), seguir (Sigo trabajando), ir (Va mejorando = gradually improving), llevar (Llevo dos horas esperando = I\'ve been waiting for two hours), andar (Anda quejándose = goes around complaining).\n**INFINITIVE**: after prepositions (para comer, sin hablar, al llegar, antes de salir, después de comer), as subject (Fumar es malo), after certain verbs (querer hacer, poder ir, deber estudiar, soler comer).\nKey structure: "al + infinitive" = upon doing (Al llegar a casa, me duché = Upon arriving home, I showered).\nCommon mistake: using gerund after prepositions — Spanish uses infinitive (*para comiendo → para comer).',
      es: 'Gerundio vs Infinitivo — dos formas no personales con usos distintos.\n**GERUNDIO** (-ando/-iendo): con estar (Estoy comiendo), seguir (Sigo trabajando), ir (Va mejorando = mejorando gradualmente), llevar (Llevo dos horas esperando), andar (Anda quejándose).\n**INFINITIVO**: tras preposiciones (para comer, sin hablar, al llegar, antes de salir, después de comer), como sujeto (Fumar es malo), tras ciertos verbos (querer hacer, poder ir, deber estudiar).\nEstructura clave: "al + infinitivo" = al hacer algo (Al llegar a casa, me duché).\nError frecuente: usar gerundio tras preposiciones (*para comiendo → para comer).',
      fr: 'Gérondif vs Infinitif — deux formes non personnelles aux emplois distincts.\n**GÉRONDIF** (-ando/-iendo) : avec estar (Estoy comiendo), seguir (Sigo trabajando), ir (Va mejorando), llevar (Llevo dos horas esperando), andar (Anda quejándose).\n**INFINITIF** : après les prépositions (para comer, sin hablar, al llegar, antes de salir), comme sujet (Fumar es malo), après certains verbes (querer, poder, deber, soler).\nStructure clé : "al + infinitif" = en arrivant (Al llegar a casa, me duché).\nErreur fréquente : utiliser le gérondif après une préposition (*para comiendo → para comer).',
      de: 'Gerundium vs Infinitiv — zwei infinite Verbformen mit unterschiedlichen Verwendungen.\n**GERUNDIUM** (-ando/-iendo): mit estar (Estoy comiendo), seguir (Sigo trabajando), ir (Va mejorando = verbessert sich allmählich), llevar (Llevo dos horas esperando = Ich warte seit zwei Stunden), andar (Anda quejándose = beschwert sich ständig).\n**INFINITIV**: nach Präpositionen (para comer, sin hablar, al llegar, antes de salir, después de comer), als Subjekt (Fumar es malo), nach bestimmten Verben (querer, poder, deber, soler).\nSchlüsselstruktur: „al + Infinitiv" = beim Tun (Al llegar a casa, me duché).\nHäufiger Fehler: Gerundium nach Präpositionen verwenden (*para comiendo → para comer).',
    },
    examples: [
      {
        sentence: 'Sigo estudiando español desde hace tres años.',
        translation: { en: 'I keep studying Spanish for three years now.', es: 'Sigo estudiando español desde hace tres años.', fr: 'Je continue à étudier l\'espagnol depuis trois ans.', de: 'Ich lerne seit drei Jahren weiter Spanisch.' },
      },
      {
        sentence: 'Al llegar a casa, me duché.',
        translation: { en: 'Upon arriving home, I took a shower.', es: 'Al llegar a casa, me duché.', fr: 'En arrivant à la maison, je me suis douché.', de: 'Als ich zu Hause ankam, duschte ich.' },
      },
      {
        sentence: 'Llevo dos horas esperando el autobús.',
        translation: { en: 'I\'ve been waiting for the bus for two hours.', es: 'Llevo dos horas esperando el autobús.', fr: 'Ça fait deux heures que j\'attends le bus.', de: 'Ich warte seit zwei Stunden auf den Bus.' },
      },
    ],
  },

  es_b2_06: {
    rule: {
      en: 'The negative imperative **ALWAYS** uses the subjunctive — there are no exceptions. TÚ: no + present subjunctive 2nd sg. (no hables, no comas, no vayas). **USTED**: no + present subjunctive 3rd sg. (no hable, no coma). **NOSOTROS**: no + present subjunctive 1st pl. (no hablemos). **VOSOTROS**: no + present subjunctive 2nd pl. (no habléis). **USTEDES**: no + present subjunctive 3rd pl. (no hablen).\nObject pronouns go BEFORE the verb in negative commands: ¡No lo hagas! ¡No me digas! ¡No te vayas! (contrast with affirmative: ¡Hazlo! ¡Dime! ¡Vete!).\nReflexive pronouns also go before: ¡No te sientes ahí! This is the opposite of affirmative commands where pronouns attach to the end.',
      es: 'El imperativo negativo **SIEMPRE** usa el subjuntivo — sin excepciones. TÚ: no + subjuntivo presente 2.ª sg. (no hables, no comas, no vayas). **USTED**: no + subj. 3.ª sg. (no hable). **NOSOTROS**: no + subj. 1.ª pl. (no hablemos). **VOSOTROS**: no + subj. 2.ª pl. (no habléis). **USTEDES**: no + subj. 3.ª pl. (no hablen).\nLos pronombres van **ANTES** del verbo en imperativos negativos: ¡No lo hagas! ¡No me digas! ¡No te vayas! (contraste con afirmativo: ¡Hazlo! ¡Dime! ¡Vete!).\nLos reflexivos también van antes: ¡No te sientes ahí!',
      fr: 'L\'impératif négatif utilise **TOUJOURS** le subjonctif — sans exception. TÚ : no + subj. présent 2e sg. (no hables, no comas). **USTED** : no + subj. 3e sg. (no hable). **NOSOTROS** : no + subj. 1re pl. (no hablemos). **VOSOTROS** : no + subj. 2e pl. (no habléis). **USTEDES** : no + subj. 3e pl. (no hablen).\nLes pronoms se placent **AVANT** le verbe dans les ordres négatifs : ¡No lo hagas! ¡No me digas! ¡No te vayas! (contraste avec l\'affirmatif : ¡Hazlo! ¡Dime! ¡Vete!). C\'est l\'opposé de l\'impératif affirmatif.',
      de: 'Der verneinende Imperativ verwendet **IMMER** den Subjuntivo — ohne Ausnahme. TÚ: no + Subjuntivo Präsens 2. Sg. (no hables, no comas, no vayas). **USTED**: no + Subj. 3. Sg. (no hable). **NOSOTROS**: no + Subj. 1. Pl. (no hablemos). **VOSOTROS**: no + Subj. 2. Pl. (no habléis). **USTEDES**: no + Subj. 3. Pl. (no hablen).\nObjektpronomen stehen VOR dem Verb bei negativen Befehlen: ¡No lo hagas! ¡No me digas! ¡No te vayas! (Gegensatz zum bejahenden Imperativ: ¡Hazlo! ¡Dime! ¡Vete!).\nReflexivpronomen stehen ebenfalls davor: ¡No te sientes ahí! Das ist das Gegenteil der bejahenden Befehle.',
    },
    examples: [
      {
        sentence: '¡No hables tan alto!',
        translation: { en: 'Don\'t speak so loud!', es: '¡No hables tan alto!', fr: 'Ne parle pas si fort !', de: 'Sprich nicht so laut!' },
      },
      {
        sentence: '¡No te vayas todavía!',
        translation: { en: 'Don\'t leave yet!', es: '¡No te vayas todavía!', fr: 'Ne pars pas encore !', de: 'Geh noch nicht weg!' },
      },
      {
        sentence: '¡No lo hagas! vs ¡Hazlo!',
        translation: { en: 'Don\'t do it! vs Do it!', es: '¡No lo hagas! vs ¡Hazlo!', fr: 'Ne le fais pas ! vs Fais-le !', de: 'Mach es nicht! vs Mach es!' },
      },
    ],
  },

  es_b2_07: {
    rule: {
      en: 'Many Spanish verbs require a specific preposition that doesn\'t match English — these must be memorized as fixed pairs. Key verb+preposition combos: soñar **CON** (dream of), pensar EN (think about), depender DE (depend on), insistir EN (insist on), ayudar A (help to), empezar A (start to/begin), dejar DE (stop -ing), acabar DE (have just), tratar DE (try to), quedar EN (agree on), fijarse EN (notice), enamorarse DE (fall in love with), acordarse DE (remember), olvidarse DE (forget), alegrarse DE (be happy about), quejarse DE (complain about), preocuparse **POR** (worry about). "Acabar de + infinitive" is special: it means "to have just done" (Acabo de llegar = I\'ve just arrived).\nThese prepositions never change regardless of context.',
      es: 'Muchos verbos españoles requieren una preposición específica que no coincide con el inglés — deben memorizarse como pares fijos. Combinaciones clave: soñar **CON**, pensar EN, depender DE, insistir EN, ayudar A, empezar A, dejar DE, acabar DE, tratar DE, quedar EN, fijarse EN, enamorarse DE, acordarse DE, olvidarse DE, alegrarse DE, quejarse DE, preocuparse **POR**. "Acabar de + infinitivo" es especial: significa "haber hecho algo hace poco" (Acabo de llegar).\nEstas preposiciones nunca cambian independientemente del contexto.',
      fr: 'Beaucoup de verbes espagnols nécessitent une préposition spécifique qui ne correspond pas au français — à mémoriser par paires. Combinaisons clés : soñar **CON** (rêver de), pensar EN (penser à), depender DE (dépendre de), insistir EN (insister sur), ayudar A (aider à), empezar A (commencer à), dejar DE (arrêter de), acabar DE (venir de), tratar DE (essayer de), fijarse EN (remarquer), enamorarse DE (tomber amoureux de), acordarse DE (se souvenir de), olvidarse DE (oublier). "Acabar de + infinitif" = venir de faire (Acabo de llegar = Je viens d\'arriver).',
      de: 'Viele spanische Verben erfordern eine bestimmte Präposition, die nicht mit dem Deutschen übereinstimmt — müssen als feste Paare gelernt werden. Wichtige Verb+Präposition-Kombinationen: soñar **CON** (träumen von), pensar EN (denken an), depender DE (abhängen von), insistir EN (bestehen auf), ayudar A (helfen bei), empezar A (anfangen zu), dejar DE (aufhören zu), acabar DE (gerade getan haben), tratar DE (versuchen zu), fijarse EN (bemerken), enamorarse DE (sich verlieben in), acordarse DE (sich erinnern an), olvidarse DE (vergessen), preocuparse **POR** (sich sorgen um). „Acabar de + Infinitiv" = gerade getan haben (Acabo de llegar = Ich bin gerade angekommen).',
    },
    examples: [
      {
        sentence: 'Sueño con viajar al espacio.',
        translation: { en: 'I dream of traveling to space.', es: 'Sueño con viajar al espacio.', fr: 'Je rêve de voyager dans l\'espace.', de: 'Ich träume davon, ins All zu reisen.' },
      },
      {
        sentence: 'Acabo de llegar a casa.',
        translation: { en: 'I have just arrived home.', es: 'Acabo de llegar a casa.', fr: 'Je viens d\'arriver à la maison.', de: 'Ich bin gerade zu Hause angekommen.' },
      },
      {
        sentence: 'Me enamoré de ella en el primer momento.',
        translation: { en: 'I fell in love with her at first sight.', es: 'Me enamoré de ella en el primer momento.', fr: 'Je suis tombé amoureux d\'elle au premier regard.', de: 'Ich habe mich auf den ersten Blick in sie verliebt.' },
      },
    ],
  },

  es_b2_08: {
    rule: {
      en: 'Spanish has FIVE verbs for "to become" — each for a different type of change:\n• **Hacerse** — career, religion, ideology, social status (voluntary/gradual): "Se hizo abogado."\n• **Ponerse** — temporary emotion or physical state (sudden): "Se puso rojo." "Se puso nervioso."\n• **Volverse** — permanent character/personality change (often involuntary/negative): "Se volvió egoísta." "Se volvió loco."\n• **Convertirse en** — fundamental transformation (+ noun, always with "en"): "Se convirtió en un experto." "El agua se convirtió en hielo."\n• **Llegar a ser** — achievement through effort/time: "Llegó a ser presidente."\n**Common errors:** *"Se hizo enfermo" (WRONG — use ponerse for illness). *"Se puso inteligente" (WRONG — intelligence is permanent → volverse).',
      es: 'Cinco verbos para "convertirse/llegar a ser":\n• **Hacerse** — profesión, religión, ideología (voluntario/gradual): "Se hizo abogado."\n• **Ponerse** — emoción o estado físico temporal (repentino): "Se puso rojo/nervioso."\n• **Volverse** — cambio permanente de carácter (a menudo involuntario/negativo): "Se volvió egoísta/loco."\n• **Convertirse en** — transformación fundamental (+ sustantivo, siempre con "en"): "Se convirtió en experto."\n• **Llegar a ser** — logro por esfuerzo/tiempo: "Llegó a ser presidente."\n**Errores comunes:** *"Se hizo enfermo" (MAL → ponerse). *"Se puso inteligente" (MAL → volverse).',
      fr: 'L\'espagnol a CINQ verbes pour « devenir » :\n• **Hacerse** — carrière, religion, idéologie (volontaire/graduel) : « Se hizo abogado. »\n• **Ponerse** — émotion ou état physique temporaire (soudain) : « Se puso rojo/nervioso. »\n• **Volverse** — changement permanent de caractère (souvent involontaire/négatif) : « Se volvió egoísta/loco. »\n• **Convertirse en** — transformation fondamentale (+ nom, toujours avec « en ») : « Se convirtió en experto. »\n• **Llegar a ser** — réussite par l\'effort : « Llegó a ser presidente. »\n**Erreurs courantes :** *"Se hizo enfermo" (FAUX → ponerse). *"Se puso inteligente" (FAUX → volverse).',
      de: 'Spanisch hat FÜNF Verben für „werden" — jedes für eine andere Art von Veränderung:\n• **Hacerse** — Beruf, Religion, Ideologie (freiwillig/allmählich): „Se hizo abogado" (Er wurde Anwalt).\n• **Ponerse** — vorübergehende Emotion oder körperlicher Zustand (plötzlich): „Se puso rojo" (Er wurde rot). „Se puso nervioso."\n• **Volverse** — dauerhafte Charakter-/Persönlichkeitsveränderung (oft unfreiwillig/negativ): „Se volvió egoísta" (Er wurde egoistisch).\n• **Convertirse en** — grundlegende Transformation (+ Nomen, immer mit „en"): „Se convirtió en un experto." „El agua se convirtió en hielo."\n• **Llegar a ser** — Errungenschaft durch Anstrengung/Zeit: „Llegó a ser presidente" (Er wurde Präsident).\n**Häufige Fehler:** *„Se hizo enfermo" (FALSCH — ponerse für Krankheit). *„Se puso inteligente" (FALSCH — Intelligenz ist permanent → volverse).',
    },
    examples: [
      {
        sentence: 'Se hizo famoso después de su primer libro.',
        translation: { en: 'He became famous after his first book.', es: 'Se hizo famoso después de su primer libro.', fr: 'Il est devenu célèbre après son premier livre.', de: 'Er wurde nach seinem ersten Buch berühmt.' },
      },
      {
        sentence: 'Se puso muy contenta al recibir la noticia.',
        translation: { en: 'She became very happy when she received the news.', es: 'Se puso muy contenta al recibir la noticia.', fr: 'Elle est devenue très heureuse en recevant la nouvelle.', de: 'Sie wurde sehr froh, als sie die Nachricht bekam.' },
      },
      {
        sentence: 'Con los años, se volvió cada vez más desconfiado.',
        translation: { en: 'Over the years, he became more and more distrustful.', es: 'Con los años, se volvió cada vez más desconfiado.', fr: 'Au fil des ans, il est devenu de plus en plus méfiant.', de: 'Im Laufe der Jahre wurde er immer misstrauischer.' },
      },
    ],
  },

  es_b2_09: {
    rule: {
      en: 'The **causative construction** expresses making/letting someone do something:\n• **Hacer + infinitive** (make/cause): "Hizo llorar al niño" = He made the child cry. "Me hizo esperar" = He made me wait.\n• **Mandar + infinitive** (order/have done): "Mandó construir una casa" = He had a house built.\n• **Dejar + infinitive** (allow): "No me deja salir" = She doesn\'t let me go out.\n• **Permitir + infinitive** (formal allow): "No nos permiten entrar" = They don\'t allow us to enter.\n• **Hacerse + infinitive** (have sth done to oneself): "Se hizo cortar el pelo" = She had her hair cut.\n**Pronoun placement:** Pronouns go BEFORE the conjugated verb: "Lo hizo reparar" (He had it repaired), not *"Hizo repararlo."',
      es: 'La **construcción causativa** expresa hacer/dejar que alguien haga algo:\n• **Hacer + infinitivo** (causar/obligar): "Hizo llorar al niño." "Me hizo esperar."\n• **Mandar + infinitivo** (ordenar): "Mandó construir una casa."\n• **Dejar + infinitivo** (permitir): "No me deja salir."\n• **Permitir + infinitivo** (formal): "No nos permiten entrar."\n• **Hacerse + infinitivo** (hacerse hacer algo): "Se hizo cortar el pelo."\n**Pronombres:** van ANTES del verbo conjugado: "Lo hizo reparar" (no *"Hizo repararlo").',
      fr: 'La **construction causative** exprime faire/laisser quelqu\'un faire quelque chose :\n• **Hacer + infinitif** (faire) : « Hizo llorar al niño » = Il a fait pleurer l\'enfant.\n• **Mandar + infinitif** (ordonner) : « Mandó construir una casa. »\n• **Dejar + infinitif** (laisser) : « No me deja salir. »\n• **Permitir + infinitif** (permettre, formel) : « No nos permiten entrar. »\n• **Hacerse + infinitif** (se faire) : « Se hizo cortar el pelo » = Elle s\'est fait couper les cheveux.\n**Pronoms :** avant le verbe conjugué : « Lo hizo reparar » (pas *"Hizo repararlo").',
      de: 'Die **Kausativkonstruktion** drückt aus, jemanden etwas tun zu lassen/zu veranlassen:\n• **Hacer + Infinitiv** (veranlassen/zwingen): „Hizo llorar al niño" = Er brachte das Kind zum Weinen. „Me hizo esperar" = Er ließ mich warten.\n• **Mandar + Infinitiv** (beauftragen): „Mandó construir una casa" = Er ließ ein Haus bauen.\n• **Dejar + Infinitiv** (erlauben): „No me deja salir" = Sie lässt mich nicht raus.\n• **Permitir + Infinitiv** (formell erlauben): „No nos permiten entrar."\n• **Hacerse + Infinitiv** (sich etwas machen lassen): „Se hizo cortar el pelo" = Sie ließ sich die Haare schneiden.\n**Pronomen:** stehen VOR dem konjugierten Verb: „Lo hizo reparar" (nicht *„Hizo repararlo").',
    },
    examples: [
      {
        sentence: 'El profesor nos hizo repetir la frase tres veces.',
        translation: { en: 'The teacher made us repeat the sentence three times.', es: 'El profesor nos hizo repetir la frase tres veces.', fr: 'Le professeur nous a fait répéter la phrase trois fois.', de: 'Der Lehrer ließ uns den Satz dreimal wiederholen.' },
      },
      {
        sentence: 'Se hizo cortar el pelo ayer.',
        translation: { en: 'She had her hair cut yesterday.', es: 'Se hizo cortar el pelo ayer.', fr: 'Elle s\'est fait couper les cheveux hier.', de: 'Sie hat sich gestern die Haare schneiden lassen.' },
      },
      {
        sentence: 'No me dejan entrar sin invitación.',
        translation: { en: 'They don\'t let me enter without an invitation.', es: 'No me dejan entrar sin invitación.', fr: 'Ils ne me laissent pas entrer sans invitation.', de: 'Sie lassen mich nicht ohne Einladung rein.' },
      },
    ],
  },

  es_b2_10: {
    rule: {
      en: 'Participle agreement depends on the auxiliary verb:\n• **Haber + participle** (compound tenses): the participle is ALWAYS invariable — "Ella ha hecho", "Ellas han escrito", never *hecha/*escritas.\n• **Estar + participle** (states/results): the participle agrees in gender and number with the subject — "La puerta está abierta", "Los platos están lavados".\n• **Ser + participle** (passive voice): the participle agrees with the subject — "La carta fue escrita por María", "Los libros fueron publicados".\nKey rule: if you see "haber", don\'t change the ending. If you see "estar" or "ser", match gender and number.',
      es: 'La concordancia del participio depende del verbo auxiliar:\n• **Haber + participio** (tiempos compuestos): el participio es SIEMPRE invariable — "Ella ha hecho", "Ellas han escrito", nunca *hecha/*escritas.\n• **Estar + participio** (estados/resultados): el participio concuerda en género y número con el sujeto — "La puerta está abierta", "Los platos están lavados".\n• **Ser + participio** (voz pasiva): el participio concuerda con el sujeto — "La carta fue escrita por María", "Los libros fueron publicados".\nRegla clave: si ves "haber", no cambies la terminación. Si ves "estar" o "ser", ajusta género y número.',
      fr: 'L\'accord du participe dépend de l\'auxiliaire :\n• **Haber + participe** (temps composés) : le participe est TOUJOURS invariable — "Ella ha hecho", "Ellas han escrito", jamais *hecha/*escritas.\n• **Estar + participe** (états/résultats) : le participe s\'accorde en genre et nombre avec le sujet — "La puerta está abierta", "Los platos están lavados".\n• **Ser + participe** (voix passive) : le participe s\'accorde avec le sujet — "La carta fue escrita", "Los libros fueron publicados".\nRègle clé : avec "haber", pas de changement. Avec "estar" ou "ser", accorder en genre et nombre.',
      de: 'Die Partizip-Kongruenz hängt vom Hilfsverb ab:\n• **Haber + Partizip** (zusammengesetzte Zeiten): das Partizip ist IMMER unveränderlich — "Ella ha hecho", "Ellas han escrito", nie *hecha/*escritas.\n• **Estar + Partizip** (Zustände/Ergebnisse): das Partizip stimmt in Genus und Numerus mit dem Subjekt überein — "La puerta está abierta", "Los platos están lavados".\n• **Ser + Partizip** (Passiv): das Partizip stimmt mit dem Subjekt überein — "La carta fue escrita", "Los libros fueron publicados".\nHauptregel: Bei "haber" nie ändern. Bei "estar" oder "ser" in Genus und Numerus anpassen.',
    },
    examples: [
      {
        sentence: 'Ella ha escrito tres cartas. / Las cartas están escritas.',
        translation: { en: 'She has written three letters. / The letters are written.', es: 'Ella ha escrito tres cartas. / Las cartas están escritas.', fr: 'Elle a écrit trois lettres. / Les lettres sont écrites.', de: 'Sie hat drei Briefe geschrieben. / Die Briefe sind geschrieben.' },
      },
      {
        sentence: 'Hemos hecho la tarea. / La tarea está hecha.',
        translation: { en: 'We have done the homework. / The homework is done.', es: 'Hemos hecho la tarea. / La tarea está hecha.', fr: 'Nous avons fait les devoirs. / Les devoirs sont faits.', de: 'Wir haben die Aufgabe gemacht. / Die Aufgabe ist gemacht.' },
      },
      {
        sentence: 'La casa fue construida en 1950.',
        translation: { en: 'The house was built in 1950.', es: 'La casa fue construida en 1950.', fr: 'La maison a été construite en 1950.', de: 'Das Haus wurde 1950 gebaut.' },
      },
    ],
  },

  // ─── C1 ───────────────────────────────────────────────────────────────

  es_c1_01: {
    rule: {
      en: 'The pluperfect subjunctive (subjuntivo pluscuamperfecto) = hubiera/hubiese + past participle. Formation: the imperfect subjunctive of haber (hubiera, hubieras, hubiera, hubiéramos, hubierais, hubieran — or hubiese forms) + participle.\nUses:\n• (1) unreal "si" clauses about the past: "Si hubiera sabido, no habría venido" (If I had known, I wouldn\'t have come)\n• (2) wishes about the past with ojalá: "Ojalá hubieras estado allí" (I wish you had been there)\n• (3) after past-tense triggers requiring a completed subjunctive: "No creía que hubieran terminado" (I didn\'t think they had finished). This is the "deepest" past tense in Spanish — it refers to something that happened before another past event, within a subjunctive context.',
      es: 'El subjuntivo pluscuamperfecto = hubiera/hubiese + participio. Formación: el imperfecto de subjuntivo de haber (hubiera, hubieras, hubiera, hubiéramos, hubierais, hubieran — o formas con hubiese) + participio.\nUsos:\n• (1) cláusulas "si" irreales sobre el pasado: "Si hubiera sabido, no habría venido"\n• (2) deseos sobre el pasado con ojalá: "Ojalá hubieras estado allí"\n• (3) tras activadores en pasado que requieren una acción subjuntiva completada: "No creía que hubieran terminado". Es el tiempo pasado "más profundo" del español — se refiere a algo que ocurrió antes de otro evento pasado, en contexto de subjuntivo.',
      fr: 'Le subjonctif plus-que-parfait = hubiera/hubiese + participe passé. Formation : l\'imparfait du subjonctif de haber (hubiera, hubieras, hubiera, hubiéramos...) + participe.\nEmplois :\n• (1) clauses "si" irréelles au passé : "Si hubiera sabido, no habría venido"\n• (2) souhaits au passé avec ojalá : "Ojalá hubieras estado allí"\n• (3) après des déclencheurs au passé nécessitant une action accomplie au subjonctif : "No creía que hubieran terminado". C\'est le temps passé le plus « profond » de l\'espagnol.',
      de: 'Der Subjuntivo Pluscuamperfecto = hubiera/hubiese + Partizip. Bildung: Subjuntivo Imperfecto von haber (hubiera, hubieras, hubiera, hubiéramos, hubierais, hubieran — oder Hubiese-Formen) + Partizip.\nVerwendung:\n• (1) irreale „si"-Sätze über die Vergangenheit: „Si hubiera sabido, no habría venido"\n• (2) Wünsche über die Vergangenheit mit ojalá: „Ojalá hubieras estado allí"\n• (3) nach Auslösern in der Vergangenheit, die eine abgeschlossene Subjuntivo-Handlung erfordern: „No creía que hubieran terminado". Dies ist die „tiefste" Vergangenheitszeit im Spanischen — sie bezieht sich auf etwas, das vor einem anderen vergangenen Ereignis geschah, im Subjuntivo-Kontext.',
    },
    examples: [
      {
        sentence: 'Si hubiera sabido, no habría venido.',
        translation: { en: 'If I had known, I wouldn\'t have come.', es: 'Si hubiera sabido, no habría venido.', fr: 'Si j\'avais su, je ne serais pas venu.', de: 'Wenn ich es gewusst hätte, wäre ich nicht gekommen.' },
      },
      {
        sentence: 'Ojalá hubieras estado allí.',
        translation: { en: 'I wish you had been there.', es: 'Ojalá hubieras estado allí.', fr: 'Si seulement tu avais été là.', de: 'Wärst du doch dort gewesen.' },
      },
      {
        sentence: 'No creía que hubieran terminado tan rápido.',
        translation: { en: 'I didn\'t think they had finished so quickly.', es: 'No creía que hubieran terminado tan rápido.', fr: 'Je ne croyais pas qu\'ils avaient terminé si vite.', de: 'Ich glaubte nicht, dass sie so schnell fertig geworden waren.' },
      },
    ],
  },

  es_c1_02: {
    rule: {
      en: 'The future perfect (futuro compuesto) = habré + past participle (habré, habrás, habrá, habremos, habréis, habrán + participle).\nTwo main uses:\n• (1) Actions completed before a future reference point: "Para las ocho habré terminado" (By eight I will have finished), "Cuando llegues, ya habré comido" (When you arrive, I will have already eaten)\n• (2) Speculation/conjecture about the recent past — this is a uniquely Spanish use: "¿Dónde estará? — Habrá ido al supermercado" (Where is he? — He must have gone to the supermarket), "No contesta — se habrá dormido" (He\'s not answering — he must have fallen asleep).\nThe speculative use is very common in spoken Spanish and is equivalent to "must have" or "probably" in English.',
      es: 'El futuro compuesto = habré + participio (habré, habrás, habrá, habremos, habréis, habrán + participio).\nDos usos principales:\n• (1) Acciones completadas antes de un punto futuro: "Para las ocho habré terminado", "Cuando llegues, ya habré comido"\n• (2) Especulación/conjetura sobre el pasado reciente — uso exclusivamente español: "¿Dónde estará? — Habrá ido al supermercado", "No contesta — se habrá dormido".\nEl uso especulativo es muy común en el español hablado y equivale a "must have" o "probably" en inglés.',
      fr: 'Le futur antérieur = habré + participe passé (habré, habrás, habrá, habremos, habréis, habrán + participe).\nDeux emplois principaux :\n• (1) Actions accomplies avant un point futur : "Para las ocho habré terminado", "Cuando llegues, ya habré comido"\n• (2) Spéculation/conjecture sur le passé récent — usage propre à l\'espagnol : "¿Dónde estará? — Habrá ido al supermercado", "No contesta — se habrá dormido". L\'emploi spéculatif est très courant à l\'oral et équivaut à « il a dû » ou « probablement » en français.',
      de: 'Das Futuro Compuesto = habré + Partizip (habré, habrás, habrá, habremos, habréis, habrán + Partizip).\nZwei Hauptverwendungen:\n• (1) Handlungen, die vor einem zukünftigen Zeitpunkt abgeschlossen sind: „Para las ocho habré terminado", „Cuando llegues, ya habré comido"\n• (2) Spekulation/Vermutung über die jüngste Vergangenheit — eine typisch spanische Verwendung: „¿Dónde estará? — Habrá ido al supermercado", „No contesta — se habrá dormido".\nDie spekulative Verwendung ist im gesprochenen Spanisch sehr häufig und entspricht „muss wohl" oder „wahrscheinlich" im Deutschen.',
    },
    examples: [
      {
        sentence: 'Para las ocho habré terminado el trabajo.',
        translation: { en: 'By eight I will have finished the work.', es: 'Para las ocho habré terminado el trabajo.', fr: 'À huit heures j\'aurai terminé le travail.', de: 'Bis acht werde ich die Arbeit fertig haben.' },
      },
      {
        sentence: '¿Dónde estará? — Habrá ido al supermercado.',
        translation: { en: 'Where is he? — He must have gone to the supermarket.', es: '¿Dónde estará? — Habrá ido al supermercado.', fr: 'Où est-il ? — Il a dû aller au supermarché.', de: 'Wo ist er? — Er wird wohl zum Supermarkt gegangen sein.' },
      },
      {
        sentence: 'Cuando llegues, ya me habré ido.',
        translation: { en: 'When you arrive, I will have already left.', es: 'Cuando llegues, ya me habré ido.', fr: 'Quand tu arriveras, je serai déjà parti.', de: 'Wenn du ankommst, werde ich schon weg sein.' },
      },
    ],
  },

  es_c1_03: {
    rule: {
      en: 'Advanced subjunctive triggers — conjunctions and expressions that always or conditionally require the subjunctive:\n**ALWAYS SUBJUNCTIVE**: para que (so that), a menos que / a no ser que (unless), sin que (without), antes de que (before), con tal de que (provided that), en caso de que (in case).\n**SUBJUNCTIVE OR INDICATIVE** depending on meaning: aunque (even if = subj. / although = indic.), cuando/hasta que/en cuanto (future reference = subj. / past/habitual = indic.).\n**ALWAYS SUBJUNCTIVE**: como si (as if) — always with imperfect or pluperfect subjunctive. Key: "aunque + subjunctive" introduces a hypothetical concession (Aunque llueva, saldré = Even if it rains), while "aunque + indicative" acknowledges a fact (Aunque llueve, salgo = Although it\'s raining, I\'m going out).',
      es: 'Activadores avanzados del subjuntivo — conjunciones que siempre o condicionalmente requieren subjuntivo:\n**SIEMPRE SUBJUNTIVO**: para que, a menos que / a no ser que, sin que, antes de que, con tal de que, en caso de que.\n**SUBJUNTIVO O INDICATIVO** según el significado: aunque (hipotético = subj. / hecho = indic.), cuando/hasta que/en cuanto (referencia futura = subj. / pasado/habitual = indic.).\n**SIEMPRE SUBJUNTIVO**: como si — siempre con imperfecto o pluscuamperfecto de subjuntivo.\nClave: "aunque + subjuntivo" = hipótesis (Aunque llueva, saldré), "aunque + indicativo" = hecho (Aunque llueve, salgo).',
      fr: 'Déclencheurs avancés du subjonctif — conjonctions qui requièrent toujours ou parfois le subjonctif :\n**TOUJOURS SUBJONCTIF** : para que (pour que), a menos que (à moins que), sin que (sans que), antes de que (avant que), con tal de que (pourvu que), en caso de que (au cas où).\n**SUBJONCTIF OU INDICATIF** : aunque (même si = subj. / bien que = indic.), cuando/hasta que (futur = subj. / passé = indic.).\n**TOUJOURS SUBJONCTIF** : como si — toujours avec l\'imparfait ou le plus-que-parfait du subjonctif.\nClé : "aunque + subj." = hypothèse, "aunque + indic." = fait.',
      de: 'Fortgeschrittene Subjuntivo-Auslöser — Konjunktionen, die immer oder bedingt den Subjuntivo erfordern:\n**IMMER SUBJUNTIVO**: para que (damit), a menos que / a no ser que (es sei denn), sin que (ohne dass), antes de que (bevor), con tal de que (vorausgesetzt), en caso de que (falls).\n**SUBJUNTIVO ODER INDIKATIV** je nach Bedeutung: aunque (hypothetisch = Subj. / Tatsache = Indik.), cuando/hasta que/en cuanto (Zukunftsbezug = Subj. / Vergangenheit = Indik.).\n**IMMER SUBJUNTIVO**: como si (als ob) — immer mit Imperfekt oder Plusquamperfekt Subjuntivo.\nSchlüssel: „aunque + Subjuntivo" = Hypothese (Aunque llueva, saldré), „aunque + Indikativ" = Tatsache (Aunque llueve, salgo).',
    },
    examples: [
      {
        sentence: 'Aunque llueva, saldré a correr.',
        translation: { en: 'Even if it rains, I\'ll go running.', es: 'Aunque llueva, saldré a correr.', fr: 'Même s\'il pleut, je sortirai courir.', de: 'Selbst wenn es regnet, gehe ich laufen.' },
      },
      {
        sentence: 'Salió sin que nadie lo viera.',
        translation: { en: 'He left without anyone seeing him.', es: 'Salió sin que nadie lo viera.', fr: 'Il est parti sans que personne ne le voie.', de: 'Er ging, ohne dass ihn jemand sah.' },
      },
      {
        sentence: 'Habla como si supiera todo.',
        translation: { en: 'He speaks as if he knew everything.', es: 'Habla como si supiera todo.', fr: 'Il parle comme s\'il savait tout.', de: 'Er spricht, als ob er alles wüsste.' },
      },
    ],
  },

  es_c1_04: {
    rule: {
      en: 'Speed conjugation across all 16 Spanish tenses requires recognizing patterns and applying them instantly. The 16 tenses group into families:\n**INDICATIVE** (8): presente, pretérito indefinido, pretérito imperfecto, pretérito perfecto, pluscuamperfecto, futuro simple, futuro perfecto, condicional simple.\n**SUBJUNCTIVE** (4): presente, imperfecto, perfecto, pluscuamperfecto.\n**IMPERATIVE** (2): afirmativo, negativo.\n**COMPOUND TENSES** (4): all use haber + participle — the only variable is the tense of haber (he/había/habré/habría/haya/hubiera).\nAt C1 level, you should conjugate any regular or irregular verb in any tense without hesitation.\nFocus on the trickiest irregular patterns: stem-changing verbs in subjunctive (sentir → sienta/sintamos), completely irregular indefinido forms (andar → anduve), and double irregularities (decir → dije, dicho, diré, diga).',
      es: 'La conjugación rápida de los 16 tiempos españoles requiere reconocer patrones al instante. Los 16 tiempos se agrupan en familias:\n**INDICATIVO** (8): presente, indefinido, imperfecto, perfecto, pluscuamperfecto, futuro simple, futuro perfecto, condicional.\n**SUBJUNTIVO** (4): presente, imperfecto, perfecto, pluscuamperfecto.\n**IMPERATIVO** (2): afirmativo, negativo.\n**TIEMPOS COMPUESTOS** (4): todos usan haber + participio — solo varía el tiempo de haber.\nEn C1, debes conjugar cualquier verbo en cualquier tiempo sin dudar.\nEnfócate en los patrones irregulares más difíciles: cambio de raíz en subjuntivo (sentir → sienta/sintamos), indefinidos totalmente irregulares (andar → anduve), y dobles irregularidades (decir → dije, dicho, diré, diga).',
      fr: 'La conjugaison rapide des 16 temps espagnols nécessite de reconnaître les schémas instantanément. Les 16 temps se regroupent en familles :\n**INDICATIF** (8), **SUBJONCTIF** (4), **IMPÉRATIF** (2).\n**TEMPS COMPOSÉS** (4) : tous utilisent haber + participe — seul le temps de haber change.\nAu niveau C1, conjuguez n\'importe quel verbe dans n\'importe quel temps sans hésitation.\nConcentrez-vous sur : changement de radical au subjonctif (sentir → sienta/sintamos), indefinido complètement irrégulier (andar → anduve), doubles irrégularités (decir → dije, dicho, diré, diga).',
      de: 'Schnelles Konjugieren aller 16 spanischen Zeiten erfordert sofortiges Mustererkennen. Die 16 Zeiten gruppieren sich in Familien:\n**INDIKATIV** (8): Presente, Indefinido, Imperfecto, Perfecto, Pluscuamperfecto, Futuro Simple, Futuro Perfecto, Condicional.\n**SUBJUNTIVO** (4): Presente, Imperfecto, Perfecto, Pluscuamperfecto.\n**IMPERATIVO** (2): Afirmativo, Negativo.\n**ZUSAMMENGESETZTE ZEITEN** (4): alle verwenden haber + Partizip — nur die Zeit von haber variiert.\nAuf C1-Niveau solltest du jedes Verb in jeder Zeit ohne Zögern konjugieren.\nFokus auf die schwierigsten unregelmäßigen Muster: Stammwechsel im Subjuntivo (sentir → sienta/sintamos), komplett unregelmäßige Indefinido-Formen (andar → anduve), und Doppelunregelmäßigkeiten (decir → dije, dicho, diré, diga).',
    },
    examples: [
      {
        sentence: 'hablar → yo hablé (indefinido), tú hablarías (condicional)',
        translation: { en: 'hablar → I spoke (preterite), you would speak (conditional)', es: 'hablar → yo hablé (indefinido), tú hablarías (condicional)', fr: 'hablar → j\'ai parlé (passé simple), tu parlerais (conditionnel)', de: 'hablar → ich sprach (Indefinido), du würdest sprechen (Konditional)' },
      },
      {
        sentence: 'tener → él hubiera tenido (subj. pluscuamp.)',
        translation: { en: 'tener → he would have had (pluperfect subj.)', es: 'tener → él hubiera tenido (subj. pluscuamp.)', fr: 'tener → il aurait eu (subj. plus-que-parfait)', de: 'tener → er hätte gehabt (Subj. Plusquamperfekt)' },
      },
      {
        sentence: 'decir → diré (futuro), dije (indef.), diga (subj.), dicho (part.)',
        translation: { en: 'decir → I will say, I said, that I say (subj.), said (participle)', es: 'decir → diré (futuro), dije (indef.), diga (subj.), dicho (part.)', fr: 'decir → je dirai, je dis (passé), que je dise, dit (participe)', de: 'decir → ich werde sagen, ich sagte, dass ich sage (Subj.), gesagt (Partizip)' },
      },
    ],
  },

  es_c1_05: {
    rule: {
      en: 'C1 comprehensive review — all tenses, all grammar structures, all exercise types. At this level, the challenge is not individual rules but combining them correctly in complex sentences.\nKey C1 skills:\n• (1) choosing the right past tense in narrative (indefinido vs imperfecto vs perfecto vs pluscuamperfecto)\n• (2) knowing when subjunctive is required vs optional\n• (3) using compound tenses correctly (haber + participle across all moods)\n• (4) correct preposition usage with verbs\n• (5) managing pronoun placement in complex constructions (Se lo había dicho antes de que se fuera).\nFocus on areas where multiple rules interact — this is where advanced learners make errors.',
      es: 'Repaso integral C1 — todos los tiempos, todas las estructuras gramaticales, todos los tipos de ejercicios. A este nivel, el reto no son las reglas individuales sino combinarlas correctamente en oraciones complejas.\nHabilidades clave C1:\n• (1) elegir el tiempo pasado correcto en narrativa\n• (2) saber cuándo el subjuntivo es obligatorio vs opcional\n• (3) usar tiempos compuestos correctamente\n• (4) uso correcto de preposiciones con verbos\n• (5) manejar la posición de pronombres en construcciones complejas.\nEnfócate en áreas donde múltiples reglas interactúan.',
      fr: 'Révision complète C1 — tous les temps, toutes les structures, tous les types d\'exercices. À ce niveau, le défi n\'est pas les règles individuelles mais leur combinaison correcte dans des phrases complexes.\nCompétences clés C1 :\n• (1) choisir le bon temps passé dans un récit\n• (2) savoir quand le subjonctif est obligatoire vs optionnel\n• (3) utiliser les temps composés correctement\n• (4) les prépositions avec les verbes\n• (5) le placement des pronoms dans des constructions complexes.',
      de: 'Umfassende C1-Wiederholung — alle Zeiten, alle Grammatikstrukturen, alle Übungstypen. Auf diesem Niveau liegt die Herausforderung nicht in einzelnen Regeln, sondern in ihrer korrekten Kombination in komplexen Sätzen.\nC1-Schlüsselkompetenzen:\n• (1) die richtige Vergangenheitszeit in Erzählungen wählen\n• (2) wissen, wann der Subjuntivo erforderlich vs optional ist\n• (3) zusammengesetzte Zeiten korrekt verwenden\n• (4) korrekte Präpositionsverwendung bei Verben\n• (5) Pronomenplatzierung in komplexen Konstruktionen beherrschen.\nFokus auf Bereiche, in denen mehrere Regeln zusammenwirken.',
    },
    examples: [
      {
        sentence: 'Si yo supiera la verdad, te la diría.',
        translation: { en: 'If I knew the truth, I would tell you.', es: 'Si yo supiera la verdad, te la diría.', fr: 'Si je savais la vérité, je te la dirais.', de: 'Wenn ich die Wahrheit wüsste, würde ich sie dir sagen.' },
      },
      {
        sentence: 'Ella fue al mercado ayer después de que hubiera terminado de trabajar.',
        translation: { en: 'She went to the market yesterday after she had finished working.', es: 'Ella fue al mercado ayer después de que hubiera terminado de trabajar.', fr: 'Elle est allée au marché hier après avoir fini de travailler.', de: 'Sie ging gestern zum Markt, nachdem sie mit der Arbeit fertig gewesen war.' },
      },
    ],
  },

  es_c1_06: {
    rule: {
      en: 'Discourse connectors (conectores del discurso) organize arguments and show logical relationships between ideas.\n**CONTRAST**: sin embargo / no obstante (however), en cambio (on the other hand), por el contrario (on the contrary), ahora bien (now then), si bien (although).\n**CONSEQUENCE**: por lo tanto / por consiguiente (therefore), de ahí que + subjunctive (hence — always subjunctive!), en consecuencia (as a consequence), así pues (thus).\n**CAUSE**: dado que / puesto que / ya que (since/given that — always indicative).\n**CONCESSION**: a pesar de que (despite the fact that), pese a que (despite), aun así (even so).\n**CONDITION**: siempre y cuando + subjunctive (provided that), a condición de que + subjunctive (on the condition that), por más que + subjunctive (no matter how much).\nNote: "de ahí que" and "siempre y cuando" **ALWAYS** take subjunctive.',
      es: 'Los conectores del discurso organizan argumentos y muestran relaciones lógicas.\n**CONTRASTE**: sin embargo / no obstante, en cambio, por el contrario, ahora bien, si bien.\n**CONSECUENCIA**: por lo tanto / por consiguiente, de ahí que + subjuntivo (¡siempre subjuntivo!), en consecuencia, así pues.\n**CAUSA**: dado que / puesto que / ya que (siempre indicativo).\n**CONCESIÓN**: a pesar de que, pese a que, aun así.\n**CONDICIÓN**: siempre y cuando + subjuntivo, a condición de que + subjuntivo, por más que + subjuntivo.\nNota: "de ahí que" y "siempre y cuando" **SIEMPRE** llevan subjuntivo.',
      fr: 'Les connecteurs du discours organisent les arguments et montrent les relations logiques.\n**CONTRASTE** : sin embargo / no obstante (cependant), en cambio (en revanche), si bien (bien que).\n**CONSÉQUENCE** : por lo tanto (par conséquent), de ahí que + subjonctif (d\'où — toujours subjonctif !), en consecuencia.\n**CAUSE** : dado que / puesto que / ya que (étant donné que — toujours indicatif).\n**CONCESSION** : a pesar de que (malgré le fait que), pese a que.\n**CONDITION** : siempre y cuando + subjonctif (pourvu que), por más que + subjonctif (malgré).\nNote : "de ahí que" et "siempre y cuando" prennent **TOUJOURS** le subjonctif.',
      de: 'Diskursverbinder (Conectores del Discurso) ordnen Argumente und zeigen logische Beziehungen.\n**KONTRAST**: sin embargo / no obstante (jedoch), en cambio (dagegen), por el contrario (im Gegenteil), si bien (obwohl).\n**KONSEQUENZ**: por lo tanto / por consiguiente (daher), de ahí que + Subjuntivo (daher — immer Subjuntivo!), en consecuencia.\n**URSACHE**: dado que / puesto que / ya que (da/weil — immer Indikativ).\n**EINRÄUMUNG**: a pesar de que (trotz der Tatsache), pese a que, aun así (selbst so).\n**BEDINGUNG**: siempre y cuando + Subjuntivo (vorausgesetzt), a condición de que + Subjuntivo, por más que + Subjuntivo (egal wie sehr).\nBeachte: „de ahí que" und „siempre y cuando" erfordern **IMMER** den Subjuntivo.',
    },
    examples: [
      {
        sentence: 'Estudio mucho; sin embargo, no apruebo.',
        translation: { en: 'I study a lot; however, I don\'t pass.', es: 'Estudio mucho; sin embargo, no apruebo.', fr: 'J\'étudie beaucoup ; cependant, je ne réussis pas.', de: 'Ich lerne viel; trotzdem bestehe ich nicht.' },
      },
      {
        sentence: 'No vino, de ahí que no sepa nada.',
        translation: { en: 'He didn\'t come, hence he doesn\'t know anything.', es: 'No vino, de ahí que no sepa nada.', fr: 'Il n\'est pas venu, d\'où le fait qu\'il ne sache rien.', de: 'Er kam nicht, daher weiß er nichts.' },
      },
      {
        sentence: 'Te ayudaré siempre y cuando me lo pidas.',
        translation: { en: 'I\'ll help you provided you ask me.', es: 'Te ayudaré siempre y cuando me lo pidas.', fr: 'Je t\'aiderai pourvu que tu me le demandes.', de: 'Ich helfe dir, vorausgesetzt du bittest mich.' },
      },
    ],
  },

  // ─── C2 ───────────────────────────────────────────────────────────────

  es_c2_01: {
    rule: {
      en: 'Verbal periphrases (perífrasis verbales) combine a conjugated verb with an infinitive, gerund, or participle to express nuances that simple tenses cannot.\n**INFINITIVE** periphrases: ir a + inf. (going to), acabar de + inf. (just did), volver a + inf. (do again), ponerse a + inf. (start suddenly), echarse a + inf. (burst into — llorar/reír), dejar de + inf. (stop), tener que + inf. (have to), deber + inf. (should/must), haber de + inf. (supposed to).\n**GERUND** periphrases: estar + ger. (progressive), seguir/continuar + ger. (keep on), ir + ger. (gradually), llevar + ger. (duration — Llevo dos horas estudiando), andar + ger. (repeated/aimless — Anda quejándose), venir + ger. (accumulation — Vengo diciéndolo desde hace meses).\n**PARTICIPLE** periphrases: tener + part. (resultant state — Tengo escritas tres cartas = I have three letters written), llevar + part. (accumulated result — Llevo leídos cinco capítulos).\nThe participle agrees in gender and number with the object in these constructions.',
      es: 'Las perífrasis verbales combinan un verbo conjugado con infinitivo, gerundio o participio para expresar matices que los tiempos simples no pueden.\n**INFINITIVAS**: ir a + inf., acabar de + inf., volver a + inf., ponerse a + inf. (empezar de repente), echarse a + inf. (llorar/reír), dejar de + inf., tener que + inf., deber + inf., haber de + inf.\n**GERUNDIVAS**: estar + ger., seguir + ger., ir + ger. (gradual), llevar + ger. (duración — Llevo dos horas estudiando), andar + ger. (repetido — Anda quejándose), venir + ger. (acumulación — Vengo diciéndolo).\n**PARTICIPIALES**: tener + part. (estado resultante — Tengo escritas tres cartas), llevar + part. (resultado acumulado — Llevo leídos cinco capítulos).\nEl participio concuerda en género y número con el objeto.',
      fr: 'Les périphrases verbales combinent un verbe conjugué avec un infinitif, gérondif ou participe pour exprimer des nuances impossibles avec les temps simples.\n**INFINITIVES** : ir a + inf. (aller faire), acabar de + inf. (venir de), volver a + inf. (refaire), ponerse a + inf. (se mettre à), echarse a + inf. (éclater en larmes/rire), dejar de + inf. (arrêter), tener que + inf. (devoir).\n**GÉRONDIVES** : estar + gér. (progressif), seguir + gér. (continuer), ir + gér. (graduel), llevar + gér. (durée), andar + gér. (répété), venir + gér. (accumulation). **PARTICIPIALES** : tener + part. (état résultant — Tengo escritas tres cartas), llevar + part. (résultat accumulé). Le participe s\'accorde en genre et nombre avec l\'objet.',
      de: 'Verbalperiphrasen (Perífrasis Verbales) kombinieren ein konjugiertes Verb mit Infinitiv, Gerundium oder Partizip, um Nuancen auszudrücken, die einfache Zeiten nicht können.\n**INFINITIV**-Periphrasen: ir a + Inf. (werden), acabar de + Inf. (gerade getan), volver a + Inf. (nochmal tun), ponerse a + Inf. (plötzlich anfangen), echarse a + Inf. (in ... ausbrechen — llorar/reír), dejar de + Inf. (aufhören), tener que + Inf. (müssen), deber + Inf. (sollen).\n**GERUNDIUM**-Periphrasen: estar + Ger. (Verlaufsform), seguir + Ger. (weitermachen), ir + Ger. (allmählich), llevar + Ger. (Dauer — Llevo dos horas estudiando), andar + Ger. (wiederholt — Anda quejándose), venir + Ger. (Anhäufung).\n**PARTIZIP**-Periphrasen: tener + Part. (Ergebniszustand — Tengo escritas tres cartas), llevar + Part. (angesammeltes Ergebnis).\nDas Partizip stimmt in Geschlecht und Zahl mit dem Objekt überein.',
    },
    examples: [
      {
        sentence: 'Llevo dos horas estudiando y tengo escritas tres páginas.',
        translation: { en: 'I\'ve been studying for two hours and have three pages written.', es: 'Llevo dos horas estudiando y tengo escritas tres páginas.', fr: 'Ça fait deux heures que j\'étudie et j\'ai écrit trois pages.', de: 'Ich lerne seit zwei Stunden und habe drei Seiten geschrieben.' },
      },
      {
        sentence: 'La situación va mejorando poco a poco.',
        translation: { en: 'The situation is gradually improving.', es: 'La situación va mejorando poco a poco.', fr: 'La situation s\'améliore peu à peu.', de: 'Die Situation verbessert sich allmählich.' },
      },
      {
        sentence: 'Vengo diciéndolo desde hace meses: hay que cambiar de estrategia.',
        translation: { en: 'I\'ve been saying it for months: we need to change strategy.', es: 'Vengo diciéndolo desde hace meses: hay que cambiar de estrategia.', fr: 'Je le dis depuis des mois : il faut changer de stratégie.', de: 'Ich sage es seit Monaten: Wir müssen die Strategie ändern.' },
      },
    ],
  },

  es_c2_02: {
    rule: {
      en: '"SE" has at least 6 distinct grammatical functions — distinguishing them requires understanding the sentence structure:\n• (1) **REFLEXIVE**: the subject acts on itself (Ella se lava = She washes herself)\n• (2) **RECIPROCAL**: subjects act on each other, always plural (Se quieren = They love each other)\n• (3) **IMPERSONAL**: no specific subject, 3rd singular (Se dice que... = It is said that..., En España se cena tarde = In Spain people dine late)\n• (4) **PASSIVE** SE: the object becomes the grammatical subject, verb agrees (Se venden pisos = Apartments are sold, Se rompió el vaso = The glass broke)\n• (5) **DATIVE OF INTEREST** (se involuntario): expresses accidental/unintentional events affecting someone (Se me cayó el vaso = The glass fell on me / I dropped the glass accidentally, Se nos olvidó = We forgot)\n• (6) **PRONOUN CHANGE**: le/les → se before lo/la/los/las (Se lo dije = I told it to him/her).\nTo distinguish: impersonal SE = always singular verb + no grammatical subject; passive SE = verb agrees with the noun; dative SE = includes me/te/le/nos/os/les.',
      es: '"SE" tiene al menos 6 funciones gramaticales distintas:\n• (1) **REFLEXIVO**: el sujeto actúa sobre sí mismo (Ella se lava)\n• (2) **RECÍPROCO**: sujetos actúan entre sí, siempre plural (Se quieren)\n• (3) **IMPERSONAL**: sin sujeto específico, 3.ª singular (Se dice que..., En España se cena tarde)\n• (4) SE **PASIVO**: el objeto se convierte en sujeto gramatical, el verbo concuerda (Se venden pisos, Se rompió el vaso)\n• (5) **DATIVO ÉTICO** (se involuntario): expresa eventos accidentales que afectan a alguien (Se me cayó el vaso, Se nos olvidó)\n• (6) **CAMBIO PRONOMINAL**: le/les → se antes de lo/la/los/las (Se lo dije).\nPara distinguir: SE impersonal = verbo siempre singular + sin sujeto; SE pasivo = verbo concuerda con el sustantivo; SE dativo = incluye me/te/le/nos.',
      fr: '"SE" a au moins 6 fonctions grammaticales distinctes :\n• (1) **RÉFLÉCHI** : le sujet agit sur lui-même (Ella se lava)\n• (2) **RÉCIPROQUE** : sujets agissent l\'un sur l\'autre (Se quieren)\n• (3) **IMPERSONNEL** : pas de sujet spécifique, 3e sg. (Se dice que...)\n• (4) SE **PASSIF** : l\'objet devient sujet, le verbe s\'accorde (Se venden pisos)\n• (5) **DATIF ÉTHIQUE** (se involuntario) : événements accidentels (Se me cayó el vaso)\n• (6) **CHANGEMENT PRONOMINAL** : le/les → se devant lo/la (Se lo dije).\nPour distinguer : SE impersonnel = verbe toujours singulier ; SE passif = verbe s\'accorde ; SE datif = inclut me/te/le/nos.',
      de: '„SE" hat mindestens 6 verschiedene grammatische Funktionen:\n• (1) **REFLEXIV**: das Subjekt handelt an sich selbst (Ella se lava = Sie wäscht sich)\n• (2) **REZIPROK**: Subjekte handeln aneinander, immer Plural (Se quieren = Sie lieben sich)\n• (3) **UNPERSÖNLICH**: kein bestimmtes Subjekt, 3. Sg. (Se dice que... = Man sagt, dass...)\n• (4) **PASSIV**-SE: das Objekt wird zum grammatischen Subjekt, Verb stimmt überein (Se venden pisos = Wohnungen werden verkauft)\n• (5) **DATIVUS ETHICUS** (se involuntario): drückt versehentliche Ereignisse aus (Se me cayó el vaso = Mir ist das Glas runtergefallen)\n• (6) **PRONOMEN-WECHSEL**: le/les → se vor lo/la/los/las (Se lo dije).\nUnterscheidung: unpersönliches SE = Verb immer Singular; passives SE = Verb stimmt mit Nomen überein; Dativ-SE = enthält me/te/le/nos.',
    },
    examples: [
      {
        sentence: 'Se habla español aquí. (impersonal)',
        translation: { en: 'Spanish is spoken here.', es: 'Se habla español aquí.', fr: 'On parle espagnol ici.', de: 'Hier spricht man Spanisch.' },
      },
      {
        sentence: 'Se me cayó el vaso. (dativo ético)',
        translation: { en: 'I accidentally dropped the glass.', es: 'Se me cayó el vaso.', fr: 'Le verre m\'a échappé.', de: 'Mir ist das Glas runtergefallen.' },
      },
      {
        sentence: 'Se venden pisos. (pasiva refleja)',
        translation: { en: 'Apartments for sale.', es: 'Se venden pisos.', fr: 'Appartements à vendre.', de: 'Wohnungen zu verkaufen.' },
      },
    ],
  },

  es_c2_03: {
    rule: {
      en: 'Mixed conditionals cross time frames — the "si" clause and the result clause refer to different times. **TYPE 1** — Past condition → Present result: "Si hubiera estudiado más (pluperfect subj. — past), ahora sabría la respuesta (conditional — present)." The past action (not studying) has present consequences (not knowing). **TYPE 2** — Present condition → Past result: "Si fuera más organizado (imperfect subj. — present), no habría perdido las llaves (conditional perfect — past)." A permanent personality trait (present) would have prevented a past event. **TYPE 3** — Past condition → Past result (standard 3rd conditional): "Si hubiera llovido, habría cancelado." These are harder than standard conditionals because you must judge which time frame each clause belongs to.\nCommon mistake: using the same tense in both clauses when they refer to different times.',
      es: 'Las condicionales mixtas cruzan marcos temporales — la cláusula "si" y el resultado se refieren a tiempos distintos. **TIPO 1** — Condición pasada → Resultado presente: "Si hubiera estudiado más (subj. pluscuamp.), ahora sabría la respuesta (condicional)." La acción pasada tiene consecuencias presentes. **TIPO 2** — Condición presente → Resultado pasado: "Si fuera más organizado (subj. imperfecto), no habría perdido las llaves (condicional compuesto)." Un rasgo permanente habría prevenido un evento pasado. **TIPO 3** — Estándar: "Si hubiera llovido, habría cancelado." Son más difíciles que las condicionales estándar porque debes juzgar a qué tiempo pertenece cada cláusula.\nError frecuente: usar el mismo tiempo en ambas cláusulas cuando se refieren a tiempos distintos.',
      fr: 'Les conditionnels mixtes croisent les cadres temporels — la clause "si" et le résultat se réfèrent à des temps différents. **TYPE 1** — Condition passée → Résultat présent : "Si hubiera estudiado más (subj. plus-que-parfait — passé), ahora sabría (conditionnel — présent)." **TYPE 2** — Condition présente → Résultat passé : "Si fuera más organizado (subj. imparfait — présent), no habría perdido las llaves (conditionnel passé — passé)." **TYPE 3** — Standard : "Si hubiera llovido, habría cancelado." Plus difficiles que les conditionnels standard car il faut juger le cadre temporel de chaque clause.',
      de: 'Gemischte Konditionale kreuzen Zeitebenen — der „si"-Satz und der Ergebnissatz beziehen sich auf verschiedene Zeiten. **TYP 1** — Vergangene Bedingung → Gegenwärtiges Ergebnis: „Si hubiera estudiado más (Subj. Plusquamperfekt — Vergangenheit), ahora sabría la respuesta (Konditional — Gegenwart)." Die vergangene Handlung hat gegenwärtige Konsequenzen. **TYP 2** — Gegenwärtige Bedingung → Vergangenes Ergebnis: „Si fuera más organizado (Subj. Imperfekt — Gegenwart), no habría perdido las llaves (Konditional Perfekt — Vergangenheit)." Ein dauerhaftes Persönlichkeitsmerkmal hätte ein vergangenes Ereignis verhindert.\nSchwieriger als Standard-Konditionale, weil man beurteilen muss, zu welcher Zeitebene jede Klausel gehört.',
    },
    examples: [
      {
        sentence: 'Si hubiera dormido más, no estaría tan cansado ahora.',
        translation: { en: 'If I had slept more (past), I wouldn\'t be so tired now (present).', es: 'Si hubiera dormido más (pasado), no estaría tan cansado ahora (presente).', fr: 'Si j\'avais dormi plus (passé), je ne serais pas si fatigué maintenant (présent).', de: 'Wenn ich mehr geschlafen hätte (Vergangenheit), wäre ich jetzt nicht so müde (Gegenwart).' },
      },
      {
        sentence: 'Si fuera más organizado, no habría perdido las llaves.',
        translation: { en: 'If I were more organized (present), I wouldn\'t have lost the keys (past).', es: 'Si fuera más organizado (presente), no habría perdido las llaves (pasado).', fr: 'Si j\'étais plus organisé (présent), je n\'aurais pas perdu les clés (passé).', de: 'Wenn ich organisierter wäre (Gegenwart), hätte ich die Schlüssel nicht verloren (Vergangenheit).' },
      },
    ],
  },

  es_c2_04: {
    rule: {
      en: 'Reported speech (estilo indirecto) shifts tenses, pronouns, and time/place markers when the reporting verb is in the past.\n**TENSE SHIFTS**: present → imperfect (dice "estoy" → dijo que estaba), indefinido → pluperfect (dice "fui" → dijo que había ido), future → conditional (dice "iré" → dijo que iría), present perfect → pluperfect (dice "he comido" → dijo que había comido), imperative → imperfect subjunctive (dice "ven" → dijo que fuera/viniera).\n**TIME/PLACE MARKERS**: hoy → ese día/aquel día, ayer → el día anterior, mañana → al día siguiente, aquí → allí, este → ese/aquel, ahora → entonces.\nWhen the reporting verb is in the present (dice que...), NO tense shift occurs.\nVerbs for reporting: decir que (say), preguntar si/qué (ask if/what), pedir que + subjunctive (ask/request), ordenar que + subjunctive (order), explicar que (explain), comentar que (comment), sugerir que + subjunctive (suggest).',
      es: 'El estilo indirecto cambia tiempos, pronombres y marcadores de tiempo/lugar cuando el verbo introductor está en pasado. **CAMBIOS DE TIEMPO**: presente → imperfecto (dice "estoy" → dijo que estaba), indefinido → pluscuamperfecto, futuro → condicional, perfecto → pluscuamperfecto, imperativo → subjuntivo imperfecto (dice "ven" → dijo que fuera).\n**MARCADORES**: hoy → ese día, ayer → el día anterior, mañana → al día siguiente, aquí → allí, este → ese/aquel, ahora → entonces.\nCon verbo introductor en presente (dice que...), NO hay cambio de tiempo.\nVerbos introductores: decir que, preguntar si/qué, pedir que + subjuntivo, ordenar que + subjuntivo, explicar que, sugerir que + subjuntivo.',
      fr: 'Le discours indirect modifie les temps, les pronoms et les marqueurs temporels/spatiaux quand le verbe introducteur est au passé. **CHANGEMENTS DE TEMPS** : présent → imparfait, indefinido → plus-que-parfait, futur → conditionnel, parfait → plus-que-parfait, impératif → subjonctif imparfait.\n**MARQUEURS** : hoy → ese día, ayer → el día anterior, mañana → al día siguiente, aquí → allí.\nAvec un verbe introducteur au présent, PAS de changement.\nVerbes introducteurs : decir que, preguntar si, pedir que + subjonctif, ordenar que + subjonctif.',
      de: 'Indirekte Rede (Estilo Indirecto) verschiebt Zeiten, Pronomen und Zeit-/Ortsangaben, wenn das einleitende Verb in der Vergangenheit steht.\n**ZEITVERSCHIEBUNGEN**: Präsens → Imperfekt (dice „estoy" → dijo que estaba), Indefinido → Plusquamperfekt, Futur → Konditional, Perfekt → Plusquamperfekt, Imperativ → Subjuntivo Imperfekt (dice „ven" → dijo que fuera).\n**MARKER**: hoy → ese día, ayer → el día anterior, mañana → al día siguiente, aquí → allí, este → ese/aquel, ahora → entonces.\nBei einleitendem Verb im Präsens (dice que...) **KEINE** Zeitverschiebung.\nEinleitende Verben: decir que, preguntar si/qué, pedir que + Subjuntivo, ordenar que + Subjuntivo, explicar que, sugerir que + Subjuntivo.',
    },
    examples: [
      {
        sentence: '"Estoy cansado." → Dijo que estaba cansado.',
        translation: { en: '"I am tired." → He said he was tired.', es: '"Estoy cansado." → Dijo que estaba cansado.', fr: '« Je suis fatigué. » → Il a dit qu\'il était fatigué.', de: '„Ich bin müde." → Er sagte, er sei müde.' },
      },
      {
        sentence: '"Ven mañana." → Me pidió que fuera al día siguiente.',
        translation: { en: '"Come tomorrow." → He asked me to go the next day.', es: '"Ven mañana." → Me pidió que fuera al día siguiente.', fr: '« Viens demain. » → Il m\'a demandé d\'y aller le lendemain.', de: '„Komm morgen." → Er bat mich, am nächsten Tag zu kommen.' },
      },
      {
        sentence: '"¿Has comido?" → Me preguntó si había comido.',
        translation: { en: '"Have you eaten?" → He asked me if I had eaten.', es: '"¿Has comido?" → Me preguntó si había comido.', fr: '« As-tu mangé ? » → Il m\'a demandé si j\'avais mangé.', de: '„Hast du gegessen?" → Er fragte mich, ob ich gegessen hatte.' },
      },
    ],
  },

  es_c2_05: {
    rule: {
      en: 'Formal/academic register uses specific structures that distinguish it from everyday speech:\n• (1) **PASSIVE VOICE**: "La ley fue aprobada por el parlamento" (not "El parlamento aprobó la ley")\n• (2) **IMPERSONAL CONSTRUCTIONS**: "Se considera que...", "Cabe señalar que...", "Es preciso destacar que...", "Conviene mencionar que..."\n• (3) **ACADEMIC CONNECTORS**: no obstante (however), por consiguiente (consequently), en virtud de (by virtue of), con arreglo a (in accordance with), en lo que respecta a (with regard to), a este respecto (in this regard)\n• (4) **NOMINAL STYLE**: prefer nouns over verbs — "La implementación del proyecto" instead of "Implementar el proyecto"\n• (5) **SUBJUNCTIVE** in formal softening: "Convendría que revisara el informe" (It would be advisable for you to review the report)\n• (6) **FUTURE SUBJUNCTIVE** (archaic, legal): "El que contraviniere esta norma..." — nearly extinct in speech but alive in legal/constitutional texts.',
      es: 'El registro formal/académico usa estructuras específicas:\n• (1) **VOZ PASIVA**: "La ley fue aprobada por el parlamento"\n• (2) **CONSTRUCCIONES IMPERSONALES**: "Se considera que...", "Cabe señalar que...", "Es preciso destacar que...", "Conviene mencionar que..."\n• (3) **CONECTORES ACADÉMICOS**: no obstante, por consiguiente, en virtud de, con arreglo a, en lo que respecta a, a este respecto\n• (4) **ESTILO NOMINAL**: preferir sustantivos — "La implementación del proyecto" en vez de "Implementar el proyecto"\n• (5) **SUBJUNTIVO** atenuante formal: "Convendría que revisara el informe"\n• (6) **FUTURO DE SUBJUNTIVO** (arcaico, jurídico): "El que contraviniere esta norma..." — casi extinto en el habla pero vivo en textos legales/constitucionales.',
      fr: 'Le registre formel/académique utilise des structures spécifiques :\n• (1) **VOIX PASSIVE** : "La ley fue aprobada por el parlamento"\n• (2) **CONSTRUCTIONS IMPERSONNELLES** : "Se considera que...", "Cabe señalar que...", "Es preciso destacar que..."\n• (3) **CONNECTEURS ACADÉMIQUES** : no obstante, por consiguiente, en virtud de, con arreglo a, en lo que respecta a\n• (4) **STYLE NOMINAL** : préférer les noms — "La implementación" au lieu de "Implementar"\n• (5) **SUBJONCTIF** d\'atténuation formelle : "Convendría que revisara el informe"\n• (6) **FUTUR DU SUBJONCTIF** (archaïque, juridique) : "El que contraviniere..." — presque disparu à l\'oral mais vivant dans les textes juridiques.',
      de: 'Formelles/akademisches Register verwendet spezifische Strukturen:\n• (1) **PASSIV**: „La ley fue aprobada por el parlamento"\n• (2) **UNPERSÖNLICHE KONSTRUKTIONEN**: „Se considera que...", „Cabe señalar que...", „Es preciso destacar que...", „Conviene mencionar que..."\n• (3) **AKADEMISCHE KONNEKTOREN**: no obstante, por consiguiente, en virtud de, con arreglo a, en lo que respecta a, a este respecto\n• (4) **NOMINALSTIL**: Nomen gegenüber Verben bevorzugen — „La implementación del proyecto" statt „Implementar el proyecto"\n• (5) **SUBJUNTIVO** zur formellen Abschwächung: „Convendría que revisara el informe"\n• (6) **FUTURO DE SUBJUNTIVO** (archaisch, juristisch): „El que contraviniere esta norma..." — in der gesprochenen Sprache fast ausgestorben, aber in juristischen Texten lebendig.',
    },
    examples: [
      {
        sentence: 'La propuesta fue aprobada por unanimidad.',
        translation: { en: 'The proposal was approved unanimously.', es: 'La propuesta fue aprobada por unanimidad.', fr: 'La proposition a été approuvée à l\'unanimité.', de: 'Der Vorschlag wurde einstimmig genehmigt.' },
      },
      {
        sentence: 'No obstante, cabe señalar que los resultados son preliminares.',
        translation: { en: 'Nevertheless, it should be noted that the results are preliminary.', es: 'No obstante, cabe señalar que los resultados son preliminares.', fr: 'Néanmoins, il convient de noter que les résultats sont préliminaires.', de: 'Dennoch ist anzumerken, dass die Ergebnisse vorläufig sind.' },
      },
      {
        sentence: 'En lo que respecta a la financiación, se propone un aumento del 5%.',
        translation: { en: 'With regard to funding, a 5% increase is proposed.', es: 'En lo que respecta a la financiación, se propone un aumento del 5%.', fr: 'En ce qui concerne le financement, une augmentation de 5% est proposée.', de: 'Was die Finanzierung betrifft, wird eine Erhöhung um 5% vorgeschlagen.' },
      },
    ],
  },

  es_c2_06: {
    rule: {
      en: 'The subjunctive in relative clauses, after superlatives, and in concessive structures — three advanced contexts:\n• (1) **RELATIVE CLAUSES** for unknown/hypothetical referents: "Busco un hotel que tenga piscina" (subjunctive — I don\'t know if such a hotel exists) vs "Conozco un hotel que tiene piscina" (indicative — I know it exists).\nThe key: indefinite/unknown antecedent = subjunctive, definite/known = indicative\n• (2) **AFTER SUPERLATIVES** and expressions with "único/primero/último": "Es la mejor película que haya visto nunca" (subjunctive — sets a maximum/minimum boundary)\n• (3) **CONCESSIVE DUPLICATIONS**: "Sea lo que sea" (whatever it may be), "Diga lo que diga" (whatever he says), "Pase lo que pase" (whatever happens), "Cueste lo que cueste" (whatever it costs), "Venga quien venga" (whoever comes). These always use present subjunctive and express total indifference to the outcome.',
      es: 'El subjuntivo en cláusulas relativas, tras superlativos y en estructuras concesivas — tres contextos avanzados:\n• (1) **RELATIVAS** con referente desconocido/hipotético: "Busco un hotel que tenga piscina" (subjuntivo — no sé si existe) vs "Conozco un hotel que tiene piscina" (indicativo — sé que existe).\nClave: antecedente indefinido = subjuntivo, definido = indicativo\n• (2) **TRAS SUPERLATIVOS** y con único/primero/último: "Es la mejor película que haya visto nunca"\n• (3) **CONCESIVAS DUPLICADAS**: "Sea lo que sea", "Diga lo que diga", "Pase lo que pase", "Cueste lo que cueste", "Venga quien venga". Siempre usan subjuntivo presente y expresan indiferencia total ante el resultado.',
      fr: 'Le subjonctif dans les relatives, après les superlatifs et dans les structures concessives :\n• (1) **RELATIVES** avec référent inconnu/hypothétique : "Busco un hotel que tenga piscina" (subjonctif — je ne sais pas s\'il existe) vs "Conozco un hotel que tiene piscina" (indicatif — je sais qu\'il existe)\n• (2) **APRÈS SUPERLATIFS** : "Es la mejor película que haya visto nunca"\n• (3) **CONCESSIVES DUPLIQUÉES** : "Sea lo que sea" (quoi que ce soit), "Diga lo que diga", "Pase lo que pase", "Cueste lo que cueste". Toujours au subjonctif présent, expriment l\'indifférence totale.',
      de: 'Subjuntivo in Relativsätzen, nach Superlativen und in konzessiven Strukturen — drei fortgeschrittene Kontexte:\n• (1) **RELATIVSÄTZE** mit unbekanntem/hypothetischem Referenten: „Busco un hotel que tenga piscina" (Subjuntivo — ich weiß nicht, ob es existiert) vs „Conozco un hotel que tiene piscina" (Indikativ — ich weiß, dass es existiert).\nSchlüssel: unbestimmter Antezedent = Subjuntivo, bestimmter = Indikativ\n• (2) NACH **SUPERLATIVEN** und mit único/primero/último: „Es la mejor película que haya visto nunca"\n• (3) **KONZESSIVE DOPPELUNGEN**: „Sea lo que sea" (was auch immer), „Diga lo que diga" (was auch immer er sagt), „Pase lo que pase" (was auch immer passiert), „Cueste lo que cueste" (koste es, was es wolle). Immer mit Subjuntivo Präsens, drücken völlige Gleichgültigkeit aus.',
    },
    examples: [
      {
        sentence: 'Busco un hotel que tenga piscina.',
        translation: { en: 'I\'m looking for a hotel that has a pool (unknown if it exists).', es: 'Busco un hotel que tenga piscina (no sé si existe).', fr: 'Je cherche un hôtel qui ait une piscine (inconnu).', de: 'Ich suche ein Hotel, das einen Pool hat (unbekannt ob es existiert).' },
      },
      {
        sentence: 'Es la mejor película que haya visto nunca.',
        translation: { en: 'It\'s the best movie I\'ve ever seen.', es: 'Es la mejor película que haya visto nunca.', fr: 'C\'est le meilleur film que j\'aie jamais vu.', de: 'Es ist der beste Film, den ich je gesehen habe.' },
      },
      {
        sentence: 'Pase lo que pase, estaremos juntos.',
        translation: { en: 'Whatever happens, we\'ll be together.', es: 'Pase lo que pase, estaremos juntos.', fr: 'Quoi qu\'il arrive, nous serons ensemble.', de: 'Was auch immer passiert, wir werden zusammen sein.' },
      },
    ],
  },

  es_c2_07: {
    rule: {
      en: 'C2 mastery review: at this level, grammar should be automatic.\nThe final challenge is producing complex, nuanced Spanish with native-like precision across all registers.\nKey C2 competencies:\n• (1) Flawless tense selection in extended narrative combining indefinido, imperfecto, pluscuamperfecto, and subjunctive moods\n• (2) Natural use of verbal periphrases (ir + gerund, llevar + gerund, venir + gerund) for temporal nuance\n• (3) Correct mood selection in embedded clauses — recognizing when subjunctive is required across multiple levels of subordination\n• (4) Register flexibility — switching between formal academic prose, journalistic style, and conversational Spanish\n• (5) Mastery of "se" in all its functions without hesitation\n• (6) Correct use of discourse connectors to build cohesive argumentation.\nThis review tests all of these skills simultaneously.',
      es: 'Repaso de dominio C2: a este nivel, la gramática debe ser automática.\nEl reto final es producir español complejo y matizado con precisión nativa en todos los registros.\nCompetencias C2 clave:\n• (1) Selección impecable de tiempos en narrativa extendida combinando indefinido, imperfecto, pluscuamperfecto y modos subjuntivos\n• (2) Uso natural de perífrasis verbales para matices temporales\n• (3) Selección correcta de modo en cláusulas subordinadas — reconociendo cuándo se requiere subjuntivo en múltiples niveles de subordinación\n• (4) Flexibilidad de registro — prosa académica, estilo periodístico y español conversacional\n• (5) Dominio de "se" en todas sus funciones\n• (6) Uso correcto de conectores para argumentación cohesiva.',
      fr: 'Révision de maîtrise C2 : à ce niveau, la grammaire doit être automatique.\nLe défi final est de produire un espagnol complexe et nuancé avec une précision native dans tous les registres.\nCompétences C2 :\n• (1) Sélection impeccable des temps dans la narration étendue\n• (2) Usage naturel des périphrases verbales\n• (3) Sélection correcte du mode dans les subordonnées imbriquées\n• (4) Flexibilité de registre — prose académique, style journalistique, espagnol conversationnel\n• (5) Maîtrise de "se" dans toutes ses fonctions\n• (6) Usage correct des connecteurs pour l\'argumentation.',
      de: 'C2-Meisterschafts-Wiederholung: Auf diesem Niveau sollte die Grammatik automatisch sein.\nDie letzte Herausforderung ist die Produktion komplexen, nuancierten Spanisch mit muttersprachlicher Präzision in allen Registern.\nC2-Kernkompetenzen:\n• (1) Fehlerlose Zeitenwahl in ausgedehnter Erzählung mit Indefinido, Imperfecto, Pluscuamperfecto und Subjuntivo-Modi\n• (2) Natürliche Verwendung von Verbalperiphrasen für zeitliche Nuancen\n• (3) Korrekte Moduswahl in eingebetteten Nebensätzen — Erkennen, wann der Subjuntivo auf mehreren Subordinationsebenen erforderlich ist\n• (4) Registerflexibilität — akademische Prosa, journalistischer Stil und Konversationsspanisch\n• (5) Beherrschung von „se" in allen Funktionen\n• (6) Korrekte Verwendung von Diskursverbindern für kohärente Argumentation.',
    },
    examples: [
      {
        sentence: 'Si no hubiera llovido, habríamos ido a la playa.',
        translation: { en: 'If it hadn\'t rained, we would have gone to the beach.', es: 'Si no hubiera llovido, habríamos ido a la playa.', fr: 'S\'il n\'avait pas plu, nous serions allés à la plage.', de: 'Wenn es nicht geregnet hätte, wären wir an den Strand gegangen.' },
      },
      {
        sentence: 'Lleva años diciéndome que se va a mudar, pero nunca lo hace.',
        translation: { en: 'He\'s been telling me for years that he\'s going to move, but he never does.', es: 'Lleva años diciéndome que se va a mudar, pero nunca lo hace.', fr: 'Ça fait des années qu\'il me dit qu\'il va déménager, mais il ne le fait jamais.', de: 'Er sagt mir seit Jahren, dass er umziehen wird, aber er tut es nie.' },
      },
      {
        sentence: 'Cabe destacar que, pese a las dificultades, se lograron avances significativos.',
        translation: { en: 'It should be noted that, despite the difficulties, significant progress was made.', es: 'Cabe destacar que, pese a las dificultades, se lograron avances significativos.', fr: 'Il convient de souligner que, malgré les difficultés, des progrès significatifs ont été réalisés.', de: 'Es ist hervorzuheben, dass trotz der Schwierigkeiten bedeutende Fortschritte erzielt wurden.' },
      },
    ],
  },

  es_b1_09: {
    rule: {
      en: 'Spanish passive voice uses ser + past participle for actions (agent with "por") and estar + participle for resulting states. The pasiva refleja (se + verb) is more common in everyday speech than the ser-passive.',
      es: 'La voz pasiva usa ser + participio para acciones (agente con "por") y estar + participio para estados resultantes. La pasiva refleja (se + verbo) es más frecuente en el habla cotidiana.',
      fr: 'La voix passive espagnole utilise ser + participe passé pour les actions (agent avec « por ») et estar + participe pour les états résultants. La passive réfléchie (se + verbe) est plus courante à l\'oral.',
      de: 'Das spanische Passiv verwendet ser + Partizip für Handlungen (Agens mit „por") und estar + Partizip für Zustände. Das reflexive Passiv (se + Verb) ist in der Alltagssprache häufiger.',
    },
    examples: [
      {
        sentence: 'El libro fue escrito por Cervantes.',
        translation: { en: 'The book was written by Cervantes.', es: 'El libro fue escrito por Cervantes.', fr: 'Le livre a été écrit par Cervantès.', de: 'Das Buch wurde von Cervantes geschrieben.' },
      },
      {
        sentence: 'Aquí se habla español.',
        translation: { en: 'Spanish is spoken here.', es: 'Aquí se habla español.', fr: 'On parle espagnol ici.', de: 'Hier wird Spanisch gesprochen.' },
      },
    ],
  },

  es_b1_10: {
    rule: {
      en: 'Spanish relative pronouns: "que" (most common, for people/things), "quien/quienes" (people, after prepositions), "cuyo/a/os/as" (whose, agrees with the possessed noun), "donde" (where), "lo que" (what/which — referring to a whole idea), "el/la que" (the one who/which).',
      es: 'Pronombres relativos: "que" (el más común, personas/cosas), "quien/es" (personas, tras preposición), "cuyo/a/os/as" (posesión, concuerda con lo poseído), "donde" (lugar), "lo que" (idea completa), "el/la que" (especificación).',
      fr: 'Pronoms relatifs espagnols : « que » (le plus courant), « quien » (personnes, après préposition), « cuyo » (dont, s\'accorde avec le possédé), « donde » (où), « lo que » (ce qui/que), « el/la que » (celui/celle qui).',
      de: 'Spanische Relativpronomen: „que" (am häufigsten), „quien" (Personen, nach Präposition), „cuyo" (dessen, kongruiert mit dem Besessenen), „donde" (wo), „lo que" (was — ganze Idee), „el/la que" (derjenige, der).',
    },
    examples: [
      {
        sentence: 'La mujer cuyo hijo ganó el premio está muy orgullosa.',
        translation: { en: 'The woman whose son won the prize is very proud.', es: 'La mujer cuyo hijo ganó el premio está muy orgullosa.', fr: 'La femme dont le fils a gagné le prix est très fière.', de: 'Die Frau, deren Sohn den Preis gewann, ist sehr stolz.' },
      },
      {
        sentence: 'Lo que me dijiste no es verdad.',
        translation: { en: 'What you told me is not true.', es: 'Lo que me dijiste no es verdad.', fr: 'Ce que tu m\'as dit n\'est pas vrai.', de: 'Was du mir gesagt hast, stimmt nicht.' },
      },
    ],
  },

  es_b1_11: {
    rule: {
      en: 'Spanish modal distinctions: "poder" (physical ability/permission) vs "saber" (learned skill); "deber" (moral obligation) vs "tener que" (external necessity) vs "hay que" (impersonal necessity); "soler" (habitual action); "deber de" + infinitive (probability/supposition).',
      es: 'Distinciones modales: "poder" (capacidad/permiso) vs "saber" (habilidad aprendida); "deber" (obligación moral) vs "tener que" (necesidad externa) vs "hay que" (necesidad impersonal); "soler" (acción habitual); "deber de" (probabilidad).',
      fr: 'Distinctions modales : « poder » (capacité/permission) vs « saber » (compétence acquise) ; « deber » (obligation morale) vs « tener que » (nécessité externe) vs « hay que » (nécessité impersonnelle) ; « soler » (habitude) ; « deber de » (probabilité).',
      de: 'Modale Unterscheidungen: „poder" (Fähigkeit/Erlaubnis) vs „saber" (erlernte Fertigkeit); „deber" (moralische Pflicht) vs „tener que" (äußere Notwendigkeit) vs „hay que" (unpersönliche Notwendigkeit); „soler" (Gewohnheit); „deber de" (Vermutung).',
    },
    examples: [
      {
        sentence: '¿Sabes nadar? — Sí, pero hoy no puedo, me duele el brazo.',
        translation: { en: 'Can you swim? — Yes, but today I can\'t, my arm hurts.', es: '¿Sabes nadar? — Sí, pero hoy no puedo, me duele el brazo.', fr: 'Tu sais nager ? — Oui, mais aujourd\'hui je ne peux pas, j\'ai mal au bras.', de: 'Kannst du schwimmen? — Ja, aber heute kann ich nicht, mein Arm tut weh.' },
      },
      {
        sentence: 'Hay que estudiar más para aprobar.',
        translation: { en: 'One must study more to pass.', es: 'Hay que estudiar más para aprobar.', fr: 'Il faut étudier davantage pour réussir.', de: 'Man muss mehr lernen, um zu bestehen.' },
      },
    ],
  },
};
