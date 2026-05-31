export type PracticeLanguage = 'es' | 'fr' | 'de' | 'en';
export type UILanguage = 'en' | 'es' | 'fr' | 'de';

export type SpanishTense =
  | 'presente'
  | 'presente_continuo'
  | 'preterito_indefinido'
  | 'preterito_imperfecto'
  | 'preterito_perfecto'
  | 'preterito_pluscuamperfecto'
  | 'futuro_simple'
  | 'futuro_perfecto'
  | 'condicional_simple'
  | 'condicional_perfecto'
  | 'subjuntivo_presente'
  | 'subjuntivo_imperfecto'
  | 'subjuntivo_perfecto'
  | 'subjuntivo_pluscuamperfecto'
  | 'imperativo_afirmativo'
  | 'imperativo_negativo';

export type FrenchTense =
  | 'present'
  | 'passe_compose'
  | 'imparfait'
  | 'passe_simple'
  | 'plus_que_parfait'
  | 'futur_simple'
  | 'futur_anterieur'
  | 'conditionnel_present'
  | 'conditionnel_passe'
  | 'subjonctif_present'
  | 'subjonctif_imparfait'
  | 'subjonctif_passe'
  | 'subjonctif_plus_que_parfait'
  | 'imperatif'
  | 'futur_proche';

export type GermanTense =
  | 'praesens'
  | 'praeteritum'
  | 'perfekt'
  | 'plusquamperfekt'
  | 'futur_i'
  | 'futur_ii'
  | 'konjunktiv_i'
  | 'konjunktiv_ii'
  | 'imperativ_de';

export type EnglishTense =
  | 'present_simple_en'
  | 'present_continuous_en'
  | 'past_simple_en'
  | 'past_continuous_en'
  | 'present_perfect_en'
  | 'present_perfect_continuous_en'
  | 'past_perfect_en'
  | 'past_perfect_continuous_en'
  | 'future_will'
  | 'future_continuous_en'
  | 'future_going_to'
  | 'future_perfect_en'
  | 'conditional_en'
  | 'conditional_perfect_en'
  | 'imperative_en';

export type Tense = SpanishTense | FrenchTense | GermanTense | EnglishTense;

export interface VerbConjugation {
  [pronoun: string]: string;
}

export interface Verb {
  infinitive: string;
  translation: Record<UILanguage, string>;
  isIrregular: boolean;
  conjugations: Partial<Record<Tense, VerbConjugation>>;
}

export interface TenseDefinition {
  id: Tense;
  label: Record<UILanguage, string>;
  pronouns: string[];
  literary?: boolean;
}
