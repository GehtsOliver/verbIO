import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

type Category = 'sein' | 'haben';

interface SeinHabenWord {
  word: string;
  meta: { category: string; form_ich: string; form_er: string; form_wir: string };
}

const SEIN_WORDS: SeinHabenWord[] = [
  { word: 'müde', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
  { word: 'glücklich', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
  { word: 'traurig', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
  { word: 'krank', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
  { word: 'groß', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
  { word: 'klein', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
  { word: 'alt', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
  { word: 'jung', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
  { word: 'hier', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
  { word: 'fertig', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
  { word: 'bereit', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
  { word: 'zufrieden', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
  { word: 'nervös', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
  { word: 'hungrig', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
  { word: 'durstig', meta: { category: 'sein', form_ich: 'bin', form_er: 'ist', form_wir: 'sind' } },
];

const HABEN_WORDS: SeinHabenWord[] = [
  { word: 'einen Hund', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
  { word: 'eine Katze', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
  { word: 'ein Auto', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
  { word: 'Zeit', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
  { word: 'Hunger', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
  { word: 'Durst', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
  { word: 'Angst', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
  { word: 'Geld', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
  { word: 'ein Problem', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
  { word: 'eine Frage', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
  { word: 'Kopfschmerzen', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
  { word: 'Glück', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
  { word: 'Recht', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
  { word: 'einen Bruder', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
  { word: 'ein Haus', meta: { category: 'haben', form_ich: 'habe', form_er: 'hat', form_wir: 'haben' } },
];

const allWords = [...SEIN_WORDS, ...HABEN_WORDS];

function correctIndex(w: { meta: Record<string, string> }): number {
  return w.meta.category === 'sein' ? 0 : 1;
}

function explain(w: { word: string; meta: Record<string, string> }, verb: string): Record<string, string> {
  const isSein = w.meta.category === 'sein';
  return {
    en: isSein
      ? `States/feelings use "sein": ${verb} ${w.word}.`
      : `Possession/abstract nouns use "haben": ${verb} ${w.word}.`,
    de: isSein
      ? `Zustände/Gefühle verwenden "sein": ${verb} ${w.word}.`
      : `Besitz/abstrakte Nomen verwenden "haben": ${verb} ${w.word}.`,
    es: isSein
      ? `Estados/sentimientos usan "sein": ${verb} ${w.word}.`
      : `Posesión/sustantivos abstractos usan "haben": ${verb} ${w.word}.`,
    fr: isSein
      ? `États/sentiments utilisent "sein" : ${verb} ${w.word}.`
      : `Possession/noms abstraits utilisent "haben" : ${verb} ${w.word}.`,
  };
}

export const seinHabenTemplates: GrammarTemplateSet = {
  topicType: 'sein_haben',
  templates: [
    {
      sentenceTemplate: 'Ich ___ {word}.',
      options: ['bin', 'habe'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w, w.meta.form_ich),
    },
    {
      sentenceTemplate: 'Er ___ {word}.',
      options: ['ist', 'hat'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w, w.meta.form_er),
    },
    {
      sentenceTemplate: 'Wir ___ {word}.',
      options: ['sind', 'haben'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w, w.meta.form_wir),
    },
    {
      sentenceTemplate: 'Sie ___ {word}.',
      options: ['ist', 'hat'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w, w.meta.form_er),
    },
    {
      sentenceTemplate: '___ du {word}?',
      options: ['Bist', 'Hast'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w, w.meta.category === 'sein' ? 'bist' : 'hast'),
    },
    {
      sentenceTemplate: 'Ich ___ heute {word}.',
      options: ['bin', 'habe'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w, w.meta.form_ich),
    },
  ],
  words: allWords,
};
