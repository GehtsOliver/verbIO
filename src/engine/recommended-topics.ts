import { PracticeLanguage, GrammarTopicType } from '../types';
import { DiagnosticArea, DiagnosticResult, DIAGNOSTIC_AREAS } from '../types/diagnostic';

const WEAKNESS_THRESHOLD = 60;

export const AREA_TOPIC_MAP: Record<PracticeLanguage, Record<DiagnosticArea, GrammarTopicType[]>> = {
  es: {
    indicative_tenses: ['conjugation', 'indefinido_imperfecto'],
    subjuntivo: ['subjuntivo_triggers', 'subjuntivo_indicativo', 'conjugation'],
    conditional_hypotheses: ['condicionales_mixtas', 'conjugation'],
    mood_distinction: ['subjuntivo_indicativo', 'subjuntivo_triggers'],
    structural_grammar: ['ser_estar', 'por_para', 'articulos', 'pronombres', 'preposiciones', 'gustar_verbos'],
  },
  fr: {
    indicative_tenses: ['conjugation', 'passe_compose_imparfait', 'concordance_temps'],
    subjuntivo: ['subjonctif_declencheurs', 'subjonctif_indicatif_fr', 'conjugation'],
    conditional_hypotheses: ['conjugation'],
    mood_distinction: ['subjonctif_indicatif_fr', 'subjonctif_declencheurs'],
    structural_grammar: ['etre_avoir', 'articles_fr', 'pronoms_cod_coi', 'pronoms_y_en', 'partitifs', 'prepositions_fr'],
  },
  de: {
    indicative_tenses: ['conjugation', 'praeteritum_perfekt'],
    subjuntivo: ['konjunktiv_triggers', 'conjugation'],
    conditional_hypotheses: ['konjunktiv_triggers', 'conjugation'],
    mood_distinction: ['konjunktiv_triggers'],
    structural_grammar: ['artikel_de', 'dativ_akkusativ', 'nicht_kein', 'adjektivdeklination', 'trennbare_verben', 'praepositionen_de', 'konjunktionen'],
  },
  en: {
    indicative_tenses: ['conjugation', 'present_simple_continuous', 'past_simple_continuous', 'present_perfect_past'],
    subjuntivo: ['conjugation'],
    conditional_hypotheses: ['conditionals_en', 'conjugation'],
    mood_distinction: ['modal_verbs_en'],
    structural_grammar: ['articles_en', 'countable_uncountable', 'prepositions_en', 'comparatives_en', 'word_order_en'],
  },
};

export function getRecommendedTopicTypes(
  result: DiagnosticResult,
  lang: PracticeLanguage
): Set<GrammarTopicType> {
  const recommended = new Set<GrammarTopicType>();
  const mapping = AREA_TOPIC_MAP[lang];
  if (!mapping) return recommended;

  for (const area of DIAGNOSTIC_AREAS) {
    const areaResult = result.areaResults[area];
    if (!areaResult || areaResult.itemsAsked === 0) continue;

    if (areaResult.percentage < WEAKNESS_THRESHOLD) {
      for (const topicType of mapping[area]) {
        recommended.add(topicType);
      }
      for (const weak of areaResult.weakTopicTypes) {
        recommended.add(weak);
      }
    }
  }

  return recommended;
}
