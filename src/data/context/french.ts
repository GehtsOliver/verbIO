import { ContextSentence } from '../../types';

export const frenchContextSentences: ContextSentence[] = [
  // ============================================================
  // CATEGORY: PAST (Passé composé, Imparfait, Plus-que-parfait)
  // ============================================================
  {
    id: 'fr-past-001',
    template: 'Hier, Marie {0} au marché et {1} des fruits frais.',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'passe_compose',
        correctForm: 'est allée',
        pronoun: 'elle',
        explanation: {
          en: 'Completed action yesterday → Passé composé',
          es: 'Acción completada ayer → Passé composé',
          fr: 'Action terminée hier → Passé composé',
          de: 'Abgeschlossene Handlung gestern → Passé composé',
        },
      },
      {
        infinitive: 'acheter',
        correctTense: 'passe_compose',
        correctForm: 'a acheté',
        pronoun: 'elle',
        explanation: {
          en: 'Sequential completed action → Passé composé',
          es: 'Acción secuencial completada → Passé composé',
          fr: 'Action séquentielle terminée → Passé composé',
          de: 'Aufeinanderfolgende abgeschlossene Handlung → Passé composé',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-002',
    template: 'Quand j\'étais enfant, je {0} tous les jours au parc.',
    gaps: [
      {
        infinitive: 'jouer',
        correctTense: 'imparfait',
        correctForm: 'jouais',
        pronoun: 'je',
        explanation: {
          en: 'Habitual past action ("every day as a child") → Imparfait',
          es: 'Acción habitual en el pasado ("todos los días de niño") → Imparfait',
          fr: 'Action habituelle au passé ("tous les jours enfant") → Imparfait',
          de: 'Gewohnheitsmäßige vergangene Handlung ("jeden Tag als Kind") → Imparfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-003',
    template: 'Quand nous sommes arrivés, ils {0} déjà le repas.',
    gaps: [
      {
        infinitive: 'préparer',
        correctTense: 'plus_que_parfait',
        correctForm: 'avaient déjà préparé',
        pronoun: 'ils',
        explanation: {
          en: 'Action completed before another past action ("already") → Plus-que-parfait',
          es: 'Acción completada antes de otra acción pasada ("ya") → Plus-que-parfait',
          fr: 'Action achevée avant une autre action passée ("déjà") → Plus-que-parfait',
          de: 'Handlung vor einer anderen vergangenen Handlung abgeschlossen ("bereits") → Plus-que-parfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-004',
    template: 'Pendant que Pierre {0} la télé, sa mère {1} le dîner.',
    gaps: [
      {
        infinitive: 'regarder',
        correctTense: 'imparfait',
        correctForm: 'regardait',
        pronoun: 'il',
        explanation: {
          en: 'Ongoing action in the past ("while...") → Imparfait',
          es: 'Acción en curso en el pasado ("mientras...") → Imparfait',
          fr: 'Action en cours au passé ("pendant que...") → Imparfait',
          de: 'Andauernde Handlung in der Vergangenheit ("während...") → Imparfait',
        },
      },
      {
        infinitive: 'préparer',
        correctTense: 'imparfait',
        correctForm: 'préparait',
        pronoun: 'elle',
        explanation: {
          en: 'Simultaneous ongoing action ("while...") → Imparfait',
          es: 'Acción simultánea en curso ("mientras...") → Imparfait',
          fr: 'Action simultanée en cours ("pendant que...") → Imparfait',
          de: 'Gleichzeitige andauernde Handlung ("während...") → Imparfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-005',
    template: 'La semaine dernière, nous {0} un excellent film au cinéma.',
    gaps: [
      {
        infinitive: 'voir',
        correctTense: 'passe_compose',
        correctForm: 'avons vu',
        pronoun: 'nous',
        explanation: {
          en: 'Completed action last week → Passé composé',
          es: 'Acción completada la semana pasada → Passé composé',
          fr: 'Action terminée la semaine dernière → Passé composé',
          de: 'Abgeschlossene Handlung letzte Woche → Passé composé',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-006',
    template: 'Il {0} beau ce jour-là, et les oiseaux {1}.',
    gaps: [
      {
        infinitive: 'faire',
        correctTense: 'imparfait',
        correctForm: 'faisait',
        pronoun: 'il',
        explanation: {
          en: 'Past description of weather → Imparfait',
          es: 'Descripción del tiempo en el pasado → Imparfait',
          fr: 'Description du temps au passé → Imparfait',
          de: 'Wetterbeschreibung in der Vergangenheit → Imparfait',
        },
      },
      {
        infinitive: 'chanter',
        correctTense: 'imparfait',
        correctForm: 'chantaient',
        pronoun: 'ils',
        explanation: {
          en: 'Ongoing state/description in the past → Imparfait',
          es: 'Estado/descripción continua en el pasado → Imparfait',
          fr: 'État/description en cours au passé → Imparfait',
          de: 'Andauernder Zustand/Beschreibung in der Vergangenheit → Imparfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-007',
    template: 'Elle ne pouvait pas entrer parce qu\'elle {0} ses clés.',
    gaps: [
      {
        infinitive: 'perdre',
        correctTense: 'plus_que_parfait',
        correctForm: 'avait perdu',
        pronoun: 'elle',
        explanation: {
          en: 'Action completed before another past situation → Plus-que-parfait',
          es: 'Acción completada antes de otra situación pasada → Plus-que-parfait',
          fr: 'Action accomplie avant une autre situation passée → Plus-que-parfait',
          de: 'Handlung vor einer anderen vergangenen Situation abgeschlossen → Plus-que-parfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-008',
    template: 'Samedi dernier, tu {0} à la fête et tu {1} jusqu\'à minuit.',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'passe_compose',
        correctForm: 'es allé',
        pronoun: 'tu',
        explanation: {
          en: 'Completed action last Saturday → Passé composé',
          es: 'Acción completada el sábado pasado → Passé composé',
          fr: 'Action terminée samedi dernier → Passé composé',
          de: 'Abgeschlossene Handlung letzten Samstag → Passé composé',
        },
      },
      {
        infinitive: 'danser',
        correctTense: 'passe_compose',
        correctForm: 'as dansé',
        pronoun: 'tu',
        explanation: {
          en: 'Sequential completed action → Passé composé',
          es: 'Acción secuencial completada → Passé composé',
          fr: 'Action séquentielle terminée → Passé composé',
          de: 'Aufeinanderfolgende abgeschlossene Handlung → Passé composé',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-009',
    template: 'Tous les étés, ma famille {0} en Bretagne et nous {1} à la plage.',
    gaps: [
      {
        infinitive: 'partir',
        correctTense: 'imparfait',
        correctForm: 'partait',
        pronoun: 'elle',
        explanation: {
          en: 'Habitual past action ("every summer") → Imparfait',
          es: 'Acción habitual en el pasado ("todos los veranos") → Imparfait',
          fr: 'Action habituelle au passé ("tous les étés") → Imparfait',
          de: 'Gewohnheitsmäßige vergangene Handlung ("jeden Sommer") → Imparfait',
        },
      },
      {
        infinitive: 'aller',
        correctTense: 'imparfait',
        correctForm: 'allions',
        pronoun: 'nous',
        explanation: {
          en: 'Habitual past action ("every summer") → Imparfait',
          es: 'Acción habitual en el pasado ("todos los veranos") → Imparfait',
          fr: 'Action habituelle au passé ("tous les étés") → Imparfait',
          de: 'Gewohnheitsmäßige vergangene Handlung ("jeden Sommer") → Imparfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-010',
    template: 'Quand il est rentré, elle {0} déjà et les enfants {1}.',
    gaps: [
      {
        infinitive: 'partir',
        correctTense: 'plus_que_parfait',
        correctForm: 'était déjà partie',
        pronoun: 'elle',
        explanation: {
          en: 'Action completed before he came home ("already left") → Plus-que-parfait',
          es: 'Acción completada antes de que él volviera ("ya había salido") → Plus-que-parfait',
          fr: 'Action achevée avant son retour ("déjà partie") → Plus-que-parfait',
          de: 'Handlung vor seiner Rückkehr abgeschlossen ("bereits gegangen") → Plus-que-parfait',
        },
      },
      {
        infinitive: 'dormir',
        correctTense: 'imparfait',
        correctForm: 'dormaient',
        pronoun: 'ils',
        explanation: {
          en: 'Ongoing state when he arrived → Imparfait',
          es: 'Estado en curso cuando él llegó → Imparfait',
          fr: 'État en cours à son arrivée → Imparfait',
          de: 'Andauernder Zustand bei seiner Ankunft → Imparfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-011',
    template: 'Ce matin, je {0} mon café, puis je {1} au travail.',
    gaps: [
      {
        infinitive: 'boire',
        correctTense: 'passe_compose',
        correctForm: 'ai bu',
        pronoun: 'je',
        explanation: {
          en: 'Completed action this morning → Passé composé',
          es: 'Acción completada esta mañana → Passé composé',
          fr: 'Action terminée ce matin → Passé composé',
          de: 'Abgeschlossene Handlung heute Morgen → Passé composé',
        },
      },
      {
        infinitive: 'partir',
        correctTense: 'passe_compose',
        correctForm: 'suis parti',
        pronoun: 'je',
        explanation: {
          en: 'Sequential completed action → Passé composé',
          es: 'Acción secuencial completada → Passé composé',
          fr: 'Action séquentielle terminée → Passé composé',
          de: 'Aufeinanderfolgende abgeschlossene Handlung → Passé composé',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-012',
    template: 'Ils ne {0} pas venir parce qu\'ils {1} pas reçu l\'invitation.',
    gaps: [
      {
        infinitive: 'pouvoir',
        correctTense: 'imparfait',
        correctForm: 'pouvaient',
        pronoun: 'ils',
        explanation: {
          en: 'Ongoing state in the past (inability) → Imparfait',
          es: 'Estado continuo en el pasado (incapacidad) → Imparfait',
          fr: 'État en cours au passé (incapacité) → Imparfait',
          de: 'Andauernder Zustand in der Vergangenheit (Unfähigkeit) → Imparfait',
        },
      },
      {
        infinitive: 'avoir',
        correctTense: 'plus_que_parfait',
        correctForm: 'avaient',
        pronoun: 'ils',
        explanation: {
          en: 'Action (not receiving) happened before the inability → Plus-que-parfait',
          es: 'La acción (no recibir) ocurrió antes de la incapacidad → Plus-que-parfait',
          fr: 'L\'action (ne pas recevoir) s\'est produite avant l\'incapacité → Plus-que-parfait',
          de: 'Die Handlung (nicht erhalten) geschah vor der Unfähigkeit → Plus-que-parfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },

  {
    id: 'fr-past-013',
    template: 'Avant de partir, elle {0} toutes les fenêtres.',
    gaps: [
      {
        infinitive: 'fermer',
        correctTense: 'plus_que_parfait',
        correctForm: 'avait fermé',
        pronoun: 'elle',
        explanation: {
          en: 'Action completed before departure → Plus-que-parfait',
          es: 'Acción completada antes de la partida → Plus-que-parfait',
          fr: 'Action accomplie avant le départ → Plus-que-parfait',
          de: 'Handlung vor der Abreise abgeschlossen → Plus-que-parfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-014',
    template: 'Hier soir, vous {0} au restaurant et vous {1} du poisson.',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'passe_compose',
        correctForm: 'êtes allés',
        pronoun: 'vous',
        explanation: {
          en: 'Completed action last evening → Passé composé',
          es: 'Acción completada ayer por la noche → Passé composé',
          fr: 'Action terminée hier soir → Passé composé',
          de: 'Abgeschlossene Handlung gestern Abend → Passé composé',
        },
      },
      {
        infinitive: 'manger',
        correctTense: 'passe_compose',
        correctForm: 'avez mangé',
        pronoun: 'vous',
        explanation: {
          en: 'Sequential completed action → Passé composé',
          es: 'Acción secuencial completada → Passé composé',
          fr: 'Action séquentielle terminée → Passé composé',
          de: 'Aufeinanderfolgende abgeschlossene Handlung → Passé composé',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-015',
    template: 'Quand j\'étais petit, je {0} de devenir astronaute.',
    gaps: [
      {
        infinitive: 'rêver',
        correctTense: 'imparfait',
        correctForm: 'rêvais',
        pronoun: 'je',
        explanation: {
          en: 'Habitual state in the past ("when I was little") → Imparfait',
          es: 'Estado habitual en el pasado ("cuando era pequeño") → Imparfait',
          fr: 'État habituel au passé ("quand j\'étais petit") → Imparfait',
          de: 'Gewohnheitsmäßiger Zustand in der Vergangenheit ("als ich klein war") → Imparfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-016',
    template: 'Les enfants {0} dans la cour quand la cloche {1}.',
    gaps: [
      {
        infinitive: 'jouer',
        correctTense: 'imparfait',
        correctForm: 'jouaient',
        pronoun: 'ils',
        explanation: {
          en: 'Ongoing action interrupted by another event → Imparfait',
          es: 'Acción en curso interrumpida por otro evento → Imparfait',
          fr: 'Action en cours interrompue par un autre événement → Imparfait',
          de: 'Andauernde Handlung, die durch ein anderes Ereignis unterbrochen wird → Imparfait',
        },
      },
      {
        infinitive: 'sonner',
        correctTense: 'passe_compose',
        correctForm: 'a sonné',
        pronoun: 'elle',
        explanation: {
          en: 'Sudden interrupting action → Passé composé',
          es: 'Acción repentina que interrumpe → Passé composé',
          fr: 'Action soudaine qui interrompt → Passé composé',
          de: 'Plötzliche unterbrechende Handlung → Passé composé',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-017',
    template: 'Nous {0} déjà le dessert quand les invités {1}.',
    gaps: [
      {
        infinitive: 'finir',
        correctTense: 'plus_que_parfait',
        correctForm: 'avions déjà fini',
        pronoun: 'nous',
        explanation: {
          en: 'Action completed before another past event ("already") → Plus-que-parfait',
          es: 'Acción completada antes de otro evento pasado ("ya") → Plus-que-parfait',
          fr: 'Action achevée avant un autre événement passé ("déjà") → Plus-que-parfait',
          de: 'Handlung vor einem anderen vergangenen Ereignis abgeschlossen ("bereits") → Plus-que-parfait',
        },
      },
      {
        infinitive: 'arriver',
        correctTense: 'passe_compose',
        correctForm: 'sont arrivés',
        pronoun: 'ils',
        explanation: {
          en: 'Completed action in the past → Passé composé',
          es: 'Acción completada en el pasado → Passé composé',
          fr: 'Action terminée au passé → Passé composé',
          de: 'Abgeschlossene Handlung in der Vergangenheit → Passé composé',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-018',
    template: 'À cette époque, tu {0} beaucoup de sport et tu {1} en forme.',
    gaps: [
      {
        infinitive: 'faire',
        correctTense: 'imparfait',
        correctForm: 'faisais',
        pronoun: 'tu',
        explanation: {
          en: 'Habitual action in the past ("at that time") → Imparfait',
          es: 'Acción habitual en el pasado ("en aquella época") → Imparfait',
          fr: 'Action habituelle au passé ("à cette époque") → Imparfait',
          de: 'Gewohnheitsmäßige Handlung in der Vergangenheit ("zu jener Zeit") → Imparfait',
        },
      },
      {
        infinitive: 'être',
        correctTense: 'imparfait',
        correctForm: 'étais',
        pronoun: 'tu',
        explanation: {
          en: 'Past description of a state → Imparfait',
          es: 'Descripción de un estado en el pasado → Imparfait',
          fr: 'Description d\'un état au passé → Imparfait',
          de: 'Beschreibung eines Zustands in der Vergangenheit → Imparfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-019',
    template: 'L\'année dernière, elles {0} leur diplôme avec mention.',
    gaps: [
      {
        infinitive: 'obtenir',
        correctTense: 'passe_compose',
        correctForm: 'ont obtenu',
        pronoun: 'elles',
        explanation: {
          en: 'Completed action last year → Passé composé',
          es: 'Acción completada el año pasado → Passé composé',
          fr: 'Action terminée l\'année dernière → Passé composé',
          de: 'Abgeschlossene Handlung letztes Jahr → Passé composé',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-020',
    template: 'Il {0} depuis deux heures quand l\'orage {1}.',
    gaps: [
      {
        infinitive: 'pleuvoir',
        correctTense: 'imparfait',
        correctForm: 'pleuvait',
        pronoun: 'il',
        explanation: {
          en: 'Ongoing weather condition in the past → Imparfait',
          es: 'Condición meteorológica en curso en el pasado → Imparfait',
          fr: 'Condition météo en cours au passé → Imparfait',
          de: 'Andauernde Wetterlage in der Vergangenheit → Imparfait',
        },
      },
      {
        infinitive: 'éclater',
        correctTense: 'passe_compose',
        correctForm: 'a éclaté',
        pronoun: 'il',
        explanation: {
          en: 'Sudden event interrupting an ongoing situation → Passé composé',
          es: 'Evento repentino que interrumpe una situación en curso → Passé composé',
          fr: 'Événement soudain interrompant une situation en cours → Passé composé',
          de: 'Plötzliches Ereignis, das eine andauernde Situation unterbricht → Passé composé',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-021',
    template: 'Nous ne savions pas qu\'il {0} de pays.',
    gaps: [
      {
        infinitive: 'changer',
        correctTense: 'plus_que_parfait',
        correctForm: 'avait changé',
        pronoun: 'il',
        explanation: {
          en: 'Action completed before another past situation → Plus-que-parfait',
          es: 'Acción completada antes de otra situación pasada → Plus-que-parfait',
          fr: 'Action accomplie avant une autre situation passée → Plus-que-parfait',
          de: 'Handlung vor einer anderen vergangenen Situation abgeschlossen → Plus-que-parfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-022',
    template: 'Ce jour-là, je {0} une lettre importante et je la {1} immédiatement.',
    gaps: [
      {
        infinitive: 'recevoir',
        correctTense: 'passe_compose',
        correctForm: 'ai reçu',
        pronoun: 'je',
        explanation: {
          en: 'Completed action on a specific day → Passé composé',
          es: 'Acción completada en un día específico → Passé composé',
          fr: 'Action terminée ce jour-là → Passé composé',
          de: 'Abgeschlossene Handlung an einem bestimmten Tag → Passé composé',
        },
      },
      {
        infinitive: 'lire',
        correctTense: 'passe_compose',
        correctForm: 'ai lue',
        pronoun: 'je',
        explanation: {
          en: 'Sequential completed action → Passé composé',
          es: 'Acción secuencial completada → Passé composé',
          fr: 'Action séquentielle terminée → Passé composé',
          de: 'Aufeinanderfolgende abgeschlossene Handlung → Passé composé',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-023',
    template: 'Ma grand-mère {0} toujours des histoires le soir.',
    gaps: [
      {
        infinitive: 'raconter',
        correctTense: 'imparfait',
        correctForm: 'racontait',
        pronoun: 'elle',
        explanation: {
          en: 'Habitual past action ("always") → Imparfait',
          es: 'Acción habitual en el pasado ("siempre") → Imparfait',
          fr: 'Action habituelle au passé ("toujours") → Imparfait',
          de: 'Gewohnheitsmäßige vergangene Handlung ("immer") → Imparfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-024',
    template: 'Ils {0} en retard parce qu\'ils {1} le mauvais chemin.',
    gaps: [
      {
        infinitive: 'arriver',
        correctTense: 'passe_compose',
        correctForm: 'sont arrivés',
        pronoun: 'ils',
        explanation: {
          en: 'Completed action → Passé composé',
          es: 'Acción completada → Passé composé',
          fr: 'Action terminée → Passé composé',
          de: 'Abgeschlossene Handlung → Passé composé',
        },
      },
      {
        infinitive: 'prendre',
        correctTense: 'plus_que_parfait',
        correctForm: 'avaient pris',
        pronoun: 'ils',
        explanation: {
          en: 'Action that happened before the arrival (cause) → Plus-que-parfait',
          es: 'Acción que ocurrió antes de la llegada (causa) → Plus-que-parfait',
          fr: 'Action survenue avant l\'arrivée (cause) → Plus-que-parfait',
          de: 'Handlung, die vor der Ankunft geschah (Ursache) → Plus-que-parfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-025',
    template: 'Quand nous étions jeunes, nous {0} au bord de la mer.',
    gaps: [
      {
        infinitive: 'vivre',
        correctTense: 'imparfait',
        correctForm: 'vivions',
        pronoun: 'nous',
        explanation: {
          en: 'Past state/situation ("when we were young") → Imparfait',
          es: 'Estado/situación en el pasado ("cuando éramos jóvenes") → Imparfait',
          fr: 'État/situation au passé ("quand nous étions jeunes") → Imparfait',
          de: 'Zustand/Situation in der Vergangenheit ("als wir jung waren") → Imparfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-026',
    template: 'Dimanche dernier, elle {0} un marathon en trois heures.',
    gaps: [
      {
        infinitive: 'courir',
        correctTense: 'passe_compose',
        correctForm: 'a couru',
        pronoun: 'elle',
        explanation: {
          en: 'Completed action last Sunday → Passé composé',
          es: 'Acción completada el domingo pasado → Passé composé',
          fr: 'Action terminée dimanche dernier → Passé composé',
          de: 'Abgeschlossene Handlung letzten Sonntag → Passé composé',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-027',
    template: 'Il {0} déjà quand je {1} de la maison.',
    gaps: [
      {
        infinitive: 'neiger',
        correctTense: 'imparfait',
        correctForm: 'neigeait',
        pronoun: 'il',
        explanation: {
          en: 'Ongoing weather condition when another action occurred → Imparfait',
          es: 'Condición meteorológica en curso cuando ocurrió otra acción → Imparfait',
          fr: 'Condition météo en cours quand une autre action s\'est produite → Imparfait',
          de: 'Andauernde Wetterlage, als eine andere Handlung stattfand → Imparfait',
        },
      },
      {
        infinitive: 'sortir',
        correctTense: 'passe_compose',
        correctForm: 'suis sorti',
        pronoun: 'je',
        explanation: {
          en: 'Completed action at a specific moment → Passé composé',
          es: 'Acción completada en un momento específico → Passé composé',
          fr: 'Action terminée à un moment précis → Passé composé',
          de: 'Abgeschlossene Handlung zu einem bestimmten Zeitpunkt → Passé composé',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-028',
    template: 'Tu ne m\'avais pas dit que tu {0} de travail.',
    gaps: [
      {
        infinitive: 'changer',
        correctTense: 'plus_que_parfait',
        correctForm: 'avais changé',
        pronoun: 'tu',
        explanation: {
          en: 'Action completed before another past event → Plus-que-parfait',
          es: 'Acción completada antes de otro evento pasado → Plus-que-parfait',
          fr: 'Action accomplie avant un autre événement passé → Plus-que-parfait',
          de: 'Handlung vor einem anderen vergangenen Ereignis abgeschlossen → Plus-que-parfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-029',
    template: 'Autrefois, les gens {0} des lettres au lieu d\'envoyer des messages.',
    gaps: [
      {
        infinitive: 'écrire',
        correctTense: 'imparfait',
        correctForm: 'écrivaient',
        pronoun: 'ils',
        explanation: {
          en: 'Habitual action in the distant past ("in the old days") → Imparfait',
          es: 'Acción habitual en el pasado lejano ("antiguamente") → Imparfait',
          fr: 'Action habituelle dans le passé lointain ("autrefois") → Imparfait',
          de: 'Gewohnheitsmäßige Handlung in der fernen Vergangenheit ("früher") → Imparfait',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },
  {
    id: 'fr-past-030',
    template: 'Après qu\'il {0} la porte, il {1} qu\'il avait oublié ses clés.',
    gaps: [
      {
        infinitive: 'fermer',
        correctTense: 'passe_compose',
        correctForm: 'a fermé',
        pronoun: 'il',
        explanation: {
          en: 'Completed action → Passé composé',
          es: 'Acción completada → Passé composé',
          fr: 'Action terminée → Passé composé',
          de: 'Abgeschlossene Handlung → Passé composé',
        },
      },
      {
        infinitive: 'se rendre compte',
        correctTense: 'passe_compose',
        correctForm: 's\'est rendu compte',
        pronoun: 'il',
        explanation: {
          en: 'Sequential completed action → Passé composé',
          es: 'Acción secuencial completada → Passé composé',
          fr: 'Action séquentielle terminée → Passé composé',
          de: 'Aufeinanderfolgende abgeschlossene Handlung → Passé composé',
        },
      },
    ],
    category: 'past',
    language: 'fr',
  },

  // ============================================================
  // CATEGORY: PRESENT (Présent, Futur proche)
  // ============================================================
  {
    id: 'fr-present-001',
    template: 'Tous les matins, elle {0} un café et {1} le journal.',
    gaps: [
      {
        infinitive: 'prendre',
        correctTense: 'present',
        correctForm: 'prend',
        pronoun: 'elle',
        explanation: {
          en: 'Habitual action ("every morning") → Présent',
          es: 'Acción habitual ("todas las mañanas") → Présent',
          fr: 'Action habituelle ("tous les matins") → Présent',
          de: 'Gewohnheitsmäßige Handlung ("jeden Morgen") → Présent',
        },
      },
      {
        infinitive: 'lire',
        correctTense: 'present',
        correctForm: 'lit',
        pronoun: 'elle',
        explanation: {
          en: 'Habitual action ("every morning") → Présent',
          es: 'Acción habitual ("todas las mañanas") → Présent',
          fr: 'Action habituelle ("tous les matins") → Présent',
          de: 'Gewohnheitsmäßige Handlung ("jeden Morgen") → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-002',
    template: 'Dépêche-toi, le train {0} dans cinq minutes !',
    gaps: [
      {
        infinitive: 'partir',
        correctTense: 'present',
        correctForm: 'part',
        pronoun: 'il',
        explanation: {
          en: 'Scheduled near-future event expressed with Présent',
          es: 'Evento futuro programado expresado con Présent',
          fr: 'Événement futur programmé exprimé au Présent',
          de: 'Geplantes nahes Ereignis im Présent ausgedrückt',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-003',
    template: 'Attention, il {0} tomber ! Quelqu\'un {0} l\'aider.',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'futur_proche',
        correctForm: 'va',
        pronoun: 'il',
        explanation: {
          en: 'Imminent action ("about to fall") → Futur proche',
          es: 'Acción inminente ("a punto de caer") → Futur proche',
          fr: 'Action imminente ("va tomber") → Futur proche',
          de: 'Unmittelbar bevorstehende Handlung ("kurz davor zu fallen") → Futur proche',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-004',
    template: 'La Terre {0} autour du Soleil.',
    gaps: [
      {
        infinitive: 'tourner',
        correctTense: 'present',
        correctForm: 'tourne',
        pronoun: 'elle',
        explanation: {
          en: 'General truth / scientific fact → Présent',
          es: 'Verdad general / hecho científico → Présent',
          fr: 'Vérité générale / fait scientifique → Présent',
          de: 'Allgemeine Wahrheit / wissenschaftliche Tatsache → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-005',
    template: 'Nous {0} le français depuis trois ans.',
    gaps: [
      {
        infinitive: 'étudier',
        correctTense: 'present',
        correctForm: 'étudions',
        pronoun: 'nous',
        explanation: {
          en: 'Action that started in the past and continues now ("since") → Présent',
          es: 'Acción que empezó en el pasado y continúa ahora ("desde hace") → Présent',
          fr: 'Action commencée dans le passé et qui continue ("depuis") → Présent',
          de: 'Handlung, die in der Vergangenheit begann und jetzt andauert ("seit") → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-006',
    template: 'Regarde les nuages ! Il {0} pleuvoir bientôt.',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'futur_proche',
        correctForm: 'va',
        pronoun: 'il',
        explanation: {
          en: 'Imminent event based on evidence ("Look at the clouds!") → Futur proche',
          es: 'Evento inminente basado en evidencia ("¡Mira las nubes!") → Futur proche',
          fr: 'Événement imminent basé sur des indices ("Regarde les nuages !") → Futur proche',
          de: 'Bevorstehendes Ereignis auf Basis von Anzeichen ("Schau die Wolken!") → Futur proche',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-007',
    template: 'En ce moment, les enfants {0} dans le jardin et le chien {1} avec eux.',
    gaps: [
      {
        infinitive: 'jouer',
        correctTense: 'present',
        correctForm: 'jouent',
        pronoun: 'ils',
        explanation: {
          en: 'Action happening right now ("at this moment") → Présent',
          es: 'Acción que ocurre ahora mismo ("en este momento") → Présent',
          fr: 'Action en cours maintenant ("en ce moment") → Présent',
          de: 'Gerade stattfindende Handlung ("in diesem Moment") → Présent',
        },
      },
      {
        infinitive: 'courir',
        correctTense: 'present',
        correctForm: 'court',
        pronoun: 'il',
        explanation: {
          en: 'Action happening right now ("at this moment") → Présent',
          es: 'Acción que ocurre ahora mismo ("en este momento") → Présent',
          fr: 'Action en cours maintenant ("en ce moment") → Présent',
          de: 'Gerade stattfindende Handlung ("in diesem Moment") → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-008',
    template: 'Tu {0} trop vite, fais attention sur la route !',
    gaps: [
      {
        infinitive: 'conduire',
        correctTense: 'present',
        correctForm: 'conduis',
        pronoun: 'tu',
        explanation: {
          en: 'Current action being observed → Présent',
          es: 'Acción actual observada → Présent',
          fr: 'Action en cours observée → Présent',
          de: 'Aktuell beobachtete Handlung → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-009',
    template: 'Ne bouge pas, je {0} te chercher à la gare.',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'futur_proche',
        correctForm: 'vais',
        pronoun: 'je',
        explanation: {
          en: 'Imminent planned action ("I\'m going to pick you up") → Futur proche',
          es: 'Acción inminente planificada ("voy a recogerte") → Futur proche',
          fr: 'Action imminente planifiée ("je vais te chercher") → Futur proche',
          de: 'Unmittelbar geplante Handlung ("ich hole dich ab") → Futur proche',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-010',
    template: 'Mon frère {0} médecin, il {1} à l\'hôpital.',
    gaps: [
      {
        infinitive: 'être',
        correctTense: 'present',
        correctForm: 'est',
        pronoun: 'il',
        explanation: {
          en: 'Current permanent state → Présent',
          es: 'Estado permanente actual → Présent',
          fr: 'État permanent actuel → Présent',
          de: 'Aktueller dauerhafter Zustand → Présent',
        },
      },
      {
        infinitive: 'travailler',
        correctTense: 'present',
        correctForm: 'travaille',
        pronoun: 'il',
        explanation: {
          en: 'Current general fact about occupation → Présent',
          es: 'Hecho general actual sobre ocupación → Présent',
          fr: 'Fait général actuel sur le métier → Présent',
          de: 'Aktuelle allgemeine Tatsache über den Beruf → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-011',
    template: 'Prépare-toi, nous {0} partir dans dix minutes.',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'futur_proche',
        correctForm: 'allons',
        pronoun: 'nous',
        explanation: {
          en: 'Imminent departure ("in ten minutes") → Futur proche',
          es: 'Salida inminente ("en diez minutos") → Futur proche',
          fr: 'Départ imminent ("dans dix minutes") → Futur proche',
          de: 'Bevorstehende Abfahrt ("in zehn Minuten") → Futur proche',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },

  {
    id: 'fr-present-012',
    template: 'Vous {0} trois langues couramment.',
    gaps: [
      {
        infinitive: 'parler',
        correctTense: 'present',
        correctForm: 'parlez',
        pronoun: 'vous',
        explanation: {
          en: 'General fact about abilities → Présent',
          es: 'Hecho general sobre habilidades → Présent',
          fr: 'Fait général sur les capacités → Présent',
          de: 'Allgemeine Tatsache über Fähigkeiten → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-013',
    template: 'Chaque dimanche, ils {0} au marché et {1} des produits frais.',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'present',
        correctForm: 'vont',
        pronoun: 'ils',
        explanation: {
          en: 'Habitual action ("every Sunday") → Présent',
          es: 'Acción habitual ("cada domingo") → Présent',
          fr: 'Action habituelle ("chaque dimanche") → Présent',
          de: 'Gewohnheitsmäßige Handlung ("jeden Sonntag") → Présent',
        },
      },
      {
        infinitive: 'acheter',
        correctTense: 'present',
        correctForm: 'achètent',
        pronoun: 'ils',
        explanation: {
          en: 'Habitual action ("every Sunday") → Présent',
          es: 'Acción habitual ("cada domingo") → Présent',
          fr: 'Action habituelle ("chaque dimanche") → Présent',
          de: 'Gewohnheitsmäßige Handlung ("jeden Sonntag") → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-014',
    template: 'Je {0} que ce restaurant est excellent.',
    gaps: [
      {
        infinitive: 'croire',
        correctTense: 'present',
        correctForm: 'crois',
        pronoun: 'je',
        explanation: {
          en: 'Current opinion/belief → Présent',
          es: 'Opinión/creencia actual → Présent',
          fr: 'Opinion/croyance actuelle → Présent',
          de: 'Aktuelle Meinung/Überzeugung → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-015',
    template: 'Elle {0} le piano depuis l\'âge de six ans.',
    gaps: [
      {
        infinitive: 'jouer',
        correctTense: 'present',
        correctForm: 'joue',
        pronoun: 'elle',
        explanation: {
          en: 'Action that started in the past and continues now ("since") → Présent',
          es: 'Acción que empezó en el pasado y continúa ahora ("desde") → Présent',
          fr: 'Action commencée dans le passé et qui continue ("depuis") → Présent',
          de: 'Handlung, die in der Vergangenheit begann und jetzt andauert ("seit") → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-016',
    template: 'Fais attention, tu {0} te brûler avec cette casserole !',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'futur_proche',
        correctForm: 'vas',
        pronoun: 'tu',
        explanation: {
          en: 'Imminent danger ("you\'re going to burn yourself") → Futur proche',
          es: 'Peligro inminente ("vas a quemarte") → Futur proche',
          fr: 'Danger imminent ("tu vas te brûler") → Futur proche',
          de: 'Unmittelbare Gefahr ("du wirst dich verbrennen") → Futur proche',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-017',
    template: 'Nous {0} toujours les informations à vingt heures.',
    gaps: [
      {
        infinitive: 'regarder',
        correctTense: 'present',
        correctForm: 'regardons',
        pronoun: 'nous',
        explanation: {
          en: 'Habitual action ("always at 8 PM") → Présent',
          es: 'Acción habitual ("siempre a las 20h") → Présent',
          fr: 'Action habituelle ("toujours à 20h") → Présent',
          de: 'Gewohnheitsmäßige Handlung ("immer um 20 Uhr") → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-018',
    template: 'L\'eau {0} à cent degrés Celsius.',
    gaps: [
      {
        infinitive: 'bouillir',
        correctTense: 'present',
        correctForm: 'bout',
        pronoun: 'elle',
        explanation: {
          en: 'Scientific fact / general truth → Présent',
          es: 'Hecho científico / verdad general → Présent',
          fr: 'Fait scientifique / vérité générale → Présent',
          de: 'Wissenschaftliche Tatsache / allgemeine Wahrheit → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-019',
    template: 'Ce soir, nous {0} manger chez des amis.',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'futur_proche',
        correctForm: 'allons',
        pronoun: 'nous',
        explanation: {
          en: 'Planned action for tonight → Futur proche',
          es: 'Acción planificada para esta noche → Futur proche',
          fr: 'Action prévue pour ce soir → Futur proche',
          de: 'Geplante Handlung für heute Abend → Futur proche',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-020',
    template: 'Tu {0} cette chanson ? C\'est mon groupe préféré.',
    gaps: [
      {
        infinitive: 'connaître',
        correctTense: 'present',
        correctForm: 'connais',
        pronoun: 'tu',
        explanation: {
          en: 'Current knowledge/familiarity → Présent',
          es: 'Conocimiento/familiaridad actual → Présent',
          fr: 'Connaissance/familiarité actuelle → Présent',
          de: 'Aktuelles Wissen/Bekanntheit → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-021',
    template: 'Elles {0} à Lyon depuis cinq ans et elles {1} leur vie là-bas.',
    gaps: [
      {
        infinitive: 'habiter',
        correctTense: 'present',
        correctForm: 'habitent',
        pronoun: 'elles',
        explanation: {
          en: 'Action that started in the past and continues ("since five years") → Présent',
          es: 'Acción que empezó en el pasado y continúa ("desde hace cinco años") → Présent',
          fr: 'Action commencée dans le passé et qui continue ("depuis cinq ans") → Présent',
          de: 'Handlung, die in der Vergangenheit begann und andauert ("seit fünf Jahren") → Présent',
        },
      },
      {
        infinitive: 'adorer',
        correctTense: 'present',
        correctForm: 'adorent',
        pronoun: 'elles',
        explanation: {
          en: 'Current feeling/state → Présent',
          es: 'Sentimiento/estado actual → Présent',
          fr: 'Sentiment/état actuel → Présent',
          de: 'Aktuelles Gefühl/Zustand → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-022',
    template: 'Qui {0} la vaisselle ce soir ? C\'est ton tour !',
    gaps: [
      {
        infinitive: 'faire',
        correctTense: 'present',
        correctForm: 'fait',
        pronoun: 'il',
        explanation: {
          en: 'Question about a current/routine responsibility → Présent',
          es: 'Pregunta sobre una responsabilidad actual/rutinaria → Présent',
          fr: 'Question sur une responsabilité actuelle/routinière → Présent',
          de: 'Frage über eine aktuelle/routinemäßige Verantwortung → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-023',
    template: 'Il {0} toujours du retard au travail, ça {1} son patron.',
    gaps: [
      {
        infinitive: 'avoir',
        correctTense: 'present',
        correctForm: 'a',
        pronoun: 'il',
        explanation: {
          en: 'Habitual action ("always") → Présent',
          es: 'Acción habitual ("siempre") → Présent',
          fr: 'Action habituelle ("toujours") → Présent',
          de: 'Gewohnheitsmäßige Handlung ("immer") → Présent',
        },
      },
      {
        infinitive: 'énerver',
        correctTense: 'present',
        correctForm: 'énerve',
        pronoun: 'il',
        explanation: {
          en: 'Resulting current state → Présent',
          es: 'Estado actual resultante → Présent',
          fr: 'État actuel résultant → Présent',
          de: 'Daraus resultierender aktueller Zustand → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-024',
    template: 'Les oiseaux {0} vers le sud chaque automne.',
    gaps: [
      {
        infinitive: 'migrer',
        correctTense: 'present',
        correctForm: 'migrent',
        pronoun: 'ils',
        explanation: {
          en: 'General truth / recurring natural phenomenon → Présent',
          es: 'Verdad general / fenómeno natural recurrente → Présent',
          fr: 'Vérité générale / phénomène naturel récurrent → Présent',
          de: 'Allgemeine Wahrheit / wiederkehrendes Naturphänomen → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-025',
    template: 'Vous {0} venir me voir ce week-end ?',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'futur_proche',
        correctForm: 'allez',
        pronoun: 'vous',
        explanation: {
          en: 'Question about an imminent plan → Futur proche',
          es: 'Pregunta sobre un plan inminente → Futur proche',
          fr: 'Question sur un projet imminent → Futur proche',
          de: 'Frage über einen bevorstehenden Plan → Futur proche',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-026',
    template: 'Je ne {0} pas pourquoi il est en colère.',
    gaps: [
      {
        infinitive: 'comprendre',
        correctTense: 'present',
        correctForm: 'comprends',
        pronoun: 'je',
        explanation: {
          en: 'Current mental state → Présent',
          es: 'Estado mental actual → Présent',
          fr: 'État mental actuel → Présent',
          de: 'Aktueller geistiger Zustand → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-027',
    template: 'Ce magasin {0} à neuf heures et {1} à dix-neuf heures.',
    gaps: [
      {
        infinitive: 'ouvrir',
        correctTense: 'present',
        correctForm: 'ouvre',
        pronoun: 'il',
        explanation: {
          en: 'Regular schedule → Présent',
          es: 'Horario regular → Présent',
          fr: 'Horaire régulier → Présent',
          de: 'Regelmäßiger Zeitplan → Présent',
        },
      },
      {
        infinitive: 'fermer',
        correctTense: 'present',
        correctForm: 'ferme',
        pronoun: 'il',
        explanation: {
          en: 'Regular schedule → Présent',
          es: 'Horario regular → Présent',
          fr: 'Horaire régulier → Présent',
          de: 'Regelmäßiger Zeitplan → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-028',
    template: 'Ils {0} déménager le mois prochain.',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'futur_proche',
        correctForm: 'vont',
        pronoun: 'ils',
        explanation: {
          en: 'Planned near-future action → Futur proche',
          es: 'Acción planificada en un futuro próximo → Futur proche',
          fr: 'Action planifiée dans un futur proche → Futur proche',
          de: 'Geplante Handlung in naher Zukunft → Futur proche',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-029',
    template: 'Tu {0} beaucoup de café ? Ce n\'est pas bon pour la santé.',
    gaps: [
      {
        infinitive: 'boire',
        correctTense: 'present',
        correctForm: 'bois',
        pronoun: 'tu',
        explanation: {
          en: 'Habitual action (general question) → Présent',
          es: 'Acción habitual (pregunta general) → Présent',
          fr: 'Action habituelle (question générale) → Présent',
          de: 'Gewohnheitsmäßige Handlung (allgemeine Frage) → Présent',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },
  {
    id: 'fr-present-030',
    template: 'Elle {0} ses études l\'année prochaine, elle {1} bientôt commencer à travailler.',
    gaps: [
      {
        infinitive: 'finir',
        correctTense: 'present',
        correctForm: 'finit',
        pronoun: 'elle',
        explanation: {
          en: 'Scheduled future event expressed with Présent',
          es: 'Evento futuro programado expresado con Présent',
          fr: 'Événement futur programmé exprimé au Présent',
          de: 'Geplantes zukünftiges Ereignis im Présent ausgedrückt',
        },
      },
      {
        infinitive: 'aller',
        correctTense: 'futur_proche',
        correctForm: 'va',
        pronoun: 'elle',
        explanation: {
          en: 'Near-future consequence → Futur proche',
          es: 'Consecuencia en un futuro próximo → Futur proche',
          fr: 'Conséquence dans un futur proche → Futur proche',
          de: 'Konsequenz in naher Zukunft → Futur proche',
        },
      },
    ],
    category: 'present',
    language: 'fr',
  },

  // ============================================================
  // CATEGORY: FUTURE (Futur simple, Futur antérieur)
  // ============================================================
  {
    id: 'fr-future-001',
    template: 'Demain, nous {0} à Paris pour le week-end.',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'futur_simple',
        correctForm: 'irons',
        pronoun: 'nous',
        explanation: {
          en: 'Future plan ("tomorrow") → Futur simple',
          es: 'Plan futuro ("mañana") → Futur simple',
          fr: 'Projet futur ("demain") → Futur simple',
          de: 'Zukunftsplan ("morgen") → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-002',
    template: 'D\'ici la fin du mois, j\'{0} tout le livre.',
    gaps: [
      {
        infinitive: 'lire',
        correctTense: 'futur_anterieur',
        correctForm: 'aurai lu',
        pronoun: 'je',
        explanation: {
          en: 'Action completed before a future deadline ("by the end of the month") → Futur antérieur',
          es: 'Acción completada antes de una fecha futura ("para fin de mes") → Futur antérieur',
          fr: 'Action achevée avant une échéance future ("d\'ici la fin du mois") → Futur antérieur',
          de: 'Handlung vor einer zukünftigen Frist abgeschlossen ("bis Ende des Monats") → Futur antérieur',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-003',
    template: 'L\'année prochaine, ils {0} dans une nouvelle maison.',
    gaps: [
      {
        infinitive: 'habiter',
        correctTense: 'futur_simple',
        correctForm: 'habiteront',
        pronoun: 'ils',
        explanation: {
          en: 'Future plan ("next year") → Futur simple',
          es: 'Plan futuro ("el año que viene") → Futur simple',
          fr: 'Projet futur ("l\'année prochaine") → Futur simple',
          de: 'Zukunftsplan ("nächstes Jahr") → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-004',
    template: 'Quand tu {0}, je {1} déjà le dîner.',
    gaps: [
      {
        infinitive: 'arriver',
        correctTense: 'futur_simple',
        correctForm: 'arriveras',
        pronoun: 'tu',
        explanation: {
          en: 'Future event in a "when" clause → Futur simple',
          es: 'Evento futuro en una cláusula "cuando" → Futur simple',
          fr: 'Événement futur dans une clause "quand" → Futur simple',
          de: 'Zukünftiges Ereignis in einem "wenn"-Satz → Futur simple',
        },
      },
      {
        infinitive: 'préparer',
        correctTense: 'futur_anterieur',
        correctForm: 'aurai déjà préparé',
        pronoun: 'je',
        explanation: {
          en: 'Action completed before another future action ("already") → Futur antérieur',
          es: 'Acción completada antes de otra acción futura ("ya") → Futur antérieur',
          fr: 'Action achevée avant une autre action future ("déjà") → Futur antérieur',
          de: 'Handlung vor einer anderen zukünftigen Handlung abgeschlossen ("bereits") → Futur antérieur',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-005',
    template: 'Un jour, les scientifiques {0} un remède contre cette maladie.',
    gaps: [
      {
        infinitive: 'trouver',
        correctTense: 'futur_simple',
        correctForm: 'trouveront',
        pronoun: 'ils',
        explanation: {
          en: 'Prediction about the future ("one day") → Futur simple',
          es: 'Predicción sobre el futuro ("un día") → Futur simple',
          fr: 'Prédiction sur le futur ("un jour") → Futur simple',
          de: 'Vorhersage über die Zukunft ("eines Tages") → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-006',
    template: 'D\'ici demain soir, elle {0} tous ses bagages.',
    gaps: [
      {
        infinitive: 'faire',
        correctTense: 'futur_anterieur',
        correctForm: 'aura fait',
        pronoun: 'elle',
        explanation: {
          en: 'Action completed before a future point ("by tomorrow evening") → Futur antérieur',
          es: 'Acción completada antes de un punto futuro ("para mañana por la noche") → Futur antérieur',
          fr: 'Action achevée avant un point futur ("d\'ici demain soir") → Futur antérieur',
          de: 'Handlung vor einem zukünftigen Zeitpunkt abgeschlossen ("bis morgen Abend") → Futur antérieur',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-007',
    template: 'Cet été, je {0} en Espagne et je {1} l\'espagnol.',
    gaps: [
      {
        infinitive: 'voyager',
        correctTense: 'futur_simple',
        correctForm: 'voyagerai',
        pronoun: 'je',
        explanation: {
          en: 'Future plan ("this summer") → Futur simple',
          es: 'Plan futuro ("este verano") → Futur simple',
          fr: 'Projet futur ("cet été") → Futur simple',
          de: 'Zukunftsplan ("diesen Sommer") → Futur simple',
        },
      },
      {
        infinitive: 'pratiquer',
        correctTense: 'futur_simple',
        correctForm: 'pratiquerai',
        pronoun: 'je',
        explanation: {
          en: 'Future plan ("this summer") → Futur simple',
          es: 'Plan futuro ("este verano") → Futur simple',
          fr: 'Projet futur ("cet été") → Futur simple',
          de: 'Zukunftsplan ("diesen Sommer") → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-008',
    template: 'Quand vous {0} ce projet, vous {1} prendre des vacances.',
    gaps: [
      {
        infinitive: 'terminer',
        correctTense: 'futur_anterieur',
        correctForm: 'aurez terminé',
        pronoun: 'vous',
        explanation: {
          en: 'Action that must be completed first in the future → Futur antérieur',
          es: 'Acción que debe completarse primero en el futuro → Futur antérieur',
          fr: 'Action qui doit être accomplie d\'abord dans le futur → Futur antérieur',
          de: 'Handlung, die zuerst in der Zukunft abgeschlossen sein muss → Futur antérieur',
        },
      },
      {
        infinitive: 'pouvoir',
        correctTense: 'futur_simple',
        correctForm: 'pourrez',
        pronoun: 'vous',
        explanation: {
          en: 'Future possibility after completion → Futur simple',
          es: 'Posibilidad futura después de la finalización → Futur simple',
          fr: 'Possibilité future après l\'achèvement → Futur simple',
          de: 'Zukünftige Möglichkeit nach Abschluss → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-009',
    template: 'Dans dix ans, cette ville {0} beaucoup.',
    gaps: [
      {
        infinitive: 'changer',
        correctTense: 'futur_simple',
        correctForm: 'changera',
        pronoun: 'elle',
        explanation: {
          en: 'Prediction about the future ("in ten years") → Futur simple',
          es: 'Predicción sobre el futuro ("en diez años") → Futur simple',
          fr: 'Prédiction sur le futur ("dans dix ans") → Futur simple',
          de: 'Vorhersage über die Zukunft ("in zehn Jahren") → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-010',
    template: 'Lorsque nous {0} de déménager, nous vous {1}.',
    gaps: [
      {
        infinitive: 'finir',
        correctTense: 'futur_anterieur',
        correctForm: 'aurons fini',
        pronoun: 'nous',
        explanation: {
          en: 'Action completed before another future action ("when we will have finished") → Futur antérieur',
          es: 'Acción completada antes de otra acción futura → Futur antérieur',
          fr: 'Action accomplie avant une autre action future ("lorsque nous aurons fini") → Futur antérieur',
          de: 'Handlung vor einer anderen zukünftigen Handlung abgeschlossen ("wenn wir fertig sein werden") → Futur antérieur',
        },
      },
      {
        infinitive: 'inviter',
        correctTense: 'futur_simple',
        correctForm: 'inviterons',
        pronoun: 'nous',
        explanation: {
          en: 'Future action that depends on the first being completed → Futur simple',
          es: 'Acción futura que depende de que se complete la primera → Futur simple',
          fr: 'Action future qui dépend de l\'achèvement de la première → Futur simple',
          de: 'Zukünftige Handlung, die vom Abschluss der ersten abhängt → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-011',
    template: 'Tu {0} ta propre entreprise quand tu {1} assez d\'expérience.',
    gaps: [
      {
        infinitive: 'créer',
        correctTense: 'futur_simple',
        correctForm: 'créeras',
        pronoun: 'tu',
        explanation: {
          en: 'Future plan/prediction → Futur simple',
          es: 'Plan/predicción futura → Futur simple',
          fr: 'Projet/prédiction future → Futur simple',
          de: 'Zukunftsplan/Vorhersage → Futur simple',
        },
      },
      {
        infinitive: 'acquérir',
        correctTense: 'futur_anterieur',
        correctForm: 'auras acquis',
        pronoun: 'tu',
        explanation: {
          en: 'Action that must be completed before the main future action → Futur antérieur',
          es: 'Acción que debe completarse antes de la acción futura principal → Futur antérieur',
          fr: 'Action qui doit être accomplie avant l\'action future principale → Futur antérieur',
          de: 'Handlung, die vor der zukünftigen Haupthandlung abgeschlossen sein muss → Futur antérieur',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },

  {
    id: 'fr-future-012',
    template: 'Quand elle {0} grande, elle {1} médecin.',
    gaps: [
      {
        infinitive: 'être',
        correctTense: 'futur_simple',
        correctForm: 'sera',
        pronoun: 'elle',
        explanation: {
          en: 'Future event in a "when" clause → Futur simple (French uses futur after "quand")',
          es: 'Evento futuro en una cláusula "cuando" → Futur simple',
          fr: 'Événement futur dans une clause "quand" → Futur simple',
          de: 'Zukünftiges Ereignis in einem "wenn"-Satz → Futur simple',
        },
      },
      {
        infinitive: 'devenir',
        correctTense: 'futur_simple',
        correctForm: 'deviendra',
        pronoun: 'elle',
        explanation: {
          en: 'Future prediction → Futur simple',
          es: 'Predicción futura → Futur simple',
          fr: 'Prédiction future → Futur simple',
          de: 'Zukunftsvorhersage → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-013',
    template: 'D\'ici lundi, nous {0} toutes les réparations.',
    gaps: [
      {
        infinitive: 'terminer',
        correctTense: 'futur_anterieur',
        correctForm: 'aurons terminé',
        pronoun: 'nous',
        explanation: {
          en: 'Action completed before a future deadline ("by Monday") → Futur antérieur',
          es: 'Acción completada antes de una fecha futura ("para el lunes") → Futur antérieur',
          fr: 'Action achevée avant une échéance future ("d\'ici lundi") → Futur antérieur',
          de: 'Handlung vor einer zukünftigen Frist abgeschlossen ("bis Montag") → Futur antérieur',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-014',
    template: 'Je {0} te répondre dès que j\'{1} les résultats.',
    gaps: [
      {
        infinitive: 'pouvoir',
        correctTense: 'futur_simple',
        correctForm: 'pourrai',
        pronoun: 'je',
        explanation: {
          en: 'Future ability → Futur simple',
          es: 'Capacidad futura → Futur simple',
          fr: 'Capacité future → Futur simple',
          de: 'Zukünftige Fähigkeit → Futur simple',
        },
      },
      {
        infinitive: 'obtenir',
        correctTense: 'futur_anterieur',
        correctForm: 'aurai obtenu',
        pronoun: 'je',
        explanation: {
          en: 'Action that must be completed first ("as soon as I will have obtained") → Futur antérieur',
          es: 'Acción que debe completarse primero → Futur antérieur',
          fr: 'Action qui doit être accomplie d\'abord ("dès que j\'aurai obtenu") → Futur antérieur',
          de: 'Handlung, die zuerst abgeschlossen sein muss → Futur antérieur',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-015',
    template: 'Tu {0} tes amis ce week-end ?',
    gaps: [
      {
        infinitive: 'voir',
        correctTense: 'futur_simple',
        correctForm: 'verras',
        pronoun: 'tu',
        explanation: {
          en: 'Future plan/question ("this weekend") → Futur simple',
          es: 'Plan/pregunta futura ("este fin de semana") → Futur simple',
          fr: 'Projet/question future ("ce week-end") → Futur simple',
          de: 'Zukunftsplan/Frage ("dieses Wochenende") → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-016',
    template: 'Ils {0} la maison quand ils {1} assez d\'argent.',
    gaps: [
      {
        infinitive: 'rénover',
        correctTense: 'futur_simple',
        correctForm: 'rénoveront',
        pronoun: 'ils',
        explanation: {
          en: 'Future plan → Futur simple',
          es: 'Plan futuro → Futur simple',
          fr: 'Projet futur → Futur simple',
          de: 'Zukunftsplan → Futur simple',
        },
      },
      {
        infinitive: 'économiser',
        correctTense: 'futur_anterieur',
        correctForm: 'auront économisé',
        pronoun: 'ils',
        explanation: {
          en: 'Action that must be completed before the main future action → Futur antérieur',
          es: 'Acción que debe completarse antes de la acción futura principal → Futur antérieur',
          fr: 'Action qui doit être accomplie avant l\'action future principale → Futur antérieur',
          de: 'Handlung, die vor der zukünftigen Haupthandlung abgeschlossen sein muss → Futur antérieur',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-017',
    template: 'Nous {0} notre anniversaire de mariage en juin.',
    gaps: [
      {
        infinitive: 'fêter',
        correctTense: 'futur_simple',
        correctForm: 'fêterons',
        pronoun: 'nous',
        explanation: {
          en: 'Future plan ("in June") → Futur simple',
          es: 'Plan futuro ("en junio") → Futur simple',
          fr: 'Projet futur ("en juin") → Futur simple',
          de: 'Zukunftsplan ("im Juni") → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-018',
    template: 'Il ne {0} pas à la réunion demain, il est malade.',
    gaps: [
      {
        infinitive: 'venir',
        correctTense: 'futur_simple',
        correctForm: 'viendra',
        pronoun: 'il',
        explanation: {
          en: 'Future prediction ("tomorrow") → Futur simple',
          es: 'Predicción futura ("mañana") → Futur simple',
          fr: 'Prédiction future ("demain") → Futur simple',
          de: 'Zukunftsvorhersage ("morgen") → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-019',
    template: 'D\'ici la semaine prochaine, elle {0} tout le rapport.',
    gaps: [
      {
        infinitive: 'écrire',
        correctTense: 'futur_anterieur',
        correctForm: 'aura écrit',
        pronoun: 'elle',
        explanation: {
          en: 'Action completed before a future point ("by next week") → Futur antérieur',
          es: 'Acción completada antes de un punto futuro ("para la semana que viene") → Futur antérieur',
          fr: 'Action achevée avant un point futur ("d\'ici la semaine prochaine") → Futur antérieur',
          de: 'Handlung vor einem zukünftigen Zeitpunkt abgeschlossen ("bis nächste Woche") → Futur antérieur',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-020',
    template: 'Vous {0} une grande différence si vous continuez à pratiquer.',
    gaps: [
      {
        infinitive: 'voir',
        correctTense: 'futur_simple',
        correctForm: 'verrez',
        pronoun: 'vous',
        explanation: {
          en: 'Future prediction/promise → Futur simple',
          es: 'Predicción/promesa futura → Futur simple',
          fr: 'Prédiction/promesse future → Futur simple',
          de: 'Zukunftsvorhersage/Versprechen → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-021',
    template: 'Les enfants {0} contents quand ils {1} le cadeau.',
    gaps: [
      {
        infinitive: 'être',
        correctTense: 'futur_simple',
        correctForm: 'seront',
        pronoun: 'ils',
        explanation: {
          en: 'Future state → Futur simple',
          es: 'Estado futuro → Futur simple',
          fr: 'État futur → Futur simple',
          de: 'Zukünftiger Zustand → Futur simple',
        },
      },
      {
        infinitive: 'voir',
        correctTense: 'futur_simple',
        correctForm: 'verront',
        pronoun: 'ils',
        explanation: {
          en: 'Future event in a "when" clause → Futur simple',
          es: 'Evento futuro en una cláusula "cuando" → Futur simple',
          fr: 'Événement futur dans une clause "quand" → Futur simple',
          de: 'Zukünftiges Ereignis in einem "wenn"-Satz → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-022',
    template: 'Je te {0} dès que je {1} à la maison.',
    gaps: [
      {
        infinitive: 'appeler',
        correctTense: 'futur_simple',
        correctForm: 'appellerai',
        pronoun: 'je',
        explanation: {
          en: 'Future promise → Futur simple',
          es: 'Promesa futura → Futur simple',
          fr: 'Promesse future → Futur simple',
          de: 'Zukunftsversprechen → Futur simple',
        },
      },
      {
        infinitive: 'arriver',
        correctTense: 'futur_simple',
        correctForm: 'arriverai',
        pronoun: 'je',
        explanation: {
          en: 'Future event after "dès que" → Futur simple (not présent like in English)',
          es: 'Evento futuro después de "dès que" → Futur simple',
          fr: 'Événement futur après "dès que" → Futur simple',
          de: 'Zukünftiges Ereignis nach "dès que" → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-023',
    template: 'Elles {0} en vacances en août et {1} la Grèce.',
    gaps: [
      {
        infinitive: 'partir',
        correctTense: 'futur_simple',
        correctForm: 'partiront',
        pronoun: 'elles',
        explanation: {
          en: 'Future plan ("in August") → Futur simple',
          es: 'Plan futuro ("en agosto") → Futur simple',
          fr: 'Projet futur ("en août") → Futur simple',
          de: 'Zukunftsplan ("im August") → Futur simple',
        },
      },
      {
        infinitive: 'visiter',
        correctTense: 'futur_simple',
        correctForm: 'visiteront',
        pronoun: 'elles',
        explanation: {
          en: 'Future plan ("in August") → Futur simple',
          es: 'Plan futuro ("en agosto") → Futur simple',
          fr: 'Projet futur ("en août") → Futur simple',
          de: 'Zukunftsplan ("im August") → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-024',
    template: 'D\'ici ce soir, tu {0} toutes les courses.',
    gaps: [
      {
        infinitive: 'faire',
        correctTense: 'futur_anterieur',
        correctForm: 'auras fait',
        pronoun: 'tu',
        explanation: {
          en: 'Action completed before a future point ("by tonight") → Futur antérieur',
          es: 'Acción completada antes de un punto futuro ("para esta noche") → Futur antérieur',
          fr: 'Action achevée avant un point futur ("d\'ici ce soir") → Futur antérieur',
          de: 'Handlung vor einem zukünftigen Zeitpunkt abgeschlossen ("bis heute Abend") → Futur antérieur',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-025',
    template: 'On {0} bien qui avait raison !',
    gaps: [
      {
        infinitive: 'voir',
        correctTense: 'futur_simple',
        correctForm: 'verra',
        pronoun: 'on',
        explanation: {
          en: 'Future prediction (common expression "on verra bien") → Futur simple',
          es: 'Predicción futura (expresión común "ya veremos") → Futur simple',
          fr: 'Prédiction future (expression courante "on verra bien") → Futur simple',
          de: 'Zukunftsvorhersage (gängiger Ausdruck "man wird sehen") → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-026',
    template: 'Quand j\'{0} de travailler, je {1} me reposer.',
    gaps: [
      {
        infinitive: 'arrêter',
        correctTense: 'futur_anterieur',
        correctForm: 'aurai arrêté',
        pronoun: 'je',
        explanation: {
          en: 'Action that must be completed first → Futur antérieur',
          es: 'Acción que debe completarse primero → Futur antérieur',
          fr: 'Action qui doit être accomplie d\'abord → Futur antérieur',
          de: 'Handlung, die zuerst abgeschlossen sein muss → Futur antérieur',
        },
      },
      {
        infinitive: 'pouvoir',
        correctTense: 'futur_simple',
        correctForm: 'pourrai',
        pronoun: 'je',
        explanation: {
          en: 'Future possibility after completion → Futur simple',
          es: 'Posibilidad futura después de la finalización → Futur simple',
          fr: 'Possibilité future après l\'achèvement → Futur simple',
          de: 'Zukünftige Möglichkeit nach Abschluss → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-027',
    template: 'Il {0} beau demain selon la météo.',
    gaps: [
      {
        infinitive: 'faire',
        correctTense: 'futur_simple',
        correctForm: 'fera',
        pronoun: 'il',
        explanation: {
          en: 'Weather forecast for tomorrow → Futur simple',
          es: 'Pronóstico del tiempo para mañana → Futur simple',
          fr: 'Prévision météo pour demain → Futur simple',
          de: 'Wettervorhersage für morgen → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-028',
    template: 'Nous {0} de bons souvenirs de ce voyage.',
    gaps: [
      {
        infinitive: 'garder',
        correctTense: 'futur_simple',
        correctForm: 'garderons',
        pronoun: 'nous',
        explanation: {
          en: 'Future prediction/conviction → Futur simple',
          es: 'Predicción/convicción futura → Futur simple',
          fr: 'Prédiction/conviction future → Futur simple',
          de: 'Zukunftsvorhersage/Überzeugung → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-029',
    template: 'D\'ici la fin de l\'année, ils {0} trois nouveaux employés.',
    gaps: [
      {
        infinitive: 'embaucher',
        correctTense: 'futur_anterieur',
        correctForm: 'auront embauché',
        pronoun: 'ils',
        explanation: {
          en: 'Action completed before a future deadline ("by the end of the year") → Futur antérieur',
          es: 'Acción completada antes de una fecha futura ("para fin de año") → Futur antérieur',
          fr: 'Action achevée avant une échéance future ("d\'ici la fin de l\'année") → Futur antérieur',
          de: 'Handlung vor einer zukünftigen Frist abgeschlossen ("bis Jahresende") → Futur antérieur',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },
  {
    id: 'fr-future-030',
    template: 'Tu {0} quoi faire quand le moment {1}.',
    gaps: [
      {
        infinitive: 'savoir',
        correctTense: 'futur_simple',
        correctForm: 'sauras',
        pronoun: 'tu',
        explanation: {
          en: 'Future knowledge/ability → Futur simple',
          es: 'Conocimiento/capacidad futura → Futur simple',
          fr: 'Connaissance/capacité future → Futur simple',
          de: 'Zukünftiges Wissen/Fähigkeit → Futur simple',
        },
      },
      {
        infinitive: 'venir',
        correctTense: 'futur_simple',
        correctForm: 'viendra',
        pronoun: 'il',
        explanation: {
          en: 'Future event in a "when" clause → Futur simple',
          es: 'Evento futuro en una cláusula "cuando" → Futur simple',
          fr: 'Événement futur dans une clause "quand" → Futur simple',
          de: 'Zukünftiges Ereignis in einem "wenn"-Satz → Futur simple',
        },
      },
    ],
    category: 'future',
    language: 'fr',
  },

  // ============================================================
  // CATEGORY: SUBJUNCTIVE (Subjonctif présent)
  // ============================================================
  {
    id: 'fr-subjunctive-001',
    template: 'Il faut que tu {0} tes devoirs avant de sortir.',
    gaps: [
      {
        infinitive: 'faire',
        correctTense: 'subjonctif_present',
        correctForm: 'fasses',
        pronoun: 'tu',
        explanation: {
          en: 'Necessity ("il faut que") triggers Subjonctif',
          es: 'Necesidad ("il faut que") requiere Subjonctif',
          fr: 'Nécessité ("il faut que") déclenche le Subjonctif',
          de: 'Notwendigkeit ("il faut que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-002',
    template: 'Je veux que vous {0} à l\'heure demain.',
    gaps: [
      {
        infinitive: 'venir',
        correctTense: 'subjonctif_present',
        correctForm: 'veniez',
        pronoun: 'vous',
        explanation: {
          en: 'Wish/desire ("je veux que") triggers Subjonctif',
          es: 'Deseo ("je veux que") requiere Subjonctif',
          fr: 'Souhait ("je veux que") déclenche le Subjonctif',
          de: 'Wunsch ("je veux que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-003',
    template: 'Bien qu\'il {0} malade, il est allé travailler.',
    gaps: [
      {
        infinitive: 'être',
        correctTense: 'subjonctif_present',
        correctForm: 'soit',
        pronoun: 'il',
        explanation: {
          en: 'Concession ("bien que") triggers Subjonctif',
          es: 'Concesión ("bien que") requiere Subjonctif',
          fr: 'Concession ("bien que") déclenche le Subjonctif',
          de: 'Einräumung ("bien que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-004',
    template: 'Je doute qu\'elle {0} la vérité.',
    gaps: [
      {
        infinitive: 'dire',
        correctTense: 'subjonctif_present',
        correctForm: 'dise',
        pronoun: 'elle',
        explanation: {
          en: 'Doubt ("je doute que") triggers Subjonctif',
          es: 'Duda ("je doute que") requiere Subjonctif',
          fr: 'Doute ("je doute que") déclenche le Subjonctif',
          de: 'Zweifel ("je doute que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-005',
    template: 'Il est important que nous {0} de l\'exercice régulièrement.',
    gaps: [
      {
        infinitive: 'faire',
        correctTense: 'subjonctif_present',
        correctForm: 'fassions',
        pronoun: 'nous',
        explanation: {
          en: 'Impersonal expression of importance ("il est important que") triggers Subjonctif',
          es: 'Expresión impersonal de importancia ("il est important que") requiere Subjonctif',
          fr: 'Expression impersonnelle d\'importance ("il est important que") déclenche le Subjonctif',
          de: 'Unpersönlicher Ausdruck der Wichtigkeit ("il est important que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-006',
    template: 'Je suis content que tu {0} réussir ton examen.',
    gaps: [
      {
        infinitive: 'pouvoir',
        correctTense: 'subjonctif_present',
        correctForm: 'puisses',
        pronoun: 'tu',
        explanation: {
          en: 'Emotion ("je suis content que") triggers Subjonctif',
          es: 'Emoción ("je suis content que") requiere Subjonctif',
          fr: 'Émotion ("je suis content que") déclenche le Subjonctif',
          de: 'Emotion ("je suis content que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-007',
    template: 'Pour que les enfants {0} bien, il faut qu\'ils {1} tôt.',
    gaps: [
      {
        infinitive: 'apprendre',
        correctTense: 'subjonctif_present',
        correctForm: 'apprennent',
        pronoun: 'ils',
        explanation: {
          en: 'Purpose ("pour que") triggers Subjonctif',
          es: 'Finalidad ("pour que") requiere Subjonctif',
          fr: 'But ("pour que") déclenche le Subjonctif',
          de: 'Zweck ("pour que") erfordert Subjonctif',
        },
      },
      {
        infinitive: 'dormir',
        correctTense: 'subjonctif_present',
        correctForm: 'dorment',
        pronoun: 'ils',
        explanation: {
          en: 'Necessity ("il faut que") triggers Subjonctif',
          es: 'Necesidad ("il faut que") requiere Subjonctif',
          fr: 'Nécessité ("il faut que") déclenche le Subjonctif',
          de: 'Notwendigkeit ("il faut que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-008',
    template: 'Nous cherchons un hôtel qui {0} une piscine.',
    gaps: [
      {
        infinitive: 'avoir',
        correctTense: 'subjonctif_present',
        correctForm: 'ait',
        pronoun: 'il',
        explanation: {
          en: 'Uncertain/desired characteristic in a relative clause → Subjonctif',
          es: 'Característica incierta/deseada en una cláusula relativa → Subjonctif',
          fr: 'Caractéristique incertaine/souhaitée dans une relative → Subjonctif',
          de: 'Unsichere/gewünschte Eigenschaft in einem Relativsatz → Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-009',
    template: 'Il est possible qu\'il {0} demain.',
    gaps: [
      {
        infinitive: 'pleuvoir',
        correctTense: 'subjonctif_present',
        correctForm: 'pleuve',
        pronoun: 'il',
        explanation: {
          en: 'Possibility ("il est possible que") triggers Subjonctif',
          es: 'Posibilidad ("il est possible que") requiere Subjonctif',
          fr: 'Possibilité ("il est possible que") déclenche le Subjonctif',
          de: 'Möglichkeit ("il est possible que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-010',
    template: 'Avant que tu {0}, je voudrais te dire quelque chose.',
    gaps: [
      {
        infinitive: 'partir',
        correctTense: 'subjonctif_present',
        correctForm: 'partes',
        pronoun: 'tu',
        explanation: {
          en: 'Temporal conjunction ("avant que") triggers Subjonctif',
          es: 'Conjunción temporal ("avant que") requiere Subjonctif',
          fr: 'Conjonction temporelle ("avant que") déclenche le Subjonctif',
          de: 'Zeitliche Konjunktion ("avant que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-011',
    template: 'Il est dommage que vous ne {0} pas venir à la fête.',
    gaps: [
      {
        infinitive: 'pouvoir',
        correctTense: 'subjonctif_present',
        correctForm: 'puissiez',
        pronoun: 'vous',
        explanation: {
          en: 'Regret ("il est dommage que") triggers Subjonctif',
          es: 'Lamento ("il est dommage que") requiere Subjonctif',
          fr: 'Regret ("il est dommage que") déclenche le Subjonctif',
          de: 'Bedauern ("il est dommage que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-012',
    template: 'Je ne pense pas qu\'il {0} la réponse.',
    gaps: [
      {
        infinitive: 'savoir',
        correctTense: 'subjonctif_present',
        correctForm: 'sache',
        pronoun: 'il',
        explanation: {
          en: 'Negative opinion ("je ne pense pas que") triggers Subjonctif',
          es: 'Opinión negativa ("je ne pense pas que") requiere Subjonctif',
          fr: 'Opinion négative ("je ne pense pas que") déclenche le Subjonctif',
          de: 'Negative Meinung ("je ne pense pas que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },

  {
    id: 'fr-subjunctive-013',
    template: 'Il est nécessaire que vous {0} un passeport valide.',
    gaps: [
      {
        infinitive: 'avoir',
        correctTense: 'subjonctif_present',
        correctForm: 'ayez',
        pronoun: 'vous',
        explanation: {
          en: 'Necessity ("il est nécessaire que") triggers Subjonctif',
          es: 'Necesidad ("il est nécessaire que") requiere Subjonctif',
          fr: 'Nécessité ("il est nécessaire que") déclenche le Subjonctif',
          de: 'Notwendigkeit ("il est nécessaire que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-014',
    template: 'Je souhaite que nous {0} en bons termes.',
    gaps: [
      {
        infinitive: 'rester',
        correctTense: 'subjonctif_present',
        correctForm: 'restions',
        pronoun: 'nous',
        explanation: {
          en: 'Wish ("je souhaite que") triggers Subjonctif',
          es: 'Deseo ("je souhaite que") requiere Subjonctif',
          fr: 'Souhait ("je souhaite que") déclenche le Subjonctif',
          de: 'Wunsch ("je souhaite que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-015',
    template: 'Quoiqu\'il {0} tard, nous devons finir ce travail.',
    gaps: [
      {
        infinitive: 'être',
        correctTense: 'subjonctif_present',
        correctForm: 'soit',
        pronoun: 'il',
        explanation: {
          en: 'Concession ("quoique") triggers Subjonctif',
          es: 'Concesión ("quoique") requiere Subjonctif',
          fr: 'Concession ("quoique") déclenche le Subjonctif',
          de: 'Einräumung ("quoique") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-016',
    template: 'Il est peu probable qu\'ils {0} à temps.',
    gaps: [
      {
        infinitive: 'arriver',
        correctTense: 'subjonctif_present',
        correctForm: 'arrivent',
        pronoun: 'ils',
        explanation: {
          en: 'Low probability ("il est peu probable que") triggers Subjonctif',
          es: 'Baja probabilidad ("il est peu probable que") requiere Subjonctif',
          fr: 'Faible probabilité ("il est peu probable que") déclenche le Subjonctif',
          de: 'Geringe Wahrscheinlichkeit ("il est peu probable que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-017',
    template: 'Je crains qu\'elle ne {0} pas la vérité.',
    gaps: [
      {
        infinitive: 'connaître',
        correctTense: 'subjonctif_present',
        correctForm: 'connaisse',
        pronoun: 'elle',
        explanation: {
          en: 'Fear ("je crains que") triggers Subjonctif',
          es: 'Temor ("je crains que") requiere Subjonctif',
          fr: 'Crainte ("je crains que") déclenche le Subjonctif',
          de: 'Furcht ("je crains que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-018',
    template: 'Il vaut mieux que tu {0} maintenant.',
    gaps: [
      {
        infinitive: 'partir',
        correctTense: 'subjonctif_present',
        correctForm: 'partes',
        pronoun: 'tu',
        explanation: {
          en: 'Recommendation ("il vaut mieux que") triggers Subjonctif',
          es: 'Recomendación ("il vaut mieux que") requiere Subjonctif',
          fr: 'Recommandation ("il vaut mieux que") déclenche le Subjonctif',
          de: 'Empfehlung ("il vaut mieux que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-019',
    template: 'Nous attendons que le professeur {0} pour commencer.',
    gaps: [
      {
        infinitive: 'venir',
        correctTense: 'subjonctif_present',
        correctForm: 'vienne',
        pronoun: 'il',
        explanation: {
          en: 'Waiting for something uncertain ("attendre que") triggers Subjonctif',
          es: 'Esperar algo incierto ("attendre que") requiere Subjonctif',
          fr: 'Attente de quelque chose d\'incertain ("attendre que") déclenche le Subjonctif',
          de: 'Warten auf etwas Ungewisses ("attendre que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-020',
    template: 'À moins que tu ne {0} une meilleure idée, on fait comme prévu.',
    gaps: [
      {
        infinitive: 'avoir',
        correctTense: 'subjonctif_present',
        correctForm: 'aies',
        pronoun: 'tu',
        explanation: {
          en: 'Condition ("à moins que") triggers Subjonctif',
          es: 'Condición ("à moins que") requiere Subjonctif',
          fr: 'Condition ("à moins que") déclenche le Subjonctif',
          de: 'Bedingung ("à moins que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-021',
    template: 'Il est surprenant qu\'elle {0} si bien le japonais.',
    gaps: [
      {
        infinitive: 'parler',
        correctTense: 'subjonctif_present',
        correctForm: 'parle',
        pronoun: 'elle',
        explanation: {
          en: 'Surprise ("il est surprenant que") triggers Subjonctif',
          es: 'Sorpresa ("il est surprenant que") requiere Subjonctif',
          fr: 'Surprise ("il est surprenant que") déclenche le Subjonctif',
          de: 'Überraschung ("il est surprenant que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-022',
    template: 'Je ne crois pas qu\'ils {0} raison dans cette affaire.',
    gaps: [
      {
        infinitive: 'avoir',
        correctTense: 'subjonctif_present',
        correctForm: 'aient',
        pronoun: 'ils',
        explanation: {
          en: 'Negative belief ("je ne crois pas que") triggers Subjonctif',
          es: 'Creencia negativa ("je ne crois pas que") requiere Subjonctif',
          fr: 'Croyance négative ("je ne crois pas que") déclenche le Subjonctif',
          de: 'Negative Überzeugung ("je ne crois pas que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-023',
    template: 'Il est essentiel que chacun {0} ses responsabilités.',
    gaps: [
      {
        infinitive: 'comprendre',
        correctTense: 'subjonctif_present',
        correctForm: 'comprenne',
        pronoun: 'il',
        explanation: {
          en: 'Essential requirement ("il est essentiel que") triggers Subjonctif',
          es: 'Requisito esencial ("il est essentiel que") requiere Subjonctif',
          fr: 'Exigence essentielle ("il est essentiel que") déclenche le Subjonctif',
          de: 'Wesentliche Anforderung ("il est essentiel que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-024',
    template: 'J\'aimerais que vous {0} plus attentifs en classe.',
    gaps: [
      {
        infinitive: 'être',
        correctTense: 'subjonctif_present',
        correctForm: 'soyez',
        pronoun: 'vous',
        explanation: {
          en: 'Wish ("j\'aimerais que") triggers Subjonctif',
          es: 'Deseo ("j\'aimerais que") requiere Subjonctif',
          fr: 'Souhait ("j\'aimerais que") déclenche le Subjonctif',
          de: 'Wunsch ("j\'aimerais que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-025',
    template: 'Jusqu\'à ce que tu {0} nager, tu dois porter un gilet.',
    gaps: [
      {
        infinitive: 'savoir',
        correctTense: 'subjonctif_present',
        correctForm: 'saches',
        pronoun: 'tu',
        explanation: {
          en: 'Temporal conjunction ("jusqu\'à ce que") triggers Subjonctif',
          es: 'Conjunción temporal ("jusqu\'à ce que") requiere Subjonctif',
          fr: 'Conjonction temporelle ("jusqu\'à ce que") déclenche le Subjonctif',
          de: 'Zeitliche Konjunktion ("jusqu\'à ce que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-026',
    template: 'C\'est le meilleur film que je {0} jamais vu.',
    gaps: [
      {
        infinitive: 'avoir',
        correctTense: 'subjonctif_present',
        correctForm: 'aie',
        pronoun: 'je',
        explanation: {
          en: 'Superlative in relative clause ("le meilleur... que") triggers Subjonctif',
          es: 'Superlativo en cláusula relativa ("le meilleur... que") requiere Subjonctif',
          fr: 'Superlatif dans une relative ("le meilleur... que") déclenche le Subjonctif',
          de: 'Superlativ im Relativsatz ("le meilleur... que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-027',
    template: 'Il est temps que nous {0} une décision.',
    gaps: [
      {
        infinitive: 'prendre',
        correctTense: 'subjonctif_present',
        correctForm: 'prenions',
        pronoun: 'nous',
        explanation: {
          en: 'Urgency ("il est temps que") triggers Subjonctif',
          es: 'Urgencia ("il est temps que") requiere Subjonctif',
          fr: 'Urgence ("il est temps que") déclenche le Subjonctif',
          de: 'Dringlichkeit ("il est temps que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-028',
    template: 'Elle veut que ses enfants {0} heureux.',
    gaps: [
      {
        infinitive: 'être',
        correctTense: 'subjonctif_present',
        correctForm: 'soient',
        pronoun: 'ils',
        explanation: {
          en: 'Desire ("elle veut que") triggers Subjonctif',
          es: 'Deseo ("elle veut que") requiere Subjonctif',
          fr: 'Souhait ("elle veut que") déclenche le Subjonctif',
          de: 'Wunsch ("elle veut que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-029',
    template: 'Il n\'est pas certain qu\'il {0} assez de places pour tout le monde.',
    gaps: [
      {
        infinitive: 'avoir',
        correctTense: 'subjonctif_present',
        correctForm: 'ait',
        pronoun: 'il',
        explanation: {
          en: 'Uncertainty ("il n\'est pas certain que") triggers Subjonctif',
          es: 'Incertidumbre ("il n\'est pas certain que") requiere Subjonctif',
          fr: 'Incertitude ("il n\'est pas certain que") déclenche le Subjonctif',
          de: 'Unsicherheit ("il n\'est pas certain que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },
  {
    id: 'fr-subjunctive-030',
    template: 'On exige que tous les passagers {0} leur ceinture.',
    gaps: [
      {
        infinitive: 'attacher',
        correctTense: 'subjonctif_present',
        correctForm: 'attachent',
        pronoun: 'ils',
        explanation: {
          en: 'Demand ("on exige que") triggers Subjonctif',
          es: 'Exigencia ("on exige que") requiere Subjonctif',
          fr: 'Exigence ("on exige que") déclenche le Subjonctif',
          de: 'Forderung ("on exige que") erfordert Subjonctif',
        },
      },
    ],
    category: 'subjunctive',
    language: 'fr',
  },

  // ============================================================
  // CATEGORY: CONDITIONAL (Conditionnel présent, Conditionnel passé)
  // ============================================================
  {
    id: 'fr-conditional-001',
    template: 'Si j\'avais plus de temps, je {0} plus souvent.',
    gaps: [
      {
        infinitive: 'voyager',
        correctTense: 'conditionnel_present',
        correctForm: 'voyagerais',
        pronoun: 'je',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-002',
    template: 'Si tu avais étudié, tu {0} l\'examen.',
    gaps: [
      {
        infinitive: 'réussir',
        correctTense: 'conditionnel_passe',
        correctForm: 'aurais réussi',
        pronoun: 'tu',
        explanation: {
          en: 'Hypothetical past ("si + plus-que-parfait" → conditionnel passé)',
          es: 'Hipotético pasado ("si + plus-que-parfait" → conditionnel passé)',
          fr: 'Hypothèse passée ("si + plus-que-parfait" → conditionnel passé)',
          de: 'Hypothetische Vergangenheit ("si + plus-que-parfait" → conditionnel passé)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-003',
    template: 'Si nous avions su, nous {0} plus tôt.',
    gaps: [
      {
        infinitive: 'venir',
        correctTense: 'conditionnel_passe',
        correctForm: 'serions venus',
        pronoun: 'nous',
        explanation: {
          en: 'Hypothetical past ("si + plus-que-parfait" → conditionnel passé, être verb)',
          es: 'Hipotético pasado ("si + plus-que-parfait" → conditionnel passé, verbo con être)',
          fr: 'Hypothèse passée ("si + plus-que-parfait" → conditionnel passé, verbe avec être)',
          de: 'Hypothetische Vergangenheit ("si + plus-que-parfait" → conditionnel passé, être-Verb)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-004',
    template: 'Si elle gagnait au loto, elle {0} une grande maison.',
    gaps: [
      {
        infinitive: 'acheter',
        correctTense: 'conditionnel_present',
        correctForm: 'achèterait',
        pronoun: 'elle',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-005',
    template: 'Si j\'avais pris le bus, je ne {0} pas en retard.',
    gaps: [
      {
        infinitive: 'arriver',
        correctTense: 'conditionnel_passe',
        correctForm: 'serais pas arrivé',
        pronoun: 'je',
        explanation: {
          en: 'Hypothetical past ("si + plus-que-parfait" → conditionnel passé)',
          es: 'Hipotético pasado ("si + plus-que-parfait" → conditionnel passé)',
          fr: 'Hypothèse passée ("si + plus-que-parfait" → conditionnel passé)',
          de: 'Hypothetische Vergangenheit ("si + plus-que-parfait" → conditionnel passé)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-006',
    template: 'Si vous parliez français, vous {0} ce film sans sous-titres.',
    gaps: [
      {
        infinitive: 'comprendre',
        correctTense: 'conditionnel_present',
        correctForm: 'comprendriez',
        pronoun: 'vous',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-007',
    template: 'Si les enfants avaient mangé, ils n\'{0} pas faim maintenant.',
    gaps: [
      {
        infinitive: 'avoir',
        correctTense: 'conditionnel_present',
        correctForm: 'auraient',
        pronoun: 'ils',
        explanation: {
          en: 'Mixed conditional: past condition, present result → Conditionnel présent',
          es: 'Condicional mixto: condición pasada, resultado presente → Conditionnel présent',
          fr: 'Conditionnel mixte : condition passée, résultat présent → Conditionnel présent',
          de: 'Gemischter Konditional: vergangene Bedingung, gegenwärtiges Ergebnis → Conditionnel présent',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-008',
    template: 'Si tu étais là, nous {0} jouer au tennis ensemble.',
    gaps: [
      {
        infinitive: 'pouvoir',
        correctTense: 'conditionnel_present',
        correctForm: 'pourrions',
        pronoun: 'nous',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-009',
    template: 'Si elle avait fait attention, elle ne {0} pas ses clés.',
    gaps: [
      {
        infinitive: 'perdre',
        correctTense: 'conditionnel_passe',
        correctForm: 'aurait pas perdu',
        pronoun: 'elle',
        explanation: {
          en: 'Hypothetical past ("si + plus-que-parfait" → conditionnel passé)',
          es: 'Hipotético pasado ("si + plus-que-parfait" → conditionnel passé)',
          fr: 'Hypothèse passée ("si + plus-que-parfait" → conditionnel passé)',
          de: 'Hypothetische Vergangenheit ("si + plus-que-parfait" → conditionnel passé)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-010',
    template: 'Si on vivait à la campagne, on {0} un jardin et on {1} des légumes.',
    gaps: [
      {
        infinitive: 'avoir',
        correctTense: 'conditionnel_present',
        correctForm: 'aurait',
        pronoun: 'on',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
      {
        infinitive: 'cultiver',
        correctTense: 'conditionnel_present',
        correctForm: 'cultiverait',
        pronoun: 'on',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-011',
    template: 'Si j\'avais accepté ce poste, j\'{0} à l\'étranger et je ne {1} plus ma famille.',
    gaps: [
      {
        infinitive: 'habiter',
        correctTense: 'conditionnel_passe',
        correctForm: 'aurais habité',
        pronoun: 'je',
        explanation: {
          en: 'Hypothetical past ("si + plus-que-parfait" → conditionnel passé)',
          es: 'Hipotético pasado ("si + plus-que-parfait" → conditionnel passé)',
          fr: 'Hypothèse passée ("si + plus-que-parfait" → conditionnel passé)',
          de: 'Hypothetische Vergangenheit ("si + plus-que-parfait" → conditionnel passé)',
        },
      },
      {
        infinitive: 'voir',
        correctTense: 'conditionnel_passe',
        correctForm: 'aurais plus vu',
        pronoun: 'je',
        explanation: {
          en: 'Hypothetical past consequence → Conditionnel passé',
          es: 'Consecuencia hipotética pasada → Conditionnel passé',
          fr: 'Conséquence hypothétique passée → Conditionnel passé',
          de: 'Hypothetische vergangene Konsequenz → Conditionnel passé',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-012',
    template: 'Si tu faisais du sport, tu {0} en meilleure forme.',
    gaps: [
      {
        infinitive: 'être',
        correctTense: 'conditionnel_present',
        correctForm: 'serais',
        pronoun: 'tu',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-013',
    template: 'Si nous avions réservé, nous {0} une meilleure table.',
    gaps: [
      {
        infinitive: 'avoir',
        correctTense: 'conditionnel_passe',
        correctForm: 'aurions eu',
        pronoun: 'nous',
        explanation: {
          en: 'Hypothetical past ("si + plus-que-parfait" → conditionnel passé)',
          es: 'Hipotético pasado ("si + plus-que-parfait" → conditionnel passé)',
          fr: 'Hypothèse passée ("si + plus-que-parfait" → conditionnel passé)',
          de: 'Hypothetische Vergangenheit ("si + plus-que-parfait" → conditionnel passé)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-014',
    template: 'Si elle lisait plus, elle {0} mieux.',
    gaps: [
      {
        infinitive: 'écrire',
        correctTense: 'conditionnel_present',
        correctForm: 'écrirait',
        pronoun: 'elle',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-015',
    template: 'Si j\'avais su qu\'il pleuvrait, j\'{0} mon parapluie.',
    gaps: [
      {
        infinitive: 'prendre',
        correctTense: 'conditionnel_passe',
        correctForm: 'aurais pris',
        pronoun: 'je',
        explanation: {
          en: 'Hypothetical past ("si + plus-que-parfait" → conditionnel passé)',
          es: 'Hipotético pasado ("si + plus-que-parfait" → conditionnel passé)',
          fr: 'Hypothèse passée ("si + plus-que-parfait" → conditionnel passé)',
          de: 'Hypothetische Vergangenheit ("si + plus-que-parfait" → conditionnel passé)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-016',
    template: 'Si les transports étaient gratuits, tout le monde les {0}.',
    gaps: [
      {
        infinitive: 'utiliser',
        correctTense: 'conditionnel_present',
        correctForm: 'utiliserait',
        pronoun: 'il',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-017',
    template: 'Si vous aviez écouté les conseils, vous ne {0} pas cette erreur.',
    gaps: [
      {
        infinitive: 'faire',
        correctTense: 'conditionnel_passe',
        correctForm: 'auriez pas fait',
        pronoun: 'vous',
        explanation: {
          en: 'Hypothetical past ("si + plus-que-parfait" → conditionnel passé)',
          es: 'Hipotético pasado ("si + plus-que-parfait" → conditionnel passé)',
          fr: 'Hypothèse passée ("si + plus-que-parfait" → conditionnel passé)',
          de: 'Hypothetische Vergangenheit ("si + plus-que-parfait" → conditionnel passé)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-018',
    template: 'Si nous habitions à la montagne, nous {0} du ski chaque hiver.',
    gaps: [
      {
        infinitive: 'faire',
        correctTense: 'conditionnel_present',
        correctForm: 'ferions',
        pronoun: 'nous',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-019',
    template: 'Si tu avais appelé, je {0} te chercher à l\'aéroport.',
    gaps: [
      {
        infinitive: 'venir',
        correctTense: 'conditionnel_passe',
        correctForm: 'serais venu',
        pronoun: 'je',
        explanation: {
          en: 'Hypothetical past ("si + plus-que-parfait" → conditionnel passé, être verb)',
          es: 'Hipotético pasado ("si + plus-que-parfait" → conditionnel passé, verbo con être)',
          fr: 'Hypothèse passée ("si + plus-que-parfait" → conditionnel passé, verbe avec être)',
          de: 'Hypothetische Vergangenheit ("si + plus-que-parfait" → conditionnel passé, être-Verb)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-020',
    template: 'Si les gens recyclaient davantage, la planète {0} mieux.',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'conditionnel_present',
        correctForm: 'irait',
        pronoun: 'elle',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-021',
    template: 'Si elle n\'avait pas raté son train, elle {0} à l\'heure.',
    gaps: [
      {
        infinitive: 'arriver',
        correctTense: 'conditionnel_passe',
        correctForm: 'serait arrivée',
        pronoun: 'elle',
        explanation: {
          en: 'Hypothetical past ("si + plus-que-parfait" → conditionnel passé, être verb)',
          es: 'Hipotético pasado ("si + plus-que-parfait" → conditionnel passé, verbo con être)',
          fr: 'Hypothèse passée ("si + plus-que-parfait" → conditionnel passé, verbe avec être)',
          de: 'Hypothetische Vergangenheit ("si + plus-que-parfait" → conditionnel passé, être-Verb)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-022',
    template: 'Si je parlais chinois, je {0} travailler en Chine.',
    gaps: [
      {
        infinitive: 'pouvoir',
        correctTense: 'conditionnel_present',
        correctForm: 'pourrais',
        pronoun: 'je',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-023',
    template: 'Si tu avais lu le mode d\'emploi, tu {0} comment le faire.',
    gaps: [
      {
        infinitive: 'savoir',
        correctTense: 'conditionnel_passe',
        correctForm: 'aurais su',
        pronoun: 'tu',
        explanation: {
          en: 'Hypothetical past ("si + plus-que-parfait" → conditionnel passé)',
          es: 'Hipotético pasado ("si + plus-que-parfait" → conditionnel passé)',
          fr: 'Hypothèse passée ("si + plus-que-parfait" → conditionnel passé)',
          de: 'Hypothetische Vergangenheit ("si + plus-que-parfait" → conditionnel passé)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-024',
    template: 'Si les billets coûtaient moins cher, nous {0} au théâtre plus souvent.',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'conditionnel_present',
        correctForm: 'irions',
        pronoun: 'nous',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-025',
    template: 'Si elles avaient travaillé ensemble, elles {0} le projet plus vite.',
    gaps: [
      {
        infinitive: 'finir',
        correctTense: 'conditionnel_passe',
        correctForm: 'auraient fini',
        pronoun: 'elles',
        explanation: {
          en: 'Hypothetical past ("si + plus-que-parfait" → conditionnel passé)',
          es: 'Hipotético pasado ("si + plus-que-parfait" → conditionnel passé)',
          fr: 'Hypothèse passée ("si + plus-que-parfait" → conditionnel passé)',
          de: 'Hypothetische Vergangenheit ("si + plus-que-parfait" → conditionnel passé)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-026',
    template: 'Si il faisait beau, on {0} pique-niquer au parc.',
    gaps: [
      {
        infinitive: 'aller',
        correctTense: 'conditionnel_present',
        correctForm: 'irait',
        pronoun: 'on',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-027',
    template: 'Si il avait neigé, les routes {0} dangereuses.',
    gaps: [
      {
        infinitive: 'devenir',
        correctTense: 'conditionnel_passe',
        correctForm: 'seraient devenues',
        pronoun: 'elles',
        explanation: {
          en: 'Hypothetical past ("si + plus-que-parfait" → conditionnel passé, être verb)',
          es: 'Hipotético pasado ("si + plus-que-parfait" → conditionnel passé, verbo con être)',
          fr: 'Hypothèse passée ("si + plus-que-parfait" → conditionnel passé, verbe avec être)',
          de: 'Hypothetische Vergangenheit ("si + plus-que-parfait" → conditionnel passé, être-Verb)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-028',
    template: 'Si tu mangeais moins de sucre, tu {0} mieux.',
    gaps: [
      {
        infinitive: 'dormir',
        correctTense: 'conditionnel_present',
        correctForm: 'dormirais',
        pronoun: 'tu',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-029',
    template: 'Si j\'avais eu plus de courage, je lui {0} la vérité.',
    gaps: [
      {
        infinitive: 'dire',
        correctTense: 'conditionnel_passe',
        correctForm: 'aurais dit',
        pronoun: 'je',
        explanation: {
          en: 'Hypothetical past ("si + plus-que-parfait" → conditionnel passé)',
          es: 'Hipotético pasado ("si + plus-que-parfait" → conditionnel passé)',
          fr: 'Hypothèse passée ("si + plus-que-parfait" → conditionnel passé)',
          de: 'Hypothetische Vergangenheit ("si + plus-que-parfait" → conditionnel passé)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
  {
    id: 'fr-conditional-030',
    template: 'Si vous connaissiez la ville, vous {0} le chemin le plus court.',
    gaps: [
      {
        infinitive: 'prendre',
        correctTense: 'conditionnel_present',
        correctForm: 'prendriez',
        pronoun: 'vous',
        explanation: {
          en: 'Hypothetical present ("si + imparfait" → conditionnel présent)',
          es: 'Hipotético presente ("si + imparfait" → conditionnel présent)',
          fr: 'Hypothèse présente ("si + imparfait" → conditionnel présent)',
          de: 'Hypothetische Gegenwart ("si + imparfait" → conditionnel présent)',
        },
      },
    ],
    category: 'conditional',
    language: 'fr',
  },
];
