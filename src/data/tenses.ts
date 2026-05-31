import { PracticeLanguage, UILanguage, TenseDefinition } from '../types';

export const spanishPronouns = ['yo', 'tú', 'él/ella', 'nosotros', 'vosotros', 'ellos/ellas'];
export const spanishImperativePronouns = ['tú', 'usted', 'nosotros', 'vosotros', 'ustedes'];
export const frenchPronouns = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];
export const frenchImperativePronouns = ['tu', 'nous', 'vous'];
export const germanPronouns = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie'];
export const germanImperativePronouns = ['du', 'ihr', 'Sie'];
export const englishPronouns = ['I', 'you', 'he/she', 'we', 'they'];
export const englishImperativePronouns = ['you'];

export const tensesByLanguage: Record<PracticeLanguage, TenseDefinition[]> = {
  es: [
    { id: 'presente', label: { en: 'Present', es: 'Presente', fr: 'Présent', de: 'Präsens' }, pronouns: spanishPronouns },
    { id: 'presente_continuo', label: { en: 'Present Continuous', es: 'Presente Continuo', fr: 'Présent continu', de: 'Verlaufsform' }, pronouns: spanishPronouns },
    { id: 'preterito_indefinido', label: { en: 'Preterite', es: 'Pretérito Indefinido', fr: 'Passé simple', de: 'Indefinido' }, pronouns: spanishPronouns },
    { id: 'preterito_imperfecto', label: { en: 'Imperfect', es: 'Pretérito Imperfecto', fr: 'Imparfait', de: 'Imperfekt' }, pronouns: spanishPronouns },
    { id: 'futuro_simple', label: { en: 'Simple Future', es: 'Futuro Simple', fr: 'Futur simple', de: 'Futur I' }, pronouns: spanishPronouns },
    { id: 'condicional_simple', label: { en: 'Conditional', es: 'Condicional Simple', fr: 'Conditionnel présent', de: 'Konditional' }, pronouns: spanishPronouns },
    { id: 'preterito_perfecto', label: { en: 'Present Perfect', es: 'Pretérito Perfecto', fr: 'Passé composé', de: 'Perfekt' }, pronouns: spanishPronouns },
    { id: 'preterito_pluscuamperfecto', label: { en: 'Past Perfect', es: 'Pretérito Pluscuamperfecto', fr: 'Plus-que-parfait', de: 'Plusquamperfekt' }, pronouns: spanishPronouns },
    { id: 'futuro_perfecto', label: { en: 'Future Perfect', es: 'Futuro Perfecto', fr: 'Futur antérieur', de: 'Futur II' }, pronouns: spanishPronouns },
    { id: 'condicional_perfecto', label: { en: 'Conditional Perfect', es: 'Condicional Perfecto', fr: 'Conditionnel passé', de: 'Konditional Perfekt' }, pronouns: spanishPronouns },
    { id: 'subjuntivo_presente', label: { en: 'Subjunctive Present', es: 'Subjuntivo Presente', fr: 'Subjonctif présent', de: 'Subjuntivo Präsens' }, pronouns: spanishPronouns },
    { id: 'subjuntivo_imperfecto', label: { en: 'Subjunctive Imperfect', es: 'Subjuntivo Imperfecto', fr: 'Subjonctif imparfait', de: 'Subjuntivo Imperfekt' }, pronouns: spanishPronouns },
    { id: 'subjuntivo_perfecto', label: { en: 'Subjunctive Perfect', es: 'Subjuntivo Perfecto', fr: 'Subjonctif passé', de: 'Subjuntivo Perfekt' }, pronouns: spanishPronouns },
    { id: 'subjuntivo_pluscuamperfecto', label: { en: 'Subjunctive Past Perfect', es: 'Subjuntivo Pluscuamperfecto', fr: 'Subjonctif plus-que-parfait', de: 'Subjuntivo Plusquamperfekt' }, pronouns: spanishPronouns },
    { id: 'imperativo_afirmativo', label: { en: 'Affirmative Imperative', es: 'Imperativo Afirmativo', fr: 'Impératif affirmatif', de: 'Imperativ (bejahend)' }, pronouns: spanishImperativePronouns },
    { id: 'imperativo_negativo', label: { en: 'Negative Imperative', es: 'Imperativo Negativo', fr: 'Impératif négatif', de: 'Imperativ (verneinend)' }, pronouns: spanishImperativePronouns },
  ],
  fr: [
    { id: 'present', label: { en: 'Present', es: 'Presente', fr: 'Présent', de: 'Präsens' }, pronouns: frenchPronouns },
    { id: 'imparfait', label: { en: 'Imperfect', es: 'Imperfecto', fr: 'Imparfait', de: 'Imparfait' }, pronouns: frenchPronouns },
    { id: 'passe_simple', label: { en: 'Simple Past', es: 'Pretérito Indefinido', fr: 'Passé simple', de: 'Passé simple' }, pronouns: frenchPronouns, literary: true },
    { id: 'futur_simple', label: { en: 'Simple Future', es: 'Futuro Simple', fr: 'Futur simple', de: 'Futur simple' }, pronouns: frenchPronouns },
    { id: 'conditionnel_present', label: { en: 'Conditional', es: 'Condicional', fr: 'Conditionnel présent', de: 'Konditional' }, pronouns: frenchPronouns },
    { id: 'passe_compose', label: { en: 'Past Composite', es: 'Pretérito Perfecto', fr: 'Passé composé', de: 'Passé composé' }, pronouns: frenchPronouns },
    { id: 'plus_que_parfait', label: { en: 'Past Perfect', es: 'Pluscuamperfecto', fr: 'Plus-que-parfait', de: 'Plus-que-parfait' }, pronouns: frenchPronouns },
    { id: 'futur_anterieur', label: { en: 'Future Perfect', es: 'Futuro Perfecto', fr: 'Futur antérieur', de: 'Futur antérieur' }, pronouns: frenchPronouns },
    { id: 'conditionnel_passe', label: { en: 'Conditional Perfect', es: 'Condicional Perfecto', fr: 'Conditionnel passé', de: 'Konditional Perfekt' }, pronouns: frenchPronouns },
    { id: 'subjonctif_present', label: { en: 'Subjunctive Present', es: 'Subjuntivo Presente', fr: 'Subjonctif présent', de: 'Subjonctif présent' }, pronouns: frenchPronouns },
    { id: 'subjonctif_imparfait', label: { en: 'Subjunctive Imperfect', es: 'Subjuntivo Imperfecto', fr: 'Subjonctif imparfait', de: 'Subjonctif imparfait' }, pronouns: frenchPronouns, literary: true },
    { id: 'subjonctif_passe', label: { en: 'Subjunctive Past', es: 'Subjuntivo Perfecto', fr: 'Subjonctif passé', de: 'Subjonctif passé' }, pronouns: frenchPronouns },
    { id: 'subjonctif_plus_que_parfait', label: { en: 'Subjunctive Past Perfect', es: 'Subjuntivo Pluscuamperfecto', fr: 'Subjonctif plus-que-parfait', de: 'Subjonctif plus-que-parfait' }, pronouns: frenchPronouns, literary: true },
    { id: 'imperatif', label: { en: 'Imperative', es: 'Imperativo', fr: 'Impératif', de: 'Imperativ' }, pronouns: frenchImperativePronouns },
    { id: 'futur_proche', label: { en: 'Near Future', es: 'Futuro Próximo', fr: 'Futur proche', de: 'Nahe Zukunft' }, pronouns: frenchPronouns },
  ],
  de: [
    { id: 'praesens', label: { en: 'Present', es: 'Presente', fr: 'Présent', de: 'Präsens' }, pronouns: germanPronouns },
    { id: 'praeteritum', label: { en: 'Simple Past', es: 'Pretérito', fr: 'Prétérit', de: 'Präteritum' }, pronouns: germanPronouns },
    { id: 'perfekt', label: { en: 'Present Perfect', es: 'Perfecto', fr: 'Parfait', de: 'Perfekt' }, pronouns: germanPronouns },
    { id: 'plusquamperfekt', label: { en: 'Past Perfect', es: 'Pluscuamperfecto', fr: 'Plus-que-parfait', de: 'Plusquamperfekt' }, pronouns: germanPronouns },
    { id: 'futur_i', label: { en: 'Future I', es: 'Futuro I', fr: 'Futur I', de: 'Futur I' }, pronouns: germanPronouns },
    { id: 'futur_ii', label: { en: 'Future II', es: 'Futuro II', fr: 'Futur II', de: 'Futur II' }, pronouns: germanPronouns },
    { id: 'konjunktiv_i', label: { en: 'Subjunctive I', es: 'Subjuntivo I', fr: 'Subjonctif I', de: 'Konjunktiv I' }, pronouns: germanPronouns },
    { id: 'konjunktiv_ii', label: { en: 'Subjunctive II', es: 'Subjuntivo II', fr: 'Subjonctif II', de: 'Konjunktiv II' }, pronouns: germanPronouns },
    { id: 'imperativ_de', label: { en: 'Imperative', es: 'Imperativo', fr: 'Impératif', de: 'Imperativ' }, pronouns: germanImperativePronouns },
  ],
  en: [
    { id: 'present_simple_en', label: { en: 'Present Simple', es: 'Presente Simple', fr: 'Présent simple', de: 'Simple Present' }, pronouns: englishPronouns },
    { id: 'present_continuous_en', label: { en: 'Present Continuous', es: 'Presente Continuo', fr: 'Présent continu', de: 'Present Continuous' }, pronouns: englishPronouns },
    { id: 'past_simple_en', label: { en: 'Past Simple', es: 'Pasado Simple', fr: 'Passé simple', de: 'Simple Past' }, pronouns: englishPronouns },
    { id: 'past_continuous_en', label: { en: 'Past Continuous', es: 'Pasado Continuo', fr: 'Passé continu', de: 'Past Continuous' }, pronouns: englishPronouns },
    { id: 'present_perfect_en', label: { en: 'Present Perfect', es: 'Presente Perfecto', fr: 'Present Perfect', de: 'Present Perfect' }, pronouns: englishPronouns },
    { id: 'present_perfect_continuous_en', label: { en: 'Present Perfect Continuous', es: 'Presente Perfecto Continuo', fr: 'Present Perfect continu', de: 'Present Perfect Continuous' }, pronouns: englishPronouns },
    { id: 'past_perfect_en', label: { en: 'Past Perfect', es: 'Pasado Perfecto', fr: 'Past Perfect', de: 'Past Perfect' }, pronouns: englishPronouns },
    { id: 'past_perfect_continuous_en', label: { en: 'Past Perfect Continuous', es: 'Pasado Perfecto Continuo', fr: 'Past Perfect Continuous', de: 'Past Perfect Continuous' }, pronouns: englishPronouns },
    { id: 'future_will', label: { en: 'Future (will)', es: 'Futuro (will)', fr: 'Futur (will)', de: 'Future (will)' }, pronouns: englishPronouns },
    { id: 'future_continuous_en', label: { en: 'Future Continuous', es: 'Futuro Continuo', fr: 'Future Continuous', de: 'Future Continuous' }, pronouns: englishPronouns },
    { id: 'future_going_to', label: { en: 'Future (going to)', es: 'Futuro (going to)', fr: 'Futur (going to)', de: 'Future (going to)' }, pronouns: englishPronouns },
    { id: 'future_perfect_en', label: { en: 'Future Perfect', es: 'Futuro Perfecto', fr: 'Futur parfait', de: 'Future Perfect' }, pronouns: englishPronouns },
    { id: 'conditional_en', label: { en: 'Conditional (would)', es: 'Condicional (would)', fr: 'Conditionnel (would)', de: 'Conditional (would)' }, pronouns: englishPronouns },
    { id: 'conditional_perfect_en', label: { en: 'Conditional Perfect', es: 'Condicional Perfecto', fr: 'Conditionnel parfait', de: 'Conditional Perfect' }, pronouns: englishPronouns },
    { id: 'imperative_en', label: { en: 'Imperative', es: 'Imperativo', fr: 'Impératif', de: 'Imperativ' }, pronouns: englishImperativePronouns },
  ],
};

