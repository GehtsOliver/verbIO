import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

function correctIndex(w: { meta: Record<string, string> }): number {
  return w.meta.prep === 'por' ? 0 : 1;
}

function explain(w: { word: string; meta: Record<string, string> }): Record<string, string> {
  const isPor = w.meta.prep === 'por';
  const reason = w.meta.reason || '';
  return {
    en: isPor
      ? `"Por" is used for ${reason}: por ${w.word}.`
      : `"Para" is used for ${reason}: para ${w.word}.`,
    de: isPor
      ? `"Por" wird verwendet fuer ${reason}: por ${w.word}.`
      : `"Para" wird verwendet fuer ${reason}: para ${w.word}.`,
    es: isPor
      ? `"Por" se usa para ${reason}: por ${w.word}.`
      : `"Para" se usa para ${reason}: para ${w.word}.`,
    fr: isPor
      ? `"Por" est utilise pour ${reason} : por ${w.word}.`
      : `"Para" est utilise pour ${reason} : para ${w.word}.`,
  };
}

export const porParaTemplates: GrammarTemplateSet = {
  topicType: 'por_para',
  templates: [
    {
      sentenceTemplate: 'Este regalo es ___ {word}.',
      options: ['por', 'para'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Vamos ___ {word}.',
      options: ['por', 'para'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Estudio espanol ___ {word}.',
      options: ['por', 'para'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Pague cien euros ___ {word}.',
      options: ['por', 'para'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Lo hice ___ {word}.',
      options: ['por', 'para'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Necesito esto ___ {word}.',
      options: ['por', 'para'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
  ],
  words: [
    // POR: cause, exchange, duration, means, movement through
    { word: 'la manana', meta: { prep: 'por', reason: 'time of day' } },
    { word: 'la noche', meta: { prep: 'por', reason: 'time of day' } },
    { word: 'la tarde', meta: { prep: 'por', reason: 'time of day' } },
    { word: 'el parque', meta: { prep: 'por', reason: 'movement through a place' } },
    { word: 'la ciudad', meta: { prep: 'por', reason: 'movement through a place' } },
    { word: 'correo electronico', meta: { prep: 'por', reason: 'means of communication' } },
    { word: 'telefono', meta: { prep: 'por', reason: 'means of communication' } },
    { word: 'internet', meta: { prep: 'por', reason: 'means of communication' } },
    { word: 'amor', meta: { prep: 'por', reason: 'cause or motivation' } },
    { word: 'curiosidad', meta: { prep: 'por', reason: 'cause or motivation' } },
    { word: 'necesidad', meta: { prep: 'por', reason: 'cause or motivation' } },
    { word: 'el billete', meta: { prep: 'por', reason: 'exchange' } },
    { word: 'tres semanas', meta: { prep: 'por', reason: 'duration of time' } },
    // PARA: purpose, destination, deadline, recipient
    { word: 'ti', meta: { prep: 'para', reason: 'recipient' } },
    { word: 'mi madre', meta: { prep: 'para', reason: 'recipient' } },
    { word: 'mis amigos', meta: { prep: 'para', reason: 'recipient' } },
    { word: 'el lunes', meta: { prep: 'para', reason: 'deadline' } },
    { word: 'manana', meta: { prep: 'para', reason: 'deadline' } },
    { word: 'el examen', meta: { prep: 'para', reason: 'purpose' } },
    { word: 'aprender', meta: { prep: 'para', reason: 'purpose' } },
    { word: 'trabajar', meta: { prep: 'para', reason: 'purpose' } },
    { word: 'mejorar', meta: { prep: 'para', reason: 'purpose' } },
    { word: 'Barcelona', meta: { prep: 'para', reason: 'destination' } },
    { word: 'Mexico', meta: { prep: 'para', reason: 'destination' } },
    { word: 'la oficina', meta: { prep: 'para', reason: 'destination' } },
    { word: 'el hospital', meta: { prep: 'para', reason: 'destination' } },
  ],
};
