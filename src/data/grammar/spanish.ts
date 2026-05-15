import { GrammarExplanation } from '../../types/curriculum';

export const spanishGrammarExplanations: Record<string, GrammarExplanation> = {
  // ─── A1 ───────────────────────────────────────────────────────────────

  es_a1_01: {
    rule: {
      en: 'Regular -ar verbs follow a fixed pattern in the present tense. Remove -ar and add: -o, -as, -a, -amos, -áis, -an.',
      es: 'Los verbos regulares en -ar siguen un patrón fijo en presente. Se quita -ar y se añade: -o, -as, -a, -amos, -áis, -an.',
      fr: 'Les verbes réguliers en -ar suivent un schéma fixe au présent. On enlève -ar et on ajoute : -o, -as, -a, -amos, -áis, -an.',
      de: 'Regelmäßige -ar-Verben folgen einem festen Muster im Präsens. Man entfernt -ar und fügt hinzu: -o, -as, -a, -amos, -áis, -an.',
    },
    examples: [
      {
        sentence: 'Yo hablo español.',
        translation: { en: 'I speak Spanish.', es: 'Yo hablo español.', fr: 'Je parle espagnol.', de: 'Ich spreche Spanisch.' },
      },
      {
        sentence: 'Ellos trabajan mucho.',
        translation: { en: 'They work a lot.', es: 'Ellos trabajan mucho.', fr: 'Ils travaillent beaucoup.', de: 'Sie arbeiten viel.' },
      },
      {
        sentence: 'Nosotros miramos la televisión.',
        translation: { en: 'We watch television.', es: 'Nosotros miramos la televisión.', fr: 'Nous regardons la télévision.', de: 'Wir schauen Fernsehen.' },
      },
    ],
  },

  es_a1_02: {
    rule: {
      en: 'Regular -er verbs: remove -er, add -o, -es, -e, -emos, -éis, -en. Regular -ir verbs: remove -ir, add -o, -es, -e, -imos, -ís, -en.',
      es: 'Verbos regulares en -er: se quita -er y se añade -o, -es, -e, -emos, -éis, -en. En -ir: -o, -es, -e, -imos, -ís, -en.',
      fr: 'Verbes en -er : on enlève -er, on ajoute -o, -es, -e, -emos, -éis, -en. En -ir : -o, -es, -e, -imos, -ís, -en.',
      de: '-er-Verben: -er entfernen, -o, -es, -e, -emos, -éis, -en anhängen. -ir-Verben: -ir entfernen, -o, -es, -e, -imos, -ís, -en.',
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
      en: 'SER is irregular: soy, eres, es, somos, sois, son. It expresses identity, origin, profession, and permanent traits.',
      es: 'SER es irregular: soy, eres, es, somos, sois, son. Expresa identidad, origen, profesión y rasgos permanentes.',
      fr: 'SER est irrégulier : soy, eres, es, somos, sois, son. Il exprime l\'identité, l\'origine, la profession et les traits permanents.',
      de: 'SER ist unregelmäßig: soy, eres, es, somos, sois, son. Es drückt Identität, Herkunft, Beruf und dauerhafte Eigenschaften aus.',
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
    ],
  },

  es_a1_04: {
    rule: {
      en: 'ESTAR is irregular: estoy, estás, está, estamos, estáis, están. It expresses location, temporary states, and emotions.',
      es: 'ESTAR es irregular: estoy, estás, está, estamos, estáis, están. Expresa ubicación, estados temporales y emociones.',
      fr: 'ESTAR est irrégulier : estoy, estás, está, estamos, estáis, están. Il exprime le lieu, les états temporaires et les émotions.',
      de: 'ESTAR ist unregelmäßig: estoy, estás, está, estamos, estáis, están. Es drückt Ort, vorübergehende Zustände und Emotionen aus.',
    },
    examples: [
      {
        sentence: 'Estoy en casa.',
        translation: { en: 'I am at home.', es: 'Estoy en casa.', fr: 'Je suis à la maison.', de: 'Ich bin zu Hause.' },
      },
      {
        sentence: 'Ella está cansada.',
        translation: { en: 'She is tired.', es: 'Ella está cansada.', fr: 'Elle est fatiguée.', de: 'Sie ist müde.' },
      },
    ],
  },

  es_a1_05: {
    rule: {
      en: 'SER = permanent traits, identity, origin, profession. ESTAR = location, temporary states, emotions. Some adjectives change meaning: "ser listo" (clever) vs "estar listo" (ready).',
      es: 'SER = rasgos permanentes, identidad, origen, profesión. ESTAR = ubicación, estados temporales, emociones. Algunos adjetivos cambian: "ser listo" (inteligente) vs "estar listo" (preparado).',
      fr: 'SER = traits permanents, identité, origine, profession. ESTAR = lieu, états temporaires, émotions. Certains adjectifs changent : "ser listo" (intelligent) vs "estar listo" (prêt).',
      de: 'SER = dauerhafte Eigenschaften, Identität, Herkunft, Beruf. ESTAR = Ort, vorübergehende Zustände, Emotionen. Manche Adjektive ändern die Bedeutung: "ser listo" (klug) vs "estar listo" (bereit).',
    },
    examples: [
      {
        sentence: 'María es alta. María está enferma.',
        translation: { en: 'María is tall. María is sick.', es: 'María es alta. María está enferma.', fr: 'María est grande. María est malade.', de: 'María ist groß. María ist krank.' },
      },
      {
        sentence: 'La fiesta es en mi casa. Yo estoy en la fiesta.',
        translation: { en: 'The party is at my house. I am at the party.', es: 'La fiesta es en mi casa. Yo estoy en la fiesta.', fr: 'La fête est chez moi. Je suis à la fête.', de: 'Die Party ist bei mir. Ich bin auf der Party.' },
      },
    ],
  },

  es_a1_06: {
    rule: {
      en: 'Spanish has 4 articles: el/la (definite) and un/una (indefinite). They match the noun\'s gender: el libro (m.), la casa (f.), un perro (m.), una mesa (f.).',
      es: 'El español tiene 4 artículos: el/la (definidos) y un/una (indefinidos). Concuerdan con el género: el libro (m.), la casa (f.), un perro (m.), una mesa (f.).',
      fr: 'L\'espagnol a 4 articles : el/la (définis) et un/una (indéfinis). Ils s\'accordent en genre : el libro (m.), la casa (f.), un perro (m.), una mesa (f.).',
      de: 'Spanisch hat 4 Artikel: el/la (bestimmt) und un/una (unbestimmt). Sie richten sich nach dem Geschlecht: el libro (m.), la casa (f.), un perro (m.), una mesa (f.).',
    },
    examples: [
      {
        sentence: 'El gato está en la mesa.',
        translation: { en: 'The cat is on the table.', es: 'El gato está en la mesa.', fr: 'Le chat est sur la table.', de: 'Die Katze ist auf dem Tisch.' },
      },
      {
        sentence: 'Tengo un hermano y una hermana.',
        translation: { en: 'I have a brother and a sister.', es: 'Tengo un hermano y una hermana.', fr: 'J\'ai un frère et une sœur.', de: 'Ich habe einen Bruder und eine Schwester.' },
      },
    ],
  },

  es_a1_07: {
    rule: {
      en: 'Key irregular verbs in present: ir (voy, vas, va...), tener (tengo, tienes...), hacer (hago, haces...), poder (puedo, puedes...), querer (quiero, quieres...). Memorize each one!',
      es: 'Verbos irregulares clave en presente: ir (voy, vas, va...), tener (tengo, tienes...), hacer (hago, haces...), poder (puedo, puedes...), querer (quiero, quieres...). ¡Memorízalos!',
      fr: 'Verbes irréguliers clés au présent : ir (voy, vas, va...), tener (tengo, tienes...), hacer (hago, haces...), poder (puedo, puedes...), querer (quiero, quieres...). À mémoriser !',
      de: 'Wichtige unregelmäßige Verben im Präsens: ir (voy, vas, va...), tener (tengo, tienes...), hacer (hago, haces...), poder (puedo, puedes...), querer (quiero, quieres...). Auswendig lernen!',
    },
    examples: [
      {
        sentence: 'Yo voy al colegio.',
        translation: { en: 'I go to school.', es: 'Yo voy al colegio.', fr: 'Je vais à l\'école.', de: 'Ich gehe zur Schule.' },
      },
      {
        sentence: 'Ella tiene tres hijos.',
        translation: { en: 'She has three children.', es: 'Ella tiene tres hijos.', fr: 'Elle a trois enfants.', de: 'Sie hat drei Kinder.' },
      },
      {
        sentence: '¿Qué haces hoy?',
        translation: { en: 'What are you doing today?', es: '¿Qué haces hoy?', fr: 'Que fais-tu aujourd\'hui ?', de: 'Was machst du heute?' },
      },
    ],
  },

  es_a1_08: {
    rule: {
      en: 'The present continuous is formed with estar + gerund (-ando for -ar, -iendo for -er/-ir). It describes actions happening right now.',
      es: 'El presente continuo se forma con estar + gerundio (-ando para -ar, -iendo para -er/-ir). Describe acciones que ocurren ahora mismo.',
      fr: 'Le présent continu se forme avec estar + gérondif (-ando pour -ar, -iendo pour -er/-ir). Il décrit des actions en cours.',
      de: 'Die Verlaufsform wird mit estar + Gerundium gebildet (-ando für -ar, -iendo für -er/-ir). Sie beschreibt gerade stattfindende Handlungen.',
    },
    examples: [
      {
        sentence: 'Estoy hablando por teléfono.',
        translation: { en: 'I am talking on the phone.', es: 'Estoy hablando por teléfono.', fr: 'Je suis en train de parler au téléphone.', de: 'Ich telefoniere gerade.' },
      },
      {
        sentence: 'Ellos están comiendo.',
        translation: { en: 'They are eating.', es: 'Ellos están comiendo.', fr: 'Ils sont en train de manger.', de: 'Sie essen gerade.' },
      },
    ],
  },

  es_a1_09: {
    rule: {
      en: 'Gustar-type verbs use indirect object pronouns (me/te/le/nos/os/les) + gusta (singular) or gustan (plural). The thing liked is the subject: "Me gusta el cafe" = Coffee pleases me.',
      es: 'Los verbos tipo gustar usan pronombres de objeto indirecto (me/te/le/nos/os/les) + gusta (singular) o gustan (plural). Lo que gusta es el sujeto.',
      fr: 'Les verbes comme gustar utilisent les pronoms COI (me/te/le/nos/os/les) + gusta (singulier) ou gustan (pluriel). Ce qui plait est le sujet.',
      de: 'Gustar-Verben verwenden indirekte Objektpronomen (me/te/le/nos/os/les) + gusta (Singular) oder gustan (Plural). Das, was gefällt, ist das Subjekt.',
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
        translation: { en: 'We are interested in science.', es: 'Nos interesan las ciencias.', fr: 'Les sciences nous interessent.', de: 'Uns interessieren die Wissenschaften.' },
      },
    ],
  },

  // ─── A2 ───────────────────────────────────────────────────────────────

  es_a2_01: {
    rule: {
      en: 'The pretérito indefinido describes completed past actions. Regular endings: -ar → -é, -aste, -ó, -amos, -asteis, -aron. -er/-ir → -í, -iste, -ió, -imos, -isteis, -ieron.',
      es: 'El pretérito indefinido describe acciones pasadas completadas. Terminaciones regulares: -ar → -é, -aste, -ó, -amos, -asteis, -aron. -er/-ir → -í, -iste, -ió, -imos, -isteis, -ieron.',
      fr: 'Le passé simple décrit des actions passées achevées. Terminaisons régulières : -ar → -é, -aste, -ó, -amos, -asteis, -aron. -er/-ir → -í, -iste, -ió, -imos, -isteis, -ieron.',
      de: 'Das Indefinido beschreibt abgeschlossene vergangene Handlungen. Regelmäßige Endungen: -ar → -é, -aste, -ó, -amos, -asteis, -aron. -er/-ir → -í, -iste, -ió, -imos, -isteis, -ieron.',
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
    ],
  },

  es_a2_02: {
    rule: {
      en: 'Many common verbs are irregular in the indefinido: ir/ser → fui, hacer → hice, decir → dije, tener → tuve, estar → estuve. Their stems change completely.',
      es: 'Muchos verbos comunes son irregulares en indefinido: ir/ser → fui, hacer → hice, decir → dije, tener → tuve, estar → estuve. Sus raíces cambian completamente.',
      fr: 'Beaucoup de verbes courants sont irréguliers au passé simple : ir/ser → fui, hacer → hice, decir → dije, tener → tuve, estar → estuve.',
      de: 'Viele häufige Verben sind im Indefinido unregelmäßig: ir/ser → fui, hacer → hice, decir → dije, tener → tuve, estar → estuve. Ihre Stämme ändern sich komplett.',
    },
    examples: [
      {
        sentence: 'Fui al cine anoche.',
        translation: { en: 'I went to the cinema last night.', es: 'Fui al cine anoche.', fr: 'Je suis allé au cinéma hier soir.', de: 'Ich ging gestern Abend ins Kino.' },
      },
      {
        sentence: 'Ella hizo la tarea.',
        translation: { en: 'She did the homework.', es: 'Ella hizo la tarea.', fr: 'Elle a fait les devoirs.', de: 'Sie machte die Hausaufgabe.' },
      },
    ],
  },

  es_a2_03: {
    rule: {
      en: 'The imperfect describes habitual or ongoing past actions. Endings: -ar → -aba, -abas, -aba, -ábamos, -abais, -aban. -er/-ir → -ía, -ías, -ía, -íamos, -íais, -ían.',
      es: 'El imperfecto describe acciones habituales o continuas en el pasado. Terminaciones: -ar → -aba, -abas, -aba, -ábamos, -abais, -aban. -er/-ir → -ía, -ías, -ía, -íamos, -íais, -ían.',
      fr: 'L\'imparfait décrit des actions habituelles ou continues dans le passé. Terminaisons : -ar → -aba, -abas, ... -er/-ir → -ía, -ías, ...',
      de: 'Das Imperfekt beschreibt gewohnheitsmäßige oder andauernde Handlungen in der Vergangenheit. Endungen: -ar → -aba, -abas, ... -er/-ir → -ía, -ías, ...',
    },
    examples: [
      {
        sentence: 'De niño, jugaba en el parque.',
        translation: { en: 'As a child, I used to play in the park.', es: 'De niño, jugaba en el parque.', fr: 'Enfant, je jouais dans le parc.', de: 'Als Kind spielte ich im Park.' },
      },
      {
        sentence: 'Ella siempre comía a las dos.',
        translation: { en: 'She always ate at two.', es: 'Ella siempre comía a las dos.', fr: 'Elle mangeait toujours à deux heures.', de: 'Sie aß immer um zwei.' },
      },
    ],
  },

  es_a2_04: {
    rule: {
      en: 'Indefinido = completed, one-time actions (ayer, una vez). Imperfecto = habitual, ongoing, or background actions (siempre, de niño, mientras).',
      es: 'Indefinido = acciones completadas, puntuales (ayer, una vez). Imperfecto = acciones habituales, continuas o de fondo (siempre, de niño, mientras).',
      fr: 'Indefinido = actions ponctuelles, achevées (ayer, una vez). Imperfecto = actions habituelles, continues ou de fond (siempre, de niño, mientras).',
      de: 'Indefinido = abgeschlossene, einmalige Handlungen (ayer, una vez). Imperfecto = gewohnheitsmäßige, andauernde oder Hintergrund-Handlungen (siempre, de niño, mientras).',
    },
    examples: [
      {
        sentence: 'Llovía cuando salí de casa.',
        translation: { en: 'It was raining when I left the house.', es: 'Llovía cuando salí de casa.', fr: 'Il pleuvait quand je suis sorti.', de: 'Es regnete, als ich das Haus verließ.' },
      },
      {
        sentence: 'Ayer compré un libro. De joven leía mucho.',
        translation: { en: 'Yesterday I bought a book. As a young person I used to read a lot.', es: 'Ayer compré un libro. De joven leía mucho.', fr: 'Hier j\'ai acheté un livre. Jeune, je lisais beaucoup.', de: 'Gestern kaufte ich ein Buch. Als junger Mensch las ich viel.' },
      },
    ],
  },

  es_a2_05: {
    rule: {
      en: 'POR = reason/cause, exchange, duration, means, "through". PARA = purpose/goal, recipient, deadline, destination, opinion.',
      es: 'POR = causa/razón, intercambio, duración, medio, "a través de". PARA = propósito/meta, destinatario, plazo, destino, opinión.',
      fr: 'POR = cause, échange, durée, moyen, "à travers". PARA = but, destinataire, date limite, destination, opinion.',
      de: 'POR = Grund/Ursache, Tausch, Dauer, Mittel, "durch". PARA = Zweck/Ziel, Empfänger, Frist, Richtung, Meinung.',
    },
    examples: [
      {
        sentence: 'Estudio por la mañana. Estudio para el examen.',
        translation: { en: 'I study in the morning. I study for the exam.', es: 'Estudio por la mañana. Estudio para el examen.', fr: 'J\'étudie le matin. J\'étudie pour l\'examen.', de: 'Ich lerne am Morgen. Ich lerne für die Prüfung.' },
      },
      {
        sentence: 'Este regalo es para ti. Gracias por el regalo.',
        translation: { en: 'This gift is for you. Thanks for the gift.', es: 'Este regalo es para ti. Gracias por el regalo.', fr: 'Ce cadeau est pour toi. Merci pour le cadeau.', de: 'Dieses Geschenk ist für dich. Danke für das Geschenk.' },
      },
    ],
  },

  es_a2_06: {
    rule: {
      en: 'Direct object pronouns replace the noun receiving the action: me, te, lo/la, nos, os, los/las. They go before the conjugated verb.',
      es: 'Los pronombres de objeto directo sustituyen al sustantivo que recibe la acción: me, te, lo/la, nos, os, los/las. Van antes del verbo conjugado.',
      fr: 'Les pronoms COD remplacent le nom recevant l\'action : me, te, lo/la, nos, os, los/las. Ils se placent avant le verbe conjugué.',
      de: 'Direkte Objektpronomen ersetzen das Nomen, das die Handlung empfängt: me, te, lo/la, nos, os, los/las. Sie stehen vor dem konjugierten Verb.',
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
    ],
  },

  es_a2_07: {
    rule: {
      en: 'The future simple uses the infinitive as stem + endings: -é, -ás, -á, -emos, -éis, -án. Irregular stems: tener→tendr-, hacer→har-, poder→podr-.',
      es: 'El futuro simple usa el infinitivo como raíz + terminaciones: -é, -ás, -á, -emos, -éis, -án. Raíces irregulares: tener→tendr-, hacer→har-, poder→podr-.',
      fr: 'Le futur simple utilise l\'infinitif comme radical + terminaisons : -é, -ás, -á, -emos, -éis, -án. Radicaux irréguliers : tener→tendr-, hacer→har-.',
      de: 'Das einfache Futur nutzt den Infinitiv als Stamm + Endungen: -é, -ás, -á, -emos, -éis, -án. Unregelmäßige Stämme: tener→tendr-, hacer→har-, poder→podr-.',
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
    ],
  },

  es_a2_08: {
    rule: {
      en: 'Comparisons: más/menos + adjective + que (more/less ... than). Equal: tan + adjective + como (as ... as). Irregular: bueno→mejor, malo→peor, grande→mayor, pequeño→menor.',
      es: 'Comparaciones: más/menos + adjetivo + que. Igualdad: tan + adjetivo + como. Irregulares: bueno→mejor, malo→peor, grande→mayor, pequeño→menor.',
      fr: 'Comparaisons : más/menos + adjectif + que. Égalité : tan + adjectif + como. Irréguliers : bueno→mejor, malo→peor, grande→mayor, pequeño→menor.',
      de: 'Vergleiche: más/menos + Adjektiv + que (mehr/weniger als). Gleichheit: tan + Adjektiv + como (so ... wie). Unregelmäßig: bueno→mejor, malo→peor, grande→mayor, pequeño→menor.',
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
    ],
  },

  // ─── B1 ───────────────────────────────────────────────────────────────

  es_b1_01: {
    rule: {
      en: 'The present perfect = haber (present) + past participle. Haber: he, has, ha, hemos, habéis, han. Participle: -ar→-ado, -er/-ir→-ido. Irregular: hecho, dicho, escrito, visto, puesto.',
      es: 'El pretérito perfecto = haber (presente) + participio. Haber: he, has, ha, hemos, habéis, han. Participio: -ar→-ado, -er/-ir→-ido. Irregulares: hecho, dicho, escrito, visto, puesto.',
      fr: 'Le passé composé espagnol = haber (présent) + participe passé. Haber : he, has, ha, hemos, habéis, han. Participe : -ar→-ado, -er/-ir→-ido. Irréguliers : hecho, dicho, escrito.',
      de: 'Das Perfekt = haber (Präsens) + Partizip. Haber: he, has, ha, hemos, habéis, han. Partizip: -ar→-ado, -er/-ir→-ido. Unregelmäßig: hecho, dicho, escrito, visto, puesto.',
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
    ],
  },

  es_b1_02: {
    rule: {
      en: 'The pluperfect = haber (imperfect) + past participle. Haber: había, habías, había, habíamos, habíais, habían. It describes an action completed before another past action.',
      es: 'El pluscuamperfecto = haber (imperfecto) + participio. Haber: había, habías, había, habíamos, habíais, habían. Describe una acción anterior a otra acción pasada.',
      fr: 'Le plus-que-parfait = haber (imparfait) + participe passé. Haber : había, habías, había... Il décrit une action antérieure à une autre action passée.',
      de: 'Das Plusquamperfekt = haber (Imperfekt) + Partizip. Haber: había, habías, había, habíamos, habíais, habían. Es beschreibt eine vor einer anderen vergangenen Handlung abgeschlossene Handlung.',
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
    ],
  },

  es_b1_03: {
    rule: {
      en: 'The conditional uses the infinitive + endings: -ía, -ías, -ía, -íamos, -íais, -ían. Irregular stems are the same as the future. It expresses hypothetical situations and polite requests.',
      es: 'El condicional usa el infinitivo + terminaciones: -ía, -ías, -ía, -íamos, -íais, -ían. Las raíces irregulares son las mismas del futuro. Expresa situaciones hipotéticas y peticiones corteses.',
      fr: 'Le conditionnel utilise l\'infinitif + terminaisons : -ía, -ías, -ía, -íamos, -íais, -ían. Les radicaux irréguliers sont ceux du futur. Il exprime des hypothèses et des requêtes polies.',
      de: 'Das Konditional nutzt den Infinitiv + Endungen: -ía, -ías, -ía, -íamos, -íais, -ían. Unregelmäßige Stämme sind wie im Futur. Es drückt hypothetische Situationen und höfliche Bitten aus.',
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
    ],
  },

  es_b1_04: {
    rule: {
      en: 'Present subjunctive: -ar → -e, -es, -e, -emos, -éis, -en. -er/-ir → -a, -as, -a, -amos, -áis, -an. Used after expressions of wish, doubt, emotion, and impersonal expressions.',
      es: 'Subjuntivo presente: -ar → -e, -es, -e, -emos, -éis, -en. -er/-ir → -a, -as, -a, -amos, -áis, -an. Se usa tras expresiones de deseo, duda, emoción y expresiones impersonales.',
      fr: 'Subjonctif présent : -ar → -e, -es, -e, -emos, -éis, -en. -er/-ir → -a, -as, -a, -amos, -áis, -an. Utilisé après des expressions de souhait, doute, émotion.',
      de: 'Subjuntivo Präsens: -ar → -e, -es, -e, -emos, -éis, -en. -er/-ir → -a, -as, -a, -amos, -áis, -an. Verwendet nach Ausdrücken des Wunsches, Zweifels, der Emotion und unpersönlichen Ausdrücken.',
    },
    examples: [
      {
        sentence: 'Quiero que vengas a mi fiesta.',
        translation: { en: 'I want you to come to my party.', es: 'Quiero que vengas a mi fiesta.', fr: 'Je veux que tu viennes à ma fête.', de: 'Ich will, dass du zu meiner Party kommst.' },
      },
      {
        sentence: 'Es importante que estudies.',
        translation: { en: 'It is important that you study.', es: 'Es importante que estudies.', fr: 'Il est important que tu étudies.', de: 'Es ist wichtig, dass du lernst.' },
      },
    ],
  },

  es_b1_05: {
    rule: {
      en: 'The subjunctive is triggered by: wishes (quiero que...), emotions (me alegra que...), doubt (dudo que...), impersonal expressions (es necesario que...), and negated beliefs (no creo que...).',
      es: 'El subjuntivo se activa con: deseos (quiero que...), emociones (me alegra que...), duda (dudo que...), expresiones impersonales (es necesario que...) y creencias negadas (no creo que...).',
      fr: 'Le subjonctif est déclenché par : souhaits (quiero que...), émotions (me alegra que...), doute (dudo que...), expressions impersonnelles (es necesario que...) et croyances niées (no creo que...).',
      de: 'Der Subjuntivo wird ausgelöst durch: Wünsche (quiero que...), Emotionen (me alegra que...), Zweifel (dudo que...), unpersönliche Ausdrücke (es necesario que...) und verneinte Überzeugungen (no creo que...).',
    },
    examples: [
      {
        sentence: 'Espero que llueva mañana.',
        translation: { en: 'I hope it rains tomorrow.', es: 'Espero que llueva mañana.', fr: 'J\'espère qu\'il pleuvra demain.', de: 'Ich hoffe, es regnet morgen.' },
      },
      {
        sentence: 'No creo que él tenga razón.',
        translation: { en: 'I don\'t think he is right.', es: 'No creo que él tenga razón.', fr: 'Je ne crois pas qu\'il ait raison.', de: 'Ich glaube nicht, dass er Recht hat.' },
      },
    ],
  },

  es_b1_06: {
    rule: {
      en: 'Advanced POR/PARA: por + infinitive = reason not yet done ("por hacer" = still to be done). Para + infinitive = purpose. "Estar para" = about to. "Estar por" = feeling like / still undone.',
      es: 'POR/PARA avanzado: por + infinitivo = pendiente ("por hacer" = sin hacer). Para + infinitivo = propósito. "Estar para" = a punto de. "Estar por" = tener ganas de / aún sin hacer.',
      fr: 'POR/PARA avancé : por + infinitif = reste à faire. Para + infinitif = but. "Estar para" = sur le point de. "Estar por" = avoir envie de / pas encore fait.',
      de: 'POR/PARA fortgeschritten: por + Infinitiv = noch zu erledigen. Para + Infinitiv = Zweck. "Estar para" = kurz davor. "Estar por" = Lust haben / noch nicht erledigt.',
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
    ],
  },

  es_b1_07: {
    rule: {
      en: 'Indirect object pronouns indicate to/for whom: me, te, le, nos, os, les. They go before the conjugated verb. "Le" can be ambiguous — add "a él/ella/usted" to clarify.',
      es: 'Los pronombres de objeto indirecto indican a/para quién: me, te, le, nos, os, les. Van antes del verbo conjugado. "Le" puede ser ambiguo — añade "a él/ella/usted" para aclarar.',
      fr: 'Les pronoms COI indiquent à/pour qui : me, te, le, nos, os, les. Ils se placent avant le verbe conjugué. "Le" peut être ambigu — ajoutez "a él/ella/usted" pour préciser.',
      de: 'Indirekte Objektpronomen zeigen wem: me, te, le, nos, os, les. Sie stehen vor dem konjugierten Verb. "Le" kann mehrdeutig sein — "a él/ella/usted" zur Klärung hinzufügen.',
    },
    examples: [
      {
        sentence: 'Le doy el libro a María.',
        translation: { en: 'I give the book to María.', es: 'Le doy el libro a María.', fr: 'Je donne le livre à María.', de: 'Ich gebe María das Buch.' },
      },
      {
        sentence: '¿Me puedes decir la hora?',
        translation: { en: 'Can you tell me the time?', es: '¿Me puedes decir la hora?', fr: 'Tu peux me dire l\'heure ?', de: 'Kannst du mir die Uhrzeit sagen?' },
      },
    ],
  },

  es_b1_08: {
    rule: {
      en: 'Affirmative imperative: tú → 3rd person present (habla, come, vive). Usted → subjunctive (hable, coma). Irregulars: ven, ten, pon, sal, haz, di, sé, ve.',
      es: 'Imperativo afirmativo: tú → 3.ª persona presente (habla, come, vive). Usted → subjuntivo (hable, coma). Irregulares: ven, ten, pon, sal, haz, di, sé, ve.',
      fr: 'Impératif affirmatif : tú → 3e personne présent (habla, come, vive). Usted → subjonctif (hable, coma). Irréguliers : ven, ten, pon, sal, haz, di, sé, ve.',
      de: 'Bejahender Imperativ: tú → 3. Person Präsens (habla, come, vive). Usted → Subjuntivo (hable, coma). Unregelmäßig: ven, ten, pon, sal, haz, di, sé, ve.',
    },
    examples: [
      {
        sentence: '¡Habla más despacio!',
        translation: { en: 'Speak more slowly!', es: '¡Habla más despacio!', fr: 'Parle plus lentement !', de: 'Sprich langsamer!' },
      },
      {
        sentence: '¡Ven aquí! ¡Haz tu tarea!',
        translation: { en: 'Come here! Do your homework!', es: '¡Ven aquí! ¡Haz tu tarea!', fr: 'Viens ici ! Fais tes devoirs !', de: 'Komm her! Mach deine Hausaufgabe!' },
      },
    ],
  },

  // ─── B2 ───────────────────────────────────────────────────────────────

  es_b2_01: {
    rule: {
      en: 'Imperfect subjunctive: take 3rd person plural indefinido, drop -ron, add -ra/-ras/-ra/-ramos/-rais/-ran (or -se form). Used in "si" clauses, wishes about the present, and after past triggers.',
      es: 'Subjuntivo imperfecto: toma la 3.ª persona plural del indefinido, quita -ron, añade -ra/-ras/-ra/-ramos/-rais/-ran (o forma -se). Se usa en cláusulas "si", deseos sobre el presente y tras activadores pasados.',
      fr: 'Subjonctif imparfait : prendre la 3e personne pluriel du passé simple, enlever -ron, ajouter -ra/-ras/-ra... Utilisé dans les clauses "si", souhaits au présent et après des déclencheurs au passé.',
      de: 'Subjuntivo Imperfekt: 3. Person Plural Indefinido nehmen, -ron entfernen, -ra/-ras/-ra/-ramos/-rais/-ran anhängen. Verwendet in „si"-Sätzen, Wünschen über die Gegenwart und nach Auslösern in der Vergangenheit.',
    },
    examples: [
      {
        sentence: 'Si tuviera dinero, viajaría.',
        translation: { en: 'If I had money, I would travel.', es: 'Si tuviera dinero, viajaría.', fr: 'Si j\'avais de l\'argent, je voyagerais.', de: 'Wenn ich Geld hätte, würde ich reisen.' },
      },
      {
        sentence: 'Quería que me ayudaras.',
        translation: { en: 'I wanted you to help me.', es: 'Quería que me ayudaras.', fr: 'Je voulais que tu m\'aides.', de: 'Ich wollte, dass du mir hilfst.' },
      },
    ],
  },

  es_b2_02: {
    rule: {
      en: 'Conditional perfect = habría + past participle. Expresses what would have happened. Often paired with pluperfect subjunctive in "si" clauses about the past.',
      es: 'Condicional perfecto = habría + participio. Expresa lo que habría ocurrido. Se combina frecuentemente con el pluscuamperfecto de subjuntivo en cláusulas "si" sobre el pasado.',
      fr: 'Conditionnel passé = habría + participe passé. Exprime ce qui se serait passé. Souvent combiné avec le plus-que-parfait du subjonctif dans les clauses "si" au passé.',
      de: 'Konditional Perfekt = habría + Partizip. Drückt aus, was passiert wäre. Wird oft mit dem Subjuntivo Plusquamperfekt in „si"-Sätzen über die Vergangenheit kombiniert.',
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
    ],
  },

  es_b2_03: {
    rule: {
      en: 'Perfect subjunctive = haya + past participle. Used when the subjunctive trigger refers to a completed action: "Espero que hayas dormido bien", "No creo que hayan llegado".',
      es: 'Subjuntivo perfecto = haya + participio. Se usa cuando el activador del subjuntivo se refiere a una acción completada: "Espero que hayas dormido bien", "No creo que hayan llegado".',
      fr: 'Subjonctif passé = haya + participe passé. Utilisé quand le déclencheur du subjonctif se réfère à une action accomplie : "Espero que hayas dormido bien".',
      de: 'Subjuntivo Perfekt = haya + Partizip. Wird verwendet, wenn der Subjuntivo-Auslöser sich auf eine abgeschlossene Handlung bezieht: "Espero que hayas dormido bien".',
    },
    examples: [
      {
        sentence: 'Espero que hayas entendido.',
        translation: { en: 'I hope you have understood.', es: 'Espero que hayas entendido.', fr: 'J\'espère que tu as compris.', de: 'Ich hoffe, du hast verstanden.' },
      },
      {
        sentence: 'Dudo que hayan terminado.',
        translation: { en: 'I doubt they have finished.', es: 'Dudo que hayan terminado.', fr: 'Je doute qu\'ils aient terminé.', de: 'Ich bezweifle, dass sie fertig sind.' },
      },
    ],
  },

  es_b2_04: {
    rule: {
      en: 'Subjunctive after doubt/negation/emotion/wish. Indicative after certainty/facts. Key contrast: "Creo que viene" (indicative) vs "No creo que venga" (subjunctive).',
      es: 'Subjuntivo tras duda/negación/emoción/deseo. Indicativo tras certeza/hechos. Contraste clave: "Creo que viene" (indicativo) vs "No creo que venga" (subjuntivo).',
      fr: 'Subjonctif après doute/négation/émotion/souhait. Indicatif après certitude/faits. Contraste clé : "Creo que viene" (indicatif) vs "No creo que venga" (subjonctif).',
      de: 'Subjuntivo nach Zweifel/Verneinung/Emotion/Wunsch. Indikativ nach Sicherheit/Fakten. Schlüsselkontrast: „Creo que viene" (Indikativ) vs „No creo que venga" (Subjuntivo).',
    },
    examples: [
      {
        sentence: 'Creo que tiene razón. / No creo que tenga razón.',
        translation: { en: 'I think he\'s right. / I don\'t think he\'s right.', es: 'Creo que tiene razón. / No creo que tenga razón.', fr: 'Je crois qu\'il a raison. / Je ne crois pas qu\'il ait raison.', de: 'Ich glaube, er hat Recht. / Ich glaube nicht, dass er Recht hat.' },
      },
      {
        sentence: 'Es seguro que viene. / Es posible que venga.',
        translation: { en: 'It\'s certain he\'s coming. / It\'s possible he\'s coming.', es: 'Es seguro que viene. / Es posible que venga.', fr: 'Il est sûr qu\'il vient. / Il est possible qu\'il vienne.', de: 'Es ist sicher, dass er kommt. / Es ist möglich, dass er kommt.' },
      },
    ],
  },

  es_b2_05: {
    rule: {
      en: 'Gerund (continuous): after estar, seguir, ir, llevar, andar. Infinitive: after prepositions (para, sin, al, antes de) and as subject/object. Key: "al + infinitivo" = upon doing.',
      es: 'Gerundio (continuo): tras estar, seguir, ir, llevar, andar. Infinitivo: tras preposiciones (para, sin, al, antes de) y como sujeto/objeto. Clave: "al + infinitivo" = al hacer algo.',
      fr: 'Gérondif : après estar, seguir, ir, llevar, andar. Infinitif : après les prépositions (para, sin, al, antes de) et comme sujet/objet. Clé : "al + infinitif" = en faisant.',
      de: 'Gerundium: nach estar, seguir, ir, llevar, andar. Infinitiv: nach Präpositionen (para, sin, al, antes de) und als Subjekt/Objekt. Schlüssel: „al + Infinitiv" = beim Tun.',
    },
    examples: [
      {
        sentence: 'Sigo estudiando español.',
        translation: { en: 'I keep studying Spanish.', es: 'Sigo estudiando español.', fr: 'Je continue à étudier l\'espagnol.', de: 'Ich lerne weiter Spanisch.' },
      },
      {
        sentence: 'Al llegar a casa, me duché.',
        translation: { en: 'Upon arriving home, I took a shower.', es: 'Al llegar a casa, me duché.', fr: 'En arrivant à la maison, je me suis douché.', de: 'Als ich zu Hause ankam, duschte ich.' },
      },
    ],
  },

  es_b2_06: {
    rule: {
      en: 'Negative imperative always uses the subjunctive: no + subjunctive form. Tú: no hables. Usted: no hable. Vosotros: no habléis. Pronouns go before the verb: ¡No lo hagas!',
      es: 'El imperativo negativo siempre usa el subjuntivo: no + forma subjuntiva. Tú: no hables. Usted: no hable. Vosotros: no habléis. Pronombres van antes del verbo: ¡No lo hagas!',
      fr: 'L\'impératif négatif utilise toujours le subjonctif : no + forme subjunctive. Tú : no hables. Les pronoms se placent avant le verbe : ¡No lo hagas!',
      de: 'Der verneinende Imperativ nutzt immer den Subjuntivo: no + Subjuntivo-Form. Tú: no hables. Usted: no hable. Pronomen stehen vor dem Verb: ¡No lo hagas!',
    },
    examples: [
      {
        sentence: '¡No hables tan alto!',
        translation: { en: 'Don\'t speak so loud!', es: '¡No hables tan alto!', fr: 'Ne parle pas si fort !', de: 'Sprich nicht so laut!' },
      },
      {
        sentence: '¡No te vayas!',
        translation: { en: 'Don\'t leave!', es: '¡No te vayas!', fr: 'Ne pars pas !', de: 'Geh nicht weg!' },
      },
    ],
  },

  es_b2_07: {
    rule: {
      en: 'Verb + preposition combos: soñar con, pensar en, depender de, insistir en, ayudar a, empezar a, dejar de, acabar de. The preposition is fixed and must be memorized with the verb.',
      es: 'Combinaciones verbo + preposición: soñar con, pensar en, depender de, insistir en, ayudar a, empezar a, dejar de, acabar de. La preposición es fija y debe memorizarse con el verbo.',
      fr: 'Combinaisons verbe + préposition : soñar con, pensar en, depender de, insistir en, ayudar a, empezar a. La préposition est fixe et doit être mémorisée.',
      de: 'Verb + Präposition: soñar con, pensar en, depender de, insistir en, ayudar a, empezar a, dejar de, acabar de. Die Präposition ist fest und muss mit dem Verb gelernt werden.',
    },
    examples: [
      {
        sentence: 'Sueño con viajar al espacio.',
        translation: { en: 'I dream of traveling to space.', es: 'Sueño con viajar al espacio.', fr: 'Je rêve de voyager dans l\'espace.', de: 'Ich träume davon, ins All zu reisen.' },
      },
      {
        sentence: 'Acabo de llegar.',
        translation: { en: 'I have just arrived.', es: 'Acabo de llegar.', fr: 'Je viens d\'arriver.', de: 'Ich bin gerade angekommen.' },
      },
    ],
  },

  // ─── C1 ───────────────────────────────────────────────────────────────

  es_c1_01: {
    rule: {
      en: 'Pluperfect subjunctive = hubiera/hubiese + past participle. Used in unreal "si" clauses about the past and after past-tense triggers requiring a completed subjunctive action.',
      es: 'Subjuntivo pluscuamperfecto = hubiera/hubiese + participio. Se usa en cláusulas "si" irreales sobre el pasado y tras activadores en pasado que requieren una acción subjuntiva completada.',
      fr: 'Subjonctif plus-que-parfait = hubiera/hubiese + participe passé. Utilisé dans les clauses "si" irréelles au passé et après des déclencheurs au passé.',
      de: 'Subjuntivo Plusquamperfekt = hubiera/hubiese + Partizip. Wird in irrealen „si"-Sätzen über die Vergangenheit verwendet und nach Auslösern in der Vergangenheit.',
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
    ],
  },

  es_c1_02: {
    rule: {
      en: 'Future perfect = habré + past participle. Expresses what will have happened by a certain time, or speculation about the past: "Habrá salido" (he must have left).',
      es: 'Futuro perfecto = habré + participio. Expresa lo que habrá ocurrido en un momento dado, o especulación sobre el pasado: "Habrá salido" (debe de haber salido).',
      fr: 'Futur antérieur = habré + participe passé. Exprime ce qui aura eu lieu à un moment donné, ou spéculation sur le passé : "Habrá salido" (il est sans doute parti).',
      de: 'Futur II = habré + Partizip. Drückt aus, was bis zu einem bestimmten Zeitpunkt geschehen sein wird, oder Vermutungen über die Vergangenheit: „Habrá salido" (er wird wohl gegangen sein).',
    },
    examples: [
      {
        sentence: 'Para las ocho habré terminado.',
        translation: { en: 'By eight I will have finished.', es: 'Para las ocho habré terminado.', fr: 'À huit heures j\'aurai terminé.', de: 'Bis acht werde ich fertig sein.' },
      },
      {
        sentence: '¿Dónde estará? Habrá ido al supermercado.',
        translation: { en: 'Where is he? He must have gone to the supermarket.', es: '¿Dónde estará? Habrá ido al supermercado.', fr: 'Où est-il ? Il sera allé au supermarché.', de: 'Wo ist er? Er wird wohl zum Supermarkt gegangen sein.' },
      },
    ],
  },

  es_c1_03: {
    rule: {
      en: 'Advanced subjunctive triggers: aunque + subjunctive (even if/concession), para que (so that), a menos que (unless), como si (as if), sin que (without), antes de que (before).',
      es: 'Activadores avanzados del subjuntivo: aunque + subjuntivo (concesión), para que (para que), a menos que (a no ser que), como si (como si), sin que (sin que), antes de que (antes de que).',
      fr: 'Déclencheurs avancés du subjonctif : aunque + subjonctif (concession), para que (pour que), a menos que (à moins que), como si (comme si), sin que (sans que), antes de que (avant que).',
      de: 'Fortgeschrittene Subjuntivo-Auslöser: aunque + Subjuntivo (Einräumung), para que (damit), a menos que (es sei denn), como si (als ob), sin que (ohne dass), antes de que (bevor).',
    },
    examples: [
      {
        sentence: 'Aunque llueva, saldré.',
        translation: { en: 'Even if it rains, I\'ll go out.', es: 'Aunque llueva, saldré.', fr: 'Même s\'il pleut, je sortirai.', de: 'Selbst wenn es regnet, gehe ich raus.' },
      },
      {
        sentence: 'Salió sin que nadie lo viera.',
        translation: { en: 'He left without anyone seeing him.', es: 'Salió sin que nadie lo viera.', fr: 'Il est parti sans que personne ne le voie.', de: 'Er ging, ohne dass ihn jemand sah.' },
      },
    ],
  },

  es_c1_04: {
    rule: {
      en: 'Speed conjugation practice across all 16 Spanish tenses. Focus on quick recall of both regular patterns and irregular stems. The key is automatic recognition of tense + pronoun + verb.',
      es: 'Práctica rápida de conjugación en los 16 tiempos verbales del español. Enfócate en la recuperación rápida de patrones regulares e irregulares. La clave es el reconocimiento automático de tiempo + pronombre + verbo.',
      fr: 'Pratique rapide de conjugaison dans les 16 temps espagnols. Concentrez-vous sur le rappel rapide des formes régulières et irrégulières. La clé est la reconnaissance automatique temps + pronom + verbe.',
      de: 'Schnelle Konjugationsübung über alle 16 spanischen Zeiten. Fokus auf schnellem Abruf regulärer und irregulärer Formen. Der Schlüssel ist automatisches Erkennen von Zeit + Pronomen + Verb.',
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
    ],
  },

  es_c1_05: {
    rule: {
      en: 'This review combines conjugation, fill-in-the-blank, and choice exercises across all tenses and grammar topics you\'ve learned. Expect any tense, any verb, any grammar point.',
      es: 'Este repaso combina conjugación, completar y ejercicios de elección en todos los tiempos y temas gramaticales aprendidos. Espera cualquier tiempo, verbo o tema gramatical.',
      fr: 'Cette révision combine conjugaison, textes à trous et exercices à choix sur tous les temps et sujets grammaticaux appris. Attendez-vous à tout.',
      de: 'Diese Wiederholung kombiniert Konjugation, Lückentext und Auswahlübungen über alle gelernten Zeiten und Grammatikthemen. Erwarte jede Zeit, jedes Verb, jeden Grammatikpunkt.',
    },
    examples: [
      {
        sentence: 'Si yo ___ (saber) la verdad, te la diría.',
        translation: { en: 'If I knew the truth, I would tell you.', es: 'Si yo supiera la verdad, te la diría.', fr: 'Si je savais la vérité, je te la dirais.', de: 'Wenn ich die Wahrheit wüsste, würde ich sie dir sagen.' },
      },
      {
        sentence: 'Ella ___ (ir) al mercado ayer.',
        translation: { en: 'She went to the market yesterday.', es: 'Ella fue al mercado ayer.', fr: 'Elle est allée au marché hier.', de: 'Sie ging gestern zum Markt.' },
      },
    ],
  },

  es_c1_06: {
    rule: {
      en: 'Discourse connectors organize arguments: sin embargo/no obstante (however), por lo tanto/por consiguiente (therefore), de ahi que + subjunctive (hence), a pesar de que (despite), si bien (although), siempre y cuando + subjunctive (provided that).',
      es: 'Los conectores organizan argumentos: sin embargo/no obstante (contraste), por lo tanto/por consiguiente (consecuencia), de ahi que + subjuntivo (consecuencia), a pesar de que (concesion), si bien (concesion), siempre y cuando + subjuntivo (condicion).',
      fr: 'Les connecteurs organisent les arguments : sin embargo/no obstante (cependant), por lo tanto (par consequent), de ahi que + subjonctif (d\'ou), a pesar de que (malgre), si bien (bien que), siempre y cuando + subjonctif (pourvu que).',
      de: 'Diskursverbinder ordnen Argumente: sin embargo/no obstante (jedoch), por lo tanto (daher), de ahi que + Subjuntivo (daher), a pesar de que (trotz), si bien (obwohl), siempre y cuando + Subjuntivo (vorausgesetzt).',
    },
    examples: [
      {
        sentence: 'Estudio mucho; sin embargo, no apruebo.',
        translation: { en: 'I study a lot; however, I don\'t pass.', es: 'Estudio mucho; sin embargo, no apruebo.', fr: 'J\'etudie beaucoup ; cependant, je ne reussis pas.', de: 'Ich lerne viel; trotzdem bestehe ich nicht.' },
      },
      {
        sentence: 'No vino, de ahi que no sepa nada.',
        translation: { en: 'He didn\'t come, hence he knows nothing.', es: 'No vino, de ahi que no sepa nada.', fr: 'Il n\'est pas venu, d\'ou le fait qu\'il ne sache rien.', de: 'Er kam nicht, daher weiß er nichts.' },
      },
      {
        sentence: 'Te ayudare siempre y cuando me lo pidas.',
        translation: { en: 'I\'ll help you provided you ask me.', es: 'Te ayudare siempre y cuando me lo pidas.', fr: 'Je t\'aiderai pourvu que tu me le demandes.', de: 'Ich helfe dir, vorausgesetzt du bittest mich.' },
      },
    ],
  },

  // ─── C2 ───────────────────────────────────────────────────────────────

  es_c2_01: {
    rule: {
      en: 'Verbal periphrases combine a conjugated verb + infinitive/gerund/participle with special meaning: ir + gerundio (gradual), llevar + gerundio (duration), venir + gerundio (accumulation), andar + gerundio (repeated), tener + participio (result state).',
      es: 'Las perífrasis verbales combinan un verbo conjugado + infinitivo/gerundio/participio con significado especial: ir + gerundio (gradual), llevar + gerundio (duración), venir + gerundio (acumulación), andar + gerundio (repetido), tener + participio (estado resultante).',
      fr: 'Les périphrases verbales combinent un verbe conjugué + infinitif/gérondif/participe : ir + gérondif (graduel), llevar + gérondif (durée), venir + gérondif (accumulation), andar + gérondif (répété), tener + participe (état résultant).',
      de: 'Verbalperiphrasen kombinieren ein konjugiertes Verb + Infinitiv/Gerundium/Partizip: ir + Gerundium (allmählich), llevar + Gerundium (Dauer), venir + Gerundium (Anhäufung), andar + Gerundium (wiederholt), tener + Partizip (Ergebniszustand).',
    },
    examples: [
      {
        sentence: 'Llevo dos horas estudiando.',
        translation: { en: 'I\'ve been studying for two hours.', es: 'Llevo dos horas estudiando.', fr: 'Ça fait deux heures que j\'étudie.', de: 'Ich lerne seit zwei Stunden.' },
      },
      {
        sentence: 'La situación va mejorando poco a poco.',
        translation: { en: 'The situation is gradually improving.', es: 'La situación va mejorando poco a poco.', fr: 'La situation s\'améliore peu à peu.', de: 'Die Situation verbessert sich allmählich.' },
      },
    ],
  },

  es_c2_02: {
    rule: {
      en: '"Se" has 5+ functions: reflexive (se lava), reciprocal (se quieren), impersonal (se dice), passive (se venden), dative of interest (se me cayó). Context determines which one.',
      es: '"Se" tiene 5+ funciones: reflexivo (se lava), recíproco (se quieren), impersonal (se dice), pasivo (se venden), dativo ético (se me cayó). El contexto determina cuál es.',
      fr: '"Se" a 5+ fonctions : réfléchi (se lava), réciproque (se quieren), impersonnel (se dice), passif (se venden), datif éthique (se me cayó). Le contexte détermine laquelle.',
      de: '„Se" hat 5+ Funktionen: reflexiv (se lava), reziprok (se quieren), unpersönlich (se dice), passiv (se venden), Dativus ethicus (se me cayó). Der Kontext bestimmt welche.',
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
    ],
  },

  es_c2_03: {
    rule: {
      en: 'Mixed conditionals cross time frames: "Si hubiera estudiado (past), ahora sabría (present)" or "Si fuera rico (present), habría comprado (past)". The si-clause and result clause don\'t share the same time.',
      es: 'Las condicionales mixtas cruzan marcos temporales: "Si hubiera estudiado (pasado), ahora sabría (presente)" o "Si fuera rico (presente), habría comprado (pasado)". La cláusula "si" y el resultado no comparten el mismo tiempo.',
      fr: 'Les conditionnels mixtes croisent les cadres temporels : "Si hubiera estudiado (passé), ahora sabría (présent)" ou "Si fuera rico (présent), habría comprado (passé)".',
      de: 'Gemischte Konditionale kreuzen Zeitebenen: „Si hubiera estudiado (Vergangenheit), ahora sabría (Gegenwart)" oder „Si fuera rico (Gegenwart), habría comprado (Vergangenheit)".',
    },
    examples: [
      {
        sentence: 'Si hubiera dormido más, no estaría tan cansado.',
        translation: { en: 'If I had slept more, I wouldn\'t be so tired now.', es: 'Si hubiera dormido más, no estaría tan cansado.', fr: 'Si j\'avais dormi plus, je ne serais pas si fatigué.', de: 'Wenn ich mehr geschlafen hätte, wäre ich jetzt nicht so müde.' },
      },
      {
        sentence: 'Si fuera más organizado, no habría perdido las llaves.',
        translation: { en: 'If I were more organized, I wouldn\'t have lost the keys.', es: 'Si fuera más organizado, no habría perdido las llaves.', fr: 'Si j\'étais plus organisé, je n\'aurais pas perdu les clés.', de: 'Wenn ich organisierter wäre, hätte ich die Schlüssel nicht verloren.' },
      },
    ],
  },

  es_c2_04: {
    rule: {
      en: 'Reported speech shifts tenses back: present→imperfect, indefinido→pluperfect, future→conditional, imperative→subjunctive imperfect. Time/place markers also change: hoy→ese día, aquí→allí.',
      es: 'El estilo indirecto retrocede los tiempos: presente→imperfecto, indefinido→pluscuamperfecto, futuro→condicional, imperativo→subjuntivo imperfecto. Marcadores temporales también cambian: hoy→ese día, aquí→allí.',
      fr: 'Le discours indirect recule les temps : présent→imparfait, passé simple→plus-que-parfait, futur→conditionnel, impératif→subjonctif imparfait. Les marqueurs changent aussi : hoy→ese día.',
      de: 'Indirekte Rede verschiebt die Zeiten zurück: Präsens→Imperfekt, Indefinido→Plusquamperfekt, Futur→Konditional, Imperativ→Subjuntivo Imperfekt. Zeitangaben ändern sich auch: hoy→ese día, aquí→allí.',
    },
    examples: [
      {
        sentence: '"Estoy cansado" → Dijo que estaba cansado.',
        translation: { en: '"I am tired" → He said he was tired.', es: '"Estoy cansado" → Dijo que estaba cansado.', fr: '« Je suis fatigué » → Il a dit qu\'il était fatigué.', de: '„Ich bin müde" → Er sagte, er sei müde.' },
      },
      {
        sentence: '"Ven mañana" → Me pidió que fuera al día siguiente.',
        translation: { en: '"Come tomorrow" → He asked me to go the next day.', es: '"Ven mañana" → Me pidió que fuera al día siguiente.', fr: '« Viens demain » → Il m\'a demandé d\'y aller le lendemain.', de: '„Komm morgen" → Er bat mich, am nächsten Tag zu kommen.' },
      },
    ],
  },

  es_c2_05: {
    rule: {
      en: 'Formal register uses: passive voice (fue aprobado), impersonal constructions (se considera que...), academic connectors (no obstante, por consiguiente, en virtud de), and nominal style over verbal.',
      es: 'El registro formal usa: voz pasiva (fue aprobado), construcciones impersonales (se considera que...), conectores académicos (no obstante, por consiguiente, en virtud de) y estilo nominal sobre el verbal.',
      fr: 'Le registre formel utilise : voix passive (fue aprobado), constructions impersonnelles (se considera que...), connecteurs académiques (no obstante, por consiguiente, en virtud de) et style nominal.',
      de: 'Formelles Register verwendet: Passiv (fue aprobado), unpersönliche Konstruktionen (se considera que...), akademische Konnektoren (no obstante, por consiguiente, en virtud de) und Nominalstil.',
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
    ],
  },

  es_c2_06: {
    rule: {
      en: 'Nuanced subjunctive: in relative clauses for unknown/hypothetical referents ("Busco alguien que sepa"), after superlatives ("Es lo mejor que haya visto"), and in concessive clauses ("Sea lo que sea").',
      es: 'Subjuntivo matizado: en cláusulas relativas para referentes desconocidos/hipotéticos ("Busco alguien que sepa"), tras superlativos ("Es lo mejor que haya visto") y en cláusulas concesivas ("Sea lo que sea").',
      fr: 'Subjonctif nuancé : dans les relatives pour des référents inconnus/hypothétiques ("Busco alguien que sepa"), après les superlatifs ("Es lo mejor que haya visto") et dans les concessives ("Sea lo que sea").',
      de: 'Nuancierter Subjuntivo: in Relativsätzen für unbekannte/hypothetische Referenten („Busco alguien que sepa"), nach Superlativen („Es lo mejor que haya visto") und in konzessiven Sätzen („Sea lo que sea").',
    },
    examples: [
      {
        sentence: 'Busco un hotel que tenga piscina.',
        translation: { en: 'I\'m looking for a hotel that has a pool.', es: 'Busco un hotel que tenga piscina.', fr: 'Je cherche un hôtel qui ait une piscine.', de: 'Ich suche ein Hotel, das einen Pool hat.' },
      },
      {
        sentence: 'Es la mejor película que haya visto nunca.',
        translation: { en: 'It\'s the best movie I\'ve ever seen.', es: 'Es la mejor película que haya visto nunca.', fr: 'C\'est le meilleur film que j\'aie jamais vu.', de: 'Es ist der beste Film, den ich je gesehen habe.' },
      },
    ],
  },

  es_c2_07: {
    rule: {
      en: 'Final mastery review: all 16 tenses, all grammar topics. At C2, you should conjugate any verb in any tense instantly, choose the right mood (indicative vs subjunctive), and use advanced structures naturally.',
      es: 'Repaso final de dominio: los 16 tiempos, todos los temas gramaticales. En C2, debes conjugar cualquier verbo en cualquier tiempo al instante, elegir el modo correcto y usar estructuras avanzadas naturalmente.',
      fr: 'Révision finale de maîtrise : les 16 temps, tous les sujets grammaticaux. Au niveau C2, conjuguez n\'importe quel verbe instantanément, choisissez le bon mode et utilisez les structures avancées naturellement.',
      de: 'Abschluss-Wiederholung: alle 16 Zeiten, alle Grammatikthemen. Auf C2 solltest du jedes Verb sofort konjugieren, den richtigen Modus wählen und fortgeschrittene Strukturen natürlich verwenden können.',
    },
    examples: [
      {
        sentence: 'Si no hubiera llovido, habríamos ido a la playa.',
        translation: { en: 'If it hadn\'t rained, we would have gone to the beach.', es: 'Si no hubiera llovido, habríamos ido a la playa.', fr: 'S\'il n\'avait pas plu, nous serions allés à la plage.', de: 'Wenn es nicht geregnet hätte, wären wir an den Strand gegangen.' },
      },
      {
        sentence: 'Lleva años diciéndome que se vaya a mudar.',
        translation: { en: 'He\'s been telling me for years that he\'s going to move.', es: 'Lleva años diciéndome que se va a mudar.', fr: 'Ça fait des années qu\'il me dit qu\'il va déménager.', de: 'Er sagt mir seit Jahren, dass er umziehen wird.' },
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