export interface TenseGroup {
  label: Record<UILanguage, string>;
  tenses: TenseDefinition[];
}

export function getTensesForLanguage(lang: PracticeLanguage): TenseDefinition[] {
  return tensesByLanguage[lang];
}

export function getTenseGroupsForLanguage(lang: PracticeLanguage): TenseGroup[] {
  const all = tensesByLanguage[lang];
  if (lang === 'es') {
    return [
      {
        label: { en: 'Present', es: 'Presente', fr: 'Présent', de: 'Präsens' },
        tenses: all.filter((t) => ['presente', 'presente_continuo'].includes(t.id)),
      },
      {
        label: { en: 'Past', es: 'Pasado', fr: 'Passé', de: 'Vergangenheit' },
        tenses: all.filter((t) =>
          ['preterito_indefinido', 'preterito_imperfecto', 'preterito_perfecto', 'preterito_pluscuamperfecto'].includes(t.id)
        ),
      },
      {
        label: { en: 'Future', es: 'Futuro', fr: 'Futur', de: 'Zukunft' },
        tenses: all.filter((t) => ['futuro_simple', 'futuro_perfecto'].includes(t.id)),
      },
      {
        label: { en: 'Conditional', es: 'Condicional', fr: 'Conditionnel', de: 'Konditional' },
        tenses: all.filter((t) => ['condicional_simple', 'condicional_perfecto'].includes(t.id)),
      },
      {
        label: { en: 'Subjunctive', es: 'Subjuntivo', fr: 'Subjonctif', de: 'Subjuntivo' },
        tenses: all.filter((t) =>
          ['subjuntivo_presente', 'subjuntivo_imperfecto', 'subjuntivo_perfecto', 'subjuntivo_pluscuamperfecto'].includes(t.id)
        ),
      },
      {
        label: { en: 'Imperative', es: 'Imperativo', fr: 'Impératif', de: 'Imperativ' },
        tenses: all.filter((t) => ['imperativo_afirmativo', 'imperativo_negativo'].includes(t.id)),
      },
    ];
  }

  if (lang === 'en') {
    return [
      {
        label: { en: 'Present', es: 'Presente', fr: 'Présent', de: 'Präsens' },
        tenses: all.filter((t) => ['present_simple_en', 'present_continuous_en'].includes(t.id)),
      },
      {
        label: { en: 'Past', es: 'Pasado', fr: 'Passé', de: 'Vergangenheit' },
        tenses: all.filter((t) =>
          ['past_simple_en', 'past_continuous_en', 'present_perfect_en', 'present_perfect_continuous_en', 'past_perfect_en'].includes(t.id)
        ),
      },
      {
        label: { en: 'Future', es: 'Futuro', fr: 'Futur', de: 'Zukunft' },
        tenses: all.filter((t) => ['future_will', 'future_going_to', 'future_perfect_en'].includes(t.id)),
      },
      {
        label: { en: 'Conditional', es: 'Condicional', fr: 'Conditionnel', de: 'Konditional' },
        tenses: all.filter((t) => ['conditional_en', 'conditional_perfect_en'].includes(t.id)),
      },
      {
        label: { en: 'Imperative', es: 'Imperativo', fr: 'Impératif', de: 'Imperativ' },
        tenses: all.filter((t) => ['imperative_en'].includes(t.id)),
      },
    ];
  }

  if (lang === 'de') {
    return [
      {
        label: { en: 'Present', es: 'Presente', fr: 'Présent', de: 'Präsens' },
        tenses: all.filter((t) => ['praesens'].includes(t.id)),
      },
      {
        label: { en: 'Past', es: 'Pasado', fr: 'Passé', de: 'Vergangenheit' },
        tenses: all.filter((t) => ['praeteritum', 'perfekt', 'plusquamperfekt'].includes(t.id)),
      },
      {
        label: { en: 'Future', es: 'Futuro', fr: 'Futur', de: 'Zukunft' },
        tenses: all.filter((t) => ['futur_i', 'futur_ii'].includes(t.id)),
      },
      {
        label: { en: 'Subjunctive', es: 'Subjuntivo', fr: 'Subjonctif', de: 'Konjunktiv' },
        tenses: all.filter((t) => ['konjunktiv_i', 'konjunktiv_ii'].includes(t.id)),
      },
      {
        label: { en: 'Imperative', es: 'Imperativo', fr: 'Impératif', de: 'Imperativ' },
        tenses: all.filter((t) => ['imperativ_de'].includes(t.id)),
      },
    ];
  }

  // French
  return [
    {
      label: { en: 'Present', es: 'Presente', fr: 'Présent', de: 'Präsens' },
      tenses: all.filter((t) => ['present'].includes(t.id)),
    },
    {
      label: { en: 'Past', es: 'Pasado', fr: 'Passé', de: 'Vergangenheit' },
      tenses: all.filter((t) =>
        ['passe_compose', 'imparfait', 'passe_simple', 'plus_que_parfait'].includes(t.id)
      ),
    },
    {
      label: { en: 'Future', es: 'Futuro', fr: 'Futur', de: 'Zukunft' },
      tenses: all.filter((t) => ['futur_simple', 'futur_anterieur', 'futur_proche'].includes(t.id)),
    },
    {
      label: { en: 'Conditional', es: 'Condicional', fr: 'Conditionnel', de: 'Konditional' },
      tenses: all.filter((t) => ['conditionnel_present', 'conditionnel_passe'].includes(t.id)),
    },
    {
      label: { en: 'Subjunctive', es: 'Subjuntivo', fr: 'Subjonctif', de: 'Konjunktiv' },
      tenses: all.filter((t) =>
        ['subjonctif_present', 'subjonctif_imparfait', 'subjonctif_passe', 'subjonctif_plus_que_parfait'].includes(t.id)
      ),
    },
    {
      label: { en: 'Imperative', es: 'Imperativo', fr: 'Impératif', de: 'Imperativ' },
      tenses: all.filter((t) => ['imperatif'].includes(t.id)),
    },
  ];
}
