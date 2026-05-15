import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

function correctIndex(w: { meta: Record<string, string> }): number {
  return w.meta.verb === 'ser' ? 0 : 1;
}

function explain(
  w: { word: string; meta: Record<string, string> },
  serForm: string,
  estarForm: string
): Record<string, string> {
  const isSer = w.meta.verb === 'ser';
  const correct = isSer ? serForm : estarForm;
  return {
    en: isSer
      ? `Identity, origin, or inherent quality uses "ser": ${correct} ${w.word}.`
      : `States, emotions, location, or conditions use "estar": ${correct} ${w.word}.`,
    de: isSer
      ? `Identitaet, Herkunft oder dauerhafte Eigenschaft verwenden "ser": ${correct} ${w.word}.`
      : `Zustaende, Emotionen, Orte oder Bedingungen verwenden "estar": ${correct} ${w.word}.`,
    es: isSer
      ? `Identidad, origen o cualidad permanente llevan "ser": ${correct} ${w.word}.`
      : `Estados, emociones, ubicacion o condiciones llevan "estar": ${correct} ${w.word}.`,
    fr: isSer
      ? `Identite, origine ou qualite permanente utilisent "ser" : ${correct} ${w.word}.`
      : `Etats, emotions, lieu ou conditions utilisent "estar" : ${correct} ${w.word}.`,
  };
}

export const serEstarTemplates: GrammarTemplateSet = {
  topicType: 'ser_estar',
  templates: [
    {
      sentenceTemplate: 'Yo ___ {word}.',
      options: ['soy', 'estoy'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w, 'soy', 'estoy'),
    },
    {
      sentenceTemplate: 'Ella ___ {word}.',
      options: ['es', 'esta'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w, 'es', 'esta'),
    },
    {
      sentenceTemplate: 'Nosotros ___ {word}.',
      options: ['somos', 'estamos'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w, 'somos', 'estamos'),
    },
    {
      sentenceTemplate: 'Tu ___ {word}.',
      options: ['eres', 'estas'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w, 'eres', 'estas'),
    },
    {
      sentenceTemplate: 'Ellos ___ {word}.',
      options: ['son', 'estan'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w, 'son', 'estan'),
    },
    {
      sentenceTemplate: 'Usted ___ {word}.',
      options: ['es', 'esta'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w, 'es', 'esta'),
    },
    {
      sentenceTemplate: 'Mi hermano ___ {word}.',
      options: ['es', 'esta'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w, 'es', 'esta'),
    },
    {
      sentenceTemplate: '?___ {word} ustedes?',
      options: ['Son', 'Estan'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w, 'Son', 'Estan'),
    },
  ],
  words: [
    // SER: identity, profession, origin, material, inherent quality
    { word: 'medico', meta: { verb: 'ser' } },
    { word: 'profesor', meta: { verb: 'ser' } },
    { word: 'espanol', meta: { verb: 'ser' } },
    { word: 'mexicano', meta: { verb: 'ser' } },
    { word: 'inteligente', meta: { verb: 'ser' } },
    { word: 'alto', meta: { verb: 'ser' } },
    { word: 'joven', meta: { verb: 'ser' } },
    { word: 'abogado', meta: { verb: 'ser' } },
    { word: 'estudiante', meta: { verb: 'ser' } },
    { word: 'ingeniero', meta: { verb: 'ser' } },
    { word: 'de Madrid', meta: { verb: 'ser' } },
    { word: 'de madera', meta: { verb: 'ser' } },
    { word: 'importante', meta: { verb: 'ser' } },
    // ESTAR: location, state, emotion, health, progressive
    { word: 'cansado', meta: { verb: 'estar' } },
    { word: 'enfermo', meta: { verb: 'estar' } },
    { word: 'contento', meta: { verb: 'estar' } },
    { word: 'triste', meta: { verb: 'estar' } },
    { word: 'nervioso', meta: { verb: 'estar' } },
    { word: 'en casa', meta: { verb: 'estar' } },
    { word: 'en Madrid', meta: { verb: 'estar' } },
    { word: 'preocupado', meta: { verb: 'estar' } },
    { word: 'listo', meta: { verb: 'estar' } },
    { word: 'ocupado', meta: { verb: 'estar' } },
    { word: 'enfadado', meta: { verb: 'estar' } },
    { word: 'de vacaciones', meta: { verb: 'estar' } },
    { word: 'sentado', meta: { verb: 'estar' } },
  ],
};
