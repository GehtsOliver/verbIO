import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

// Verbs that require dative vs accusative
// Dative verbs: helfen, danken, gehören, gefallen, folgen, glauben, antworten, gratulieren
// Accusative verbs: sehen, kennen, finden, kaufen, brauchen, suchen, fragen, lieben

interface CaseWord {
  word: string;
  meta: {
    kasus: string; // 'dat' or 'akk'
    genus: string; // 'm', 'f', 'n'
    defArt_dat: string;
    defArt_akk: string;
  };
}

const WORDS: CaseWord[] = [
  { word: 'Mann', meta: { kasus: 'unused', genus: 'm', defArt_dat: 'dem', defArt_akk: 'den' } },
  { word: 'Frau', meta: { kasus: 'unused', genus: 'f', defArt_dat: 'der', defArt_akk: 'die' } },
  { word: 'Kind', meta: { kasus: 'unused', genus: 'n', defArt_dat: 'dem', defArt_akk: 'das' } },
  { word: 'Lehrer', meta: { kasus: 'unused', genus: 'm', defArt_dat: 'dem', defArt_akk: 'den' } },
  { word: 'Ärztin', meta: { kasus: 'unused', genus: 'f', defArt_dat: 'der', defArt_akk: 'die' } },
  { word: 'Mädchen', meta: { kasus: 'unused', genus: 'n', defArt_dat: 'dem', defArt_akk: 'das' } },
  { word: 'Chef', meta: { kasus: 'unused', genus: 'm', defArt_dat: 'dem', defArt_akk: 'den' } },
  { word: 'Nachbarin', meta: { kasus: 'unused', genus: 'f', defArt_dat: 'der', defArt_akk: 'die' } },
  { word: 'Freund', meta: { kasus: 'unused', genus: 'm', defArt_dat: 'dem', defArt_akk: 'den' } },
  { word: 'Schwester', meta: { kasus: 'unused', genus: 'f', defArt_dat: 'der', defArt_akk: 'die' } },
  { word: 'Bruder', meta: { kasus: 'unused', genus: 'm', defArt_dat: 'dem', defArt_akk: 'den' } },
  { word: 'Kollegin', meta: { kasus: 'unused', genus: 'f', defArt_dat: 'der', defArt_akk: 'die' } },
  { word: 'Student', meta: { kasus: 'unused', genus: 'm', defArt_dat: 'dem', defArt_akk: 'den' } },
  { word: 'Lehrerin', meta: { kasus: 'unused', genus: 'f', defArt_dat: 'der', defArt_akk: 'die' } },
  { word: 'Baby', meta: { kasus: 'unused', genus: 'n', defArt_dat: 'dem', defArt_akk: 'das' } },
  { word: 'Arzt', meta: { kasus: 'unused', genus: 'm', defArt_dat: 'dem', defArt_akk: 'den' } },
  { word: 'Tochter', meta: { kasus: 'unused', genus: 'f', defArt_dat: 'der', defArt_akk: 'die' } },
  { word: 'Sohn', meta: { kasus: 'unused', genus: 'm', defArt_dat: 'dem', defArt_akk: 'den' } },
  { word: 'Kundin', meta: { kasus: 'unused', genus: 'f', defArt_dat: 'der', defArt_akk: 'die' } },
  { word: 'Vater', meta: { kasus: 'unused', genus: 'm', defArt_dat: 'dem', defArt_akk: 'den' } },
];

function explainCase(verb: string, kasus: string, art: string, word: string): Record<string, string> {
  if (kasus === 'dat') {
    return {
      en: `"${verb}" requires dative: ${art} ${word}.`,
      de: `"${verb}" verlangt Dativ: ${art} ${word}.`,
      es: `"${verb}" rige dativo: ${art} ${word}.`,
      fr: `"${verb}" régit le datif : ${art} ${word}.`,
    };
  }
  return {
    en: `"${verb}" requires accusative: ${art} ${word}.`,
    de: `"${verb}" verlangt Akkusativ: ${art} ${word}.`,
    es: `"${verb}" rige acusativo: ${art} ${word}.`,
    fr: `"${verb}" régit l'accusatif : ${art} ${word}.`,
  };
}

export const dativAkkusativTemplates: GrammarTemplateSet = {
  topicType: 'dativ_akkusativ',
  templates: [
    // Dative verbs (correct = index 0 = dative article)
    {
      sentenceTemplate: 'Ich helfe ___ {word}.',
      options: ['dem/der', 'den/die'],
      getCorrectIndex: () => 0,
      getExplanation: (w) => explainCase('helfen', 'dat', w.meta.defArt_dat, w.word),
    },
    {
      sentenceTemplate: 'Er dankt ___ {word}.',
      options: ['dem/der', 'den/die'],
      getCorrectIndex: () => 0,
      getExplanation: (w) => explainCase('danken', 'dat', w.meta.defArt_dat, w.word),
    },
    {
      sentenceTemplate: 'Das gehört ___ {word}.',
      options: ['dem/der', 'den/die'],
      getCorrectIndex: () => 0,
      getExplanation: (w) => explainCase('gehören', 'dat', w.meta.defArt_dat, w.word),
    },
    {
      sentenceTemplate: 'Sie folgt ___ {word}.',
      options: ['dem/der', 'den/die'],
      getCorrectIndex: () => 0,
      getExplanation: (w) => explainCase('folgen', 'dat', w.meta.defArt_dat, w.word),
    },
    {
      sentenceTemplate: 'Ich gratuliere ___ {word}.',
      options: ['dem/der', 'den/die'],
      getCorrectIndex: () => 0,
      getExplanation: (w) => explainCase('gratulieren', 'dat', w.meta.defArt_dat, w.word),
    },
    // Accusative verbs (correct = index 1 = accusative article)
    {
      sentenceTemplate: 'Ich sehe ___ {word}.',
      options: ['dem/der', 'den/die/das'],
      getCorrectIndex: () => 1,
      getExplanation: (w) => explainCase('sehen', 'akk', w.meta.defArt_akk, w.word),
    },
    {
      sentenceTemplate: 'Kennst du ___ {word}?',
      options: ['dem/der', 'den/die/das'],
      getCorrectIndex: () => 1,
      getExplanation: (w) => explainCase('kennen', 'akk', w.meta.defArt_akk, w.word),
    },
    {
      sentenceTemplate: 'Wir brauchen ___ {word}.',
      options: ['dem/der', 'den/die/das'],
      getCorrectIndex: () => 1,
      getExplanation: (w) => explainCase('brauchen', 'akk', w.meta.defArt_akk, w.word),
    },
    {
      sentenceTemplate: 'Sie sucht ___ {word}.',
      options: ['dem/der', 'den/die/das'],
      getCorrectIndex: () => 1,
      getExplanation: (w) => explainCase('suchen', 'akk', w.meta.defArt_akk, w.word),
    },
    {
      sentenceTemplate: 'Er fragt ___ {word}.',
      options: ['dem/der', 'den/die/das'],
      getCorrectIndex: () => 1,
      getExplanation: (w) => explainCase('fragen', 'akk', w.meta.defArt_akk, w.word),
    },
  ],
  words: WORDS,
};
