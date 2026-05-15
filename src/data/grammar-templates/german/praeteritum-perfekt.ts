import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

// Präteritum: sein/haben/modal verbs, written German, narratives
// Perfekt: most verbs in spoken German

interface TenseWord {
  word: string;
  meta: {
    tense: string; // 'praet' or 'perfekt'
    context: string; // 'spoken' or 'written'
  };
}

const PRAETERITUM_WORDS: TenseWord[] = [
  { word: 'müde', meta: { tense: 'praet', context: 'spoken' } },
  { word: 'krank', meta: { tense: 'praet', context: 'spoken' } },
  { word: 'in Berlin', meta: { tense: 'praet', context: 'spoken' } },
  { word: 'zu Hause', meta: { tense: 'praet', context: 'spoken' } },
  { word: 'glücklich', meta: { tense: 'praet', context: 'spoken' } },
  { word: 'traurig', meta: { tense: 'praet', context: 'spoken' } },
  { word: 'fertig', meta: { tense: 'praet', context: 'spoken' } },
  { word: 'hungrig', meta: { tense: 'praet', context: 'spoken' } },
  { word: 'nervös', meta: { tense: 'praet', context: 'spoken' } },
  { word: 'bereit', meta: { tense: 'praet', context: 'spoken' } },
];

const PERFEKT_WORDS: TenseWord[] = [
  { word: 'Pizza gegessen', meta: { tense: 'perfekt', context: 'spoken' } },
  { word: 'Fußball gespielt', meta: { tense: 'perfekt', context: 'spoken' } },
  { word: 'ein Buch gelesen', meta: { tense: 'perfekt', context: 'spoken' } },
  { word: 'Musik gehört', meta: { tense: 'perfekt', context: 'spoken' } },
  { word: 'einen Film gesehen', meta: { tense: 'perfekt', context: 'spoken' } },
  { word: 'Deutsch gelernt', meta: { tense: 'perfekt', context: 'spoken' } },
  { word: 'Kaffee getrunken', meta: { tense: 'perfekt', context: 'spoken' } },
  { word: 'einen Brief geschrieben', meta: { tense: 'perfekt', context: 'spoken' } },
  { word: 'das Fenster geöffnet', meta: { tense: 'perfekt', context: 'spoken' } },
  { word: 'den Kuchen gebacken', meta: { tense: 'perfekt', context: 'spoken' } },
  { word: 'die Hausaufgaben gemacht', meta: { tense: 'perfekt', context: 'spoken' } },
  { word: 'das Auto gewaschen', meta: { tense: 'perfekt', context: 'spoken' } },
  { word: 'im Garten gearbeitet', meta: { tense: 'perfekt', context: 'spoken' } },
  { word: 'lange geschlafen', meta: { tense: 'perfekt', context: 'spoken' } },
  { word: 'viel gelacht', meta: { tense: 'perfekt', context: 'spoken' } },
];

const allWords = [...PRAETERITUM_WORDS, ...PERFEKT_WORDS];

function correctIdx(w: { meta: Record<string, string> }): number {
  return w.meta.tense === 'praet' ? 0 : 1;
}

function explain(w: { word: string; meta: Record<string, string> }): Record<string, string> {
  if (w.meta.tense === 'praet') {
    return {
      en: `"Sein/haben" use Präteritum even in speech: war/hatte ${w.word}.`,
      de: `"Sein/haben" verwenden auch mündlich das Präteritum: war/hatte ${w.word}.`,
      es: `"Sein/haben" usan Präteritum incluso al hablar: war/hatte ${w.word}.`,
      fr: `"Sein/haben" utilisent le Präteritum même à l'oral : war/hatte ${w.word}.`,
    };
  }
  return {
    en: `Most verbs use Perfekt in spoken German: habe/hat ${w.word}.`,
    de: `Die meisten Verben verwenden mündlich das Perfekt: habe/hat ${w.word}.`,
    es: `La mayoría de verbos usan Perfekt en alemán hablado: habe/hat ${w.word}.`,
    fr: `La plupart des verbes utilisent le Perfekt à l'oral : habe/hat ${w.word}.`,
  };
}

export const praeteritumPerfektTemplates: GrammarTemplateSet = {
  topicType: 'praeteritum_perfekt',
  templates: [
    {
      sentenceTemplate: 'Gestern ___ ich {word}. (gesprochen)',
      options: ['war/hatte', 'habe/bin'],
      getCorrectIndex: (w) => correctIdx(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Er ___ gestern {word}. (gesprochen)',
      options: ['war/hatte', 'hat/ist'],
      getCorrectIndex: (w) => correctIdx(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Wir ___ {word}. (gesprochen)',
      options: ['waren/hatten', 'haben/sind'],
      getCorrectIndex: (w) => correctIdx(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: '___ du gestern {word}? (gesprochen)',
      options: ['Warst/Hattest', 'Hast/Bist'],
      getCorrectIndex: (w) => correctIdx(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Am Wochenende ___ sie {word}. (gesprochen)',
      options: ['war/hatte', 'hat/ist'],
      getCorrectIndex: (w) => correctIdx(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Letzte Woche ___ ich {word}. (gesprochen)',
      options: ['war/hatte', 'habe/bin'],
      getCorrectIndex: (w) => correctIdx(w),
      getExplanation: (w) => explain(w),
    },
  ],
  words: allWords,
};
