import { PlacementQuestion } from '../../types';

export const spanishPlacementQuestions: PlacementQuestion[] = [
  // ============================================================
  // A1 — Presente regular, SER/ESTAR basics, articles
  // ============================================================

  // A1 — Conjugation (presente regular)
  {
    id: 'pl-a1-001',
    level: 'A1',
    topicType: 'conjugation',
    sentence: 'Yo ___ en un restaurante.',
    options: ['como', 'comes', 'comen', 'comemos'],
    correctIndex: 0,
    explanation: {
      en: '"Yo" requires the first person singular form: como.',
      es: '"Yo" requiere la primera persona del singular: como.',
      fr: '"Yo" demande la première personne du singulier : como.',
      de: '"Yo" verlangt die erste Person Singular: como.',
    },
  },
  {
    id: 'pl-a1-002',
    level: 'A1',
    topicType: 'conjugation',
    sentence: 'Nosotros ___ español en clase.',
    options: ['hablas', 'hablan', 'hablamos', 'hablo'],
    correctIndex: 2,
    explanation: {
      en: '"Nosotros" takes the first person plural: hablamos.',
      es: '"Nosotros" lleva la primera persona del plural: hablamos.',
      fr: '"Nosotros" prend la première personne du pluriel : hablamos.',
      de: '"Nosotros" nimmt die erste Person Plural: hablamos.',
    },
  },
  {
    id: 'pl-a1-003',
    level: 'A1',
    topicType: 'conjugation',
    sentence: 'Ellos ___ la puerta.',
    options: ['abre', 'abres', 'abrimos', 'abren'],
    correctIndex: 3,
    explanation: {
      en: '"Ellos" requires the third person plural: abren.',
      es: '"Ellos" requiere la tercera persona del plural: abren.',
      fr: '"Ellos" demande la troisième personne du pluriel : abren.',
      de: '"Ellos" verlangt die dritte Person Plural: abren.',
    },
  },

  // A1 — SER/ESTAR
  {
    id: 'pl-a1-004',
    level: 'A1',
    topicType: 'ser_estar',
    sentence: 'Mi madre ___ profesora.',
    options: ['es', 'está', 'son', 'están'],
    correctIndex: 0,
    explanation: {
      en: 'Professions use SER: Mi madre es profesora.',
      es: 'Las profesiones usan SER: Mi madre es profesora.',
      fr: 'Les professions utilisent SER : Mi madre es profesora.',
      de: 'Berufe verwenden SER: Mi madre es profesora.',
    },
  },
  {
    id: 'pl-a1-005',
    level: 'A1',
    topicType: 'ser_estar',
    sentence: 'El gato ___ debajo de la mesa.',
    options: ['es', 'está', 'son', 'están'],
    correctIndex: 1,
    explanation: {
      en: 'Location uses ESTAR: El gato está debajo de la mesa.',
      es: 'La ubicación usa ESTAR: El gato está debajo de la mesa.',
      fr: 'La localisation utilise ESTAR : El gato está debajo de la mesa.',
      de: 'Ortsangaben verwenden ESTAR: El gato está debajo de la mesa.',
    },
  },
  {
    id: 'pl-a1-006',
    level: 'A1',
    topicType: 'ser_estar',
    sentence: 'Nosotros ___ de Argentina.',
    options: ['estamos', 'somos', 'son', 'están'],
    correctIndex: 1,
    explanation: {
      en: 'Origin uses SER: Nosotros somos de Argentina.',
      es: 'El origen usa SER: Nosotros somos de Argentina.',
      fr: "L'origine utilise SER : Nosotros somos de Argentina.",
      de: 'Herkunft verwendet SER: Nosotros somos de Argentina.',
    },
  },

  // A1 — Articles
  {
    id: 'pl-a1-007',
    level: 'A1',
    topicType: 'articulos',
    sentence: 'Quiero ___ agua, por favor.',
    options: ['el', 'la', 'un', 'una'],
    correctIndex: 0,
    explanation: {
      en: '"Agua" is feminine but uses "el" in singular due to the stressed initial "a".',
      es: '"Agua" es femenino pero usa "el" en singular por la "a" tónica inicial.',
      fr: '"Agua" est féminin mais utilise "el" au singulier à cause du "a" tonique initial.',
      de: '"Agua" ist feminin, nutzt aber "el" im Singular wegen des betonten Anfangs-"a".',
    },
  },
  {
    id: 'pl-a1-008',
    level: 'A1',
    topicType: 'articulos',
    sentence: '___ chicas están en el parque.',
    options: ['El', 'La', 'Los', 'Las'],
    correctIndex: 3,
    explanation: {
      en: '"Chicas" is feminine plural, so it takes "las".',
      es: '"Chicas" es femenino plural, así que lleva "las".',
      fr: '"Chicas" est féminin pluriel, il prend donc "las".',
      de: '"Chicas" ist feminin Plural, daher "las".',
    },
  },
  {
    id: 'pl-a1-009',
    level: 'A1',
    topicType: 'articulos',
    sentence: 'Tengo ___ hermano mayor.',
    options: ['el', 'la', 'un', 'una'],
    correctIndex: 2,
    explanation: {
      en: 'Introducing a non-specific brother uses the indefinite article "un".',
      es: 'Al presentar un hermano no específico se usa el artículo indefinido "un".',
      fr: 'Pour introduire un frère non spécifique, on utilise l\'article indéfini "un".',
      de: 'Einen nicht bestimmten Bruder einzuführen erfordert den unbestimmten Artikel "un".',
    },
  },

  // ============================================================
  // A2 — Indefinido, Imperfecto, POR/PARA, pronouns, comparisons
  // ============================================================

  // A2 — Indefinido
  {
    id: 'pl-a2-001',
    level: 'A2',
    topicType: 'conjugation',
    sentence: 'Ayer yo ___ una película muy buena.',
    options: ['vi', 'veía', 'veo', 'vería'],
    correctIndex: 0,
    explanation: {
      en: '"Ayer" signals a completed past action: indefinido "vi".',
      es: '"Ayer" indica una acción pasada completada: indefinido "vi".',
      fr: '"Ayer" indique une action passée achevée : indefinido "vi".',
      de: '"Ayer" zeigt eine abgeschlossene Vergangenheit an: Indefinido "vi".',
    },
  },
  {
    id: 'pl-a2-002',
    level: 'A2',
    topicType: 'conjugation',
    sentence: 'Ellos ___ a Madrid el verano pasado.',
    options: ['viajaban', 'viajaron', 'viajan', 'viajarán'],
    correctIndex: 1,
    explanation: {
      en: '"El verano pasado" marks a specific completed event: viajaron.',
      es: '"El verano pasado" marca un evento completado: viajaron.',
      fr: '"El verano pasado" marque un événement achevé : viajaron.',
      de: '"El verano pasado" markiert ein abgeschlossenes Ereignis: viajaron.',
    },
  },

  // A2 — Imperfecto
  {
    id: 'pl-a2-003',
    level: 'A2',
    topicType: 'conjugation',
    sentence: 'Cuando era niño, yo ___ al parque todos los días.',
    options: ['fui', 'iba', 'iré', 'voy'],
    correctIndex: 1,
    explanation: {
      en: 'Habitual past action uses imperfecto: iba.',
      es: 'Una acción habitual en el pasado usa imperfecto: iba.',
      fr: 'Une action habituelle au passé utilise l\'imparfait : iba.',
      de: 'Gewohnheitsmäßige Vergangenheit verwendet Imperfecto: iba.',
    },
  },
  {
    id: 'pl-a2-004',
    level: 'A2',
    topicType: 'conjugation',
    sentence: 'Mi abuela siempre ___ galletas los domingos.',
    options: ['hizo', 'hacía', 'hace', 'hará'],
    correctIndex: 1,
    explanation: {
      en: '"Siempre" + past context indicates a repeated action: imperfecto "hacía".',
      es: '"Siempre" + contexto pasado indica acción repetida: imperfecto "hacía".',
      fr: '"Siempre" + contexte passé indique une action répétée : imparfait "hacía".',
      de: '"Siempre" + Vergangenheitskontext zeigt wiederholte Handlung: Imperfecto "hacía".',
    },
  },

  // A2 — POR/PARA
  {
    id: 'pl-a2-005',
    level: 'A2',
    topicType: 'por_para',
    sentence: 'Este regalo es ___ ti.',
    options: ['por', 'para', 'de', 'con'],
    correctIndex: 1,
    explanation: {
      en: '"Para" indicates the recipient of a gift.',
      es: '"Para" indica el destinatario de un regalo.',
      fr: '"Para" indique le destinataire d\'un cadeau.',
      de: '"Para" zeigt den Empfänger eines Geschenks an.',
    },
  },
  {
    id: 'pl-a2-006',
    level: 'A2',
    topicType: 'por_para',
    sentence: 'Gracias ___ tu ayuda.',
    options: ['para', 'por', 'de', 'a'],
    correctIndex: 1,
    explanation: {
      en: '"Gracias por" expresses gratitude for something received.',
      es: '"Gracias por" expresa agradecimiento por algo recibido.',
      fr: '"Gracias por" exprime la gratitude pour quelque chose de reçu.',
      de: '"Gracias por" drückt Dankbarkeit für etwas Erhaltenes aus.',
    },
  },

  // A2 — Pronouns
  {
    id: 'pl-a2-007',
    level: 'A2',
    topicType: 'pronombres',
    sentence: 'A mí ___ gusta el chocolate.',
    options: ['me', 'te', 'le', 'nos'],
    correctIndex: 0,
    explanation: {
      en: '"A mí" corresponds to the indirect object pronoun "me".',
      es: '"A mí" corresponde al pronombre de objeto indirecto "me".',
      fr: '"A mí" correspond au pronom objet indirect "me".',
      de: '"A mí" entspricht dem indirekten Objektpronomen "me".',
    },
  },
  {
    id: 'pl-a2-008',
    level: 'A2',
    topicType: 'pronombres',
    sentence: '¿Puedes dar___ el libro? (a él)',
    options: ['me', 'te', 'le', 'les'],
    correctIndex: 2,
    explanation: {
      en: '"A él" requires the indirect pronoun "le": darle.',
      es: '"A él" requiere el pronombre indirecto "le": darle.',
      fr: '"A él" demande le pronom indirect "le" : darle.',
      de: '"A él" verlangt das indirekte Pronomen "le": darle.',
    },
  },

  // A2 — Comparisons
  {
    id: 'pl-a2-009',
    level: 'A2',
    topicType: 'comparaciones',
    sentence: 'María es ___ alta que su hermana.',
    options: ['más', 'menos', 'tan', 'mejor'],
    correctIndex: 0,
    explanation: {
      en: '"Más ... que" is the standard comparative of superiority.',
      es: '"Más ... que" es el comparativo de superioridad estándar.',
      fr: '"Más ... que" est le comparatif de supériorité standard.',
      de: '"Más ... que" ist der standardmäßige Komparativ der Überlegenheit.',
    },
  },

  // ============================================================
  // B1 — Perfecto, Condicional, Subjuntivo presente, triggers
  // ============================================================

  // B1 — Pretérito perfecto
  {
    id: 'pl-b1-001',
    level: 'B1',
    topicType: 'conjugation',
    sentence: 'Esta semana nosotros ___ mucho.',
    options: ['trabajamos', 'hemos trabajado', 'trabajábamos', 'trabajaremos'],
    correctIndex: 1,
    explanation: {
      en: '"Esta semana" (ongoing period) triggers pretérito perfecto: hemos trabajado.',
      es: '"Esta semana" (período en curso) requiere pretérito perfecto: hemos trabajado.',
      fr: '"Esta semana" (période en cours) déclenche le passé composé : hemos trabajado.',
      de: '"Esta semana" (laufender Zeitraum) löst Pretérito Perfecto aus: hemos trabajado.',
    },
  },
  {
    id: 'pl-b1-002',
    level: 'B1',
    topicType: 'conjugation',
    sentence: '¿Alguna vez ___ a Japón?',
    options: ['fuiste', 'has ido', 'ibas', 'irás'],
    correctIndex: 1,
    explanation: {
      en: '"Alguna vez" (ever) with life experience uses pretérito perfecto: has ido.',
      es: '"Alguna vez" con experiencia vital usa pretérito perfecto: has ido.',
      fr: '"Alguna vez" (déjà) avec une expérience de vie utilise le passé composé : has ido.',
      de: '"Alguna vez" (jemals) mit Lebenserfahrung nutzt Pretérito Perfecto: has ido.',
    },
  },

  // B1 — Condicional
  {
    id: 'pl-b1-003',
    level: 'B1',
    topicType: 'conjugation',
    sentence: 'Si tuviera dinero, ___ un coche nuevo.',
    options: ['compro', 'compré', 'compraría', 'compre'],
    correctIndex: 2,
    explanation: {
      en: 'The "si + imperfecto subjuntivo" clause requires condicional: compraría.',
      es: 'La cláusula "si + imperfecto de subjuntivo" requiere condicional: compraría.',
      fr: 'La proposition "si + subjonctif imparfait" demande le conditionnel : compraría.',
      de: 'Der "si + Imperfecto de Subjuntivo"-Satz verlangt Konditional: compraría.',
    },
  },
  {
    id: 'pl-b1-004',
    level: 'B1',
    topicType: 'conjugation',
    sentence: 'Me ___ ir de vacaciones a la playa.',
    options: ['gusta', 'gustó', 'gustaría', 'guste'],
    correctIndex: 2,
    explanation: {
      en: 'Expressing a wish or desire politely uses condicional: gustaría.',
      es: 'Expresar un deseo de forma cortés usa condicional: gustaría.',
      fr: 'Exprimer un souhait poliment utilise le conditionnel : gustaría.',
      de: 'Einen Wunsch höflich ausdrücken nutzt Konditional: gustaría.',
    },
  },

  // B1 — Subjuntivo presente
  {
    id: 'pl-b1-005',
    level: 'B1',
    topicType: 'conjugation',
    sentence: 'Espero que tú ___ bien.',
    options: ['estás', 'estés', 'estarás', 'estarías'],
    correctIndex: 1,
    explanation: {
      en: '"Espero que" triggers subjuntivo presente: estés.',
      es: '"Espero que" activa el subjuntivo presente: estés.',
      fr: '"Espero que" déclenche le subjonctif présent : estés.',
      de: '"Espero que" löst den Subjuntivo Presente aus: estés.',
    },
  },
  {
    id: 'pl-b1-006',
    level: 'B1',
    topicType: 'conjugation',
    sentence: 'Es importante que los niños ___ frutas.',
    options: ['comen', 'coman', 'comían', 'comerán'],
    correctIndex: 1,
    explanation: {
      en: '"Es importante que" requires subjuntivo: coman.',
      es: '"Es importante que" requiere subjuntivo: coman.',
      fr: '"Es importante que" demande le subjonctif : coman.',
      de: '"Es importante que" verlangt Subjuntivo: coman.',
    },
  },

  // B1 — Subjuntivo triggers
  {
    id: 'pl-b1-007',
    level: 'B1',
    topicType: 'subjuntivo_triggers',
    sentence: 'No creo que él ___ la verdad.',
    options: ['dice', 'diga', 'dirá', 'diría'],
    correctIndex: 1,
    explanation: {
      en: '"No creo que" expresses doubt and triggers subjuntivo: diga.',
      es: '"No creo que" expresa duda y activa el subjuntivo: diga.',
      fr: '"No creo que" exprime le doute et déclenche le subjonctif : diga.',
      de: '"No creo que" drückt Zweifel aus und löst Subjuntivo aus: diga.',
    },
  },
  {
    id: 'pl-b1-008',
    level: 'B1',
    topicType: 'subjuntivo_triggers',
    sentence: 'Quiero que mis hijos ___ felices.',
    options: ['son', 'sean', 'serán', 'fueron'],
    correctIndex: 1,
    explanation: {
      en: '"Quiero que" (wish for others) triggers subjuntivo: sean.',
      es: '"Quiero que" (deseo sobre otros) activa el subjuntivo: sean.',
      fr: '"Quiero que" (souhait pour autrui) déclenche le subjonctif : sean.',
      de: '"Quiero que" (Wunsch für andere) löst Subjuntivo aus: sean.',
    },
  },
  {
    id: 'pl-b1-009',
    level: 'B1',
    topicType: 'subjuntivo_triggers',
    sentence: 'Dudo que ___ suficiente comida para todos.',
    options: ['hay', 'haya', 'habrá', 'había'],
    correctIndex: 1,
    explanation: {
      en: '"Dudo que" expresses doubt, requiring subjuntivo: haya.',
      es: '"Dudo que" expresa duda y requiere subjuntivo: haya.',
      fr: '"Dudo que" exprime le doute et demande le subjonctif : haya.',
      de: '"Dudo que" drückt Zweifel aus und verlangt Subjuntivo: haya.',
    },
  },

  // ============================================================
  // B2 — Subjuntivo imperfecto/perfecto, gerundio/infinitivo, prepositions
  // ============================================================

  // B2 — Subjuntivo imperfecto
  {
    id: 'pl-b2-001',
    level: 'B2',
    topicType: 'conjugation',
    sentence: 'Si yo ___ más tiempo, estudiaría japonés.',
    options: ['tengo', 'tuviera', 'tendría', 'tenga'],
    correctIndex: 1,
    explanation: {
      en: 'Hypothetical "si" clause requires subjuntivo imperfecto: tuviera.',
      es: 'La cláusula hipotética con "si" requiere subjuntivo imperfecto: tuviera.',
      fr: 'La proposition hypothétique avec "si" demande le subjonctif imparfait : tuviera.',
      de: 'Der hypothetische "si"-Satz verlangt Subjuntivo Imperfecto: tuviera.',
    },
  },
  {
    id: 'pl-b2-002',
    level: 'B2',
    topicType: 'conjugation',
    sentence: 'Me pidió que ___ la ventana.',
    options: ['cierro', 'cierre', 'cerrara', 'cerraría'],
    correctIndex: 2,
    explanation: {
      en: '"Me pidió que" (past request) triggers subjuntivo imperfecto: cerrara.',
      es: '"Me pidió que" (petición pasada) activa el subjuntivo imperfecto: cerrara.',
      fr: '"Me pidió que" (demande passée) déclenche le subjonctif imparfait : cerrara.',
      de: '"Me pidió que" (vergangene Bitte) löst Subjuntivo Imperfecto aus: cerrara.',
    },
  },
  {
    id: 'pl-b2-003',
    level: 'B2',
    topicType: 'conjugation',
    sentence: 'Ojalá ___ más oportunidades de trabajo.',
    options: ['hay', 'haya', 'hubiera', 'habrá'],
    correctIndex: 2,
    explanation: {
      en: '"Ojalá" + unlikely wish uses subjuntivo imperfecto: hubiera.',
      es: '"Ojalá" + deseo poco probable usa subjuntivo imperfecto: hubiera.',
      fr: '"Ojalá" + souhait peu probable utilise le subjonctif imparfait : hubiera.',
      de: '"Ojalá" + unwahrscheinlicher Wunsch nutzt Subjuntivo Imperfecto: hubiera.',
    },
  },

  // B2 — Subjuntivo perfecto
  {
    id: 'pl-b2-004',
    level: 'B2',
    topicType: 'conjugation',
    sentence: 'No creo que ellos ___ llegado a tiempo.',
    options: ['han', 'hayan', 'habían', 'habrán'],
    correctIndex: 1,
    explanation: {
      en: '"No creo que" + completed action uses subjuntivo perfecto: hayan llegado.',
      es: '"No creo que" + acción completada usa subjuntivo perfecto: hayan llegado.',
      fr: '"No creo que" + action achevée utilise le subjonctif passé : hayan llegado.',
      de: '"No creo que" + abgeschlossene Handlung nutzt Subjuntivo Perfecto: hayan llegado.',
    },
  },
  {
    id: 'pl-b2-005',
    level: 'B2',
    topicType: 'conjugation',
    sentence: 'Es posible que ya ___ terminado el proyecto.',
    options: ['han', 'hayan', 'habían', 'habrían'],
    correctIndex: 1,
    explanation: {
      en: '"Es posible que" + completed action triggers subjuntivo perfecto: hayan.',
      es: '"Es posible que" + acción completada activa el subjuntivo perfecto: hayan.',
      fr: '"Es posible que" + action achevée déclenche le subjonctif passé : hayan.',
      de: '"Es posible que" + abgeschlossene Handlung löst Subjuntivo Perfecto aus: hayan.',
    },
  },

  // B2 — Gerundio/Infinitivo
  {
    id: 'pl-b2-006',
    level: 'B2',
    topicType: 'gerundio_infinitivo',
    sentence: 'Llevo tres horas ___ este informe.',
    options: ['escribir', 'escribiendo', 'escrito', 'escribo'],
    correctIndex: 1,
    explanation: {
      en: '"Llevar + time + gerundio" expresses ongoing duration: escribiendo.',
      es: '"Llevar + tiempo + gerundio" expresa duración continua: escribiendo.',
      fr: '"Llevar + temps + gérondif" exprime une durée continue : escribiendo.',
      de: '"Llevar + Zeit + Gerundio" drückt anhaltende Dauer aus: escribiendo.',
    },
  },
  {
    id: 'pl-b2-007',
    level: 'B2',
    topicType: 'gerundio_infinitivo',
    sentence: 'Al ___ la noticia, se puso muy contento.',
    options: ['escuchando', 'escuchar', 'escuchado', 'escuche'],
    correctIndex: 1,
    explanation: {
      en: '"Al + infinitivo" means "upon doing": al escuchar.',
      es: '"Al + infinitivo" significa "al momento de": al escuchar.',
      fr: '"Al + infinitif" signifie "en faisant" : al escuchar.',
      de: '"Al + Infinitiv" bedeutet "beim/als": al escuchar.',
    },
  },

  // B2 — Prepositions
  {
    id: 'pl-b2-008',
    level: 'B2',
    topicType: 'preposiciones',
    sentence: 'Insisto ___ que vengas a la fiesta.',
    options: ['de', 'en', 'a', 'por'],
    correctIndex: 1,
    explanation: {
      en: '"Insistir en" is the correct prepositional collocation.',
      es: '"Insistir en" es la colocación preposicional correcta.',
      fr: '"Insistir en" est la collocation prépositionnelle correcte.',
      de: '"Insistir en" ist die korrekte Präpositionalverbindung.',
    },
  },
  {
    id: 'pl-b2-009',
    level: 'B2',
    topicType: 'preposiciones',
    sentence: 'Me arrepiento ___ no haber estudiado más.',
    options: ['en', 'por', 'de', 'a'],
    correctIndex: 2,
    explanation: {
      en: '"Arrepentirse de" is the correct verb-preposition pair.',
      es: '"Arrepentirse de" es la combinación verbo-preposición correcta.',
      fr: '"Arrepentirse de" est la paire verbe-préposition correcte.',
      de: '"Arrepentirse de" ist die korrekte Verb-Präposition-Kombination.',
    },
  },

  // ============================================================
  // C1 — Pluscuamperfecto subjuntivo, Futuro perfecto, Advanced
  // ============================================================

  // C1 — Subjuntivo pluscuamperfecto
  {
    id: 'pl-c1-001',
    level: 'C1',
    topicType: 'conjugation',
    sentence: 'Si hubieras estudiado más, ___ aprobado el examen.',
    options: ['habrías', 'hubieras', 'habías', 'habrás'],
    correctIndex: 0,
    explanation: {
      en: 'The main clause of an unreal past conditional uses condicional perfecto: habrías aprobado.',
      es: 'La cláusula principal de un condicional irreal pasado usa condicional perfecto: habrías aprobado.',
      fr: 'La proposition principale d\'un conditionnel irréel passé utilise le conditionnel passé : habrías aprobado.',
      de: 'Der Hauptsatz einer irrealen Vergangenheitsbedingung nutzt Condicional Perfecto: habrías aprobado.',
    },
  },
  {
    id: 'pl-c1-002',
    level: 'C1',
    topicType: 'conjugation',
    sentence: 'Ojalá ___ ido a esa entrevista la semana pasada.',
    options: ['hubiera', 'habría', 'haya', 'había'],
    correctIndex: 0,
    explanation: {
      en: '"Ojalá" + past regret requires subjuntivo pluscuamperfecto: hubiera ido.',
      es: '"Ojalá" + arrepentimiento pasado requiere subjuntivo pluscuamperfecto: hubiera ido.',
      fr: '"Ojalá" + regret passé demande le subjonctif plus-que-parfait : hubiera ido.',
      de: '"Ojalá" + vergangenes Bedauern verlangt Subjuntivo Pluscuamperfecto: hubiera ido.',
    },
  },
  {
    id: 'pl-c1-003',
    level: 'C1',
    topicType: 'conjugation',
    sentence: 'No esperaba que ya ___ terminado antes de llegar yo.',
    options: ['habían', 'hubieran', 'hayan', 'habrían'],
    correctIndex: 1,
    explanation: {
      en: 'Past expectation about a prior completed action requires subjuntivo pluscuamperfecto: hubieran.',
      es: 'Expectativa pasada sobre una acción previa completada requiere subjuntivo pluscuamperfecto: hubieran.',
      fr: 'Attente passée sur une action antérieure achevée demande le subjonctif plus-que-parfait : hubieran.',
      de: 'Vergangene Erwartung über eine vorherige abgeschlossene Handlung verlangt Subjuntivo Pluscuamperfecto: hubieran.',
    },
  },

  // C1 — Futuro perfecto
  {
    id: 'pl-c1-004',
    level: 'C1',
    topicType: 'conjugation',
    sentence: 'Para las cinco, ya ___ salido del trabajo.',
    options: ['habré', 'habría', 'he', 'hubiera'],
    correctIndex: 0,
    explanation: {
      en: '"Para las cinco" (by five) + completed future action uses futuro perfecto: habré salido.',
      es: '"Para las cinco" + acción futura completada usa futuro perfecto: habré salido.',
      fr: '"Para las cinco" + action future achevée utilise le futur antérieur : habré salido.',
      de: '"Para las cinco" + abgeschlossene Zukunftshandlung nutzt Futuro Perfecto: habré salido.',
    },
  },
  {
    id: 'pl-c1-005',
    level: 'C1',
    topicType: 'conjugation',
    sentence: '¿___ llegado ya los invitados cuando llamaste?',
    options: ['Habrán', 'Habrían', 'Habían', 'Hubieran'],
    correctIndex: 0,
    explanation: {
      en: 'Futuro perfecto used for conjecture about a past event: habrán llegado (they must have arrived).',
      es: 'El futuro perfecto se usa para conjetura sobre un evento pasado: habrán llegado.',
      fr: 'Le futur antérieur utilisé pour une conjecture sur un événement passé : habrán llegado.',
      de: 'Futuro Perfecto für Vermutungen über vergangene Ereignisse: habrán llegado.',
    },
  },

  // C1 — Advanced mixed topics
  {
    id: 'pl-c1-006',
    level: 'C1',
    topicType: 'subjuntivo_triggers',
    sentence: 'Por mucho que ___, no consiguió convencerme.',
    options: ['insistió', 'insistiera', 'insiste', 'insistiría'],
    correctIndex: 1,
    explanation: {
      en: '"Por mucho que" (no matter how much) is a concessive trigger requiring subjuntivo: insistiera.',
      es: '"Por mucho que" es un conector concesivo que requiere subjuntivo: insistiera.',
      fr: '"Por mucho que" est un connecteur concessif qui demande le subjonctif : insistiera.',
      de: '"Por mucho que" ist ein konzessiver Ausdruck, der Subjuntivo verlangt: insistiera.',
    },
  },
  {
    id: 'pl-c1-007',
    level: 'C1',
    topicType: 'subjuntivo_triggers',
    sentence: 'Haré lo que ___ necesario, cueste lo que cueste.',
    options: ['es', 'sea', 'será', 'fuera'],
    correctIndex: 1,
    explanation: {
      en: '"Lo que sea necesario" uses subjuntivo for indefinite/unknown outcomes.',
      es: '"Lo que sea necesario" usa subjuntivo para resultados indefinidos.',
      fr: '"Lo que sea necesario" utilise le subjonctif pour des résultats indéfinis.',
      de: '"Lo que sea necesario" nutzt Subjuntivo für unbestimmte Ergebnisse.',
    },
  },
  {
    id: 'pl-c1-008',
    level: 'C1',
    topicType: 'gerundio_infinitivo',
    sentence: 'Aun ___ la verdad, decidió no decir nada.',
    options: ['sabiendo', 'saber', 'sabido', 'supo'],
    correctIndex: 0,
    explanation: {
      en: '"Aun + gerundio" expresses concession (even though knowing): aun sabiendo.',
      es: '"Aun + gerundio" expresa concesión (aun sabiendo): aun sabiendo.',
      fr: '"Aun + gérondif" exprime la concession (même en sachant) : aun sabiendo.',
      de: '"Aun + Gerundio" drückt Konzession aus (obwohl wissend): aun sabiendo.',
    },
  },
  {
    id: 'pl-c1-009',
    level: 'C1',
    topicType: 'preposiciones',
    sentence: 'El éxito no consiste ___ ganar dinero, sino en ser feliz.',
    options: ['de', 'a', 'en', 'por'],
    correctIndex: 2,
    explanation: {
      en: '"Consistir en" is the correct collocation meaning "to consist of".',
      es: '"Consistir en" es la colocación correcta.',
      fr: '"Consistir en" est la collocation correcte signifiant "consister en".',
      de: '"Consistir en" ist die korrekte Kollokation für "bestehen aus".',
    },
  },

  // ─── C2 ─────────────────────────────────────────────────────────
  {
    id: 'pl-c2-001',
    level: 'C2',
    topicType: 'perifrasis',
    sentence: 'Los precios ___ subiendo desde enero sin parar.',
    options: ['vienen', 'llevan', 'andan', 'van'],
    correctIndex: 0,
    explanation: {
      en: '"Venir + gerundio" expresses progressive action from a past point up to now.',
      es: '"Venir + gerundio" expresa acción progresiva desde un punto pasado hasta ahora.',
      fr: '"Venir + gérondif" exprime une action progressive depuis un moment passé.',
      de: '„Venir + Gerundio" drückt eine fortschreitende Handlung von der Vergangenheit bis jetzt aus.',
    },
  },
  {
    id: 'pl-c2-002',
    level: 'C2',
    topicType: 'usos_de_se',
    sentence: 'A María ___ le cayó el teléfono al agua.',
    options: ['se', 'le', 'la', 'lo'],
    correctIndex: 0,
    explanation: {
      en: 'Dative of interest "se": expresses accidental/involuntary action.',
      es: '"Se" dativo ético: expresa acción accidental/involuntaria.',
      fr: '"Se" datif éthique : exprime une action accidentelle/involontaire.',
      de: '„Se" als Dativus ethicus: drückt eine versehentliche Handlung aus.',
    },
  },
  {
    id: 'pl-c2-003',
    level: 'C2',
    topicType: 'condicionales_mixtas',
    sentence: 'Si hubieras ahorrado, ahora ___ comprarte un coche.',
    options: ['podrías', 'pudieras', 'puedes', 'pudiste'],
    correctIndex: 0,
    explanation: {
      en: 'Mixed conditional: past hypothesis (hubiera + pp) + present result (condicional simple).',
      es: 'Condicional mixto: hipótesis pasada + resultado presente (condicional simple).',
      fr: 'Conditionnel mixte : hypothèse passée + résultat présent (conditionnel simple).',
      de: 'Gemischter Konditional: vergangene Hypothese + gegenwärtiges Ergebnis (Konditional).',
    },
  },
  {
    id: 'pl-c2-004',
    level: 'C2',
    topicType: 'estilo_indirecto',
    sentence: 'Ella dijo: "Vendré mañana." → Ella dijo que ___ al día siguiente.',
    options: ['vendría', 'vendrá', 'vino', 'viene'],
    correctIndex: 0,
    explanation: {
      en: 'Reported speech: futuro simple → condicional simple.',
      es: 'Estilo indirecto: futuro simple → condicional simple.',
      fr: 'Discours indirect : futur simple → conditionnel simple.',
      de: 'Indirekte Rede: Futur → Konditional.',
    },
  },
  {
    id: 'pl-c2-005',
    level: 'C2',
    topicType: 'registro',
    sentence: '___ obstante, la propuesta fue aprobada por unanimidad.',
    options: ['No', 'Sin', 'Por', 'A'],
    correctIndex: 0,
    explanation: {
      en: '"No obstante" = nevertheless. Formal concessive connector.',
      es: '"No obstante" = sin embargo. Conector concesivo formal.',
      fr: '"No obstante" = néanmoins. Connecteur concessif formel.',
      de: '„No obstante" = nichtsdestotrotz. Formeller konzessiver Konnektor.',
    },
  },
  {
    id: 'pl-c2-006',
    level: 'C2',
    topicType: 'perifrasis',
    sentence: 'Ya ___ escritas todas las cartas antes de la reunión.',
    options: ['tenía', 'llevaba', 'venía', 'andaba'],
    correctIndex: 0,
    explanation: {
      en: '"Tener + participio" emphasizes the completed result: all letters were already written.',
      es: '"Tener + participio" enfatiza el resultado: todas las cartas ya estaban escritas.',
      fr: '"Tener + participe" met l\'accent sur le résultat accompli.',
      de: '„Tener + Partizip" betont das abgeschlossene Ergebnis.',
    },
  },
  {
    id: 'pl-c2-007',
    level: 'C2',
    topicType: 'usos_de_se',
    sentence: 'Mi hijo ___ comió toda la tarta él solo.',
    options: ['se', 'le', 'la', 'lo'],
    correctIndex: 0,
    explanation: {
      en: 'Emphatic "se": intensifies the completeness of the action.',
      es: '"Se" enfático: intensifica la totalidad de la acción.',
      fr: '"Se" emphatique : intensifie la totalité de l\'action.',
      de: 'Emphatisches „se": verstärkt die Vollständigkeit der Handlung.',
    },
  },
  {
    id: 'pl-c2-008',
    level: 'C2',
    topicType: 'estilo_indirecto',
    sentence: 'El profesor dijo: "Estudiad más." → El profesor dijo que ___ más.',
    options: ['estudiáramos', 'estudiamos', 'estudiaríamos', 'estudiemos'],
    correctIndex: 0,
    explanation: {
      en: 'Reported imperative → subjuntivo imperfecto when reporting verb is past.',
      es: 'Imperativo indirecto → subjuntivo imperfecto cuando el verbo introductor es pasado.',
      fr: 'Impératif indirect → subjonctif imparfait quand le verbe introducteur est au passé.',
      de: 'Indirekter Imperativ → Subjuntivo Imperfekt, wenn das einleitende Verb im Vergangenheit steht.',
    },
  },
  {
    id: 'pl-c2-009',
    level: 'C2',
    topicType: 'condicionales_mixtas',
    sentence: 'Si fuera más organizado, no ___ perdido las llaves ayer.',
    options: ['habría', 'hubiera', 'habrá', 'ha'],
    correctIndex: 0,
    explanation: {
      en: 'Mixed conditional: present trait (subj. imperfect) + past result (conditional perfect).',
      es: 'Condicional mixto: rasgo presente (subj. imperfecto) + resultado pasado (condicional perfecto).',
      fr: 'Conditionnel mixte : trait présent (subj. imparfait) + résultat passé (conditionnel passé).',
      de: 'Gemischter Konditional: gegenwärtige Eigenschaft (Subj. Imperfekt) + vergangenes Ergebnis (Konditional Perfekt).',
    },
  },
];
