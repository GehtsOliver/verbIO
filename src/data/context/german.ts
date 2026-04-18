import { ContextSentence } from '../../types';

export const germanContextSentences: ContextSentence[] = [
  // ============================================================
  // CATEGORY: PAST (Präteritum, Perfekt, Plusquamperfekt)
  // ============================================================

  {
    id: 'de-past-001',
    template: 'Gestern {0} ich den ganzen Tag.',
    gaps: [{ infinitive: 'arbeiten', correctTense: 'praeteritum', correctForm: 'arbeitete', pronoun: 'ich', explanation: { en: 'Completed past action (gestern) → Präteritum', es: 'Acción pasada completada (gestern) → Präteritum', fr: 'Action passée terminée (gestern) → Präteritum', de: 'Abgeschlossene Handlung in der Vergangenheit (gestern) → Präteritum' } }],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-002',
    template: 'Er {0} gestern nach Berlin {1}.',
    gaps: [
      { infinitive: 'gehen', correctTense: 'perfekt', correctForm: 'ist', pronoun: 'er', explanation: { en: 'Auxiliary "sein" for movement verbs in Perfekt.', es: 'Auxiliar "sein" para verbos de movimiento en Perfekt.', fr: 'Auxiliaire "sein" pour les verbes de mouvement au Perfekt.', de: 'Hilfsverb "sein" bei Bewegungsverben im Perfekt.' } },
      { infinitive: 'gehen', correctTense: 'perfekt', correctForm: 'gegangen', pronoun: 'er', explanation: { en: 'Past participle of "gehen" in Perfekt.', es: 'Participio pasado de "gehen" en Perfekt.', fr: 'Participe passé de "gehen" au Perfekt.', de: 'Partizip II von "gehen" im Perfekt.' } },
    ],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-003',
    template: 'Bevor sie ankam, {0} er schon {1}.',
    gaps: [
      { infinitive: 'haben', correctTense: 'plusquamperfekt', correctForm: 'hatte', pronoun: 'er', explanation: { en: 'Plusquamperfekt for an action completed before another past action.', es: 'Plusquamperfekt para una acción completada antes de otra pasada.', fr: 'Plusquamperfekt pour une action achevée avant une autre action passée.', de: 'Plusquamperfekt für eine Handlung, die vor einer anderen vergangenen Handlung abgeschlossen war.' } },
      { infinitive: 'essen', correctTense: 'plusquamperfekt', correctForm: 'gegessen', pronoun: 'er', explanation: { en: 'Past participle as part of Plusquamperfekt construction.', es: 'Participio pasado como parte de la construcción Plusquamperfekt.', fr: 'Participe passé dans la construction du Plusquamperfekt.', de: 'Partizip II als Teil der Plusquamperfekt-Konstruktion.' } },
    ],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-004',
    template: 'Sie {0} früher jeden Tag Klavier.',
    gaps: [{ infinitive: 'spielen', correctTense: 'praeteritum', correctForm: 'spielte', pronoun: 'sie', explanation: { en: 'Habitual past action (früher, jeden Tag) → Präteritum', es: 'Acción habitual pasada (früher, jeden Tag) → Präteritum', fr: 'Action habituelle au passé (früher, jeden Tag) → Präteritum', de: 'Gewohnheitsmäßige Handlung in der Vergangenheit (früher, jeden Tag) → Präteritum' } }],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-005',
    template: 'Letztes Jahr {0} wir eine lange Reise.',
    gaps: [{ infinitive: 'machen', correctTense: 'praeteritum', correctForm: 'machten', pronoun: 'wir', explanation: { en: 'Completed past action (letztes Jahr) → Präteritum', es: 'Acción pasada completada (letztes Jahr) → Präteritum', fr: 'Action passée terminée (letztes Jahr) → Präteritum', de: 'Abgeschlossene Handlung (letztes Jahr) → Präteritum' } }],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-006',
    template: 'Ich {0} gestern einen spannenden Film {1}.',
    gaps: [
      { infinitive: 'sehen', correctTense: 'perfekt', correctForm: 'habe', pronoun: 'ich', explanation: { en: 'Auxiliary "haben" in spoken past (Perfekt).', es: 'Auxiliar "haben" en el pasado hablado (Perfekt).', fr: 'Auxiliaire "haben" au passé oral (Perfekt).', de: 'Hilfsverb "haben" im gesprochenen Perfekt.' } },
      { infinitive: 'sehen', correctTense: 'perfekt', correctForm: 'gesehen', pronoun: 'ich', explanation: { en: 'Past participle of "sehen" in Perfekt.', es: 'Participio pasado de "sehen" en Perfekt.', fr: 'Participe passé de "sehen" au Perfekt.', de: 'Partizip II von "sehen" im Perfekt.' } },
    ],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-007',
    template: 'Er {0} als Kind immer viel.',
    gaps: [{ infinitive: 'lesen', correctTense: 'praeteritum', correctForm: 'las', pronoun: 'er', explanation: { en: 'Habitual past action (als Kind, immer) → Präteritum', es: 'Acción habitual pasada (als Kind, immer) → Präteritum', fr: 'Action habituelle au passé (als Kind, immer) → Präteritum', de: 'Gewohnheitsmäßige Handlung (als Kind, immer) → Präteritum' } }],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-008',
    template: 'Sie {0} den Brief schon {1}, bevor er anrief.',
    gaps: [
      { infinitive: 'schreiben', correctTense: 'plusquamperfekt', correctForm: 'hatte', pronoun: 'sie', explanation: { en: 'Plusquamperfekt: action completed before another past event (bevor).', es: 'Plusquamperfekt: acción completada antes de otro evento pasado (bevor).', fr: 'Plusquamperfekt : action achevée avant un autre événement passé (bevor).', de: 'Plusquamperfekt: Handlung vor einem anderen vergangenen Ereignis abgeschlossen (bevor).' } },
      { infinitive: 'schreiben', correctTense: 'plusquamperfekt', correctForm: 'geschrieben', pronoun: 'sie', explanation: { en: 'Past participle of "schreiben" in Plusquamperfekt.', es: 'Participio pasado de "schreiben" en Plusquamperfekt.', fr: 'Participe passé de "schreiben" au Plusquamperfekt.', de: 'Partizip II von "schreiben" im Plusquamperfekt.' } },
    ],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-009',
    template: 'Wir {0} letzten Sommer am Meer.',
    gaps: [{ infinitive: 'sein', correctTense: 'praeteritum', correctForm: 'waren', pronoun: 'wir', explanation: { en: 'Past state (letzten Sommer) → Präteritum', es: 'Estado pasado (letzten Sommer) → Präteritum', fr: 'État passé (letzten Sommer) → Präteritum', de: 'Vergangener Zustand (letzten Sommer) → Präteritum' } }],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-010',
    template: 'Die Gäste {0} gestern Abend spät {1}.',
    gaps: [
      { infinitive: 'kommen', correctTense: 'perfekt', correctForm: 'sind', pronoun: 'sie/Sie', explanation: { en: 'Auxiliary "sein" for movement verbs in Perfekt.', es: 'Auxiliar "sein" para verbos de movimiento en Perfekt.', fr: 'Auxiliaire "sein" pour les verbes de mouvement au Perfekt.', de: 'Hilfsverb "sein" bei Bewegungsverben im Perfekt.' } },
      { infinitive: 'kommen', correctTense: 'perfekt', correctForm: 'gekommen', pronoun: 'sie/Sie', explanation: { en: 'Past participle of "kommen" in Perfekt.', es: 'Participio pasado de "kommen" en Perfekt.', fr: 'Participe passé de "kommen" au Perfekt.', de: 'Partizip II von "kommen" im Perfekt.' } },
    ],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-011',
    template: 'Er {0} mir das Buch zurück.',
    gaps: [{ infinitive: 'geben', correctTense: 'praeteritum', correctForm: 'gab', pronoun: 'er', explanation: { en: 'Completed punctual action in the past → Präteritum', es: 'Acción puntual completada en el pasado → Präteritum', fr: 'Action ponctuelle terminée au passé → Präteritum', de: 'Abgeschlossene punktuelle Handlung → Präteritum' } }],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-012',
    template: 'Wir {0} gestern lange miteinander {1}.',
    gaps: [
      { infinitive: 'sprechen', correctTense: 'perfekt', correctForm: 'haben', pronoun: 'wir', explanation: { en: 'Auxiliary "haben" in spoken past (Perfekt).', es: 'Auxiliar "haben" en el pasado hablado (Perfekt).', fr: 'Auxiliaire "haben" au passé oral (Perfekt).', de: 'Hilfsverb "haben" im gesprochenen Perfekt.' } },
      { infinitive: 'sprechen', correctTense: 'perfekt', correctForm: 'gesprochen', pronoun: 'wir', explanation: { en: 'Past participle of "sprechen" in Perfekt.', es: 'Participio pasado de "sprechen" en Perfekt.', fr: 'Participe passé de "sprechen" au Perfekt.', de: 'Partizip II von "sprechen" im Perfekt.' } },
    ],
    category: 'past',
    language: 'de',
  },

  // ============================================================
  // CATEGORY: PRESENT (Präsens)
  // ============================================================

  {
    id: 'de-pres-001',
    template: 'Ich {0} jeden Tag zur Arbeit.',
    gaps: [{ infinitive: 'gehen', correctTense: 'praesens', correctForm: 'gehe', pronoun: 'ich', explanation: { en: 'Habitual present action (jeden Tag) → Präsens', es: 'Acción habitual en el presente (jeden Tag) → Präsens', fr: 'Action habituelle au présent (jeden Tag) → Präsens', de: 'Gewohnheitsmäßige Handlung (jeden Tag) → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-002',
    template: 'Er {0} sehr gut Deutsch.',
    gaps: [{ infinitive: 'sprechen', correctTense: 'praesens', correctForm: 'spricht', pronoun: 'er', explanation: { en: 'Permanent ability/characteristic → Präsens', es: 'Capacidad o característica permanente → Präsens', fr: 'Capacité ou caractéristique permanente → Präsens', de: 'Dauerhafte Fähigkeit/Eigenschaft → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-003',
    template: 'Wir {0} gerade ein Buch.',
    gaps: [{ infinitive: 'schreiben', correctTense: 'praesens', correctForm: 'schreiben', pronoun: 'wir', explanation: { en: 'Action happening right now (gerade) → Präsens', es: 'Acción que ocurre ahora mismo (gerade) → Präsens', fr: 'Action en cours maintenant (gerade) → Präsens', de: 'Handlung, die gerade stattfindet (gerade) → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-004',
    template: 'Sie {0} jeden Morgen ein Brötchen.',
    gaps: [{ infinitive: 'essen', correctTense: 'praesens', correctForm: 'isst', pronoun: 'sie', explanation: { en: 'Habitual daily action (jeden Morgen) → Präsens', es: 'Acción habitual diaria (jeden Morgen) → Präsens', fr: 'Action habituelle quotidienne (jeden Morgen) → Präsens', de: 'Tägliche Gewohnheit (jeden Morgen) → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-005',
    template: 'Die Erde {0} rund.',
    gaps: [{ infinitive: 'sein', correctTense: 'praesens', correctForm: 'ist', pronoun: 'er/sie/es', explanation: { en: 'General scientific truth → Präsens', es: 'Verdad científica general → Präsens', fr: 'Vérité scientifique générale → Präsens', de: 'Allgemeine wissenschaftliche Tatsache → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-006',
    template: 'Er {0} bei einer großen Bank.',
    gaps: [{ infinitive: 'arbeiten', correctTense: 'praesens', correctForm: 'arbeitet', pronoun: 'er', explanation: { en: 'Current ongoing state/job → Präsens', es: 'Estado o trabajo actual → Präsens', fr: 'État ou emploi actuel → Präsens', de: 'Aktueller Zustand/Beruf → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-007',
    template: 'Ich {0} gerade einen spannenden Roman.',
    gaps: [{ infinitive: 'lesen', correctTense: 'praesens', correctForm: 'lese', pronoun: 'ich', explanation: { en: 'Action in progress right now (gerade) → Präsens', es: 'Acción en progreso ahora (gerade) → Präsens', fr: 'Action en cours maintenant (gerade) → Präsens', de: 'Handlung, die gerade stattfindet (gerade) → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-008',
    template: 'Wir {0} immer den Bus zur Arbeit.',
    gaps: [{ infinitive: 'nehmen', correctTense: 'praesens', correctForm: 'nehmen', pronoun: 'wir', explanation: { en: 'Habitual action (immer) → Präsens', es: 'Acción habitual (immer) → Präsens', fr: 'Action habituelle (immer) → Präsens', de: 'Gewohnheitsmäßige Handlung (immer) → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-009',
    template: '{0} du den Vogel auf dem Baum?',
    gaps: [{ infinitive: 'sehen', correctTense: 'praesens', correctForm: 'Siehst', pronoun: 'du', explanation: { en: 'Question about current moment → Präsens', es: 'Pregunta sobre el momento actual → Präsens', fr: 'Question sur le moment présent → Präsens', de: 'Frage über den aktuellen Moment → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-010',
    template: 'Der Zug {0} um 15 Uhr an.',
    gaps: [{ infinitive: 'kommen', correctTense: 'praesens', correctForm: 'kommt', pronoun: 'er/sie/es', explanation: { en: 'Scheduled future event expressed as Präsens', es: 'Evento futuro programado expresado en Präsens', fr: 'Événement futur programmé exprimé au Präsens', de: 'Geplantes zukünftiges Ereignis im Präsens ausgedrückt' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-011',
    template: '{0} du, wo die Bibliothek {1}?',
    gaps: [
      { infinitive: 'wissen', correctTense: 'praesens', correctForm: 'Weißt', pronoun: 'du', explanation: { en: 'Question about current knowledge → Präsens', es: 'Pregunta sobre conocimiento actual → Präsens', fr: 'Question sur un savoir actuel → Präsens', de: 'Frage über aktuelles Wissen → Präsens' } },
      { infinitive: 'sein', correctTense: 'praesens', correctForm: 'ist', pronoun: 'er/sie/es', explanation: { en: 'Stating a fact/location → Präsens', es: 'Expresar un hecho/ubicación → Präsens', fr: 'Exprimer un fait/emplacement → Präsens', de: 'Tatsache/Ort ausdrücken → Präsens' } },
    ],
    category: 'present',
    language: 'de',
  },

  // ============================================================
  // CATEGORY: FUTURE (Futur I, Futur II, Präsens mit Zukunftsbezug)
  // ============================================================

  {
    id: 'de-fut-001',
    template: 'Morgen {0} ich nach München {1}.',
    gaps: [
      { infinitive: 'gehen', correctTense: 'futur_i', correctForm: 'werde', pronoun: 'ich', explanation: { en: 'Auxiliary "werden" for Futur I.', es: 'Auxiliar "werden" para Futur I.', fr: 'Auxiliaire "werden" pour le Futur I.', de: 'Hilfsverb "werden" im Futur I.' } },
      { infinitive: 'gehen', correctTense: 'futur_i', correctForm: 'gehen', pronoun: 'ich', explanation: { en: 'Infinitive at end of clause in Futur I.', es: 'Infinitivo al final de la oración en Futur I.', fr: 'Infinitif en fin de proposition au Futur I.', de: 'Infinitiv am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-002',
    template: 'Bis nächste Woche {0} wir das Projekt abgeschlossen {1}.',
    gaps: [
      { infinitive: 'haben', correctTense: 'futur_ii', correctForm: 'werden', pronoun: 'wir', explanation: { en: 'Auxiliary "werden" for Futur II (completed by future point).', es: 'Auxiliar "werden" para Futur II (completado en un punto futuro).', fr: 'Auxiliaire "werden" pour le Futur II (achevé à un moment futur).', de: 'Hilfsverb "werden" im Futur II (bis zu einem zukünftigen Zeitpunkt abgeschlossen).' } },
      { infinitive: 'haben', correctTense: 'futur_ii', correctForm: 'haben', pronoun: 'wir', explanation: { en: '"haben" completes the Futur II construction (werden + Partizip II + haben).', es: '"haben" completa la construcción Futur II (werden + Partizip II + haben).', fr: '"haben" complète la construction du Futur II (werden + Partizip II + haben).', de: '"haben" vervollständigt die Futur-II-Konstruktion (werden + Partizip II + haben).' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-003',
    template: 'Sie {0} nächstes Jahr Medizin studieren.',
    gaps: [{ infinitive: 'wollen', correctTense: 'praesens', correctForm: 'will', pronoun: 'sie', explanation: { en: 'Präsens of "wollen" for future intention.', es: 'Präsens de "wollen" para intención futura.', fr: 'Präsens de "wollen" pour une intention future.', de: 'Präsens von "wollen" für eine zukünftige Absicht.' } }],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-004',
    template: 'Nächstes Jahr {0} wir ein Haus {1}.',
    gaps: [
      { infinitive: 'bauen', correctTense: 'futur_i', correctForm: 'werden', pronoun: 'wir', explanation: { en: 'Auxiliary "werden" for planned future action → Futur I', es: 'Auxiliar "werden" para acción futura planificada → Futur I', fr: 'Auxiliaire "werden" pour une action future planifiée → Futur I', de: 'Hilfsverb "werden" für geplante zukünftige Handlung → Futur I' } },
      { infinitive: 'bauen', correctTense: 'futur_i', correctForm: 'bauen', pronoun: 'wir', explanation: { en: 'Infinitive at end of clause in Futur I.', es: 'Infinitivo al final de la oración en Futur I.', fr: 'Infinitif en fin de proposition au Futur I.', de: 'Infinitiv am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-005',
    template: 'Morgen {0} er uns besuchen.',
    gaps: [{ infinitive: 'kommen', correctTense: 'praesens', correctForm: 'kommt', pronoun: 'er', explanation: { en: 'Präsens with future time marker (morgen) — very common in German.', es: 'Präsens con marcador temporal futuro (morgen) — muy común en alemán.', fr: 'Präsens avec marqueur temporel futur (morgen) — très courant en allemand.', de: 'Präsens mit Zukunftsmarker (morgen) — im Deutschen sehr gebräuchlich.' } }],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-006',
    template: 'Es {0} morgen wahrscheinlich {1}.',
    gaps: [
      { infinitive: 'regnen', correctTense: 'futur_i', correctForm: 'wird', pronoun: 'er/sie/es', explanation: { en: 'Auxiliary "werden" for weather prediction → Futur I', es: 'Auxiliar "werden" para predicción del tiempo → Futur I', fr: 'Auxiliaire "werden" pour prévision météo → Futur I', de: 'Hilfsverb "werden" für Wettervorhersage → Futur I' } },
      { infinitive: 'regnen', correctTense: 'futur_i', correctForm: 'regnen', pronoun: 'er/sie/es', explanation: { en: 'Infinitive at end of clause in Futur I.', es: 'Infinitivo al final de la oración en Futur I.', fr: 'Infinitif en fin de proposition au Futur I.', de: 'Infinitiv am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-007',
    template: 'Bis Freitag {0} sie die Arbeit erledigt {1}.',
    gaps: [
      { infinitive: 'haben', correctTense: 'futur_ii', correctForm: 'wird', pronoun: 'sie', explanation: { en: 'Auxiliary "werden" for Futur II (completed by Friday).', es: 'Auxiliar "werden" para Futur II (completado para el viernes).', fr: 'Auxiliaire "werden" pour le Futur II (achevé d\'ici vendredi).', de: 'Hilfsverb "werden" im Futur II (bis Freitag abgeschlossen).' } },
      { infinitive: 'haben', correctTense: 'futur_ii', correctForm: 'haben', pronoun: 'sie', explanation: { en: '"haben" completes the Futur II construction.', es: '"haben" completa la construcción Futur II.', fr: '"haben" complète la construction du Futur II.', de: '"haben" vervollständigt die Futur-II-Konstruktion.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-008',
    template: 'Nächste Woche {0} du die Ergebnisse.',
    gaps: [{ infinitive: 'bekommen', correctTense: 'praesens', correctForm: 'bekommst', pronoun: 'du', explanation: { en: 'Präsens with future time marker (nächste Woche) — common in German.', es: 'Präsens con marcador temporal futuro (nächste Woche) — común en alemán.', fr: 'Präsens avec marqueur temporel futur (nächste Woche) — courant en allemand.', de: 'Präsens mit Zukunftsmarker (nächste Woche) — im Deutschen gebräuchlich.' } }],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-009',
    template: 'In zehn Jahren {0} die Technologie ganz anders {1}.',
    gaps: [
      { infinitive: 'sein', correctTense: 'futur_i', correctForm: 'wird', pronoun: 'er/sie/es', explanation: { en: 'Auxiliary "werden" for prediction about the future → Futur I', es: 'Auxiliar "werden" para predicción sobre el futuro → Futur I', fr: 'Auxiliaire "werden" pour une prédiction future → Futur I', de: 'Hilfsverb "werden" für Zukunftsvorhersage → Futur I' } },
      { infinitive: 'sein', correctTense: 'futur_i', correctForm: 'sein', pronoun: 'er/sie/es', explanation: { en: 'Infinitive "sein" at end of clause in Futur I.', es: 'Infinitivo "sein" al final de la oración en Futur I.', fr: 'Infinitif "sein" en fin de proposition au Futur I.', de: 'Infinitiv "sein" am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-010',
    template: 'Ich {0} dir morgen bei der Arbeit {1}.',
    gaps: [
      { infinitive: 'helfen', correctTense: 'futur_i', correctForm: 'werde', pronoun: 'ich', explanation: { en: 'Auxiliary "werden" for promise about the future → Futur I', es: 'Auxiliar "werden" para promesa sobre el futuro → Futur I', fr: 'Auxiliaire "werden" pour une promesse future → Futur I', de: 'Hilfsverb "werden" für ein Zukunftsversprechen → Futur I' } },
      { infinitive: 'helfen', correctTense: 'futur_i', correctForm: 'helfen', pronoun: 'ich', explanation: { en: 'Infinitive at end of clause in Futur I.', es: 'Infinitivo al final de la oración en Futur I.', fr: 'Infinitif en fin de proposition au Futur I.', de: 'Infinitiv am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-011',
    template: 'Übermorgen {0} ich nach Hamburg.',
    gaps: [{ infinitive: 'fahren', correctTense: 'praesens', correctForm: 'fahre', pronoun: 'ich', explanation: { en: 'Präsens with future time marker (übermorgen) — very common in German.', es: 'Präsens con marcador temporal futuro (übermorgen) — muy común en alemán.', fr: 'Präsens avec marqueur temporel futur (übermorgen) — très courant en allemand.', de: 'Präsens mit Zukunftsmarker (übermorgen) — im Deutschen sehr gebräuchlich.' } }],
    category: 'future',
    language: 'de',
  },

  // ============================================================
  // CATEGORY: SUBJUNCTIVE (Konjunktiv I, Konjunktiv II)
  // ============================================================

  {
    id: 'de-subj-001',
    template: 'Wenn ich reich {0}, {1} ich ein Haus kaufen.',
    gaps: [
      { infinitive: 'sein', correctTense: 'konjunktiv_ii', correctForm: 'wäre', pronoun: 'ich', explanation: { en: 'Konjunktiv II for unreal/hypothetical conditions.', es: 'Konjunktiv II para condiciones irreales/hipotéticas.', fr: 'Konjunktiv II pour des conditions irréelles/hypothétiques.', de: 'Konjunktiv II für irreale/hypothetische Bedingungen.' } },
      { infinitive: 'können', correctTense: 'konjunktiv_ii', correctForm: 'könnte', pronoun: 'ich', explanation: { en: 'Konjunktiv II in the main clause of an unreal conditional.', es: 'Konjunktiv II en la cláusula principal de un condicional irreal.', fr: 'Konjunktiv II dans la proposition principale d\'une condition irréelle.', de: 'Konjunktiv II im Hauptsatz eines irrealen Konditionalsatzes.' } },
    ],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-002',
    template: 'Er sagte, er {0} krank.',
    gaps: [{ infinitive: 'sein', correctTense: 'konjunktiv_i', correctForm: 'sei', pronoun: 'er', explanation: { en: 'Konjunktiv I for indirect speech (reported speech).', es: 'Konjunktiv I para el discurso indirecto.', fr: 'Konjunktiv I pour le discours indirect.', de: 'Konjunktiv I für die indirekte Rede.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-003',
    template: 'Ich {0} gern mehr Zeit.',
    gaps: [{ infinitive: 'haben', correctTense: 'konjunktiv_ii', correctForm: 'hätte', pronoun: 'ich', explanation: { en: 'Konjunktiv II for expressing wishes.', es: 'Konjunktiv II para expresar deseos.', fr: 'Konjunktiv II pour exprimer des souhaits.', de: 'Konjunktiv II zum Ausdruck von Wünschen.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-004',
    template: 'Sie behauptete, sie {0} nichts davon.',
    gaps: [{ infinitive: 'wissen', correctTense: 'konjunktiv_i', correctForm: 'wisse', pronoun: 'sie', explanation: { en: 'Konjunktiv I for indirect speech (behauptete).', es: 'Konjunktiv I para el discurso indirecto (behauptete).', fr: 'Konjunktiv I pour le discours indirect (behauptete).', de: 'Konjunktiv I für die indirekte Rede (behauptete).' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-005',
    template: 'Wenn wir mehr Geld {0}, {1} wir öfter verreisen.',
    gaps: [
      { infinitive: 'haben', correctTense: 'konjunktiv_ii', correctForm: 'hätten', pronoun: 'wir', explanation: { en: 'Konjunktiv II for hypothetical condition (wenn).', es: 'Konjunktiv II para condición hipotética (wenn).', fr: 'Konjunktiv II pour une condition hypothétique (wenn).', de: 'Konjunktiv II für hypothetische Bedingung (wenn).' } },
      { infinitive: 'können', correctTense: 'konjunktiv_ii', correctForm: 'könnten', pronoun: 'wir', explanation: { en: 'Konjunktiv II in the result clause of an unreal conditional.', es: 'Konjunktiv II en la cláusula de resultado de un condicional irreal.', fr: 'Konjunktiv II dans la proposition de résultat d\'un irréel.', de: 'Konjunktiv II im Hauptsatz eines irrealen Konditionalsatzes.' } },
    ],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-006',
    template: 'Der Minister erklärte, die Lage {0} unter Kontrolle.',
    gaps: [{ infinitive: 'sein', correctTense: 'konjunktiv_i', correctForm: 'sei', pronoun: 'er/sie/es', explanation: { en: 'Konjunktiv I for reported speech in news/formal contexts.', es: 'Konjunktiv I para discurso indirecto en contextos formales.', fr: 'Konjunktiv I pour le discours rapporté en contexte formel.', de: 'Konjunktiv I für indirekte Rede in Nachrichten/formellen Kontexten.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-007',
    template: 'An deiner Stelle {0} ich sofort zum Arzt.',
    gaps: [{ infinitive: 'gehen', correctTense: 'konjunktiv_ii', correctForm: 'ginge', pronoun: 'ich', explanation: { en: 'Konjunktiv II for hypothetical advice (an deiner Stelle).', es: 'Konjunktiv II para consejo hipotético (an deiner Stelle).', fr: 'Konjunktiv II pour un conseil hypothétique (an deiner Stelle).', de: 'Konjunktiv II für hypothetischen Rat (an deiner Stelle).' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-008',
    template: 'Die Zeitung berichtete, es {0} viele Verletzte.',
    gaps: [{ infinitive: 'geben', correctTense: 'konjunktiv_i', correctForm: 'gebe', pronoun: 'er/sie/es', explanation: { en: 'Konjunktiv I for reported speech in newspapers.', es: 'Konjunktiv I para discurso indirecto en periódicos.', fr: 'Konjunktiv I pour le discours rapporté dans les journaux.', de: 'Konjunktiv I für indirekte Rede in Zeitungsberichten.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-009',
    template: 'Wenn ich du {0}, {1} ich das nicht machen.',
    gaps: [
      { infinitive: 'sein', correctTense: 'konjunktiv_ii', correctForm: 'wäre', pronoun: 'ich', explanation: { en: 'Konjunktiv II for unreal condition (wenn ich du wäre).', es: 'Konjunktiv II para condición irreal (wenn ich du wäre).', fr: 'Konjunktiv II pour une condition irréelle (wenn ich du wäre).', de: 'Konjunktiv II für irreale Bedingung (wenn ich du wäre).' } },
      { infinitive: 'werden', correctTense: 'konjunktiv_ii', correctForm: 'würde', pronoun: 'ich', explanation: { en: 'Konjunktiv II "würde" form for the result clause.', es: 'Konjunktiv II forma "würde" para la cláusula de resultado.', fr: 'Konjunktiv II forme "würde" pour la proposition de résultat.', de: 'Konjunktiv II "würde"-Form im Hauptsatz.' } },
    ],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-010',
    template: 'Er meinte, er {0} keine Zeit.',
    gaps: [{ infinitive: 'haben', correctTense: 'konjunktiv_i', correctForm: 'habe', pronoun: 'er', explanation: { en: 'Konjunktiv I for indirect speech (meinte).', es: 'Konjunktiv I para el discurso indirecto (meinte).', fr: 'Konjunktiv I pour le discours indirect (meinte).', de: 'Konjunktiv I für die indirekte Rede (meinte).' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-011',
    template: 'Ich {0} mir, es {1} schon Sommer.',
    gaps: [
      { infinitive: 'wünschen', correctTense: 'konjunktiv_ii', correctForm: 'wünschte', pronoun: 'ich', explanation: { en: 'Konjunktiv II for expressing an unrealizable wish.', es: 'Konjunktiv II para expresar un deseo irrealizable.', fr: 'Konjunktiv II pour exprimer un souhait irréalisable.', de: 'Konjunktiv II zum Ausdruck eines unerfüllbaren Wunsches.' } },
      { infinitive: 'sein', correctTense: 'konjunktiv_ii', correctForm: 'wäre', pronoun: 'er/sie/es', explanation: { en: 'Konjunktiv II for the wished-for state.', es: 'Konjunktiv II para el estado deseado.', fr: 'Konjunktiv II pour l\'état souhaité.', de: 'Konjunktiv II für den gewünschten Zustand.' } },
    ],
    category: 'subjunctive',
    language: 'de',
  },

  // ============================================================
  // CATEGORY: IMPERATIVE (Imperativ)
  // ============================================================

  {
    id: 'de-imp-001',
    template: '{0} bitte die Tür!',
    gaps: [{ infinitive: 'schließen', correctTense: 'imperativ_de', correctForm: 'Schließ', pronoun: 'du', explanation: { en: 'Informal imperative (du) — polite request.', es: 'Imperativo informal (du) — petición cortés.', fr: 'Impératif informel (du) — demande polie.', de: 'Informeller Imperativ (du) — höfliche Aufforderung.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-002',
    template: '{0} leise, die Kinder schlafen!',
    gaps: [{ infinitive: 'sein', correctTense: 'imperativ_de', correctForm: 'Seid', pronoun: 'ihr', explanation: { en: 'Imperative (ihr) addressed to a group.', es: 'Imperativo (ihr) dirigido a un grupo.', fr: 'Impératif (ihr) adressé à un groupe.', de: 'Imperativ (ihr) an eine Gruppe gerichtet.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-003',
    template: '{0} mir bitte das Buch!',
    gaps: [{ infinitive: 'geben', correctTense: 'imperativ_de', correctForm: 'Gib', pronoun: 'du', explanation: { en: 'Informal imperative (du) of irregular verb "geben".', es: 'Imperativo informal (du) del verbo irregular "geben".', fr: 'Impératif informel (du) du verbe irrégulier "geben".', de: 'Informeller Imperativ (du) des unregelmäßigen Verbs "geben".' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-004',
    template: '{0} bitte Platz!',
    gaps: [{ infinitive: 'nehmen', correctTense: 'imperativ_de', correctForm: 'Nehmen Sie', pronoun: 'Sie', explanation: { en: 'Formal imperative (Sie) — polite request.', es: 'Imperativo formal (Sie) — petición cortés.', fr: 'Impératif formel (Sie) — demande polie.', de: 'Formeller Imperativ (Sie) — höfliche Aufforderung.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-005',
    template: '{0} nicht so schnell!',
    gaps: [{ infinitive: 'sprechen', correctTense: 'imperativ_de', correctForm: 'Sprich', pronoun: 'du', explanation: { en: 'Informal imperative (du) of "sprechen" — stem vowel change.', es: 'Imperativo informal (du) de "sprechen" — cambio de vocal.', fr: 'Impératif informel (du) de "sprechen" — changement de voyelle.', de: 'Informeller Imperativ (du) von "sprechen" — Stammvokalwechsel.' } }],
    category: 'imperative',
    language: 'de',
  },

  // ============================================================
  // ADDITIONAL PAST SENTENCES (013–030)
  // ============================================================

  {
    id: 'de-past-013',
    template: 'Letztes Jahr {0} wir nach Spanien.',
    gaps: [{ infinitive: 'reisen', correctTense: 'praeteritum', correctForm: 'reisten', pronoun: 'wir', explanation: { en: 'Completed past action (letztes Jahr) → Präteritum', es: 'Acción pasada completada (letztes Jahr) → Präteritum', fr: 'Action passée terminée (letztes Jahr) → Präteritum', de: 'Abgeschlossene Handlung (letztes Jahr) → Präteritum' } }],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-014',
    template: 'Sie {0} den Brief schon {1}.',
    gaps: [
      { infinitive: 'haben', correctTense: 'perfekt', correctForm: 'hat', pronoun: 'sie', explanation: { en: 'Auxiliary "haben" for Perfekt.', es: 'Auxiliar "haben" para el Perfekt.', fr: 'Auxiliaire "haben" pour le Perfekt.', de: 'Hilfsverb "haben" im Perfekt.' } },
      { infinitive: 'schreiben', correctTense: 'perfekt', correctForm: 'geschrieben', pronoun: 'sie', explanation: { en: 'Past participle of "schreiben" in Perfekt.', es: 'Participio pasado de "schreiben" en Perfekt.', fr: 'Participe passé de "schreiben" au Perfekt.', de: 'Partizip II von "schreiben" im Perfekt.' } },
    ],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-015',
    template: 'Als Kind {0} ich oft im See.',
    gaps: [{ infinitive: 'schwimmen', correctTense: 'praeteritum', correctForm: 'schwamm', pronoun: 'ich', explanation: { en: 'Habitual past action (als Kind, oft) → Präteritum', es: 'Acción habitual pasada (als Kind, oft) → Präteritum', fr: 'Action habituelle au passé (als Kind, oft) → Präteritum', de: 'Gewohnheitsmäßige Handlung in der Vergangenheit (als Kind, oft) → Präteritum' } }],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-016',
    template: 'Nachdem er {0} {1}, ging er ins Bett.',
    gaps: [
      { infinitive: 'lesen', correctTense: 'plusquamperfekt', correctForm: 'gelesen', pronoun: 'er', explanation: { en: 'Past participle in Plusquamperfekt — action before another past action.', es: 'Participio pasado en Plusquamperfekt — acción anterior a otra pasada.', fr: 'Participe passé au Plusquamperfekt — action antérieure à une autre.', de: 'Partizip II im Plusquamperfekt — Handlung vor einer anderen vergangenen Handlung.' } },
      { infinitive: 'haben', correctTense: 'plusquamperfekt', correctForm: 'hatte', pronoun: 'er', explanation: { en: 'Auxiliary "haben" in Plusquamperfekt (verb-final in subordinate clause).', es: 'Auxiliar "haben" en Plusquamperfekt (verbo al final en subordinada).', fr: 'Auxiliaire "haben" au Plusquamperfekt (verbe en fin de subordonnée).', de: 'Hilfsverb "haben" im Plusquamperfekt (Verbendstellung im Nebensatz).' } },
    ],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-017',
    template: 'Wir {0} den ganzen Abend Musik.',
    gaps: [{ infinitive: 'hören', correctTense: 'praeteritum', correctForm: 'hörten', pronoun: 'wir', explanation: { en: 'Completed past action → Präteritum', es: 'Acción pasada completada → Präteritum', fr: 'Action passée terminée → Präteritum', de: 'Abgeschlossene Handlung in der Vergangenheit → Präteritum' } }],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-018',
    template: 'Er {0} das Auto letzte Woche {1}.',
    gaps: [
      { infinitive: 'haben', correctTense: 'perfekt', correctForm: 'hat', pronoun: 'er', explanation: { en: 'Auxiliary "haben" in spoken past (Perfekt).', es: 'Auxiliar "haben" en el pasado hablado (Perfekt).', fr: 'Auxiliaire "haben" au passé oral (Perfekt).', de: 'Hilfsverb "haben" im gesprochenen Perfekt.' } },
      { infinitive: 'verkaufen', correctTense: 'perfekt', correctForm: 'verkauft', pronoun: 'er', explanation: { en: 'Past participle of "verkaufen" (inseparable prefix, no ge-).', es: 'Participio pasado de "verkaufen" (prefijo inseparable, sin ge-).', fr: 'Participe passé de "verkaufen" (préfixe inséparable, sans ge-).', de: 'Partizip II von "verkaufen" (untrennbares Präfix, ohne ge-).' } },
    ],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-019',
    template: 'Die Kinder {0} im Garten.',
    gaps: [{ infinitive: 'laufen', correctTense: 'praeteritum', correctForm: 'liefen', pronoun: 'sie', explanation: { en: 'Irregular Präteritum of "laufen" — vowel change.', es: 'Präteritum irregular de "laufen" — cambio vocálico.', fr: 'Präteritum irrégulier de "laufen" — changement de voyelle.', de: 'Unregelmäßiges Präteritum von "laufen" — Vokalwechsel.' } }],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-020',
    template: 'Ich {0} den Schlüssel zu Hause {1}.',
    gaps: [
      { infinitive: 'haben', correctTense: 'perfekt', correctForm: 'habe', pronoun: 'ich', explanation: { en: 'Auxiliary "haben" in Perfekt.', es: 'Auxiliar "haben" en Perfekt.', fr: 'Auxiliaire "haben" au Perfekt.', de: 'Hilfsverb "haben" im Perfekt.' } },
      { infinitive: 'vergessen', correctTense: 'perfekt', correctForm: 'vergessen', pronoun: 'ich', explanation: { en: 'Past participle of "vergessen" (inseparable prefix, no ge-).', es: 'Participio de "vergessen" (prefijo inseparable, sin ge-).', fr: 'Participe passé de "vergessen" (préfixe inséparable, sans ge-).', de: 'Partizip II von "vergessen" (untrennbares Präfix, ohne ge-).' } },
    ],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-021',
    template: 'Er {0} den ganzen Tag nichts.',
    gaps: [{ infinitive: 'trinken', correctTense: 'praeteritum', correctForm: 'trank', pronoun: 'er', explanation: { en: 'Irregular Präteritum of "trinken".', es: 'Präteritum irregular de "trinken".', fr: 'Präteritum irrégulier de "trinken".', de: 'Unregelmäßiges Präteritum von "trinken".' } }],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-022',
    template: 'Bevor der Zug {0} {1}, rannten sie zum Bahnsteig.',
    gaps: [
      { infinitive: 'abfahren', correctTense: 'plusquamperfekt', correctForm: 'abgefahren', pronoun: 'er', explanation: { en: 'Past participle of separable verb "abfahren" in Plusquamperfekt.', es: 'Participio de verbo separable "abfahren" en Plusquamperfekt.', fr: 'Participe passé du verbe séparable "abfahren" au Plusquamperfekt.', de: 'Partizip II des trennbaren Verbs "abfahren" im Plusquamperfekt.' } },
      { infinitive: 'sein', correctTense: 'plusquamperfekt', correctForm: 'war', pronoun: 'er', explanation: { en: 'Auxiliary "sein" for movement verbs in Plusquamperfekt (verb-final).', es: 'Auxiliar "sein" para verbos de movimiento en Plusquamperfekt.', fr: 'Auxiliaire "sein" pour verbes de mouvement au Plusquamperfekt.', de: 'Hilfsverb "sein" bei Bewegungsverben im Plusquamperfekt (Verbendstellung).' } },
    ],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-023',
    template: 'Ihr {0} die Aufgabe nicht rechtzeitig.',
    gaps: [{ infinitive: 'schaffen', correctTense: 'praeteritum', correctForm: 'schafftet', pronoun: 'ihr', explanation: { en: 'Completed past action → Präteritum (ihr form).', es: 'Acción pasada completada → Präteritum (forma ihr).', fr: 'Action passée terminée → Präteritum (forme ihr).', de: 'Abgeschlossene Handlung → Präteritum (ihr-Form).' } }],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-024',
    template: 'Du {0} mir gestern sehr {1}.',
    gaps: [
      { infinitive: 'haben', correctTense: 'perfekt', correctForm: 'hast', pronoun: 'du', explanation: { en: 'Auxiliary "haben" in Perfekt (du form).', es: 'Auxiliar "haben" en Perfekt (forma du).', fr: 'Auxiliaire "haben" au Perfekt (forme du).', de: 'Hilfsverb "haben" im Perfekt (du-Form).' } },
      { infinitive: 'helfen', correctTense: 'perfekt', correctForm: 'geholfen', pronoun: 'du', explanation: { en: 'Irregular past participle of "helfen".', es: 'Participio irregular de "helfen".', fr: 'Participe passé irrégulier de "helfen".', de: 'Unregelmäßiges Partizip II von "helfen".' } },
    ],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-025',
    template: 'Der Hund {0} die ganze Nacht.',
    gaps: [{ infinitive: 'bellen', correctTense: 'praeteritum', correctForm: 'bellte', pronoun: 'er', explanation: { en: 'Regular Präteritum of "bellen".', es: 'Präteritum regular de "bellen".', fr: 'Präteritum régulier de "bellen".', de: 'Regelmäßiges Präteritum von "bellen".' } }],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-026',
    template: 'Wir {0} am Wochenende ins Theater {1}.',
    gaps: [
      { infinitive: 'sein', correctTense: 'perfekt', correctForm: 'sind', pronoun: 'wir', explanation: { en: 'Auxiliary "sein" for movement verbs in Perfekt.', es: 'Auxiliar "sein" para verbos de movimiento en Perfekt.', fr: 'Auxiliaire "sein" pour les verbes de mouvement au Perfekt.', de: 'Hilfsverb "sein" bei Bewegungsverben im Perfekt.' } },
      { infinitive: 'gehen', correctTense: 'perfekt', correctForm: 'gegangen', pronoun: 'wir', explanation: { en: 'Past participle of "gehen" in Perfekt.', es: 'Participio pasado de "gehen" en Perfekt.', fr: 'Participe passé de "gehen" au Perfekt.', de: 'Partizip II von "gehen" im Perfekt.' } },
    ],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-027',
    template: 'Es {0} den ganzen Tag.',
    gaps: [{ infinitive: 'regnen', correctTense: 'praeteritum', correctForm: 'regnete', pronoun: 'es', explanation: { en: 'Weather expression in Präteritum.', es: 'Expresión meteorológica en Präteritum.', fr: 'Expression météo au Präteritum.', de: 'Wetterausdruck im Präteritum.' } }],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-028',
    template: 'Nachdem wir {0} {1}, gingen wir spazieren.',
    gaps: [
      { infinitive: 'essen', correctTense: 'plusquamperfekt', correctForm: 'gegessen', pronoun: 'wir', explanation: { en: 'Past participle in Plusquamperfekt — action completed before going for a walk.', es: 'Participio en Plusquamperfekt — acción completada antes del paseo.', fr: 'Participe passé au Plusquamperfekt — action achevée avant la promenade.', de: 'Partizip II im Plusquamperfekt — Handlung vor dem Spaziergang abgeschlossen.' } },
      { infinitive: 'haben', correctTense: 'plusquamperfekt', correctForm: 'hatten', pronoun: 'wir', explanation: { en: 'Auxiliary "haben" in Plusquamperfekt (verb-final in subordinate clause).', es: 'Auxiliar "haben" en Plusquamperfekt (verbo al final en subordinada).', fr: 'Auxiliaire "haben" au Plusquamperfekt (verbe en fin de subordonnée).', de: 'Hilfsverb "haben" im Plusquamperfekt (Verbendstellung im Nebensatz).' } },
    ],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-029',
    template: 'Er {0} plötzlich auf und {1} den Raum.',
    gaps: [
      { infinitive: 'stehen', correctTense: 'praeteritum', correctForm: 'stand', pronoun: 'er', explanation: { en: 'Irregular Präteritum of "stehen".', es: 'Präteritum irregular de "stehen".', fr: 'Präteritum irrégulier de "stehen".', de: 'Unregelmäßiges Präteritum von "stehen".' } },
      { infinitive: 'verlassen', correctTense: 'praeteritum', correctForm: 'verließ', pronoun: 'er', explanation: { en: 'Irregular Präteritum of "verlassen".', es: 'Präteritum irregular de "verlassen".', fr: 'Präteritum irrégulier de "verlassen".', de: 'Unregelmäßiges Präteritum von "verlassen".' } },
    ],
    category: 'past',
    language: 'de',
  },
  {
    id: 'de-past-030',
    template: 'Sie {0} das Geschenk mit Freude {1}.',
    gaps: [
      { infinitive: 'haben', correctTense: 'perfekt', correctForm: 'haben', pronoun: 'sie', explanation: { en: 'Auxiliary "haben" in Perfekt (sie/plural).', es: 'Auxiliar "haben" en Perfekt (sie/plural).', fr: 'Auxiliaire "haben" au Perfekt (sie/pluriel).', de: 'Hilfsverb "haben" im Perfekt (sie/Plural).' } },
      { infinitive: 'annehmen', correctTense: 'perfekt', correctForm: 'angenommen', pronoun: 'sie', explanation: { en: 'Past participle of separable verb "annehmen".', es: 'Participio del verbo separable "annehmen".', fr: 'Participe passé du verbe séparable "annehmen".', de: 'Partizip II des trennbaren Verbs "annehmen".' } },
    ],
    category: 'past',
    language: 'de',
  },

  // ============================================================
  // ADDITIONAL PRESENT SENTENCES (012–030)
  // ============================================================

  {
    id: 'de-pres-012',
    template: 'Er {0} jeden Morgen Kaffee.',
    gaps: [{ infinitive: 'trinken', correctTense: 'praesens', correctForm: 'trinkt', pronoun: 'er', explanation: { en: 'Habitual present action → Präsens', es: 'Acción habitual presente → Präsens', fr: 'Action habituelle au présent → Präsens', de: 'Gewohnheitsmäßige Handlung → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-013',
    template: 'Wir {0} am Wochenende unsere Großeltern.',
    gaps: [{ infinitive: 'besuchen', correctTense: 'praesens', correctForm: 'besuchen', pronoun: 'wir', explanation: { en: 'Regular present action → Präsens', es: 'Acción presente regular → Präsens', fr: 'Action régulière au présent → Präsens', de: 'Regelmäßige Handlung → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-014',
    template: 'Du {0} sehr gut Deutsch.',
    gaps: [{ infinitive: 'sprechen', correctTense: 'praesens', correctForm: 'sprichst', pronoun: 'du', explanation: { en: 'Stem vowel change e→i in Präsens (du form).', es: 'Cambio de vocal e→i en Präsens (forma du).', fr: 'Changement de voyelle e→i au Präsens (forme du).', de: 'Stammvokalwechsel e→i im Präsens (du-Form).' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-015',
    template: 'Das Kind {0} gern im Park.',
    gaps: [{ infinitive: 'laufen', correctTense: 'praesens', correctForm: 'läuft', pronoun: 'es', explanation: { en: 'Stem vowel change au→äu in Präsens (er/sie/es form).', es: 'Cambio de vocal au→äu en Präsens (forma er/sie/es).', fr: 'Changement de voyelle au→äu au Präsens (forme er/sie/es).', de: 'Stammvokalwechsel au→äu im Präsens (er/sie/es-Form).' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-016',
    template: 'Ihr {0} immer zu spät zur Schule.',
    gaps: [{ infinitive: 'kommen', correctTense: 'praesens', correctForm: 'kommt', pronoun: 'ihr', explanation: { en: 'Present tense for recurring actions (immer) → Präsens', es: 'Presente para acciones recurrentes (immer) → Präsens', fr: 'Présent pour actions récurrentes (immer) → Präsens', de: 'Präsens für wiederkehrende Handlungen (immer).' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-017',
    template: 'Sie {0} seit drei Jahren in München.',
    gaps: [{ infinitive: 'wohnen', correctTense: 'praesens', correctForm: 'wohnt', pronoun: 'sie', explanation: { en: 'Ongoing state since a point in the past → Präsens in German.', es: 'Estado continuo desde un punto en el pasado → Präsens en alemán.', fr: 'État continu depuis un moment dans le passé → Präsens en allemand.', de: 'Andauernder Zustand seit einem Zeitpunkt in der Vergangenheit → Präsens.' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-018',
    template: 'Ich {0} heute Abend ein Buch.',
    gaps: [{ infinitive: 'lesen', correctTense: 'praesens', correctForm: 'lese', pronoun: 'ich', explanation: { en: 'Present action happening today → Präsens', es: 'Acción presente que ocurre hoy → Präsens', fr: 'Action présente qui a lieu aujourd\'hui → Präsens', de: 'Gegenwärtige Handlung (heute) → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-019',
    template: 'Er {0} die Zeitung am Frühstückstisch.',
    gaps: [{ infinitive: 'lesen', correctTense: 'praesens', correctForm: 'liest', pronoun: 'er', explanation: { en: 'Stem vowel change e→ie in Präsens (er form).', es: 'Cambio de vocal e→ie en Präsens (forma er).', fr: 'Changement de voyelle e→ie au Präsens (forme er).', de: 'Stammvokalwechsel e→ie im Präsens (er-Form).' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-020',
    template: 'Die Sonne {0} hell am Himmel.',
    gaps: [{ infinitive: 'scheinen', correctTense: 'praesens', correctForm: 'scheint', pronoun: 'sie', explanation: { en: 'Natural phenomenon in present → Präsens', es: 'Fenómeno natural en presente → Präsens', fr: 'Phénomène naturel au présent → Präsens', de: 'Naturphänomen in der Gegenwart → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-021',
    template: 'Wir {0} jedes Jahr im Sommer.',
    gaps: [{ infinitive: 'verreisen', correctTense: 'praesens', correctForm: 'verreisen', pronoun: 'wir', explanation: { en: 'Recurring action (jedes Jahr) → Präsens', es: 'Acción recurrente (jedes Jahr) → Präsens', fr: 'Action récurrente (jedes Jahr) → Präsens', de: 'Wiederkehrende Handlung (jedes Jahr) → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-022',
    template: 'Du {0} immer so nett.',
    gaps: [{ infinitive: 'sein', correctTense: 'praesens', correctForm: 'bist', pronoun: 'du', explanation: { en: 'Irregular verb "sein" in Präsens (du form).', es: 'Verbo irregular "sein" en Präsens (forma du).', fr: 'Verbe irrégulier "sein" au Präsens (forme du).', de: 'Unregelmäßiges Verb "sein" im Präsens (du-Form).' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-023',
    template: 'Sie {0} jeden Abend Yoga.',
    gaps: [{ infinitive: 'machen', correctTense: 'praesens', correctForm: 'macht', pronoun: 'sie', explanation: { en: 'Regular habitual action → Präsens', es: 'Acción habitual regular → Präsens', fr: 'Action habituelle régulière → Präsens', de: 'Regelmäßige gewohnheitsmäßige Handlung → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-024',
    template: 'Das Flugzeug {0} um 14 Uhr.',
    gaps: [{ infinitive: 'landen', correctTense: 'praesens', correctForm: 'landet', pronoun: 'es', explanation: { en: 'Scheduled event in the present → Präsens', es: 'Evento programado en el presente → Präsens', fr: 'Événement programmé au présent → Präsens', de: 'Geplantes Ereignis → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-025',
    template: 'Ich {0} gern Schokolade.',
    gaps: [{ infinitive: 'essen', correctTense: 'praesens', correctForm: 'esse', pronoun: 'ich', explanation: { en: 'General preference → Präsens', es: 'Preferencia general → Präsens', fr: 'Préférence générale → Präsens', de: 'Allgemeine Vorliebe → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-026',
    template: 'Er {0} seiner Mutter im Haushalt.',
    gaps: [{ infinitive: 'helfen', correctTense: 'praesens', correctForm: 'hilft', pronoun: 'er', explanation: { en: 'Stem vowel change e→i in Präsens (er form).', es: 'Cambio de vocal e→i en Präsens (forma er).', fr: 'Changement de voyelle e→i au Präsens (forme er).', de: 'Stammvokalwechsel e→i im Präsens (er-Form).' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-027',
    template: 'Die Studenten {0} in der Bibliothek.',
    gaps: [{ infinitive: 'lernen', correctTense: 'praesens', correctForm: 'lernen', pronoun: 'sie', explanation: { en: 'Current ongoing action → Präsens', es: 'Acción en curso → Präsens', fr: 'Action en cours → Präsens', de: 'Gegenwärtige Handlung → Präsens' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-028',
    template: 'Ihr {0} euch jeden Montag im Café.',
    gaps: [{ infinitive: 'treffen', correctTense: 'praesens', correctForm: 'trefft', pronoun: 'ihr', explanation: { en: 'Recurring action (jeden Montag) → Präsens (ihr form).', es: 'Acción recurrente (jeden Montag) → Präsens (forma ihr).', fr: 'Action récurrente (jeden Montag) → Präsens (forme ihr).', de: 'Wiederkehrende Handlung (jeden Montag) → Präsens (ihr-Form).' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-029',
    template: 'Er {0} das Problem sofort.',
    gaps: [{ infinitive: 'erkennen', correctTense: 'praesens', correctForm: 'erkennt', pronoun: 'er', explanation: { en: 'Present tense for immediate actions → Präsens', es: 'Presente para acciones inmediatas → Präsens', fr: 'Présent pour actions immédiates → Präsens', de: 'Präsens für unmittelbare Handlungen.' } }],
    category: 'present',
    language: 'de',
  },
  {
    id: 'de-pres-030',
    template: 'Du {0} zu viel Zucker.',
    gaps: [{ infinitive: 'nehmen', correctTense: 'praesens', correctForm: 'nimmst', pronoun: 'du', explanation: { en: 'Stem vowel change e→i in Präsens (du form) of "nehmen".', es: 'Cambio de vocal e→i en Präsens (forma du) de "nehmen".', fr: 'Changement de voyelle e→i au Präsens (forme du) de "nehmen".', de: 'Stammvokalwechsel e→i im Präsens (du-Form) von "nehmen".' } }],
    category: 'present',
    language: 'de',
  },

  // ============================================================
  // ADDITIONAL FUTURE SENTENCES (012–030)
  // ============================================================

  {
    id: 'de-fut-012',
    template: 'Ich {0} morgen früh {1}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_i', correctForm: 'werde', pronoun: 'ich', explanation: { en: 'Auxiliary "werden" for Futur I.', es: 'Auxiliar "werden" para Futur I.', fr: 'Auxiliaire "werden" pour le Futur I.', de: 'Hilfsverb "werden" im Futur I.' } },
      { infinitive: 'aufstehen', correctTense: 'futur_i', correctForm: 'aufstehen', pronoun: 'ich', explanation: { en: 'Infinitive at end of clause in Futur I construction.', es: 'Infinitivo al final de la oración en construcción de Futur I.', fr: 'Infinitif en fin de proposition dans la construction du Futur I.', de: 'Infinitiv am Satzende in der Futur-I-Konstruktion.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-013',
    template: 'Sie {0} nächsten Monat nach Japan {1}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_i', correctForm: 'wird', pronoun: 'sie', explanation: { en: 'Auxiliary "werden" for Futur I (sie form).', es: 'Auxiliar "werden" para Futur I (forma sie).', fr: 'Auxiliaire "werden" pour le Futur I (forme sie).', de: 'Hilfsverb "werden" im Futur I (sie-Form).' } },
      { infinitive: 'fliegen', correctTense: 'futur_i', correctForm: 'fliegen', pronoun: 'sie', explanation: { en: 'Infinitive at end of clause in Futur I.', es: 'Infinitivo al final en Futur I.', fr: 'Infinitif en fin de proposition au Futur I.', de: 'Infinitiv am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-014',
    template: 'Bis morgen {0} er die Arbeit {1} {2}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_ii', correctForm: 'wird', pronoun: 'er', explanation: { en: 'Auxiliary "werden" for Futur II.', es: 'Auxiliar "werden" para Futur II.', fr: 'Auxiliaire "werden" pour le Futur II.', de: 'Hilfsverb "werden" im Futur II.' } },
      { infinitive: 'erledigen', correctTense: 'futur_ii', correctForm: 'erledigt', pronoun: 'er', explanation: { en: 'Past participle in Futur II construction.', es: 'Participio pasado en construcción Futur II.', fr: 'Participe passé dans la construction du Futur II.', de: 'Partizip II in der Futur-II-Konstruktion.' } },
      { infinitive: 'haben', correctTense: 'futur_ii', correctForm: 'haben', pronoun: 'er', explanation: { en: 'Auxiliary "haben" (infinitive) at end of Futur II.', es: 'Auxiliar "haben" (infinitivo) al final del Futur II.', fr: 'Auxiliaire "haben" (infinitif) en fin de Futur II.', de: 'Hilfsverb "haben" (Infinitiv) am Ende des Futur II.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-015',
    template: 'Wir {0} nächstes Jahr ein Haus {1}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_i', correctForm: 'werden', pronoun: 'wir', explanation: { en: 'Auxiliary "werden" for Futur I (wir form).', es: 'Auxiliar "werden" para Futur I (forma wir).', fr: 'Auxiliaire "werden" pour le Futur I (forme wir).', de: 'Hilfsverb "werden" im Futur I (wir-Form).' } },
      { infinitive: 'bauen', correctTense: 'futur_i', correctForm: 'bauen', pronoun: 'wir', explanation: { en: 'Infinitive at end of clause in Futur I.', es: 'Infinitivo al final en Futur I.', fr: 'Infinitif en fin de proposition au Futur I.', de: 'Infinitiv am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-016',
    template: 'Du {0} bestimmt die Prüfung {1}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_i', correctForm: 'wirst', pronoun: 'du', explanation: { en: 'Auxiliary "werden" for Futur I (du form).', es: 'Auxiliar "werden" para Futur I (forma du).', fr: 'Auxiliaire "werden" pour le Futur I (forme du).', de: 'Hilfsverb "werden" im Futur I (du-Form).' } },
      { infinitive: 'bestehen', correctTense: 'futur_i', correctForm: 'bestehen', pronoun: 'du', explanation: { en: 'Infinitive at end of clause in Futur I.', es: 'Infinitivo al final en Futur I.', fr: 'Infinitif en fin de proposition au Futur I.', de: 'Infinitiv am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-017',
    template: 'Bis übermorgen {0} sie das Buch {1} {2}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_ii', correctForm: 'wird', pronoun: 'sie', explanation: { en: 'Auxiliary "werden" for Futur II.', es: 'Auxiliar "werden" para Futur II.', fr: 'Auxiliaire "werden" pour le Futur II.', de: 'Hilfsverb "werden" im Futur II.' } },
      { infinitive: 'lesen', correctTense: 'futur_ii', correctForm: 'gelesen', pronoun: 'sie', explanation: { en: 'Past participle in Futur II.', es: 'Participio pasado en Futur II.', fr: 'Participe passé au Futur II.', de: 'Partizip II im Futur II.' } },
      { infinitive: 'haben', correctTense: 'futur_ii', correctForm: 'haben', pronoun: 'sie', explanation: { en: 'Auxiliary "haben" (infinitive) at end of Futur II.', es: 'Auxiliar "haben" (infinitivo) al final del Futur II.', fr: 'Auxiliaire "haben" (infinitif) en fin de Futur II.', de: 'Hilfsverb "haben" (Infinitiv) am Ende des Futur II.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-018',
    template: 'Ihr {0} euch bald {1}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_i', correctForm: 'werdet', pronoun: 'ihr', explanation: { en: 'Auxiliary "werden" for Futur I (ihr form).', es: 'Auxiliar "werden" para Futur I (forma ihr).', fr: 'Auxiliaire "werden" pour le Futur I (forme ihr).', de: 'Hilfsverb "werden" im Futur I (ihr-Form).' } },
      { infinitive: 'wiedersehen', correctTense: 'futur_i', correctForm: 'wiedersehen', pronoun: 'ihr', explanation: { en: 'Infinitive at end of clause in Futur I.', es: 'Infinitivo al final en Futur I.', fr: 'Infinitif en fin de proposition au Futur I.', de: 'Infinitiv am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-019',
    template: 'Er {0} sicher bald eine Lösung {1}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_i', correctForm: 'wird', pronoun: 'er', explanation: { en: 'Auxiliary "werden" for Futur I — expressing expectation.', es: 'Auxiliar "werden" para Futur I — expresando expectativa.', fr: 'Auxiliaire "werden" pour le Futur I — exprimant une attente.', de: 'Hilfsverb "werden" im Futur I — Erwartung ausdrücken.' } },
      { infinitive: 'finden', correctTense: 'futur_i', correctForm: 'finden', pronoun: 'er', explanation: { en: 'Infinitive at end of clause in Futur I.', es: 'Infinitivo al final en Futur I.', fr: 'Infinitif en fin de proposition au Futur I.', de: 'Infinitiv am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-020',
    template: 'Bis Freitag {0} wir alles {1} {2}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_ii', correctForm: 'werden', pronoun: 'wir', explanation: { en: 'Auxiliary "werden" for Futur II (wir form).', es: 'Auxiliar "werden" para Futur II (forma wir).', fr: 'Auxiliaire "werden" pour le Futur II (forme wir).', de: 'Hilfsverb "werden" im Futur II (wir-Form).' } },
      { infinitive: 'vorbereiten', correctTense: 'futur_ii', correctForm: 'vorbereitet', pronoun: 'wir', explanation: { en: 'Past participle of "vorbereiten" in Futur II.', es: 'Participio pasado de "vorbereiten" en Futur II.', fr: 'Participe passé de "vorbereiten" au Futur II.', de: 'Partizip II von "vorbereiten" im Futur II.' } },
      { infinitive: 'haben', correctTense: 'futur_ii', correctForm: 'haben', pronoun: 'wir', explanation: { en: 'Auxiliary "haben" (infinitive) at end of Futur II.', es: 'Auxiliar "haben" (infinitivo) al final del Futur II.', fr: 'Auxiliaire "haben" (infinitif) en fin de Futur II.', de: 'Hilfsverb "haben" (Infinitiv) am Ende des Futur II.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-021',
    template: 'Ich {0} dir morgen alles {1}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_i', correctForm: 'werde', pronoun: 'ich', explanation: { en: 'Auxiliary "werden" for Futur I (ich form).', es: 'Auxiliar "werden" para Futur I (forma ich).', fr: 'Auxiliaire "werden" pour le Futur I (forme ich).', de: 'Hilfsverb "werden" im Futur I (ich-Form).' } },
      { infinitive: 'erklären', correctTense: 'futur_i', correctForm: 'erklären', pronoun: 'ich', explanation: { en: 'Infinitive at end of clause in Futur I.', es: 'Infinitivo al final en Futur I.', fr: 'Infinitif en fin de proposition au Futur I.', de: 'Infinitiv am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-022',
    template: 'Sie {0} nächste Woche umziehen.',
    gaps: [{ infinitive: 'werden', correctTense: 'futur_i', correctForm: 'werden', pronoun: 'sie', explanation: { en: 'Auxiliary "werden" for Futur I (sie/plural).', es: 'Auxiliar "werden" para Futur I (sie/plural).', fr: 'Auxiliaire "werden" pour le Futur I (sie/pluriel).', de: 'Hilfsverb "werden" im Futur I (sie/Plural).' } }],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-023',
    template: 'Bis Ende des Jahres {0} du viel {1} {2}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_ii', correctForm: 'wirst', pronoun: 'du', explanation: { en: 'Auxiliary "werden" for Futur II (du form).', es: 'Auxiliar "werden" para Futur II (forma du).', fr: 'Auxiliaire "werden" pour le Futur II (forme du).', de: 'Hilfsverb "werden" im Futur II (du-Form).' } },
      { infinitive: 'lernen', correctTense: 'futur_ii', correctForm: 'gelernt', pronoun: 'du', explanation: { en: 'Past participle in Futur II.', es: 'Participio pasado en Futur II.', fr: 'Participe passé au Futur II.', de: 'Partizip II im Futur II.' } },
      { infinitive: 'haben', correctTense: 'futur_ii', correctForm: 'haben', pronoun: 'du', explanation: { en: 'Auxiliary "haben" (infinitive) at end of Futur II.', es: 'Auxiliar "haben" (infinitivo) al final del Futur II.', fr: 'Auxiliaire "haben" (infinitif) en fin de Futur II.', de: 'Hilfsverb "haben" (Infinitiv) am Ende des Futur II.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-024',
    template: 'Er {0} im Sommer eine neue Stelle {1}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_i', correctForm: 'wird', pronoun: 'er', explanation: { en: 'Auxiliary "werden" for Futur I.', es: 'Auxiliar "werden" para Futur I.', fr: 'Auxiliaire "werden" pour le Futur I.', de: 'Hilfsverb "werden" im Futur I.' } },
      { infinitive: 'antreten', correctTense: 'futur_i', correctForm: 'antreten', pronoun: 'er', explanation: { en: 'Infinitive of separable verb at end of clause in Futur I.', es: 'Infinitivo de verbo separable al final en Futur I.', fr: 'Infinitif du verbe séparable en fin de proposition au Futur I.', de: 'Infinitiv des trennbaren Verbs am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-025',
    template: 'Wir {0} bald Bescheid {1}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_i', correctForm: 'werden', pronoun: 'wir', explanation: { en: 'Auxiliary "werden" for Futur I (wir form).', es: 'Auxiliar "werden" para Futur I (forma wir).', fr: 'Auxiliaire "werden" pour le Futur I (forme wir).', de: 'Hilfsverb "werden" im Futur I (wir-Form).' } },
      { infinitive: 'bekommen', correctTense: 'futur_i', correctForm: 'bekommen', pronoun: 'wir', explanation: { en: 'Infinitive at end of clause in Futur I.', es: 'Infinitivo al final en Futur I.', fr: 'Infinitif en fin de proposition au Futur I.', de: 'Infinitiv am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-026',
    template: 'Bis zum Abend {0} er den Marathon {1} {2}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_ii', correctForm: 'wird', pronoun: 'er', explanation: { en: 'Auxiliary "werden" for Futur II.', es: 'Auxiliar "werden" para Futur II.', fr: 'Auxiliaire "werden" pour le Futur II.', de: 'Hilfsverb "werden" im Futur II.' } },
      { infinitive: 'laufen', correctTense: 'futur_ii', correctForm: 'gelaufen', pronoun: 'er', explanation: { en: 'Past participle of "laufen" in Futur II.', es: 'Participio pasado de "laufen" en Futur II.', fr: 'Participe passé de "laufen" au Futur II.', de: 'Partizip II von "laufen" im Futur II.' } },
      { infinitive: 'sein', correctTense: 'futur_ii', correctForm: 'sein', pronoun: 'er', explanation: { en: 'Auxiliary "sein" (infinitive) for movement verbs in Futur II.', es: 'Auxiliar "sein" (infinitivo) para verbos de movimiento en Futur II.', fr: 'Auxiliaire "sein" (infinitif) pour les verbes de mouvement au Futur II.', de: 'Hilfsverb "sein" (Infinitiv) bei Bewegungsverben im Futur II.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-027',
    template: 'Ihr {0} nächsten Sommer nach Kanada {1}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_i', correctForm: 'werdet', pronoun: 'ihr', explanation: { en: 'Auxiliary "werden" for Futur I (ihr form).', es: 'Auxiliar "werden" para Futur I (forma ihr).', fr: 'Auxiliaire "werden" pour le Futur I (forme ihr).', de: 'Hilfsverb "werden" im Futur I (ihr-Form).' } },
      { infinitive: 'reisen', correctTense: 'futur_i', correctForm: 'reisen', pronoun: 'ihr', explanation: { en: 'Infinitive at end of clause in Futur I.', es: 'Infinitivo al final en Futur I.', fr: 'Infinitif en fin de proposition au Futur I.', de: 'Infinitiv am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-028',
    template: 'Du {0} das schon {1}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_i', correctForm: 'wirst', pronoun: 'du', explanation: { en: 'Auxiliary "werden" for Futur I — expressing encouragement.', es: 'Auxiliar "werden" para Futur I — expresando ánimo.', fr: 'Auxiliaire "werden" pour le Futur I — exprimant de l\'encouragement.', de: 'Hilfsverb "werden" im Futur I — Ermutigung ausdrücken.' } },
      { infinitive: 'schaffen', correctTense: 'futur_i', correctForm: 'schaffen', pronoun: 'du', explanation: { en: 'Infinitive at end of clause in Futur I.', es: 'Infinitivo al final en Futur I.', fr: 'Infinitif en fin de proposition au Futur I.', de: 'Infinitiv am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-029',
    template: 'Bis nächste Woche {0} ich das Projekt {1} {2}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_ii', correctForm: 'werde', pronoun: 'ich', explanation: { en: 'Auxiliary "werden" for Futur II (ich form).', es: 'Auxiliar "werden" para Futur II (forma ich).', fr: 'Auxiliaire "werden" pour le Futur II (forme ich).', de: 'Hilfsverb "werden" im Futur II (ich-Form).' } },
      { infinitive: 'abschließen', correctTense: 'futur_ii', correctForm: 'abgeschlossen', pronoun: 'ich', explanation: { en: 'Past participle of separable verb "abschließen" in Futur II.', es: 'Participio del verbo separable "abschließen" en Futur II.', fr: 'Participe passé du verbe séparable "abschließen" au Futur II.', de: 'Partizip II des trennbaren Verbs "abschließen" im Futur II.' } },
      { infinitive: 'haben', correctTense: 'futur_ii', correctForm: 'haben', pronoun: 'ich', explanation: { en: 'Auxiliary "haben" (infinitive) at end of Futur II.', es: 'Auxiliar "haben" (infinitivo) al final del Futur II.', fr: 'Auxiliaire "haben" (infinitif) en fin de Futur II.', de: 'Hilfsverb "haben" (Infinitiv) am Ende des Futur II.' } },
    ],
    category: 'future',
    language: 'de',
  },
  {
    id: 'de-fut-030',
    template: 'Sie {0} bald mit dem Studium {1}.',
    gaps: [
      { infinitive: 'werden', correctTense: 'futur_i', correctForm: 'wird', pronoun: 'sie', explanation: { en: 'Auxiliary "werden" for Futur I.', es: 'Auxiliar "werden" para Futur I.', fr: 'Auxiliaire "werden" pour le Futur I.', de: 'Hilfsverb "werden" im Futur I.' } },
      { infinitive: 'beginnen', correctTense: 'futur_i', correctForm: 'beginnen', pronoun: 'sie', explanation: { en: 'Infinitive at end of clause in Futur I.', es: 'Infinitivo al final en Futur I.', fr: 'Infinitif en fin de proposition au Futur I.', de: 'Infinitiv am Satzende im Futur I.' } },
    ],
    category: 'future',
    language: 'de',
  },

  // ============================================================
  // ADDITIONAL SUBJUNCTIVE SENTENCES (012–030)
  // ============================================================

  {
    id: 'de-subj-012',
    template: 'Wenn ich mehr Zeit {0}, {1} ich mehr Sport treiben.',
    gaps: [
      { infinitive: 'haben', correctTense: 'konjunktiv_ii', correctForm: 'hätte', pronoun: 'ich', explanation: { en: 'Konjunktiv II for unreal condition (wenn-clause).', es: 'Konjunktiv II para condición irreal (cláusula wenn).', fr: 'Konjunktiv II pour condition irréelle (proposition wenn).', de: 'Konjunktiv II für irreale Bedingung (wenn-Satz).' } },
      { infinitive: 'werden', correctTense: 'konjunktiv_ii', correctForm: 'würde', pronoun: 'ich', explanation: { en: 'Konjunktiv II with "würde" in the main clause.', es: 'Konjunktiv II con "würde" en la cláusula principal.', fr: 'Konjunktiv II avec "würde" dans la proposition principale.', de: 'Konjunktiv II mit "würde" im Hauptsatz.' } },
    ],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-013',
    template: 'Er berichtete, die Lage {0} sich verbessert.',
    gaps: [{ infinitive: 'haben', correctTense: 'konjunktiv_i', correctForm: 'habe', pronoun: 'sie', explanation: { en: 'Konjunktiv I for indirect speech (reported speech).', es: 'Konjunktiv I para el discurso indirecto.', fr: 'Konjunktiv I pour le discours indirect.', de: 'Konjunktiv I für die indirekte Rede.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-014',
    template: 'Ich {0} gern in Paris leben.',
    gaps: [{ infinitive: 'werden', correctTense: 'konjunktiv_ii', correctForm: 'würde', pronoun: 'ich', explanation: { en: 'Konjunktiv II with "würde" for expressing wishes.', es: 'Konjunktiv II con "würde" para expresar deseos.', fr: 'Konjunktiv II avec "würde" pour exprimer des souhaits.', de: 'Konjunktiv II mit "würde" zum Ausdruck von Wünschen.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-015',
    template: 'Die Zeitung schrieb, der Minister {0} zurückgetreten.',
    gaps: [{ infinitive: 'sein', correctTense: 'konjunktiv_i', correctForm: 'sei', pronoun: 'er', explanation: { en: 'Konjunktiv I for indirect speech in newspaper reports.', es: 'Konjunktiv I para discurso indirecto en reportajes.', fr: 'Konjunktiv I pour le discours indirect dans les rapports de presse.', de: 'Konjunktiv I für indirekte Rede in Zeitungsberichten.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-016',
    template: 'Wenn er schneller {0}, hätte er den Bus noch erreicht.',
    gaps: [{ infinitive: 'laufen', correctTense: 'konjunktiv_ii', correctForm: 'gelaufen wäre', pronoun: 'er', explanation: { en: 'Konjunktiv II Plusquamperfekt for unreal past conditions.', es: 'Konjunktiv II Plusquamperfekt para condiciones pasadas irreales.', fr: 'Konjunktiv II Plusquamperfekt pour conditions passées irréelles.', de: 'Konjunktiv II Plusquamperfekt für irreale Bedingungen in der Vergangenheit.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-017',
    template: 'An deiner Stelle {0} ich den Arzt aufsuchen.',
    gaps: [{ infinitive: 'werden', correctTense: 'konjunktiv_ii', correctForm: 'würde', pronoun: 'ich', explanation: { en: 'Konjunktiv II for giving advice (an deiner Stelle).', es: 'Konjunktiv II para dar consejos (an deiner Stelle).', fr: 'Konjunktiv II pour donner des conseils (an deiner Stelle).', de: 'Konjunktiv II zum Erteilen von Ratschlägen (an deiner Stelle).' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-018',
    template: 'Sie sagte, sie {0} morgen kommen.',
    gaps: [{ infinitive: 'werden', correctTense: 'konjunktiv_i', correctForm: 'werde', pronoun: 'sie', explanation: { en: 'Konjunktiv I for indirect speech — future reference.', es: 'Konjunktiv I para discurso indirecto — referencia al futuro.', fr: 'Konjunktiv I pour le discours indirect — référence au futur.', de: 'Konjunktiv I für indirekte Rede — Zukunftsbezug.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-019',
    template: 'Wenn es nicht so kalt {0}, {1} wir draußen essen.',
    gaps: [
      { infinitive: 'sein', correctTense: 'konjunktiv_ii', correctForm: 'wäre', pronoun: 'es', explanation: { en: 'Konjunktiv II for unreal condition.', es: 'Konjunktiv II para condición irreal.', fr: 'Konjunktiv II pour condition irréelle.', de: 'Konjunktiv II für irreale Bedingung.' } },
      { infinitive: 'können', correctTense: 'konjunktiv_ii', correctForm: 'könnten', pronoun: 'wir', explanation: { en: 'Konjunktiv II of modal verb in main clause.', es: 'Konjunktiv II del verbo modal en cláusula principal.', fr: 'Konjunktiv II du verbe modal dans la proposition principale.', de: 'Konjunktiv II des Modalverbs im Hauptsatz.' } },
    ],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-020',
    template: 'Er tat, als {0} er nichts davon.',
    gaps: [{ infinitive: 'wissen', correctTense: 'konjunktiv_ii', correctForm: 'wüsste', pronoun: 'er', explanation: { en: 'Konjunktiv II after "als ob/als" — pretending.', es: 'Konjunktiv II después de "als ob/als" — fingir.', fr: 'Konjunktiv II après "als ob/als" — faire semblant.', de: 'Konjunktiv II nach "als ob/als" — so tun, als ob.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-021',
    template: 'Der Sprecher erklärte, man {0} Geduld haben.',
    gaps: [{ infinitive: 'müssen', correctTense: 'konjunktiv_i', correctForm: 'müsse', pronoun: 'man', explanation: { en: 'Konjunktiv I for indirect speech with modal verb.', es: 'Konjunktiv I para discurso indirecto con verbo modal.', fr: 'Konjunktiv I pour le discours indirect avec verbe modal.', de: 'Konjunktiv I für indirekte Rede mit Modalverb.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-022',
    template: 'Ich {0} an seiner Stelle vorsichtiger sein.',
    gaps: [{ infinitive: 'werden', correctTense: 'konjunktiv_ii', correctForm: 'würde', pronoun: 'ich', explanation: { en: 'Konjunktiv II for hypothetical advice.', es: 'Konjunktiv II para consejo hipotético.', fr: 'Konjunktiv II pour conseil hypothétique.', de: 'Konjunktiv II für hypothetischen Rat.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-023',
    template: 'Wenn du früher {0} {1}, wärst du nicht zu spät.',
    gaps: [
      { infinitive: 'aufstehen', correctTense: 'konjunktiv_ii', correctForm: 'aufgestanden', pronoun: 'du', explanation: { en: 'Past participle in Konjunktiv II Plusquamperfekt (unreal past).', es: 'Participio en Konjunktiv II Plusquamperfekt (pasado irreal).', fr: 'Participe passé au Konjunktiv II Plusquamperfekt (passé irréel).', de: 'Partizip II im Konjunktiv II Plusquamperfekt (irreale Vergangenheit).' } },
      { infinitive: 'sein', correctTense: 'konjunktiv_ii', correctForm: 'wärst', pronoun: 'du', explanation: { en: 'Auxiliary "sein" in Konjunktiv II Plusquamperfekt (verb-final).', es: 'Auxiliar "sein" en Konjunktiv II Plusquamperfekt.', fr: 'Auxiliaire "sein" au Konjunktiv II Plusquamperfekt.', de: 'Hilfsverb "sein" im Konjunktiv II Plusquamperfekt (Verbendstellung).' } },
    ],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-024',
    template: 'Es sieht aus, als {0} es bald regnen.',
    gaps: [{ infinitive: 'werden', correctTense: 'konjunktiv_ii', correctForm: 'würde', pronoun: 'es', explanation: { en: 'Konjunktiv II after "als ob/als" — appearance/impression.', es: 'Konjunktiv II después de "als ob/als" — apariencia/impresión.', fr: 'Konjunktiv II après "als ob/als" — apparence/impression.', de: 'Konjunktiv II nach "als ob/als" — Anschein/Eindruck.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-025',
    template: 'Die Wissenschaftlerin betonte, die Ergebnisse {0} eindeutig.',
    gaps: [{ infinitive: 'sein', correctTense: 'konjunktiv_i', correctForm: 'seien', pronoun: 'sie', explanation: { en: 'Konjunktiv I for indirect speech (plural) in academic context.', es: 'Konjunktiv I para discurso indirecto (plural) en contexto académico.', fr: 'Konjunktiv I pour le discours indirect (pluriel) en contexte académique.', de: 'Konjunktiv I für indirekte Rede (Plural) im akademischen Kontext.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-026',
    template: '{0} ich doch bloß besser aufgepasst!',
    gaps: [{ infinitive: 'haben', correctTense: 'konjunktiv_ii', correctForm: 'Hätte', pronoun: 'ich', explanation: { en: 'Konjunktiv II for expressing regret about the past.', es: 'Konjunktiv II para expresar arrepentimiento sobre el pasado.', fr: 'Konjunktiv II pour exprimer le regret au sujet du passé.', de: 'Konjunktiv II zum Ausdruck von Bedauern über Vergangenes.' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-027',
    template: 'Wenn wir ein größeres Auto {0}, {1} die ganze Familie mitfahren.',
    gaps: [
      { infinitive: 'haben', correctTense: 'konjunktiv_ii', correctForm: 'hätten', pronoun: 'wir', explanation: { en: 'Konjunktiv II for unreal condition (wir form).', es: 'Konjunktiv II para condición irreal (forma wir).', fr: 'Konjunktiv II pour condition irréelle (forme wir).', de: 'Konjunktiv II für irreale Bedingung (wir-Form).' } },
      { infinitive: 'können', correctTense: 'konjunktiv_ii', correctForm: 'könnte', pronoun: 'sie', explanation: { en: 'Konjunktiv II of modal verb in main clause.', es: 'Konjunktiv II del verbo modal en cláusula principal.', fr: 'Konjunktiv II du verbe modal dans la proposition principale.', de: 'Konjunktiv II des Modalverbs im Hauptsatz.' } },
    ],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-028',
    template: 'Er meinte, er {0} das Problem lösen.',
    gaps: [{ infinitive: 'können', correctTense: 'konjunktiv_i', correctForm: 'könne', pronoun: 'er', explanation: { en: 'Konjunktiv I for indirect speech with modal verb "können".', es: 'Konjunktiv I para discurso indirecto con verbo modal "können".', fr: 'Konjunktiv I pour le discours indirect avec verbe modal "können".', de: 'Konjunktiv I für indirekte Rede mit Modalverb "können".' } }],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-029',
    template: 'Wenn ich du {0}, {1} ich sofort anfangen.',
    gaps: [
      { infinitive: 'sein', correctTense: 'konjunktiv_ii', correctForm: 'wäre', pronoun: 'ich', explanation: { en: 'Konjunktiv II in hypothetical advice (wenn ich du wäre).', es: 'Konjunktiv II en consejo hipotético (wenn ich du wäre).', fr: 'Konjunktiv II dans un conseil hypothétique (wenn ich du wäre).', de: 'Konjunktiv II im hypothetischen Rat (wenn ich du wäre).' } },
      { infinitive: 'werden', correctTense: 'konjunktiv_ii', correctForm: 'würde', pronoun: 'ich', explanation: { en: 'Konjunktiv II with "würde" in main clause.', es: 'Konjunktiv II con "würde" en cláusula principal.', fr: 'Konjunktiv II avec "würde" dans la proposition principale.', de: 'Konjunktiv II mit "würde" im Hauptsatz.' } },
    ],
    category: 'subjunctive',
    language: 'de',
  },
  {
    id: 'de-subj-030',
    template: 'Man sagt, dieses Restaurant {0} das beste in der Stadt.',
    gaps: [{ infinitive: 'sein', correctTense: 'konjunktiv_i', correctForm: 'sei', pronoun: 'es', explanation: { en: 'Konjunktiv I for hearsay/reported information.', es: 'Konjunktiv I para información reportada.', fr: 'Konjunktiv I pour information rapportée.', de: 'Konjunktiv I für Hörensagen/berichtete Information.' } }],
    category: 'subjunctive',
    language: 'de',
  },

  // ============================================================
  // ADDITIONAL IMPERATIVE SENTENCES (006–030)
  // ============================================================

  {
    id: 'de-imp-006',
    template: '{0} bitte das Fenster!',
    gaps: [{ infinitive: 'öffnen', correctTense: 'imperativ_de', correctForm: 'Öffne', pronoun: 'du', explanation: { en: 'Informal imperative (du) of "öffnen".', es: 'Imperativo informal (du) de "öffnen".', fr: 'Impératif informel (du) de "öffnen".', de: 'Informeller Imperativ (du) von "öffnen".' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-007',
    template: '{0} eure Hausaufgaben!',
    gaps: [{ infinitive: 'machen', correctTense: 'imperativ_de', correctForm: 'Macht', pronoun: 'ihr', explanation: { en: 'Imperative (ihr) — order to a group.', es: 'Imperativo (ihr) — orden a un grupo.', fr: 'Impératif (ihr) — ordre à un groupe.', de: 'Imperativ (ihr) — Aufforderung an eine Gruppe.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-008',
    template: '{0} doch mal her!',
    gaps: [{ infinitive: 'kommen', correctTense: 'imperativ_de', correctForm: 'Komm', pronoun: 'du', explanation: { en: 'Informal imperative (du) of "kommen" — casual request.', es: 'Imperativo informal (du) de "kommen" — petición casual.', fr: 'Impératif informel (du) de "kommen" — demande décontractée.', de: 'Informeller Imperativ (du) von "kommen" — lockere Aufforderung.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-009',
    template: '{0} bitte hier!',
    gaps: [{ infinitive: 'warten', correctTense: 'imperativ_de', correctForm: 'Warten Sie', pronoun: 'Sie', explanation: { en: 'Formal imperative (Sie) — polite instruction.', es: 'Imperativo formal (Sie) — instrucción cortés.', fr: 'Impératif formel (Sie) — instruction polie.', de: 'Formeller Imperativ (Sie) — höfliche Anweisung.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-010',
    template: '{0} nicht so laut!',
    gaps: [{ infinitive: 'schreien', correctTense: 'imperativ_de', correctForm: 'Schrei', pronoun: 'du', explanation: { en: 'Informal imperative (du) of "schreien".', es: 'Imperativo informal (du) de "schreien".', fr: 'Impératif informel (du) de "schreien".', de: 'Informeller Imperativ (du) von "schreien".' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-011',
    template: '{0} das Licht an!',
    gaps: [{ infinitive: 'machen', correctTense: 'imperativ_de', correctForm: 'Mach', pronoun: 'du', explanation: { en: 'Informal imperative (du) of "machen" — with separable particle "an".', es: 'Imperativo informal (du) de "machen" — con partícula separable "an".', fr: 'Impératif informel (du) de "machen" — avec particule séparable "an".', de: 'Informeller Imperativ (du) von "machen" — mit trennbarem Partikel "an".' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-012',
    template: '{0} euch bitte hin!',
    gaps: [{ infinitive: 'setzen', correctTense: 'imperativ_de', correctForm: 'Setzt', pronoun: 'ihr', explanation: { en: 'Imperative (ihr) of reflexive verb "sich setzen".', es: 'Imperativo (ihr) del verbo reflexivo "sich setzen".', fr: 'Impératif (ihr) du verbe réfléchi "sich setzen".', de: 'Imperativ (ihr) des reflexiven Verbs "sich setzen".' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-013',
    template: '{0} dir die Hände!',
    gaps: [{ infinitive: 'waschen', correctTense: 'imperativ_de', correctForm: 'Wasch', pronoun: 'du', explanation: { en: 'Informal imperative (du) of "waschen".', es: 'Imperativo informal (du) de "waschen".', fr: 'Impératif informel (du) de "waschen".', de: 'Informeller Imperativ (du) von "waschen".' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-014',
    template: '{0} bitte den Müll raus!',
    gaps: [{ infinitive: 'bringen', correctTense: 'imperativ_de', correctForm: 'Bring', pronoun: 'du', explanation: { en: 'Informal imperative (du) of "bringen".', es: 'Imperativo informal (du) de "bringen".', fr: 'Impératif informel (du) de "bringen".', de: 'Informeller Imperativ (du) von "bringen".' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-015',
    template: '{0} bitte Ihre Ausweise!',
    gaps: [{ infinitive: 'zeigen', correctTense: 'imperativ_de', correctForm: 'Zeigen Sie', pronoun: 'Sie', explanation: { en: 'Formal imperative (Sie) — official request.', es: 'Imperativo formal (Sie) — solicitud oficial.', fr: 'Impératif formel (Sie) — demande officielle.', de: 'Formeller Imperativ (Sie) — offizielle Aufforderung.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-016',
    template: '{0} keine Angst!',
    gaps: [{ infinitive: 'haben', correctTense: 'imperativ_de', correctForm: 'Hab', pronoun: 'du', explanation: { en: 'Informal imperative (du) of "haben" — encouragement.', es: 'Imperativo informal (du) de "haben" — ánimo.', fr: 'Impératif informel (du) de "haben" — encouragement.', de: 'Informeller Imperativ (du) von "haben" — Ermutigung.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-017',
    template: '{0} aufmerksam zu!',
    gaps: [{ infinitive: 'hören', correctTense: 'imperativ_de', correctForm: 'Hört', pronoun: 'ihr', explanation: { en: 'Imperative (ihr) of "zuhören" — separable verb.', es: 'Imperativo (ihr) de "zuhören" — verbo separable.', fr: 'Impératif (ihr) de "zuhören" — verbe séparable.', de: 'Imperativ (ihr) von "zuhören" — trennbares Verb.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-018',
    template: '{0} dein Zimmer auf!',
    gaps: [{ infinitive: 'räumen', correctTense: 'imperativ_de', correctForm: 'Räum', pronoun: 'du', explanation: { en: 'Informal imperative (du) of "aufräumen" — separable verb.', es: 'Imperativo informal (du) de "aufräumen" — verbo separable.', fr: 'Impératif informel (du) de "aufräumen" — verbe séparable.', de: 'Informeller Imperativ (du) von "aufräumen" — trennbares Verb.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-019',
    template: '{0} bitte das Formular aus!',
    gaps: [{ infinitive: 'füllen', correctTense: 'imperativ_de', correctForm: 'Füllen Sie', pronoun: 'Sie', explanation: { en: 'Formal imperative (Sie) of "ausfüllen".', es: 'Imperativo formal (Sie) de "ausfüllen".', fr: 'Impératif formel (Sie) de "ausfüllen".', de: 'Formeller Imperativ (Sie) von "ausfüllen".' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-020',
    template: '{0} endlich still!',
    gaps: [{ infinitive: 'sein', correctTense: 'imperativ_de', correctForm: 'Sei', pronoun: 'du', explanation: { en: 'Informal imperative (du) of irregular verb "sein".', es: 'Imperativo informal (du) del verbo irregular "sein".', fr: 'Impératif informel (du) du verbe irrégulier "sein".', de: 'Informeller Imperativ (du) des unregelmäßigen Verbs "sein".' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-021',
    template: '{0} gut auf euch auf!',
    gaps: [{ infinitive: 'passen', correctTense: 'imperativ_de', correctForm: 'Passt', pronoun: 'ihr', explanation: { en: 'Imperative (ihr) of "aufpassen" — separable verb.', es: 'Imperativo (ihr) de "aufpassen" — verbo separable.', fr: 'Impératif (ihr) de "aufpassen" — verbe séparable.', de: 'Imperativ (ihr) von "aufpassen" — trennbares Verb.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-022',
    template: '{0} mir die Wahrheit!',
    gaps: [{ infinitive: 'sagen', correctTense: 'imperativ_de', correctForm: 'Sag', pronoun: 'du', explanation: { en: 'Informal imperative (du) of "sagen" — direct request.', es: 'Imperativo informal (du) de "sagen" — petición directa.', fr: 'Impératif informel (du) de "sagen" — demande directe.', de: 'Informeller Imperativ (du) von "sagen" — direkte Aufforderung.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-023',
    template: '{0} bitte die Rechnung!',
    gaps: [{ infinitive: 'bringen', correctTense: 'imperativ_de', correctForm: 'Bringen Sie', pronoun: 'Sie', explanation: { en: 'Formal imperative (Sie) — restaurant request.', es: 'Imperativo formal (Sie) — petición en restaurante.', fr: 'Impératif formel (Sie) — demande au restaurant.', de: 'Formeller Imperativ (Sie) — Aufforderung im Restaurant.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-024',
    template: '{0} das nicht!',
    gaps: [{ infinitive: 'tun', correctTense: 'imperativ_de', correctForm: 'Tu', pronoun: 'du', explanation: { en: 'Informal imperative (du) of "tun" — prohibition.', es: 'Imperativo informal (du) de "tun" — prohibición.', fr: 'Impératif informel (du) de "tun" — interdiction.', de: 'Informeller Imperativ (du) von "tun" — Verbot.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-025',
    template: '{0} schnell, wir sind spät dran!',
    gaps: [{ infinitive: 'laufen', correctTense: 'imperativ_de', correctForm: 'Lauft', pronoun: 'ihr', explanation: { en: 'Imperative (ihr) of "laufen" — urgency.', es: 'Imperativo (ihr) de "laufen" — urgencia.', fr: 'Impératif (ihr) de "laufen" — urgence.', de: 'Imperativ (ihr) von "laufen" — Dringlichkeit.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-026',
    template: '{0} mal das Rezept!',
    gaps: [{ infinitive: 'lesen', correctTense: 'imperativ_de', correctForm: 'Lies', pronoun: 'du', explanation: { en: 'Informal imperative (du) of "lesen" — stem vowel change e→ie.', es: 'Imperativo informal (du) de "lesen" — cambio de vocal e→ie.', fr: 'Impératif informel (du) de "lesen" — changement de voyelle e→ie.', de: 'Informeller Imperativ (du) von "lesen" — Stammvokalwechsel e→ie.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-027',
    template: '{0} bitte rechts ab!',
    gaps: [{ infinitive: 'biegen', correctTense: 'imperativ_de', correctForm: 'Biegen Sie', pronoun: 'Sie', explanation: { en: 'Formal imperative (Sie) — giving directions.', es: 'Imperativo formal (Sie) — dando indicaciones.', fr: 'Impératif formel (Sie) — donner des indications.', de: 'Formeller Imperativ (Sie) — Wegbeschreibung.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-028',
    template: '{0} dich warm an!',
    gaps: [{ infinitive: 'ziehen', correctTense: 'imperativ_de', correctForm: 'Zieh', pronoun: 'du', explanation: { en: 'Informal imperative (du) of "anziehen" — reflexive separable verb.', es: 'Imperativo informal (du) de "anziehen" — verbo separable reflexivo.', fr: 'Impératif informel (du) de "anziehen" — verbe séparable réfléchi.', de: 'Informeller Imperativ (du) von "anziehen" — trennbares reflexives Verb.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-029',
    template: '{0} bitte etwas Geduld!',
    gaps: [{ infinitive: 'haben', correctTense: 'imperativ_de', correctForm: 'Haben Sie', pronoun: 'Sie', explanation: { en: 'Formal imperative (Sie) of "haben" — polite request.', es: 'Imperativo formal (Sie) de "haben" — petición cortés.', fr: 'Impératif formel (Sie) de "avoir" — demande polie.', de: 'Formeller Imperativ (Sie) von "haben" — höfliche Aufforderung.' } }],
    category: 'imperative',
    language: 'de',
  },
  {
    id: 'de-imp-030',
    template: '{0} die Musik leiser!',
    gaps: [{ infinitive: 'drehen', correctTense: 'imperativ_de', correctForm: 'Dreh', pronoun: 'du', explanation: { en: 'Informal imperative (du) of "drehen" — request to lower music.', es: 'Imperativo informal (du) de "drehen" — petición de bajar la música.', fr: 'Impératif informel (du) de "drehen" — demande de baisser la musique.', de: 'Informeller Imperativ (du) von "drehen" — Aufforderung, die Musik leiser zu drehen.' } }],
    category: 'imperative',
    language: 'de',
  },
];
