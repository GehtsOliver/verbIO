import { ContextSentence } from '../../types';

export const englishContextSentences: ContextSentence[] = [
  // ============================================================
  // CATEGORY: PAST (Past Simple, Past Continuous, Present Perfect, Past Perfect, Present Perfect Continuous)
  // ============================================================

  {
    id: 'en-past-001',
    template: 'Yesterday, Maria {0} to the market and {1} some fresh fruit.',
    gaps: [
      { infinitive: 'go', correctTense: 'past_simple_en', correctForm: 'went', pronoun: 'she', explanation: { en: 'Completed action yesterday → Past Simple', es: 'Acción completada ayer → Past Simple', fr: 'Action terminée hier → Past Simple', de: 'Abgeschlossene Handlung gestern → Past Simple' } },
      { infinitive: 'buy', correctTense: 'past_simple_en', correctForm: 'bought', pronoun: 'she', explanation: { en: 'Sequential completed action → Past Simple', es: 'Acción secuencial completada → Past Simple', fr: 'Action séquentielle terminée → Past Simple', de: 'Aufeinanderfolgende Handlung → Past Simple' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-002',
    template: 'While I {0} home, it started to rain.',
    gaps: [
      { infinitive: 'walk', correctTense: 'past_continuous_en', correctForm: 'was walking', pronoun: 'I', explanation: { en: 'Background action interrupted → Past Continuous', es: 'Acción de fondo interrumpida → Past Continuous', fr: 'Action de fond interrompue → Past Continuous', de: 'Hintergrundhandlung unterbrochen → Past Continuous' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-003',
    template: 'I {0} to London three times this year.',
    gaps: [
      { infinitive: 'be', correctTense: 'present_perfect_en', correctForm: 'have been', pronoun: 'I', explanation: { en: 'Experience within unfinished time (this year) → Present Perfect', es: 'Experiencia en tiempo inacabado (this year) → Present Perfect', fr: 'Expérience dans un temps inachevé (this year) → Present Perfect', de: 'Erfahrung in unabgeschlossener Zeit (this year) → Present Perfect' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-004',
    template: 'When I arrived, everyone {0} already.',
    gaps: [
      { infinitive: 'leave', correctTense: 'past_perfect_en', correctForm: 'had left', pronoun: 'they', explanation: { en: 'Action before another past action → Past Perfect', es: 'Acción anterior a otra acción pasada → Past Perfect', fr: 'Action antérieure à une autre action passée → Past Perfect', de: 'Handlung vor einer anderen vergangenen Handlung → Past Perfect' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-005',
    template: 'At 8 PM last night, we {0} dinner and {1} about our holiday.',
    gaps: [
      { infinitive: 'have', correctTense: 'past_continuous_en', correctForm: 'were having', pronoun: 'we', explanation: { en: 'Action in progress at a specific time → Past Continuous', es: 'Acción en progreso en un momento específico → Past Continuous', fr: 'Action en cours à un moment précis → Past Continuous', de: 'Handlung in einem bestimmten Moment → Past Continuous' } },
      { infinitive: 'talk', correctTense: 'past_continuous_en', correctForm: 'were talking', pronoun: 'we', explanation: { en: 'Simultaneous ongoing action → Past Continuous', es: 'Acción simultánea en curso → Past Continuous', fr: 'Action simultanée en cours → Past Continuous', de: 'Gleichzeitige andauernde Handlung → Past Continuous' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-006',
    template: 'She {0} her keys, so she can\'t open the door.',
    gaps: [
      { infinitive: 'lose', correctTense: 'present_perfect_en', correctForm: 'has lost', pronoun: 'she', explanation: { en: 'Past action with present result → Present Perfect', es: 'Acción pasada con resultado presente → Present Perfect', fr: 'Action passée avec résultat présent → Present Perfect', de: 'Vergangene Handlung mit gegenwärtigem Ergebnis → Present Perfect' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-007',
    template: 'He told me he {0} the movie before.',
    gaps: [
      { infinitive: 'see', correctTense: 'past_perfect_en', correctForm: 'had seen', pronoun: 'he', explanation: { en: 'Action before another past moment (told me) → Past Perfect', es: 'Acción anterior a otro momento pasado → Past Perfect', fr: 'Action antérieure à un autre moment passé → Past Perfect', de: 'Handlung vor einem anderen vergangenen Zeitpunkt → Past Perfect' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-008',
    template: 'I {0} French for five years now.',
    gaps: [
      { infinitive: 'study', correctTense: 'present_perfect_continuous_en', correctForm: 'have been studying', pronoun: 'I', explanation: { en: 'Duration up to now (for five years) → Present Perfect Continuous', es: 'Duración hasta ahora (for five years) → Present Perfect Continuous', fr: 'Durée jusqu\'à maintenant (for five years) → Present Perfect Continuous', de: 'Dauer bis jetzt (for five years) → Present Perfect Continuous' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-009',
    template: 'The children {0} in the garden when their mother {1} them inside.',
    gaps: [
      { infinitive: 'play', correctTense: 'past_continuous_en', correctForm: 'were playing', pronoun: 'they', explanation: { en: 'Background activity → Past Continuous', es: 'Actividad de fondo → Past Continuous', fr: 'Activité de fond → Past Continuous', de: 'Hintergrundaktivität → Past Continuous' } },
      { infinitive: 'call', correctTense: 'past_simple_en', correctForm: 'called', pronoun: 'she', explanation: { en: 'Interrupting action → Past Simple', es: 'Acción que interrumpe → Past Simple', fr: 'Action interruptrice → Past Simple', de: 'Unterbrechende Handlung → Past Simple' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-010',
    template: 'They {0} married in 2015 and {1} together ever since.',
    gaps: [
      { infinitive: 'get', correctTense: 'past_simple_en', correctForm: 'got', pronoun: 'they', explanation: { en: 'Specific past event (in 2015) → Past Simple', es: 'Evento pasado específico (in 2015) → Past Simple', fr: 'Événement passé précis (in 2015) → Past Simple', de: 'Bestimmtes vergangenes Ereignis (in 2015) → Past Simple' } },
      { infinitive: 'be', correctTense: 'present_perfect_en', correctForm: 'have been', pronoun: 'they', explanation: { en: 'Continuing state up to now (ever since) → Present Perfect', es: 'Estado que continúa hasta ahora (ever since) → Present Perfect', fr: 'État qui continue jusqu\'à maintenant (ever since) → Present Perfect', de: 'Andauernder Zustand bis jetzt (ever since) → Present Perfect' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-011',
    template: 'By the time the ambulance {0}, the patient {1} consciousness.',
    gaps: [
      { infinitive: 'arrive', correctTense: 'past_simple_en', correctForm: 'arrived', pronoun: 'it', explanation: { en: 'Reference point in time → Past Simple', es: 'Punto de referencia en el tiempo → Past Simple', fr: 'Point de référence dans le temps → Past Simple', de: 'Bezugspunkt in der Zeit → Past Simple' } },
      { infinitive: 'lose', correctTense: 'past_perfect_en', correctForm: 'had lost', pronoun: 'he', explanation: { en: 'Earlier action (before ambulance arrived) → Past Perfect', es: 'Acción anterior (antes de que llegara la ambulancia) → Past Perfect', fr: 'Action antérieure (avant l\'arrivée de l\'ambulance) → Past Perfect', de: 'Frühere Handlung (vor Ankunft des Krankenwagens) → Past Perfect' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-012',
    template: 'She {0} three different countries before she {1} thirty.',
    gaps: [
      { infinitive: 'visit', correctTense: 'past_perfect_en', correctForm: 'had visited', pronoun: 'she', explanation: { en: 'Action completed before another past event → Past Perfect', es: 'Acción completada antes de otro evento pasado → Past Perfect', fr: 'Action terminée avant un autre événement passé → Past Perfect', de: 'Handlung vor einem anderen vergangenen Ereignis abgeschlossen → Past Perfect' } },
      { infinitive: 'turn', correctTense: 'past_simple_en', correctForm: 'turned', pronoun: 'she', explanation: { en: 'Reference point in the past → Past Simple', es: 'Punto de referencia en el pasado → Past Simple', fr: 'Point de référence dans le passé → Past Simple', de: 'Bezugspunkt in der Vergangenheit → Past Simple' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-013',
    template: 'We {0} at the restaurant for over an hour before the waiter {1} our order.',
    gaps: [
      { infinitive: 'wait', correctTense: 'past_perfect_continuous_en', correctForm: 'had been waiting', pronoun: 'we', explanation: { en: 'Duration before a past event → Past Perfect Continuous', es: 'Duración antes de un evento pasado → Past Perfect Continuous', fr: 'Durée avant un événement passé → Past Perfect Continuous', de: 'Dauer vor einem vergangenen Ereignis → Past Perfect Continuous' } },
      { infinitive: 'take', correctTense: 'past_simple_en', correctForm: 'took', pronoun: 'he', explanation: { en: 'Completed action that ended the wait → Past Simple', es: 'Acción completada que terminó la espera → Past Simple', fr: 'Action terminée qui a mis fin à l\'attente → Past Simple', de: 'Abgeschlossene Handlung, die das Warten beendete → Past Simple' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-014',
    template: 'He {0} his homework yet.',
    gaps: [
      { infinitive: 'finish', correctTense: 'present_perfect_en', correctForm: 'hasn\'t finished', pronoun: 'he', explanation: { en: 'Unfinished action up to now (yet) → Present Perfect negative', es: 'Acción inacabada hasta ahora (yet) → Present Perfect negativo', fr: 'Action inachevée jusqu\'à maintenant (yet) → Present Perfect négatif', de: 'Unvollendete Handlung bis jetzt (yet) → Present Perfect Negation' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-015',
    template: 'Last summer, they {0} across Europe for three weeks.',
    gaps: [
      { infinitive: 'travel', correctTense: 'past_simple_en', correctForm: 'travelled', pronoun: 'they', explanation: { en: 'Completed action in a finished time period → Past Simple', es: 'Acción completada en un periodo terminado → Past Simple', fr: 'Action terminée dans une période révolue → Past Simple', de: 'Abgeschlossene Handlung in einem beendeten Zeitraum → Past Simple' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-016',
    template: 'She {0} all morning, so she was exhausted by lunchtime.',
    gaps: [
      { infinitive: 'run', correctTense: 'past_perfect_continuous_en', correctForm: 'had been running', pronoun: 'she', explanation: { en: 'Duration leading to a past result → Past Perfect Continuous', es: 'Duración que lleva a un resultado pasado → Past Perfect Continuous', fr: 'Durée menant à un résultat passé → Past Perfect Continuous', de: 'Dauer, die zu einem vergangenen Ergebnis führt → Past Perfect Continuous' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-017',
    template: 'I {0} never {1} sushi before I went to Japan.',
    gaps: [
      { infinitive: 'have', correctTense: 'past_perfect_en', correctForm: 'had', pronoun: 'I', explanation: { en: 'Auxiliary of past perfect → had', es: 'Auxiliar del past perfect → had', fr: 'Auxiliaire du past perfect → had', de: 'Hilfsverb des Past Perfect → had' } },
      { infinitive: 'try', correctTense: 'past_perfect_en', correctForm: 'tried', pronoun: 'I', explanation: { en: 'Experience before another past event → Past Perfect', es: 'Experiencia antes de otro evento pasado → Past Perfect', fr: 'Expérience avant un autre événement passé → Past Perfect', de: 'Erfahrung vor einem anderen vergangenen Ereignis → Past Perfect' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-018',
    template: 'They {0} to this school since 2019.',
    gaps: [
      { infinitive: 'go', correctTense: 'present_perfect_continuous_en', correctForm: 'have been going', pronoun: 'they', explanation: { en: 'Ongoing action from a past point to now (since) → Present Perfect Continuous', es: 'Acción continua desde un punto pasado hasta ahora (since) → Present Perfect Continuous', fr: 'Action continue depuis un point passé jusqu\'à maintenant (since) → Present Perfect Continuous', de: 'Andauernde Handlung von einem vergangenen Zeitpunkt bis jetzt (since) → Present Perfect Continuous' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-019',
    template: 'The phone {0} while I {1} a shower.',
    gaps: [
      { infinitive: 'ring', correctTense: 'past_simple_en', correctForm: 'rang', pronoun: 'it', explanation: { en: 'Short interrupting action → Past Simple', es: 'Acción corta que interrumpe → Past Simple', fr: 'Action courte qui interrompt → Past Simple', de: 'Kurze unterbrechende Handlung → Past Simple' } },
      { infinitive: 'take', correctTense: 'past_continuous_en', correctForm: 'was taking', pronoun: 'I', explanation: { en: 'Longer action in progress when interrupted → Past Continuous', es: 'Acción más larga en progreso cuando fue interrumpida → Past Continuous', fr: 'Action plus longue en cours quand elle est interrompue → Past Continuous', de: 'Längere laufende Handlung, als sie unterbrochen wurde → Past Continuous' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-020',
    template: 'He {0} just {1} when the boss walked in.',
    gaps: [
      { infinitive: 'have', correctTense: 'past_perfect_en', correctForm: 'had', pronoun: 'he', explanation: { en: 'Auxiliary "had" for past perfect with "just"', es: 'Auxiliar "had" para past perfect con "just"', fr: 'Auxiliaire « had » pour le past perfect avec « just »', de: 'Hilfsverb „had" für Past Perfect mit „just"' } },
      { infinitive: 'arrive', correctTense: 'past_perfect_en', correctForm: 'arrived', pronoun: 'he', explanation: { en: 'Action completed shortly before another past event (just) → Past Perfect', es: 'Acción completada poco antes de otro evento pasado (just) → Past Perfect', fr: 'Action terminée peu avant un autre événement passé (just) → Past Perfect', de: 'Handlung kurz vor einem anderen vergangenen Ereignis abgeschlossen (just) → Past Perfect' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-021',
    template: 'We {0} each other since primary school.',
    gaps: [
      { infinitive: 'know', correctTense: 'present_perfect_en', correctForm: 'have known', pronoun: 'we', explanation: { en: 'State continuing from past to present (since) → Present Perfect', es: 'Estado que continúa del pasado al presente (since) → Present Perfect', fr: 'État continu du passé au présent (since) → Present Perfect', de: 'Zustand, der von der Vergangenheit bis zur Gegenwart andauert (since) → Present Perfect' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-022',
    template: 'She {0} the piano beautifully at the concert last Friday.',
    gaps: [
      { infinitive: 'play', correctTense: 'past_simple_en', correctForm: 'played', pronoun: 'she', explanation: { en: 'Completed event at a specific past time → Past Simple', es: 'Evento completado en un momento específico pasado → Past Simple', fr: 'Événement terminé à un moment passé précis → Past Simple', de: 'Abgeschlossenes Ereignis zu einem bestimmten vergangenen Zeitpunkt → Past Simple' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-023',
    template: 'At midnight, the whole city {0} fireworks.',
    gaps: [
      { infinitive: 'watch', correctTense: 'past_continuous_en', correctForm: 'was watching', pronoun: 'it', explanation: { en: 'Action in progress at a specific past moment → Past Continuous', es: 'Acción en progreso en un momento pasado específico → Past Continuous', fr: 'Action en cours à un moment passé précis → Past Continuous', de: 'Handlung in einem bestimmten vergangenen Moment → Past Continuous' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-024',
    template: 'You look tired. {0} you {1} well recently?',
    gaps: [
      { infinitive: 'have', correctTense: 'present_perfect_continuous_en', correctForm: 'Have', pronoun: 'you', explanation: { en: 'Auxiliary for present perfect continuous question', es: 'Auxiliar para pregunta en present perfect continuous', fr: 'Auxiliaire pour la question au present perfect continuous', de: 'Hilfsverb für Present Perfect Continuous-Frage' } },
      { infinitive: 'sleep', correctTense: 'present_perfect_continuous_en', correctForm: 'been sleeping', pronoun: 'you', explanation: { en: 'Recent ongoing activity with visible result (you look tired) → Present Perfect Continuous', es: 'Actividad reciente continua con resultado visible → Present Perfect Continuous', fr: 'Activité récente continue avec résultat visible → Present Perfect Continuous', de: 'Kürzliche andauernde Aktivität mit sichtbarem Ergebnis → Present Perfect Continuous' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-025',
    template: 'The company {0} over 500 employees since it {1} in 2010.',
    gaps: [
      { infinitive: 'hire', correctTense: 'present_perfect_en', correctForm: 'has hired', pronoun: 'it', explanation: { en: 'Accumulated result from past to present → Present Perfect', es: 'Resultado acumulado del pasado al presente → Present Perfect', fr: 'Résultat cumulé du passé au présent → Present Perfect', de: 'Kumuliertes Ergebnis von der Vergangenheit bis zur Gegenwart → Present Perfect' } },
      { infinitive: 'open', correctTense: 'past_simple_en', correctForm: 'opened', pronoun: 'it', explanation: { en: 'Specific past event (in 2010) → Past Simple', es: 'Evento pasado específico (in 2010) → Past Simple', fr: 'Événement passé précis (in 2010) → Past Simple', de: 'Bestimmtes vergangenes Ereignis (in 2010) → Past Simple' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-026',
    template: 'When I was young, I {0} to climb trees every afternoon.',
    gaps: [
      { infinitive: 'use', correctTense: 'past_simple_en', correctForm: 'used', pronoun: 'I', explanation: { en: '"Used to" for past habits that no longer happen → Past Simple', es: '"Used to" para hábitos pasados que ya no ocurren → Past Simple', fr: '« Used to » pour les habitudes passées → Past Simple', de: '„Used to" für vergangene Gewohnheiten → Past Simple' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-027',
    template: 'We {0} the museum twice this month.',
    gaps: [
      { infinitive: 'visit', correctTense: 'present_perfect_en', correctForm: 'have visited', pronoun: 'we', explanation: { en: 'Repeated action in an unfinished time period (this month) → Present Perfect', es: 'Acción repetida en un periodo inacabado (this month) → Present Perfect', fr: 'Action répétée dans une période inachevée (this month) → Present Perfect', de: 'Wiederholte Handlung in einem unvollendeten Zeitraum (this month) → Present Perfect' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-028',
    template: 'He {0} his car for two hours before he finally {1} the problem.',
    gaps: [
      { infinitive: 'repair', correctTense: 'past_perfect_en', correctForm: 'had been repairing', pronoun: 'he', explanation: { en: 'Duration of activity before a past result → Past Perfect Continuous', es: 'Duración de actividad antes de un resultado pasado → Past Perfect Continuous', fr: 'Durée d\'activité avant un résultat passé → Past Perfect Continuous', de: 'Dauer der Aktivität vor einem vergangenen Ergebnis → Past Perfect Continuous' } },
      { infinitive: 'find', correctTense: 'past_simple_en', correctForm: 'found', pronoun: 'he', explanation: { en: 'Completed discovery → Past Simple', es: 'Descubrimiento completado → Past Simple', fr: 'Découverte terminée → Past Simple', de: 'Abgeschlossene Entdeckung → Past Simple' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-029',
    template: 'I {0} that book yet. Is it any good?',
    gaps: [
      { infinitive: 'read', correctTense: 'present_perfect_en', correctForm: 'haven\'t read', pronoun: 'I', explanation: { en: 'Unfinished action up to now with "yet" → Present Perfect negative', es: 'Acción inacabada hasta ahora con "yet" → Present Perfect negativo', fr: 'Action inachevée jusqu\'à maintenant avec « yet » → Present Perfect négatif', de: 'Unvollendete Handlung bis jetzt mit „yet" → Present Perfect Negation' } },
    ],
    category: 'past',
    language: 'en',
  },
  {
    id: 'en-past-030',
    template: 'The dog {0} the entire cake while nobody {1}.',
    gaps: [
      { infinitive: 'eat', correctTense: 'past_simple_en', correctForm: 'ate', pronoun: 'it', explanation: { en: 'Completed past action → Past Simple', es: 'Acción pasada completada → Past Simple', fr: 'Action passée terminée → Past Simple', de: 'Abgeschlossene vergangene Handlung → Past Simple' } },
      { infinitive: 'look', correctTense: 'past_continuous_en', correctForm: 'was looking', pronoun: 'nobody', explanation: { en: 'Background situation → Past Continuous', es: 'Situación de fondo → Past Continuous', fr: 'Situation de fond → Past Continuous', de: 'Hintergrundsituation → Past Continuous' } },
    ],
    category: 'past',
    language: 'en',
  },

  // ============================================================
  // CATEGORY: PRESENT (Present Simple, Present Continuous)
  // ============================================================

  {
    id: 'en-present-001',
    template: 'She {0} English at a language school.',
    gaps: [
      { infinitive: 'teach', correctTense: 'present_simple_en', correctForm: 'teaches', pronoun: 'she', explanation: { en: 'Permanent job/situation → Present Simple', es: 'Trabajo/situación permanente → Present Simple', fr: 'Emploi/situation permanent(e) → Present Simple', de: 'Dauerhafter Beruf/Situation → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-002',
    template: 'Right now, the children {0} in the garden.',
    gaps: [
      { infinitive: 'play', correctTense: 'present_continuous_en', correctForm: 'are playing', pronoun: 'they', explanation: { en: 'Action happening right now → Present Continuous', es: 'Acción que ocurre ahora mismo → Present Continuous', fr: 'Action en cours maintenant → Present Continuous', de: 'Handlung, die gerade passiert → Present Continuous' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-003',
    template: 'Water {0} at 100 degrees Celsius.',
    gaps: [
      { infinitive: 'boil', correctTense: 'present_simple_en', correctForm: 'boils', pronoun: 'it', explanation: { en: 'Scientific fact → Present Simple', es: 'Hecho científico → Present Simple', fr: 'Fait scientifique → Present Simple', de: 'Wissenschaftliche Tatsache → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-004',
    template: 'Look! The sun {0}.',
    gaps: [
      { infinitive: 'shine', correctTense: 'present_continuous_en', correctForm: 'is shining', pronoun: 'it', explanation: { en: 'Current observable action (Look!) → Present Continuous', es: 'Acción observable actual (Look!) → Present Continuous', fr: 'Action observable en cours (Look!) → Present Continuous', de: 'Aktuelle beobachtbare Handlung (Look!) → Present Continuous' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-005',
    template: 'He {0} coffee every morning before work.',
    gaps: [
      { infinitive: 'drink', correctTense: 'present_simple_en', correctForm: 'drinks', pronoun: 'he', explanation: { en: 'Daily routine (every morning) → Present Simple', es: 'Rutina diaria (every morning) → Present Simple', fr: 'Routine quotidienne (every morning) → Present Simple', de: 'Tägliche Routine (every morning) → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-006',
    template: 'This week, she {0} from home because the office is closed.',
    gaps: [
      { infinitive: 'work', correctTense: 'present_continuous_en', correctForm: 'is working', pronoun: 'she', explanation: { en: 'Temporary situation (this week) → Present Continuous', es: 'Situación temporal (this week) → Present Continuous', fr: 'Situation temporaire (this week) → Present Continuous', de: 'Vorübergehende Situation (this week) → Present Continuous' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-007',
    template: 'The train {0} at 9:15 every day.',
    gaps: [
      { infinitive: 'leave', correctTense: 'present_simple_en', correctForm: 'leaves', pronoun: 'it', explanation: { en: 'Timetable/schedule → Present Simple', es: 'Horario/programa → Present Simple', fr: 'Horaire/programme → Present Simple', de: 'Fahrplan/Zeitplan → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-008',
    template: 'Be quiet! I {0} to concentrate.',
    gaps: [
      { infinitive: 'try', correctTense: 'present_continuous_en', correctForm: 'am trying', pronoun: 'I', explanation: { en: 'Action in progress at the moment → Present Continuous', es: 'Acción en progreso en este momento → Present Continuous', fr: 'Action en cours en ce moment → Present Continuous', de: 'Handlung, die gerade stattfindet → Present Continuous' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-009',
    template: 'He never {0} his homework on time.',
    gaps: [
      { infinitive: 'finish', correctTense: 'present_simple_en', correctForm: 'finishes', pronoun: 'he', explanation: { en: 'Habitual action with "never" → Present Simple', es: 'Acción habitual con "never" → Present Simple', fr: 'Action habituelle avec « never » → Present Simple', de: 'Gewohnheitsmäßige Handlung mit „never" → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-010',
    template: 'They {0} a new house at the moment.',
    gaps: [
      { infinitive: 'build', correctTense: 'present_continuous_en', correctForm: 'are building', pronoun: 'they', explanation: { en: 'Ongoing project (at the moment) → Present Continuous', es: 'Proyecto en curso (at the moment) → Present Continuous', fr: 'Projet en cours (at the moment) → Present Continuous', de: 'Laufendes Projekt (at the moment) → Present Continuous' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-011',
    template: 'I usually {0} to work by bus, but today I {1}.',
    gaps: [
      { infinitive: 'go', correctTense: 'present_simple_en', correctForm: 'go', pronoun: 'I', explanation: { en: 'Habitual action (usually) → Present Simple', es: 'Acción habitual (usually) → Present Simple', fr: 'Action habituelle (usually) → Present Simple', de: 'Gewohnheitsmäßige Handlung (usually) → Present Simple' } },
      { infinitive: 'drive', correctTense: 'present_continuous_en', correctForm: 'am driving', pronoun: 'I', explanation: { en: 'Exception to the routine (today) → Present Continuous', es: 'Excepción a la rutina (today) → Present Continuous', fr: 'Exception à la routine (today) → Present Continuous', de: 'Ausnahme von der Routine (today) → Present Continuous' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-012',
    template: 'The Earth {0} around the Sun.',
    gaps: [
      { infinitive: 'revolve', correctTense: 'present_simple_en', correctForm: 'revolves', pronoun: 'it', explanation: { en: 'General truth / scientific fact → Present Simple', es: 'Verdad general / hecho científico → Present Simple', fr: 'Vérité générale / fait scientifique → Present Simple', de: 'Allgemeine Wahrheit / wissenschaftliche Tatsache → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-013',
    template: 'She {0} increasingly more anxious about the exam.',
    gaps: [
      { infinitive: 'get', correctTense: 'present_continuous_en', correctForm: 'is getting', pronoun: 'she', explanation: { en: 'Changing situation / trend → Present Continuous', es: 'Situación cambiante / tendencia → Present Continuous', fr: 'Situation changeante / tendance → Present Continuous', de: 'Sich verändernde Situation / Tendenz → Present Continuous' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-014',
    template: 'My brother {0} in a bank in the city centre.',
    gaps: [
      { infinitive: 'work', correctTense: 'present_simple_en', correctForm: 'works', pronoun: 'he', explanation: { en: 'Permanent situation / employment → Present Simple', es: 'Situación permanente / empleo → Present Simple', fr: 'Situation permanente / emploi → Present Simple', de: 'Dauerhafte Situation / Beschäftigung → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-015',
    template: 'We {0} dinner for ten people tonight. Can you help?',
    gaps: [
      { infinitive: 'cook', correctTense: 'present_continuous_en', correctForm: 'are cooking', pronoun: 'we', explanation: { en: 'Planned arrangement for tonight → Present Continuous', es: 'Plan fijo para esta noche → Present Continuous', fr: 'Arrangement prévu pour ce soir → Present Continuous', de: 'Geplante Verabredung für heute Abend → Present Continuous' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-016',
    template: 'It {0} a lot in tropical countries.',
    gaps: [
      { infinitive: 'rain', correctTense: 'present_simple_en', correctForm: 'rains', pronoun: 'it', explanation: { en: 'General fact about climate → Present Simple', es: 'Hecho general sobre el clima → Present Simple', fr: 'Fait général sur le climat → Present Simple', de: 'Allgemeine Tatsache über das Klima → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-017',
    template: 'Listen! Someone {0} at the door.',
    gaps: [
      { infinitive: 'knock', correctTense: 'present_continuous_en', correctForm: 'is knocking', pronoun: 'someone', explanation: { en: 'Action perceived right now (Listen!) → Present Continuous', es: 'Acción percibida ahora mismo (Listen!) → Present Continuous', fr: 'Action perçue en ce moment (Listen!) → Present Continuous', de: 'Gerade wahrgenommene Handlung (Listen!) → Present Continuous' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-018',
    template: 'She always {0} about her neighbours.',
    gaps: [
      { infinitive: 'complain', correctTense: 'present_simple_en', correctForm: 'complains', pronoun: 'she', explanation: { en: 'Habitual action with "always" (permanent habit) → Present Simple', es: 'Acción habitual con "always" (hábito permanente) → Present Simple', fr: 'Action habituelle avec « always » (habitude permanente) → Present Simple', de: 'Gewohnheitsmäßige Handlung mit „always" (dauerhafte Gewohnheit) → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-019',
    template: 'He {0} always {1} his phone in meetings. It\'s so rude!',
    gaps: [
      { infinitive: 'be', correctTense: 'present_continuous_en', correctForm: 'is', pronoun: 'he', explanation: { en: 'Auxiliary "be" for present continuous with "always" (annoying habit)', es: 'Auxiliar "be" para present continuous con "always" (hábito molesto)', fr: 'Auxiliaire « be » pour le present continuous avec « always » (habitude agaçante)', de: 'Hilfsverb „be" für Present Continuous mit „always" (nervige Gewohnheit)' } },
      { infinitive: 'check', correctTense: 'present_continuous_en', correctForm: 'checking', pronoun: 'he', explanation: { en: '"Always" + Present Continuous = annoying repeated action', es: '"Always" + Present Continuous = acción repetida molesta', fr: '« Always » + Present Continuous = action répétée agaçante', de: '„Always" + Present Continuous = nervige wiederholte Handlung' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-020',
    template: 'The museum {0} at 10 AM and {1} at 6 PM.',
    gaps: [
      { infinitive: 'open', correctTense: 'present_simple_en', correctForm: 'opens', pronoun: 'it', explanation: { en: 'Fixed schedule → Present Simple', es: 'Horario fijo → Present Simple', fr: 'Horaire fixe → Present Simple', de: 'Fester Zeitplan → Present Simple' } },
      { infinitive: 'close', correctTense: 'present_simple_en', correctForm: 'closes', pronoun: 'it', explanation: { en: 'Fixed schedule → Present Simple', es: 'Horario fijo → Present Simple', fr: 'Horaire fixe → Present Simple', de: 'Fester Zeitplan → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-021',
    template: 'I {0} what you mean. That makes sense.',
    gaps: [
      { infinitive: 'understand', correctTense: 'present_simple_en', correctForm: 'understand', pronoun: 'I', explanation: { en: 'State verb (understand) → Present Simple, not continuous', es: 'Verbo de estado (understand) → Present Simple, no continuo', fr: 'Verbe d\'état (understand) → Present Simple, pas continu', de: 'Zustandsverb (understand) → Present Simple, nicht Continuous' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-022',
    template: 'The population of the world {0} rapidly.',
    gaps: [
      { infinitive: 'grow', correctTense: 'present_continuous_en', correctForm: 'is growing', pronoun: 'it', explanation: { en: 'Gradual change / developing trend → Present Continuous', es: 'Cambio gradual / tendencia en desarrollo → Present Continuous', fr: 'Changement graduel / tendance en développement → Present Continuous', de: 'Allmähliche Veränderung / sich entwickelnder Trend → Present Continuous' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-023',
    template: 'We {0} pizza twice a week.',
    gaps: [
      { infinitive: 'eat', correctTense: 'present_simple_en', correctForm: 'eat', pronoun: 'we', explanation: { en: 'Regular frequency (twice a week) → Present Simple', es: 'Frecuencia regular (twice a week) → Present Simple', fr: 'Fréquence régulière (twice a week) → Present Simple', de: 'Regelmäßige Häufigkeit (twice a week) → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-024',
    template: 'She {0} three languages fluently.',
    gaps: [
      { infinitive: 'speak', correctTense: 'present_simple_en', correctForm: 'speaks', pronoun: 'she', explanation: { en: 'Permanent ability → Present Simple', es: 'Capacidad permanente → Present Simple', fr: 'Capacité permanente → Present Simple', de: 'Dauerhafte Fähigkeit → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-025',
    template: 'Shh! The baby {0}. Don\'t make noise.',
    gaps: [
      { infinitive: 'sleep', correctTense: 'present_continuous_en', correctForm: 'is sleeping', pronoun: 'it', explanation: { en: 'Action in progress right now (Shh!) → Present Continuous', es: 'Acción en progreso ahora mismo (Shh!) → Present Continuous', fr: 'Action en cours maintenant (Shh!) → Present Continuous', de: 'Handlung, die gerade passiert (Shh!) → Present Continuous' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-026',
    template: 'I {0} this cake tastes amazing!',
    gaps: [
      { infinitive: 'think', correctTense: 'present_simple_en', correctForm: 'think', pronoun: 'I', explanation: { en: 'Opinion/belief (state verb "think") → Present Simple', es: 'Opinión/creencia (verbo de estado "think") → Present Simple', fr: 'Opinion/croyance (verbe d\'état « think ») → Present Simple', de: 'Meinung/Überzeugung (Zustandsverb „think") → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-027',
    template: 'More and more people {0} electric cars these days.',
    gaps: [
      { infinitive: 'buy', correctTense: 'present_continuous_en', correctForm: 'are buying', pronoun: 'they', explanation: { en: 'Current trend (these days) → Present Continuous', es: 'Tendencia actual (these days) → Present Continuous', fr: 'Tendance actuelle (these days) → Present Continuous', de: 'Aktueller Trend (these days) → Present Continuous' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-028',
    template: 'This soup {0} delicious. What\'s in it?',
    gaps: [
      { infinitive: 'taste', correctTense: 'present_simple_en', correctForm: 'tastes', pronoun: 'it', explanation: { en: 'Sense verb describing a state → Present Simple', es: 'Verbo de sentido que describe un estado → Present Simple', fr: 'Verbe de sens décrivant un état → Present Simple', de: 'Sinnesverb, das einen Zustand beschreibt → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-029',
    template: 'They {0} to a new flat next weekend.',
    gaps: [
      { infinitive: 'move', correctTense: 'present_continuous_en', correctForm: 'are moving', pronoun: 'they', explanation: { en: 'Fixed future arrangement (next weekend) → Present Continuous', es: 'Plan fijo futuro (next weekend) → Present Continuous', fr: 'Arrangement futur fixe (next weekend) → Present Continuous', de: 'Feste zukünftige Vereinbarung (next weekend) → Present Continuous' } },
    ],
    category: 'present',
    language: 'en',
  },
  {
    id: 'en-present-030',
    template: 'He {0} as a volunteer at the hospital on Saturdays.',
    gaps: [
      { infinitive: 'work', correctTense: 'present_simple_en', correctForm: 'works', pronoun: 'he', explanation: { en: 'Regular weekend activity → Present Simple', es: 'Actividad regular de fin de semana → Present Simple', fr: 'Activité régulière du week-end → Present Simple', de: 'Regelmäßige Wochenendaktivität → Present Simple' } },
    ],
    category: 'present',
    language: 'en',
  },

  // ============================================================
  // CATEGORY: FUTURE (Will, Going to, Future Perfect)
  // ============================================================

  {
    id: 'en-future-001',
    template: 'I think it {0} tomorrow.',
    gaps: [
      { infinitive: 'rain', correctTense: 'future_will', correctForm: 'will rain', pronoun: 'it', explanation: { en: 'Prediction with "I think" → Will', es: 'Predicción con "I think" → Will', fr: 'Prédiction avec « I think » → Will', de: 'Vorhersage mit „I think" → Will' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-002',
    template: 'We {0} to Spain next summer. We already booked the flights.',
    gaps: [
      { infinitive: 'go', correctTense: 'future_going_to', correctForm: 'are going to go', pronoun: 'we', explanation: { en: 'Planned intention (already decided) → Going to', es: 'Intención planificada (ya decidido) → Going to', fr: 'Intention planifiée (déjà décidé) → Going to', de: 'Geplante Absicht (bereits entschieden) → Going to' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-003',
    template: 'Don\'t worry, I {0} you with the luggage.',
    gaps: [
      { infinitive: 'help', correctTense: 'future_will', correctForm: 'will help', pronoun: 'I', explanation: { en: 'Spontaneous offer → Will', es: 'Ofrecimiento espontáneo → Will', fr: 'Offre spontanée → Will', de: 'Spontanes Angebot → Will' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-004',
    template: 'Look at those clouds! It {0} soon.',
    gaps: [
      { infinitive: 'rain', correctTense: 'future_going_to', correctForm: 'is going to rain', pronoun: 'it', explanation: { en: 'Prediction based on evidence → Going to', es: 'Predicción basada en evidencia → Going to', fr: 'Prédiction basée sur des preuves → Going to', de: 'Vorhersage basierend auf Anzeichen → Going to' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-005',
    template: 'By next year, she {0} her degree.',
    gaps: [
      { infinitive: 'finish', correctTense: 'future_perfect_en', correctForm: 'will have finished', pronoun: 'she', explanation: { en: 'Action completed before a future point → Future Perfect', es: 'Acción completada antes de un punto futuro → Future Perfect', fr: 'Action terminée avant un point futur → Future Perfect', de: 'Handlung vor einem zukünftigen Zeitpunkt abgeschlossen → Future Perfect' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-006',
    template: 'I promise I {0} you every day.',
    gaps: [
      { infinitive: 'call', correctTense: 'future_will', correctForm: 'will call', pronoun: 'I', explanation: { en: 'Promise → Will', es: 'Promesa → Will', fr: 'Promesse → Will', de: 'Versprechen → Will' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-007',
    template: 'She {0} a doctor when she grows up. She studies very hard.',
    gaps: [
      { infinitive: 'be', correctTense: 'future_going_to', correctForm: 'is going to be', pronoun: 'she', explanation: { en: 'Intention with evidence (studies hard) → Going to', es: 'Intención con evidencia (studies hard) → Going to', fr: 'Intention avec preuve (studies hard) → Going to', de: 'Absicht mit Hinweisen (studies hard) → Going to' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-008',
    template: 'This time next week, I {0} on a beach.',
    gaps: [
      { infinitive: 'lie', correctTense: 'future_continuous_en', correctForm: 'will be lying', pronoun: 'I', explanation: { en: 'Action in progress at a future point → Future Continuous', es: 'Acción en progreso en un punto futuro → Future Continuous', fr: 'Action en cours à un point futur → Future Continuous', de: 'Handlung in einem zukünftigen Moment → Future Continuous' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-009',
    template: 'I {0} you when I get home.',
    gaps: [
      { infinitive: 'call', correctTense: 'future_will', correctForm: 'will call', pronoun: 'I', explanation: { en: 'Promise about the future → Will', es: 'Promesa sobre el futuro → Will', fr: 'Promesse sur l\'avenir → Will', de: 'Versprechen über die Zukunft → Will' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-010',
    template: 'By 2030, scientists {0} a cure for the disease.',
    gaps: [
      { infinitive: 'find', correctTense: 'future_perfect_en', correctForm: 'will have found', pronoun: 'they', explanation: { en: 'Action completed before a future date → Future Perfect', es: 'Acción completada antes de una fecha futura → Future Perfect', fr: 'Action terminée avant une date future → Future Perfect', de: 'Handlung vor einem zukünftigen Datum abgeschlossen → Future Perfect' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-011',
    template: 'I {0} probably {1} late tonight.',
    gaps: [
      { infinitive: 'be', correctTense: 'future_will', correctForm: 'will', pronoun: 'I', explanation: { en: 'Prediction with "probably" → Will', es: 'Predicción con "probably" → Will', fr: 'Prédiction avec « probably » → Will', de: 'Vorhersage mit „probably" → Will' } },
      { infinitive: 'be', correctTense: 'future_will', correctForm: 'be', pronoun: 'I', explanation: { en: 'Continuation of will + infinitive', es: 'Continuación de will + infinitivo', fr: 'Suite de will + infinitif', de: 'Fortsetzung von will + Infinitiv' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-012',
    template: 'He {0} to paint the whole house this weekend.',
    gaps: [
      { infinitive: 'go', correctTense: 'future_going_to', correctForm: 'is going to', pronoun: 'he', explanation: { en: 'Pre-planned intention → Going to', es: 'Intención previamente planificada → Going to', fr: 'Intention préalablement planifiée → Going to', de: 'Zuvor geplante Absicht → Going to' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-013',
    template: 'That bag is too heavy. I {0} it for you.',
    gaps: [
      { infinitive: 'carry', correctTense: 'future_will', correctForm: 'will carry', pronoun: 'I', explanation: { en: 'Spontaneous decision to help → Will', es: 'Decisión espontánea de ayudar → Will', fr: 'Décision spontanée d\'aider → Will', de: 'Spontane Entscheidung zu helfen → Will' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-014',
    template: 'Be careful! You {0} that glass.',
    gaps: [
      { infinitive: 'drop', correctTense: 'future_going_to', correctForm: 'are going to drop', pronoun: 'you', explanation: { en: 'Prediction based on current evidence → Going to', es: 'Predicción basada en evidencia actual → Going to', fr: 'Prédiction basée sur des preuves actuelles → Going to', de: 'Vorhersage basierend auf aktuellen Anzeichen → Going to' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-015',
    template: 'By the time you arrive, we {0} all the food.',
    gaps: [
      { infinitive: 'eat', correctTense: 'future_perfect_en', correctForm: 'will have eaten', pronoun: 'we', explanation: { en: 'Action completed before a future moment → Future Perfect', es: 'Acción completada antes de un momento futuro → Future Perfect', fr: 'Action terminée avant un moment futur → Future Perfect', de: 'Handlung vor einem zukünftigen Moment abgeschlossen → Future Perfect' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-016',
    template: 'I think technology {0} the way we live.',
    gaps: [
      { infinitive: 'change', correctTense: 'future_will', correctForm: 'will change', pronoun: 'it', explanation: { en: 'General prediction/belief about the future → Will', es: 'Predicción/creencia general sobre el futuro → Will', fr: 'Prédiction/croyance générale sur l\'avenir → Will', de: 'Allgemeine Vorhersage/Überzeugung über die Zukunft → Will' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-017',
    template: 'They {0} a new shopping centre on Park Street.',
    gaps: [
      { infinitive: 'build', correctTense: 'future_going_to', correctForm: 'are going to build', pronoun: 'they', explanation: { en: 'Decided plan (already arranged) → Going to', es: 'Plan decidido (ya arreglado) → Going to', fr: 'Plan décidé (déjà arrangé) → Going to', de: 'Beschlossener Plan (bereits vereinbart) → Going to' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-018',
    template: 'I\'m sure she {0} the interview. She\'s very talented.',
    gaps: [
      { infinitive: 'pass', correctTense: 'future_will', correctForm: 'will pass', pronoun: 'she', explanation: { en: 'Confident prediction (I\'m sure) → Will', es: 'Predicción segura (I\'m sure) → Will', fr: 'Prédiction confiante (I\'m sure) → Will', de: 'Sichere Vorhersage (I\'m sure) → Will' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-019',
    template: 'We {0} to adopt a puppy. We\'ve already prepared the house.',
    gaps: [
      { infinitive: 'go', correctTense: 'future_going_to', correctForm: 'are going to', pronoun: 'we', explanation: { en: 'Intention with prior preparation → Going to', es: 'Intención con preparación previa → Going to', fr: 'Intention avec préparation préalable → Going to', de: 'Absicht mit vorheriger Vorbereitung → Going to' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-020',
    template: 'By this time tomorrow, he {0} his final exam.',
    gaps: [
      { infinitive: 'take', correctTense: 'future_perfect_en', correctForm: 'will have taken', pronoun: 'he', explanation: { en: 'Action completed before a specific future time → Future Perfect', es: 'Acción completada antes de un momento futuro específico → Future Perfect', fr: 'Action terminée avant un moment futur précis → Future Perfect', de: 'Handlung vor einem bestimmten zukünftigen Zeitpunkt abgeschlossen → Future Perfect' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-021',
    template: 'One day, humans {0} on Mars.',
    gaps: [
      { infinitive: 'live', correctTense: 'future_will', correctForm: 'will live', pronoun: 'they', explanation: { en: 'Distant future prediction → Will', es: 'Predicción de futuro lejano → Will', fr: 'Prédiction de futur lointain → Will', de: 'Ferne Zukunftsvorhersage → Will' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-022',
    template: 'Watch out! The tree {0}.',
    gaps: [
      { infinitive: 'fall', correctTense: 'future_going_to', correctForm: 'is going to fall', pronoun: 'it', explanation: { en: 'Imminent event based on visible evidence → Going to', es: 'Evento inminente basado en evidencia visible → Going to', fr: 'Événement imminent basé sur des preuves visibles → Going to', de: 'Bevorstehendes Ereignis basierend auf sichtbaren Anzeichen → Going to' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-023',
    template: 'I {0} you the money back next week.',
    gaps: [
      { infinitive: 'give', correctTense: 'future_will', correctForm: 'will give', pronoun: 'I', explanation: { en: 'Promise to do something → Will', es: 'Promesa de hacer algo → Will', fr: 'Promesse de faire quelque chose → Will', de: 'Versprechen, etwas zu tun → Will' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-024',
    template: 'She {0} to quit her job. She told me yesterday.',
    gaps: [
      { infinitive: 'go', correctTense: 'future_going_to', correctForm: 'is going to', pronoun: 'she', explanation: { en: 'Decided intention (told me yesterday) → Going to', es: 'Intención decidida (told me yesterday) → Going to', fr: 'Intention décidée (told me yesterday) → Going to', de: 'Entschlossene Absicht (told me yesterday) → Going to' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-025',
    template: 'By the end of this course, you {0} over 2,000 new words.',
    gaps: [
      { infinitive: 'learn', correctTense: 'future_perfect_en', correctForm: 'will have learned', pronoun: 'you', explanation: { en: 'Accumulated result by a future deadline → Future Perfect', es: 'Resultado acumulado para una fecha futura → Future Perfect', fr: 'Résultat cumulé d\'ici une date future → Future Perfect', de: 'Kumuliertes Ergebnis bis zu einem zukünftigen Zeitpunkt → Future Perfect' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-026',
    template: 'Don\'t call at 8 PM. We {0} dinner then.',
    gaps: [
      { infinitive: 'have', correctTense: 'future_will', correctForm: 'will be having', pronoun: 'we', explanation: { en: 'Action in progress at a specific future time → Future Continuous', es: 'Acción en progreso en un momento futuro específico → Future Continuous', fr: 'Action en cours à un moment futur précis → Future Continuous', de: 'Handlung in einem bestimmten zukünftigen Moment → Future Continuous' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-027',
    template: 'I bet the weather {0} perfect for the picnic.',
    gaps: [
      { infinitive: 'be', correctTense: 'future_will', correctForm: 'will be', pronoun: 'it', explanation: { en: 'Prediction / expectation (I bet) → Will', es: 'Predicción / expectativa (I bet) → Will', fr: 'Prédiction / attente (I bet) → Will', de: 'Vorhersage / Erwartung (I bet) → Will' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-028',
    template: 'He {0} to start his own business after university.',
    gaps: [
      { infinitive: 'go', correctTense: 'future_going_to', correctForm: 'is going to', pronoun: 'he', explanation: { en: 'Personal plan / intention → Going to', es: 'Plan personal / intención → Going to', fr: 'Plan personnel / intention → Going to', de: 'Persönlicher Plan / Absicht → Going to' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-029',
    template: 'By Friday, they {0} in this house for exactly ten years.',
    gaps: [
      { infinitive: 'live', correctTense: 'future_perfect_en', correctForm: 'will have lived', pronoun: 'they', explanation: { en: 'Duration completed by a future point → Future Perfect', es: 'Duración completada para un punto futuro → Future Perfect', fr: 'Durée terminée d\'ici un point futur → Future Perfect', de: 'Dauer, die bis zu einem zukünftigen Zeitpunkt abgeschlossen ist → Future Perfect' } },
    ],
    category: 'future',
    language: 'en',
  },
  {
    id: 'en-future-030',
    template: 'Somebody {0} the door. I {1} and open it.',
    gaps: [
      { infinitive: 'ring', correctTense: 'present_continuous_en', correctForm: 'is ringing', pronoun: 'someone', explanation: { en: 'Action happening now (perceived event) → Present Continuous', es: 'Acción que ocurre ahora (evento percibido) → Present Continuous', fr: 'Action en cours (événement perçu) → Present Continuous', de: 'Handlung, die jetzt passiert (wahrgenommenes Ereignis) → Present Continuous' } },
      { infinitive: 'go', correctTense: 'future_will', correctForm: 'will go', pronoun: 'I', explanation: { en: 'Spontaneous decision in the moment → Will', es: 'Decisión espontánea en el momento → Will', fr: 'Décision spontanée sur le moment → Will', de: 'Spontane Entscheidung im Moment → Will' } },
    ],
    category: 'future',
    language: 'en',
  },

  // ============================================================
  // CATEGORY: CONDITIONAL (Would, Would have, Second/Third/Mixed Conditional)
  // ============================================================

  {
    id: 'en-conditional-001',
    template: 'If I had more time, I {0} a new language.',
    gaps: [
      { infinitive: 'learn', correctTense: 'conditional_en', correctForm: 'would learn', pronoun: 'I', explanation: { en: 'Second conditional: If + past → would + infinitive', es: 'Segundo condicional: If + pasado → would + infinitivo', fr: 'Deuxième conditionnel : If + passé → would + infinitif', de: 'Zweiter Konditional: If + Vergangenheit → would + Infinitiv' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-002',
    template: 'If she had studied harder, she {0} the exam.',
    gaps: [
      { infinitive: 'pass', correctTense: 'conditional_perfect_en', correctForm: 'would have passed', pronoun: 'she', explanation: { en: 'Third conditional: If + past perfect → would have + past participle', es: 'Tercer condicional: If + past perfect → would have + participio', fr: 'Troisième conditionnel : If + past perfect → would have + participe', de: 'Dritter Konditional: If + Past Perfect → would have + Partizip' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-003',
    template: 'I {0} to the party if I were you.',
    gaps: [
      { infinitive: 'go', correctTense: 'conditional_en', correctForm: 'would go', pronoun: 'I', explanation: { en: '"If I were you" → would + infinitive (advice)', es: '"If I were you" → would + infinitivo (consejo)', fr: '« If I were you » → would + infinitif (conseil)', de: '„If I were you" → would + Infinitiv (Ratschlag)' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-004',
    template: 'If we had left earlier, we {0} the flight.',
    gaps: [
      { infinitive: 'catch', correctTense: 'conditional_perfect_en', correctForm: 'would have caught', pronoun: 'we', explanation: { en: 'Unreal past: If + past perfect → would have + pp', es: 'Pasado irreal: If + past perfect → would have + pp', fr: 'Passé irréel : If + past perfect → would have + pp', de: 'Irreale Vergangenheit: If + Past Perfect → would have + Partizip' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-005',
    template: 'She {0} happy if she got the job.',
    gaps: [
      { infinitive: 'be', correctTense: 'conditional_en', correctForm: 'would be', pronoun: 'she', explanation: { en: 'Second conditional: hypothetical present/future', es: 'Segundo condicional: hipotético presente/futuro', fr: 'Deuxième conditionnel : hypothétique présent/futur', de: 'Zweiter Konditional: hypothetisch Gegenwart/Zukunft' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-006',
    template: 'If it rained, we {0} inside.',
    gaps: [
      { infinitive: 'stay', correctTense: 'conditional_en', correctForm: 'would stay', pronoun: 'we', explanation: { en: 'Second conditional: hypothetical situation', es: 'Segundo condicional: situación hipotética', fr: 'Deuxième conditionnel : situation hypothétique', de: 'Zweiter Konditional: hypothetische Situation' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-007',
    template: 'They {0} the match if the goalkeeper hadn\'t made that save.',
    gaps: [
      { infinitive: 'lose', correctTense: 'conditional_perfect_en', correctForm: 'would have lost', pronoun: 'they', explanation: { en: 'Third conditional: unreal past result', es: 'Tercer condicional: resultado pasado irreal', fr: 'Troisième conditionnel : résultat passé irréel', de: 'Dritter Konditional: irreales Ergebnis' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-008',
    template: 'I wish I {0} a car. I have to take the bus every day.',
    gaps: [
      { infinitive: 'have', correctTense: 'past_simple_en', correctForm: 'had', pronoun: 'I', explanation: { en: '"I wish" + past simple for unreal present wishes', es: '"I wish" + pasado simple para deseos irreales del presente', fr: '« I wish » + passé simple pour les souhaits irréels du présent', de: '„I wish" + Simple Past für irreale Gegenwartswünsche' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-009',
    template: 'If I won the lottery, I {0} a big house.',
    gaps: [
      { infinitive: 'buy', correctTense: 'conditional_en', correctForm: 'would buy', pronoun: 'I', explanation: { en: 'Second conditional: imaginary/unlikely future', es: 'Segundo condicional: futuro imaginario/improbable', fr: 'Deuxième conditionnel : futur imaginaire/improbable', de: 'Zweiter Konditional: imaginäre/unwahrscheinliche Zukunft' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-010',
    template: 'If I {0} you, I would apologize immediately.',
    gaps: [
      { infinitive: 'be', correctTense: 'past_simple_en', correctForm: 'were', pronoun: 'I', explanation: { en: '"Were" (not "was") in second conditional for all persons', es: '"Were" (no "was") en el segundo condicional para todas las personas', fr: '« Were » (pas « was ») au deuxième conditionnel pour toutes les personnes', de: '„Were" (nicht „was") im zweiten Konditional für alle Personen' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-011',
    template: 'She {0} here now if her flight hadn\'t been delayed.',
    gaps: [
      { infinitive: 'be', correctTense: 'conditional_en', correctForm: 'would be', pronoun: 'she', explanation: { en: 'Mixed conditional: past cause → present result', es: 'Condicional mixto: causa pasada → resultado presente', fr: 'Conditionnel mixte : cause passée → résultat présent', de: 'Gemischter Konditional: vergangene Ursache → gegenwärtiges Ergebnis' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-012',
    template: 'If he spoke French, he {0} for the job in Paris.',
    gaps: [
      { infinitive: 'apply', correctTense: 'conditional_en', correctForm: 'would apply', pronoun: 'he', explanation: { en: 'Second conditional: unreal present ability → hypothetical action', es: 'Segundo condicional: capacidad presente irreal → acción hipotética', fr: 'Deuxième conditionnel : capacité présente irréelle → action hypothétique', de: 'Zweiter Konditional: irreale Gegenwartsfähigkeit → hypothetische Handlung' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-013',
    template: 'If they hadn\'t missed the train, they {0} on time.',
    gaps: [
      { infinitive: 'arrive', correctTense: 'conditional_perfect_en', correctForm: 'would have arrived', pronoun: 'they', explanation: { en: 'Third conditional: unreal past → unreal past result', es: 'Tercer condicional: pasado irreal → resultado pasado irreal', fr: 'Troisième conditionnel : passé irréel → résultat passé irréel', de: 'Dritter Konditional: irreale Vergangenheit → irreales Ergebnis' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-014',
    template: 'I wish I {0} to the concert last night. It was amazing.',
    gaps: [
      { infinitive: 'go', correctTense: 'past_perfect_en', correctForm: 'had gone', pronoun: 'I', explanation: { en: '"I wish" + past perfect for regrets about the past', es: '"I wish" + past perfect para arrepentimientos sobre el pasado', fr: '« I wish » + past perfect pour les regrets du passé', de: '„I wish" + Past Perfect für Bedauern über die Vergangenheit' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-015',
    template: 'If you practised more, you {0} better at tennis.',
    gaps: [
      { infinitive: 'get', correctTense: 'conditional_en', correctForm: 'would get', pronoun: 'you', explanation: { en: 'Second conditional: advice about an unlikely action', es: 'Segundo condicional: consejo sobre una acción improbable', fr: 'Deuxième conditionnel : conseil sur une action improbable', de: 'Zweiter Konditional: Ratschlag über eine unwahrscheinliche Handlung' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-016',
    template: 'She {0} the promotion if she hadn\'t made that mistake.',
    gaps: [
      { infinitive: 'get', correctTense: 'conditional_perfect_en', correctForm: 'would have got', pronoun: 'she', explanation: { en: 'Third conditional: hypothetical past outcome', es: 'Tercer condicional: resultado pasado hipotético', fr: 'Troisième conditionnel : résultat passé hypothétique', de: 'Dritter Konditional: hypothetisches vergangenes Ergebnis' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-017',
    template: 'If we lived near the sea, we {0} every day.',
    gaps: [
      { infinitive: 'swim', correctTense: 'conditional_en', correctForm: 'would swim', pronoun: 'we', explanation: { en: 'Second conditional: imaginary lifestyle', es: 'Segundo condicional: estilo de vida imaginario', fr: 'Deuxième conditionnel : mode de vie imaginaire', de: 'Zweiter Konditional: imaginärer Lebensstil' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-018',
    template: 'If he hadn\'t eaten so much, he {0} sick.',
    gaps: [
      { infinitive: 'feel', correctTense: 'conditional_perfect_en', correctForm: 'wouldn\'t have felt', pronoun: 'he', explanation: { en: 'Third conditional negative: past cause → avoided result', es: 'Tercer condicional negativo: causa pasada → resultado evitado', fr: 'Troisième conditionnel négatif : cause passée → résultat évité', de: 'Dritter Konditional Negation: vergangene Ursache → vermiedenes Ergebnis' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-019',
    template: 'I {0} you if I knew the answer, but I don\'t.',
    gaps: [
      { infinitive: 'tell', correctTense: 'conditional_en', correctForm: 'would tell', pronoun: 'I', explanation: { en: 'Second conditional: willingness in an unreal situation', es: 'Segundo condicional: disposición en una situación irreal', fr: 'Deuxième conditionnel : volonté dans une situation irréelle', de: 'Zweiter Konditional: Bereitschaft in einer irrealen Situation' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-020',
    template: 'If he were taller, he {0} professional basketball.',
    gaps: [
      { infinitive: 'play', correctTense: 'conditional_en', correctForm: 'would play', pronoun: 'he', explanation: { en: 'Second conditional with "were" for unreal present', es: 'Segundo condicional con "were" para presente irreal', fr: 'Deuxième conditionnel avec « were » pour le présent irréel', de: 'Zweiter Konditional mit „were" für irreale Gegenwart' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-021',
    template: 'If I had known about the party, I {0} a present.',
    gaps: [
      { infinitive: 'bring', correctTense: 'conditional_perfect_en', correctForm: 'would have brought', pronoun: 'I', explanation: { en: 'Third conditional: regret about a missed past action', es: 'Tercer condicional: arrepentimiento por una acción pasada perdida', fr: 'Troisième conditionnel : regret d\'une action passée manquée', de: 'Dritter Konditional: Bedauern über eine versäumte Handlung' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-022',
    template: 'If I didn\'t have to work, I {0} all day.',
    gaps: [
      { infinitive: 'travel', correctTense: 'conditional_en', correctForm: 'would travel', pronoun: 'I', explanation: { en: 'Second conditional: dream/fantasy scenario', es: 'Segundo condicional: escenario de sueño/fantasía', fr: 'Deuxième conditionnel : scénario de rêve/fantaisie', de: 'Zweiter Konditional: Traum-/Fantasieszenario' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-023',
    template: 'He {0} a better doctor if he had more patience with his patients.',
    gaps: [
      { infinitive: 'be', correctTense: 'conditional_en', correctForm: 'would be', pronoun: 'he', explanation: { en: 'Second conditional: hypothetical improvement', es: 'Segundo condicional: mejora hipotética', fr: 'Deuxième conditionnel : amélioration hypothétique', de: 'Zweiter Konditional: hypothetische Verbesserung' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-024',
    template: 'If you hadn\'t reminded me, I {0} about the meeting.',
    gaps: [
      { infinitive: 'forget', correctTense: 'conditional_perfect_en', correctForm: 'would have forgotten', pronoun: 'I', explanation: { en: 'Third conditional: unreal past consequence avoided by someone\'s action', es: 'Tercer condicional: consecuencia pasada irreal evitada por la acción de alguien', fr: 'Troisième conditionnel : conséquence passée irréelle évitée par l\'action de quelqu\'un', de: 'Dritter Konditional: irreale vergangene Folge, die durch jemandes Handlung vermieden wurde' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-025',
    template: 'If we had a bigger garden, we {0} a dog.',
    gaps: [
      { infinitive: 'get', correctTense: 'conditional_en', correctForm: 'would get', pronoun: 'we', explanation: { en: 'Second conditional: unreal present condition → hypothetical result', es: 'Segundo condicional: condición presente irreal → resultado hipotético', fr: 'Deuxième conditionnel : condition présente irréelle → résultat hypothétique', de: 'Zweiter Konditional: irreale Gegenwartsbedingung → hypothetisches Ergebnis' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-026',
    template: 'I wish it {0} so cold. I want to go outside.',
    gaps: [
      { infinitive: 'be', correctTense: 'past_simple_en', correctForm: 'weren\'t', pronoun: 'it', explanation: { en: '"I wish" + past simple for dissatisfaction with the present', es: '"I wish" + pasado simple para insatisfacción con el presente', fr: '« I wish » + passé simple pour l\'insatisfaction du présent', de: '„I wish" + Simple Past für Unzufriedenheit mit der Gegenwart' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-027',
    template: 'If she hadn\'t lent him the money, he {0} the rent.',
    gaps: [
      { infinitive: 'pay', correctTense: 'conditional_perfect_en', correctForm: 'wouldn\'t have paid', pronoun: 'he', explanation: { en: 'Third conditional negative: past unreal cause → avoided past outcome', es: 'Tercer condicional negativo: causa pasada irreal → resultado pasado evitado', fr: 'Troisième conditionnel négatif : cause passée irréelle → résultat passé évité', de: 'Dritter Konditional Negation: irreale vergangene Ursache → vermiedenes Ergebnis' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-028',
    template: 'He {0} happier if he changed careers.',
    gaps: [
      { infinitive: 'be', correctTense: 'conditional_en', correctForm: 'would be', pronoun: 'he', explanation: { en: 'Second conditional: advice/suggestion about a life change', es: 'Segundo condicional: consejo/sugerencia sobre un cambio de vida', fr: 'Deuxième conditionnel : conseil/suggestion sur un changement de vie', de: 'Zweiter Konditional: Ratschlag/Vorschlag über eine Lebensveränderung' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-029',
    template: 'If they had listened to the weather forecast, they {0} umbrellas.',
    gaps: [
      { infinitive: 'take', correctTense: 'conditional_perfect_en', correctForm: 'would have taken', pronoun: 'they', explanation: { en: 'Third conditional: regret about ignored information', es: 'Tercer condicional: arrepentimiento por información ignorada', fr: 'Troisième conditionnel : regret d\'une information ignorée', de: 'Dritter Konditional: Bedauern über ignorierte Information' } },
    ],
    category: 'conditional',
    language: 'en',
  },
  {
    id: 'en-conditional-030',
    template: 'If I knew how to code, I {0} my own app.',
    gaps: [
      { infinitive: 'create', correctTense: 'conditional_en', correctForm: 'would create', pronoun: 'I', explanation: { en: 'Second conditional: imaginary ability → hypothetical action', es: 'Segundo condicional: capacidad imaginaria → acción hipotética', fr: 'Deuxième conditionnel : capacité imaginaire → action hypothétique', de: 'Zweiter Konditional: imaginäre Fähigkeit → hypothetische Handlung' } },
    ],
    category: 'conditional',
    language: 'en',
  },

  // ============================================================
  // CATEGORY: MIXED (Complex sentences combining multiple tenses)
  // ============================================================

  {
    id: 'en-mixed-001',
    template: 'She {0} to the gym three times a week, but this week she {1} because she\'s ill.',
    gaps: [
      { infinitive: 'go', correctTense: 'present_simple_en', correctForm: 'goes', pronoun: 'she', explanation: { en: 'Regular habit (three times a week) → Present Simple', es: 'Hábito regular (three times a week) → Present Simple', fr: 'Habitude régulière (three times a week) → Present Simple', de: 'Regelmäßige Gewohnheit (three times a week) → Present Simple' } },
      { infinitive: 'go', correctTense: 'present_continuous_en', correctForm: 'isn\'t going', pronoun: 'she', explanation: { en: 'Temporary exception to the routine (this week) → Present Continuous negative', es: 'Excepción temporal a la rutina (this week) → Present Continuous negativo', fr: 'Exception temporaire à la routine (this week) → Present Continuous négatif', de: 'Vorübergehende Ausnahme von der Routine (this week) → Present Continuous Negation' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-002',
    template: 'By the time he retires, he {0} at this company for 40 years.',
    gaps: [
      { infinitive: 'work', correctTense: 'future_perfect_en', correctForm: 'will have worked', pronoun: 'he', explanation: { en: 'Duration completed by a future event (retires) → Future Perfect', es: 'Duración completada para un evento futuro (retires) → Future Perfect', fr: 'Durée terminée d\'ici un événement futur (retires) → Future Perfect', de: 'Dauer bis zu einem zukünftigen Ereignis abgeschlossen (retires) → Future Perfect' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-003',
    template: 'I {0} this book for a month and I still {1} it.',
    gaps: [
      { infinitive: 'read', correctTense: 'present_perfect_continuous_en', correctForm: 'have been reading', pronoun: 'I', explanation: { en: 'Ongoing activity with duration (for a month) → Present Perfect Continuous', es: 'Actividad en curso con duración (for a month) → Present Perfect Continuous', fr: 'Activité en cours avec durée (for a month) → Present Perfect Continuous', de: 'Laufende Aktivität mit Dauer (for a month) → Present Perfect Continuous' } },
      { infinitive: 'finish', correctTense: 'present_perfect_en', correctForm: 'haven\'t finished', pronoun: 'I', explanation: { en: 'Unachieved result up to now → Present Perfect negative', es: 'Resultado no alcanzado hasta ahora → Present Perfect negativo', fr: 'Résultat non atteint jusqu\'à maintenant → Present Perfect négatif', de: 'Nicht erreichtes Ergebnis bis jetzt → Present Perfect Negation' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-004',
    template: 'When I {0} home yesterday, my wife {1} a surprise party for me.',
    gaps: [
      { infinitive: 'get', correctTense: 'past_simple_en', correctForm: 'got', pronoun: 'I', explanation: { en: 'Completed arrival → Past Simple', es: 'Llegada completada → Past Simple', fr: 'Arrivée terminée → Past Simple', de: 'Abgeschlossene Ankunft → Past Simple' } },
      { infinitive: 'prepare', correctTense: 'past_perfect_en', correctForm: 'had prepared', pronoun: 'she', explanation: { en: 'Action completed before the arrival → Past Perfect', es: 'Acción completada antes de la llegada → Past Perfect', fr: 'Action terminée avant l\'arrivée → Past Perfect', de: 'Handlung vor der Ankunft abgeschlossen → Past Perfect' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-005',
    template: 'If you {0} the medicine, you {1} better by tomorrow.',
    gaps: [
      { infinitive: 'take', correctTense: 'present_simple_en', correctForm: 'take', pronoun: 'you', explanation: { en: 'First conditional: If + present simple (real/likely condition)', es: 'Primer condicional: If + presente simple (condición real/probable)', fr: 'Premier conditionnel : If + présent simple (condition réelle/probable)', de: 'Erster Konditional: If + Present Simple (reale/wahrscheinliche Bedingung)' } },
      { infinitive: 'feel', correctTense: 'future_will', correctForm: 'will feel', pronoun: 'you', explanation: { en: 'First conditional result clause → Will', es: 'Cláusula de resultado del primer condicional → Will', fr: 'Proposition résultative du premier conditionnel → Will', de: 'Ergebnissatz des ersten Konditionals → Will' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-006',
    template: 'He {0} English since he was a child, but he still {1} mistakes.',
    gaps: [
      { infinitive: 'learn', correctTense: 'present_perfect_continuous_en', correctForm: 'has been learning', pronoun: 'he', explanation: { en: 'Long-duration activity from past to present → Present Perfect Continuous', es: 'Actividad de larga duración del pasado al presente → Present Perfect Continuous', fr: 'Activité de longue durée du passé au présent → Present Perfect Continuous', de: 'Langandauernde Aktivität von der Vergangenheit bis zur Gegenwart → Present Perfect Continuous' } },
      { infinitive: 'make', correctTense: 'present_simple_en', correctForm: 'makes', pronoun: 'he', explanation: { en: 'General/habitual fact → Present Simple', es: 'Hecho general/habitual → Present Simple', fr: 'Fait général/habituel → Present Simple', de: 'Allgemeine/gewohnheitsmäßige Tatsache → Present Simple' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-007',
    template: 'She told me she {0} to move abroad, but she {1} yet.',
    gaps: [
      { infinitive: 'decide', correctTense: 'past_perfect_en', correctForm: 'had decided', pronoun: 'she', explanation: { en: 'Reported past decision (before "told me") → Past Perfect', es: 'Decisión pasada reportada (antes de "told me") → Past Perfect', fr: 'Décision passée rapportée (avant « told me ») → Past Perfect', de: 'Berichtete vergangene Entscheidung (vor „told me") → Past Perfect' } },
      { infinitive: 'leave', correctTense: 'present_perfect_en', correctForm: 'hasn\'t left', pronoun: 'she', explanation: { en: 'Action not yet completed up to now → Present Perfect negative', es: 'Acción no completada hasta ahora → Present Perfect negativo', fr: 'Action non encore terminée jusqu\'à maintenant → Present Perfect négatif', de: 'Handlung bisher nicht abgeschlossen → Present Perfect Negation' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-008',
    template: 'If you {0} hard, you {1} the exam easily.',
    gaps: [
      { infinitive: 'study', correctTense: 'present_simple_en', correctForm: 'study', pronoun: 'you', explanation: { en: 'First conditional: real/possible condition → Present Simple', es: 'Primer condicional: condición real/posible → Present Simple', fr: 'Premier conditionnel : condition réelle/possible → Present Simple', de: 'Erster Konditional: reale/mögliche Bedingung → Present Simple' } },
      { infinitive: 'pass', correctTense: 'future_will', correctForm: 'will pass', pronoun: 'you', explanation: { en: 'First conditional: likely result → Will', es: 'Primer condicional: resultado probable → Will', fr: 'Premier conditionnel : résultat probable → Will', de: 'Erster Konditional: wahrscheinliches Ergebnis → Will' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-009',
    template: 'We {0} all the rooms by the time the guests {1}.',
    gaps: [
      { infinitive: 'clean', correctTense: 'future_perfect_en', correctForm: 'will have cleaned', pronoun: 'we', explanation: { en: 'Action completed before a future event → Future Perfect', es: 'Acción completada antes de un evento futuro → Future Perfect', fr: 'Action terminée avant un événement futur → Future Perfect', de: 'Handlung vor einem zukünftigen Ereignis abgeschlossen → Future Perfect' } },
      { infinitive: 'arrive', correctTense: 'present_simple_en', correctForm: 'arrive', pronoun: 'they', explanation: { en: 'Time clause with "by the time" uses present simple for future reference', es: 'Cláusula temporal con "by the time" usa presente simple para referencia futura', fr: 'Proposition temporelle avec « by the time » utilise le présent simple pour la référence future', de: 'Zeitsatz mit „by the time" verwendet Present Simple für Zukunftsbezug' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-010',
    template: 'Every morning he {0} up at 6, but today he {1} up late because his alarm didn\'t go off.',
    gaps: [
      { infinitive: 'wake', correctTense: 'present_simple_en', correctForm: 'wakes', pronoun: 'he', explanation: { en: 'Daily routine (every morning) → Present Simple', es: 'Rutina diaria (every morning) → Present Simple', fr: 'Routine quotidienne (every morning) → Present Simple', de: 'Tägliche Routine (every morning) → Present Simple' } },
      { infinitive: 'wake', correctTense: 'past_simple_en', correctForm: 'woke', pronoun: 'he', explanation: { en: 'Specific past event (today, already happened) → Past Simple', es: 'Evento pasado específico (today, ya ocurrió) → Past Simple', fr: 'Événement passé précis (today, déjà arrivé) → Past Simple', de: 'Bestimmtes vergangenes Ereignis (today, bereits passiert) → Past Simple' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-011',
    template: 'He {0} several emails before his boss {1} him to stop.',
    gaps: [
      { infinitive: 'send', correctTense: 'past_perfect_en', correctForm: 'had sent', pronoun: 'he', explanation: { en: 'Action completed before another past event → Past Perfect', es: 'Acción completada antes de otro evento pasado → Past Perfect', fr: 'Action terminée avant un autre événement passé → Past Perfect', de: 'Handlung vor einem anderen vergangenen Ereignis abgeschlossen → Past Perfect' } },
      { infinitive: 'tell', correctTense: 'past_simple_en', correctForm: 'told', pronoun: 'he', explanation: { en: 'Later past event (reference point) → Past Simple', es: 'Evento pasado posterior (punto de referencia) → Past Simple', fr: 'Événement passé ultérieur (point de référence) → Past Simple', de: 'Späteres vergangenes Ereignis (Bezugspunkt) → Past Simple' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-012',
    template: 'I usually {0} tea, but right now I {1} coffee for a change.',
    gaps: [
      { infinitive: 'drink', correctTense: 'present_simple_en', correctForm: 'drink', pronoun: 'I', explanation: { en: 'General preference/habit (usually) → Present Simple', es: 'Preferencia/hábito general (usually) → Present Simple', fr: 'Préférence/habitude générale (usually) → Present Simple', de: 'Allgemeine Vorliebe/Gewohnheit (usually) → Present Simple' } },
      { infinitive: 'have', correctTense: 'present_continuous_en', correctForm: 'am having', pronoun: 'I', explanation: { en: 'Exception happening right now → Present Continuous', es: 'Excepción que ocurre ahora → Present Continuous', fr: 'Exception en cours maintenant → Present Continuous', de: 'Ausnahme, die gerade passiert → Present Continuous' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-013',
    template: 'They {0} the project next month if the client {1} the budget.',
    gaps: [
      { infinitive: 'start', correctTense: 'future_will', correctForm: 'will start', pronoun: 'they', explanation: { en: 'First conditional result → Will', es: 'Resultado del primer condicional → Will', fr: 'Résultat du premier conditionnel → Will', de: 'Ergebnis des ersten Konditionals → Will' } },
      { infinitive: 'approve', correctTense: 'present_simple_en', correctForm: 'approves', pronoun: 'he', explanation: { en: 'First conditional: If-clause uses present simple for future reference', es: 'Primer condicional: cláusula If usa presente simple para referencia futura', fr: 'Premier conditionnel : la proposition If utilise le présent simple pour la référence future', de: 'Erster Konditional: If-Satz verwendet Present Simple für Zukunftsbezug' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-014',
    template: 'She {0} about the news and now she {1} what to do.',
    gaps: [
      { infinitive: 'hear', correctTense: 'present_perfect_en', correctForm: 'has heard', pronoun: 'she', explanation: { en: 'Recent past event with present relevance → Present Perfect', es: 'Evento pasado reciente con relevancia presente → Present Perfect', fr: 'Événement passé récent avec pertinence présente → Present Perfect', de: 'Kürzliches vergangenes Ereignis mit gegenwärtiger Relevanz → Present Perfect' } },
      { infinitive: 'know', correctTense: 'present_simple_en', correctForm: 'doesn\'t know', pronoun: 'she', explanation: { en: 'Current state (state verb) → Present Simple negative', es: 'Estado actual (verbo de estado) → Present Simple negativo', fr: 'État actuel (verbe d\'état) → Present Simple négatif', de: 'Aktueller Zustand (Zustandsverb) → Present Simple Negation' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-015',
    template: 'While we {0} TV, the power {1} out.',
    gaps: [
      { infinitive: 'watch', correctTense: 'past_continuous_en', correctForm: 'were watching', pronoun: 'we', explanation: { en: 'Background activity in progress → Past Continuous', es: 'Actividad de fondo en progreso → Past Continuous', fr: 'Activité de fond en cours → Past Continuous', de: 'Hintergrundaktivität im Gange → Past Continuous' } },
      { infinitive: 'go', correctTense: 'past_simple_en', correctForm: 'went', pronoun: 'it', explanation: { en: 'Sudden interrupting event → Past Simple', es: 'Evento repentino que interrumpe → Past Simple', fr: 'Événement soudain qui interrompt → Past Simple', de: 'Plötzliches unterbrechendes Ereignis → Past Simple' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-016',
    template: 'I {0} never {1} such a beautiful sunset before that trip.',
    gaps: [
      { infinitive: 'have', correctTense: 'past_perfect_en', correctForm: 'had', pronoun: 'I', explanation: { en: 'Auxiliary "had" for past perfect with "never"', es: 'Auxiliar "had" para past perfect con "never"', fr: 'Auxiliaire « had » pour le past perfect avec « never »', de: 'Hilfsverb „had" für Past Perfect mit „never"' } },
      { infinitive: 'see', correctTense: 'past_perfect_en', correctForm: 'seen', pronoun: 'I', explanation: { en: 'Experience before a past reference point → Past Perfect', es: 'Experiencia antes de un punto de referencia pasado → Past Perfect', fr: 'Expérience avant un point de référence passé → Past Perfect', de: 'Erfahrung vor einem vergangenen Bezugspunkt → Past Perfect' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-017',
    template: 'The children {0} all day, so they {1} exhausted now.',
    gaps: [
      { infinitive: 'play', correctTense: 'present_perfect_continuous_en', correctForm: 'have been playing', pronoun: 'they', explanation: { en: 'Activity continuing up to now with visible result → Present Perfect Continuous', es: 'Actividad que continúa hasta ahora con resultado visible → Present Perfect Continuous', fr: 'Activité qui continue jusqu\'à maintenant avec résultat visible → Present Perfect Continuous', de: 'Aktivität, die bis jetzt andauert mit sichtbarem Ergebnis → Present Perfect Continuous' } },
      { infinitive: 'be', correctTense: 'present_simple_en', correctForm: 'are', pronoun: 'they', explanation: { en: 'Current state/result → Present Simple (be)', es: 'Estado/resultado actual → Present Simple (be)', fr: 'État/résultat actuel → Present Simple (be)', de: 'Aktueller Zustand/Ergebnis → Present Simple (be)' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-018',
    template: 'After she {0} the report, she {1} it to her manager.',
    gaps: [
      { infinitive: 'finish', correctTense: 'present_simple_en', correctForm: 'finishes', pronoun: 'she', explanation: { en: 'Time clause with "after" uses present simple for future reference', es: 'Cláusula temporal con "after" usa presente simple para referencia futura', fr: 'Proposition temporelle avec « after » utilise le présent simple pour la référence future', de: 'Zeitsatz mit „after" verwendet Present Simple für Zukunftsbezug' } },
      { infinitive: 'send', correctTense: 'future_will', correctForm: 'will send', pronoun: 'she', explanation: { en: 'Main clause expressing future action → Will', es: 'Cláusula principal que expresa acción futura → Will', fr: 'Proposition principale exprimant une action future → Will', de: 'Hauptsatz, der zukünftige Handlung ausdrückt → Will' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-019',
    template: 'He {0} in this city for ten years, but he {1} to move next month.',
    gaps: [
      { infinitive: 'live', correctTense: 'present_perfect_en', correctForm: 'has lived', pronoun: 'he', explanation: { en: 'State from past continuing to present → Present Perfect', es: 'Estado del pasado que continúa al presente → Present Perfect', fr: 'État du passé qui continue au présent → Present Perfect', de: 'Zustand von der Vergangenheit bis zur Gegenwart → Present Perfect' } },
      { infinitive: 'go', correctTense: 'future_going_to', correctForm: 'is going to', pronoun: 'he', explanation: { en: 'Pre-decided plan about the future → Going to', es: 'Plan previamente decidido sobre el futuro → Going to', fr: 'Plan préalablement décidé sur l\'avenir → Going to', de: 'Zuvor beschlossener Plan für die Zukunft → Going to' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-020',
    template: 'She {0} very well last night because the neighbours {1} a loud party.',
    gaps: [
      { infinitive: 'sleep', correctTense: 'past_simple_en', correctForm: 'didn\'t sleep', pronoun: 'she', explanation: { en: 'Completed past state → Past Simple negative', es: 'Estado pasado completado → Past Simple negativo', fr: 'État passé terminé → Past Simple négatif', de: 'Abgeschlossener vergangener Zustand → Past Simple Negation' } },
      { infinitive: 'have', correctTense: 'past_continuous_en', correctForm: 'were having', pronoun: 'they', explanation: { en: 'Ongoing background activity during the night → Past Continuous', es: 'Actividad de fondo durante la noche → Past Continuous', fr: 'Activité de fond pendant la nuit → Past Continuous', de: 'Andauernde Hintergrundaktivität in der Nacht → Past Continuous' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-021',
    template: 'Unless you {0} now, you {1} the bus.',
    gaps: [
      { infinitive: 'leave', correctTense: 'present_simple_en', correctForm: 'leave', pronoun: 'you', explanation: { en: 'Conditional clause with "unless" → Present Simple', es: 'Cláusula condicional con "unless" → Present Simple', fr: 'Proposition conditionnelle avec « unless » → Present Simple', de: 'Bedingungssatz mit „unless" → Present Simple' } },
      { infinitive: 'miss', correctTense: 'future_will', correctForm: 'will miss', pronoun: 'you', explanation: { en: 'Likely consequence → Will', es: 'Consecuencia probable → Will', fr: 'Conséquence probable → Will', de: 'Wahrscheinliche Konsequenz → Will' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-022',
    template: 'The teacher asked us what we {0} during the summer holidays.',
    gaps: [
      { infinitive: 'do', correctTense: 'past_perfect_en', correctForm: 'had done', pronoun: 'we', explanation: { en: 'Reported question about an earlier past action → Past Perfect', es: 'Pregunta reportada sobre una acción pasada anterior → Past Perfect', fr: 'Question rapportée sur une action passée antérieure → Past Perfect', de: 'Berichtete Frage über eine frühere vergangene Handlung → Past Perfect' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-023',
    template: 'I {0} you as soon as I {1} the results.',
    gaps: [
      { infinitive: 'tell', correctTense: 'future_will', correctForm: 'will tell', pronoun: 'I', explanation: { en: 'Main clause for future action → Will', es: 'Cláusula principal para acción futura → Will', fr: 'Proposition principale pour action future → Will', de: 'Hauptsatz für zukünftige Handlung → Will' } },
      { infinitive: 'get', correctTense: 'present_simple_en', correctForm: 'get', pronoun: 'I', explanation: { en: 'Time clause with "as soon as" → Present Simple for future', es: 'Cláusula temporal con "as soon as" → Present Simple para futuro', fr: 'Proposition temporelle avec « as soon as » → Present Simple pour le futur', de: 'Zeitsatz mit „as soon as" → Present Simple für die Zukunft' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-024',
    template: 'She {0} a lot of weight recently. She {1} a strict diet.',
    gaps: [
      { infinitive: 'lose', correctTense: 'present_perfect_en', correctForm: 'has lost', pronoun: 'she', explanation: { en: 'Visible recent result (recently) → Present Perfect', es: 'Resultado reciente visible (recently) → Present Perfect', fr: 'Résultat récent visible (recently) → Present Perfect', de: 'Sichtbares kürzliches Ergebnis (recently) → Present Perfect' } },
      { infinitive: 'follow', correctTense: 'present_perfect_continuous_en', correctForm: 'has been following', pronoun: 'she', explanation: { en: 'Ongoing activity explaining the result → Present Perfect Continuous', es: 'Actividad en curso que explica el resultado → Present Perfect Continuous', fr: 'Activité en cours qui explique le résultat → Present Perfect Continuous', de: 'Andauernde Aktivität, die das Ergebnis erklärt → Present Perfect Continuous' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-025',
    template: 'While she {0} the piano, her brother {1} along.',
    gaps: [
      { infinitive: 'play', correctTense: 'past_continuous_en', correctForm: 'was playing', pronoun: 'she', explanation: { en: 'Simultaneous past activity → Past Continuous', es: 'Actividad pasada simultánea → Past Continuous', fr: 'Activité passée simultanée → Past Continuous', de: 'Gleichzeitige vergangene Aktivität → Past Continuous' } },
      { infinitive: 'sing', correctTense: 'past_continuous_en', correctForm: 'was singing', pronoun: 'he', explanation: { en: 'Two actions happening at the same time → Past Continuous', es: 'Dos acciones que ocurren al mismo tiempo → Past Continuous', fr: 'Deux actions simultanées → Past Continuous', de: 'Zwei gleichzeitige Handlungen → Past Continuous' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-026',
    template: 'They {0} dinner when the doorbell {1}.',
    gaps: [
      { infinitive: 'have', correctTense: 'past_continuous_en', correctForm: 'were having', pronoun: 'they', explanation: { en: 'Activity in progress when interrupted → Past Continuous', es: 'Actividad en progreso cuando fue interrumpida → Past Continuous', fr: 'Activité en cours quand elle est interrompue → Past Continuous', de: 'Laufende Aktivität, als sie unterbrochen wurde → Past Continuous' } },
      { infinitive: 'ring', correctTense: 'past_simple_en', correctForm: 'rang', pronoun: 'it', explanation: { en: 'Short interrupting action → Past Simple', es: 'Acción corta que interrumpe → Past Simple', fr: 'Action courte qui interrompt → Past Simple', de: 'Kurze unterbrechende Handlung → Past Simple' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-027',
    template: 'He said he {0} to call me, but he never {1}.',
    gaps: [
      { infinitive: 'go', correctTense: 'future_going_to', correctForm: 'was going to', pronoun: 'he', explanation: { en: 'Reported intention (backshifted "going to") → Past form of going to', es: 'Intención reportada ("going to" en pasado)', fr: 'Intention rapportée (« going to » au passé)', de: 'Berichtete Absicht („going to" in der Vergangenheitsform)' } },
      { infinitive: 'do', correctTense: 'past_simple_en', correctForm: 'did', pronoun: 'he', explanation: { en: 'Completed (non-)action in the past → Past Simple', es: 'Acción (no) completada en el pasado → Past Simple', fr: 'Action (non) terminée dans le passé → Past Simple', de: '(Nicht) abgeschlossene Handlung in der Vergangenheit → Past Simple' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-028',
    template: 'The film {0} already when we {1} at the cinema.',
    gaps: [
      { infinitive: 'start', correctTense: 'past_perfect_en', correctForm: 'had already started', pronoun: 'it', explanation: { en: 'Action completed before another past event → Past Perfect', es: 'Acción completada antes de otro evento pasado → Past Perfect', fr: 'Action terminée avant un autre événement passé → Past Perfect', de: 'Handlung vor einem anderen vergangenen Ereignis abgeschlossen → Past Perfect' } },
      { infinitive: 'arrive', correctTense: 'past_simple_en', correctForm: 'arrived', pronoun: 'we', explanation: { en: 'Later past event (reference point) → Past Simple', es: 'Evento pasado posterior (punto de referencia) → Past Simple', fr: 'Événement passé ultérieur (point de référence) → Past Simple', de: 'Späteres vergangenes Ereignis (Bezugspunkt) → Past Simple' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-029',
    template: 'She {0} a novel and she {1} to finish it by December.',
    gaps: [
      { infinitive: 'write', correctTense: 'present_continuous_en', correctForm: 'is writing', pronoun: 'she', explanation: { en: 'Ongoing current project → Present Continuous', es: 'Proyecto actual en curso → Present Continuous', fr: 'Projet actuel en cours → Present Continuous', de: 'Laufendes aktuelles Projekt → Present Continuous' } },
      { infinitive: 'hope', correctTense: 'present_simple_en', correctForm: 'hopes', pronoun: 'she', explanation: { en: 'State verb expressing a wish → Present Simple', es: 'Verbo de estado que expresa un deseo → Present Simple', fr: 'Verbe d\'état exprimant un souhait → Present Simple', de: 'Zustandsverb, das einen Wunsch ausdrückt → Present Simple' } },
    ],
    category: 'mixed',
    language: 'en',
  },
  {
    id: 'en-mixed-030',
    template: 'I {0} never {1} bungee jumping, but I {2} to try it one day.',
    gaps: [
      { infinitive: 'have', correctTense: 'present_perfect_en', correctForm: 'have', pronoun: 'I', explanation: { en: 'Auxiliary "have" for present perfect with "never"', es: 'Auxiliar "have" para present perfect con "never"', fr: 'Auxiliaire « have » pour le present perfect avec « never »', de: 'Hilfsverb „have" für Present Perfect mit „never"' } },
      { infinitive: 'try', correctTense: 'present_perfect_en', correctForm: 'tried', pronoun: 'I', explanation: { en: 'Life experience up to now (never) → Present Perfect', es: 'Experiencia de vida hasta ahora (never) → Present Perfect', fr: 'Expérience de vie jusqu\'à maintenant (never) → Present Perfect', de: 'Lebenserfahrung bis jetzt (never) → Present Perfect' } },
      { infinitive: 'want', correctTense: 'present_simple_en', correctForm: 'want', pronoun: 'I', explanation: { en: 'Current desire (state verb) → Present Simple', es: 'Deseo actual (verbo de estado) → Present Simple', fr: 'Désir actuel (verbe d\'état) → Present Simple', de: 'Aktueller Wunsch (Zustandsverb) → Present Simple' } },
    ],
    category: 'mixed',
    language: 'en',
  },
];
