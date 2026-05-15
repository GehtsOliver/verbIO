import { GrammarExplanation } from '../../types/curriculum';

export const frenchGrammarExplanations: Record<string, GrammarExplanation> = {
  // ─── A1 ───────────────────────────────────────────────────────────────

  fr_a1_01: {
    rule: {
      en: 'Regular -er verbs: remove -er, add -e, -es, -e, -ons, -ez, -ent. This is the largest verb group in French.',
      es: 'Verbos regulares en -er: se quita -er y se añade -e, -es, -e, -ons, -ez, -ent. Es el grupo verbal más grande del francés.',
      fr: 'Verbes réguliers en -er : on enlève -er et on ajoute -e, -es, -e, -ons, -ez, -ent. C\'est le groupe verbal le plus important du français.',
      de: 'Regelmäßige -er-Verben: -er entfernen, -e, -es, -e, -ons, -ez, -ent anhängen. Dies ist die größte Verbgruppe im Französischen.',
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
      en: 'Regular -ir verbs (2nd group like finir): remove -ir, add -is, -is, -it, -issons, -issez, -issent. Some -ir verbs (3rd group like dormir) follow different patterns.',
      es: 'Verbos regulares en -ir (2.º grupo como finir): se quita -ir y se añade -is, -is, -it, -issons, -issez, -issent. Algunos en -ir (3.er grupo como dormir) siguen patrones diferentes.',
      fr: 'Verbes réguliers en -ir (2e groupe comme finir) : on enlève -ir et on ajoute -is, -is, -it, -issons, -issez, -issent. Certains en -ir (3e groupe comme dormir) suivent d\'autres modèles.',
      de: 'Regelmäßige -ir-Verben (2. Gruppe wie finir): -ir entfernen, -is, -is, -it, -issons, -issez, -issent anhängen. Einige -ir-Verben (3. Gruppe wie dormir) folgen anderen Mustern.',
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
      en: 'ÊTRE is irregular: suis, es, est, sommes, êtes, sont. It expresses identity, nationality, profession, and states.',
      es: 'ÊTRE es irregular: suis, es, est, sommes, êtes, sont. Expresa identidad, nacionalidad, profesión y estados.',
      fr: 'ÊTRE est irrégulier : suis, es, est, sommes, êtes, sont. Il exprime l\'identité, la nationalité, la profession et les états.',
      de: 'ÊTRE ist unregelmäßig: suis, es, est, sommes, êtes, sont. Es drückt Identität, Nationalität, Beruf und Zustände aus.',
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
      en: 'AVOIR is irregular: ai, as, a, avons, avez, ont. It expresses possession, age, and is used in many idiomatic expressions.',
      es: 'AVOIR es irregular: ai, as, a, avons, avez, ont. Expresa posesión, edad y se usa en muchas expresiones idiomáticas.',
      fr: 'AVOIR est irrégulier : ai, as, a, avons, avez, ont. Il exprime la possession, l\'âge et s\'emploie dans de nombreuses expressions idiomatiques.',
      de: 'AVOIR ist unregelmäßig: ai, as, a, avons, avez, ont. Es drückt Besitz, Alter aus und wird in vielen idiomatischen Ausdrücken verwendet.',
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
      en: 'ÊTRE is the auxiliary for reflexive verbs and 14 verbs of movement/state change (aller, venir, partir, etc.). AVOIR is the auxiliary for most other verbs.',
      es: 'ÊTRE es el auxiliar de los verbos reflexivos y de 14 verbos de movimiento/cambio de estado (aller, venir, partir, etc.). AVOIR es el auxiliar de la mayoría de los demás verbos.',
      fr: 'ÊTRE est l\'auxiliaire des verbes pronominaux et de 14 verbes de mouvement/changement d\'état (aller, venir, partir, etc.). AVOIR est l\'auxiliaire de la plupart des autres verbes.',
      de: 'ÊTRE ist das Hilfsverb für reflexive Verben und 14 Verben der Bewegung/Zustandsänderung (aller, venir, partir usw.). AVOIR ist das Hilfsverb für die meisten anderen Verben.',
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
      en: 'Definite articles: le (masc.), la (fem.), les (plural). Indefinite: un (masc.), une (fem.), des (plural). Use l\' before vowel sounds.',
      es: 'Artículos definidos: le (masc.), la (fem.), les (plural). Indefinidos: un (masc.), une (fem.), des (plural). Se usa l\' delante de sonido vocálico.',
      fr: 'Articles définis : le (masc.), la (fém.), les (pluriel). Indéfinis : un (masc.), une (fém.), des (pluriel). On utilise l\' devant une voyelle.',
      de: 'Bestimmte Artikel: le (mask.), la (fem.), les (Plural). Unbestimmte: un (mask.), une (fem.), des (Plural). Vor Vokalen wird l\' verwendet.',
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
      en: 'Common irregular verbs have unique stems: aller (vais, vas, va, allons, allez, vont), faire (fais, fais, fait, faisons, faites, font), pouvoir (peux, peux, peut, pouvons, pouvez, peuvent).',
      es: 'Los verbos irregulares comunes tienen raíces únicas: aller (vais, vas, va, allons, allez, vont), faire (fais, fais, fait, faisons, faites, font), pouvoir (peux, peux, peut, pouvons, pouvez, peuvent).',
      fr: 'Les verbes irréguliers courants ont des radicaux uniques : aller (vais, vas, va, allons, allez, vont), faire (fais, fais, fait, faisons, faites, font), pouvoir (peux, peux, peut, pouvons, pouvez, peuvent).',
      de: 'Häufige unregelmäßige Verben haben einzigartige Stämme: aller (vais, vas, va, allons, allez, vont), faire (fais, fais, fait, faisons, faites, font), pouvoir (peux, peux, peut, pouvons, pouvez, peuvent).',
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
      en: 'The futur proche is formed with aller (conjugated) + infinitive. It expresses near future intentions, like "going to" in English.',
      es: 'El futur proche se forma con aller (conjugado) + infinitivo. Expresa intenciones de futuro cercano, como "ir a" en español.',
      fr: 'Le futur proche se forme avec aller (conjugué) + infinitif. Il exprime des intentions de futur immédiat.',
      de: 'Das Futur proche wird mit aller (konjugiert) + Infinitiv gebildet. Es drückt nahe Zukunftsabsichten aus.',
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
      en: 'Partitive articles express unspecified quantities: du (masc.), de la (fem.), de l\' (before vowel), des (plural). After negation, use de/d\'. After quantities (beaucoup de, un peu de), use de. For general preferences (aimer, adorer), use definite articles (le/la/les).',
      es: 'Los articulos partitivos expresan cantidades no especificadas: du (masc.), de la (fem.), de l\' (ante vocal), des (plural). Tras negacion, se usa de/d\'. Tras cantidades, se usa de. Para preferencias generales, se usan articulos definidos.',
      fr: 'Les articles partitifs expriment des quantites non specifiees : du (masc.), de la (fem.), de l\' (devant voyelle), des (pluriel). Apres la negation, on utilise de/d\'. Apres les quantites, on utilise de. Pour les preferences, on utilise les articles definis.',
      de: 'Teilungsartikel drücken unbestimmte Mengen aus: du (mask.), de la (fem.), de l\' (vor Vokal), des (Plural). Nach Verneinung: de/d\'. Nach Mengenangaben: de. Für allgemeine Vorlieben: bestimmte Artikel (le/la/les).',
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
      en: 'The passé composé is formed with avoir or être + past participle. Regular past participles: -er → -é, -ir → -i, -re → -u.',
      es: 'El passé composé se forma con avoir o être + participio pasado. Participios regulares: -er → -é, -ir → -i, -re → -u.',
      fr: 'Le passé composé se forme avec avoir ou être + participe passé. Participes réguliers : -er → -é, -ir → -i, -re → -u.',
      de: 'Das Passé composé wird mit avoir oder être + Partizip Perfekt gebildet. Regelmäßige Partizipien: -er → -é, -ir → -i, -re → -u.',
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
      en: 'Many common verbs have irregular past participles: fait (faire), pris (prendre), vu (voir), dit (dire), écrit (écrire), mis (mettre).',
      es: 'Muchos verbos comunes tienen participios pasados irregulares: fait (faire), pris (prendre), vu (voir), dit (dire), écrit (écrire), mis (mettre).',
      fr: 'Beaucoup de verbes courants ont des participes passés irréguliers : fait (faire), pris (prendre), vu (voir), dit (dire), écrit (écrire), mis (mettre).',
      de: 'Viele häufige Verben haben unregelmäßige Partizipien: fait (faire), pris (prendre), vu (voir), dit (dire), écrit (écrire), mis (mettre).',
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
      en: 'The imparfait is formed from the nous form of the present (remove -ons) + endings: -ais, -ais, -ait, -ions, -iez, -aient. Only exception: être → ét-.',
      es: 'El imparfait se forma a partir de la forma nous del presente (sin -ons) + terminaciones: -ais, -ais, -ait, -ions, -iez, -aient. Única excepción: être → ét-.',
      fr: 'L\'imparfait se forme à partir du radical de nous au présent (sans -ons) + terminaisons : -ais, -ais, -ait, -ions, -iez, -aient. Seule exception : être → ét-.',
      de: 'Das Imparfait wird vom Nous-Stamm des Präsens (ohne -ons) + Endungen gebildet: -ais, -ais, -ait, -ions, -iez, -aient. Einzige Ausnahme: être → ét-.',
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
      en: 'Passé composé = completed, one-time, or sequential actions. Imparfait = descriptions, habits, ongoing states. The imparfait sets the scene; the passé composé advances the story.',
      es: 'Passé composé = acciones completadas, puntuales o secuenciales. Imparfait = descripciones, hábitos, estados continuos. El imparfait establece el escenario; el passé composé avanza la historia.',
      fr: 'Passé composé = actions achevées, ponctuelles ou successives. Imparfait = descriptions, habitudes, états continus. L\'imparfait plante le décor ; le passé composé fait avancer le récit.',
      de: 'Passé composé = abgeschlossene, einmalige oder aufeinanderfolgende Handlungen. Imparfait = Beschreibungen, Gewohnheiten, andauernde Zustände. Das Imparfait setzt die Szene; das Passé composé treibt die Handlung voran.',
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
      en: 'Direct object pronouns (COD) replace the direct object: me, te, le/la, nous, vous, les. They go before the conjugated verb.',
      es: 'Los pronombres COD reemplazan al objeto directo: me, te, le/la, nous, vous, les. Se colocan antes del verbo conjugado.',
      fr: 'Les pronoms COD remplacent le complément d\'objet direct : me, te, le/la, nous, vous, les. Ils se placent avant le verbe conjugué.',
      de: 'Direkte Objektpronomen (COD) ersetzen das direkte Objekt: me, te, le/la, nous, vous, les. Sie stehen vor dem konjugierten Verb.',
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
      en: 'Y replaces à + place/thing (J\'y vais = I go there). EN replaces de + noun or a quantity (J\'en veux = I want some). Both go before the verb.',
      es: 'Y reemplaza à + lugar/cosa (J\'y vais = Voy allí). EN reemplaza de + nombre o una cantidad (J\'en veux = Quiero un poco). Ambos van antes del verbo.',
      fr: 'Y remplace à + lieu/chose (J\'y vais = J\'y vais). EN remplace de + nom ou une quantité (J\'en veux = J\'en veux). Les deux se placent avant le verbe.',
      de: 'Y ersetzt à + Ort/Sache (J\'y vais = Ich gehe dorthin). EN ersetzt de + Nomen oder eine Menge (J\'en veux = Ich möchte welche). Beide stehen vor dem Verb.',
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
      en: 'The futur simple is formed by adding -ai, -as, -a, -ons, -ez, -ont to the infinitive (or irregular stem). For -re verbs, drop the final -e.',
      es: 'El futur simple se forma añadiendo -ai, -as, -a, -ons, -ez, -ont al infinitivo (o raíz irregular). Para los verbos en -re, se elimina la -e final.',
      fr: 'Le futur simple se forme en ajoutant -ai, -as, -a, -ons, -ez, -ont à l\'infinitif (ou au radical irrégulier). Pour les verbes en -re, on supprime le -e final.',
      de: 'Das Futur simple wird gebildet, indem man -ai, -as, -a, -ons, -ez, -ont an den Infinitiv (oder unregelmäßigen Stamm) anhängt. Bei -re-Verben fällt das -e weg.',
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
      en: 'Comparisons: plus/moins/aussi + adjective + que. Superlative: le/la/les plus/moins + adjective. Irregular: bon → meilleur, bien → mieux.',
      es: 'Comparaciones: plus/moins/aussi + adjetivo + que. Superlativo: le/la/les plus/moins + adjetivo. Irregulares: bon → meilleur, bien → mieux.',
      fr: 'Comparaisons : plus/moins/aussi + adjectif + que. Superlatif : le/la/les plus/moins + adjectif. Irréguliers : bon → meilleur, bien → mieux.',
      de: 'Vergleiche: plus/moins/aussi + Adjektiv + que. Superlativ: le/la/les plus/moins + Adjektiv. Unregelmäßig: bon → meilleur, bien → mieux.',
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

  // ─── B1 ───────────────────────────────────────────────────────────────

  fr_b1_01: {
    rule: {
      en: 'The plus-que-parfait is formed with the imparfait of avoir/être + past participle. It expresses a past action completed before another past action.',
      es: 'El plus-que-parfait se forma con el imparfait de avoir/être + participio pasado. Expresa una acción pasada completada antes de otra acción pasada.',
      fr: 'Le plus-que-parfait se forme avec l\'imparfait de avoir/être + participe passé. Il exprime une action passée achevée avant une autre action passée.',
      de: 'Das Plus-que-parfait wird mit dem Imparfait von avoir/être + Partizip Perfekt gebildet. Es drückt eine abgeschlossene Handlung vor einer anderen vergangenen Handlung aus.',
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
      en: 'The conditionnel présent uses the futur simple stem + imparfait endings: -ais, -ais, -ait, -ions, -iez, -aient. It expresses hypotheses, wishes, and polite requests.',
      es: 'El conditionnel présent usa la raíz del futur simple + terminaciones del imparfait: -ais, -ais, -ait, -ions, -iez, -aient. Expresa hipótesis, deseos y peticiones corteses.',
      fr: 'Le conditionnel présent utilise le radical du futur simple + terminaisons de l\'imparfait : -ais, -ais, -ait, -ions, -iez, -aient. Il exprime des hypothèses, des souhaits et des demandes polies.',
      de: 'Das Conditionnel présent verwendet den Futur-simple-Stamm + Imparfait-Endungen: -ais, -ais, -ait, -ions, -iez, -aient. Es drückt Hypothesen, Wünsche und höfliche Bitten aus.',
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
      en: 'The subjonctif présent is formed from the ils/elles stem of the present + -e, -es, -e, -ions, -iez, -ent. Used after expressions of will, emotion, doubt, necessity.',
      es: 'El subjonctif présent se forma a partir de la raíz de ils/elles en presente + -e, -es, -e, -ions, -iez, -ent. Se usa tras expresiones de voluntad, emoción, duda, necesidad.',
      fr: 'Le subjonctif présent se forme à partir du radical de ils/elles au présent + -e, -es, -e, -ions, -iez, -ent. Il s\'emploie après les expressions de volonté, émotion, doute, nécessité.',
      de: 'Der Subjonctif présent wird vom Ils/elles-Stamm des Präsens + -e, -es, -e, -ions, -iez, -ent gebildet. Verwendet nach Ausdrücken des Willens, der Emotion, des Zweifels, der Notwendigkeit.',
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
      en: 'Common subjunctive triggers: il faut que, vouloir que, souhaiter que, douter que, avoir peur que, bien que, pour que, avant que, à moins que.',
      es: 'Desencadenantes comunes del subjuntivo: il faut que, vouloir que, souhaiter que, douter que, avoir peur que, bien que, pour que, avant que, à moins que.',
      fr: 'Déclencheurs courants du subjonctif : il faut que, vouloir que, souhaiter que, douter que, avoir peur que, bien que, pour que, avant que, à moins que.',
      de: 'Häufige Subjonctif-Auslöser: il faut que, vouloir que, souhaiter que, douter que, avoir peur que, bien que, pour que, avant que, à moins que.',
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
      en: 'Indirect object pronouns (COI) replace à + person: me, te, lui, nous, vous, leur. They go before the verb. "Je lui parle" = I speak to him/her.',
      es: 'Los pronombres COI reemplazan à + persona: me, te, lui, nous, vous, leur. Van antes del verbo. "Je lui parle" = Le hablo.',
      fr: 'Les pronoms COI remplacent à + personne : me, te, lui, nous, vous, leur. Ils se placent avant le verbe. « Je lui parle » = Je parle à lui/elle.',
      de: 'Indirekte Objektpronomen (COI) ersetzen à + Person: me, te, lui, nous, vous, leur. Sie stehen vor dem Verb. "Je lui parle" = Ich spreche mit ihm/ihr.',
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
      en: 'The imperative has three forms: tu, nous, vous. For -er verbs, the tu form drops the -s (parle!). Irregular: être (sois, soyons, soyez), avoir (aie, ayons, ayez), savoir (sache, sachons, sachez).',
      es: 'El imperativo tiene tres formas: tu, nous, vous. En los verbos -er, la forma tu pierde la -s (parle!). Irregulares: être (sois, soyons, soyez), avoir (aie, ayons, ayez), savoir (sache, sachons, sachez).',
      fr: 'L\'impératif a trois formes : tu, nous, vous. Pour les verbes en -er, la forme tu perd le -s (parle !). Irréguliers : être (sois, soyons, soyez), avoir (aie, ayons, ayez), savoir (sache, sachons, sachez).',
      de: 'Der Imperativ hat drei Formen: tu, nous, vous. Bei -er-Verben fällt das -s der tu-Form weg (parle!). Unregelmäßig: être (sois, soyons, soyez), avoir (aie, ayons, ayez), savoir (sache, sachons, sachez).',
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
      en: 'Key prepositions: à (destination, time), de (origin, possession), en (country/fem., duration), dans (inside, future time), pour (purpose), par (means, by), avec (with).',
      es: 'Preposiciones clave: à (destino, hora), de (origen, posesión), en (país/fem., duración), dans (dentro, tiempo futuro), pour (propósito), par (medio, por), avec (con).',
      fr: 'Prépositions clés : à (destination, heure), de (origine, possession), en (pays/fém., durée), dans (intérieur, temps futur), pour (but), par (moyen, par), avec (avec).',
      de: 'Wichtige Präpositionen: à (Ziel, Uhrzeit), de (Herkunft, Besitz), en (Land/fem., Dauer), dans (innen, zukünftige Zeit), pour (Zweck), par (Mittel, durch), avec (mit).',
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
      en: 'In complex narratives: imparfait for simultaneous/background actions; passé composé for the main events. With "pendant que" use imparfait; with "quand/lorsque" either tense is possible depending on meaning.',
      es: 'En relatos complejos: imparfait para acciones simultáneas/de fondo; passé composé para los eventos principales. Con "pendant que" se usa imparfait; con "quand/lorsque" ambos tiempos son posibles según el significado.',
      fr: 'Dans les récits complexes : imparfait pour les actions simultanées/d\'arrière-plan ; passé composé pour les événements principaux. Avec « pendant que » on utilise l\'imparfait ; avec « quand/lorsque » les deux temps sont possibles selon le sens.',
      de: 'In komplexen Erzählungen: Imparfait für gleichzeitige/Hintergrundhandlungen; Passé composé für die Hauptereignisse. Mit "pendant que" verwendet man Imparfait; mit "quand/lorsque" sind beide Zeiten je nach Bedeutung möglich.',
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
      en: 'Relative pronouns connect clauses: qui (subject), que/qu\' (direct object), ou (place/time), dont (replaces "de" complements: parler de, avoir besoin de, se souvenir de).',
      es: 'Los pronombres relativos conectan clausulas: qui (sujeto), que/qu\' (objeto directo), ou (lugar/tiempo), dont (reemplaza complementos con "de": parler de, avoir besoin de).',
      fr: 'Les pronoms relatifs relient les propositions : qui (sujet), que/qu\' (objet direct), ou (lieu/temps), dont (remplace les complements en "de" : parler de, avoir besoin de).',
      de: 'Relativpronomen verbinden Sätze: qui (Subjekt), que/qu\' (direktes Objekt), ou (Ort/Zeit), dont (ersetzt "de"-Ergänzungen: parler de, avoir besoin de).',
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

  // ─── B2 ───────────────────────────────────────────────────────────────

  fr_b2_01: {
    rule: {
      en: 'The subjonctif imparfait is formed from the passé simple stem + -sse, -sses, -^t, -ssions, -ssiez, -ssent. It is literary and mainly found in formal writing.',
      es: 'El subjonctif imparfait se forma a partir de la raíz del passé simple + -sse, -sses, -^t, -ssions, -ssiez, -ssent. Es literario y se encuentra sobre todo en escritura formal.',
      fr: 'Le subjonctif imparfait se forme à partir du radical du passé simple + -sse, -sses, -^t, -ssions, -ssiez, -ssent. Il est littéraire et se trouve surtout dans l\'écriture formelle.',
      de: 'Der Subjonctif imparfait wird vom Passé-simple-Stamm + -sse, -sses, -^t, -ssions, -ssiez, -ssent gebildet. Er ist literarisch und kommt hauptsächlich in formeller Schriftsprache vor.',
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
      en: 'The conditionnel passé is formed with the conditionnel présent of avoir/être + past participle. It expresses unrealized past conditions and regrets.',
      es: 'El conditionnel passé se forma con el conditionnel présent de avoir/être + participio pasado. Expresa condiciones pasadas no realizadas y arrepentimientos.',
      fr: 'Le conditionnel passé se forme avec le conditionnel présent de avoir/être + participe passé. Il exprime des conditions passées non réalisées et des regrets.',
      de: 'Das Conditionnel passé wird mit dem Conditionnel présent von avoir/être + Partizip Perfekt gebildet. Es drückt nicht verwirklichte vergangene Bedingungen und Bedauern aus.',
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
      en: 'The subjonctif passé is formed with the subjonctif présent of avoir/être + past participle. It expresses completed actions in subjunctive clauses.',
      es: 'El subjonctif passé se forma con el subjonctif présent de avoir/être + participio pasado. Expresa acciones completadas en cláusulas subjuntivas.',
      fr: 'Le subjonctif passé se forme avec le subjonctif présent de avoir/être + participe passé. Il exprime des actions achevées dans des propositions au subjonctif.',
      de: 'Der Subjonctif passé wird mit dem Subjonctif présent von avoir/être + Partizip Perfekt gebildet. Er drückt abgeschlossene Handlungen in Subjonctif-Sätzen aus.',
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
      en: 'Subjunctive after: douter que, vouloir que, il faut que, bien que, pour que. Indicative after: penser que (affirm.), croire que (affirm.), il est certain que, parce que, après que.',
      es: 'Subjuntivo tras: douter que, vouloir que, il faut que, bien que, pour que. Indicativo tras: penser que (afirm.), croire que (afirm.), il est certain que, parce que, après que.',
      fr: 'Subjonctif après : douter que, vouloir que, il faut que, bien que, pour que. Indicatif après : penser que (affirm.), croire que (affirm.), il est certain que, parce que, après que.',
      de: 'Subjonctif nach: douter que, vouloir que, il faut que, bien que, pour que. Indikativ nach: penser que (bejahend), croire que (bejahend), il est certain que, parce que, après que.',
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
      en: 'The gérondif (en + present participle) expresses simultaneity or manner: "en marchant" = while walking. The infinitive is used after prepositions (pour, sans, avant de) and as a noun.',
      es: 'El gérondif (en + participio presente) expresa simultaneidad o manera: "en marchant" = mientras camina. El infinitivo se usa tras preposiciones (pour, sans, avant de) y como sustantivo.',
      fr: 'Le gérondif (en + participe présent) exprime la simultanéité ou la manière : « en marchant » = en marchant. L\'infinitif s\'emploie après les prépositions (pour, sans, avant de) et comme nom.',
      de: 'Das Gérondif (en + Partizip Präsens) drückt Gleichzeitigkeit oder Art und Weise aus: "en marchant" = beim Gehen. Der Infinitiv wird nach Präpositionen (pour, sans, avant de) und als Nomen verwendet.',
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
      en: 'Tricky prepositions: jouer à (sport/game) vs jouer de (instrument); penser à (think about) vs penser de (have opinion); se souvenir de vs se rappeler (no prep.).',
      es: 'Preposiciones difíciles: jouer à (deporte/juego) vs jouer de (instrumento); penser à (pensar en) vs penser de (opinar); se souvenir de vs se rappeler (sin prep.).',
      fr: 'Prépositions délicates : jouer à (sport/jeu) vs jouer de (instrument) ; penser à (penser à) vs penser de (avoir une opinion) ; se souvenir de vs se rappeler (sans prép.).',
      de: 'Schwierige Präpositionen: jouer à (Sport/Spiel) vs jouer de (Instrument); penser à (denken an) vs penser de (meinen über); se souvenir de vs se rappeler (ohne Präp.).',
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
      en: 'The passé simple is a literary past tense. Regular endings: -er → -ai, -as, -a, -âmes, -âtes, -èrent; -ir/-re → -is, -is, -it, -îmes, -îtes, -irent. Used in novels, history, and formal texts.',
      es: 'El passé simple es un tiempo pasado literario. Terminaciones regulares: -er → -ai, -as, -a, -âmes, -âtes, -èrent; -ir/-re → -is, -is, -it, -îmes, -îtes, -irent. Se usa en novelas, historia y textos formales.',
      fr: 'Le passé simple est un temps du passé littéraire. Terminaisons régulières : -er → -ai, -as, -a, -âmes, -âtes, -èrent ; -ir/-re → -is, -is, -it, -îmes, -îtes, -irent. Il s\'emploie dans les romans, l\'histoire et les textes formels.',
      de: 'Das Passé simple ist eine literarische Vergangenheitsform. Regelmäßige Endungen: -er → -ai, -as, -a, -âmes, -âtes, -èrent; -ir/-re → -is, -is, -it, -îmes, -îtes, -irent. Verwendet in Romanen, Geschichte und formellen Texten.',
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

  // ─── C1 ───────────────────────────────────────────────────────────────

  fr_c1_01: {
    rule: {
      en: 'The subjonctif plus-que-parfait is formed with the subjonctif imparfait of avoir/être + past participle. Extremely literary, it replaces the conditionnel passé in formal style.',
      es: 'El subjonctif plus-que-parfait se forma con el subjonctif imparfait de avoir/être + participio pasado. Extremadamente literario, reemplaza al conditionnel passé en estilo formal.',
      fr: 'Le subjonctif plus-que-parfait se forme avec le subjonctif imparfait de avoir/être + participe passé. Très littéraire, il remplace le conditionnel passé en style soutenu.',
      de: 'Der Subjonctif plus-que-parfait wird mit dem Subjonctif imparfait von avoir/être + Partizip Perfekt gebildet. Äußerst literarisch, ersetzt er das Conditionnel passé in gehobenem Stil.',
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
      en: 'The futur antérieur is formed with the futur simple of avoir/être + past participle. It expresses an action that will be completed before a future point, or a hypothesis about the past.',
      es: 'El futur antérieur se forma con el futur simple de avoir/être + participio pasado. Expresa una acción que estará completada antes de un punto futuro, o una hipótesis sobre el pasado.',
      fr: 'Le futur antérieur se forme avec le futur simple de avoir/être + participe passé. Il exprime une action achevée avant un moment futur, ou une hypothèse sur le passé.',
      de: 'Das Futur antérieur wird mit dem Futur simple von avoir/être + Partizip Perfekt gebildet. Es drückt eine Handlung aus, die vor einem zukünftigen Zeitpunkt abgeschlossen sein wird, oder eine Vermutung über die Vergangenheit.',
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
      en: 'Less common subjunctive triggers: quoique, de crainte que, en attendant que, si tant est que, non que, quelque ... que, pour peu que, à supposer que.',
      es: 'Desencadenantes del subjuntivo menos comunes: quoique, de crainte que, en attendant que, si tant est que, non que, quelque ... que, pour peu que, à supposer que.',
      fr: 'Déclencheurs du subjonctif moins courants : quoique, de crainte que, en attendant que, si tant est que, non que, quelque ... que, pour peu que, à supposer que.',
      de: 'Weniger häufige Subjonctif-Auslöser: quoique, de crainte que, en attendant que, si tant est que, non que, quelque ... que, pour peu que, à supposer que.',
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
      en: 'Speed drill across all 15 French tenses. Rapid recall of verb forms strengthens fluency and automaticity.',
      es: 'Ejercicio rápido a través de los 15 tiempos franceses. La recuperación rápida de formas verbales refuerza la fluidez y el automatismo.',
      fr: 'Drill rapide à travers les 15 temps français. La récupération rapide des formes verbales renforce la fluidité et l\'automatisme.',
      de: 'Schnellübung durch alle 15 französischen Zeiten. Schnelles Abrufen von Verbformen stärkt Flüssigkeit und Automatismus.',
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
      en: 'Mixed review combining conjugation, fill-in-the-blank, and choice exercises to reinforce all tenses and grammar points covered so far.',
      es: 'Revisión mixta que combina conjugación, rellenar huecos y ejercicios de elección para reforzar todos los tiempos y puntos gramaticales vistos hasta ahora.',
      fr: 'Révision mixte combinant conjugaison, textes à trous et exercices à choix pour renforcer tous les temps et points de grammaire vus jusqu\'ici.',
      de: 'Gemischte Wiederholung mit Konjugation, Lückentexten und Auswahlübungen zur Festigung aller bisher behandelten Zeiten und Grammatikpunkte.',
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
      en: 'Sequence of tenses (concordance des temps): When the main clause is in the past, the subordinate clause shifts tenses. Present → imparfait, passé composé → plus-que-parfait, futur → conditionnel.',
      es: 'Concordancia de tiempos: cuando la cláusula principal está en pasado, la subordinada cambia de tiempo. Presente → imparfait, passé composé → plus-que-parfait, futur → conditionnel.',
      fr: 'Concordance des temps : quand la principale est au passé, la subordonnée change de temps. Présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel.',
      de: 'Zeitenfolge (Concordance des temps): Wenn der Hauptsatz in der Vergangenheit steht, verschiebt sich die Zeit im Nebensatz. Präsens → Imparfait, Passé composé → Plus-que-parfait, Futur → Conditionnel.',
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
      en: 'In reported speech (discours indirect), tenses shift and pronouns/time markers change. Direct: "Je pars" → Indirect: Il a dit qu\'il partait. Question words are preserved; que replaces est-ce que.',
      es: 'En el discurso indirecto, los tiempos cambian y los pronombres/marcadores temporales se ajustan. Directo: "Je pars" → Indirecto: Il a dit qu\'il partait. Las palabras interrogativas se mantienen; que reemplaza est-ce que.',
      fr: 'Au discours indirect, les temps changent et les pronoms/marqueurs temporels s\'ajustent. Direct : « Je pars » → Indirect : Il a dit qu\'il partait. Les mots interrogatifs sont maintenus ; que remplace est-ce que.',
      de: 'In der indirekten Rede verschieben sich die Zeiten und Pronomen/Zeitangaben ändern sich. Direkt: "Je pars" → Indirekt: Il a dit qu\'il partait. Fragewörter bleiben erhalten; que ersetzt est-ce que.',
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
      en: 'Formal register uses inversion (a-t-il), ne...point, the passé simple, the subjonctif imparfait, and avoids contractions. Informal uses est-ce que, pas (without ne), and passé composé.',
      es: 'El registro formal usa inversión (a-t-il), ne...point, el passé simple, el subjonctif imparfait, y evita contracciones. El informal usa est-ce que, pas (sin ne), y passé composé.',
      fr: 'Le registre formel utilise l\'inversion (a-t-il), ne...point, le passé simple, le subjonctif imparfait, et évite les contractions. L\'informel utilise est-ce que, pas (sans ne), et le passé composé.',
      de: 'Das formelle Register verwendet Inversion (a-t-il), ne...point, das Passé simple, den Subjonctif imparfait und vermeidet Kontraktionen. Informell wird est-ce que, pas (ohne ne) und Passé composé verwendet.',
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
      en: 'Edge cases: après que takes the indicative (not subjunctive, despite common error). The subjunctive is used after le fait que, non pas que, ce n\'est pas que. Some verbs change meaning with mood (dire que + indic. vs dire que + subj.).',
      es: 'Casos límite: après que lleva indicativo (no subjuntivo, a pesar del error común). El subjuntivo se usa tras le fait que, non pas que, ce n\'est pas que. Algunos verbos cambian de significado según el modo (dire que + indic. vs dire que + subj.).',
      fr: 'Cas particuliers : après que est suivi de l\'indicatif (et non du subjonctif, malgré l\'erreur courante). Le subjonctif s\'emploie après le fait que, non pas que, ce n\'est pas que. Certains verbes changent de sens selon le mode (dire que + indic. vs dire que + subj.).',
      de: 'Grenzfälle: après que nimmt den Indikativ (nicht den Subjonctif, trotz des häufigen Fehlers). Der Subjonctif wird nach le fait que, non pas que, ce n\'est pas que verwendet. Einige Verben ändern ihre Bedeutung je nach Modus (dire que + Indik. vs dire que + Subj.).',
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
      en: 'Advanced gérondif: tout en + present participle emphasizes contrast or simultaneity. The gérondif must share the same subject as the main verb. Do not confuse with the participe présent used as an adjective.',
      es: 'Gérondif avanzado: tout en + participio presente enfatiza contraste o simultaneidad. El gérondif debe compartir el mismo sujeto que el verbo principal. No confundir con el participe présent usado como adjetivo.',
      fr: 'Gérondif avancé : tout en + participe présent souligne le contraste ou la simultanéité. Le gérondif doit partager le même sujet que le verbe principal. Ne pas confondre avec le participe présent employé comme adjectif.',
      de: 'Fortgeschrittenes Gérondif: tout en + Partizip Präsens betont Kontrast oder Gleichzeitigkeit. Das Gérondif muss dasselbe Subjekt wie das Hauptverb haben. Nicht mit dem als Adjektiv verwendeten Partizip Präsens verwechseln.',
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
      en: 'The passé simple of irregular verbs requires memorization. Key forms: être (fus), avoir (eus), faire (fis), prendre (pris), voir (vis), venir (vins), savoir (sus), pouvoir (pus), vouloir (voulus), dire (dis).',
      es: 'El passé simple de verbos irregulares requiere memorización. Formas clave: être (fus), avoir (eus), faire (fis), prendre (pris), voir (vis), venir (vins), savoir (sus), pouvoir (pus), vouloir (voulus), dire (dis).',
      fr: 'Le passé simple des verbes irréguliers nécessite la mémorisation. Formes clés : être (fus), avoir (eus), faire (fis), prendre (pris), voir (vis), venir (vins), savoir (sus), pouvoir (pus), vouloir (voulus), dire (dis).',
      de: 'Das Passé simple unregelmäßiger Verben muss auswendig gelernt werden. Wichtige Formen: être (fus), avoir (eus), faire (fis), prendre (pris), voir (vis), venir (vins), savoir (sus), pouvoir (pus), vouloir (voulus), dire (dis).',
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
      en: 'Comprehensive mastery review: all major tenses, moods, and grammar points. This final lesson tests your ability to handle any French conjugation or grammar challenge.',
      es: 'Revisión integral de dominio: todos los tiempos, modos y puntos gramaticales principales. Esta lección final pone a prueba tu capacidad para manejar cualquier desafío de conjugación o gramática francesa.',
      fr: 'Révision complète de maîtrise : tous les temps, modes et points de grammaire principaux. Cette dernière leçon teste votre capacité à relever tout défi de conjugaison ou de grammaire française.',
      de: 'Umfassende Meisterschaftswiederholung: alle wichtigen Zeiten, Modi und Grammatikpunkte. Diese letzte Lektion testet deine Fähigkeit, jede französische Konjugations- oder Grammatikherausforderung zu meistern.',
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
