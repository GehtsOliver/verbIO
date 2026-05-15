import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

const ARTICLES = ['el', 'la', 'los', 'las'];

function articleIndex(w: { meta: Record<string, string> }): number {
  if (w.meta.genero === 'm' && w.meta.numero === 'sg') return 0; // el
  if (w.meta.genero === 'f' && w.meta.numero === 'sg') return 1; // la
  if (w.meta.genero === 'm' && w.meta.numero === 'pl') return 2; // los
  return 3; // las
}

function explain(w: { word: string; meta: Record<string, string> }): Record<string, string> {
  const art = ARTICLES[articleIndex(w)];
  const gLabel = w.meta.genero === 'm' ? 'masculine' : 'feminine';
  const nLabel = w.meta.numero === 'sg' ? 'singular' : 'plural';
  const gLabelDe = w.meta.genero === 'm' ? 'maskulin' : 'feminin';
  const nLabelDe = w.meta.numero === 'sg' ? 'Singular' : 'Plural';
  const gLabelEs = w.meta.genero === 'm' ? 'masculino' : 'femenino';
  const nLabelEs = w.meta.numero === 'sg' ? 'singular' : 'plural';
  const gLabelFr = w.meta.genero === 'm' ? 'masculin' : 'feminin';
  const nLabelFr = w.meta.numero === 'sg' ? 'singulier' : 'pluriel';
  return {
    en: `"${w.word}" is ${gLabel} ${nLabel}: ${art} ${w.word}.`,
    de: `"${w.word}" ist ${gLabelDe} ${nLabelDe}: ${art} ${w.word}.`,
    es: `"${w.word}" es ${gLabelEs} ${nLabelEs}: ${art} ${w.word}.`,
    fr: `"${w.word}" est ${gLabelFr} ${nLabelFr} : ${art} ${w.word}.`,
  };
}

export const articulosTemplates: GrammarTemplateSet = {
  topicType: 'articulos',
  templates: [
    {
      sentenceTemplate: '___ {word} es importante.',
      options: ['El', 'La', 'Los', 'Las'],
      getCorrectIndex: (w) => articleIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Veo ___ {word}.',
      options: ['el', 'la', 'los', 'las'],
      getCorrectIndex: (w) => articleIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Me gustan ___ {word}.',
      options: ['el', 'la', 'los', 'las'],
      getCorrectIndex: (w) => articleIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: '?Donde estan ___ {word}?',
      options: ['el', 'la', 'los', 'las'],
      getCorrectIndex: (w) => articleIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Necesito ___ {word}.',
      options: ['el', 'la', 'los', 'las'],
      getCorrectIndex: (w) => articleIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: '___ {word} no funciona.',
      options: ['El', 'La', 'Los', 'Las'],
      getCorrectIndex: (w) => articleIndex(w),
      getExplanation: (w) => explain(w),
    },
  ],
  words: [
    // Masculine singular
    { word: 'gato', meta: { genero: 'm', numero: 'sg' } },
    { word: 'perro', meta: { genero: 'm', numero: 'sg' } },
    { word: 'libro', meta: { genero: 'm', numero: 'sg' } },
    { word: 'coche', meta: { genero: 'm', numero: 'sg' } },
    { word: 'telefono', meta: { genero: 'm', numero: 'sg' } },
    { word: 'ordenador', meta: { genero: 'm', numero: 'sg' } },
    { word: 'problema', meta: { genero: 'm', numero: 'sg' } },
    { word: 'rio', meta: { genero: 'm', numero: 'sg' } },
    // Feminine singular
    { word: 'casa', meta: { genero: 'f', numero: 'sg' } },
    { word: 'mesa', meta: { genero: 'f', numero: 'sg' } },
    { word: 'silla', meta: { genero: 'f', numero: 'sg' } },
    { word: 'puerta', meta: { genero: 'f', numero: 'sg' } },
    { word: 'ventana', meta: { genero: 'f', numero: 'sg' } },
    { word: 'ciudad', meta: { genero: 'f', numero: 'sg' } },
    { word: 'escuela', meta: { genero: 'f', numero: 'sg' } },
    { word: 'musica', meta: { genero: 'f', numero: 'sg' } },
    // Masculine plural
    { word: 'gatos', meta: { genero: 'm', numero: 'pl' } },
    { word: 'perros', meta: { genero: 'm', numero: 'pl' } },
    { word: 'libros', meta: { genero: 'm', numero: 'pl' } },
    { word: 'coches', meta: { genero: 'm', numero: 'pl' } },
    { word: 'zapatos', meta: { genero: 'm', numero: 'pl' } },
    { word: 'arboles', meta: { genero: 'm', numero: 'pl' } },
    { word: 'ninos', meta: { genero: 'm', numero: 'pl' } },
    { word: 'rios', meta: { genero: 'm', numero: 'pl' } },
    // Feminine plural
    { word: 'casas', meta: { genero: 'f', numero: 'pl' } },
    { word: 'mesas', meta: { genero: 'f', numero: 'pl' } },
    { word: 'sillas', meta: { genero: 'f', numero: 'pl' } },
    { word: 'flores', meta: { genero: 'f', numero: 'pl' } },
    { word: 'ventanas', meta: { genero: 'f', numero: 'pl' } },
    { word: 'ciudades', meta: { genero: 'f', numero: 'pl' } },
    { word: 'escuelas', meta: { genero: 'f', numero: 'pl' } },
    { word: 'canciones', meta: { genero: 'f', numero: 'pl' } },
  ],
};
