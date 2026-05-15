import { GrammarExplanation } from '../../types/curriculum';

export const germanGrammarExplanations: Record<string, GrammarExplanation> = {
  // ─── A1 ───────────────────────────────────────────────────────────────

  de_a1_01: {
    rule: {
      en: 'Regular verbs in the present tense: remove -en and add the endings -e, -st, -t, -en, -t, -en.',
      es: 'Verbos regulares en presente: se quita -en y se añaden las terminaciones -e, -st, -t, -en, -t, -en.',
      fr: 'Verbes reguliers au present : on enleve -en et on ajoute -e, -st, -t, -en, -t, -en.',
      de: 'Regelmäßige Verben im Präsens: Man entfernt -en und hängt die Endungen -e, -st, -t, -en, -t, -en an.',
    },
    examples: [
      {
        sentence: 'Ich mache meine Hausaufgaben.',
        translation: { en: 'I do my homework.', es: 'Hago mis deberes.', fr: 'Je fais mes devoirs.', de: 'Ich mache meine Hausaufgaben.' },
      },
      {
        sentence: 'Du spielst Fußball.',
        translation: { en: 'You play football.', es: 'Juegas al futbol.', fr: 'Tu joues au football.', de: 'Du spielst Fußball.' },
      },
      {
        sentence: 'Wir lernen Deutsch.',
        translation: { en: 'We learn German.', es: 'Aprendemos aleman.', fr: 'Nous apprenons l\'allemand.', de: 'Wir lernen Deutsch.' },
      },
    ],
  },

  de_a1_02: {
    rule: {
      en: 'Sein (to be) is irregular: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.',
      es: 'Sein (ser/estar) es irregular: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.',
      fr: 'Sein (etre) est irregulier : ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.',
      de: 'Sein ist unregelmäßig: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.',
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
    ],
  },

  de_a1_03: {
    rule: {
      en: 'Haben (to have) is slightly irregular: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.',
      es: 'Haben (tener) es ligeramente irregular: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.',
      fr: 'Haben (avoir) est legerement irregulier : ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.',
      de: 'Haben ist leicht unregelmäßig: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.',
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
    ],
  },

  de_a1_04: {
    rule: {
      en: 'Sein is used as auxiliary for verbs of movement and state change (gehen, kommen, werden). Haben is used for all other verbs.',
      es: 'Sein se usa como auxiliar con verbos de movimiento y cambio de estado (gehen, kommen, werden). Haben se usa con los demas.',
      fr: 'Sein est utilise comme auxiliaire pour les verbes de mouvement et changement d\'etat (gehen, kommen, werden). Haben pour les autres.',
      de: 'Sein wird als Hilfsverb bei Verben der Bewegung und Zustandsänderung verwendet (gehen, kommen, werden). Haben bei allen anderen.',
    },
    examples: [
      {
        sentence: 'Ich bin nach Hause gegangen.',
        translation: { en: 'I went home.', es: 'Fui a casa.', fr: 'Je suis rentre a la maison.', de: 'Ich bin nach Hause gegangen.' },
      },
      {
        sentence: 'Sie hat ein Buch gelesen.',
        translation: { en: 'She read a book.', es: 'Ella ha leido un libro.', fr: 'Elle a lu un livre.', de: 'Sie hat ein Buch gelesen.' },
      },
    ],
  },

  de_a1_05: {
    rule: {
      en: 'German has three genders: masculine (der), feminine (die), neuter (das). The article must match the noun\'s gender.',
      es: 'El aleman tiene tres generos: masculino (der), femenino (die), neutro (das). El articulo debe concordar con el genero del sustantivo.',
      fr: 'L\'allemand a trois genres : masculin (der), feminin (die), neutre (das). L\'article doit correspondre au genre du nom.',
      de: 'Deutsch hat drei Geschlechter: maskulin (der), feminin (die), neutral (das). Der Artikel muss zum Genus des Substantivs passen.',
    },
    examples: [
      {
        sentence: 'Der Mann liest die Zeitung.',
        translation: { en: 'The man reads the newspaper.', es: 'El hombre lee el periodico.', fr: 'L\'homme lit le journal.', de: 'Der Mann liest die Zeitung.' },
      },
      {
        sentence: 'Das Kind spielt im Garten.',
        translation: { en: 'The child plays in the garden.', es: 'El nino juega en el jardin.', fr: 'L\'enfant joue dans le jardin.', de: 'Das Kind spielt im Garten.' },
      },
    ],
  },

  de_a1_06: {
    rule: {
      en: 'Many common German verbs have a vowel change in the 2nd and 3rd person singular: e->i/ie (sprechen->sprichst), a->ä (fahren->fährst).',
      es: 'Muchos verbos alemanes comunes cambian la vocal en la 2a y 3a persona del singular: e->i/ie (sprechen->sprichst), a->ä (fahren->fährst).',
      fr: 'Beaucoup de verbes allemands courants changent de voyelle aux 2e et 3e personnes du singulier : e->i/ie, a->ä.',
      de: 'Viele häufige deutsche Verben haben einen Vokalwechsel in der 2. und 3. Person Singular: e->i/ie (sprechen->sprichst), a->ä (fahren->fährst).',
    },
    examples: [
      {
        sentence: 'Er spricht drei Sprachen.',
        translation: { en: 'He speaks three languages.', es: 'Habla tres idiomas.', fr: 'Il parle trois langues.', de: 'Er spricht drei Sprachen.' },
      },
      {
        sentence: 'Sie sieht einen Film.',
        translation: { en: 'She watches a movie.', es: 'Ella ve una pelicula.', fr: 'Elle regarde un film.', de: 'Sie sieht einen Film.' },
      },
      {
        sentence: 'Er gibt mir das Buch.',
        translation: { en: 'He gives me the book.', es: 'El me da el libro.', fr: 'Il me donne le livre.', de: 'Er gibt mir das Buch.' },
      },
    ],
  },

  de_a1_07: {
    rule: {
      en: 'Separable verbs split in main clauses: the prefix moves to the end. Example: anfangen -> Ich fange an.',
      es: 'Los verbos separables se dividen en oraciones principales: el prefijo va al final. Ejemplo: anfangen -> Ich fange an.',
      fr: 'Les verbes separables se divisent dans les propositions principales : le prefixe va a la fin. Exemple : anfangen -> Ich fange an.',
      de: 'Trennbare Verben werden im Hauptsatz getrennt: Das Präfix wandert ans Satzende. Beispiel: anfangen -> Ich fange an.',
    },
    examples: [
      {
        sentence: 'Ich stehe um sieben Uhr auf.',
        translation: { en: 'I get up at seven o\'clock.', es: 'Me levanto a las siete.', fr: 'Je me leve a sept heures.', de: 'Ich stehe um sieben Uhr auf.' },
      },
      {
        sentence: 'Er ruft seine Mutter an.',
        translation: { en: 'He calls his mother.', es: 'El llama a su madre.', fr: 'Il appelle sa mere.', de: 'Er ruft seine Mutter an.' },
      },
    ],
  },

  de_a1_08: {
    rule: {
      en: 'The imperative has three forms: du (Mach!), ihr (Macht!), and Sie (Machen Sie!). Irregular verbs with e->i keep the change: Sprich!',
      es: 'El imperativo tiene tres formas: du (Mach!), ihr (Macht!) y Sie (Machen Sie!). Los verbos irregulares con e->i mantienen el cambio: Sprich!',
      fr: 'L\'imperatif a trois formes : du (Mach!), ihr (Macht!) et Sie (Machen Sie!). Les verbes irreguliers avec e->i gardent le changement : Sprich!',
      de: 'Der Imperativ hat drei Formen: du (Mach!), ihr (Macht!) und Sie (Machen Sie!). Unregelmäßige Verben mit e->i behalten den Wechsel: Sprich!',
    },
    examples: [
      {
        sentence: 'Komm bitte her!',
        translation: { en: 'Come here please!', es: 'Ven aqui, por favor!', fr: 'Viens ici s\'il te plait!', de: 'Komm bitte her!' },
      },
      {
        sentence: 'Geben Sie mir das Buch!',
        translation: { en: 'Give me the book!', es: 'Deme el libro!', fr: 'Donnez-moi le livre!', de: 'Geben Sie mir das Buch!' },
      },
    ],
  },

  de_a1_09: {
    rule: {
      en: '"Nicht" negates verbs, adjectives, and adverbs. "Kein" replaces "ein/eine/einen" before nouns. After negation of nouns with indefinite articles, always use kein.',
      es: '"Nicht" niega verbos, adjetivos y adverbios. "Kein" reemplaza "ein/eine/einen" delante de sustantivos.',
      fr: '"Nicht" nie les verbes, adjectifs et adverbes. "Kein" remplace "ein/eine/einen" devant les noms.',
      de: '"Nicht" verneint Verben, Adjektive und Adverbien. "Kein" ersetzt "ein/eine/einen" vor Nomen.',
    },
    examples: [
      {
        sentence: 'Ich habe keinen Hund.',
        translation: { en: 'I don\'t have a dog.', es: 'No tengo un perro.', fr: 'Je n\'ai pas de chien.', de: 'Ich habe keinen Hund.' },
      },
      {
        sentence: 'Er kommt nicht aus Berlin.',
        translation: { en: 'He is not from Berlin.', es: 'No es de Berlin.', fr: 'Il ne vient pas de Berlin.', de: 'Er kommt nicht aus Berlin.' },
      },
      {
        sentence: 'Das ist keine gute Idee.',
        translation: { en: 'That is not a good idea.', es: 'Eso no es una buena idea.', fr: 'Ce n\'est pas une bonne idee.', de: 'Das ist keine gute Idee.' },
      },
    ],
  },

  // ─── A2 ───────────────────────────────────────────────────────────────

  de_a2_01: {
    rule: {
      en: 'The Perfekt is formed with haben/sein + past participle. Regular verbs: ge- + stem + -t (gemacht). Verbs ending in -ieren omit ge- (studiert).',
      es: 'El Perfekt se forma con haben/sein + participio pasado. Verbos regulares: ge- + raiz + -t (gemacht). Los verbos en -ieren omiten ge- (studiert).',
      fr: 'Le Perfekt se forme avec haben/sein + participe passe. Verbes reguliers : ge- + radical + -t (gemacht). Les verbes en -ieren omettent ge- (studiert).',
      de: 'Das Perfekt wird mit haben/sein + Partizip II gebildet. Regelmäßige Verben: ge- + Stamm + -t (gemacht). Verben auf -ieren ohne ge- (studiert).',
    },
    examples: [
      {
        sentence: 'Ich habe Deutsch gelernt.',
        translation: { en: 'I have learned German.', es: 'He aprendido aleman.', fr: 'J\'ai appris l\'allemand.', de: 'Ich habe Deutsch gelernt.' },
      },
      {
        sentence: 'Sie hat ein Kleid gekauft.',
        translation: { en: 'She bought a dress.', es: 'Ella ha comprado un vestido.', fr: 'Elle a achete une robe.', de: 'Sie hat ein Kleid gekauft.' },
      },
    ],
  },

  de_a2_02: {
    rule: {
      en: 'Irregular verbs form the past participle with ge- + changed stem + -en: gehen -> gegangen, sprechen -> gesprochen.',
      es: 'Los verbos irregulares forman el participio con ge- + raiz cambiada + -en: gehen -> gegangen, sprechen -> gesprochen.',
      fr: 'Les verbes irreguliers forment le participe avec ge- + radical modifie + -en : gehen -> gegangen, sprechen -> gesprochen.',
      de: 'Unregelmäßige Verben bilden das Partizip II mit ge- + verändertem Stamm + -en: gehen -> gegangen, sprechen -> gesprochen.',
    },
    examples: [
      {
        sentence: 'Er ist nach Berlin gefahren.',
        translation: { en: 'He drove to Berlin.', es: 'El ha ido a Berlin.', fr: 'Il est alle a Berlin.', de: 'Er ist nach Berlin gefahren.' },
      },
      {
        sentence: 'Wir haben den Film gesehen.',
        translation: { en: 'We watched the movie.', es: 'Hemos visto la pelicula.', fr: 'Nous avons vu le film.', de: 'Wir haben den Film gesehen.' },
      },
    ],
  },

  de_a2_03: {
    rule: {
      en: 'The Präteritum (simple past) is mainly used in writing and with sein/haben/modal verbs in speech. Regular: stem + -te, -test, -te, -ten, -tet, -ten.',
      es: 'El Präteritum se usa principalmente por escrito y con sein/haben/modales en el habla. Regular: raiz + -te, -test, -te, -ten, -tet, -ten.',
      fr: 'Le Präteritum s\'utilise surtout a l\'ecrit et avec sein/haben/modaux a l\'oral. Regulier : radical + -te, -test, -te, -ten, -tet, -ten.',
      de: 'Das Präteritum wird hauptsächlich schriftlich und bei sein/haben/Modalverben mündlich verwendet. Regelmäßig: Stamm + -te, -test, -te, -ten, -tet, -ten.',
    },
    examples: [
      {
        sentence: 'Ich war gestern krank.',
        translation: { en: 'I was sick yesterday.', es: 'Estuve enfermo ayer.', fr: 'J\'etais malade hier.', de: 'Ich war gestern krank.' },
      },
      {
        sentence: 'Sie machte ihre Hausaufgaben.',
        translation: { en: 'She did her homework.', es: 'Ella hizo sus deberes.', fr: 'Elle a fait ses devoirs.', de: 'Sie machte ihre Hausaufgaben.' },
      },
    ],
  },

  de_a2_04: {
    rule: {
      en: 'Präteritum is preferred in written German and with sein/haben/modals. Perfekt is preferred in spoken German for most verbs.',
      es: 'El Präteritum se prefiere en aleman escrito y con sein/haben/modales. El Perfekt se prefiere en aleman hablado para la mayoria de verbos.',
      fr: 'Le Präteritum est prefere a l\'ecrit et avec sein/haben/modaux. Le Perfekt est prefere a l\'oral pour la plupart des verbes.',
      de: 'Das Präteritum wird im Schriftdeutschen und bei sein/haben/Modalverben bevorzugt. Das Perfekt wird im gesprochenen Deutsch für die meisten Verben bevorzugt.',
    },
    examples: [
      {
        sentence: 'Ich hatte Hunger. (Präteritum)',
        translation: { en: 'I was hungry.', es: 'Tenia hambre.', fr: 'J\'avais faim.', de: 'Ich hatte Hunger.' },
      },
      {
        sentence: 'Ich habe Pizza gegessen. (Perfekt)',
        translation: { en: 'I ate pizza.', es: 'Comi pizza.', fr: 'J\'ai mange de la pizza.', de: 'Ich habe Pizza gegessen.' },
      },
    ],
  },

  de_a2_05: {
    rule: {
      en: 'Accusative marks the direct object (Wen/Was?). Dative marks the indirect object (Wem?). Some verbs always take dative: helfen, danken, gefallen.',
      es: 'El acusativo marca el objeto directo (Wen/Was?). El dativo marca el objeto indirecto (Wem?). Algunos verbos siempre llevan dativo: helfen, danken, gefallen.',
      fr: 'L\'accusatif marque le complement d\'objet direct (Wen/Was?). Le datif le complement indirect (Wem?). Certains verbes prennent toujours le datif : helfen, danken, gefallen.',
      de: 'Der Akkusativ markiert das direkte Objekt (Wen/Was?). Der Dativ markiert das indirekte Objekt (Wem?). Manche Verben verlangen immer Dativ: helfen, danken, gefallen.',
    },
    examples: [
      {
        sentence: 'Ich helfe dem Mann.',
        translation: { en: 'I help the man.', es: 'Ayudo al hombre.', fr: 'J\'aide l\'homme.', de: 'Ich helfe dem Mann.' },
      },
      {
        sentence: 'Sie kauft einen Kuchen.',
        translation: { en: 'She buys a cake.', es: 'Ella compra un pastel.', fr: 'Elle achete un gateau.', de: 'Sie kauft einen Kuchen.' },
      },
    ],
  },

  de_a2_06: {
    rule: {
      en: 'Two-way prepositions (in, an, auf, etc.) take accusative for movement (Wohin?) and dative for location (Wo?).',
      es: 'Las preposiciones de doble regimen (in, an, auf, etc.) llevan acusativo para movimiento (Wohin?) y dativo para ubicacion (Wo?).',
      fr: 'Les prepositions a double regime (in, an, auf, etc.) prennent l\'accusatif pour le mouvement (Wohin?) et le datif pour la position (Wo?).',
      de: 'Wechselpräpositionen (in, an, auf, etc.) stehen mit Akkusativ bei Bewegung (Wohin?) und mit Dativ bei Ort (Wo?).',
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
    ],
  },

  de_a2_07: {
    rule: {
      en: 'Futur I is formed with werden + infinitive. It expresses future events and assumptions about the present.',
      es: 'El Futur I se forma con werden + infinitivo. Expresa eventos futuros y suposiciones sobre el presente.',
      fr: 'Le Futur I se forme avec werden + infinitif. Il exprime des evenements futurs et des suppositions sur le present.',
      de: 'Das Futur I wird mit werden + Infinitiv gebildet. Es drückt zukünftige Ereignisse und Vermutungen über die Gegenwart aus.',
    },
    examples: [
      {
        sentence: 'Ich werde morgen kommen.',
        translation: { en: 'I will come tomorrow.', es: 'Vendre manana.', fr: 'Je viendrai demain.', de: 'Ich werde morgen kommen.' },
      },
      {
        sentence: 'Er wird wohl zu Hause sein.',
        translation: { en: 'He is probably at home.', es: 'Seguramente estara en casa.', fr: 'Il est probablement chez lui.', de: 'Er wird wohl zu Hause sein.' },
      },
    ],
  },

  de_a2_08: {
    rule: {
      en: 'Common preposition cases: mit, nach, bei, von, zu, aus always take dative. Für, gegen, durch, ohne, um always take accusative.',
      es: 'Casos de preposiciones comunes: mit, nach, bei, von, zu, aus siempre llevan dativo. Für, gegen, durch, ohne, um siempre llevan acusativo.',
      fr: 'Cas des prepositions courantes : mit, nach, bei, von, zu, aus prennent toujours le datif. Für, gegen, durch, ohne, um toujours l\'accusatif.',
      de: 'Häufige Präpositionen: mit, nach, bei, von, zu, aus stehen immer mit Dativ. Für, gegen, durch, ohne, um stehen immer mit Akkusativ.',
    },
    examples: [
      {
        sentence: 'Ich fahre mit dem Bus.',
        translation: { en: 'I travel by bus.', es: 'Viajo en autobus.', fr: 'Je voyage en bus.', de: 'Ich fahre mit dem Bus.' },
      },
      {
        sentence: 'Das Geschenk ist für dich.',
        translation: { en: 'The gift is for you.', es: 'El regalo es para ti.', fr: 'Le cadeau est pour toi.', de: 'Das Geschenk ist für dich.' },
      },
    ],
  },

  // ─── B1 ───────────────────────────────────────────────────────────────

  de_b1_01: {
    rule: {
      en: 'The Plusquamperfekt is formed with hatte/war + past participle. It describes events that happened before another past event.',
      es: 'El Plusquamperfekt se forma con hatte/war + participio. Describe eventos anteriores a otro evento pasado.',
      fr: 'Le Plusquamperfekt se forme avec hatte/war + participe passe. Il decrit des evenements anterieurs a un autre evenement passe.',
      de: 'Das Plusquamperfekt wird mit hatte/war + Partizip II gebildet. Es beschreibt Ereignisse, die vor einem anderen vergangenen Ereignis stattfanden.',
    },
    examples: [
      {
        sentence: 'Ich hatte schon gegessen, als er kam.',
        translation: { en: 'I had already eaten when he arrived.', es: 'Ya habia comido cuando el llego.', fr: 'J\'avais deja mange quand il est arrive.', de: 'Ich hatte schon gegessen, als er kam.' },
      },
      {
        sentence: 'Sie war schon gegangen, bevor ich ankam.',
        translation: { en: 'She had already left before I arrived.', es: 'Ella ya se habia ido antes de que yo llegara.', fr: 'Elle etait deja partie avant mon arrivee.', de: 'Sie war schon gegangen, bevor ich ankam.' },
      },
    ],
  },

  de_b1_02: {
    rule: {
      en: 'Konjunktiv II expresses wishes, hypotheticals, and polite requests. Common forms: wäre, hätte, würde + infinitive. Irregular verbs often have their own forms.',
      es: 'El Konjunktiv II expresa deseos, hipotesis y peticiones corteses. Formas comunes: wäre, hätte, würde + infinitivo.',
      fr: 'Le Konjunktiv II exprime les souhaits, hypotheses et demandes polies. Formes courantes : wäre, hätte, würde + infinitif.',
      de: 'Der Konjunktiv II drückt Wünsche, Hypothesen und höfliche Bitten aus. Häufige Formen: wäre, hätte, würde + Infinitiv.',
    },
    examples: [
      {
        sentence: 'Ich hätte gern ein Glas Wasser.',
        translation: { en: 'I would like a glass of water.', es: 'Me gustaria un vaso de agua.', fr: 'J\'aimerais un verre d\'eau.', de: 'Ich hätte gern ein Glas Wasser.' },
      },
      {
        sentence: 'Wenn ich reich wäre, würde ich reisen.',
        translation: { en: 'If I were rich, I would travel.', es: 'Si fuera rico, viajaria.', fr: 'Si j\'etais riche, je voyagerais.', de: 'Wenn ich reich wäre, würde ich reisen.' },
      },
    ],
  },

  de_b1_03: {
    rule: {
      en: 'Konjunktiv II is triggered by wenn (if) in unreal conditions, als ob (as if), wishes with gern/lieber, and polite requests (Könnten Sie...).',
      es: 'El Konjunktiv II se usa con wenn (si) en condiciones irreales, als ob (como si), deseos con gern/lieber y peticiones corteses (Könnten Sie...).',
      fr: 'Le Konjunktiv II est declenche par wenn (si) dans les conditions irreelles, als ob (comme si), souhaits avec gern/lieber et demandes polies (Könnten Sie...).',
      de: 'Der Konjunktiv II wird durch wenn (irreale Bedingung), als ob (als ob), Wünsche mit gern/lieber und höfliche Bitten (Könnten Sie...) ausgelöst.',
    },
    examples: [
      {
        sentence: 'Wenn ich Zeit hätte, würde ich dir helfen.',
        translation: { en: 'If I had time, I would help you.', es: 'Si tuviera tiempo, te ayudaria.', fr: 'Si j\'avais le temps, je t\'aiderais.', de: 'Wenn ich Zeit hätte, würde ich dir helfen.' },
      },
      {
        sentence: 'Er tut so, als ob er alles wüsste.',
        translation: { en: 'He acts as if he knew everything.', es: 'Actua como si lo supiera todo.', fr: 'Il fait comme s\'il savait tout.', de: 'Er tut so, als ob er alles wüsste.' },
      },
    ],
  },

  de_b1_04: {
    rule: {
      en: 'The passive voice is formed with werden + past participle. The agent is introduced with von + dative.',
      es: 'La voz pasiva se forma con werden + participio pasado. El agente se introduce con von + dativo.',
      fr: 'La voix passive se forme avec werden + participe passe. L\'agent est introduit par von + datif.',
      de: 'Das Passiv wird mit werden + Partizip II gebildet. Der Handelnde wird mit von + Dativ eingeführt.',
    },
    examples: [
      {
        sentence: 'Das Buch wird von vielen Leuten gelesen.',
        translation: { en: 'The book is read by many people.', es: 'El libro es leido por mucha gente.', fr: 'Le livre est lu par beaucoup de gens.', de: 'Das Buch wird von vielen Leuten gelesen.' },
      },
      {
        sentence: 'Die Tür wurde geschlossen.',
        translation: { en: 'The door was closed.', es: 'La puerta fue cerrada.', fr: 'La porte a ete fermee.', de: 'Die Tür wurde geschlossen.' },
      },
    ],
  },

  de_b1_05: {
    rule: {
      en: 'Relative clauses use der/die/das as relative pronouns, matching the gender/number of the noun. The case depends on the pronoun\'s role in the clause.',
      es: 'Las oraciones de relativo usan der/die/das como pronombres relativos, concordando en genero/numero. El caso depende de la funcion en la oracion.',
      fr: 'Les relatives utilisent der/die/das comme pronoms relatifs, en accord avec le genre/nombre. Le cas depend de la fonction dans la proposition.',
      de: 'Relativsätze verwenden der/die/das als Relativpronomen, passend zu Genus/Numerus des Bezugsworts. Der Kasus richtet sich nach der Funktion im Relativsatz.',
    },
    examples: [
      {
        sentence: 'Der Mann, der dort steht, ist mein Lehrer.',
        translation: { en: 'The man who is standing there is my teacher.', es: 'El hombre que esta ahi es mi profesor.', fr: 'L\'homme qui se tient la-bas est mon professeur.', de: 'Der Mann, der dort steht, ist mein Lehrer.' },
      },
      {
        sentence: 'Das Buch, das ich lese, ist spannend.',
        translation: { en: 'The book that I am reading is exciting.', es: 'El libro que estoy leyendo es emocionante.', fr: 'Le livre que je lis est passionnant.', de: 'Das Buch, das ich lese, ist spannend.' },
      },
    ],
  },

  de_b1_06: {
    rule: {
      en: 'Coordinating conjunctions (und, aber, oder, denn) keep normal word order. Subordinating conjunctions (weil, dass, wenn, ob) send the verb to the end.',
      es: 'Las conjunciones coordinantes (und, aber, oder, denn) mantienen el orden normal. Las subordinantes (weil, dass, wenn, ob) envian el verbo al final.',
      fr: 'Les conjonctions de coordination (und, aber, oder, denn) gardent l\'ordre normal. Les subordination (weil, dass, wenn, ob) envoient le verbe a la fin.',
      de: 'Koordinierende Konjunktionen (und, aber, oder, denn) behalten die normale Wortstellung. Subordinierende (weil, dass, wenn, ob) stellen das Verb ans Ende.',
    },
    examples: [
      {
        sentence: 'Ich bleibe zu Hause, weil ich krank bin.',
        translation: { en: 'I stay home because I am sick.', es: 'Me quedo en casa porque estoy enfermo.', fr: 'Je reste a la maison parce que je suis malade.', de: 'Ich bleibe zu Hause, weil ich krank bin.' },
      },
      {
        sentence: 'Er kommt nicht, aber sie kommt.',
        translation: { en: 'He is not coming, but she is coming.', es: 'El no viene, pero ella si.', fr: 'Il ne vient pas, mais elle vient.', de: 'Er kommt nicht, aber sie kommt.' },
      },
    ],
  },

  de_b1_07: {
    rule: {
      en: 'Two-way prepositions (an, auf, hinter, in, neben, über, unter, vor, zwischen) take accusative for direction and dative for location.',
      es: 'Las Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen) llevan acusativo para direccion y dativo para ubicacion.',
      fr: 'Les Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen) prennent l\'accusatif pour la direction et le datif pour la position.',
      de: 'Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen) stehen mit Akkusativ bei Richtung und Dativ bei Ort.',
    },
    examples: [
      {
        sentence: 'Ich hänge das Bild an die Wand. (Akkusativ)',
        translation: { en: 'I hang the picture on the wall.', es: 'Cuelgo el cuadro en la pared.', fr: 'J\'accroche le tableau au mur.', de: 'Ich hänge das Bild an die Wand.' },
      },
      {
        sentence: 'Das Bild hängt an der Wand. (Dativ)',
        translation: { en: 'The picture hangs on the wall.', es: 'El cuadro esta colgado en la pared.', fr: 'Le tableau est accroché au mur.', de: 'Das Bild hängt an der Wand.' },
      },
    ],
  },

  de_b1_08: {
    rule: {
      en: 'Separable verbs form the past participle by inserting -ge- between the prefix and the stem: aufmachen -> aufgemacht, anfangen -> angefangen.',
      es: 'Los verbos separables forman el participio insertando -ge- entre el prefijo y la raiz: aufmachen -> aufgemacht, anfangen -> angefangen.',
      fr: 'Les verbes separables forment le participe en inserant -ge- entre le prefixe et le radical : aufmachen -> aufgemacht, anfangen -> angefangen.',
      de: 'Trennbare Verben bilden das Partizip II, indem -ge- zwischen Präfix und Stamm eingefügt wird: aufmachen -> aufgemacht, anfangen -> angefangen.',
    },
    examples: [
      {
        sentence: 'Ich habe die Tür aufgemacht.',
        translation: { en: 'I opened the door.', es: 'He abierto la puerta.', fr: 'J\'ai ouvert la porte.', de: 'Ich habe die Tür aufgemacht.' },
      },
      {
        sentence: 'Der Film hat um acht angefangen.',
        translation: { en: 'The movie started at eight.', es: 'La pelicula empezo a las ocho.', fr: 'Le film a commence a huit heures.', de: 'Der Film hat um acht angefangen.' },
      },
    ],
  },

  de_b1_09: {
    rule: {
      en: 'After definite articles (der/die/das), adjectives take -e (Nom.) or -en (Akk./Dat.). After indefinite articles (ein/eine), endings match the missing article signal (-er, -e, -es). Without articles, adjectives take strong endings.',
      es: 'Tras articulos definidos (der/die/das), los adjetivos toman -e (Nom.) o -en (Acus./Dat.). Tras articulos indefinidos (ein/eine), las terminaciones completan la senal del articulo.',
      fr: 'Apres les articles definis (der/die/das), les adjectifs prennent -e (Nom.) ou -en (Acc./Dat.). Apres les articles indefinis (ein/eine), les terminaisons completent le signal de l\'article.',
      de: 'Nach bestimmten Artikeln (der/die/das) nehmen Adjektive -e (Nom.) oder -en (Akk./Dat.). Nach unbestimmten Artikeln (ein/eine) übernehmen die Endungen das fehlende Artikelsignal.',
    },
    examples: [
      {
        sentence: 'Der große Mann liest ein gutes Buch.',
        translation: { en: 'The tall man reads a good book.', es: 'El hombre alto lee un buen libro.', fr: 'Le grand homme lit un bon livre.', de: 'Der große Mann liest ein gutes Buch.' },
      },
      {
        sentence: 'Ich trinke kalten Kaffee.',
        translation: { en: 'I drink cold coffee.', es: 'Bebo cafe frio.', fr: 'Je bois du cafe froid.', de: 'Ich trinke kalten Kaffee.' },
      },
      {
        sentence: 'Sie hilft dem kleinen Kind.',
        translation: { en: 'She helps the small child.', es: 'Ayuda al nino pequeno.', fr: 'Elle aide le petit enfant.', de: 'Sie hilft dem kleinen Kind.' },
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
      en: 'Konjunktiv I is formed from the infinitive stem + endings (-e, -est, -e, -en, -et, -en). It is primarily used in indirect speech: Er sagt, er sei krank.',
      es: 'El Konjunktiv I se forma con la raiz del infinitivo + terminaciones (-e, -est, -e, -en, -et, -en). Se usa principalmente en el estilo indirecto.',
      fr: 'Le Konjunktiv I se forme a partir du radical de l\'infinitif + terminaisons (-e, -est, -e, -en, -et, -en). Il est surtout utilise dans le discours indirect.',
      de: 'Der Konjunktiv I wird vom Infinitivstamm + Endungen (-e, -est, -e, -en, -et, -en) gebildet. Er wird hauptsächlich in der indirekten Rede verwendet.',
    },
    examples: [
      {
        sentence: 'Er sagt, er sei müde.',
        translation: { en: 'He says he is tired.', es: 'Dice que esta cansado.', fr: 'Il dit qu\'il est fatigue.', de: 'Er sagt, er sei müde.' },
      },
      {
        sentence: 'Sie behauptet, sie habe nichts gesehen.',
        translation: { en: 'She claims she didn\'t see anything.', es: 'Afirma que no ha visto nada.', fr: 'Elle pretend n\'avoir rien vu.', de: 'Sie behauptet, sie habe nichts gesehen.' },
      },
    ],
  },

  de_b2_02: {
    rule: {
      en: 'The passive can be formed in all tenses: Präsens (wird gemacht), Präteritum (wurde gemacht), Perfekt (ist gemacht worden), with modals (muss gemacht werden).',
      es: 'La pasiva se puede formar en todos los tiempos: Präsens (wird gemacht), Präteritum (wurde gemacht), Perfekt (ist gemacht worden), con modales (muss gemacht werden).',
      fr: 'Le passif peut etre forme a tous les temps : Präsens (wird gemacht), Präteritum (wurde gemacht), Perfekt (ist gemacht worden), avec modaux (muss gemacht werden).',
      de: 'Das Passiv kann in allen Zeiten gebildet werden: Präsens (wird gemacht), Präteritum (wurde gemacht), Perfekt (ist gemacht worden), mit Modalverben (muss gemacht werden).',
    },
    examples: [
      {
        sentence: 'Das Haus ist letztes Jahr gebaut worden.',
        translation: { en: 'The house was built last year.', es: 'La casa fue construida el ano pasado.', fr: 'La maison a ete construite l\'annee derniere.', de: 'Das Haus ist letztes Jahr gebaut worden.' },
      },
      {
        sentence: 'Der Brief muss sofort geschrieben werden.',
        translation: { en: 'The letter must be written immediately.', es: 'La carta debe ser escrita inmediatamente.', fr: 'La lettre doit etre ecrite immediatement.', de: 'Der Brief muss sofort geschrieben werden.' },
      },
    ],
  },

  de_b2_03: {
    rule: {
      en: 'In indirect speech, Konjunktiv I is used. When Konjunktiv I is identical to the indicative, Konjunktiv II is used instead.',
      es: 'En el estilo indirecto se usa el Konjunktiv I. Cuando el Konjunktiv I es identico al indicativo, se usa el Konjunktiv II.',
      fr: 'Dans le discours indirect, on utilise le Konjunktiv I. Quand il est identique a l\'indicatif, on utilise le Konjunktiv II.',
      de: 'In der indirekten Rede wird der Konjunktiv I verwendet. Wenn der Konjunktiv I mit dem Indikativ identisch ist, wird der Konjunktiv II benutzt.',
    },
    examples: [
      {
        sentence: 'Er sagte, er habe keine Zeit.',
        translation: { en: 'He said he had no time.', es: 'Dijo que no tenia tiempo.', fr: 'Il a dit qu\'il n\'avait pas le temps.', de: 'Er sagte, er habe keine Zeit.' },
      },
      {
        sentence: 'Sie sagten, sie kämen morgen. (Konjunktiv II, da Konj. I = Indikativ)',
        translation: { en: 'They said they would come tomorrow.', es: 'Dijeron que vendrian manana.', fr: 'Ils ont dit qu\'ils viendraient demain.', de: 'Sie sagten, sie kämen morgen.' },
      },
    ],
  },

  de_b2_04: {
    rule: {
      en: 'Nominalization converts verbs/adjectives into nouns. Verb -> noun: untersuchen -> die Untersuchung. Adjective -> noun: das Gute, das Neue.',
      es: 'La nominalizacion convierte verbos/adjetivos en sustantivos. Verbo -> sustantivo: untersuchen -> die Untersuchung. Adjetivo -> sustantivo: das Gute, das Neue.',
      fr: 'La nominalisation convertit des verbes/adjectifs en noms. Verbe -> nom : untersuchen -> die Untersuchung. Adjectif -> nom : das Gute, das Neue.',
      de: 'Nominalisierung wandelt Verben/Adjektive in Substantive um. Verb -> Substantiv: untersuchen -> die Untersuchung. Adjektiv -> Substantiv: das Gute, das Neue.',
    },
    examples: [
      {
        sentence: 'Die Entscheidung wurde getroffen.',
        translation: { en: 'The decision was made.', es: 'La decision fue tomada.', fr: 'La decision a ete prise.', de: 'Die Entscheidung wurde getroffen.' },
      },
      {
        sentence: 'Das Lesen ist seine Leidenschaft.',
        translation: { en: 'Reading is his passion.', es: 'Leer es su pasion.', fr: 'La lecture est sa passion.', de: 'Das Lesen ist seine Leidenschaft.' },
      },
    ],
  },

  de_b2_05: {
    rule: {
      en: 'Konjunktiv II of the past is formed with hätte/wäre + past participle. It expresses unreal past situations: Wenn ich das gewusst hätte...',
      es: 'El Konjunktiv II del pasado se forma con hätte/wäre + participio. Expresa situaciones pasadas irreales: Wenn ich das gewusst hätte...',
      fr: 'Le Konjunktiv II du passe se forme avec hätte/wäre + participe passe. Il exprime des situations passees irreelles.',
      de: 'Der Konjunktiv II der Vergangenheit wird mit hätte/wäre + Partizip II gebildet. Er drückt irreale vergangene Situationen aus.',
    },
    examples: [
      {
        sentence: 'Wenn ich das gewusst hätte, wäre ich gekommen.',
        translation: { en: 'If I had known that, I would have come.', es: 'Si lo hubiera sabido, habria venido.', fr: 'Si j\'avais su cela, je serais venu.', de: 'Wenn ich das gewusst hätte, wäre ich gekommen.' },
      },
      {
        sentence: 'Er hätte das nicht machen sollen.',
        translation: { en: 'He should not have done that.', es: 'No deberia haberlo hecho.', fr: 'Il n\'aurait pas du faire cela.', de: 'Er hätte das nicht machen sollen.' },
      },
    ],
  },

  de_b2_06: {
    rule: {
      en: 'Futur II is formed with werden + past participle + haben/sein. It expresses assumptions about completed actions: Er wird wohl schon gegessen haben.',
      es: 'El Futur II se forma con werden + participio + haben/sein. Expresa suposiciones sobre acciones completadas.',
      fr: 'Le Futur II se forme avec werden + participe passe + haben/sein. Il exprime des suppositions sur des actions achevees.',
      de: 'Das Futur II wird mit werden + Partizip II + haben/sein gebildet. Es drückt Vermutungen über abgeschlossene Handlungen aus.',
    },
    examples: [
      {
        sentence: 'Er wird das Buch schon gelesen haben.',
        translation: { en: 'He will probably have read the book already.', es: 'Probablemente ya habra leido el libro.', fr: 'Il aura probablement deja lu le livre.', de: 'Er wird das Buch schon gelesen haben.' },
      },
      {
        sentence: 'Sie werden wohl schon angekommen sein.',
        translation: { en: 'They have probably already arrived.', es: 'Probablemente ya habran llegado.', fr: 'Ils seront probablement deja arrives.', de: 'Sie werden wohl schon angekommen sein.' },
      },
    ],
  },

  de_b2_07: {
    rule: {
      en: 'Relative pronouns after prepositions match the case required by the preposition: mit dem, für die, an das. Genitive relative pronouns: dessen, deren.',
      es: 'Los pronombres relativos tras preposiciones concuerdan con el caso que exige la preposicion: mit dem, für die, an das. Genitivo: dessen, deren.',
      fr: 'Les pronoms relatifs apres prepositions s\'accordent avec le cas requis : mit dem, für die, an das. Genitif : dessen, deren.',
      de: 'Relativpronomen nach Präpositionen richten sich nach dem Fall der Präposition: mit dem, für die, an das. Genitiv-Relativpronomen: dessen, deren.',
    },
    examples: [
      {
        sentence: 'Der Mann, mit dem ich gesprochen habe, ist Arzt.',
        translation: { en: 'The man with whom I spoke is a doctor.', es: 'El hombre con quien hable es medico.', fr: 'L\'homme avec qui j\'ai parle est medecin.', de: 'Der Mann, mit dem ich gesprochen habe, ist Arzt.' },
      },
      {
        sentence: 'Die Frau, deren Sohn hier studiert, ist Professorin.',
        translation: { en: 'The woman whose son studies here is a professor.', es: 'La mujer cuyo hijo estudia aqui es profesora.', fr: 'La femme dont le fils etudie ici est professeur.', de: 'Die Frau, deren Sohn hier studiert, ist Professorin.' },
      },
    ],
  },

  // ─── C1 ───────────────────────────────────────────────────────────────

  de_c1_01: {
    rule: {
      en: 'Konjunktiv I is for indirect speech (Er sagt, er sei...). Konjunktiv II is for unreal conditions and wishes (Wenn ich wäre...). When Konj. I = indicative, use Konj. II.',
      es: 'El Konjunktiv I es para el estilo indirecto (Er sagt, er sei...). El Konjunktiv II es para condiciones irreales y deseos (Wenn ich wäre...).',
      fr: 'Le Konjunktiv I est pour le discours indirect (Er sagt, er sei...). Le Konjunktiv II pour les conditions irreelles et souhaits (Wenn ich wäre...).',
      de: 'Konjunktiv I steht für indirekte Rede (Er sagt, er sei...). Konjunktiv II steht für irreale Bedingungen und Wünsche (Wenn ich wäre...). Bei Gleichheit mit dem Indikativ wird Konj. II verwendet.',
    },
    examples: [
      {
        sentence: 'Er behauptet, er habe recht. (Konjunktiv I)',
        translation: { en: 'He claims he is right.', es: 'Afirma que tiene razon.', fr: 'Il pretend avoir raison.', de: 'Er behauptet, er habe recht.' },
      },
      {
        sentence: 'Wenn sie hier wäre, würde sie helfen. (Konjunktiv II)',
        translation: { en: 'If she were here, she would help.', es: 'Si ella estuviera aqui, ayudaria.', fr: 'Si elle etait la, elle aiderait.', de: 'Wenn sie hier wäre, würde sie helfen.' },
      },
    ],
  },

  de_c1_02: {
    rule: {
      en: 'Passive alternatives: sich lassen + Infinitiv (Das lässt sich machen), sein + zu + Infinitiv (Das ist zu erledigen), man + active verb.',
      es: 'Alternativas al pasivo: sich lassen + infinitivo, sein + zu + infinitivo, man + verbo activo.',
      fr: 'Alternatives au passif : sich lassen + infinitif, sein + zu + infinitif, man + verbe actif.',
      de: 'Passivalternativen: sich lassen + Infinitiv (Das lässt sich machen), sein + zu + Infinitiv (Das ist zu erledigen), man + Aktivverb.',
    },
    examples: [
      {
        sentence: 'Das Problem lässt sich leicht lösen.',
        translation: { en: 'The problem can be easily solved.', es: 'El problema se puede resolver facilmente.', fr: 'Le probleme peut etre facilement resolu.', de: 'Das Problem lässt sich leicht lösen.' },
      },
      {
        sentence: 'Die Aufgabe ist bis morgen zu erledigen.',
        translation: { en: 'The task is to be completed by tomorrow.', es: 'La tarea debe completarse para manana.', fr: 'La tache doit etre terminee pour demain.', de: 'Die Aufgabe ist bis morgen zu erledigen.' },
      },
    ],
  },

  de_c1_03: {
    rule: {
      en: 'In formal German, nominalization replaces verbal expressions: instead of "weil er ankam" -> "bei seiner Ankunft". Common suffixes: -ung, -heit, -keit, -nis.',
      es: 'En aleman formal, la nominalizacion reemplaza expresiones verbales: en lugar de "weil er ankam" -> "bei seiner Ankunft". Sufijos comunes: -ung, -heit, -keit, -nis.',
      fr: 'En allemand formel, la nominalisation remplace les expressions verbales : au lieu de "weil er ankam" -> "bei seiner Ankunft". Suffixes courants : -ung, -heit, -keit, -nis.',
      de: 'Im formellen Deutsch ersetzt die Nominalisierung verbale Ausdrücke: statt "weil er ankam" -> "bei seiner Ankunft". Häufige Suffixe: -ung, -heit, -keit, -nis.',
    },
    examples: [
      {
        sentence: 'Bei der Durchführung des Projekts gab es Probleme.',
        translation: { en: 'During the execution of the project, there were problems.', es: 'Durante la ejecucion del proyecto hubo problemas.', fr: 'Lors de la realisation du projet, il y a eu des problemes.', de: 'Bei der Durchführung des Projekts gab es Probleme.' },
      },
      {
        sentence: 'Die Verbesserung der Situation ist notwendig.',
        translation: { en: 'Improving the situation is necessary.', es: 'La mejora de la situacion es necesaria.', fr: 'L\'amelioration de la situation est necessaire.', de: 'Die Verbesserung der Situation ist notwendig.' },
      },
    ],
  },

  de_c1_04: {
    rule: {
      en: 'German has 9 main tenses. This speed drill covers all of them rapidly for fluency building.',
      es: 'El aleman tiene 9 tiempos principales. Este ejercicio rapido los cubre todos para desarrollar fluidez.',
      fr: 'L\'allemand a 9 temps principaux. Cet exercice rapide les couvre tous pour developper la fluidite.',
      de: 'Deutsch hat 9 Hauptzeiten. Diese Schnellübung deckt alle ab, um die Sprachflüssigkeit zu steigern.',
    },
    examples: [
      {
        sentence: 'Er macht (Präsens), er machte (Prät.), er hat gemacht (Perfekt).',
        translation: { en: 'He does, he did, he has done.', es: 'El hace, el hizo, el ha hecho.', fr: 'Il fait, il faisait, il a fait.', de: 'Er macht, er machte, er hat gemacht.' },
      },
      {
        sentence: 'Er wird machen (Futur I), er wird gemacht haben (Futur II).',
        translation: { en: 'He will do, he will have done.', es: 'El hara, el habra hecho.', fr: 'Il fera, il aura fait.', de: 'Er wird machen, er wird gemacht haben.' },
      },
    ],
  },

  de_c1_05: {
    rule: {
      en: 'This mixed review combines conjugation, fill-in-the-blank, and choice exercises across all tenses and grammar topics.',
      es: 'Este repaso mixto combina ejercicios de conjugacion, rellenar huecos y seleccion a traves de todos los tiempos y temas gramaticales.',
      fr: 'Cette revision mixte combine conjugaison, textes a trous et exercices de choix a travers tous les temps et sujets grammaticaux.',
      de: 'Diese gemischte Wiederholung kombiniert Konjugation, Lückentext und Auswahlübungen über alle Zeiten und Grammatikthemen.',
    },
    examples: [
      {
        sentence: 'Wenn er mehr gelernt hätte, hätte er die Prüfung bestanden.',
        translation: { en: 'If he had studied more, he would have passed the exam.', es: 'Si hubiera estudiado mas, habria aprobado el examen.', fr: 'S\'il avait plus etudie, il aurait reussi l\'examen.', de: 'Wenn er mehr gelernt hätte, hätte er die Prüfung bestanden.' },
      },
    ],
  },

  // ─── C2 ───────────────────────────────────────────────────────────────

  de_c2_01: {
    rule: {
      en: 'In complex indirect speech, tense shifting and Konjunktiv I/II distinctions are critical. Konjunktiv I Perfekt: er habe gesagt. When ambiguous, Konjunktiv II replaces I.',
      es: 'En el estilo indirecto complejo, los cambios de tiempo y las distinciones Konjunktiv I/II son cruciales. Konj. I Perfekt: er habe gesagt.',
      fr: 'Dans le discours indirect complexe, les changements de temps et distinctions Konjunktiv I/II sont cruciaux.',
      de: 'In der komplexen indirekten Rede sind Tempuswechsel und die Unterscheidung Konjunktiv I/II entscheidend. Konj. I Perfekt: er habe gesagt.',
    },
    examples: [
      {
        sentence: 'Der Minister erklärte, die Regierung habe alle Maßnahmen ergriffen.',
        translation: { en: 'The minister stated that the government had taken all measures.', es: 'El ministro declaro que el gobierno habia tomado todas las medidas.', fr: 'Le ministre a declare que le gouvernement avait pris toutes les mesures.', de: 'Der Minister erklärte, die Regierung habe alle Maßnahmen ergriffen.' },
      },
      {
        sentence: 'Sie berichteten, sie hätten nichts bemerkt.',
        translation: { en: 'They reported that they had not noticed anything.', es: 'Informaron que no habian notado nada.', fr: 'Ils ont rapporte qu\'ils n\'avaient rien remarque.', de: 'Sie berichteten, sie hätten nichts bemerkt.' },
      },
    ],
  },

  de_c2_02: {
    rule: {
      en: 'Academic German favors nominal style over verbal style. Compare: "Man untersucht das Problem" (verbal) vs "Die Untersuchung des Problems" (nominal).',
      es: 'El aleman academico prefiere el estilo nominal al verbal. Compara: "Man untersucht das Problem" (verbal) vs "Die Untersuchung des Problems" (nominal).',
      fr: 'L\'allemand academique favorise le style nominal au verbal. Comparez : "Man untersucht das Problem" (verbal) vs "Die Untersuchung des Problems" (nominal).',
      de: 'Akademisches Deutsch bevorzugt den Nominalstil gegenüber dem Verbalstil. Vergleiche: "Man untersucht das Problem" (verbal) vs "Die Untersuchung des Problems" (nominal).',
    },
    examples: [
      {
        sentence: 'Die Durchführung der Analyse erfordert Sorgfalt.',
        translation: { en: 'Carrying out the analysis requires care.', es: 'La realizacion del analisis requiere cuidado.', fr: 'La realisation de l\'analyse exige du soin.', de: 'Die Durchführung der Analyse erfordert Sorgfalt.' },
      },
      {
        sentence: 'Unter Berücksichtigung aller Faktoren ist eine Entscheidung zu treffen.',
        translation: { en: 'Taking all factors into account, a decision must be made.', es: 'Teniendo en cuenta todos los factores, se debe tomar una decision.', fr: 'En tenant compte de tous les facteurs, une decision doit etre prise.', de: 'Unter Berücksichtigung aller Faktoren ist eine Entscheidung zu treffen.' },
      },
    ],
  },

  de_c2_03: {
    rule: {
      en: 'Advanced conjunctions include: sofern (provided that), indem (by doing), zumal (especially since), geschweige denn (let alone), es sei denn (unless).',
      es: 'Las conjunciones avanzadas incluyen: sofern (siempre que), indem (haciendo), zumal (sobre todo porque), geschweige denn (y mucho menos), es sei denn (a menos que).',
      fr: 'Les conjonctions avancees incluent : sofern (a condition que), indem (en faisant), zumal (d\'autant que), geschweige denn (encore moins), es sei denn (a moins que).',
      de: 'Fortgeschrittene Konjunktionen: sofern (vorausgesetzt), indem (dadurch dass), zumal (besonders weil), geschweige denn (und schon gar nicht), es sei denn (außer wenn).',
    },
    examples: [
      {
        sentence: 'Er kann nicht laufen, geschweige denn rennen.',
        translation: { en: 'He cannot walk, let alone run.', es: 'No puede caminar, y mucho menos correr.', fr: 'Il ne peut pas marcher, encore moins courir.', de: 'Er kann nicht laufen, geschweige denn rennen.' },
      },
      {
        sentence: 'Ich komme, sofern ich Zeit habe.',
        translation: { en: 'I will come provided that I have time.', es: 'Vendre, siempre que tenga tiempo.', fr: 'Je viendrai a condition d\'avoir le temps.', de: 'Ich komme, sofern ich Zeit habe.' },
      },
    ],
  },

  de_c2_04: {
    rule: {
      en: 'Formal register uses impersonal passive (Es wird gebeten...), extended participial attributes, and nominal style to create distance and objectivity.',
      es: 'El registro formal usa pasiva impersonal (Es wird gebeten...), atributos participiales extendidos y estilo nominal para crear distancia y objetividad.',
      fr: 'Le registre formel utilise le passif impersonnel (Es wird gebeten...), les attributs participiaux etendus et le style nominal pour creer distance et objectivite.',
      de: 'Das formelle Register verwendet unpersönliches Passiv (Es wird gebeten...), erweiterte Partizipialattribute und Nominalstil für Distanz und Objektivität.',
    },
    examples: [
      {
        sentence: 'Es wird darauf hingewiesen, dass die Frist einzuhalten ist.',
        translation: { en: 'It is noted that the deadline must be met.', es: 'Se senala que el plazo debe cumplirse.', fr: 'Il est signale que le delai doit etre respecte.', de: 'Es wird darauf hingewiesen, dass die Frist einzuhalten ist.' },
      },
      {
        sentence: 'Die in der letzten Sitzung besprochenen Punkte sind umzusetzen.',
        translation: { en: 'The points discussed in the last meeting are to be implemented.', es: 'Los puntos discutidos en la ultima reunion deben implementarse.', fr: 'Les points discutes lors de la derniere reunion doivent etre mis en oeuvre.', de: 'Die in der letzten Sitzung besprochenen Punkte sind umzusetzen.' },
      },
    ],
  },

  de_c2_05: {
    rule: {
      en: 'Special Konjunktiv uses: fixed expressions (Gott sei Dank, es lebe...), formal instructions (Man nehme...), concessive clauses (Wie dem auch sei...).',
      es: 'Usos especiales del Konjunktiv: expresiones fijas (Gott sei Dank, es lebe...), instrucciones formales (Man nehme...), clausulas concesivas (Wie dem auch sei...).',
      fr: 'Utilisations speciales du Konjunktiv : expressions figees (Gott sei Dank, es lebe...), instructions formelles (Man nehme...), propositions concessives (Wie dem auch sei...).',
      de: 'Besondere Konjunktiv-Verwendungen: feste Wendungen (Gott sei Dank, es lebe...), formelle Anweisungen (Man nehme...), konzessive Sätze (Wie dem auch sei...).',
    },
    examples: [
      {
        sentence: 'Gott sei Dank ist nichts passiert.',
        translation: { en: 'Thank God nothing happened.', es: 'Gracias a Dios no paso nada.', fr: 'Dieu merci, rien ne s\'est passe.', de: 'Gott sei Dank ist nichts passiert.' },
      },
      {
        sentence: 'Man nehme 200 Gramm Mehl und zwei Eier.',
        translation: { en: 'Take 200 grams of flour and two eggs.', es: 'Tomese 200 gramos de harina y dos huevos.', fr: 'Prenez 200 grammes de farine et deux oeufs.', de: 'Man nehme 200 Gramm Mehl und zwei Eier.' },
      },
    ],
  },

  de_c2_06: {
    rule: {
      en: 'In literary German, the Präteritum is used for all verbs (not just sein/haben/modals). It creates a narrative distance typical of formal written German.',
      es: 'En el aleman literario, el Präteritum se usa con todos los verbos. Crea una distancia narrativa tipica del aleman escrito formal.',
      fr: 'En allemand litteraire, le Präteritum est utilise pour tous les verbes. Il cree une distance narrative typique de l\'allemand ecrit formel.',
      de: 'Im literarischen Deutsch wird das Präteritum für alle Verben verwendet. Es erzeugt eine für das formelle Schriftdeutsch typische narrative Distanz.',
    },
    examples: [
      {
        sentence: 'Er trat ins Zimmer und sah sie am Fenster stehen.',
        translation: { en: 'He entered the room and saw her standing at the window.', es: 'Entro en la habitacion y la vio de pie junto a la ventana.', fr: 'Il entra dans la piece et la vit debout pres de la fenetre.', de: 'Er trat ins Zimmer und sah sie am Fenster stehen.' },
      },
      {
        sentence: 'Die Sonne ging unter, und die Vögel verstummten.',
        translation: { en: 'The sun set, and the birds fell silent.', es: 'El sol se puso y los pajaros enmudecieron.', fr: 'Le soleil se coucha et les oiseaux se turent.', de: 'Die Sonne ging unter, und die Vögel verstummten.' },
      },
    ],
  },

  de_c2_07: {
    rule: {
      en: 'This final review covers all major German tenses and grammar topics at mastery level, combining conjugation, fill-in-the-blank, and choice exercises.',
      es: 'Este repaso final cubre todos los tiempos y temas gramaticales alemanes principales a nivel de maestria.',
      fr: 'Cette revision finale couvre tous les temps et sujets grammaticaux principaux a un niveau de maitrise.',
      de: 'Diese abschließende Wiederholung deckt alle wichtigen deutschen Zeiten und Grammatikthemen auf Meisterschaftsniveau ab.',
    },
    examples: [
      {
        sentence: 'Hätte er gewusst, dass sie kommt, hätte er sich vorbereitet.',
        translation: { en: 'Had he known she was coming, he would have prepared.', es: 'Si hubiera sabido que ella venia, se habria preparado.', fr: 'S\'il avait su qu\'elle venait, il se serait prepare.', de: 'Hätte er gewusst, dass sie kommt, hätte er sich vorbereitet.' },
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
