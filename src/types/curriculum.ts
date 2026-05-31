import { UILanguage, PracticeLanguage, Tense } from './verb';

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type GrammarTopicType =
  | 'conjugation'
  // Spanish
  | 'ser_estar'
  | 'por_para'
  | 'pronombres'
  | 'articulos'
  | 'subjuntivo_triggers'
  | 'comparaciones'
  | 'preposiciones'
  | 'gerundio_infinitivo'
  | 'indefinido_imperfecto'
  | 'subjuntivo_indicativo'
  | 'perifrasis'
  | 'usos_de_se'
  | 'condicionales_mixtas'
  | 'estilo_indirecto'
  | 'registro'
  | 'gustar_verbos'
  | 'conectores_es'
  | 'pasiva_es'
  | 'relativos_es'
  | 'modales_es'
  | 'cohortativo_es'
  | 'hay_existencial_es'
  | 'hace_tiempo_es'
  | 'llevar_desde_es'
  | 'cambios_estado_es'
  | 'causativo_es'
  | 'participio_concordancia_es'
  // French
  | 'etre_avoir'
  | 'articles_fr'
  | 'pronoms_y_en'
  | 'pronoms_cod_coi'
  | 'comparaisons'
  | 'subjonctif_declencheurs'
  | 'subjonctif_indicatif_fr'
  | 'passe_compose_imparfait'
  | 'gerondif_infinitif'
  | 'prepositions_fr'
  | 'discours_indirect'
  | 'registre_formel'
  | 'concordance_temps'
  | 'partitifs'
  | 'pronoms_relatifs_fr'
  | 'passif_fr'
  | 'conditionnels_fr'
  | 'modaux_fr'
  | 'connecteurs_fr'
  | 'il_y_a_fr'
  | 'negation_fr'
  | 'depuis_fr'
  | 'manquer_fr'
  | 'imperatif_nous_fr'
  | 'causatif_fr'
  | 'accord_participe_fr'
  // German
  | 'sein_haben'
  | 'artikel_de'
  | 'dativ_akkusativ'
  | 'trennbare_verben'
  | 'praeteritum_perfekt'
  | 'konjunktiv_triggers'
  | 'relativsaetze'
  | 'passiv'
  | 'praepositionen_de'
  | 'indirekte_rede'
  | 'nominalisierung'
  | 'konjunktionen'
  | 'nicht_kein'
  | 'adjektivdeklination'
  | 'komparativ_superlativ'
  | 'infinitivkonstruktionen'
  | 'konditional_typen'
  | 'modalverben_de'
  // English
  | 'articles_en'
  | 'present_simple_continuous'
  | 'past_simple_continuous'
  | 'present_perfect_past'
  | 'countable_uncountable'
  | 'comparatives_en'
  | 'prepositions_en'
  | 'going_to_will'
  | 'conditionals_en'
  | 'modal_verbs_en'
  | 'passive_en'
  | 'relative_clauses_en'
  | 'gerund_infinitive_en'
  | 'reported_speech_en'
  | 'phrasal_verbs'
  | 'word_order_en'
  | 'formal_register_en'
  | 'used_to_en'
  | 'causative_en'
  | 'connectors_en'
  | 'there_is_en'
  | 'ago_for_since_en'
  | 'present_perfect_duration_en';

export type LessonExerciseType =
  | 'conjugation'
  | 'fill_blank'
  | 'speed_drill'
  | 'minimal_pairs'
  | 'choice';

export interface LessonDefinition {
  id: string;
  level: CEFRLevel;
  order: number;
  topicType: GrammarTopicType;
  title: Record<UILanguage, string>;
  description: Record<UILanguage, string>;
  exerciseTypes: LessonExerciseType[];
  tenses?: Tense[];
  verbFilter?: { infinitives?: string[]; irregularOnly?: boolean };
  choiceDataId?: string;
  exerciseCount: number;
}

export interface LevelDefinition {
  level: CEFRLevel;
  title: Record<UILanguage, string>;
  description: Record<UILanguage, string>;
  lessons: LessonDefinition[];
}

export interface ChoiceExerciseItem {
  id: string;
  sentence: string;
  options: string[];
  correctIndex: number;
  explanation: Record<UILanguage, string>;
}

export interface LLMFillBlankItem {
  id: string;
  sentence: string;
  correctAnswer: string;
  explanation: Record<UILanguage, string>;
}

export type LLMExerciseItem =
  | (ChoiceExerciseItem & { itemType?: 'choice' })
  | (LLMFillBlankItem & { itemType: 'fill_blank' });

export interface ChoiceExerciseSet {
  id: string;
  topicType: GrammarTopicType;
  level: CEFRLevel;
  items: ChoiceExerciseItem[];
}

export interface GrammarExplanation {
  rule: Record<UILanguage, string>;
  examples: Array<{
    sentence: string;
    translation: Record<UILanguage, string>;
  }>;
}

export interface PlacementQuestion {
  id: string;
  level: CEFRLevel;
  topicType: GrammarTopicType;
  sentence: string;
  options: string[];
  correctIndex: number;
  explanation: Record<UILanguage, string>;
}

export interface LessonProgress {
  lessonId: string;
  totalExercises: number;
  correctAnswers: number;
  completedSessions: number;
  bestAccuracy: number;
  lastPracticedAt: string;
}
