import { ContextSentence } from '../../types';

export const spanishContextSentences: ContextSentence[] = [
  // ============================================================
  // CATEGORY: PAST (Indefinido, Imperfecto, Perfecto, Pluscuamperfecto)
  // ============================================================

  {
    id: 'es-past-001',
    template: 'Ayer, María {0} al mercado y {1} frutas frescas.',
    gaps: [
      { infinitive: 'ir', correctTense: 'preterito_indefinido', correctForm: 'fue', pronoun: 'ella', explanation: { en: 'Completed action yesterday → Indefinido', es: 'Acción completada ayer → Indefinido', fr: 'Action terminée hier → Indefinido', de: 'Abgeschlossene Handlung gestern → Indefinido' } },
      { infinitive: 'comprar', correctTense: 'preterito_indefinido', correctForm: 'compró', pronoun: 'ella', explanation: { en: 'Sequential completed action → Indefinido', es: 'Acción secuencial completada → Indefinido', fr: 'Action séquentielle terminée → Indefinido', de: 'Aufeinanderfolgende abgeschlossene Handlung → Indefinido' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-002',
    template: 'Cuando era niño, mi abuelo siempre me {0} cuentos antes de dormir.',
    gaps: [
      { infinitive: 'contar', correctTense: 'preterito_imperfecto', correctForm: 'contaba', pronoun: 'él', explanation: { en: 'Habitual past action (siempre, cuando era niño) → Imperfecto', es: 'Acción habitual en el pasado (siempre, cuando era niño) → Imperfecto', fr: 'Action habituelle au passé (siempre, cuando era niño) → Imperfecto', de: 'Gewohnheitsmäßige Handlung in der Vergangenheit (siempre, cuando era niño) → Imperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-003',
    template: 'Esta mañana {0} un café y {1} el periódico.',
    gaps: [
      { infinitive: 'tomar', correctTense: 'preterito_perfecto', correctForm: 'he tomado', pronoun: 'yo', explanation: { en: 'Recent past action today → Pretérito Perfecto', es: 'Acción reciente de hoy → Pretérito Perfecto', fr: 'Action récente aujourd\'hui → Pretérito Perfecto', de: 'Kürzliche Handlung heute → Pretérito Perfecto' } },
      { infinitive: 'leer', correctTense: 'preterito_perfecto', correctForm: 'he leído', pronoun: 'yo', explanation: { en: 'Recent past action today → Pretérito Perfecto', es: 'Acción reciente de hoy → Pretérito Perfecto', fr: 'Action récente aujourd\'hui → Pretérito Perfecto', de: 'Kürzliche Handlung heute → Pretérito Perfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-004',
    template: 'Cuando llegué a casa, mi hermana ya {0} la cena.',
    gaps: [
      { infinitive: 'preparar', correctTense: 'preterito_pluscuamperfecto', correctForm: 'había preparado', pronoun: 'ella', explanation: { en: 'Action completed before another past action → Pluscuamperfecto', es: 'Acción anterior a otra acción pasada → Pluscuamperfecto', fr: 'Action antérieure à une autre action passée → Pluscuamperfecto', de: 'Handlung vor einer anderen vergangenen Handlung abgeschlossen → Pluscuamperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-005',
    template: 'El verano pasado, nosotros {0} a la playa y {1} todos los días.',
    gaps: [
      { infinitive: 'ir', correctTense: 'preterito_indefinido', correctForm: 'fuimos', pronoun: 'nosotros', explanation: { en: 'Completed action last summer → Indefinido', es: 'Acción completada el verano pasado → Indefinido', fr: 'Action terminée l\'été dernier → Indefinido', de: 'Abgeschlossene Handlung letzten Sommer → Indefinido' } },
      { infinitive: 'nadar', correctTense: 'preterito_indefinido', correctForm: 'nadamos', pronoun: 'nosotros', explanation: { en: 'Completed action in a defined past period → Indefinido', es: 'Acción completada en un período pasado definido → Indefinido', fr: 'Action terminée dans une période passée définie → Indefinido', de: 'Abgeschlossene Handlung in einem definierten vergangenen Zeitraum → Indefinido' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-006',
    template: 'Mientras yo {0}, mi madre {1} la radio en la cocina.',
    gaps: [
      { infinitive: 'estudiar', correctTense: 'preterito_imperfecto', correctForm: 'estudiaba', pronoun: 'yo', explanation: { en: 'Ongoing background action (mientras) → Imperfecto', es: 'Acción continua de fondo (mientras) → Imperfecto', fr: 'Action continue en arrière-plan (mientras) → Imperfecto', de: 'Andauernde Hintergrundhandlung (mientras) → Imperfecto' } },
      { infinitive: 'escuchar', correctTense: 'preterito_imperfecto', correctForm: 'escuchaba', pronoun: 'ella', explanation: { en: 'Simultaneous ongoing action (mientras) → Imperfecto', es: 'Acción simultánea continua (mientras) → Imperfecto', fr: 'Action simultanée continue (mientras) → Imperfecto', de: 'Gleichzeitige andauernde Handlung (mientras) → Imperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-007',
    template: 'Esta semana ya {0} tres libros para el examen.',
    gaps: [
      { infinitive: 'leer', correctTense: 'preterito_perfecto', correctForm: 'he leído', pronoun: 'yo', explanation: { en: 'Action within current week, still relevant → Pretérito Perfecto', es: 'Acción dentro de esta semana, aún relevante → Pretérito Perfecto', fr: 'Action dans la semaine en cours, encore pertinente → Pretérito Perfecto', de: 'Handlung innerhalb dieser Woche, noch relevant → Pretérito Perfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-008',
    template: 'Antes de mudarnos, nosotros nunca {0} en una ciudad tan grande.',
    gaps: [
      { infinitive: 'vivir', correctTense: 'preterito_pluscuamperfecto', correctForm: 'habíamos vivido', pronoun: 'nosotros', explanation: { en: 'Experience prior to another past event → Pluscuamperfecto', es: 'Experiencia anterior a otro evento pasado → Pluscuamperfecto', fr: 'Expérience antérieure à un autre événement passé → Pluscuamperfecto', de: 'Erfahrung vor einem anderen vergangenen Ereignis → Pluscuamperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-009',
    template: 'En 1999, mis padres {0} su primera casa y {1} muy contentos.',
    gaps: [
      { infinitive: 'comprar', correctTense: 'preterito_indefinido', correctForm: 'compraron', pronoun: 'ellos', explanation: { en: 'Specific completed action in a past year → Indefinido', es: 'Acción concreta completada en un año pasado → Indefinido', fr: 'Action concrète terminée dans une année passée → Indefinido', de: 'Konkrete abgeschlossene Handlung in einem vergangenen Jahr → Indefinido' } },
      { infinitive: 'estar', correctTense: 'preterito_indefinido', correctForm: 'estuvieron', pronoun: 'ellos', explanation: { en: 'Resulting state tied to a specific past moment → Indefinido', es: 'Estado resultante ligado a un momento pasado específico → Indefinido', fr: 'État résultant lié à un moment passé précis → Indefinido', de: 'Resultierender Zustand an einem bestimmten vergangenen Zeitpunkt → Indefinido' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-010',
    template: 'De pequeña, ella {0} el pelo largo y {1} vestidos de colores.',
    gaps: [
      { infinitive: 'tener', correctTense: 'preterito_imperfecto', correctForm: 'tenía', pronoun: 'ella', explanation: { en: 'Description of a past state (de pequeña) → Imperfecto', es: 'Descripción de un estado pasado (de pequeña) → Imperfecto', fr: 'Description d\'un état passé (de pequeña) → Imperfecto', de: 'Beschreibung eines vergangenen Zustands (de pequeña) → Imperfecto' } },
      { infinitive: 'llevar', correctTense: 'preterito_imperfecto', correctForm: 'llevaba', pronoun: 'ella', explanation: { en: 'Habitual action in the past (de pequeña) → Imperfecto', es: 'Acción habitual en el pasado (de pequeña) → Imperfecto', fr: 'Action habituelle au passé (de pequeña) → Imperfecto', de: 'Gewohnheitsmäßige Handlung in der Vergangenheit (de pequeña) → Imperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-011',
    template: 'Cuando el profesor {0} al aula, los estudiantes ya {1} el ejercicio.',
    gaps: [
      { infinitive: 'entrar', correctTense: 'preterito_indefinido', correctForm: 'entró', pronoun: 'él', explanation: { en: 'Completed punctual action → Indefinido', es: 'Acción puntual completada → Indefinido', fr: 'Action ponctuelle terminée → Indefinido', de: 'Abgeschlossene punktuelle Handlung → Indefinido' } },
      { infinitive: 'terminar', correctTense: 'preterito_pluscuamperfecto', correctForm: 'habían terminado', pronoun: 'ellos', explanation: { en: 'Action completed before the teacher arrived → Pluscuamperfecto', es: 'Acción completada antes de que llegara el profesor → Pluscuamperfecto', fr: 'Action terminée avant l\'arrivée du professeur → Pluscuamperfecto', de: 'Handlung abgeschlossen, bevor der Lehrer ankam → Pluscuamperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-012',
    template: 'Hoy todavía no {0} nada, tengo mucha hambre.',
    gaps: [
      { infinitive: 'comer', correctTense: 'preterito_perfecto', correctForm: 'he comido', pronoun: 'yo', explanation: { en: 'Action (not) done today, still relevant now → Pretérito Perfecto', es: 'Acción (no) realizada hoy, aún relevante → Pretérito Perfecto', fr: 'Action (non) faite aujourd\'hui, encore pertinente → Pretérito Perfecto', de: 'Handlung heute (nicht) durchgeführt, noch relevant → Pretérito Perfecto' } },
    ],
    category: 'past',
    language: 'es',
  },

  // ============================================================
  // CATEGORY: PRESENT (Presente, Presente Continuo)
  // ============================================================

  {
    id: 'es-present-001',
    template: 'Todos los días, Ana {0} a las siete y {1} al trabajo en autobús.',
    gaps: [
      { infinitive: 'despertarse', correctTense: 'presente', correctForm: 'se despierta', pronoun: 'ella', explanation: { en: 'Habitual daily action (todos los días) → Presente', es: 'Acción habitual diaria (todos los días) → Presente', fr: 'Action habituelle quotidienne (todos los días) → Presente', de: 'Tägliche Gewohnheitshandlung (todos los días) → Presente' } },
      { infinitive: 'ir', correctTense: 'presente', correctForm: 'va', pronoun: 'ella', explanation: { en: 'Habitual daily routine → Presente', es: 'Rutina habitual diaria → Presente', fr: 'Routine habituelle quotidienne → Presente', de: 'Tägliche Gewohnheitsroutine → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-002',
    template: 'Ahora mismo, los niños {0} en el parque.',
    gaps: [
      { infinitive: 'jugar', correctTense: 'presente_continuo', correctForm: 'están jugando', pronoun: 'ellos', explanation: { en: 'Action happening right now (ahora mismo) → Presente Continuo', es: 'Acción que ocurre ahora mismo → Presente Continuo', fr: 'Action en cours maintenant (ahora mismo) → Presente Continuo', de: 'Handlung, die gerade jetzt stattfindet (ahora mismo) → Presente Continuo' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-003',
    template: 'La Tierra {0} alrededor del Sol.',
    gaps: [
      { infinitive: 'girar', correctTense: 'presente', correctForm: 'gira', pronoun: 'ella', explanation: { en: 'General scientific truth → Presente', es: 'Verdad científica general → Presente', fr: 'Vérité scientifique générale → Presente', de: 'Allgemeine wissenschaftliche Wahrheit → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-004',
    template: 'En este momento, yo {0} una carta a mi abuela.',
    gaps: [
      { infinitive: 'escribir', correctTense: 'presente_continuo', correctForm: 'estoy escribiendo', pronoun: 'yo', explanation: { en: 'Action in progress right now (en este momento) → Presente Continuo', es: 'Acción en progreso ahora (en este momento) → Presente Continuo', fr: 'Action en cours maintenant (en este momento) → Presente Continuo', de: 'Handlung gerade im Gange (en este momento) → Presente Continuo' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-005',
    template: 'Mi hermano {0} español, inglés y francés.',
    gaps: [
      { infinitive: 'hablar', correctTense: 'presente', correctForm: 'habla', pronoun: 'él', explanation: { en: 'Permanent ability/characteristic → Presente', es: 'Capacidad o característica permanente → Presente', fr: 'Capacité ou caractéristique permanente → Presente', de: 'Dauerhafte Fähigkeit/Eigenschaft → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-006',
    template: 'Mira, {0} mucho. Mejor nos quedamos en casa.',
    gaps: [
      { infinitive: 'llover', correctTense: 'presente_continuo', correctForm: 'está lloviendo', pronoun: 'ello', explanation: { en: 'Action happening right now, visible (mira) → Presente Continuo', es: 'Acción que ocurre ahora, visible (mira) → Presente Continuo', fr: 'Action en cours maintenant, visible (mira) → Presente Continuo', de: 'Gerade sichtbar stattfindende Handlung (mira) → Presente Continuo' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-007',
    template: 'Cada verano, nosotros {0} a la montaña y {1} senderismo.',
    gaps: [
      { infinitive: 'ir', correctTense: 'presente', correctForm: 'vamos', pronoun: 'nosotros', explanation: { en: 'Habitual seasonal action (cada verano) → Presente', es: 'Acción habitual estacional (cada verano) → Presente', fr: 'Action habituelle saisonnière (cada verano) → Presente', de: 'Saisonale Gewohnheitshandlung (cada verano) → Presente' } },
      { infinitive: 'hacer', correctTense: 'presente', correctForm: 'hacemos', pronoun: 'nosotros', explanation: { en: 'Habitual seasonal action (cada verano) → Presente', es: 'Acción habitual estacional (cada verano) → Presente', fr: 'Action habituelle saisonnière (cada verano) → Presente', de: 'Saisonale Gewohnheitshandlung (cada verano) → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-008',
    template: '¡Silencio! El bebé {0} en su habitación.',
    gaps: [
      { infinitive: 'dormir', correctTense: 'presente_continuo', correctForm: 'está durmiendo', pronoun: 'él', explanation: { en: 'Action in progress right now (¡Silencio!) → Presente Continuo', es: 'Acción en progreso ahora (¡Silencio!) → Presente Continuo', fr: 'Action en cours maintenant (¡Silencio!) → Presente Continuo', de: 'Gerade laufende Handlung (¡Silencio!) → Presente Continuo' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-009',
    template: 'El avión {0} a las tres de la tarde, según el horario.',
    gaps: [
      { infinitive: 'salir', correctTense: 'presente', correctForm: 'sale', pronoun: 'él', explanation: { en: 'Scheduled future event expressed as present → Presente', es: 'Evento futuro programado expresado en presente → Presente', fr: 'Événement futur programmé exprimé au présent → Presente', de: 'Geplantes zukünftiges Ereignis im Präsens ausgedrückt → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-010',
    template: 'En este momento, mis compañeros {0} el proyecto y yo {1} el informe.',
    gaps: [
      { infinitive: 'revisar', correctTense: 'presente_continuo', correctForm: 'están revisando', pronoun: 'ellos', explanation: { en: 'Action in progress now (en este momento) → Presente Continuo', es: 'Acción en progreso ahora (en este momento) → Presente Continuo', fr: 'Action en cours maintenant (en este momento) → Presente Continuo', de: 'Gerade laufende Handlung (en este momento) → Presente Continuo' } },
      { infinitive: 'escribir', correctTense: 'presente_continuo', correctForm: 'estoy escribiendo', pronoun: 'yo', explanation: { en: 'Action in progress now (en este momento) → Presente Continuo', es: 'Acción en progreso ahora (en este momento) → Presente Continuo', fr: 'Action en cours maintenant (en este momento) → Presente Continuo', de: 'Gerade laufende Handlung (en este momento) → Presente Continuo' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-011',
    template: 'El agua {0} a cien grados centígrados.',
    gaps: [
      { infinitive: 'hervir', correctTense: 'presente', correctForm: 'hierve', pronoun: 'ella', explanation: { en: 'General scientific truth → Presente', es: 'Verdad científica general → Presente', fr: 'Vérité scientifique générale → Presente', de: 'Allgemeine wissenschaftliche Wahrheit → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },

  // ============================================================
  // CATEGORY: FUTURE (Futuro Simple, Futuro Perfecto)
  // ============================================================

  {
    id: 'es-future-001',
    template: 'El próximo año, nosotros {0} a Japón.',
    gaps: [
      { infinitive: 'viajar', correctTense: 'futuro_simple', correctForm: 'viajaremos', pronoun: 'nosotros', explanation: { en: 'Future plan (el próximo año) → Futuro Simple', es: 'Plan futuro (el próximo año) → Futuro Simple', fr: 'Projet futur (el próximo año) → Futuro Simple', de: 'Zukunftsplan (el próximo año) → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-002',
    template: 'Para el viernes, ya {0} todo el trabajo.',
    gaps: [
      { infinitive: 'terminar', correctTense: 'futuro_perfecto', correctForm: 'habré terminado', pronoun: 'yo', explanation: { en: 'Action completed before a future deadline (para el viernes, ya) → Futuro Perfecto', es: 'Acción completada antes de un plazo futuro (para el viernes, ya) → Futuro Perfecto', fr: 'Action terminée avant une échéance future (para el viernes, ya) → Futuro Perfecto', de: 'Handlung vor einer zukünftigen Frist abgeschlossen (para el viernes, ya) → Futuro Perfecto' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-003',
    template: 'Mañana {0} mucho calor, según el pronóstico.',
    gaps: [
      { infinitive: 'hacer', correctTense: 'futuro_simple', correctForm: 'hará', pronoun: 'ello', explanation: { en: 'Weather prediction for tomorrow → Futuro Simple', es: 'Predicción del tiempo para mañana → Futuro Simple', fr: 'Prévision météo pour demain → Futuro Simple', de: 'Wettervorhersage für morgen → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-004',
    template: 'Cuando llegues a casa, yo ya {0} la cena.',
    gaps: [
      { infinitive: 'preparar', correctTense: 'futuro_perfecto', correctForm: 'habré preparado', pronoun: 'yo', explanation: { en: 'Action completed before a future arrival → Futuro Perfecto', es: 'Acción completada antes de una llegada futura → Futuro Perfecto', fr: 'Action terminée avant une arrivée future → Futuro Perfecto', de: 'Handlung vor einer zukünftigen Ankunft abgeschlossen → Futuro Perfecto' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-005',
    template: 'Después de la universidad, mi hija {0} en un hospital y {1} a mucha gente.',
    gaps: [
      { infinitive: 'trabajar', correctTense: 'futuro_simple', correctForm: 'trabajará', pronoun: 'ella', explanation: { en: 'Future plan after university → Futuro Simple', es: 'Plan futuro después de la universidad → Futuro Simple', fr: 'Projet futur après l\'université → Futuro Simple', de: 'Zukunftsplan nach der Universität → Futuro Simple' } },
      { infinitive: 'ayudar', correctTense: 'futuro_simple', correctForm: 'ayudará', pronoun: 'ella', explanation: { en: 'Future prediction → Futuro Simple', es: 'Predicción futura → Futuro Simple', fr: 'Prédiction future → Futuro Simple', de: 'Zukunftsvorhersage → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-006',
    template: 'Para cuando cumpla 30 años, ella ya {0} la vuelta al mundo.',
    gaps: [
      { infinitive: 'dar', correctTense: 'futuro_perfecto', correctForm: 'habrá dado', pronoun: 'ella', explanation: { en: 'Action completed before a future milestone (para cuando cumpla) → Futuro Perfecto', es: 'Acción completada antes de un hito futuro (para cuando cumpla) → Futuro Perfecto', fr: 'Action terminée avant un jalon futur (para cuando cumpla) → Futuro Perfecto', de: 'Handlung vor einem zukünftigen Meilenstein abgeschlossen (para cuando cumpla) → Futuro Perfecto' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-007',
    template: 'La semana que viene, tú {0} los resultados del examen.',
    gaps: [
      { infinitive: 'recibir', correctTense: 'futuro_simple', correctForm: 'recibirás', pronoun: 'tú', explanation: { en: 'Future event next week → Futuro Simple', es: 'Evento futuro la semana que viene → Futuro Simple', fr: 'Événement futur la semaine prochaine → Futuro Simple', de: 'Zukünftiges Ereignis nächste Woche → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-008',
    template: 'Dentro de diez años, la tecnología {0} mucho y nosotros {1} de otra manera.',
    gaps: [
      { infinitive: 'cambiar', correctTense: 'futuro_simple', correctForm: 'cambiará', pronoun: 'ella', explanation: { en: 'Prediction for the future (dentro de diez años) → Futuro Simple', es: 'Predicción para el futuro (dentro de diez años) → Futuro Simple', fr: 'Prédiction pour le futur (dentro de diez años) → Futuro Simple', de: 'Vorhersage für die Zukunft (dentro de diez años) → Futuro Simple' } },
      { infinitive: 'vivir', correctTense: 'futuro_simple', correctForm: 'viviremos', pronoun: 'nosotros', explanation: { en: 'Prediction for the future → Futuro Simple', es: 'Predicción para el futuro → Futuro Simple', fr: 'Prédiction pour le futur → Futuro Simple', de: 'Vorhersage für die Zukunft → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-009',
    template: 'Para mañana a esta hora, el avión ya {0} en Madrid.',
    gaps: [
      { infinitive: 'aterrizar', correctTense: 'futuro_perfecto', correctForm: 'habrá aterrizado', pronoun: 'él', explanation: { en: 'Action completed before a specific future time (para mañana, ya) → Futuro Perfecto', es: 'Acción completada antes de un momento futuro específico (para mañana, ya) → Futuro Perfecto', fr: 'Action terminée avant un moment futur précis (para mañana, ya) → Futuro Perfecto', de: 'Handlung vor einem bestimmten zukünftigen Zeitpunkt abgeschlossen (para mañana, ya) → Futuro Perfecto' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-010',
    template: '¿Tú crees que {0} buen tiempo este fin de semana?',
    gaps: [
      { infinitive: 'hacer', correctTense: 'futuro_simple', correctForm: 'hará', pronoun: 'ello', explanation: { en: 'Speculation about the future → Futuro Simple', es: 'Especulación sobre el futuro → Futuro Simple', fr: 'Spéculation sur le futur → Futuro Simple', de: 'Spekulation über die Zukunft → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-011',
    template: 'Antes de que termine el año, nosotros ya {0} la deuda.',
    gaps: [
      { infinitive: 'pagar', correctTense: 'futuro_perfecto', correctForm: 'habremos pagado', pronoun: 'nosotros', explanation: { en: 'Action completed before end of year (antes de que termine, ya) → Futuro Perfecto', es: 'Acción completada antes de fin de año (antes de que termine, ya) → Futuro Perfecto', fr: 'Action terminée avant la fin de l\'année (antes de que termine, ya) → Futuro Perfecto', de: 'Handlung vor Jahresende abgeschlossen (antes de que termine, ya) → Futuro Perfecto' } },
    ],
    category: 'future',
    language: 'es',
  },

  // ============================================================
  // CATEGORY: SUBJUNCTIVE (Subjuntivo Presente, Subjuntivo Imperfecto)
  // ============================================================

  {
    id: 'es-subjunctive-001',
    template: 'Quiero que tú {0} más verduras y {1} menos azúcar.',
    gaps: [
      { infinitive: 'comer', correctTense: 'subjuntivo_presente', correctForm: 'comas', pronoun: 'tú', explanation: { en: 'Wish/desire about someone else (quiero que) → Subjuntivo Presente', es: 'Deseo sobre otra persona (quiero que) → Subjuntivo Presente', fr: 'Souhait concernant quelqu\'un d\'autre (quiero que) → Subjuntivo Presente', de: 'Wunsch über eine andere Person (quiero que) → Subjuntivo Presente' } },
      { infinitive: 'consumir', correctTense: 'subjuntivo_presente', correctForm: 'consumas', pronoun: 'tú', explanation: { en: 'Wish/desire about someone else (quiero que) → Subjuntivo Presente', es: 'Deseo sobre otra persona (quiero que) → Subjuntivo Presente', fr: 'Souhait concernant quelqu\'un d\'autre (quiero que) → Subjuntivo Presente', de: 'Wunsch über eine andere Person (quiero que) → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-002',
    template: 'Si yo {0} más dinero, {1} un coche nuevo.',
    gaps: [
      { infinitive: 'tener', correctTense: 'subjuntivo_imperfecto', correctForm: 'tuviera', pronoun: 'yo', explanation: { en: 'Hypothetical condition (si yo + imperfect subjunctive) → Subjuntivo Imperfecto', es: 'Condición hipotética (si yo + imperfecto de subjuntivo) → Subjuntivo Imperfecto', fr: 'Condition hypothétique (si yo + subjonctif imparfait) → Subjuntivo Imperfecto', de: 'Hypothetische Bedingung (si yo + Imperfekt Konjunktiv) → Subjuntivo Imperfecto' } },
      { infinitive: 'comprar', correctTense: 'condicional_simple', correctForm: 'compraría', pronoun: 'yo', explanation: { en: 'Result of a hypothetical condition → Condicional Simple', es: 'Resultado de una condición hipotética → Condicional Simple', fr: 'Résultat d\'une condition hypothétique → Condicional Simple', de: 'Ergebnis einer hypothetischen Bedingung → Condicional Simple' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-003',
    template: 'Dudo que ellos {0} la verdad.',
    gaps: [
      { infinitive: 'saber', correctTense: 'subjuntivo_presente', correctForm: 'sepan', pronoun: 'ellos', explanation: { en: 'Doubt about a present situation (dudo que) → Subjuntivo Presente', es: 'Duda sobre una situación presente (dudo que) → Subjuntivo Presente', fr: 'Doute sur une situation présente (dudo que) → Subjuntivo Presente', de: 'Zweifel an einer gegenwärtigen Situation (dudo que) → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-004',
    template: 'Ojalá yo {0} volar como los pájaros.',
    gaps: [
      { infinitive: 'poder', correctTense: 'subjuntivo_imperfecto', correctForm: 'pudiera', pronoun: 'yo', explanation: { en: 'Unrealizable wish (ojalá + imperfect subjunctive) → Subjuntivo Imperfecto', es: 'Deseo irrealizable (ojalá + imperfecto de subjuntivo) → Subjuntivo Imperfecto', fr: 'Souhait irréalisable (ojalá + subjonctif imparfait) → Subjuntivo Imperfecto', de: 'Unerfüllbarer Wunsch (ojalá + Imperfekt Konjunktiv) → Subjuntivo Imperfecto' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-005',
    template: 'Es importante que nosotros {0} el medio ambiente.',
    gaps: [
      { infinitive: 'proteger', correctTense: 'subjuntivo_presente', correctForm: 'protejamos', pronoun: 'nosotros', explanation: { en: 'Impersonal expression of importance (es importante que) → Subjuntivo Presente', es: 'Expresión impersonal de importancia (es importante que) → Subjuntivo Presente', fr: 'Expression impersonnelle d\'importance (es importante que) → Subjuntivo Presente', de: 'Unpersönlicher Ausdruck der Wichtigkeit (es importante que) → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-006',
    template: 'El profesor quería que los alumnos {0} el texto antes de la clase.',
    gaps: [
      { infinitive: 'leer', correctTense: 'subjuntivo_imperfecto', correctForm: 'leyeran', pronoun: 'ellos', explanation: { en: 'Past wish about others (quería que) → Subjuntivo Imperfecto', es: 'Deseo pasado sobre otros (quería que) → Subjuntivo Imperfecto', fr: 'Souhait passé concernant d\'autres (quería que) → Subjuntivo Imperfecto', de: 'Vergangener Wunsch über andere (quería que) → Subjuntivo Imperfecto' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-007',
    template: 'No creo que {0} suficiente tiempo para terminar el proyecto.',
    gaps: [
      { infinitive: 'haber', correctTense: 'subjuntivo_presente', correctForm: 'haya', pronoun: 'ello', explanation: { en: 'Disbelief about present situation (no creo que) → Subjuntivo Presente', es: 'Incredulidad sobre la situación presente (no creo que) → Subjuntivo Presente', fr: 'Incrédulité sur la situation présente (no creo que) → Subjuntivo Presente', de: 'Unglaube über die gegenwärtige Situation (no creo que) → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-008',
    template: 'Si nosotros {0} más cerca, nos veríamos todos los días.',
    gaps: [
      { infinitive: 'vivir', correctTense: 'subjuntivo_imperfecto', correctForm: 'viviéramos', pronoun: 'nosotros', explanation: { en: 'Hypothetical condition contrary to fact (si + imperfect subjunctive) → Subjuntivo Imperfecto', es: 'Condición hipotética contraria a la realidad (si + imperfecto de subjuntivo) → Subjuntivo Imperfecto', fr: 'Condition hypothétique contraire à la réalité (si + subjonctif imparfait) → Subjuntivo Imperfecto', de: 'Hypothetische Bedingung entgegen der Realität (si + Imperfekt Konjunktiv) → Subjuntivo Imperfecto' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-009',
    template: 'Me alegra que tú {0} un buen trabajo.',
    gaps: [
      { infinitive: 'tener', correctTense: 'subjuntivo_presente', correctForm: 'tengas', pronoun: 'tú', explanation: { en: 'Emotion about someone else\'s situation (me alegra que) → Subjuntivo Presente', es: 'Emoción sobre la situación de otro (me alegra que) → Subjuntivo Presente', fr: 'Émotion à propos de la situation d\'autrui (me alegra que) → Subjuntivo Presente', de: 'Emotion über die Situation eines anderen (me alegra que) → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-010',
    template: 'Le pedí que me {0} con la mudanza.',
    gaps: [
      { infinitive: 'ayudar', correctTense: 'subjuntivo_imperfecto', correctForm: 'ayudara', pronoun: 'él', explanation: { en: 'Past request about someone else (le pedí que) → Subjuntivo Imperfecto', es: 'Petición pasada sobre otra persona (le pedí que) → Subjuntivo Imperfecto', fr: 'Demande passée concernant quelqu\'un d\'autre (le pedí que) → Subjuntivo Imperfecto', de: 'Vergangene Bitte an eine andere Person (le pedí que) → Subjuntivo Imperfecto' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-011',
    template: 'Espero que mañana no {0} y que {1} buen tiempo.',
    gaps: [
      { infinitive: 'llover', correctTense: 'subjuntivo_presente', correctForm: 'llueva', pronoun: 'ello', explanation: { en: 'Hope about the future (espero que) → Subjuntivo Presente', es: 'Esperanza sobre el futuro (espero que) → Subjuntivo Presente', fr: 'Espoir concernant le futur (espero que) → Subjuntivo Presente', de: 'Hoffnung für die Zukunft (espero que) → Subjuntivo Presente' } },
      { infinitive: 'hacer', correctTense: 'subjuntivo_presente', correctForm: 'haga', pronoun: 'ello', explanation: { en: 'Hope about the future (espero que) → Subjuntivo Presente', es: 'Esperanza sobre el futuro (espero que) → Subjuntivo Presente', fr: 'Espoir concernant le futur (espero que) → Subjuntivo Presente', de: 'Hoffnung für die Zukunft (espero que) → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },

  // ============================================================
  // CATEGORY: CONDITIONAL (Condicional Simple, Condicional Perfecto)
  // ============================================================

  {
    id: 'es-conditional-001',
    template: 'Si tuviera vacaciones, {0} a la playa y {1} todo el día.',
    gaps: [
      { infinitive: 'ir', correctTense: 'condicional_simple', correctForm: 'iría', pronoun: 'yo', explanation: { en: 'Hypothetical result (si tuviera... → would) → Condicional Simple', es: 'Resultado hipotético (si tuviera... → haría) → Condicional Simple', fr: 'Résultat hypothétique (si tuviera... → conditionnel) → Condicional Simple', de: 'Hypothetisches Ergebnis (si tuviera... → würde) → Condicional Simple' } },
      { infinitive: 'descansar', correctTense: 'condicional_simple', correctForm: 'descansaría', pronoun: 'yo', explanation: { en: 'Hypothetical result → Condicional Simple', es: 'Resultado hipotético → Condicional Simple', fr: 'Résultat hypothétique → Condicional Simple', de: 'Hypothetisches Ergebnis → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-002',
    template: 'Si hubiera estudiado más, {0} el examen.',
    gaps: [
      { infinitive: 'aprobar', correctTense: 'condicional_perfecto', correctForm: 'habría aprobado', pronoun: 'yo', explanation: { en: 'Hypothetical past result (si hubiera + past participle → would have) → Condicional Perfecto', es: 'Resultado hipotético pasado (si hubiera + participio → habría) → Condicional Perfecto', fr: 'Résultat hypothétique passé (si hubiera + participe → conditionnel passé) → Condicional Perfecto', de: 'Hypothetisches vergangenes Ergebnis (si hubiera + Partizip → hätte) → Condicional Perfecto' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-003',
    template: 'Si fuera millonario, {0} una casa en la montaña.',
    gaps: [
      { infinitive: 'comprar', correctTense: 'condicional_simple', correctForm: 'compraría', pronoun: 'yo', explanation: { en: 'Hypothetical present result (si fuera → would) → Condicional Simple', es: 'Resultado hipotético presente (si fuera → haría) → Condicional Simple', fr: 'Résultat hypothétique présent (si fuera → conditionnel) → Condicional Simple', de: 'Hypothetisches gegenwärtiges Ergebnis (si fuera → würde) → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-004',
    template: 'Si hubiéramos salido antes, no {0} el tren.',
    gaps: [
      { infinitive: 'perder', correctTense: 'condicional_perfecto', correctForm: 'habríamos perdido', pronoun: 'nosotros', explanation: { en: 'Hypothetical past result (si hubiéramos → would have) → Condicional Perfecto', es: 'Resultado hipotético pasado (si hubiéramos → habríamos) → Condicional Perfecto', fr: 'Résultat hypothétique passé (si hubiéramos → conditionnel passé) → Condicional Perfecto', de: 'Hypothetisches vergangenes Ergebnis (si hubiéramos → hätten) → Condicional Perfecto' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-005',
    template: 'Yo en tu lugar, {0} con el jefe directamente.',
    gaps: [
      { infinitive: 'hablar', correctTense: 'condicional_simple', correctForm: 'hablaría', pronoun: 'yo', explanation: { en: 'Hypothetical advice (yo en tu lugar → would) → Condicional Simple', es: 'Consejo hipotético (yo en tu lugar → haría) → Condicional Simple', fr: 'Conseil hypothétique (yo en tu lugar → conditionnel) → Condicional Simple', de: 'Hypothetischer Ratschlag (yo en tu lugar → würde) → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-006',
    template: 'Si hubiera sabido la verdad, no le {0} nada.',
    gaps: [
      { infinitive: 'decir', correctTense: 'condicional_perfecto', correctForm: 'habría dicho', pronoun: 'yo', explanation: { en: 'Hypothetical past result (si hubiera sabido → would have) → Condicional Perfecto', es: 'Resultado hipotético pasado (si hubiera sabido → habría) → Condicional Perfecto', fr: 'Résultat hypothétique passé (si hubiera sabido → conditionnel passé) → Condicional Perfecto', de: 'Hypothetisches vergangenes Ergebnis (si hubiera sabido → hätte) → Condicional Perfecto' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-007',
    template: 'Si pudiera elegir, {0} en una isla tropical y {1} todos los días.',
    gaps: [
      { infinitive: 'vivir', correctTense: 'condicional_simple', correctForm: 'viviría', pronoun: 'yo', explanation: { en: 'Hypothetical wish (si pudiera → would) → Condicional Simple', es: 'Deseo hipotético (si pudiera → haría) → Condicional Simple', fr: 'Souhait hypothétique (si pudiera → conditionnel) → Condicional Simple', de: 'Hypothetischer Wunsch (si pudiera → würde) → Condicional Simple' } },
      { infinitive: 'surfear', correctTense: 'condicional_simple', correctForm: 'surfearía', pronoun: 'yo', explanation: { en: 'Hypothetical wish (si pudiera → would) → Condicional Simple', es: 'Deseo hipotético (si pudiera → haría) → Condicional Simple', fr: 'Souhait hypothétique (si pudiera → conditionnel) → Condicional Simple', de: 'Hypothetischer Wunsch (si pudiera → würde) → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-008',
    template: 'Si ellos hubieran llegado a tiempo, {0} la película desde el principio.',
    gaps: [
      { infinitive: 'ver', correctTense: 'condicional_perfecto', correctForm: 'habrían visto', pronoun: 'ellos', explanation: { en: 'Hypothetical past result (si hubieran → would have) → Condicional Perfecto', es: 'Resultado hipotético pasado (si hubieran → habrían) → Condicional Perfecto', fr: 'Résultat hypothétique passé (si hubieran → conditionnel passé) → Condicional Perfecto', de: 'Hypothetisches vergangenes Ergebnis (si hubieran → hätten) → Condicional Perfecto' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-009',
    template: '¿Qué {0} tú si ganaras la lotería?',
    gaps: [
      { infinitive: 'hacer', correctTense: 'condicional_simple', correctForm: 'harías', pronoun: 'tú', explanation: { en: 'Hypothetical question (si ganaras → would) → Condicional Simple', es: 'Pregunta hipotética (si ganaras → harías) → Condicional Simple', fr: 'Question hypothétique (si ganaras → conditionnel) → Condicional Simple', de: 'Hypothetische Frage (si ganaras → würdest) → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-010',
    template: 'Si no hubiera llovido, nosotros {0} al parque.',
    gaps: [
      { infinitive: 'ir', correctTense: 'condicional_perfecto', correctForm: 'habríamos ido', pronoun: 'nosotros', explanation: { en: 'Hypothetical past result (si no hubiera llovido → would have) → Condicional Perfecto', es: 'Resultado hipotético pasado (si no hubiera llovido → habríamos) → Condicional Perfecto', fr: 'Résultat hypothétique passé (si no hubiera llovido → conditionnel passé) → Condicional Perfecto', de: 'Hypothetisches vergangenes Ergebnis (si no hubiera llovido → wären) → Condicional Perfecto' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-011',
    template: 'Si hablara chino, {0} trabajar en Pekín.',
    gaps: [
      { infinitive: 'poder', correctTense: 'condicional_simple', correctForm: 'podría', pronoun: 'yo', explanation: { en: 'Hypothetical result (si hablara → would) → Condicional Simple', es: 'Resultado hipotético (si hablara → haría) → Condicional Simple', fr: 'Résultat hypothétique (si hablara → conditionnel) → Condicional Simple', de: 'Hypothetisches Ergebnis (si hablara → könnte) → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },

  // ============================================================
  // EXPANDED: PAST (013–030)
  // ============================================================

  {
    id: 'es-past-013',
    template: 'El año pasado, mis padres {0} a Europa y {1} muchos museos.',
    gaps: [
      { infinitive: 'viajar', correctTense: 'preterito_indefinido', correctForm: 'viajaron', pronoun: 'ellos', explanation: { en: 'Completed action last year → Indefinido', es: 'Acción completada el año pasado → Indefinido', fr: 'Action terminée l\'année dernière → Indefinido', de: 'Abgeschlossene Handlung letztes Jahr → Indefinido' } },
      { infinitive: 'visitar', correctTense: 'preterito_indefinido', correctForm: 'visitaron', pronoun: 'ellos', explanation: { en: 'Sequential completed action → Indefinido', es: 'Acción secuencial completada → Indefinido', fr: 'Action séquentielle terminée → Indefinido', de: 'Aufeinanderfolgende abgeschlossene Handlung → Indefinido' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-014',
    template: 'De pequeña, ella {0} al piano todas las tardes.',
    gaps: [
      { infinitive: 'tocar', correctTense: 'preterito_imperfecto', correctForm: 'tocaba', pronoun: 'ella', explanation: { en: 'Habitual action in the past (todas las tardes) → Imperfecto', es: 'Acción habitual en el pasado (todas las tardes) → Imperfecto', fr: 'Action habituelle au passé (todas las tardes) → Imperfecto', de: 'Gewohnheitsmäßige Handlung in der Vergangenheit (todas las tardes) → Imperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-015',
    template: 'Hoy {0} tres correos electrónicos importantes.',
    gaps: [
      { infinitive: 'recibir', correctTense: 'preterito_perfecto', correctForm: 'he recibido', pronoun: 'yo', explanation: { en: 'Action within today\'s time frame → Pretérito Perfecto', es: 'Acción dentro del marco temporal de hoy → Pretérito Perfecto', fr: 'Action dans le cadre temporel d\'aujourd\'hui → Pretérito Perfecto', de: 'Handlung im heutigen Zeitrahmen → Pretérito Perfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-016',
    template: 'Antes de la fiesta, yo ya {0} la casa y {1} la comida.',
    gaps: [
      { infinitive: 'limpiar', correctTense: 'preterito_pluscuamperfecto', correctForm: 'había limpiado', pronoun: 'yo', explanation: { en: 'Action completed before another past event → Pluscuamperfecto', es: 'Acción completada antes de otro evento pasado → Pluscuamperfecto', fr: 'Action accomplie avant un autre événement passé → Pluscuamperfecto', de: 'Handlung vor einem anderen vergangenen Ereignis abgeschlossen → Pluscuamperfecto' } },
      { infinitive: 'cocinar', correctTense: 'preterito_pluscuamperfecto', correctForm: 'había cocinado', pronoun: 'yo', explanation: { en: 'Action completed before another past event → Pluscuamperfecto', es: 'Acción completada antes de otro evento pasado → Pluscuamperfecto', fr: 'Action accomplie avant un autre événement passé → Pluscuamperfecto', de: 'Handlung vor einem anderen vergangenen Ereignis abgeschlossen → Pluscuamperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-017',
    template: 'Anoche {0} una película de terror y no {1} dormir.',
    gaps: [
      { infinitive: 'ver', correctTense: 'preterito_indefinido', correctForm: 'vi', pronoun: 'yo', explanation: { en: 'Specific completed action last night → Indefinido', es: 'Acción concreta completada anoche → Indefinido', fr: 'Action spécifique terminée hier soir → Indefinido', de: 'Bestimmte abgeschlossene Handlung gestern Nacht → Indefinido' } },
      { infinitive: 'poder', correctTense: 'preterito_indefinido', correctForm: 'pude', pronoun: 'yo', explanation: { en: 'Completed action last night → Indefinido', es: 'Acción completada anoche → Indefinido', fr: 'Action terminée hier soir → Indefinido', de: 'Abgeschlossene Handlung gestern Nacht → Indefinido' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-018',
    template: 'Cuando {0} joven, siempre {1} en bicicleta al colegio.',
    gaps: [
      { infinitive: 'ser', correctTense: 'preterito_imperfecto', correctForm: 'era', pronoun: 'yo', explanation: { en: 'Description of a past state → Imperfecto', es: 'Descripción de un estado pasado → Imperfecto', fr: 'Description d\'un état passé → Imperfecto', de: 'Beschreibung eines vergangenen Zustands → Imperfecto' } },
      { infinitive: 'ir', correctTense: 'preterito_imperfecto', correctForm: 'iba', pronoun: 'yo', explanation: { en: 'Habitual past action (siempre) → Imperfecto', es: 'Acción habitual en el pasado (siempre) → Imperfecto', fr: 'Action habituelle au passé (siempre) → Imperfecto', de: 'Gewohnheitsmäßige Handlung in der Vergangenheit (siempre) → Imperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-019',
    template: 'Esta semana {0} mucho en el trabajo y {1} muy cansada.',
    gaps: [
      { infinitive: 'trabajar', correctTense: 'preterito_perfecto', correctForm: 'he trabajado', pronoun: 'yo', explanation: { en: 'Action within current week → Pretérito Perfecto', es: 'Acción dentro de la semana actual → Pretérito Perfecto', fr: 'Action dans la semaine en cours → Pretérito Perfecto', de: 'Handlung innerhalb der aktuellen Woche → Pretérito Perfecto' } },
      { infinitive: 'estar', correctTense: 'preterito_perfecto', correctForm: 'he estado', pronoun: 'yo', explanation: { en: 'State within current week → Pretérito Perfecto', es: 'Estado dentro de la semana actual → Pretérito Perfecto', fr: 'État dans la semaine en cours → Pretérito Perfecto', de: 'Zustand innerhalb der aktuellen Woche → Pretérito Perfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-020',
    template: 'Ellos nunca {0} a ese restaurante antes de ayer.',
    gaps: [
      { infinitive: 'ir', correctTense: 'preterito_pluscuamperfecto', correctForm: 'habían ido', pronoun: 'ellos', explanation: { en: 'Action that had never happened before a past reference → Pluscuamperfecto', es: 'Acción que nunca había ocurrido antes de una referencia pasada → Pluscuamperfecto', fr: 'Action qui n\'avait jamais eu lieu avant une référence passée → Pluscuamperfecto', de: 'Handlung, die vor einem vergangenen Bezugspunkt nie stattgefunden hatte → Pluscuamperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-021',
    template: 'En 2010, mi familia {0} a otra ciudad y yo {1} de colegio.',
    gaps: [
      { infinitive: 'mudarse', correctTense: 'preterito_indefinido', correctForm: 'se mudó', pronoun: 'ella', explanation: { en: 'Specific completed action in 2010 → Indefinido', es: 'Acción concreta completada en 2010 → Indefinido', fr: 'Action spécifique terminée en 2010 → Indefinido', de: 'Bestimmte abgeschlossene Handlung in 2010 → Indefinido' } },
      { infinitive: 'cambiar', correctTense: 'preterito_indefinido', correctForm: 'cambié', pronoun: 'yo', explanation: { en: 'Sequential completed action → Indefinido', es: 'Acción secuencial completada → Indefinido', fr: 'Action séquentielle terminée → Indefinido', de: 'Aufeinanderfolgende abgeschlossene Handlung → Indefinido' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-022',
    template: 'Mientras ella {0}, su hermano {1} la televisión.',
    gaps: [
      { infinitive: 'estudiar', correctTense: 'preterito_imperfecto', correctForm: 'estudiaba', pronoun: 'ella', explanation: { en: 'Simultaneous ongoing action in the past (mientras) → Imperfecto', es: 'Acción simultánea en curso en el pasado (mientras) → Imperfecto', fr: 'Action simultanée en cours au passé (mientras) → Imperfecto', de: 'Gleichzeitige fortlaufende Handlung in der Vergangenheit (mientras) → Imperfecto' } },
      { infinitive: 'ver', correctTense: 'preterito_imperfecto', correctForm: 'veía', pronoun: 'él', explanation: { en: 'Simultaneous ongoing action in the past (mientras) → Imperfecto', es: 'Acción simultánea en curso en el pasado (mientras) → Imperfecto', fr: 'Action simultanée en cours au passé (mientras) → Imperfecto', de: 'Gleichzeitige fortlaufende Handlung in der Vergangenheit (mientras) → Imperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-023',
    template: 'Todavía no {0} los deberes de matemáticas.',
    gaps: [
      { infinitive: 'hacer', correctTense: 'preterito_perfecto', correctForm: 'he hecho', pronoun: 'yo', explanation: { en: 'Action not yet completed (todavía no) → Pretérito Perfecto', es: 'Acción aún no completada (todavía no) → Pretérito Perfecto', fr: 'Action pas encore accomplie (todavía no) → Pretérito Perfecto', de: 'Noch nicht abgeschlossene Handlung (todavía no) → Pretérito Perfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-024',
    template: 'El tren ya {0} cuando nosotros {1} a la estación.',
    gaps: [
      { infinitive: 'salir', correctTense: 'preterito_pluscuamperfecto', correctForm: 'había salido', pronoun: 'él', explanation: { en: 'Action completed before arriving → Pluscuamperfecto', es: 'Acción completada antes de llegar → Pluscuamperfecto', fr: 'Action accomplie avant l\'arrivée → Pluscuamperfecto', de: 'Handlung vor der Ankunft abgeschlossen → Pluscuamperfecto' } },
      { infinitive: 'llegar', correctTense: 'preterito_indefinido', correctForm: 'llegamos', pronoun: 'nosotros', explanation: { en: 'Completed action at a specific moment → Indefinido', es: 'Acción completada en un momento concreto → Indefinido', fr: 'Action terminée à un moment précis → Indefinido', de: 'Abgeschlossene Handlung zu einem bestimmten Zeitpunkt → Indefinido' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-025',
    template: 'De niños, mis primos y yo {0} en el jardín después de comer.',
    gaps: [
      { infinitive: 'jugar', correctTense: 'preterito_imperfecto', correctForm: 'jugábamos', pronoun: 'nosotros', explanation: { en: 'Habitual past action (de niños, después de comer) → Imperfecto', es: 'Acción habitual en el pasado (de niños, después de comer) → Imperfecto', fr: 'Action habituelle au passé (de niños, después de comer) → Imperfecto', de: 'Gewohnheitsmäßige Handlung in der Vergangenheit (de niños, después de comer) → Imperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-026',
    template: 'Ayer por la tarde, Carlos {0} a su jefe y le {1} un aumento.',
    gaps: [
      { infinitive: 'llamar', correctTense: 'preterito_indefinido', correctForm: 'llamó', pronoun: 'él', explanation: { en: 'Specific completed action yesterday → Indefinido', es: 'Acción concreta completada ayer → Indefinido', fr: 'Action spécifique terminée hier → Indefinido', de: 'Bestimmte abgeschlossene Handlung gestern → Indefinido' } },
      { infinitive: 'pedir', correctTense: 'preterito_indefinido', correctForm: 'pidió', pronoun: 'él', explanation: { en: 'Sequential completed action → Indefinido', es: 'Acción secuencial completada → Indefinido', fr: 'Action séquentielle terminée → Indefinido', de: 'Aufeinanderfolgende abgeschlossene Handlung → Indefinido' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-027',
    template: 'Cuando {0} el teléfono, yo {1} en la ducha.',
    gaps: [
      { infinitive: 'sonar', correctTense: 'preterito_indefinido', correctForm: 'sonó', pronoun: 'él', explanation: { en: 'Interrupting action → Indefinido', es: 'Acción que interrumpe → Indefinido', fr: 'Action interrompante → Indefinido', de: 'Unterbrechende Handlung → Indefinido' } },
      { infinitive: 'estar', correctTense: 'preterito_imperfecto', correctForm: 'estaba', pronoun: 'yo', explanation: { en: 'Ongoing background action interrupted → Imperfecto', es: 'Acción en curso interrumpida → Imperfecto', fr: 'Action en cours interrompue → Imperfecto', de: 'Laufende Hintergrundhandlung unterbrochen → Imperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-028',
    template: '¿Alguna vez {0} comida mexicana auténtica?',
    gaps: [
      { infinitive: 'probar', correctTense: 'preterito_perfecto', correctForm: 'has probado', pronoun: 'tú', explanation: { en: 'Life experience up to now (alguna vez) → Pretérito Perfecto', es: 'Experiencia vital hasta ahora (alguna vez) → Pretérito Perfecto', fr: 'Expérience de vie jusqu\'à maintenant (alguna vez) → Pretérito Perfecto', de: 'Lebenserfahrung bis jetzt (alguna vez) → Pretérito Perfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-029',
    template: 'Los bomberos {0} rápidamente porque alguien ya {1} al 112.',
    gaps: [
      { infinitive: 'llegar', correctTense: 'preterito_indefinido', correctForm: 'llegaron', pronoun: 'ellos', explanation: { en: 'Completed action → Indefinido', es: 'Acción completada → Indefinido', fr: 'Action terminée → Indefinido', de: 'Abgeschlossene Handlung → Indefinido' } },
      { infinitive: 'llamar', correctTense: 'preterito_pluscuamperfecto', correctForm: 'había llamado', pronoun: 'él', explanation: { en: 'Earlier action before the firefighters arrived → Pluscuamperfecto', es: 'Acción anterior a la llegada de los bomberos → Pluscuamperfecto', fr: 'Action antérieure à l\'arrivée des pompiers → Pluscuamperfecto', de: 'Frühere Handlung vor dem Eintreffen der Feuerwehr → Pluscuamperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },
  {
    id: 'es-past-030',
    template: 'Aquella noche {0} mucho frío y las calles {1} vacías.',
    gaps: [
      { infinitive: 'hacer', correctTense: 'preterito_imperfecto', correctForm: 'hacía', pronoun: 'ello', explanation: { en: 'Description of weather conditions in the past → Imperfecto', es: 'Descripción del tiempo atmosférico en el pasado → Imperfecto', fr: 'Description des conditions météo au passé → Imperfecto', de: 'Beschreibung der Wetterbedingungen in der Vergangenheit → Imperfecto' } },
      { infinitive: 'estar', correctTense: 'preterito_imperfecto', correctForm: 'estaban', pronoun: 'ellas', explanation: { en: 'Description of a past scene → Imperfecto', es: 'Descripción de una escena pasada → Imperfecto', fr: 'Description d\'une scène passée → Imperfecto', de: 'Beschreibung einer vergangenen Szene → Imperfecto' } },
    ],
    category: 'past',
    language: 'es',
  },

  // ============================================================
  // EXPANDED: PRESENT (012–030)
  // ============================================================

  {
    id: 'es-present-012',
    template: 'Cada mañana, yo {0} a las seis y {1} un café.',
    gaps: [
      { infinitive: 'levantarse', correctTense: 'presente', correctForm: 'me levanto', pronoun: 'yo', explanation: { en: 'Daily routine → Presente', es: 'Rutina diaria → Presente', fr: 'Routine quotidienne → Presente', de: 'Tägliche Routine → Presente' } },
      { infinitive: 'tomar', correctTense: 'presente', correctForm: 'tomo', pronoun: 'yo', explanation: { en: 'Daily routine → Presente', es: 'Rutina diaria → Presente', fr: 'Routine quotidienne → Presente', de: 'Tägliche Routine → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-013',
    template: 'Mira, el niño {0} en el parque con su perro.',
    gaps: [
      { infinitive: 'jugar', correctTense: 'presente_continuo', correctForm: 'está jugando', pronoun: 'él', explanation: { en: 'Action happening right now (mira) → Presente Continuo', es: 'Acción en este momento (mira) → Presente Continuo', fr: 'Action en cours maintenant (mira) → Presente Continuo', de: 'Handlung, die gerade passiert (mira) → Presente Continuo' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-014',
    template: 'Mi hermana {0} tres idiomas: español, inglés y francés.',
    gaps: [
      { infinitive: 'hablar', correctTense: 'presente', correctForm: 'habla', pronoun: 'ella', explanation: { en: 'General ability/fact → Presente', es: 'Capacidad/hecho general → Presente', fr: 'Capacité/fait général → Presente', de: 'Allgemeine Fähigkeit/Tatsache → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-015',
    template: 'En este momento, nosotros {0} para el examen de historia.',
    gaps: [
      { infinitive: 'estudiar', correctTense: 'presente_continuo', correctForm: 'estamos estudiando', pronoun: 'nosotros', explanation: { en: 'Action in progress right now (en este momento) → Presente Continuo', es: 'Acción en curso ahora mismo (en este momento) → Presente Continuo', fr: 'Action en cours en ce moment (en este momento) → Presente Continuo', de: 'Handlung, die gerade stattfindet (en este momento) → Presente Continuo' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-016',
    template: 'El sol {0} por el este y {1} por el oeste.',
    gaps: [
      { infinitive: 'salir', correctTense: 'presente', correctForm: 'sale', pronoun: 'él', explanation: { en: 'Universal truth → Presente', es: 'Verdad universal → Presente', fr: 'Vérité universelle → Presente', de: 'Universelle Wahrheit → Presente' } },
      { infinitive: 'ponerse', correctTense: 'presente', correctForm: 'se pone', pronoun: 'él', explanation: { en: 'Universal truth → Presente', es: 'Verdad universal → Presente', fr: 'Vérité universelle → Presente', de: 'Universelle Wahrheit → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-017',
    template: '¿Por qué tú {0} tan rápido? No te entiendo.',
    gaps: [
      { infinitive: 'hablar', correctTense: 'presente_continuo', correctForm: 'estás hablando', pronoun: 'tú', explanation: { en: 'Temporary action happening now → Presente Continuo', es: 'Acción temporal que ocurre ahora → Presente Continuo', fr: 'Action temporaire en cours → Presente Continuo', de: 'Vorübergehende Handlung, die gerade passiert → Presente Continuo' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-018',
    template: 'Los españoles normalmente {0} entre las dos y las tres de la tarde.',
    gaps: [
      { infinitive: 'comer', correctTense: 'presente', correctForm: 'comen', pronoun: 'ellos', explanation: { en: 'General custom (normalmente) → Presente', es: 'Costumbre general (normalmente) → Presente', fr: 'Habitude générale (normalmente) → Presente', de: 'Allgemeine Gewohnheit (normalmente) → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-019',
    template: 'Últimamente, ella {0} mucho peso porque {1} muy sano.',
    gaps: [
      { infinitive: 'perder', correctTense: 'presente_continuo', correctForm: 'está perdiendo', pronoun: 'ella', explanation: { en: 'Ongoing trend (últimamente) → Presente Continuo', es: 'Tendencia en curso (últimamente) → Presente Continuo', fr: 'Tendance en cours (últimamente) → Presente Continuo', de: 'Laufender Trend (últimamente) → Presente Continuo' } },
      { infinitive: 'comer', correctTense: 'presente_continuo', correctForm: 'está comiendo', pronoun: 'ella', explanation: { en: 'Ongoing trend (últimamente) → Presente Continuo', es: 'Tendencia en curso (últimamente) → Presente Continuo', fr: 'Tendance en cours (últimamente) → Presente Continuo', de: 'Laufender Trend (últimamente) → Presente Continuo' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-020',
    template: 'Mi padre {0} como ingeniero en una empresa de tecnología.',
    gaps: [
      { infinitive: 'trabajar', correctTense: 'presente', correctForm: 'trabaja', pronoun: 'él', explanation: { en: 'Current occupation/state → Presente', es: 'Ocupación/estado actual → Presente', fr: 'Occupation/état actuel → Presente', de: 'Aktuelle Beschäftigung/Zustand → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-021',
    template: '¡Cuidado! El bebé {0} hacia la escalera.',
    gaps: [
      { infinitive: 'gatear', correctTense: 'presente_continuo', correctForm: 'está gateando', pronoun: 'él', explanation: { en: 'Action happening right now (¡cuidado!) → Presente Continuo', es: 'Acción que ocurre ahora mismo (¡cuidado!) → Presente Continuo', fr: 'Action en cours maintenant (¡cuidado!) → Presente Continuo', de: 'Handlung, die gerade passiert (¡cuidado!) → Presente Continuo' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-022',
    template: 'Nosotros {0} en un piso pequeño en el centro de Madrid.',
    gaps: [
      { infinitive: 'vivir', correctTense: 'presente', correctForm: 'vivimos', pronoun: 'nosotros', explanation: { en: 'Current state/situation → Presente', es: 'Estado/situación actual → Presente', fr: 'État/situation actuel → Presente', de: 'Aktueller Zustand/Situation → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-023',
    template: 'Ella siempre {0} la verdad, nunca {1}.',
    gaps: [
      { infinitive: 'decir', correctTense: 'presente', correctForm: 'dice', pronoun: 'ella', explanation: { en: 'Habitual behavior (siempre) → Presente', es: 'Comportamiento habitual (siempre) → Presente', fr: 'Comportement habituel (siempre) → Presente', de: 'Gewohnheitsmäßiges Verhalten (siempre) → Presente' } },
      { infinitive: 'mentir', correctTense: 'presente', correctForm: 'miente', pronoun: 'ella', explanation: { en: 'Habitual behavior (nunca) → Presente', es: 'Comportamiento habitual (nunca) → Presente', fr: 'Comportement habituel (nunca) → Presente', de: 'Gewohnheitsmäßiges Verhalten (nunca) → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-024',
    template: 'Ahora mismo, los obreros {0} la carretera.',
    gaps: [
      { infinitive: 'reparar', correctTense: 'presente_continuo', correctForm: 'están reparando', pronoun: 'ellos', explanation: { en: 'Action in progress right now (ahora mismo) → Presente Continuo', es: 'Acción en curso ahora mismo (ahora mismo) → Presente Continuo', fr: 'Action en cours en ce moment (ahora mismo) → Presente Continuo', de: 'Handlung, die gerade stattfindet (ahora mismo) → Presente Continuo' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-025',
    template: '¿Tú {0} dónde queda la biblioteca?',
    gaps: [
      { infinitive: 'saber', correctTense: 'presente', correctForm: 'sabes', pronoun: 'tú', explanation: { en: 'Asking about current knowledge → Presente', es: 'Pregunta sobre conocimiento actual → Presente', fr: 'Question sur la connaissance actuelle → Presente', de: 'Frage zum aktuellen Wissen → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-026',
    template: 'Los precios de la vivienda {0} cada año más.',
    gaps: [
      { infinitive: 'subir', correctTense: 'presente', correctForm: 'suben', pronoun: 'ellos', explanation: { en: 'Recurring trend → Presente', es: 'Tendencia recurrente → Presente', fr: 'Tendance récurrente → Presente', de: 'Wiederkehrender Trend → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-027',
    template: 'Mira, {0} mucho. Mejor nos quedamos en casa.',
    gaps: [
      { infinitive: 'llover', correctTense: 'presente_continuo', correctForm: 'está lloviendo', pronoun: 'ello', explanation: { en: 'Weather happening right now (mira) → Presente Continuo', es: 'Clima en este momento (mira) → Presente Continuo', fr: 'Météo en cours maintenant (mira) → Presente Continuo', de: 'Wetter, das gerade passiert (mira) → Presente Continuo' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-028',
    template: 'Yo no {0} carne, soy vegetariano.',
    gaps: [
      { infinitive: 'comer', correctTense: 'presente', correctForm: 'como', pronoun: 'yo', explanation: { en: 'Personal habit/lifestyle → Presente', es: 'Hábito personal/estilo de vida → Presente', fr: 'Habitude personnelle/mode de vie → Presente', de: 'Persönliche Gewohnheit/Lebensstil → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-029',
    template: 'Los vecinos {0} una fiesta y la música {1} muy alto.',
    gaps: [
      { infinitive: 'celebrar', correctTense: 'presente_continuo', correctForm: 'están celebrando', pronoun: 'ellos', explanation: { en: 'Action in progress now → Presente Continuo', es: 'Acción en curso ahora → Presente Continuo', fr: 'Action en cours maintenant → Presente Continuo', de: 'Handlung, die gerade stattfindet → Presente Continuo' } },
      { infinitive: 'sonar', correctTense: 'presente_continuo', correctForm: 'está sonando', pronoun: 'ella', explanation: { en: 'Action in progress now → Presente Continuo', es: 'Acción en curso ahora → Presente Continuo', fr: 'Action en cours maintenant → Presente Continuo', de: 'Handlung, die gerade stattfindet → Presente Continuo' } },
    ],
    category: 'present',
    language: 'es',
  },
  {
    id: 'es-present-030',
    template: 'El agua {0} a cien grados centígrados.',
    gaps: [
      { infinitive: 'hervir', correctTense: 'presente', correctForm: 'hierve', pronoun: 'ello', explanation: { en: 'Scientific fact → Presente', es: 'Hecho científico → Presente', fr: 'Fait scientifique → Presente', de: 'Wissenschaftliche Tatsache → Presente' } },
    ],
    category: 'present',
    language: 'es',
  },

  // ============================================================
  // EXPANDED: FUTURE (012–030)
  // ============================================================

  {
    id: 'es-future-012',
    template: 'El próximo verano, nosotros {0} a Grecia de vacaciones.',
    gaps: [
      { infinitive: 'ir', correctTense: 'futuro_simple', correctForm: 'iremos', pronoun: 'nosotros', explanation: { en: 'Planned future action → Futuro Simple', es: 'Acción futura planificada → Futuro Simple', fr: 'Action future planifiée → Futuro Simple', de: 'Geplante zukünftige Handlung → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-013',
    template: 'Para cuando llegues, yo ya {0} la cena.',
    gaps: [
      { infinitive: 'preparar', correctTense: 'futuro_perfecto', correctForm: 'habré preparado', pronoun: 'yo', explanation: { en: 'Action completed before a future moment (para cuando) → Futuro Perfecto', es: 'Acción completada antes de un momento futuro (para cuando) → Futuro Perfecto', fr: 'Action accomplie avant un moment futur (para cuando) → Futuro Perfecto', de: 'Handlung, die vor einem zukünftigen Zeitpunkt abgeschlossen sein wird (para cuando) → Futuro Perfecto' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-014',
    template: '¿Tú {0} a la fiesta de cumpleaños de Ana?',
    gaps: [
      { infinitive: 'venir', correctTense: 'futuro_simple', correctForm: 'vendrás', pronoun: 'tú', explanation: { en: 'Question about a future event → Futuro Simple', es: 'Pregunta sobre un evento futuro → Futuro Simple', fr: 'Question sur un événement futur → Futuro Simple', de: 'Frage über ein zukünftiges Ereignis → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-015',
    template: 'Dentro de cinco años, ella {0} la carrera y {1} trabajar.',
    gaps: [
      { infinitive: 'terminar', correctTense: 'futuro_perfecto', correctForm: 'habrá terminado', pronoun: 'ella', explanation: { en: 'Action completed by a future time (dentro de cinco años) → Futuro Perfecto', es: 'Acción completada en un futuro (dentro de cinco años) → Futuro Perfecto', fr: 'Action accomplie d\'ici un moment futur (dentro de cinco años) → Futuro Perfecto', de: 'Handlung, die bis zu einem zukünftigen Zeitpunkt abgeschlossen sein wird → Futuro Perfecto' } },
      { infinitive: 'empezar', correctTense: 'futuro_simple', correctForm: 'empezará', pronoun: 'ella', explanation: { en: 'Future action → Futuro Simple', es: 'Acción futura → Futuro Simple', fr: 'Action future → Futuro Simple', de: 'Zukünftige Handlung → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-016',
    template: 'Mañana {0} sol y las temperaturas {1} a treinta grados.',
    gaps: [
      { infinitive: 'hacer', correctTense: 'futuro_simple', correctForm: 'hará', pronoun: 'ello', explanation: { en: 'Weather forecast → Futuro Simple', es: 'Pronóstico del tiempo → Futuro Simple', fr: 'Prévision météo → Futuro Simple', de: 'Wettervorhersage → Futuro Simple' } },
      { infinitive: 'llegar', correctTense: 'futuro_simple', correctForm: 'llegarán', pronoun: 'ellas', explanation: { en: 'Weather prediction → Futuro Simple', es: 'Predicción meteorológica → Futuro Simple', fr: 'Prédiction météo → Futuro Simple', de: 'Wettervorhersage → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-017',
    template: '¿Quién {0} la respuesta a esta pregunta?',
    gaps: [
      { infinitive: 'saber', correctTense: 'futuro_simple', correctForm: 'sabrá', pronoun: 'él', explanation: { en: 'Conjecture/speculation about the present → Futuro Simple', es: 'Conjetura/especulación sobre el presente → Futuro Simple', fr: 'Conjecture/spéculation sur le présent → Futuro Simple', de: 'Vermutung/Spekulation über die Gegenwart → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-018',
    template: 'Para el viernes, los estudiantes ya {0} todos los ejercicios.',
    gaps: [
      { infinitive: 'entregar', correctTense: 'futuro_perfecto', correctForm: 'habrán entregado', pronoun: 'ellos', explanation: { en: 'Action completed before Friday → Futuro Perfecto', es: 'Acción completada antes del viernes → Futuro Perfecto', fr: 'Action accomplie avant vendredi → Futuro Perfecto', de: 'Handlung vor Freitag abgeschlossen → Futuro Perfecto' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-019',
    template: 'El mes que viene, mi hermano {0} dieciocho años.',
    gaps: [
      { infinitive: 'cumplir', correctTense: 'futuro_simple', correctForm: 'cumplirá', pronoun: 'él', explanation: { en: 'Future event next month → Futuro Simple', es: 'Evento futuro el mes que viene → Futuro Simple', fr: 'Événement futur le mois prochain → Futuro Simple', de: 'Zukünftiges Ereignis nächsten Monat → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-020',
    template: 'Cuando termine este curso, yo {0} hablar español con fluidez.',
    gaps: [
      { infinitive: 'poder', correctTense: 'futuro_simple', correctForm: 'podré', pronoun: 'yo', explanation: { en: 'Future result after a condition → Futuro Simple', es: 'Resultado futuro tras una condición → Futuro Simple', fr: 'Résultat futur après une condition → Futuro Simple', de: 'Zukünftiges Ergebnis nach einer Bedingung → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-021',
    template: 'A las diez de la noche, el concierto ya {0}.',
    gaps: [
      { infinitive: 'terminar', correctTense: 'futuro_perfecto', correctForm: 'habrá terminado', pronoun: 'él', explanation: { en: 'Action completed by a specific future time → Futuro Perfecto', es: 'Acción completada para una hora futura específica → Futuro Perfecto', fr: 'Action accomplie à une heure future spécifique → Futuro Perfecto', de: 'Handlung, die bis zu einem bestimmten zukünftigen Zeitpunkt abgeschlossen sein wird → Futuro Perfecto' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-022',
    template: 'Los científicos {0} una vacuna contra esa enfermedad en pocos años.',
    gaps: [
      { infinitive: 'desarrollar', correctTense: 'futuro_simple', correctForm: 'desarrollarán', pronoun: 'ellos', explanation: { en: 'Prediction about the future → Futuro Simple', es: 'Predicción sobre el futuro → Futuro Simple', fr: 'Prédiction sur le futur → Futuro Simple', de: 'Vorhersage über die Zukunft → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-023',
    template: '{0} unas tres horas en coche desde aquí hasta Barcelona.',
    gaps: [
      { infinitive: 'ser', correctTense: 'futuro_simple', correctForm: 'serán', pronoun: 'ellas', explanation: { en: 'Conjecture/approximation → Futuro Simple', es: 'Conjetura/aproximación → Futuro Simple', fr: 'Conjecture/approximation → Futuro Simple', de: 'Vermutung/Annäherung → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-024',
    template: 'Nosotros {0} la casa antes de que lleguen los invitados.',
    gaps: [
      { infinitive: 'decorar', correctTense: 'futuro_perfecto', correctForm: 'habremos decorado', pronoun: 'nosotros', explanation: { en: 'Action completed before guests arrive → Futuro Perfecto', es: 'Acción completada antes de que lleguen los invitados → Futuro Perfecto', fr: 'Action accomplie avant l\'arrivée des invités → Futuro Perfecto', de: 'Handlung vor dem Eintreffen der Gäste abgeschlossen → Futuro Perfecto' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-025',
    template: 'Si apruebo el examen, mis padres me {0} un viaje.',
    gaps: [
      { infinitive: 'regalar', correctTense: 'futuro_simple', correctForm: 'regalarán', pronoun: 'ellos', explanation: { en: 'Future promise/result of a condition → Futuro Simple', es: 'Promesa futura/resultado de una condición → Futuro Simple', fr: 'Promesse future/résultat d\'une condition → Futuro Simple', de: 'Zukünftiges Versprechen/Ergebnis einer Bedingung → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-026',
    template: 'El avión {0} a las nueve en punto de la mañana.',
    gaps: [
      { infinitive: 'despegar', correctTense: 'futuro_simple', correctForm: 'despegará', pronoun: 'él', explanation: { en: 'Scheduled future event → Futuro Simple', es: 'Evento futuro programado → Futuro Simple', fr: 'Événement futur programmé → Futuro Simple', de: 'Geplantes zukünftiges Ereignis → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-027',
    template: 'Para fin de mes, tú ya {0} bastante dinero para el viaje.',
    gaps: [
      { infinitive: 'ahorrar', correctTense: 'futuro_perfecto', correctForm: 'habrás ahorrado', pronoun: 'tú', explanation: { en: 'Action completed by end of month → Futuro Perfecto', es: 'Acción completada para fin de mes → Futuro Perfecto', fr: 'Action accomplie d\'ici la fin du mois → Futuro Perfecto', de: 'Handlung bis Monatsende abgeschlossen → Futuro Perfecto' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-028',
    template: '¿Cuánto {0} ese coche? {1} muy caro.',
    gaps: [
      { infinitive: 'costar', correctTense: 'futuro_simple', correctForm: 'costará', pronoun: 'él', explanation: { en: 'Conjecture about price → Futuro Simple', es: 'Conjetura sobre el precio → Futuro Simple', fr: 'Conjecture sur le prix → Futuro Simple', de: 'Vermutung über den Preis → Futuro Simple' } },
      { infinitive: 'ser', correctTense: 'futuro_simple', correctForm: 'será', pronoun: 'él', explanation: { en: 'Speculation → Futuro Simple', es: 'Especulación → Futuro Simple', fr: 'Spéculation → Futuro Simple', de: 'Spekulation → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-029',
    template: 'Con este ritmo, ellos {0} el maratón en menos de cuatro horas.',
    gaps: [
      { infinitive: 'completar', correctTense: 'futuro_simple', correctForm: 'completarán', pronoun: 'ellos', explanation: { en: 'Future prediction based on current evidence → Futuro Simple', es: 'Predicción futura basada en evidencia actual → Futuro Simple', fr: 'Prédiction future basée sur une preuve actuelle → Futuro Simple', de: 'Zukunftsvorhersage basierend auf aktueller Evidenz → Futuro Simple' } },
    ],
    category: 'future',
    language: 'es',
  },
  {
    id: 'es-future-030',
    template: 'Cuando volvamos del cine, los niños ya {0}.',
    gaps: [
      { infinitive: 'dormirse', correctTense: 'futuro_perfecto', correctForm: 'se habrán dormido', pronoun: 'ellos', explanation: { en: 'Action completed before we return → Futuro Perfecto', es: 'Acción completada antes de nuestro regreso → Futuro Perfecto', fr: 'Action accomplie avant notre retour → Futuro Perfecto', de: 'Handlung vor unserer Rückkehr abgeschlossen → Futuro Perfecto' } },
    ],
    category: 'future',
    language: 'es',
  },

  // ============================================================
  // EXPANDED: SUBJUNCTIVE (012–030)
  // ============================================================

  {
    id: 'es-subjunctive-012',
    template: 'No es seguro que ellos {0} a tiempo.',
    gaps: [
      { infinitive: 'llegar', correctTense: 'subjuntivo_presente', correctForm: 'lleguen', pronoun: 'ellos', explanation: { en: 'Uncertainty (no es seguro que) → Subjuntivo Presente', es: 'Incertidumbre (no es seguro que) → Subjuntivo Presente', fr: 'Incertitude (no es seguro que) → Subjuntivo Presente', de: 'Unsicherheit (no es seguro que) → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-013',
    template: 'Si yo {0} rico, {1} por todo el mundo.',
    gaps: [
      { infinitive: 'ser', correctTense: 'subjuntivo_imperfecto', correctForm: 'fuera', pronoun: 'yo', explanation: { en: 'Hypothetical condition (si + imperfect subjunctive) → Subjuntivo Imperfecto', es: 'Condición hipotética (si + imperfecto de subjuntivo) → Subjuntivo Imperfecto', fr: 'Condition hypothétique (si + subjonctif imparfait) → Subjuntivo Imperfecto', de: 'Hypothetische Bedingung (si + Imperfekt Konjunktiv) → Subjuntivo Imperfecto' } },
      { infinitive: 'viajar', correctTense: 'condicional_simple', correctForm: 'viajaría', pronoun: 'yo', explanation: { en: 'Result of hypothetical condition → Condicional Simple', es: 'Resultado de condición hipotética → Condicional Simple', fr: 'Résultat d\'une condition hypothétique → Condicional Simple', de: 'Ergebnis einer hypothetischen Bedingung → Condicional Simple' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-014',
    template: 'Es posible que mañana {0} nieve en la montaña.',
    gaps: [
      { infinitive: 'caer', correctTense: 'subjuntivo_presente', correctForm: 'caiga', pronoun: 'ello', explanation: { en: 'Possibility (es posible que) → Subjuntivo Presente', es: 'Posibilidad (es posible que) → Subjuntivo Presente', fr: 'Possibilité (es posible que) → Subjuntivo Presente', de: 'Möglichkeit (es posible que) → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-015',
    template: 'Me molesta que la gente no {0} las reglas.',
    gaps: [
      { infinitive: 'respetar', correctTense: 'subjuntivo_presente', correctForm: 'respete', pronoun: 'ella', explanation: { en: 'Emotion about others\' behavior (me molesta que) → Subjuntivo Presente', es: 'Emoción sobre el comportamiento ajeno (me molesta que) → Subjuntivo Presente', fr: 'Émotion à propos du comportement d\'autrui (me molesta que) → Subjuntivo Presente', de: 'Emotion über das Verhalten anderer (me molesta que) → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-016',
    template: 'Si hubieras estudiado más, {0} el examen.',
    gaps: [
      { infinitive: 'aprobar', correctTense: 'condicional_perfecto', correctForm: 'habrías aprobado', pronoun: 'tú', explanation: { en: 'Unrealized past result (si hubieras + conditional perfect) → Condicional Perfecto', es: 'Resultado pasado no realizado (si hubieras + condicional compuesto) → Condicional Perfecto', fr: 'Résultat passé non réalisé (si hubieras + conditionnel passé) → Condicional Perfecto', de: 'Nicht verwirklichtes vergangenes Ergebnis (si hubieras + Konditional Perfekt) → Condicional Perfecto' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-017',
    template: 'Ojalá {0} antes de que empiece el concierto.',
    gaps: [
      { infinitive: 'llegar', correctTense: 'subjuntivo_presente', correctForm: 'lleguemos', pronoun: 'nosotros', explanation: { en: 'Realizable wish (ojalá + present subjunctive) → Subjuntivo Presente', es: 'Deseo realizable (ojalá + subjuntivo presente) → Subjuntivo Presente', fr: 'Souhait réalisable (ojalá + subjonctif présent) → Subjuntivo Presente', de: 'Erfüllbarer Wunsch (ojalá + Präsens Konjunktiv) → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-018',
    template: 'El médico recomendó que ella {0} más agua y {1} menos sal.',
    gaps: [
      { infinitive: 'beber', correctTense: 'subjuntivo_imperfecto', correctForm: 'bebiera', pronoun: 'ella', explanation: { en: 'Past recommendation (recomendó que) → Subjuntivo Imperfecto', es: 'Recomendación pasada (recomendó que) → Subjuntivo Imperfecto', fr: 'Recommandation passée (recomendó que) → Subjuntivo Imperfecto', de: 'Vergangene Empfehlung (recomendó que) → Subjuntivo Imperfecto' } },
      { infinitive: 'consumir', correctTense: 'subjuntivo_imperfecto', correctForm: 'consumiera', pronoun: 'ella', explanation: { en: 'Past recommendation (recomendó que) → Subjuntivo Imperfecto', es: 'Recomendación pasada (recomendó que) → Subjuntivo Imperfecto', fr: 'Recommandation passée (recomendó que) → Subjuntivo Imperfecto', de: 'Vergangene Empfehlung (recomendó que) → Subjuntivo Imperfecto' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-019',
    template: 'No creo que él {0} la verdad sobre lo que pasó.',
    gaps: [
      { infinitive: 'decir', correctTense: 'subjuntivo_perfecto', correctForm: 'haya dicho', pronoun: 'él', explanation: { en: 'Doubt about a completed action (no creo que + perfect subjunctive) → Subjuntivo Perfecto', es: 'Duda sobre una acción completada (no creo que + subjuntivo perfecto) → Subjuntivo Perfecto', fr: 'Doute sur une action accomplie (no creo que + subjonctif passé) → Subjuntivo Perfecto', de: 'Zweifel an einer abgeschlossenen Handlung (no creo que + Perfekt Konjunktiv) → Subjuntivo Perfecto' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-020',
    template: 'Es necesario que todos {0} sus pasaportes antes del viaje.',
    gaps: [
      { infinitive: 'renovar', correctTense: 'subjuntivo_presente', correctForm: 'renueven', pronoun: 'ellos', explanation: { en: 'Necessity (es necesario que) → Subjuntivo Presente', es: 'Necesidad (es necesario que) → Subjuntivo Presente', fr: 'Nécessité (es necesario que) → Subjuntivo Presente', de: 'Notwendigkeit (es necesario que) → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-021',
    template: 'Si ellos {0} más atención, no habrían cometido ese error.',
    gaps: [
      { infinitive: 'prestar', correctTense: 'subjuntivo_pluscuamperfecto', correctForm: 'hubieran prestado', pronoun: 'ellos', explanation: { en: 'Unrealized past condition (si + pluperfect subjunctive) → Subjuntivo Pluscuamperfecto', es: 'Condición pasada no realizada (si + pluscuamperfecto de subjuntivo) → Subjuntivo Pluscuamperfecto', fr: 'Condition passée non réalisée (si + plus-que-parfait du subjonctif) → Subjuntivo Pluscuamperfecto', de: 'Nicht verwirklichte vergangene Bedingung (si + Plusquamperfekt Konjunktiv) → Subjuntivo Pluscuamperfecto' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-022',
    template: 'Busco una casa que {0} jardín y que {1} cerca del centro.',
    gaps: [
      { infinitive: 'tener', correctTense: 'subjuntivo_presente', correctForm: 'tenga', pronoun: 'ella', explanation: { en: 'Indefinite/unknown antecedent (busco una casa que) → Subjuntivo Presente', es: 'Antecedente indefinido/desconocido (busco una casa que) → Subjuntivo Presente', fr: 'Antécédent indéfini/inconnu (busco una casa que) → Subjuntivo Presente', de: 'Unbestimmter/unbekannter Bezug (busco una casa que) → Subjuntivo Presente' } },
      { infinitive: 'estar', correctTense: 'subjuntivo_presente', correctForm: 'esté', pronoun: 'ella', explanation: { en: 'Indefinite/unknown antecedent → Subjuntivo Presente', es: 'Antecedente indefinido/desconocido → Subjuntivo Presente', fr: 'Antécédent indéfini/inconnu → Subjuntivo Presente', de: 'Unbestimmter/unbekannter Bezug → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-023',
    template: 'Aunque {0} mucho, iré a trabajar mañana.',
    gaps: [
      { infinitive: 'llover', correctTense: 'subjuntivo_presente', correctForm: 'llueva', pronoun: 'ello', explanation: { en: 'Concessive clause with uncertainty (aunque + subjunctive) → Subjuntivo Presente', es: 'Cláusula concesiva con incertidumbre (aunque + subjuntivo) → Subjuntivo Presente', fr: 'Clause concessive avec incertitude (aunque + subjonctif) → Subjuntivo Presente', de: 'Konzessivsatz mit Unsicherheit (aunque + Konjunktiv) → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-024',
    template: 'Lamento que tú no {0} venir a la boda.',
    gaps: [
      { infinitive: 'poder', correctTense: 'subjuntivo_presente', correctForm: 'puedas', pronoun: 'tú', explanation: { en: 'Regret about someone else\'s situation (lamento que) → Subjuntivo Presente', es: 'Lamento sobre la situación de otro (lamento que) → Subjuntivo Presente', fr: 'Regret à propos de la situation d\'autrui (lamento que) → Subjuntivo Presente', de: 'Bedauern über die Situation eines anderen (lamento que) → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-025',
    template: 'Si yo {0} en tu lugar, no habría aceptado esa oferta.',
    gaps: [
      { infinitive: 'estar', correctTense: 'subjuntivo_pluscuamperfecto', correctForm: 'hubiera estado', pronoun: 'yo', explanation: { en: 'Unrealized past condition (si + pluperfect subjunctive) → Subjuntivo Pluscuamperfecto', es: 'Condición pasada no realizada (si + pluscuamperfecto de subjuntivo) → Subjuntivo Pluscuamperfecto', fr: 'Condition passée non réalisée (si + plus-que-parfait du subjonctif) → Subjuntivo Pluscuamperfecto', de: 'Nicht verwirklichte vergangene Bedingung (si + Plusquamperfekt Konjunktiv) → Subjuntivo Pluscuamperfecto' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-026',
    template: 'Es probable que ellos ya {0} del viaje.',
    gaps: [
      { infinitive: 'volver', correctTense: 'subjuntivo_perfecto', correctForm: 'hayan vuelto', pronoun: 'ellos', explanation: { en: 'Probability about a completed action (es probable que + perfect subjunctive) → Subjuntivo Perfecto', es: 'Probabilidad sobre una acción completada (es probable que + subjuntivo perfecto) → Subjuntivo Perfecto', fr: 'Probabilité sur une action accomplie (es probable que + subjonctif passé) → Subjuntivo Perfecto', de: 'Wahrscheinlichkeit über eine abgeschlossene Handlung (es probable que + Perfekt Konjunktiv) → Subjuntivo Perfecto' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-027',
    template: 'Necesitamos a alguien que {0} alemán y {1} experiencia.',
    gaps: [
      { infinitive: 'hablar', correctTense: 'subjuntivo_presente', correctForm: 'hable', pronoun: 'él', explanation: { en: 'Indefinite/unknown person (alguien que) → Subjuntivo Presente', es: 'Persona indefinida/desconocida (alguien que) → Subjuntivo Presente', fr: 'Personne indéfinie/inconnue (alguien que) → Subjuntivo Presente', de: 'Unbestimmte/unbekannte Person (alguien que) → Subjuntivo Presente' } },
      { infinitive: 'tener', correctTense: 'subjuntivo_presente', correctForm: 'tenga', pronoun: 'él', explanation: { en: 'Indefinite/unknown person → Subjuntivo Presente', es: 'Persona indefinida/desconocida → Subjuntivo Presente', fr: 'Personne indéfinie/inconnue → Subjuntivo Presente', de: 'Unbestimmte/unbekannte Person → Subjuntivo Presente' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-028',
    template: 'Mis padres no querían que yo {0} de casa tan joven.',
    gaps: [
      { infinitive: 'irse', correctTense: 'subjuntivo_imperfecto', correctForm: 'me fuera', pronoun: 'yo', explanation: { en: 'Past wish about someone else (no querían que) → Subjuntivo Imperfecto', es: 'Deseo pasado sobre otra persona (no querían que) → Subjuntivo Imperfecto', fr: 'Souhait passé concernant quelqu\'un d\'autre (no querían que) → Subjuntivo Imperfecto', de: 'Vergangener Wunsch über eine andere Person (no querían que) → Subjuntivo Imperfecto' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-029',
    template: 'Dudo que ella {0} la noticia antes que nosotros.',
    gaps: [
      { infinitive: 'recibir', correctTense: 'subjuntivo_perfecto', correctForm: 'haya recibido', pronoun: 'ella', explanation: { en: 'Doubt about a completed action (dudo que + perfect subjunctive) → Subjuntivo Perfecto', es: 'Duda sobre una acción completada (dudo que + subjuntivo perfecto) → Subjuntivo Perfecto', fr: 'Doute sur une action accomplie (dudo que + subjonctif passé) → Subjuntivo Perfecto', de: 'Zweifel an einer abgeschlossenen Handlung (dudo que + Perfekt Konjunktiv) → Subjuntivo Perfecto' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },
  {
    id: 'es-subjunctive-030',
    template: 'Si nosotros {0} la oportunidad, habríamos ido a vivir al extranjero.',
    gaps: [
      { infinitive: 'tener', correctTense: 'subjuntivo_pluscuamperfecto', correctForm: 'hubiéramos tenido', pronoun: 'nosotros', explanation: { en: 'Unrealized past condition (si + pluperfect subjunctive) → Subjuntivo Pluscuamperfecto', es: 'Condición pasada no realizada (si + pluscuamperfecto de subjuntivo) → Subjuntivo Pluscuamperfecto', fr: 'Condition passée non réalisée (si + plus-que-parfait du subjonctif) → Subjuntivo Pluscuamperfecto', de: 'Nicht verwirklichte vergangene Bedingung (si + Plusquamperfekt Konjunktiv) → Subjuntivo Pluscuamperfecto' } },
    ],
    category: 'subjunctive',
    language: 'es',
  },

  // ============================================================
  // EXPANDED: CONDITIONAL (012–030)
  // ============================================================

  {
    id: 'es-conditional-012',
    template: 'Yo {0} encantado de ayudarte con la mudanza.',
    gaps: [
      { infinitive: 'estar', correctTense: 'condicional_simple', correctForm: 'estaría', pronoun: 'yo', explanation: { en: 'Polite expression of willingness → Condicional Simple', es: 'Expresión cortés de disposición → Condicional Simple', fr: 'Expression polie de volonté → Condicional Simple', de: 'Höflicher Ausdruck der Bereitschaft → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-013',
    template: 'Si tuviera más tiempo libre, {0} a clases de guitarra.',
    gaps: [
      { infinitive: 'ir', correctTense: 'condicional_simple', correctForm: 'iría', pronoun: 'yo', explanation: { en: 'Hypothetical result (si tuviera → would) → Condicional Simple', es: 'Resultado hipotético (si tuviera → haría) → Condicional Simple', fr: 'Résultat hypothétique (si tuviera → conditionnel) → Condicional Simple', de: 'Hypothetisches Ergebnis (si tuviera → würde) → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-014',
    template: 'Si hubiéramos salido antes, no {0} el tren.',
    gaps: [
      { infinitive: 'perder', correctTense: 'condicional_perfecto', correctForm: 'habríamos perdido', pronoun: 'nosotros', explanation: { en: 'Unrealized past result (si hubiéramos + would have) → Condicional Perfecto', es: 'Resultado pasado no realizado (si hubiéramos + condicional compuesto) → Condicional Perfecto', fr: 'Résultat passé non réalisé (si hubiéramos + conditionnel passé) → Condicional Perfecto', de: 'Nicht verwirklichtes vergangenes Ergebnis (si hubiéramos + Konditional Perfekt) → Condicional Perfecto' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-015',
    template: '¿{0} usted cerrar la ventana, por favor?',
    gaps: [
      { infinitive: 'poder', correctTense: 'condicional_simple', correctForm: 'podría', pronoun: 'usted', explanation: { en: 'Polite request → Condicional Simple', es: 'Petición cortés → Condicional Simple', fr: 'Demande polie → Condicional Simple', de: 'Höfliche Bitte → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-016',
    template: 'Si no hubiera llovido tanto, el partido no {0}.',
    gaps: [
      { infinitive: 'cancelarse', correctTense: 'condicional_perfecto', correctForm: 'se habría cancelado', pronoun: 'él', explanation: { en: 'Unrealized past result → Condicional Perfecto', es: 'Resultado pasado no realizado → Condicional Perfecto', fr: 'Résultat passé non réalisé → Condicional Perfecto', de: 'Nicht verwirklichtes vergangenes Ergebnis → Condicional Perfecto' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-017',
    template: 'En tu lugar, yo {0} la oferta sin pensarlo.',
    gaps: [
      { infinitive: 'aceptar', correctTense: 'condicional_simple', correctForm: 'aceptaría', pronoun: 'yo', explanation: { en: 'Hypothetical advice (en tu lugar) → Condicional Simple', es: 'Consejo hipotético (en tu lugar) → Condicional Simple', fr: 'Conseil hypothétique (en tu lugar) → Condicional Simple', de: 'Hypothetischer Ratschlag (en tu lugar) → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-018',
    template: 'Mis amigos {0} a la playa, pero {1} que trabajar.',
    gaps: [
      { infinitive: 'ir', correctTense: 'condicional_simple', correctForm: 'irían', pronoun: 'ellos', explanation: { en: 'Desire limited by circumstance → Condicional Simple', es: 'Deseo limitado por circunstancia → Condicional Simple', fr: 'Désir limité par une circonstance → Condicional Simple', de: 'Durch Umstände begrenzter Wunsch → Condicional Simple' } },
      { infinitive: 'tener', correctTense: 'condicional_simple', correctForm: 'tendrían', pronoun: 'ellos', explanation: { en: 'Obligation in hypothetical context → Condicional Simple', es: 'Obligación en contexto hipotético → Condicional Simple', fr: 'Obligation en contexte hypothétique → Condicional Simple', de: 'Verpflichtung in hypothetischem Kontext → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-019',
    template: 'Si hubiera sabido la verdad, nunca {0} en ese negocio.',
    gaps: [
      { infinitive: 'invertir', correctTense: 'condicional_perfecto', correctForm: 'habría invertido', pronoun: 'yo', explanation: { en: 'Unrealized past result (si hubiera sabido) → Condicional Perfecto', es: 'Resultado pasado no realizado (si hubiera sabido) → Condicional Perfecto', fr: 'Résultat passé non réalisé (si hubiera sabido) → Condicional Perfecto', de: 'Nicht verwirklichtes vergangenes Ergebnis (si hubiera sabido) → Condicional Perfecto' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-020',
    template: 'Si viviera en el campo, {0} un huerto y {1} mis propias verduras.',
    gaps: [
      { infinitive: 'tener', correctTense: 'condicional_simple', correctForm: 'tendría', pronoun: 'yo', explanation: { en: 'Hypothetical result (si viviera) → Condicional Simple', es: 'Resultado hipotético (si viviera) → Condicional Simple', fr: 'Résultat hypothétique (si viviera) → Condicional Simple', de: 'Hypothetisches Ergebnis (si viviera) → Condicional Simple' } },
      { infinitive: 'cultivar', correctTense: 'condicional_simple', correctForm: 'cultivaría', pronoun: 'yo', explanation: { en: 'Hypothetical result (si viviera) → Condicional Simple', es: 'Resultado hipotético (si viviera) → Condicional Simple', fr: 'Résultat hypothétique (si viviera) → Condicional Simple', de: 'Hypothetisches Ergebnis (si viviera) → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-021',
    template: '¿Te {0} un café o preferirías un té?',
    gaps: [
      { infinitive: 'gustar', correctTense: 'condicional_simple', correctForm: 'gustaría', pronoun: 'ello', explanation: { en: 'Polite question/offer → Condicional Simple', es: 'Pregunta/ofrecimiento cortés → Condicional Simple', fr: 'Question/offre polie → Condicional Simple', de: 'Höfliche Frage/Angebot → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-022',
    template: 'Si no hubieras gritado, el perro no {0} asustado.',
    gaps: [
      { infinitive: 'haberse', correctTense: 'condicional_perfecto', correctForm: 'se habría', pronoun: 'él', explanation: { en: 'Unrealized past result → Condicional Perfecto', es: 'Resultado pasado no realizado → Condicional Perfecto', fr: 'Résultat passé non réalisé → Condicional Perfecto', de: 'Nicht verwirklichtes vergangenes Ergebnis → Condicional Perfecto' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-023',
    template: 'Según el periódico, el presidente {0} la nueva ley mañana.',
    gaps: [
      { infinitive: 'anunciar', correctTense: 'condicional_simple', correctForm: 'anunciaría', pronoun: 'él', explanation: { en: 'Reported/rumored future action (según) → Condicional Simple', es: 'Acción futura reportada/rumoreada (según) → Condicional Simple', fr: 'Action future rapportée/rumeur (según) → Condicional Simple', de: 'Berichtete/gemunkelte zukünftige Handlung (según) → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-024',
    template: 'Yo nunca {0} a nadie, sin importar las circunstancias.',
    gaps: [
      { infinitive: 'traicionar', correctTense: 'condicional_simple', correctForm: 'traicionaría', pronoun: 'yo', explanation: { en: 'Hypothetical statement about character → Condicional Simple', es: 'Declaración hipotética sobre carácter → Condicional Simple', fr: 'Déclaration hypothétique sur le caractère → Condicional Simple', de: 'Hypothetische Aussage über den Charakter → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-025',
    template: 'Si hubieras llegado cinco minutos antes, {0} a la profesora.',
    gaps: [
      { infinitive: 'conocer', correctTense: 'condicional_perfecto', correctForm: 'habrías conocido', pronoun: 'tú', explanation: { en: 'Unrealized past opportunity → Condicional Perfecto', es: 'Oportunidad pasada no realizada → Condicional Perfecto', fr: 'Opportunité passée non réalisée → Condicional Perfecto', de: 'Nicht verwirklichte vergangene Gelegenheit → Condicional Perfecto' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-026',
    template: 'Si fuera más joven, {0} a escalar el Everest.',
    gaps: [
      { infinitive: 'atreverse', correctTense: 'condicional_simple', correctForm: 'me atrevería', pronoun: 'yo', explanation: { en: 'Hypothetical result (si fuera) → Condicional Simple', es: 'Resultado hipotético (si fuera) → Condicional Simple', fr: 'Résultat hypothétique (si fuera) → Condicional Simple', de: 'Hypothetisches Ergebnis (si fuera) → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-027',
    template: '¿Usted me {0} indicar cómo llegar al museo?',
    gaps: [
      { infinitive: 'poder', correctTense: 'condicional_simple', correctForm: 'podría', pronoun: 'usted', explanation: { en: 'Polite request for directions → Condicional Simple', es: 'Petición cortés de indicaciones → Condicional Simple', fr: 'Demande polie d\'indications → Condicional Simple', de: 'Höfliche Bitte um Wegbeschreibung → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-028',
    template: 'Si no hubiera existido internet, la comunicación {0} mucho más lenta.',
    gaps: [
      { infinitive: 'ser', correctTense: 'condicional_perfecto', correctForm: 'habría sido', pronoun: 'ella', explanation: { en: 'Hypothetical past state without a condition → Condicional Perfecto', es: 'Estado hipotético pasado sin una condición → Condicional Perfecto', fr: 'État hypothétique passé sans une condition → Condicional Perfecto', de: 'Hypothetischer vergangener Zustand ohne eine Bedingung → Condicional Perfecto' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-029',
    template: 'Ella dijo que {0} a las ocho, pero todavía no ha llegado.',
    gaps: [
      { infinitive: 'venir', correctTense: 'condicional_simple', correctForm: 'vendría', pronoun: 'ella', explanation: { en: 'Reported speech / future in the past (dijo que) → Condicional Simple', es: 'Estilo indirecto / futuro en el pasado (dijo que) → Condicional Simple', fr: 'Discours indirect / futur dans le passé (dijo que) → Condicional Simple', de: 'Indirekte Rede / Zukunft in der Vergangenheit (dijo que) → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
  {
    id: 'es-conditional-030',
    template: 'Si hubiera ahorrado más, ahora {0} comprarme un piso.',
    gaps: [
      { infinitive: 'poder', correctTense: 'condicional_simple', correctForm: 'podría', pronoun: 'yo', explanation: { en: 'Mixed conditional: past condition with present result → Condicional Simple', es: 'Condicional mixto: condición pasada con resultado presente → Condicional Simple', fr: 'Conditionnel mixte : condition passée avec résultat présent → Condicional Simple', de: 'Gemischter Konditional: vergangene Bedingung mit gegenwärtigem Ergebnis → Condicional Simple' } },
    ],
    category: 'conditional',
    language: 'es',
  },
];
