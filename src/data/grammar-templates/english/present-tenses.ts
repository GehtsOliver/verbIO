import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

function tenseIndex(t: string): number {
  return t === 'simple' ? 0 : 1;
}

export const presentTensesTemplates: GrammarTemplateSet = {
  topicType: 'present_tenses',
  templates: [
    {
      sentenceTemplate: 'She {word} ___ to work.',
      options: ['Present Simple', 'Present Continuous'],
      getCorrectIndex: (w) => tenseIndex(w.meta.tense),
      getExplanation: (w) => ({
        en: `${w.meta.tense === 'simple' ? 'Present Simple for habits, routines, and general facts.' : 'Present Continuous for actions happening right now or temporary situations.'}`,
        de: `${w.meta.tense === 'simple' ? 'Present Simple fuer Gewohnheiten, Routinen und allgemeine Fakten.' : 'Present Continuous fuer Handlungen, die gerade passieren, oder voruebergehende Situationen.'}`,
        es: `${w.meta.tense === 'simple' ? 'Present Simple para habitos, rutinas y hechos generales.' : 'Present Continuous para acciones que ocurren ahora o situaciones temporales.'}`,
        fr: `${w.meta.tense === 'simple' ? 'Present Simple pour les habitudes, routines et faits generaux.' : 'Present Continuous pour les actions en cours ou les situations temporaires.'}`,
      }),
    },
    {
      sentenceTemplate: 'I {word} ___ this book.',
      options: ['Present Simple', 'Present Continuous'],
      getCorrectIndex: (w) => tenseIndex(w.meta.tense),
      getExplanation: (w) => ({
        en: `${w.meta.tense === 'simple' ? 'Present Simple for habits, routines, and general facts.' : 'Present Continuous for actions happening right now or temporary situations.'}`,
        de: `${w.meta.tense === 'simple' ? 'Present Simple fuer Gewohnheiten, Routinen und allgemeine Fakten.' : 'Present Continuous fuer Handlungen, die gerade passieren, oder voruebergehende Situationen.'}`,
        es: `${w.meta.tense === 'simple' ? 'Present Simple para habitos, rutinas y hechos generales.' : 'Present Continuous para acciones que ocurren ahora o situaciones temporales.'}`,
        fr: `${w.meta.tense === 'simple' ? 'Present Simple pour les habitudes, routines et faits generaux.' : 'Present Continuous pour les actions en cours ou les situations temporaires.'}`,
      }),
    },
    {
      sentenceTemplate: 'They {word} ___ football.',
      options: ['Present Simple', 'Present Continuous'],
      getCorrectIndex: (w) => tenseIndex(w.meta.tense),
      getExplanation: (w) => ({
        en: `${w.meta.tense === 'simple' ? 'Present Simple for habits, routines, and general facts.' : 'Present Continuous for actions happening right now or temporary situations.'}`,
        de: `${w.meta.tense === 'simple' ? 'Present Simple fuer Gewohnheiten, Routinen und allgemeine Fakten.' : 'Present Continuous fuer Handlungen, die gerade passieren, oder voruebergehende Situationen.'}`,
        es: `${w.meta.tense === 'simple' ? 'Present Simple para habitos, rutinas y hechos generales.' : 'Present Continuous para acciones que ocurren ahora o situaciones temporales.'}`,
        fr: `${w.meta.tense === 'simple' ? 'Present Simple pour les habitudes, routines et faits generaux.' : 'Present Continuous pour les actions en cours ou les situations temporaires.'}`,
      }),
    },
    {
      sentenceTemplate: 'He {word} ___ English.',
      options: ['Present Simple', 'Present Continuous'],
      getCorrectIndex: (w) => tenseIndex(w.meta.tense),
      getExplanation: (w) => ({
        en: `${w.meta.tense === 'simple' ? 'Present Simple for habits, routines, and general facts.' : 'Present Continuous for actions happening right now or temporary situations.'}`,
        de: `${w.meta.tense === 'simple' ? 'Present Simple fuer Gewohnheiten, Routinen und allgemeine Fakten.' : 'Present Continuous fuer Handlungen, die gerade passieren, oder voruebergehende Situationen.'}`,
        es: `${w.meta.tense === 'simple' ? 'Present Simple para habitos, rutinas y hechos generales.' : 'Present Continuous para acciones que ocurren ahora o situaciones temporales.'}`,
        fr: `${w.meta.tense === 'simple' ? 'Present Simple pour les habitudes, routines et faits generaux.' : 'Present Continuous pour les actions en cours ou les situations temporaires.'}`,
      }),
    },
    {
      sentenceTemplate: 'We {word} ___ dinner.',
      options: ['Present Simple', 'Present Continuous'],
      getCorrectIndex: (w) => tenseIndex(w.meta.tense),
      getExplanation: (w) => ({
        en: `${w.meta.tense === 'simple' ? 'Present Simple for habits, routines, and general facts.' : 'Present Continuous for actions happening right now or temporary situations.'}`,
        de: `${w.meta.tense === 'simple' ? 'Present Simple fuer Gewohnheiten, Routinen und allgemeine Fakten.' : 'Present Continuous fuer Handlungen, die gerade passieren, oder voruebergehende Situationen.'}`,
        es: `${w.meta.tense === 'simple' ? 'Present Simple para habitos, rutinas y hechos generales.' : 'Present Continuous para acciones que ocurren ahora o situaciones temporales.'}`,
        fr: `${w.meta.tense === 'simple' ? 'Present Simple pour les habitudes, routines et faits generaux.' : 'Present Continuous pour les actions en cours ou les situations temporaires.'}`,
      }),
    },
    {
      sentenceTemplate: 'The children {word} ___ in the garden.',
      options: ['Present Simple', 'Present Continuous'],
      getCorrectIndex: (w) => tenseIndex(w.meta.tense),
      getExplanation: (w) => ({
        en: `${w.meta.tense === 'simple' ? 'Present Simple for habits, routines, and general facts.' : 'Present Continuous for actions happening right now or temporary situations.'}`,
        de: `${w.meta.tense === 'simple' ? 'Present Simple fuer Gewohnheiten, Routinen und allgemeine Fakten.' : 'Present Continuous fuer Handlungen, die gerade passieren, oder voruebergehende Situationen.'}`,
        es: `${w.meta.tense === 'simple' ? 'Present Simple para habitos, rutinas y hechos generales.' : 'Present Continuous para acciones que ocurren ahora o situaciones temporales.'}`,
        fr: `${w.meta.tense === 'simple' ? 'Present Simple pour les habitudes, routines et faits generaux.' : 'Present Continuous pour les actions en cours ou les situations temporaires.'}`,
      }),
    },
  ],
  words: [
    // Simple — habits, routines, facts
    { word: 'every day', meta: { tense: 'simple' } },
    { word: 'always', meta: { tense: 'simple' } },
    { word: 'usually', meta: { tense: 'simple' } },
    { word: 'often', meta: { tense: 'simple' } },
    { word: 'never', meta: { tense: 'simple' } },
    { word: 'sometimes', meta: { tense: 'simple' } },
    { word: 'every Monday', meta: { tense: 'simple' } },
    { word: 'twice a week', meta: { tense: 'simple' } },
    { word: 'rarely', meta: { tense: 'simple' } },
    { word: 'once a month', meta: { tense: 'simple' } },
    { word: 'generally', meta: { tense: 'simple' } },
    { word: 'every morning', meta: { tense: 'simple' } },
    { word: 'on Sundays', meta: { tense: 'simple' } },
    // Continuous — right now, temporary
    { word: 'right now', meta: { tense: 'continuous' } },
    { word: 'at the moment', meta: { tense: 'continuous' } },
    { word: 'currently', meta: { tense: 'continuous' } },
    { word: 'today', meta: { tense: 'continuous' } },
    { word: 'this week', meta: { tense: 'continuous' } },
    { word: 'these days', meta: { tense: 'continuous' } },
    { word: 'just now', meta: { tense: 'continuous' } },
    { word: 'still', meta: { tense: 'continuous' } },
    { word: 'at this very moment', meta: { tense: 'continuous' } },
    { word: 'temporarily', meta: { tense: 'continuous' } },
    { word: 'for the time being', meta: { tense: 'continuous' } },
    { word: 'this morning', meta: { tense: 'continuous' } },
    { word: 'now', meta: { tense: 'continuous' } },
  ],
};
