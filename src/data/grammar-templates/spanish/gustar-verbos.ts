import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

function correctIndex(w: { meta: Record<string, string> }): number {
  return w.meta.form === 'sg' ? 0 : 1;
}

function explain(w: { word: string; meta: Record<string, string> }): Record<string, string> {
  const isSg = w.meta.form === 'sg';
  return {
    en: isSg
      ? `"${w.word}" is singular or an infinitive, so the verb takes singular form: gusta.`
      : `"${w.word}" is plural, so the verb takes plural form: gustan.`,
    de: isSg
      ? `"${w.word}" ist Singular oder ein Infinitiv, daher steht das Verb im Singular: gusta.`
      : `"${w.word}" ist Plural, daher steht das Verb im Plural: gustan.`,
    es: isSg
      ? `"${w.word}" es singular o un infinitivo, por eso el verbo va en singular: gusta.`
      : `"${w.word}" es plural, por eso el verbo va en plural: gustan.`,
    fr: isSg
      ? `"${w.word}" est singulier ou un infinitif, donc le verbe est au singulier : gusta.`
      : `"${w.word}" est pluriel, donc le verbe est au pluriel : gustan.`,
  };
}

export const gustarVerbosTemplates: GrammarTemplateSet = {
  topicType: 'gustar_verbos',
  templates: [
    {
      sentenceTemplate: 'Me ___ {word}.',
      options: ['gusta', 'gustan'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Te ___ {word}.',
      options: ['gusta', 'gustan'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Le ___ {word}.',
      options: ['gusta', 'gustan'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Nos ___ {word}.',
      options: ['gusta', 'gustan'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Les ___ {word}.',
      options: ['gusta', 'gustan'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'A mi no me ___ {word}.',
      options: ['gusta', 'gustan'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
  ],
  words: [
    // Singular: infinitives and singular nouns
    { word: 'bailar', meta: { form: 'sg' } },
    { word: 'cocinar', meta: { form: 'sg' } },
    { word: 'leer', meta: { form: 'sg' } },
    { word: 'nadar', meta: { form: 'sg' } },
    { word: 'viajar', meta: { form: 'sg' } },
    { word: 'correr', meta: { form: 'sg' } },
    { word: 'cantar', meta: { form: 'sg' } },
    { word: 'dormir', meta: { form: 'sg' } },
    { word: 'la musica', meta: { form: 'sg' } },
    { word: 'el chocolate', meta: { form: 'sg' } },
    { word: 'el cafe', meta: { form: 'sg' } },
    { word: 'la playa', meta: { form: 'sg' } },
    { word: 'el cine', meta: { form: 'sg' } },
    // Plural: plural nouns
    { word: 'los gatos', meta: { form: 'pl' } },
    { word: 'los perros', meta: { form: 'pl' } },
    { word: 'las peliculas', meta: { form: 'pl' } },
    { word: 'los libros', meta: { form: 'pl' } },
    { word: 'las flores', meta: { form: 'pl' } },
    { word: 'los deportes', meta: { form: 'pl' } },
    { word: 'las vacaciones', meta: { form: 'pl' } },
    { word: 'los videojuegos', meta: { form: 'pl' } },
    { word: 'las canciones', meta: { form: 'pl' } },
    { word: 'los helados', meta: { form: 'pl' } },
    { word: 'las matematicas', meta: { form: 'pl' } },
    { word: 'los viajes', meta: { form: 'pl' } },
  ],
};
