import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

function quantifierIndex(type: string, template: string): number {
  // Index depends on the template context:
  // For much/many: countable=1(many), uncountable=0(much)
  // For a few/a little: countable=0(a few), uncountable=1(a little)
  // For fewer/less: countable=0(fewer), uncountable=1(less)
  if (template === 'much_many') return type === 'uncountable' ? 0 : 1;
  if (template === 'few_little') return type === 'countable' ? 0 : 1;
  if (template === 'fewer_less') return type === 'countable' ? 0 : 1;
  return 0;
}

export const countableUncountableTemplates: GrammarTemplateSet = {
  topicType: 'countable_uncountable',
  templates: [
    {
      sentenceTemplate: 'How ___ {word} do we have?',
      options: ['much', 'many'],
      getCorrectIndex: (w) => w.meta.type === 'uncountable' ? 0 : 1,
      getExplanation: (w) => ({
        en: `"${w.word}" is ${w.meta.type}. Use "${w.meta.type === 'uncountable' ? 'much' : 'many'}" with ${w.meta.type} nouns.`,
        de: `"${w.word}" ist ${w.meta.type === 'uncountable' ? 'unzaehlbar' : 'zaehlbar'}. Verwende "${w.meta.type === 'uncountable' ? 'much' : 'many'}" bei ${w.meta.type === 'uncountable' ? 'unzaehlbaren' : 'zaehlbaren'} Nomen.`,
        es: `"${w.word}" es ${w.meta.type === 'uncountable' ? 'incontable' : 'contable'}. Usa "${w.meta.type === 'uncountable' ? 'much' : 'many'}" con sustantivos ${w.meta.type === 'uncountable' ? 'incontables' : 'contables'}.`,
        fr: `"${w.word}" est ${w.meta.type === 'uncountable' ? 'indénombrable' : 'dénombrable'}. Utilisez "${w.meta.type === 'uncountable' ? 'much' : 'many'}" avec les noms ${w.meta.type === 'uncountable' ? 'indénombrables' : 'dénombrables'}.`,
      }),
    },
    {
      sentenceTemplate: 'There is ___ {word} left.',
      options: ['a few', 'a little'],
      getCorrectIndex: (w) => w.meta.type === 'countable' ? 0 : 1,
      getExplanation: (w) => ({
        en: `"${w.word}" is ${w.meta.type}. Use "${w.meta.type === 'countable' ? 'a few' : 'a little'}" with ${w.meta.type} nouns.`,
        de: `"${w.word}" ist ${w.meta.type === 'uncountable' ? 'unzaehlbar' : 'zaehlbar'}. Verwende "${w.meta.type === 'countable' ? 'a few' : 'a little'}" bei ${w.meta.type === 'uncountable' ? 'unzaehlbaren' : 'zaehlbaren'} Nomen.`,
        es: `"${w.word}" es ${w.meta.type === 'uncountable' ? 'incontable' : 'contable'}. Usa "${w.meta.type === 'countable' ? 'a few' : 'a little'}" con sustantivos ${w.meta.type === 'uncountable' ? 'incontables' : 'contables'}.`,
        fr: `"${w.word}" est ${w.meta.type === 'uncountable' ? 'indénombrable' : 'dénombrable'}. Utilisez "${w.meta.type === 'countable' ? 'a few' : 'a little'}" avec les noms ${w.meta.type === 'uncountable' ? 'indénombrables' : 'dénombrables'}.`,
      }),
    },
    {
      sentenceTemplate: 'We need ___ {word} for the recipe.',
      options: ['fewer', 'less'],
      getCorrectIndex: (w) => w.meta.type === 'countable' ? 0 : 1,
      getExplanation: (w) => ({
        en: `"${w.word}" is ${w.meta.type}. Use "${w.meta.type === 'countable' ? 'fewer' : 'less'}" with ${w.meta.type} nouns.`,
        de: `"${w.word}" ist ${w.meta.type === 'uncountable' ? 'unzaehlbar' : 'zaehlbar'}. Verwende "${w.meta.type === 'countable' ? 'fewer' : 'less'}" bei ${w.meta.type === 'uncountable' ? 'unzaehlbaren' : 'zaehlbaren'} Nomen.`,
        es: `"${w.word}" es ${w.meta.type === 'uncountable' ? 'incontable' : 'contable'}. Usa "${w.meta.type === 'countable' ? 'fewer' : 'less'}" con sustantivos ${w.meta.type === 'uncountable' ? 'incontables' : 'contables'}.`,
        fr: `"${w.word}" est ${w.meta.type === 'uncountable' ? 'indénombrable' : 'dénombrable'}. Utilisez "${w.meta.type === 'countable' ? 'fewer' : 'less'}" avec les noms ${w.meta.type === 'uncountable' ? 'indénombrables' : 'dénombrables'}.`,
      }),
    },
    {
      sentenceTemplate: 'There aren\'t ___ {word} in the shop.',
      options: ['much', 'many'],
      getCorrectIndex: (w) => w.meta.type === 'uncountable' ? 0 : 1,
      getExplanation: (w) => ({
        en: `"${w.word}" is ${w.meta.type}. Use "${w.meta.type === 'uncountable' ? 'much' : 'many'}" with ${w.meta.type} nouns.`,
        de: `"${w.word}" ist ${w.meta.type === 'uncountable' ? 'unzaehlbar' : 'zaehlbar'}. Verwende "${w.meta.type === 'uncountable' ? 'much' : 'many'}" bei ${w.meta.type === 'uncountable' ? 'unzaehlbaren' : 'zaehlbaren'} Nomen.`,
        es: `"${w.word}" es ${w.meta.type === 'uncountable' ? 'incontable' : 'contable'}. Usa "${w.meta.type === 'uncountable' ? 'much' : 'many'}" con sustantivos ${w.meta.type === 'uncountable' ? 'incontables' : 'contables'}.`,
        fr: `"${w.word}" est ${w.meta.type === 'uncountable' ? 'indénombrable' : 'dénombrable'}. Utilisez "${w.meta.type === 'uncountable' ? 'much' : 'many'}" avec les noms ${w.meta.type === 'uncountable' ? 'indénombrables' : 'dénombrables'}.`,
      }),
    },
    {
      sentenceTemplate: 'I only have ___ {word}.',
      options: ['a few', 'a little'],
      getCorrectIndex: (w) => w.meta.type === 'countable' ? 0 : 1,
      getExplanation: (w) => ({
        en: `"${w.word}" is ${w.meta.type}. Use "${w.meta.type === 'countable' ? 'a few' : 'a little'}" with ${w.meta.type} nouns.`,
        de: `"${w.word}" ist ${w.meta.type === 'uncountable' ? 'unzaehlbar' : 'zaehlbar'}. Verwende "${w.meta.type === 'countable' ? 'a few' : 'a little'}" bei ${w.meta.type === 'uncountable' ? 'unzaehlbaren' : 'zaehlbaren'} Nomen.`,
        es: `"${w.word}" es ${w.meta.type === 'uncountable' ? 'incontable' : 'contable'}. Usa "${w.meta.type === 'countable' ? 'a few' : 'a little'}" con sustantivos ${w.meta.type === 'uncountable' ? 'incontables' : 'contables'}.`,
        fr: `"${w.word}" est ${w.meta.type === 'uncountable' ? 'indénombrable' : 'dénombrable'}. Utilisez "${w.meta.type === 'countable' ? 'a few' : 'a little'}" avec les noms ${w.meta.type === 'uncountable' ? 'indénombrables' : 'dénombrables'}.`,
      }),
    },
    {
      sentenceTemplate: 'Do you have ___ {word}?',
      options: ['much', 'many'],
      getCorrectIndex: (w) => w.meta.type === 'uncountable' ? 0 : 1,
      getExplanation: (w) => ({
        en: `"${w.word}" is ${w.meta.type}. Use "${w.meta.type === 'uncountable' ? 'much' : 'many'}" with ${w.meta.type} nouns.`,
        de: `"${w.word}" ist ${w.meta.type === 'uncountable' ? 'unzaehlbar' : 'zaehlbar'}. Verwende "${w.meta.type === 'uncountable' ? 'much' : 'many'}" bei ${w.meta.type === 'uncountable' ? 'unzaehlbaren' : 'zaehlbaren'} Nomen.`,
        es: `"${w.word}" es ${w.meta.type === 'uncountable' ? 'incontable' : 'contable'}. Usa "${w.meta.type === 'uncountable' ? 'much' : 'many'}" con sustantivos ${w.meta.type === 'uncountable' ? 'incontables' : 'contables'}.`,
        fr: `"${w.word}" est ${w.meta.type === 'uncountable' ? 'indénombrable' : 'dénombrable'}. Utilisez "${w.meta.type === 'uncountable' ? 'much' : 'many'}" avec les noms ${w.meta.type === 'uncountable' ? 'indénombrables' : 'dénombrables'}.`,
      }),
    },
  ],
  words: [
    // Countable
    { word: 'books', meta: { type: 'countable' } },
    { word: 'chairs', meta: { type: 'countable' } },
    { word: 'apples', meta: { type: 'countable' } },
    { word: 'students', meta: { type: 'countable' } },
    { word: 'bottles', meta: { type: 'countable' } },
    { word: 'eggs', meta: { type: 'countable' } },
    { word: 'friends', meta: { type: 'countable' } },
    { word: 'coins', meta: { type: 'countable' } },
    { word: 'questions', meta: { type: 'countable' } },
    { word: 'cars', meta: { type: 'countable' } },
    { word: 'problems', meta: { type: 'countable' } },
    { word: 'tickets', meta: { type: 'countable' } },
    { word: 'people', meta: { type: 'countable' } },
    // Uncountable
    { word: 'water', meta: { type: 'uncountable' } },
    { word: 'money', meta: { type: 'uncountable' } },
    { word: 'rice', meta: { type: 'uncountable' } },
    { word: 'sugar', meta: { type: 'uncountable' } },
    { word: 'milk', meta: { type: 'uncountable' } },
    { word: 'bread', meta: { type: 'uncountable' } },
    { word: 'time', meta: { type: 'uncountable' } },
    { word: 'information', meta: { type: 'uncountable' } },
    { word: 'furniture', meta: { type: 'uncountable' } },
    { word: 'advice', meta: { type: 'uncountable' } },
    { word: 'homework', meta: { type: 'uncountable' } },
    { word: 'traffic', meta: { type: 'uncountable' } },
    { word: 'luggage', meta: { type: 'uncountable' } },
  ],
};
