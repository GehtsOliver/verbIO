import { GrammarExplanation } from '../../types/curriculum';

export const frenchGrammarExplanations: Record<string, GrammarExplanation> = {
  // ─── A1 ───────────────────────────────────────────────────────────────

  fr_a1_01: {
    rule: {
      en: 'Regular **-er verbs**: remove -er, add -e, -es, -e, -ons, -ez, -ent.\nThis is the largest verb group in French.',
      es: 'Verbos regulares en **-er**: se quita -er y se añade -e, -es, -e, -ons, -ez, -ent.\nEs el grupo verbal más grande del francés.',
      fr: 'Verbes réguliers en **-er** : on enlève -er et on ajoute -e, -es, -e, -ons, -ez, -ent.\nC\'est le groupe verbal le plus important du français.',
      de: 'Regelmäßige **-er-Verben**: -er entfernen, -e, -es, -e, -ons, -ez, -ent anhängen.\nDies ist die größte Verbgruppe im Französischen.',
    },
    examples: [
      {
        sentence: 'Je parle français.',
        translation: { en: 'I speak French.', es: 'Hablo francés.', fr: 'Je parle français.', de: 'Ich spreche Französisch.' },
      },
      {
        sentence: 'Nous travaillons ensemble.',
        translation: { en: 'We work together.', es: 'Trabajamos juntos.', fr: 'Nous travaillons ensemble.', de: 'Wir arbeiten zusammen.' },
      },
      {
        sentence: 'Ils mangent au restaurant.',
        translation: { en: 'They eat at the restaurant.', es: 'Comen en el restaurante.', fr: 'Ils mangent au restaurant.', de: 'Sie essen im Restaurant.' },
      },
    ],
  },

  fr_a1_02: {
    rule: {
      en: 'Regular **-ir verbs** (2nd group like **finir**): remove -ir, add -is, -is, -it, -issons, -issez, -issent.\nSome -ir verbs (3rd group like **dormir**) follow different patterns.',
      es: 'Verbos regulares en **-ir** (2.º grupo como **finir**): se quita -ir y se añade -is, -is, -it, -issons, -issez, -issent.\nAlgunos en -ir (3.er grupo como **dormir**) siguen patrones diferentes.',
      fr: 'Verbes réguliers en **-ir** (2e groupe comme **finir**) : on enlève -ir et on ajoute -is, -is, -it, -issons, -issez, -issent.\nCertains en -ir (3e groupe comme **dormir**) suivent d\'autres modèles.',
      de: 'Regelmäßige **-ir-Verben** (2. Gruppe wie **finir**): -ir entfernen, -is, -is, -it, -issons, -issez, -issent anhängen.\nEinige -ir-Verben (3. Gruppe wie **dormir**) folgen anderen Mustern.',
    },
    examples: [
      {
        sentence: 'Je finis mes devoirs.',
        translation: { en: 'I finish my homework.', es: 'Termino mis deberes.', fr: 'Je finis mes devoirs.', de: 'Ich beende meine Hausaufgaben.' },
      },
      {
        sentence: 'Nous dormons bien.',
        translation: { en: 'We sleep well.', es: 'Dormimos bien.', fr: 'Nous dormons bien.', de: 'Wir schlafen gut.' },
      },
      {
        sentence: 'Elle part demain.',
        translation: { en: 'She leaves tomorrow.', es: 'Ella se va mañana.', fr: 'Elle part demain.', de: 'Sie fährt morgen ab.' },
      },
    ],
  },

  fr_a1_03: {
    rule: {
      en: '**ÊTRE** is irregular: suis, es, est, sommes, êtes, sont.\nUse **ÊTRE** for:\n• Identity\n• Nationality\n• Profession\n• States',
      es: '**ÊTRE** es irregular: suis, es, est, sommes, êtes, sont.\nUsa **ÊTRE** para:\n• Identidad\n• Nacionalidad\n• Profesión\n• Estados',
      fr: '**ÊTRE** est irrégulier : suis, es, est, sommes, êtes, sont.\nOn utilise **ÊTRE** pour :\n• L\'identité\n• La nationalité\n• La profession\n• Les états',
      de: '**ÊTRE** ist unregelmäßig: suis, es, est, sommes, êtes, sont.\n**ÊTRE** drückt aus:\n• Identität\n• Nationalität\n• Beruf\n• Zustände',
    },
    examples: [
      {
        sentence: 'Je suis étudiant.',
        translation: { en: 'I am a student.', es: 'Soy estudiante.', fr: 'Je suis étudiant.', de: 'Ich bin Student.' },
      },
      {
        sentence: 'Nous sommes français.',
        translation: { en: 'We are French.', es: 'Somos franceses.', fr: 'Nous sommes français.', de: 'Wir sind Franzosen.' },
      },
      {
        sentence: 'Elles sont contentes.',
        translation: { en: 'They are happy.', es: 'Están contentas.', fr: 'Elles sont contentes.', de: 'Sie sind zufrieden.' },
      },
    ],
  },

  fr_a1_04: {
    rule: {
      en: '**AVOIR** is irregular: ai, as, a, avons, avez, ont.\nUse **AVOIR** for:\n• Possession\n• Age\n• Many idiomatic expressions',
      es: '**AVOIR** es irregular: ai, as, a, avons, avez, ont.\nUsa **AVOIR** para:\n• Posesión\n• Edad\n• Muchas expresiones idiomáticas',
      fr: '**AVOIR** est irrégulier : ai, as, a, avons, avez, ont.\nOn utilise **AVOIR** pour :\n• La possession\n• L\'âge\n• De nombreuses expressions idiomatiques',
      de: '**AVOIR** ist unregelmäßig: ai, as, a, avons, avez, ont.\n**AVOIR** wird verwendet für:\n• Besitz\n• Alter\n• Viele idiomatische Ausdrücke',
    },
    examples: [
      {
        sentence: 'J\'ai vingt ans.',
        translation: { en: 'I am twenty years old.', es: 'Tengo veinte años.', fr: 'J\'ai vingt ans.', de: 'Ich bin zwanzig Jahre alt.' },
      },
      {
        sentence: 'Nous avons une maison.',
        translation: { en: 'We have a house.', es: 'Tenemos una casa.', fr: 'Nous avons une maison.', de: 'Wir haben ein Haus.' },
      },
      {
        sentence: 'Elle a faim.',
        translation: { en: 'She is hungry.', es: 'Tiene hambre.', fr: 'Elle a faim.', de: 'Sie hat Hunger.' },
      },
    ],
  },

  fr_a1_05: {
    rule: {
      en: '**ÊTRE** is the auxiliary for:\n• Reflexive verbs\n• 14 verbs of movement/state change (**aller**, **venir**, **partir**, etc.)\n**AVOIR** is the auxiliary for most other verbs.',
      es: '**ÊTRE** es el auxiliar de:\n• Los verbos reflexivos\n• 14 verbos de movimiento/cambio de estado (**aller**, **venir**, **partir**, etc.)\n**AVOIR** es el auxiliar de la mayoría de los demás verbos.',
      fr: '**ÊTRE** est l\'auxiliaire :\n• Des verbes pronominaux\n• De 14 verbes de mouvement/changement d\'état (**aller**, **venir**, **partir**, etc.)\n**AVOIR** est l\'auxiliaire de la plupart des autres verbes.',
      de: '**ÊTRE** ist das Hilfsverb für:\n• Reflexive Verben\n• 14 Verben der Bewegung/Zustandsänderung (**aller**, **venir**, **partir** usw.)\n**AVOIR** ist das Hilfsverb für die meisten anderen Verben.',
    },
    examples: [
      {
        sentence: 'J\'ai mangé une pomme.',
        translation: { en: 'I ate an apple.', es: 'Comí una manzana.', fr: 'J\'ai mangé une pomme.', de: 'Ich habe einen Apfel gegessen.' },
      },
      {
        sentence: 'Elle est partie hier.',
        translation: { en: 'She left yesterday.', es: 'Ella se fue ayer.', fr: 'Elle est partie hier.', de: 'Sie ist gestern abgereist.' },
      },
      {
        sentence: 'Nous sommes arrivés en retard.',
        translation: { en: 'We arrived late.', es: 'Llegamos tarde.', fr: 'Nous sommes arrivés en retard.', de: 'Wir sind spät angekommen.' },
      },
    ],
  },

  fr_a1_06: {
    rule: {
      en: '**Definite articles**: le (masc.), la (fem.), les (plural).\n**Indefinite articles**: un (masc.), une (fem.), des (plural).\nUse **l\'** before vowel sounds.',
      es: '**Artículos definidos**: le (masc.), la (fem.), les (plural).\n**Artículos indefinidos**: un (masc.), une (fem.), des (plural).\nSe usa **l\'** delante de sonido vocálico.',
      fr: '**Articles définis** : le (masc.), la (fém.), les (pluriel).\n**Articles indéfinis** : un (masc.), une (fém.), des (pluriel).\nOn utilise **l\'** devant une voyelle.',
      de: '**Bestimmte Artikel**: le (mask.), la (fem.), les (Plural).\n**Unbestimmte Artikel**: un (mask.), une (fem.), des (Plural).\nVor Vokalen wird **l\'** verwendet.',
    },
    examples: [
      {
        sentence: 'Le chat dort sur la table.',
        translation: { en: 'The cat sleeps on the table.', es: 'El gato duerme sobre la mesa.', fr: 'Le chat dort sur la table.', de: 'Die Katze schläft auf dem Tisch.' },
      },
      {
        sentence: 'J\'ai une voiture.',
        translation: { en: 'I have a car.', es: 'Tengo un coche.', fr: 'J\'ai une voiture.', de: 'Ich habe ein Auto.' },
      },
      {
        sentence: 'L\'école est fermée.',
        translation: { en: 'The school is closed.', es: 'La escuela está cerrada.', fr: 'L\'école est fermée.', de: 'Die Schule ist geschlossen.' },
      },
    ],
  },

  fr_a1_07: {
    rule: {
      en: 'Common **irregular verbs** have unique stems:\n• **aller**: vais, vas, va, allons, allez, vont\n• **faire**: fais, fais, fait, faisons, faites, font\n• **pouvoir**: peux, peux, peut, pouvons, pouvez, peuvent',
      es: 'Los **verbos irregulares** comunes tienen raíces únicas:\n• **aller**: vais, vas, va, allons, allez, vont\n• **faire**: fais, fais, fait, faisons, faites, font\n• **pouvoir**: peux, peux, peut, pouvons, pouvez, peuvent',
      fr: 'Les **verbes irréguliers** courants ont des radicaux uniques :\n• **aller** : vais, vas, va, allons, allez, vont\n• **faire** : fais, fais, fait, faisons, faites, font\n• **pouvoir** : peux, peux, peut, pouvons, pouvez, peuvent',
      de: 'Häufige **unregelmäßige Verben** haben einzigartige Stämme:\n• **aller**: vais, vas, va, allons, allez, vont\n• **faire**: fais, fais, fait, faisons, faites, font\n• **pouvoir**: peux, peux, peut, pouvons, pouvez, peuvent',
    },
    examples: [
      {
        sentence: 'Je vais au marché.',
        translation: { en: 'I go to the market.', es: 'Voy al mercado.', fr: 'Je vais au marché.', de: 'Ich gehe zum Markt.' },
      },
      {
        sentence: 'Nous faisons la cuisine.',
        translation: { en: 'We cook.', es: 'Cocinamos.', fr: 'Nous faisons la cuisine.', de: 'Wir kochen.' },
      },
      {
        sentence: 'Tu peux venir demain.',
        translation: { en: 'You can come tomorrow.', es: 'Puedes venir mañana.', fr: 'Tu peux venir demain.', de: 'Du kannst morgen kommen.' },
      },
    ],
  },

  fr_a1_08: {
    rule: {
      en: 'The **futur proche** is formed with **aller** (conjugated) + infinitive.\nIt expresses near future intentions, like "going to" in English.',
      es: 'El **futur proche** se forma con **aller** (conjugado) + infinitivo.\nExpresa intenciones de futuro cercano, como "ir a" en español.',
      fr: 'Le **futur proche** se forme avec **aller** (conjugué) + infinitif.\nIl exprime des intentions de futur immédiat.',
      de: 'Das **Futur proche** wird mit **aller** (konjugiert) + Infinitiv gebildet.\nEs drückt nahe Zukunftsabsichten aus.',
    },
    examples: [
      {
        sentence: 'Je vais manger.',
        translation: { en: 'I am going to eat.', es: 'Voy a comer.', fr: 'Je vais manger.', de: 'Ich werde essen.' },
      },
      {
        sentence: 'Nous allons partir bientôt.',
        translation: { en: 'We are going to leave soon.', es: 'Vamos a irnos pronto.', fr: 'Nous allons partir bientôt.', de: 'Wir werden bald aufbrechen.' },
      },
      {
        sentence: 'Il va pleuvoir demain.',
        translation: { en: 'It is going to rain tomorrow.', es: 'Va a llover mañana.', fr: 'Il va pleuvoir demain.', de: 'Es wird morgen regnen.' },
      },
    ],
  },

  fr_a1_09: {
    rule: {
      en: '**Partitive articles** express unspecified quantities: du (masc.), de la (fem.), de l\' (before vowel), des (plural).\n• After negation, use **de/d\'**\n• After quantities (beaucoup de, un peu de), use **de**\n• For general preferences (**aimer**, **adorer**), use definite articles (le/la/les)',
      es: 'Los **artículos partitivos** expresan cantidades no especificadas: du (masc.), de la (fem.), de l\' (ante vocal), des (plural).\n• Tras negación, se usa **de/d\'**\n• Tras cantidades, se usa **de**\n• Para preferencias generales, se usan artículos definidos',
      fr: 'Les **articles partitifs** expriment des quantités non spécifiées : du (masc.), de la (fém.), de l\' (devant voyelle), des (pluriel).\n• Après la négation, on utilise **de/d\'**\n• Après les quantités, on utilise **de**\n• Pour les préférences, on utilise les articles définis',
      de: '**Teilungsartikel** drücken unbestimmte Mengen aus: du (mask.), de la (fem.), de l\' (vor Vokal), des (Plural).\n• Nach Verneinung: **de/d\'**\n• Nach Mengenangaben: **de**\n• Für allgemeine Vorlieben: bestimmte Artikel (le/la/les)',
    },
    examples: [
      {
        sentence: 'Je mange du pain.',
        translation: { en: 'I eat (some) bread.', es: 'Como pan.', fr: 'Je mange du pain.', de: 'Ich esse Brot.' },
      },
      {
        sentence: 'Je ne bois pas de cafe.',
        translation: { en: 'I don\'t drink coffee.', es: 'No bebo cafe.', fr: 'Je ne bois pas de cafe.', de: 'Ich trinke keinen Kaffee.' },
      },
      {
        sentence: 'J\'aime le chocolat.',
        translation: { en: 'I like chocolate (in general).', es: 'Me gusta el chocolate.', fr: 'J\'aime le chocolat.', de: 'Ich mag Schokolade.' },
      },
    ],
  },

  // ─── A2 ───────────────────────────────────────────────────────────────

  fr_a2_01: {
    rule: {
      en: 'The **passé composé** is formed with **avoir** or **être** + past participle.\nRegular past participles:\n• -er → -é\n• -ir → -i\n• -re → -u',
      es: 'El **passé composé** se forma con **avoir** o **être** + participio pasado.\nParticipios regulares:\n• -er → -é\n• -ir → -i\n• -re → -u',
      fr: 'Le **passé composé** se forme avec **avoir** ou **être** + participe passé.\nParticipes réguliers :\n• -er → -é\n• -ir → -i\n• -re → -u',
      de: 'Das **Passé composé** wird mit **avoir** oder **être** + Partizip Perfekt gebildet.\nRegelmäßige Partizipien:\n• -er → -é\n• -ir → -i\n• -re → -u',
    },
    examples: [
      {
        sentence: 'J\'ai parlé avec Marie.',
        translation: { en: 'I spoke with Marie.', es: 'Hablé con Marie.', fr: 'J\'ai parlé avec Marie.', de: 'Ich habe mit Marie gesprochen.' },
      },
      {
        sentence: 'Elle a fini son travail.',
        translation: { en: 'She finished her work.', es: 'Terminó su trabajo.', fr: 'Elle a fini son travail.', de: 'Sie hat ihre Arbeit beendet.' },
      },
      {
        sentence: 'Nous avons attendu le bus.',
        translation: { en: 'We waited for the bus.', es: 'Esperamos el autobús.', fr: 'Nous avons attendu le bus.', de: 'Wir haben auf den Bus gewartet.' },
      },
    ],
  },

  fr_a2_02: {
    rule: {
      en: 'Many common verbs have **irregular past participles**:\n• **fait** (faire)\n• **pris** (prendre)\n• **vu** (voir)\n• **dit** (dire)\n• **écrit** (écrire)\n• **mis** (mettre)',
      es: 'Muchos verbos comunes tienen **participios pasados irregulares**:\n• **fait** (faire)\n• **pris** (prendre)\n• **vu** (voir)\n• **dit** (dire)\n• **écrit** (écrire)\n• **mis** (mettre)',
      fr: 'Beaucoup de verbes courants ont des **participes passés irréguliers** :\n• **fait** (faire)\n• **pris** (prendre)\n• **vu** (voir)\n• **dit** (dire)\n• **écrit** (écrire)\n• **mis** (mettre)',
      de: 'Viele häufige Verben haben **unregelmäßige Partizipien**:\n• **fait** (faire)\n• **pris** (prendre)\n• **vu** (voir)\n• **dit** (dire)\n• **écrit** (écrire)\n• **mis** (mettre)',
    },
    examples: [
      {
        sentence: 'J\'ai fait mes devoirs.',
        translation: { en: 'I did my homework.', es: 'Hice mis deberes.', fr: 'J\'ai fait mes devoirs.', de: 'Ich habe meine Hausaufgaben gemacht.' },
      },
      {
        sentence: 'Il a pris le train.',
        translation: { en: 'He took the train.', es: 'Tomó el tren.', fr: 'Il a pris le train.', de: 'Er hat den Zug genommen.' },
      },
      {
        sentence: 'Nous avons vu un film.',
        translation: { en: 'We saw a movie.', es: 'Vimos una película.', fr: 'Nous avons vu un film.', de: 'Wir haben einen Film gesehen.' },
      },
    ],
  },

  fr_a2_03: {
    rule: {
      en: 'The **imparfait** is formed from the nous form of the present (remove -ons) + endings: -ais, -ais, -ait, -ions, -iez, -aient.\nOnly exception: **être** → ét-.',
      es: 'El **imparfait** se forma a partir de la forma nous del presente (sin -ons) + terminaciones: -ais, -ais, -ait, -ions, -iez, -aient.\nÚnica excepción: **être** → ét-.',
      fr: 'L\'**imparfait** se forme à partir du radical de nous au présent (sans -ons) + terminaisons : -ais, -ais, -ait, -ions, -iez, -aient.\nSeule exception : **être** → ét-.',
      de: 'Das **Imparfait** wird vom Nous-Stamm des Präsens (ohne -ons) + Endungen gebildet: -ais, -ais, -ait, -ions, -iez, -aient.\nEinzige Ausnahme: **être** → ét-.',
    },
    examples: [
      {
        sentence: 'Quand j\'étais petit, je jouais dehors.',
        translation: { en: 'When I was little, I used to play outside.', es: 'Cuando era pequeño, jugaba fuera.', fr: 'Quand j\'étais petit, je jouais dehors.', de: 'Als ich klein war, spielte ich draußen.' },
      },
      {
        sentence: 'Il faisait beau hier.',
        translation: { en: 'The weather was nice yesterday.', es: 'Hacía buen tiempo ayer.', fr: 'Il faisait beau hier.', de: 'Gestern war schönes Wetter.' },
      },
      {
        sentence: 'Nous habitions à Paris.',
        translation: { en: 'We used to live in Paris.', es: 'Vivíamos en París.', fr: 'Nous habitions à Paris.', de: 'Wir wohnten in Paris.' },
      },
    ],
  },

  fr_a2_04: {
    rule: {
      en: '**Passé composé** = completed, one-time, or sequential actions.\n**Imparfait** = descriptions, habits, ongoing states.\nThe **imparfait** sets the scene; the **passé composé** advances the story.',
      es: '**Passé composé** = acciones completadas, puntuales o secuenciales.\n**Imparfait** = descripciones, hábitos, estados continuos.\nEl **imparfait** establece el escenario; el **passé composé** avanza la historia.',
      fr: '**Passé composé** = actions achevées, ponctuelles ou successives.\n**Imparfait** = descriptions, habitudes, états continus.\nL\'**imparfait** plante le décor ; le **passé composé** fait avancer le récit.',
      de: '**Passé composé** = abgeschlossene, einmalige oder aufeinanderfolgende Handlungen.\n**Imparfait** = Beschreibungen, Gewohnheiten, andauernde Zustände.\nDas **Imparfait** setzt die Szene; das **Passé composé** treibt die Handlung voran.',
    },
    examples: [
      {
        sentence: 'Il pleuvait quand je suis sorti.',
        translation: { en: 'It was raining when I went out.', es: 'Llovía cuando salí.', fr: 'Il pleuvait quand je suis sorti.', de: 'Es regnete, als ich hinausging.' },
      },
      {
        sentence: 'Je lisais un livre et le téléphone a sonné.',
        translation: { en: 'I was reading a book and the phone rang.', es: 'Leía un libro y el teléfono sonó.', fr: 'Je lisais un livre et le téléphone a sonné.', de: 'Ich las ein Buch und das Telefon klingelte.' },
      },
    ],
  },

  fr_a2_05: {
    rule: {
      en: '**Direct object pronouns** (COD) replace the direct object: me, te, le/la, nous, vous, les.\nThey go before the conjugated verb.',
      es: 'Los **pronombres COD** reemplazan al objeto directo: me, te, le/la, nous, vous, les.\nSe colocan antes del verbo conjugado.',
      fr: 'Les **pronoms COD** remplacent le complément d\'objet direct : me, te, le/la, nous, vous, les.\nIls se placent avant le verbe conjugué.',
      de: '**Direkte Objektpronomen** (COD) ersetzen das direkte Objekt: me, te, le/la, nous, vous, les.\nSie stehen vor dem konjugierten Verb.',
    },
    examples: [
      {
        sentence: 'Je le vois.',
        translation: { en: 'I see him.', es: 'Lo veo.', fr: 'Je le vois.', de: 'Ich sehe ihn.' },
      },
      {
        sentence: 'Elle les achète.',
        translation: { en: 'She buys them.', es: 'Ella los compra.', fr: 'Elle les achète.', de: 'Sie kauft sie.' },
      },
      {
        sentence: 'Tu me comprends.',
        translation: { en: 'You understand me.', es: 'Me comprendes.', fr: 'Tu me comprends.', de: 'Du verstehst mich.' },
      },
    ],
  },

  fr_a2_06: {
    rule: {
      en: '**Y** replaces à + place/thing (J\'y vais = I go there).\n**EN** replaces de + noun or a quantity (J\'en veux = I want some).\nBoth go before the verb.',
      es: '**Y** reemplaza à + lugar/cosa (J\'y vais = Voy allí).\n**EN** reemplaza de + nombre o una cantidad (J\'en veux = Quiero un poco).\nAmbos van antes del verbo.',
      fr: '**Y** remplace à + lieu/chose (J\'y vais = J\'y vais).\n**EN** remplace de + nom ou une quantité (J\'en veux = J\'en veux).\nLes deux se placent avant le verbe.',
      de: '**Y** ersetzt à + Ort/Sache (J\'y vais = Ich gehe dorthin).\n**EN** ersetzt de + Nomen oder eine Menge (J\'en veux = Ich möchte welche).\nBeide stehen vor dem Verb.',
    },
    examples: [
      {
        sentence: 'Tu vas à Paris ? Oui, j\'y vais.',
        translation: { en: 'Are you going to Paris? Yes, I\'m going there.', es: '¿Vas a París? Sí, voy.', fr: 'Tu vas à Paris ? Oui, j\'y vais.', de: 'Fährst du nach Paris? Ja, ich fahre dorthin.' },
      },
      {
        sentence: 'Tu veux du café ? Oui, j\'en veux.',
        translation: { en: 'Do you want coffee? Yes, I want some.', es: '¿Quieres café? Sí, quiero.', fr: 'Tu veux du café ? Oui, j\'en veux.', de: 'Möchtest du Kaffee? Ja, ich möchte welchen.' },
      },
      {
        sentence: 'J\'en ai trois.',
        translation: { en: 'I have three of them.', es: 'Tengo tres.', fr: 'J\'en ai trois.', de: 'Ich habe drei davon.' },
      },
    ],
  },

  fr_a2_07: {
    rule: {
      en: 'The **futur simple** is formed by adding -ai, -as, -a, -ons, -ez, -ont to the infinitive (or irregular stem).\nFor **-re verbs**, drop the final -e.',
      es: 'El **futur simple** se forma añadiendo -ai, -as, -a, -ons, -ez, -ont al infinitivo (o raíz irregular).\nPara los verbos en **-re**, se elimina la -e final.',
      fr: 'Le **futur simple** se forme en ajoutant -ai, -as, -a, -ons, -ez, -ont à l\'infinitif (ou au radical irrégulier).\nPour les verbes en **-re**, on supprime le -e final.',
      de: 'Das **Futur simple** wird gebildet, indem man -ai, -as, -a, -ons, -ez, -ont an den Infinitiv (oder unregelmäßigen Stamm) anhängt.\nBei **-re-Verben** fällt das -e weg.',
    },
    examples: [
      {
        sentence: 'Je parlerai avec lui demain.',
        translation: { en: 'I will speak with him tomorrow.', es: 'Hablaré con él mañana.', fr: 'Je parlerai avec lui demain.', de: 'Ich werde morgen mit ihm sprechen.' },
      },
      {
        sentence: 'Nous finirons à cinq heures.',
        translation: { en: 'We will finish at five o\'clock.', es: 'Terminaremos a las cinco.', fr: 'Nous finirons à cinq heures.', de: 'Wir werden um fünf Uhr fertig sein.' },
      },
      {
        sentence: 'Ils prendront le train.',
        translation: { en: 'They will take the train.', es: 'Tomarán el tren.', fr: 'Ils prendront le train.', de: 'Sie werden den Zug nehmen.' },
      },
    ],
  },

  fr_a2_08: {
    rule: {
      en: '**Comparisons**: plus/moins/aussi + adjective + que.\n**Superlative**: le/la/les plus/moins + adjective.\nIrregular: **bon** → **meilleur**, **bien** → **mieux**.',
      es: '**Comparaciones**: plus/moins/aussi + adjetivo + que.\n**Superlativo**: le/la/les plus/moins + adjetivo.\nIrregulares: **bon** → **meilleur**, **bien** → **mieux**.',
      fr: '**Comparaisons** : plus/moins/aussi + adjectif + que.\n**Superlatif** : le/la/les plus/moins + adjectif.\nIrréguliers : **bon** → **meilleur**, **bien** → **mieux**.',
      de: '**Vergleiche**: plus/moins/aussi + Adjektiv + que.\n**Superlativ**: le/la/les plus/moins + Adjektiv.\nUnregelmäßig: **bon** → **meilleur**, **bien** → **mieux**.',
    },
    examples: [
      {
        sentence: 'Il est plus grand que moi.',
        translation: { en: 'He is taller than me.', es: 'Es más alto que yo.', fr: 'Il est plus grand que moi.', de: 'Er ist größer als ich.' },
      },
      {
        sentence: 'Ce restaurant est le meilleur de la ville.',
        translation: { en: 'This restaurant is the best in the city.', es: 'Este restaurante es el mejor de la ciudad.', fr: 'Ce restaurant est le meilleur de la ville.', de: 'Dieses Restaurant ist das beste der Stadt.' },
      },
      {
        sentence: 'Elle chante aussi bien que sa sœur.',
        translation: { en: 'She sings as well as her sister.', es: 'Canta tan bien como su hermana.', fr: 'Elle chante aussi bien que sa sœur.', de: 'Sie singt genauso gut wie ihre Schwester.' },
      },
    ],
  },

  fr_a2_09: {
    rule: {
      en: '**"Il y a"** has TWO distinct uses in French — existence AND time ago:\n• (1) **Existence:** "Il y a un chat dans le jardin" = There is a cat in the garden. Always with indefinite article (un, des, du).\n• (2) **Time ago:** "Il y a trois ans, j\'habitais à Paris" = Three years ago, I lived in Paris.\n**Negative:** "Il n\'y a pas de..." (de replaces un/du/des in negation): "Il n\'y a pas de lait."\n**Tenses:** il y avait (imperfect), il y a eu (passé composé), il y aura (future), qu\'il y ait (subjunctive).\n**il y a vs c\'est:** "Il y a un problème" (existence) vs. "C\'est un problème" (identification).\n**Question:** "Est-ce qu\'il y a…?" / "Y a-t-il…?" (formal).\n**For German speakers:** Unlike "es gibt" (one meaning), "il y a" covers BOTH "es gibt" and "vor X Jahren."',
      es: '**"Il y a"** tiene DOS usos en francés — existencia Y tiempo pasado:\n• (1) **Existencia:** "Il y a un chat dans le jardin" = Hay un gato en el jardín.\n• (2) **Tiempo pasado:** "Il y a trois ans" = Hace tres años.\n**Negativo:** "Il n\'y a pas de..." (de reemplaza un/du/des).\n**Tiempos:** il y avait, il y a eu, il y aura, qu\'il y ait.\n**Para hispanohablantes:** "Il y a" = "hay" (existencia) + "hace" (tiempo) en una sola expresión.',
      fr: '**« Il y a »** a DEUX emplois — existence ET temps écoulé :\n• (1) **Existence :** « Il y a un chat dans le jardin. » Toujours avec article indéfini.\n• (2) **Temps écoulé :** « Il y a trois ans, j\'habitais à Paris. »\n**Négatif :** « Il n\'y a pas de... » (« de » remplace un/du/des).\n**Temps :** il y avait, il y a eu, il y aura, qu\'il y ait.\n**Question :** « Est-ce qu\'il y a… ? » / « Y a-t-il… ? » (soutenu).',
      de: '**„Il y a"** hat ZWEI verschiedene Bedeutungen im Französischen — Existenz UND Zeitangabe:\n• (1) **Existenz:** „Il y a un chat dans le jardin" = Es gibt eine Katze im Garten. Immer mit unbestimmtem Artikel.\n• (2) **Zeitangabe (vor…):** „Il y a trois ans, j\'habitais à Paris" = Vor drei Jahren wohnte ich in Paris.\n**Negativ:** „Il n\'y a pas de..." (de ersetzt un/du/des in der Verneinung).\n**Zeiten:** il y avait (Imperfekt), il y a eu (Passé composé), il y aura (Futur), qu\'il y ait (Subjonctif).\n**Für Deutsche:** Anders als „es gibt" (eine Bedeutung) deckt „il y a" SOWOHL „es gibt" ALS AUCH „vor X Jahren" ab.',
    },
    examples: [
      {
        sentence: 'Il y a beaucoup de monde dans la rue.',
        translation: { en: 'There are many people in the street.', es: 'Hay mucha gente en la calle.', fr: 'Il y a beaucoup de monde dans la rue.', de: 'Es gibt viele Leute auf der Straße.' },
      },
      {
        sentence: 'Il y a deux ans, j\'ai déménagé à Lyon.',
        translation: { en: 'Two years ago, I moved to Lyon.', es: 'Hace dos años, me mudé a Lyon.', fr: 'Il y a deux ans, j\'ai déménagé à Lyon.', de: 'Vor zwei Jahren bin ich nach Lyon gezogen.' },
      },
      {
        sentence: 'Il n\'y a plus de pain. Il faut en acheter.',
        translation: { en: 'There\'s no more bread. We need to buy some.', es: 'Ya no hay pan. Hay que comprar.', fr: 'Il n\'y a plus de pain. Il faut en acheter.', de: 'Es gibt kein Brot mehr. Man muss welches kaufen.' },
      },
    ],
  },

  fr_a2_10: {
    rule: {
      en: 'French negation uses a **two-part structure** wrapping the verb:\n• **ne…pas** (not): "Je ne comprends pas."\n• **ne…rien** (nothing): "Il ne fait rien."\n• **ne…jamais** (never): "Elle ne mange jamais de viande."\n• **ne…plus** (no longer): "Nous ne vivons plus ici."\n• **ne…personne** (nobody): "Je ne vois personne."\n• **ne…aucun(e)** (none/not any): "Il n\'a aucune idée."\n• **ne…ni…ni** (neither…nor): "Il ne boit ni café ni thé."\n**Passé composé:** Negation wraps the auxiliary: "Je n\'ai pas mangé." "Je n\'ai rien vu."\n**Subject position:** personne/rien can be subjects: "Personne ne m\'a répondu." "Rien ne fonctionne."\n**Spoken French:** "ne" is often dropped: "Je sais pas" = "Je ne sais pas." But in writing, always keep "ne."\n**For German speakers:** German has single negation (nicht/kein). French ALWAYS uses the two-part ne…X structure.',
      es: 'La negación francesa usa una **estructura de dos partes** envolviendo el verbo:\n• **ne…pas** (no): "Je ne comprends pas."\n• **ne…rien** (nada): "Il ne fait rien."\n• **ne…jamais** (nunca): "Elle ne mange jamais."\n• **ne…plus** (ya no): "Nous ne vivons plus ici."\n• **ne…personne** (nadie): "Je ne vois personne."\n• **ne…aucun(e)** (ningún): "Il n\'a aucune idée."\n**Passé composé:** La negación envuelve el auxiliar: "Je n\'ai pas mangé."\n**Posición de sujeto:** personne/rien pueden ser sujetos: "Personne ne m\'a répondu."',
      fr: 'La négation française utilise une **structure en deux parties** autour du verbe :\n• **ne…pas** : « Je ne comprends pas. »\n• **ne…rien** : « Il ne fait rien. »\n• **ne…jamais** : « Elle ne mange jamais de viande. »\n• **ne…plus** : « Nous ne vivons plus ici. »\n• **ne…personne** : « Je ne vois personne. »\n• **ne…aucun(e)** : « Il n\'a aucune idée. »\n• **ne…ni…ni** : « Il ne boit ni café ni thé. »\n**Passé composé :** la négation entoure l\'auxiliaire : « Je n\'ai pas mangé. »\n**Position sujet :** personne/rien peuvent être sujets : « Personne ne m\'a répondu. »\n**Oral :** « ne » est souvent omis : « Je sais pas. » Mais à l\'écrit, toujours garder « ne ».',
      de: 'Französische Verneinung nutzt eine **zweiteilige Struktur** um das Verb:\n• **ne…pas** (nicht): „Je ne comprends pas."\n• **ne…rien** (nichts): „Il ne fait rien."\n• **ne…jamais** (nie): „Elle ne mange jamais de viande."\n• **ne…plus** (nicht mehr): „Nous ne vivons plus ici."\n• **ne…personne** (niemand): „Je ne vois personne."\n• **ne…aucun(e)** (kein/keine): „Il n\'a aucune idée."\n• **ne…ni…ni** (weder…noch): „Il ne boit ni café ni thé."\n**Passé composé:** Verneinung umschließt das Hilfsverb: „Je n\'ai pas mangé." „Je n\'ai rien vu."\n**Subjekt-Position:** personne/rien können Subjekte sein: „Personne ne m\'a répondu." „Rien ne fonctionne."\n**Gesprochenes Französisch:** „ne" wird oft weggelassen: „Je sais pas." Aber schriftlich immer „ne" behalten.\n**Für Deutsche:** Deutsch hat einfache Verneinung (nicht/kein). Französisch braucht IMMER die zweiteilige ne…X-Struktur.',
    },
    examples: [
      {
        sentence: 'Je ne vois personne dans la salle.',
        translation: { en: 'I don\'t see anyone in the room.', es: 'No veo a nadie en la sala.', fr: 'Je ne vois personne dans la salle.', de: 'Ich sehe niemanden im Raum.' },
      },
      {
        sentence: 'Il n\'a jamais visité le Japon.',
        translation: { en: 'He has never visited Japan.', es: 'Nunca ha visitado Japón.', fr: 'Il n\'a jamais visité le Japon.', de: 'Er hat Japan nie besucht.' },
      },
      {
        sentence: 'Rien ne fonctionne aujourd\'hui !',
        translation: { en: 'Nothing works today!', es: '¡Nada funciona hoy!', fr: 'Rien ne fonctionne aujourd\'hui !', de: 'Heute funktioniert gar nichts!' },
      },
    ],
  },

  // ─── B1 ───────────────────────────────────────────────────────────────

  fr_b1_01: {
    rule: {
      en: 'The **plus-que-parfait** is formed with the **imparfait** of **avoir**/**être** + past participle.\nIt expresses a past action completed before another past action.',
      es: 'El **plus-que-parfait** se forma con el **imparfait** de **avoir**/**être** + participio pasado.\nExpresa una acción pasada completada antes de otra acción pasada.',
      fr: 'Le **plus-que-parfait** se forme avec l\'**imparfait** de **avoir**/**être** + participe passé.\nIl exprime une action passée achevée avant une autre action passée.',
      de: 'Das **Plus-que-parfait** wird mit dem **Imparfait** von **avoir**/**être** + Partizip Perfekt gebildet.\nEs drückt eine abgeschlossene Handlung vor einer anderen vergangenen Handlung aus.',
    },
    examples: [
      {
        sentence: 'J\'avais déjà mangé quand il est arrivé.',
        translation: { en: 'I had already eaten when he arrived.', es: 'Ya había comido cuando él llegó.', fr: 'J\'avais déjà mangé quand il est arrivé.', de: 'Ich hatte schon gegessen, als er ankam.' },
      },
      {
        sentence: 'Elle était partie avant nous.',
        translation: { en: 'She had left before us.', es: 'Ella se había ido antes que nosotros.', fr: 'Elle était partie avant nous.', de: 'Sie war vor uns abgereist.' },
      },
    ],
  },

  fr_b1_02: {
    rule: {
      en: 'The **conditionnel présent** uses the **futur simple** stem + **imparfait** endings: -ais, -ais, -ait, -ions, -iez, -aient.\nIt expresses:\n• Hypotheses\n• Wishes\n• Polite requests',
      es: 'El **conditionnel présent** usa la raíz del **futur simple** + terminaciones del **imparfait**: -ais, -ais, -ait, -ions, -iez, -aient.\nExpresa:\n• Hipótesis\n• Deseos\n• Peticiones corteses',
      fr: 'Le **conditionnel présent** utilise le radical du **futur simple** + terminaisons de l\'**imparfait** : -ais, -ais, -ait, -ions, -iez, -aient.\nIl exprime :\n• Des hypothèses\n• Des souhaits\n• Des demandes polies',
      de: 'Das **Conditionnel présent** verwendet den **Futur-simple**-Stamm + **Imparfait**-Endungen: -ais, -ais, -ait, -ions, -iez, -aient.\nEs drückt aus:\n• Hypothesen\n• Wünsche\n• Höfliche Bitten',
    },
    examples: [
      {
        sentence: 'Je voudrais un café, s\'il vous plaît.',
        translation: { en: 'I would like a coffee, please.', es: 'Quisiera un café, por favor.', fr: 'Je voudrais un café, s\'il vous plaît.', de: 'Ich hätte gern einen Kaffee, bitte.' },
      },
      {
        sentence: 'Si j\'avais de l\'argent, je voyagerais.',
        translation: { en: 'If I had money, I would travel.', es: 'Si tuviera dinero, viajaría.', fr: 'Si j\'avais de l\'argent, je voyagerais.', de: 'Wenn ich Geld hätte, würde ich reisen.' },
      },
    ],
  },

  fr_b1_03: {
    rule: {
      en: 'The **subjonctif présent** is formed from the ils/elles stem of the present + -e, -es, -e, -ions, -iez, -ent.\nUsed after expressions of:\n• Will\n• Emotion\n• Doubt\n• Necessity',
      es: 'El **subjonctif présent** se forma a partir de la raíz de ils/elles en presente + -e, -es, -e, -ions, -iez, -ent.\nSe usa tras expresiones de:\n• Voluntad\n• Emoción\n• Duda\n• Necesidad',
      fr: 'Le **subjonctif présent** se forme à partir du radical de ils/elles au présent + -e, -es, -e, -ions, -iez, -ent.\nIl s\'emploie après les expressions de :\n• Volonté\n• Émotion\n• Doute\n• Nécessité',
      de: 'Der **Subjonctif présent** wird vom Ils/elles-Stamm des Präsens + -e, -es, -e, -ions, -iez, -ent gebildet.\nVerwendet nach Ausdrücken:\n• Des Willens\n• Der Emotion\n• Des Zweifels\n• Der Notwendigkeit',
    },
    examples: [
      {
        sentence: 'Il faut que tu viennes.',
        translation: { en: 'You must come.', es: 'Es necesario que vengas.', fr: 'Il faut que tu viennes.', de: 'Du musst kommen.' },
      },
      {
        sentence: 'Je veux que vous fassiez attention.',
        translation: { en: 'I want you to pay attention.', es: 'Quiero que prestéis atención.', fr: 'Je veux que vous fassiez attention.', de: 'Ich möchte, dass ihr aufpasst.' },
      },
    ],
  },

  fr_b1_04: {
    rule: {
      en: 'Common **subjunctive** triggers:\n• **il faut que**\n• **vouloir que**\n• **souhaiter que**\n• **douter que**\n• **avoir peur que**\n• **bien que**\n• **pour que**\n• **avant que**\n• **à moins que**',
      es: 'Desencadenantes comunes del **subjuntivo**:\n• **il faut que**\n• **vouloir que**\n• **souhaiter que**\n• **douter que**\n• **avoir peur que**\n• **bien que**\n• **pour que**\n• **avant que**\n• **à moins que**',
      fr: 'Déclencheurs courants du **subjonctif** :\n• **il faut que**\n• **vouloir que**\n• **souhaiter que**\n• **douter que**\n• **avoir peur que**\n• **bien que**\n• **pour que**\n• **avant que**\n• **à moins que**',
      de: 'Häufige **Subjonctif**-Auslöser:\n• **il faut que**\n• **vouloir que**\n• **souhaiter que**\n• **douter que**\n• **avoir peur que**\n• **bien que**\n• **pour que**\n• **avant que**\n• **à moins que**',
    },
    examples: [
      {
        sentence: 'Bien qu\'il pleuve, nous sortons.',
        translation: { en: 'Although it is raining, we are going out.', es: 'Aunque llueva, salimos.', fr: 'Bien qu\'il pleuve, nous sortons.', de: 'Obwohl es regnet, gehen wir raus.' },
      },
      {
        sentence: 'Je doute qu\'il soit là.',
        translation: { en: 'I doubt he is there.', es: 'Dudo que esté allí.', fr: 'Je doute qu\'il soit là.', de: 'Ich bezweifle, dass er da ist.' },
      },
    ],
  },

  fr_b1_05: {
    rule: {
      en: '**Indirect object pronouns** (COI) replace à + person: me, te, lui, nous, vous, leur.\nThey go before the verb.\nExample: "Je lui parle" = I speak to him/her.',
      es: 'Los **pronombres COI** reemplazan à + persona: me, te, lui, nous, vous, leur.\nVan antes del verbo.\nEjemplo: "Je lui parle" = Le hablo.',
      fr: 'Les **pronoms COI** remplacent à + personne : me, te, lui, nous, vous, leur.\nIls se placent avant le verbe.\nExemple : « Je lui parle » = Je parle à lui/elle.',
      de: '**Indirekte Objektpronomen** (COI) ersetzen à + Person: me, te, lui, nous, vous, leur.\nSie stehen vor dem Verb.\nBeispiel: "Je lui parle" = Ich spreche mit ihm/ihr.',
    },
    examples: [
      {
        sentence: 'Je lui téléphone chaque jour.',
        translation: { en: 'I call him/her every day.', es: 'Le llamo cada día.', fr: 'Je lui téléphone chaque jour.', de: 'Ich rufe ihn/sie jeden Tag an.' },
      },
      {
        sentence: 'Elle leur a donné un cadeau.',
        translation: { en: 'She gave them a gift.', es: 'Les dio un regalo.', fr: 'Elle leur a donné un cadeau.', de: 'Sie hat ihnen ein Geschenk gegeben.' },
      },
    ],
  },

  fr_b1_06: {
    rule: {
      en: 'The **imperative** has three forms: tu, nous, vous.\nFor **-er verbs**, the tu form drops the -s (parle!).\nIrregular:\n• **être**: sois, soyons, soyez\n• **avoir**: aie, ayons, ayez\n• **savoir**: sache, sachons, sachez',
      es: 'El **imperativo** tiene tres formas: tu, nous, vous.\nEn los verbos **-er**, la forma tu pierde la -s (parle!).\nIrregulares:\n• **être**: sois, soyons, soyez\n• **avoir**: aie, ayons, ayez\n• **savoir**: sache, sachons, sachez',
      fr: 'L\'**impératif** a trois formes : tu, nous, vous.\nPour les verbes en **-er**, la forme tu perd le -s (parle !).\nIrréguliers :\n• **être** : sois, soyons, soyez\n• **avoir** : aie, ayons, ayez\n• **savoir** : sache, sachons, sachez',
      de: 'Der **Imperativ** hat drei Formen: tu, nous, vous.\nBei **-er-Verben** fällt das -s der tu-Form weg (parle!).\nUnregelmäßig:\n• **être**: sois, soyons, soyez\n• **avoir**: aie, ayons, ayez\n• **savoir**: sache, sachons, sachez',
    },
    examples: [
      {
        sentence: 'Parle plus fort !',
        translation: { en: 'Speak louder!', es: '¡Habla más fuerte!', fr: 'Parle plus fort !', de: 'Sprich lauter!' },
      },
      {
        sentence: 'Soyez patients !',
        translation: { en: 'Be patient!', es: '¡Sed pacientes!', fr: 'Soyez patients !', de: 'Seid geduldig!' },
      },
      {
        sentence: 'Finissons ce travail.',
        translation: { en: 'Let\'s finish this work.', es: 'Terminemos este trabajo.', fr: 'Finissons ce travail.', de: 'Beenden wir diese Arbeit.' },
      },
    ],
  },

  fr_b1_07: {
    rule: {
      en: 'Key **prepositions**:\n• **à** — destination, time\n• **de** — origin, possession\n• **en** — country/fem., duration\n• **dans** — inside, future time\n• **pour** — purpose\n• **par** — means, by\n• **avec** — with',
      es: '**Preposiciones** clave:\n• **à** — destino, hora\n• **de** — origen, posesión\n• **en** — país/fem., duración\n• **dans** — dentro, tiempo futuro\n• **pour** — propósito\n• **par** — medio, por\n• **avec** — con',
      fr: '**Prépositions** clés :\n• **à** — destination, heure\n• **de** — origine, possession\n• **en** — pays/fém., durée\n• **dans** — intérieur, temps futur\n• **pour** — but\n• **par** — moyen, par\n• **avec** — avec',
      de: 'Wichtige **Präpositionen**:\n• **à** — Ziel, Uhrzeit\n• **de** — Herkunft, Besitz\n• **en** — Land/fem., Dauer\n• **dans** — innen, zukünftige Zeit\n• **pour** — Zweck\n• **par** — Mittel, durch\n• **avec** — mit',
    },
    examples: [
      {
        sentence: 'Je vais à Paris en train.',
        translation: { en: 'I go to Paris by train.', es: 'Voy a París en tren.', fr: 'Je vais à Paris en train.', de: 'Ich fahre mit dem Zug nach Paris.' },
      },
      {
        sentence: 'Il travaille dans un bureau.',
        translation: { en: 'He works in an office.', es: 'Trabaja en una oficina.', fr: 'Il travaille dans un bureau.', de: 'Er arbeitet in einem Büro.' },
      },
      {
        sentence: 'Ce livre est pour toi.',
        translation: { en: 'This book is for you.', es: 'Este libro es para ti.', fr: 'Ce livre est pour toi.', de: 'Dieses Buch ist für dich.' },
      },
    ],
  },

  fr_b1_08: {
    rule: {
      en: 'In complex narratives:\n• **Imparfait** for simultaneous/background actions\n• **Passé composé** for the main events\nWith **pendant que**, use **imparfait**.\nWith **quand/lorsque**, either tense is possible depending on meaning.',
      es: 'En relatos complejos:\n• **Imparfait** para acciones simultáneas/de fondo\n• **Passé composé** para los eventos principales\nCon **pendant que** se usa **imparfait**.\nCon **quand/lorsque** ambos tiempos son posibles según el significado.',
      fr: 'Dans les récits complexes :\n• **Imparfait** pour les actions simultanées/d\'arrière-plan\n• **Passé composé** pour les événements principaux\nAvec **pendant que**, on utilise l\'**imparfait**.\nAvec **quand/lorsque**, les deux temps sont possibles selon le sens.',
      de: 'In komplexen Erzählungen:\n• **Imparfait** für gleichzeitige/Hintergrundhandlungen\n• **Passé composé** für die Hauptereignisse\nMit **pendant que** verwendet man **Imparfait**.\nMit **quand/lorsque** sind beide Zeiten je nach Bedeutung möglich.',
    },
    examples: [
      {
        sentence: 'Pendant qu\'il dormait, quelqu\'un a frappé à la porte.',
        translation: { en: 'While he was sleeping, someone knocked on the door.', es: 'Mientras dormía, alguien llamó a la puerta.', fr: 'Pendant qu\'il dormait, quelqu\'un a frappé à la porte.', de: 'Während er schlief, klopfte jemand an die Tür.' },
      },
      {
        sentence: 'Quand je suis rentré, ma femme regardait la télé.',
        translation: { en: 'When I came home, my wife was watching TV.', es: 'Cuando volví, mi mujer veía la tele.', fr: 'Quand je suis rentré, ma femme regardait la télé.', de: 'Als ich nach Hause kam, sah meine Frau fern.' },
      },
    ],
  },

  fr_b1_09: {
    rule: {
      en: '**Relative pronouns** connect clauses:\n• **qui** — subject\n• **que/qu\'** — direct object\n• **où** — place/time\n• **dont** — replaces "de" complements (parler de, avoir besoin de, se souvenir de)',
      es: 'Los **pronombres relativos** conectan cláusulas:\n• **qui** — sujeto\n• **que/qu\'** — objeto directo\n• **où** — lugar/tiempo\n• **dont** — reemplaza complementos con "de" (parler de, avoir besoin de)',
      fr: 'Les **pronoms relatifs** relient les propositions :\n• **qui** — sujet\n• **que/qu\'** — objet direct\n• **où** — lieu/temps\n• **dont** — remplace les compléments en "de" (parler de, avoir besoin de)',
      de: '**Relativpronomen** verbinden Sätze:\n• **qui** — Subjekt\n• **que/qu\'** — direktes Objekt\n• **où** — Ort/Zeit\n• **dont** — ersetzt "de"-Ergänzungen (parler de, avoir besoin de)',
    },
    examples: [
      {
        sentence: 'L\'homme qui parle est mon pere.',
        translation: { en: 'The man who is speaking is my father.', es: 'El hombre que habla es mi padre.', fr: 'L\'homme qui parle est mon pere.', de: 'Der Mann, der spricht, ist mein Vater.' },
      },
      {
        sentence: 'Le livre dont j\'ai besoin est cher.',
        translation: { en: 'The book I need is expensive.', es: 'El libro que necesito es caro.', fr: 'Le livre dont j\'ai besoin est cher.', de: 'Das Buch, das ich brauche, ist teuer.' },
      },
      {
        sentence: 'La ville ou je suis ne est petite.',
        translation: { en: 'The city where I was born is small.', es: 'La ciudad donde naci es pequena.', fr: 'La ville ou je suis ne est petite.', de: 'Die Stadt, in der ich geboren wurde, ist klein.' },
      },
    ],
  },

  fr_b1_12: {
    rule: {
      en: '**"Depuis"** expresses ongoing duration — and French uses the **PRESENT tense** (not past!):\n• **Depuis + present:** "J\'habite ici depuis cinq ans" = I\'ve been living here for 5 years. (PRESENT in French!)\n• **Depuis + point in time:** "Je travaille ici depuis 2020" = I\'ve been working here since 2020.\n• **Depuis que + present:** "Depuis qu\'il vit ici, il est heureux." = Since he\'s been living here, he\'s happy.\n• **Il y a…que / Ça fait…que + present:** "Il y a trois ans que j\'étudie le français" = same as "depuis."\n• **Pendant** (completed duration): "J\'ai étudié pendant deux heures" = I studied for 2 hours (finished).\n**Key contrast:** "depuis" (ongoing, present tense) vs. "pendant" (completed, past tense) vs. "il y a" (ago, past tense).\n**For German speakers:** German uses "seit + Präsens" — French also uses present tense with "depuis." But "pendant" = "X lang" (completed).',
      es: '**"Depuis"** expresa duración continua — y el francés usa el **PRESENTE** (¡no el pasado!):\n• **Depuis + presente:** "J\'habite ici depuis cinq ans" = Vivo aquí desde hace 5 años.\n• **Depuis + punto en el tiempo:** "Je travaille ici depuis 2020."\n• **Depuis que + presente:** "Depuis qu\'il vit ici, il est heureux."\n• **Pendant** (duración completada): "J\'ai étudié pendant deux heures" = Estudié durante 2 horas.\n**Contraste clave:** depuis (continuo, presente) vs. pendant (completado, pasado) vs. il y a (hace, pasado).',
      fr: '**« Depuis »** exprime la durée en cours — avec le **PRÉSENT** (pas le passé !) :\n• **Depuis + présent :** « J\'habite ici depuis cinq ans. »\n• **Depuis + moment précis :** « Je travaille ici depuis 2020. »\n• **Depuis que + présent :** « Depuis qu\'il vit ici, il est heureux. »\n• **Il y a…que / Ça fait…que + présent :** « Il y a trois ans que j\'étudie le français. »\n• **Pendant** (durée achevée) : « J\'ai étudié pendant deux heures » (terminé).\n**Contraste clé :** depuis (en cours, présent) vs. pendant (achevé, passé) vs. il y a (passé révolu).',
      de: '**„Depuis"** drückt eine andauernde Dauer aus — und Französisch nutzt das **PRÄSENS** (nicht die Vergangenheit!):\n• **Depuis + Präsens:** „J\'habite ici depuis cinq ans" = Ich wohne seit 5 Jahren hier. (PRÄSENS im Französischen!)\n• **Depuis + Zeitpunkt:** „Je travaille ici depuis 2020" = Ich arbeite seit 2020 hier.\n• **Depuis que + Präsens:** „Depuis qu\'il vit ici, il est heureux" = Seit er hier lebt, ist er glücklich.\n• **Il y a…que / Ça fait…que + Präsens:** „Il y a trois ans que j\'étudie le français" = dasselbe wie „depuis."\n• **Pendant** (abgeschlossene Dauer): „J\'ai étudié pendant deux heures" = Ich habe 2 Stunden lang gelernt (fertig).\n**Wichtig für Deutsche:** Deutsch nutzt „seit + Präsens" — Französisch AUCH Präsens mit „depuis." Aber „pendant" = „X lang" (abgeschlossen).',
    },
    examples: [
      {
        sentence: 'J\'apprends le français depuis trois ans.',
        translation: { en: 'I\'ve been learning French for three years.', es: 'Estudio francés desde hace tres años.', fr: 'J\'apprends le français depuis trois ans.', de: 'Ich lerne seit drei Jahren Französisch.' },
      },
      {
        sentence: 'Depuis qu\'elle est partie, il ne mange plus.',
        translation: { en: 'Since she left, he no longer eats.', es: 'Desde que ella se fue, él ya no come.', fr: 'Depuis qu\'elle est partie, il ne mange plus.', de: 'Seit sie weggegangen ist, isst er nicht mehr.' },
      },
      {
        sentence: 'J\'ai travaillé pendant huit heures hier.',
        translation: { en: 'I worked for eight hours yesterday.', es: 'Trabajé durante ocho horas ayer.', fr: 'J\'ai travaillé pendant huit heures hier.', de: 'Ich habe gestern acht Stunden gearbeitet.' },
      },
    ],
  },

  fr_b1_13: {
    rule: {
      en: '**"Manquer"** has THREE distinct meanings — and the most confusing one REVERSES the subject:\n• (1) **Manquer à** (miss someone) — **REVERSED SUBJECT:** "Tu me manques" = I miss you (literally: "You are missing to me"). The MISSED person is the subject!\n→ "Mes parents me manquent" = I miss my parents (parents = subject, plural!)\n→ "La France lui manque" = He misses France (France = subject!)\n• (2) **Manquer de** (lack): "Il manque de courage" = He lacks courage.\n• (3) **Manquer** (miss/fail to catch): "J\'ai manqué le train" = I missed the train.\n• (4) **Il manque** (impersonal — sth is missing): "Il manque deux chaises" = Two chairs are missing.\n**Critical for German/English speakers:** "Je te manque" does NOT mean "I miss you" — it means "You miss ME." To say "I miss you" → "Tu me manques."',
      es: '**"Manquer"** tiene TRES significados — y el más confuso INVIERTE el sujeto:\n• (1) **Manquer à** (echar de menos) — **SUJETO INVERTIDO:** "Tu me manques" = Te echo de menos (literal: "Tú me faltas"). ¡La persona extrañada es el sujeto!\n→ "Mes parents me manquent" = Echo de menos a mis padres.\n→ "La France lui manque" = Echa de menos Francia.\n• (2) **Manquer de** (carecer): "Il manque de courage."\n• (3) **Manquer** (perder): "J\'ai manqué le train."\n• (4) **Il manque** (impersonal): "Il manque deux chaises."',
      fr: '**« Manquer »** a TROIS sens distincts — le plus déroutant INVERSE le sujet :\n• (1) **Manquer à** (avoir la nostalgie de) — **SUJET INVERSÉ :** « Tu me manques » = Je t\'ai manqué ? NON ! = Je ressens ton absence. C\'est TOI qui es le sujet grammatical !\n→ « Mes parents me manquent » = Je ressens l\'absence de mes parents.\n→ « La France lui manque » = Il ressent l\'absence de la France.\n• (2) **Manquer de** (ne pas avoir assez) : « Il manque de courage. »\n• (3) **Manquer** (rater) : « J\'ai manqué le train. »\n• (4) **Il manque** (impersonnel) : « Il manque deux chaises. »',
      de: '**„Manquer"** hat DREI verschiedene Bedeutungen — und die verwirrendste KEHRT das Subjekt um:\n• (1) **Manquer à** (vermissen) — **UMGEKEHRTES SUBJEKT:** „Tu me manques" = Ich vermisse dich (wörtlich: „Du fehlst mir"). Die VERMISSTE Person ist das Subjekt!\n→ „Mes parents me manquent" = Ich vermisse meine Eltern (Eltern = Subjekt, Plural!)\n→ „La France lui manque" = Er vermisst Frankreich (Frankreich = Subjekt!)\n• (2) **Manquer de** (mangeln an): „Il manque de courage" = Es mangelt ihm an Mut.\n• (3) **Manquer** (verpassen): „J\'ai manqué le train" = Ich habe den Zug verpasst.\n• (4) **Il manque** (unpersönlich — fehlen): „Il manque deux chaises" = Es fehlen zwei Stühle.\n**Kritisch für Deutsche:** „Je te manque" heißt NICHT „Ich vermisse dich" — es heißt „Du vermisst MICH." Um „Ich vermisse dich" zu sagen → „Tu me manques."',
    },
    examples: [
      {
        sentence: 'Tu me manques beaucoup.',
        translation: { en: 'I miss you a lot.', es: 'Te echo mucho de menos.', fr: 'Tu me manques beaucoup.', de: 'Ich vermisse dich sehr.' },
      },
      {
        sentence: 'Mes amis me manquent depuis que j\'ai déménagé.',
        translation: { en: 'I\'ve been missing my friends since I moved.', es: 'Echo de menos a mis amigos desde que me mudé.', fr: 'Mes amis me manquent depuis que j\'ai déménagé.', de: 'Ich vermisse meine Freunde, seit ich umgezogen bin.' },
      },
      {
        sentence: 'J\'ai manqué le bus ce matin.',
        translation: { en: 'I missed the bus this morning.', es: 'Perdí el autobús esta mañana.', fr: 'J\'ai manqué le bus ce matin.', de: 'Ich habe heute Morgen den Bus verpasst.' },
      },
    ],
  },

  fr_b1_14: {
    rule: {
      en: 'The **impératif nous** (1st person plural imperative) = "Let\'s…" in French:\n• **Regular -er:** Mangeons ! (Let\'s eat!) — same as present nous form without "nous."\n• **Regular -ir:** Finissons ! (Let\'s finish!)\n• **Regular -re:** Attendons ! (Let\'s wait!)\n• **Irregular:** Allons ! Soyons ! Ayons ! Sachons ! Faisons !\n• **With y/en:** Allons-y ! (Let\'s go!) — hyphen required.\n• **Negative:** N\'en parlons pas ! (Let\'s not talk about it!) — ne…pas wraps the verb.\n• **Reflexive:** Levons-nous ! (Let\'s get up!) — pronoun after with hyphen.\n• **Negative reflexive:** Ne nous disputons pas ! — "nous" goes before the verb in negative.\n**For German speakers:** German uses "Lass uns + Infinitiv." French uses a VERB FORM (1st person plural imperative) — no "laisser" needed. "Mangeons !" NOT *"Laissons-nous manger !"',
      es: 'El **imperativo nosotros** (1.ª persona plural) = "Vamos a…" en francés:\n• **Regular -er:** Mangeons ! = ¡Comamos!\n• **Regular -ir:** Finissons ! = ¡Terminemos!\n• **Regular -re:** Attendons ! = ¡Esperemos!\n• **Irregular:** Allons ! Soyons ! Ayons ! Sachons ! Faisons !\n• **Con y/en:** Allons-y ! — guión obligatorio.\n• **Negativo:** N\'en parlons pas ! — ne…pas envuelve el verbo.\n• **Reflexivo:** Levons-nous ! — pronombre después con guión.\n• **Negativo reflexivo:** Ne nous disputons pas ! — "nous" va antes del verbo.',
      fr: 'L\'**impératif nous** (1re personne du pluriel) = « Allons… / Faisons… » :\n• **Régulier -er :** Mangeons !\n• **Régulier -ir :** Finissons !\n• **Régulier -re :** Attendons !\n• **Irrégulier :** Allons ! Soyons ! Ayons ! Sachons ! Faisons !\n• **Avec y/en :** Allons-y ! — trait d\'union obligatoire.\n• **Négatif :** N\'en parlons pas ! — ne…pas entoure le verbe.\n• **Réfléchi :** Levons-nous ! — pronom après avec trait d\'union.\n• **Négatif réfléchi :** Ne nous disputons pas ! — « nous » devant le verbe au négatif.',
      de: 'Der **Impératif nous** (1. Person Plural Imperativ) = „Lass uns…" im Französischen:\n• **Regelmäßig -er:** Mangeons ! (Essen wir!) — gleiche Form wie Présent nous ohne „nous."\n• **Regelmäßig -ir:** Finissons ! (Beenden wir!)\n• **Regelmäßig -re:** Attendons ! (Warten wir!)\n• **Unregelmäßig:** Allons ! Soyons ! Ayons ! Sachons ! Faisons !\n• **Mit y/en:** Allons-y ! (Gehen wir!) — Bindestrich erforderlich.\n• **Negativ:** N\'en parlons pas ! (Sprechen wir nicht darüber!) — ne…pas umschließt das Verb.\n• **Reflexiv:** Levons-nous ! (Stehen wir auf!) — Pronomen nach dem Verb mit Bindestrich.\n• **Negativ reflexiv:** Ne nous disputons pas ! — „nous" steht VOR dem Verb im Negativen.\n**Für Deutsche:** Deutsch nutzt „Lass uns + Infinitiv." Französisch nutzt eine VERBFORM (1. Person Plural Imperativ) — kein „laisser" nötig. „Mangeons !" NICHT *„Laissons-nous manger !"',
    },
    examples: [
      {
        sentence: 'Allons-y ! C\'est l\'heure.',
        translation: { en: 'Let\'s go! It\'s time.', es: '¡Vámonos! Es la hora.', fr: 'Allons-y ! C\'est l\'heure.', de: 'Los geht\'s! Es ist soweit.' },
      },
      {
        sentence: 'Mangeons ensemble ce soir.',
        translation: { en: 'Let\'s eat together tonight.', es: 'Comamos juntos esta noche.', fr: 'Mangeons ensemble ce soir.', de: 'Lass uns heute Abend zusammen essen.' },
      },
      {
        sentence: 'Ne nous inquiétons pas pour le moment.',
        translation: { en: 'Let\'s not worry for now.', es: 'No nos preocupemos por ahora.', fr: 'Ne nous inquiétons pas pour le moment.', de: 'Machen wir uns erstmal keine Sorgen.' },
      },
    ],
  },

  // ─── B2 ───────────────────────────────────────────────────────────────

  fr_b2_01: {
    rule: {
      en: 'The **subjonctif imparfait** is formed from the **passé simple** stem + -sse, -sses, -^t, -ssions, -ssiez, -ssent.\nIt is literary and mainly found in formal writing.',
      es: 'El **subjonctif imparfait** se forma a partir de la raíz del **passé simple** + -sse, -sses, -^t, -ssions, -ssiez, -ssent.\nEs literario y se encuentra sobre todo en escritura formal.',
      fr: 'Le **subjonctif imparfait** se forme à partir du radical du **passé simple** + -sse, -sses, -^t, -ssions, -ssiez, -ssent.\nIl est littéraire et se trouve surtout dans l\'écriture formelle.',
      de: 'Der **Subjonctif imparfait** wird vom **Passé-simple**-Stamm + -sse, -sses, -^t, -ssions, -ssiez, -ssent gebildet.\nEr ist literarisch und kommt hauptsächlich in formeller Schriftsprache vor.',
    },
    examples: [
      {
        sentence: 'Il fallait qu\'il parlât plus fort.',
        translation: { en: 'He needed to speak louder.', es: 'Era necesario que hablara más fuerte.', fr: 'Il fallait qu\'il parlât plus fort.', de: 'Er musste lauter sprechen.' },
      },
      {
        sentence: 'Je souhaitais qu\'elle vînt avec nous.',
        translation: { en: 'I wished she would come with us.', es: 'Deseaba que viniera con nosotros.', fr: 'Je souhaitais qu\'elle vînt avec nous.', de: 'Ich wünschte, sie käme mit uns.' },
      },
    ],
  },

  fr_b2_02: {
    rule: {
      en: 'The **conditionnel passé** is formed with the **conditionnel présent** of **avoir**/**être** + past participle.\nIt expresses:\n• Unrealized past conditions\n• Regrets',
      es: 'El **conditionnel passé** se forma con el **conditionnel présent** de **avoir**/**être** + participio pasado.\nExpresa:\n• Condiciones pasadas no realizadas\n• Arrepentimientos',
      fr: 'Le **conditionnel passé** se forme avec le **conditionnel présent** de **avoir**/**être** + participe passé.\nIl exprime :\n• Des conditions passées non réalisées\n• Des regrets',
      de: 'Das **Conditionnel passé** wird mit dem **Conditionnel présent** von **avoir**/**être** + Partizip Perfekt gebildet.\nEs drückt aus:\n• Nicht verwirklichte vergangene Bedingungen\n• Bedauern',
    },
    examples: [
      {
        sentence: 'J\'aurais voulu venir, mais j\'étais malade.',
        translation: { en: 'I would have liked to come, but I was sick.', es: 'Habría querido venir, pero estaba enfermo.', fr: 'J\'aurais voulu venir, mais j\'étais malade.', de: 'Ich hätte kommen wollen, aber ich war krank.' },
      },
      {
        sentence: 'Si tu avais étudié, tu aurais réussi.',
        translation: { en: 'If you had studied, you would have passed.', es: 'Si hubieras estudiado, habrías aprobado.', fr: 'Si tu avais étudié, tu aurais réussi.', de: 'Wenn du gelernt hättest, hättest du bestanden.' },
      },
    ],
  },

  fr_b2_03: {
    rule: {
      en: 'The **subjonctif passé** is formed with the **subjonctif présent** of **avoir**/**être** + past participle.\nIt expresses completed actions in subjunctive clauses.',
      es: 'El **subjonctif passé** se forma con el **subjonctif présent** de **avoir**/**être** + participio pasado.\nExpresa acciones completadas en cláusulas subjuntivas.',
      fr: 'Le **subjonctif passé** se forme avec le **subjonctif présent** de **avoir**/**être** + participe passé.\nIl exprime des actions achevées dans des propositions au subjonctif.',
      de: 'Der **Subjonctif passé** wird mit dem **Subjonctif présent** von **avoir**/**être** + Partizip Perfekt gebildet.\nEr drückt abgeschlossene Handlungen in Subjonctif-Sätzen aus.',
    },
    examples: [
      {
        sentence: 'Je suis content que tu aies réussi.',
        translation: { en: 'I am glad you succeeded.', es: 'Me alegra que hayas tenido éxito.', fr: 'Je suis content que tu aies réussi.', de: 'Ich bin froh, dass du es geschafft hast.' },
      },
      {
        sentence: 'Il est possible qu\'ils soient déjà partis.',
        translation: { en: 'It is possible they have already left.', es: 'Es posible que ya se hayan ido.', fr: 'Il est possible qu\'ils soient déjà partis.', de: 'Es ist möglich, dass sie schon abgereist sind.' },
      },
    ],
  },

  fr_b2_04: {
    rule: {
      en: '**Subjunctive** after:\n• douter que, vouloir que, il faut que, bien que, pour que\n**Indicative** after:\n• penser que (affirm.), croire que (affirm.), il est certain que, parce que, après que',
      es: '**Subjuntivo** tras:\n• douter que, vouloir que, il faut que, bien que, pour que\n**Indicativo** tras:\n• penser que (afirm.), croire que (afirm.), il est certain que, parce que, après que',
      fr: '**Subjonctif** après :\n• douter que, vouloir que, il faut que, bien que, pour que\n**Indicatif** après :\n• penser que (affirm.), croire que (affirm.), il est certain que, parce que, après que',
      de: '**Subjonctif** nach:\n• douter que, vouloir que, il faut que, bien que, pour que\n**Indikativ** nach:\n• penser que (bejahend), croire que (bejahend), il est certain que, parce que, après que',
    },
    examples: [
      {
        sentence: 'Je pense qu\'il a raison.',
        translation: { en: 'I think he is right.', es: 'Creo que tiene razón.', fr: 'Je pense qu\'il a raison.', de: 'Ich denke, er hat recht.' },
      },
      {
        sentence: 'Je ne pense pas qu\'il ait raison.',
        translation: { en: 'I don\'t think he is right.', es: 'No creo que tenga razón.', fr: 'Je ne pense pas qu\'il ait raison.', de: 'Ich glaube nicht, dass er recht hat.' },
      },
    ],
  },

  fr_b2_05: {
    rule: {
      en: 'The **gérondif** (en + present participle) expresses simultaneity or manner: "en marchant" = while walking.\nThe **infinitive** is used after prepositions (pour, sans, avant de) and as a noun.',
      es: 'El **gérondif** (en + participio presente) expresa simultaneidad o manera: "en marchant" = mientras camina.\nEl **infinitivo** se usa tras preposiciones (pour, sans, avant de) y como sustantivo.',
      fr: 'Le **gérondif** (en + participe présent) exprime la simultanéité ou la manière : « en marchant » = en marchant.\nL\'**infinitif** s\'emploie après les prépositions (pour, sans, avant de) et comme nom.',
      de: 'Das **Gérondif** (en + Partizip Präsens) drückt Gleichzeitigkeit oder Art und Weise aus: "en marchant" = beim Gehen.\nDer **Infinitiv** wird nach Präpositionen (pour, sans, avant de) und als Nomen verwendet.',
    },
    examples: [
      {
        sentence: 'Il écoute de la musique en travaillant.',
        translation: { en: 'He listens to music while working.', es: 'Escucha música mientras trabaja.', fr: 'Il écoute de la musique en travaillant.', de: 'Er hört Musik beim Arbeiten.' },
      },
      {
        sentence: 'Pour réussir, il faut travailler.',
        translation: { en: 'To succeed, one must work.', es: 'Para tener éxito, hay que trabajar.', fr: 'Pour réussir, il faut travailler.', de: 'Um Erfolg zu haben, muss man arbeiten.' },
      },
    ],
  },

  fr_b2_06: {
    rule: {
      en: 'Tricky **prepositions**:\n• **jouer à** (sport/game) vs **jouer de** (instrument)\n• **penser à** (think about) vs **penser de** (have opinion)\n• **se souvenir de** vs **se rappeler** (no prep.)',
      es: '**Preposiciones** difíciles:\n• **jouer à** (deporte/juego) vs **jouer de** (instrumento)\n• **penser à** (pensar en) vs **penser de** (opinar)\n• **se souvenir de** vs **se rappeler** (sin prep.)',
      fr: '**Prépositions** délicates :\n• **jouer à** (sport/jeu) vs **jouer de** (instrument)\n• **penser à** (penser à) vs **penser de** (avoir une opinion)\n• **se souvenir de** vs **se rappeler** (sans prép.)',
      de: 'Schwierige **Präpositionen**:\n• **jouer à** (Sport/Spiel) vs **jouer de** (Instrument)\n• **penser à** (denken an) vs **penser de** (meinen über)\n• **se souvenir de** vs **se rappeler** (ohne Präp.)',
    },
    examples: [
      {
        sentence: 'Elle joue du piano et au tennis.',
        translation: { en: 'She plays the piano and tennis.', es: 'Ella toca el piano y juega al tenis.', fr: 'Elle joue du piano et au tennis.', de: 'Sie spielt Klavier und Tennis.' },
      },
      {
        sentence: 'Je pense à toi. Que penses-tu de ce film ?',
        translation: { en: 'I think about you. What do you think of this movie?', es: 'Pienso en ti. ¿Qué opinas de esta película?', fr: 'Je pense à toi. Que penses-tu de ce film ?', de: 'Ich denke an dich. Was hältst du von diesem Film?' },
      },
    ],
  },

  fr_b2_07: {
    rule: {
      en: 'The **passé simple** is a literary past tense.\nRegular endings:\n• **-er** → -ai, -as, -a, -âmes, -âtes, -èrent\n• **-ir/-re** → -is, -is, -it, -îmes, -îtes, -irent\nUsed in novels, history, and formal texts.',
      es: 'El **passé simple** es un tiempo pasado literario.\nTerminaciones regulares:\n• **-er** → -ai, -as, -a, -âmes, -âtes, -èrent\n• **-ir/-re** → -is, -is, -it, -îmes, -îtes, -irent\nSe usa en novelas, historia y textos formales.',
      fr: 'Le **passé simple** est un temps du passé littéraire.\nTerminaisons régulières :\n• **-er** → -ai, -as, -a, -âmes, -âtes, -èrent\n• **-ir/-re** → -is, -is, -it, -îmes, -îtes, -irent\nIl s\'emploie dans les romans, l\'histoire et les textes formels.',
      de: 'Das **Passé simple** ist eine literarische Vergangenheitsform.\nRegelmäßige Endungen:\n• **-er** → -ai, -as, -a, -âmes, -âtes, -èrent\n• **-ir/-re** → -is, -is, -it, -îmes, -îtes, -irent\nVerwendet in Romanen, Geschichte und formellen Texten.',
    },
    examples: [
      {
        sentence: 'Il parla longtemps et sortit.',
        translation: { en: 'He spoke for a long time and went out.', es: 'Habló mucho tiempo y salió.', fr: 'Il parla longtemps et sortit.', de: 'Er sprach lange und ging hinaus.' },
      },
      {
        sentence: 'Elles arrivèrent à midi.',
        translation: { en: 'They arrived at noon.', es: 'Llegaron a mediodía.', fr: 'Elles arrivèrent à midi.', de: 'Sie kamen mittags an.' },
      },
    ],
  },

  fr_b2_10: {
    rule: {
      en: 'The **causative construction** with **faire/laisser + infinitive:**\n• **Faire + infinitive** (make/have someone do sth): "Je fais réparer ma voiture" = I\'m having my car repaired.\n• **Faire + infinitive + à** (with indirect object): "J\'ai fait lire le texte aux élèves" = I had the students read the text.\n• **Faire + infinitive + par** (by agent): "J\'ai fait écrire la lettre par mon assistant" = I had the letter written by my assistant.\n• **Laisser + infinitive** (let/allow): "Laisse-moi parler !" = Let me speak!\n• **Se faire + infinitive** (passive causative): "Elle s\'est fait couper les cheveux" = She had her hair cut.\n• **Se laisser + infinitive** (allow oneself): "Il se laisse convaincre" = He lets himself be convinced.\n**Pronoun placement:** Pronouns go BEFORE "faire/laisser": "Je le fais travailler" (NOT *"Je fais le travailler").\n**For German speakers:** German "lassen" covers both "faire" (cause) AND "laisser" (allow). In French, they are distinct verbs!',
      es: 'La **construcción causativa** con **faire/laisser + infinitivo:**\n• **Faire + infinitivo** (hacer que alguien haga algo): "Je fais réparer ma voiture."\n• **Laisser + infinitivo** (dejar/permitir): "Laisse-moi parler !"\n• **Se faire + infinitivo** (causativo pasivo): "Elle s\'est fait couper les cheveux."\n**Pronombres:** van ANTES de faire/laisser: "Je le fais travailler."',
      fr: 'La **construction causative** avec **faire/laisser + infinitif :**\n• **Faire + infinitif** (faire faire qqch) : « Je fais réparer ma voiture. »\n• **Faire + infinitif + à** (COI) : « J\'ai fait lire le texte aux élèves. »\n• **Faire + infinitif + par** (agent) : « J\'ai fait écrire la lettre par mon assistant. »\n• **Laisser + infinitif** (permettre) : « Laisse-moi parler ! »\n• **Se faire + infinitif** (passif) : « Elle s\'est fait couper les cheveux. »\n• **Se laisser + infinitif** : « Il se laisse convaincre. »\n**Pronoms :** devant faire/laisser : « Je le fais travailler » (PAS *« Je fais le travailler »).',
      de: 'Die **Kausativkonstruktion** mit **faire/laisser + Infinitiv:**\n• **Faire + Infinitiv** (veranlassen/machen lassen): „Je fais réparer ma voiture" = Ich lasse mein Auto reparieren.\n• **Faire + Infinitiv + à** (mit indirektem Objekt): „J\'ai fait lire le texte aux élèves" = Ich ließ die Schüler den Text lesen.\n• **Faire + Infinitiv + par** (durch Agens): „J\'ai fait écrire la lettre par mon assistant" = Ich ließ den Brief von meinem Assistenten schreiben.\n• **Laisser + Infinitiv** (erlauben/zulassen): „Laisse-moi parler !" = Lass mich reden!\n• **Se faire + Infinitiv** (passiver Kausativ): „Elle s\'est fait couper les cheveux" = Sie hat sich die Haare schneiden lassen.\n• **Se laisser + Infinitiv** (sich etw. gefallen lassen): „Il se laisse convaincre" = Er lässt sich überzeugen.\n**Pronomen:** stehen VOR faire/laisser: „Je le fais travailler" (NICHT *„Je fais le travailler").\n**Für Deutsche:** Deutsch „lassen" deckt BEIDES ab — „faire" (veranlassen) UND „laisser" (erlauben). Im Französischen sind es verschiedene Verben!',
    },
    examples: [
      {
        sentence: 'Je fais réparer ma voiture chez le garagiste.',
        translation: { en: 'I\'m having my car repaired at the mechanic\'s.', es: 'Hago reparar mi coche en el taller.', fr: 'Je fais réparer ma voiture chez le garagiste.', de: 'Ich lasse mein Auto in der Werkstatt reparieren.' },
      },
      {
        sentence: 'Elle s\'est fait couper les cheveux hier.',
        translation: { en: 'She had her hair cut yesterday.', es: 'Se hizo cortar el pelo ayer.', fr: 'Elle s\'est fait couper les cheveux hier.', de: 'Sie hat sich gestern die Haare schneiden lassen.' },
      },
      {
        sentence: 'Laisse-les jouer dehors, il fait beau.',
        translation: { en: 'Let them play outside, the weather is nice.', es: 'Déjalos jugar afuera, hace buen tiempo.', fr: 'Laisse-les jouer dehors, il fait beau.', de: 'Lass sie draußen spielen, das Wetter ist schön.' },
      },
    ],
  },

  fr_b2_11: {
    rule: {
      en: 'Past participle agreement in French depends on the auxiliary:\n• **Être + participle**: ALWAYS agrees with the subject — "Elle est partie", "Ils sont arrivés".\n• **Avoir + participle**: agrees ONLY when the COD (direct object) precedes the verb — "La lettre que j\'ai écrite" but "J\'ai écrit une lettre".\n• **Reflexive verbs**: if se = COD, agree — "Elle s\'est regardée". If se = COI (e.g., body parts), no agreement — "Elle s\'est lavé les mains".\n• **Téléphoner à, parler à, etc.**: se is COI → no agreement — "Elles se sont téléphoné".',
      es: 'La concordancia del participio pasado en francés depende del auxiliar:\n• **Être + participio**: concuerda SIEMPRE con el sujeto — "Elle est partie", "Ils sont arrivés".\n• **Avoir + participio**: concuerda SOLO cuando el COD (objeto directo) precede al verbo — "La lettre que j\'ai écrite" pero "J\'ai écrit une lettre".\n• **Verbos reflexivos**: si se = COD, concuerda — "Elle s\'est regardée". Si se = COI (partes del cuerpo), sin concordancia — "Elle s\'est lavé les mains".\n• **Téléphoner à, parler à, etc.**: se es COI → sin concordancia — "Elles se sont téléphoné".',
      fr: 'L\'accord du participe passé dépend de l\'auxiliaire :\n• **Être + participe** : s\'accorde TOUJOURS avec le sujet — « Elle est partie », « Ils sont arrivés ».\n• **Avoir + participe** : s\'accorde UNIQUEMENT quand le COD précède le verbe — « La lettre que j\'ai écrite » mais « J\'ai écrit une lettre ».\n• **Verbes pronominaux** : si se = COD, accord — « Elle s\'est regardée ». Si se = COI (parties du corps), pas d\'accord — « Elle s\'est lavé les mains ».\n• **Téléphoner à, parler à, etc.** : se est COI → pas d\'accord — « Elles se sont téléphoné ».',
      de: 'Die Partizip-Kongruenz im Französischen hängt vom Hilfsverb ab:\n• **Être + Partizip**: stimmt IMMER mit dem Subjekt überein — "Elle est partie", "Ils sont arrivés".\n• **Avoir + Partizip**: stimmt NUR überein, wenn das COD (direktes Objekt) vor dem Verb steht — "La lettre que j\'ai écrite" aber "J\'ai écrit une lettre".\n• **Reflexive Verben**: wenn se = COD, Kongruenz — "Elle s\'est regardée". Wenn se = COI (Körperteile), keine — "Elle s\'est lavé les mains".\n• **Téléphoner à, parler à, etc.**: se ist COI → keine Kongruenz — "Elles se sont téléphoné".',
    },
    examples: [
      {
        sentence: 'J\'ai écrit une lettre. / La lettre que j\'ai écrite est longue.',
        translation: { en: 'I wrote a letter. / The letter I wrote is long.', es: 'Escribí una carta. / La carta que escribí es larga.', fr: 'J\'ai écrit une lettre. / La lettre que j\'ai écrite est longue.', de: 'Ich habe einen Brief geschrieben. / Der Brief, den ich geschrieben habe, ist lang.' },
      },
      {
        sentence: 'Elle s\'est regardée dans le miroir.',
        translation: { en: 'She looked at herself in the mirror.', es: 'Ella se miró en el espejo.', fr: 'Elle s\'est regardée dans le miroir.', de: 'Sie hat sich im Spiegel angesehen.' },
      },
      {
        sentence: 'Elle s\'est lavé les mains.',
        translation: { en: 'She washed her hands.', es: 'Ella se lavó las manos.', fr: 'Elle s\'est lavé les mains.', de: 'Sie hat sich die Hände gewaschen.' },
      },
    ],
  },

  // ─── C1 ───────────────────────────────────────────────────────────────

  fr_c1_01: {
    rule: {
      en: 'The **subjonctif plus-que-parfait** is formed with the **subjonctif imparfait** of **avoir**/**être** + past participle.\nExtremely literary, it replaces the **conditionnel passé** in formal style.',
      es: 'El **subjonctif plus-que-parfait** se forma con el **subjonctif imparfait** de **avoir**/**être** + participio pasado.\nExtremadamente literario, reemplaza al **conditionnel passé** en estilo formal.',
      fr: 'Le **subjonctif plus-que-parfait** se forme avec le **subjonctif imparfait** de **avoir**/**être** + participe passé.\nTrès littéraire, il remplace le **conditionnel passé** en style soutenu.',
      de: 'Der **Subjonctif plus-que-parfait** wird mit dem **Subjonctif imparfait** von **avoir**/**être** + Partizip Perfekt gebildet.\nÄußerst literarisch, ersetzt er das **Conditionnel passé** in gehobenem Stil.',
    },
    examples: [
      {
        sentence: 'Il eût fallu qu\'il fût venu plus tôt.',
        translation: { en: 'He would have needed to come earlier.', es: 'Habría sido necesario que hubiera venido antes.', fr: 'Il eût fallu qu\'il fût venu plus tôt.', de: 'Er hätte früher kommen müssen.' },
      },
      {
        sentence: 'Je ne pensais pas qu\'elle eût accepté.',
        translation: { en: 'I didn\'t think she would have accepted.', es: 'No pensaba que ella hubiera aceptado.', fr: 'Je ne pensais pas qu\'elle eût accepté.', de: 'Ich hätte nicht gedacht, dass sie angenommen hätte.' },
      },
    ],
  },

  fr_c1_02: {
    rule: {
      en: 'The **futur antérieur** is formed with the **futur simple** of **avoir**/**être** + past participle.\nIt expresses:\n• An action completed before a future point\n• A hypothesis about the past',
      es: 'El **futur antérieur** se forma con el **futur simple** de **avoir**/**être** + participio pasado.\nExpresa:\n• Una acción completada antes de un punto futuro\n• Una hipótesis sobre el pasado',
      fr: 'Le **futur antérieur** se forme avec le **futur simple** de **avoir**/**être** + participe passé.\nIl exprime :\n• Une action achevée avant un moment futur\n• Une hypothèse sur le passé',
      de: 'Das **Futur antérieur** wird mit dem **Futur simple** von **avoir**/**être** + Partizip Perfekt gebildet.\nEs drückt aus:\n• Eine Handlung, die vor einem zukünftigen Zeitpunkt abgeschlossen sein wird\n• Eine Vermutung über die Vergangenheit',
    },
    examples: [
      {
        sentence: 'Quand tu arriveras, j\'aurai fini.',
        translation: { en: 'When you arrive, I will have finished.', es: 'Cuando llegues, habré terminado.', fr: 'Quand tu arriveras, j\'aurai fini.', de: 'Wenn du ankommst, werde ich fertig sein.' },
      },
      {
        sentence: 'Il aura oublié, sans doute.',
        translation: { en: 'He will have forgotten, no doubt.', es: 'Habrá olvidado, sin duda.', fr: 'Il aura oublié, sans doute.', de: 'Er wird es wohl vergessen haben.' },
      },
    ],
  },

  fr_c1_03: {
    rule: {
      en: 'Less common **subjunctive** triggers:\n• **quoique**\n• **de crainte que**\n• **en attendant que**\n• **si tant est que**\n• **non que**\n• **quelque ... que**\n• **pour peu que**\n• **à supposer que**',
      es: 'Desencadenantes del **subjuntivo** menos comunes:\n• **quoique**\n• **de crainte que**\n• **en attendant que**\n• **si tant est que**\n• **non que**\n• **quelque ... que**\n• **pour peu que**\n• **à supposer que**',
      fr: 'Déclencheurs du **subjonctif** moins courants :\n• **quoique**\n• **de crainte que**\n• **en attendant que**\n• **si tant est que**\n• **non que**\n• **quelque ... que**\n• **pour peu que**\n• **à supposer que**',
      de: 'Weniger häufige **Subjonctif**-Auslöser:\n• **quoique**\n• **de crainte que**\n• **en attendant que**\n• **si tant est que**\n• **non que**\n• **quelque ... que**\n• **pour peu que**\n• **à supposer que**',
    },
    examples: [
      {
        sentence: 'Quoiqu\'il fasse froid, il sort sans manteau.',
        translation: { en: 'Although it is cold, he goes out without a coat.', es: 'Aunque haga frío, sale sin abrigo.', fr: 'Quoiqu\'il fasse froid, il sort sans manteau.', de: 'Obwohl es kalt ist, geht er ohne Mantel raus.' },
      },
      {
        sentence: 'De crainte qu\'il ne pleuve, prenez un parapluie.',
        translation: { en: 'For fear it might rain, take an umbrella.', es: 'Por temor a que llueva, lleve un paraguas.', fr: 'De crainte qu\'il ne pleuve, prenez un parapluie.', de: 'Aus Angst, dass es regnen könnte, nehmen Sie einen Regenschirm.' },
      },
    ],
  },

  fr_c1_04: {
    rule: {
      en: '**Speed drill** across all 15 French tenses.\nRapid recall of verb forms strengthens fluency and automaticity.',
      es: '**Ejercicio rápido** a través de los 15 tiempos franceses.\nLa recuperación rápida de formas verbales refuerza la fluidez y el automatismo.',
      fr: '**Drill rapide** à travers les 15 temps français.\nLa récupération rapide des formes verbales renforce la fluidité et l\'automatisme.',
      de: '**Schnellübung** durch alle 15 französischen Zeiten.\nSchnelles Abrufen von Verbformen stärkt Flüssigkeit und Automatismus.',
    },
    examples: [
      {
        sentence: 'Je parle, j\'ai parlé, je parlais, je parlai, je parlerai.',
        translation: { en: 'I speak, I spoke, I used to speak, I spoke (literary), I will speak.', es: 'Hablo, hablé, hablaba, hablé (literario), hablaré.', fr: 'Je parle, j\'ai parlé, je parlais, je parlai, je parlerai.', de: 'Ich spreche, ich habe gesprochen, ich sprach, ich sprach (literarisch), ich werde sprechen.' },
      },
    ],
  },

  fr_c1_05: {
    rule: {
      en: '**Mixed review** combining:\n• Conjugation\n• Fill-in-the-blank\n• Choice exercises\nReinforces all tenses and grammar points covered so far.',
      es: '**Revisión mixta** que combina:\n• Conjugación\n• Rellenar huecos\n• Ejercicios de elección\nRefuerza todos los tiempos y puntos gramaticales vistos hasta ahora.',
      fr: '**Révision mixte** combinant :\n• Conjugaison\n• Textes à trous\n• Exercices à choix\nRenforce tous les temps et points de grammaire vus jusqu\'ici.',
      de: '**Gemischte Wiederholung** mit:\n• Konjugation\n• Lückentexten\n• Auswahlübungen\nFestigung aller bisher behandelten Zeiten und Grammatikpunkte.',
    },
    examples: [
      {
        sentence: 'Si j\'avais su, je ne serais pas venu.',
        translation: { en: 'If I had known, I would not have come.', es: 'Si hubiera sabido, no habría venido.', fr: 'Si j\'avais su, je ne serais pas venu.', de: 'Wenn ich es gewusst hätte, wäre ich nicht gekommen.' },
      },
    ],
  },

  // ─── C2 ───────────────────────────────────────────────────────────────

  fr_c2_01: {
    rule: {
      en: '**Sequence of tenses** (concordance des temps): When the main clause is in the past, the subordinate clause shifts tenses:\n• Présent → **imparfait**\n• Passé composé → **plus-que-parfait**\n• Futur → **conditionnel**',
      es: '**Concordancia de tiempos**: cuando la cláusula principal está en pasado, la subordinada cambia de tiempo:\n• Presente → **imparfait**\n• Passé composé → **plus-que-parfait**\n• Futur → **conditionnel**',
      fr: '**Concordance des temps** : quand la principale est au passé, la subordonnée change de temps :\n• Présent → **imparfait**\n• Passé composé → **plus-que-parfait**\n• Futur → **conditionnel**',
      de: '**Zeitenfolge** (Concordance des temps): Wenn der Hauptsatz in der Vergangenheit steht, verschiebt sich die Zeit im Nebensatz:\n• Präsens → **Imparfait**\n• Passé composé → **Plus-que-parfait**\n• Futur → **Conditionnel**',
    },
    examples: [
      {
        sentence: 'Il a dit qu\'il viendrait demain.',
        translation: { en: 'He said he would come tomorrow.', es: 'Dijo que vendría mañana.', fr: 'Il a dit qu\'il viendrait demain.', de: 'Er sagte, er würde morgen kommen.' },
      },
      {
        sentence: 'Je savais qu\'elle avait déjà fini.',
        translation: { en: 'I knew she had already finished.', es: 'Sabía que ella ya había terminado.', fr: 'Je savais qu\'elle avait déjà fini.', de: 'Ich wusste, dass sie schon fertig war.' },
      },
    ],
  },

  fr_c2_02: {
    rule: {
      en: 'In **reported speech** (discours indirect), tenses shift and pronouns/time markers change.\nDirect: "Je pars" → Indirect: Il a dit qu\'il partait.\nQuestion words are preserved; **que** replaces **est-ce que**.',
      es: 'En el **discurso indirecto**, los tiempos cambian y los pronombres/marcadores temporales se ajustan.\nDirecto: "Je pars" → Indirecto: Il a dit qu\'il partait.\nLas palabras interrogativas se mantienen; **que** reemplaza **est-ce que**.',
      fr: 'Au **discours indirect**, les temps changent et les pronoms/marqueurs temporels s\'ajustent.\nDirect : « Je pars » → Indirect : Il a dit qu\'il partait.\nLes mots interrogatifs sont maintenus ; **que** remplace **est-ce que**.',
      de: 'In der **indirekten Rede** verschieben sich die Zeiten und Pronomen/Zeitangaben ändern sich.\nDirekt: "Je pars" → Indirekt: Il a dit qu\'il partait.\nFragewörter bleiben erhalten; **que** ersetzt **est-ce que**.',
    },
    examples: [
      {
        sentence: 'Elle m\'a demandé si j\'avais compris.',
        translation: { en: 'She asked me if I had understood.', es: 'Me preguntó si había entendido.', fr: 'Elle m\'a demandé si j\'avais compris.', de: 'Sie fragte mich, ob ich verstanden hätte.' },
      },
      {
        sentence: 'Il a dit qu\'il ne pourrait pas venir.',
        translation: { en: 'He said he wouldn\'t be able to come.', es: 'Dijo que no podría venir.', fr: 'Il a dit qu\'il ne pourrait pas venir.', de: 'Er sagte, er könne nicht kommen.' },
      },
    ],
  },

  fr_c2_03: {
    rule: {
      en: '**Formal register** uses:\n• Inversion (a-t-il)\n• **ne...point**\n• **Passé simple**\n• **Subjonctif imparfait**\n• Avoids contractions\n**Informal register** uses:\n• est-ce que\n• pas (without ne)\n• **Passé composé**',
      es: '**Registro formal** usa:\n• Inversión (a-t-il)\n• **ne...point**\n• **Passé simple**\n• **Subjonctif imparfait**\n• Evita contracciones\n**Registro informal** usa:\n• est-ce que\n• pas (sin ne)\n• **Passé composé**',
      fr: '**Registre formel** utilise :\n• L\'inversion (a-t-il)\n• **ne...point**\n• Le **passé simple**\n• Le **subjonctif imparfait**\n• Évite les contractions\n**Registre informel** utilise :\n• est-ce que\n• pas (sans ne)\n• Le **passé composé**',
      de: '**Formelles Register** verwendet:\n• Inversion (a-t-il)\n• **ne...point**\n• **Passé simple**\n• **Subjonctif imparfait**\n• Vermeidet Kontraktionen\n**Informelles Register** verwendet:\n• est-ce que\n• pas (ohne ne)\n• **Passé composé**',
    },
    examples: [
      {
        sentence: 'Formel : Pourriez-vous m\'indiquer le chemin ? Informel : Tu peux me dire où c\'est ?',
        translation: { en: 'Formal: Could you show me the way? Informal: Can you tell me where it is?', es: 'Formal: ¿Podría indicarme el camino? Informal: ¿Puedes decirme dónde es?', fr: 'Formel : Pourriez-vous m\'indiquer le chemin ? Informel : Tu peux me dire où c\'est ?', de: 'Formell: Könnten Sie mir den Weg zeigen? Informell: Kannst du mir sagen, wo das ist?' },
      },
    ],
  },

  fr_c2_04: {
    rule: {
      en: 'Edge cases:\n• **après que** takes the **indicative** (not subjunctive, despite common error)\n• The **subjunctive** is used after **le fait que**, **non pas que**, **ce n\'est pas que**\n• Some verbs change meaning with mood (**dire que** + indic. vs **dire que** + subj.)',
      es: 'Casos límite:\n• **après que** lleva **indicativo** (no subjuntivo, a pesar del error común)\n• El **subjuntivo** se usa tras **le fait que**, **non pas que**, **ce n\'est pas que**\n• Algunos verbos cambian de significado según el modo (**dire que** + indic. vs **dire que** + subj.)',
      fr: 'Cas particuliers :\n• **après que** est suivi de l\'**indicatif** (et non du subjonctif, malgré l\'erreur courante)\n• Le **subjonctif** s\'emploie après **le fait que**, **non pas que**, **ce n\'est pas que**\n• Certains verbes changent de sens selon le mode (**dire que** + indic. vs **dire que** + subj.)',
      de: 'Grenzfälle:\n• **après que** nimmt den **Indikativ** (nicht den Subjonctif, trotz des häufigen Fehlers)\n• Der **Subjonctif** wird nach **le fait que**, **non pas que**, **ce n\'est pas que** verwendet\n• Einige Verben ändern ihre Bedeutung je nach Modus (**dire que** + Indik. vs **dire que** + Subj.)',
    },
    examples: [
      {
        sentence: 'Après qu\'il est parti, nous avons dîné.',
        translation: { en: 'After he left, we had dinner.', es: 'Después de que se fue, cenamos.', fr: 'Après qu\'il est parti, nous avons dîné.', de: 'Nachdem er gegangen war, aßen wir zu Abend.' },
      },
      {
        sentence: 'Le fait qu\'il ait réussi me surprend.',
        translation: { en: 'The fact that he succeeded surprises me.', es: 'El hecho de que haya tenido éxito me sorprende.', fr: 'Le fait qu\'il ait réussi me surprend.', de: 'Die Tatsache, dass er Erfolg hatte, überrascht mich.' },
      },
    ],
  },

  fr_c2_05: {
    rule: {
      en: 'Advanced **gérondif**: **tout en** + present participle emphasizes contrast or simultaneity.\nThe **gérondif** must share the same subject as the main verb.\nDo not confuse with the **participe présent** used as an adjective.',
      es: '**Gérondif** avanzado: **tout en** + participio presente enfatiza contraste o simultaneidad.\nEl **gérondif** debe compartir el mismo sujeto que el verbo principal.\nNo confundir con el **participe présent** usado como adjetivo.',
      fr: '**Gérondif** avancé : **tout en** + participe présent souligne le contraste ou la simultanéité.\nLe **gérondif** doit partager le même sujet que le verbe principal.\nNe pas confondre avec le **participe présent** employé comme adjectif.',
      de: 'Fortgeschrittenes **Gérondif**: **tout en** + Partizip Präsens betont Kontrast oder Gleichzeitigkeit.\nDas **Gérondif** muss dasselbe Subjekt wie das Hauptverb haben.\nNicht mit dem als Adjektiv verwendeten **Partizip Präsens** verwechseln.',
    },
    examples: [
      {
        sentence: 'Tout en sachant la vérité, il a gardé le silence.',
        translation: { en: 'While knowing the truth, he kept silent.', es: 'Aun sabiendo la verdad, guardó silencio.', fr: 'Tout en sachant la vérité, il a gardé le silence.', de: 'Obwohl er die Wahrheit kannte, schwieg er.' },
      },
      {
        sentence: 'C\'est en forgeant qu\'on devient forgeron.',
        translation: { en: 'Practice makes perfect. (Lit: It is by forging that one becomes a blacksmith.)', es: 'La práctica hace al maestro.', fr: 'C\'est en forgeant qu\'on devient forgeron.', de: 'Übung macht den Meister.' },
      },
    ],
  },

  fr_c2_06: {
    rule: {
      en: 'The **passé simple** of irregular verbs requires memorization.\nKey forms:\n• **être** (fus), **avoir** (eus), **faire** (fis)\n• **prendre** (pris), **voir** (vis), **venir** (vins)\n• **savoir** (sus), **pouvoir** (pus), **vouloir** (voulus), **dire** (dis)',
      es: 'El **passé simple** de verbos irregulares requiere memorización.\nFormas clave:\n• **être** (fus), **avoir** (eus), **faire** (fis)\n• **prendre** (pris), **voir** (vis), **venir** (vins)\n• **savoir** (sus), **pouvoir** (pus), **vouloir** (voulus), **dire** (dis)',
      fr: 'Le **passé simple** des verbes irréguliers nécessite la mémorisation.\nFormes clés :\n• **être** (fus), **avoir** (eus), **faire** (fis)\n• **prendre** (pris), **voir** (vis), **venir** (vins)\n• **savoir** (sus), **pouvoir** (pus), **vouloir** (voulus), **dire** (dis)',
      de: 'Das **Passé simple** unregelmäßiger Verben muss auswendig gelernt werden.\nWichtige Formen:\n• **être** (fus), **avoir** (eus), **faire** (fis)\n• **prendre** (pris), **voir** (vis), **venir** (vins)\n• **savoir** (sus), **pouvoir** (pus), **vouloir** (voulus), **dire** (dis)',
    },
    examples: [
      {
        sentence: 'Il fut surpris par la nouvelle.',
        translation: { en: 'He was surprised by the news.', es: 'Fue sorprendido por la noticia.', fr: 'Il fut surpris par la nouvelle.', de: 'Er wurde von der Nachricht überrascht.' },
      },
      {
        sentence: 'Ils virent la lumière au loin.',
        translation: { en: 'They saw the light in the distance.', es: 'Vieron la luz a lo lejos.', fr: 'Ils virent la lumière au loin.', de: 'Sie sahen das Licht in der Ferne.' },
      },
    ],
  },

  fr_c2_07: {
    rule: {
      en: '**Comprehensive mastery review**: all major tenses, moods, and grammar points.\nThis final lesson tests your ability to handle any French conjugation or grammar challenge.',
      es: '**Revisión integral de dominio**: todos los tiempos, modos y puntos gramaticales principales.\nEsta lección final pone a prueba tu capacidad para manejar cualquier desafío de conjugación o gramática francesa.',
      fr: '**Révision complète de maîtrise** : tous les temps, modes et points de grammaire principaux.\nCette dernière leçon teste votre capacité à relever tout défi de conjugaison ou de grammaire française.',
      de: '**Umfassende Meisterschaftswiederholung**: alle wichtigen Zeiten, Modi und Grammatikpunkte.\nDiese letzte Lektion testet deine Fähigkeit, jede französische Konjugations- oder Grammatikherausforderung zu meistern.',
    },
    examples: [
      {
        sentence: 'Bien qu\'il eût préféré rester, il dut partir.',
        translation: { en: 'Although he would have preferred to stay, he had to leave.', es: 'Aunque hubiera preferido quedarse, tuvo que irse.', fr: 'Bien qu\'il eût préféré rester, il dut partir.', de: 'Obwohl er lieber geblieben wäre, musste er gehen.' },
      },
    ],
  },

  fr_b1_10: {
    rule: {
      en: 'French passive voice: être + past participle (agrees with subject). The agent is introduced by "par". In spoken French, "on" + active verb is often preferred. The passive can appear in any tense: est aimé, a été aimé, sera aimé.',
      es: 'Voz pasiva francesa: être + participio pasado (concuerda con el sujeto). El agente se introduce con "par". En francés hablado, "on" + verbo activo es preferido. El pasivo puede aparecer en cualquier tiempo.',
      fr: 'Voix passive : être + participe passé (accord avec le sujet). Le complément d\'agent est introduit par « par ». À l\'oral, « on » + verbe actif est souvent préféré. Le passif peut s\'utiliser à tous les temps.',
      de: 'Französisches Passiv: être + Partizip Perfekt (kongruiert mit dem Subjekt). Das Agens wird mit „par" eingeführt. Im gesprochenen Französisch wird „on" + aktives Verb bevorzugt. Das Passiv kann in allen Zeiten stehen.',
    },
    examples: [
      {
        sentence: 'La lettre a été envoyée par le directeur.',
        translation: { en: 'The letter was sent by the director.', es: 'La carta fue enviada por el director.', fr: 'La lettre a été envoyée par le directeur.', de: 'Der Brief wurde vom Direktor geschickt.' },
      },
      {
        sentence: 'On parle français ici.',
        translation: { en: 'French is spoken here.', es: 'Aquí se habla francés.', fr: 'On parle français ici.', de: 'Hier wird Französisch gesprochen.' },
      },
    ],
  },

  fr_b1_11: {
    rule: {
      en: 'French modal distinctions: "pouvoir" (physical ability/permission) vs "savoir" (learned skill); "devoir" (obligation, probability in indicative, advice in conditionnel); "il faut" (impersonal necessity); "vouloir" (want, polite wish in conditionnel: "je voudrais"). "Puis-je" is the formal form of "peux-je".',
      es: 'Distinciones modales francesas: "pouvoir" (capacidad/permiso) vs "savoir" (habilidad aprendida); "devoir" (obligación, probabilidad en indicativo, consejo en condicional); "il faut" (necesidad impersonal); "vouloir" (querer, deseo cortés en condicional).',
      fr: 'Distinctions modales : « pouvoir » (capacité/permission) vs « savoir » (compétence acquise) ; « devoir » (obligation, probabilité à l\'indicatif, conseil au conditionnel) ; « il faut » (nécessité impersonnelle) ; « vouloir » (volonté, souhait poli au conditionnel : « je voudrais »).',
      de: 'Französische Modalverben: „pouvoir" (Fähigkeit/Erlaubnis) vs „savoir" (erlernte Fertigkeit); „devoir" (Pflicht, Wahrscheinlichkeit im Indikativ, Rat im Conditionnel); „il faut" (unpersönliche Notwendigkeit); „vouloir" (wollen, höflicher Wunsch im Conditionnel).',
    },
    examples: [
      {
        sentence: 'Je sais nager, mais je ne peux pas aujourd\'hui.',
        translation: { en: 'I know how to swim, but I can\'t today.', es: 'Sé nadar, pero hoy no puedo.', fr: 'Je sais nager, mais je ne peux pas aujourd\'hui.', de: 'Ich kann schwimmen, aber heute kann ich nicht.' },
      },
      {
        sentence: 'Il doit être midi. Le soleil est haut.',
        translation: { en: 'It must be noon. The sun is high.', es: 'Debe ser mediodía. El sol está alto.', fr: 'Il doit être midi. Le soleil est haut.', de: 'Es muss Mittag sein. Die Sonne steht hoch.' },
      },
    ],
  },

  fr_b2_08: {
    rule: {
      en: 'French conditional types: Type 1 (si + présent → futur/impératif) for real conditions; Type 2 (si + imparfait → conditionnel présent) for hypothetical present; Type 3 (si + plus-que-parfait → conditionnel passé) for unreal past. Never use futur or conditionnel directly after "si".',
      es: 'Tipos condicionales franceses: Tipo 1 (si + presente → futuro) para condiciones reales; Tipo 2 (si + imperfecto → condicional presente) para hipotéticas del presente; Tipo 3 (si + pluscuamperfecto → condicional pasado) para irreales del pasado. Nunca futuro ni condicional directamente después de "si".',
      fr: 'Types de conditionnel : Type 1 (si + présent → futur/impératif) pour les conditions réelles ; Type 2 (si + imparfait → conditionnel présent) pour l\'hypothèse présente ; Type 3 (si + plus-que-parfait → conditionnel passé) pour l\'irréel du passé. Jamais de futur ni de conditionnel directement après « si ».',
      de: 'Französische Konditionaltypen: Typ 1 (si + Präsens → Futur) für reale Bedingungen; Typ 2 (si + Imparfait → Conditionnel présent) für hypothetische Gegenwart; Typ 3 (si + Plus-que-parfait → Conditionnel passé) für irreale Vergangenheit. Nie Futur oder Conditionnel direkt nach „si".',
    },
    examples: [
      {
        sentence: 'Si j\'avais su, je ne serais pas venu.',
        translation: { en: 'If I had known, I wouldn\'t have come.', es: 'Si hubiera sabido, no habría venido.', fr: 'Si j\'avais su, je ne serais pas venu.', de: 'Wenn ich es gewusst hätte, wäre ich nicht gekommen.' },
      },
      {
        sentence: 'Si tu viens demain, nous irons au cinéma.',
        translation: { en: 'If you come tomorrow, we\'ll go to the cinema.', es: 'Si vienes mañana, iremos al cine.', fr: 'Si tu viens demain, nous irons au cinéma.', de: 'Wenn du morgen kommst, gehen wir ins Kino.' },
      },
    ],
  },

  fr_b2_09: {
    rule: {
      en: 'French discourse connectors link ideas logically: concession (cependant, néanmoins, pourtant, toutefois, bien que + subj., malgré + noun), cause (à cause de, grâce à, en raison de, puisque), consequence (par conséquent, donc, ainsi, c\'est pourquoi), contrast (en revanche, par contre, tandis que, alors que), addition (de plus, en outre, par ailleurs, qui plus est).',
      es: 'Conectores franceses: concesión (cependant, néanmoins, pourtant, bien que + subj.), causa (à cause de, grâce à, puisque), consecuencia (par conséquent, donc, ainsi), contraste (en revanche, tandis que, alors que), adición (de plus, en outre, par ailleurs).',
      fr: 'Connecteurs logiques : concession (cependant, néanmoins, pourtant, toutefois, bien que + subj., malgré + nom), cause (à cause de, grâce à, en raison de, puisque), conséquence (par conséquent, donc, ainsi), contraste (en revanche, par contre, tandis que), addition (de plus, en outre, par ailleurs, qui plus est).',
      de: 'Französische Diskurskonnektoren: Konzession (cependant, néanmoins, bien que + Subj.), Ursache (à cause de, grâce à, puisque), Konsequenz (par conséquent, donc, ainsi), Kontrast (en revanche, tandis que, alors que), Ergänzung (de plus, en outre, par ailleurs).',
    },
    examples: [
      {
        sentence: 'Bien qu\'il soit fatigué, il continue de travailler.',
        translation: { en: 'Although he is tired, he keeps working.', es: 'Aunque esté cansado, sigue trabajando.', fr: 'Bien qu\'il soit fatigué, il continue de travailler.', de: 'Obwohl er müde ist, arbeitet er weiter.' },
      },
      {
        sentence: 'Il a réussi grâce à son travail acharné.',
        translation: { en: 'He succeeded thanks to his hard work.', es: 'Tuvo éxito gracias a su trabajo duro.', fr: 'Il a réussi grâce à son travail acharné.', de: 'Er hatte Erfolg dank seiner harten Arbeit.' },
      },
    ],
  },
};
