import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

// 'nicht' negates verbs, adjectives, prepositional phrases
// 'kein' replaces indefinite article before nouns (ein → kein)

interface NegationWord {
  word: string;
  meta: { negation: string; keinForm: string };
}

const NICHT_WORDS: NegationWord[] = [
  { word: 'aus Berlin', meta: { negation: 'nicht', keinForm: '' } },
  { word: 'zu Hause', meta: { negation: 'nicht', keinForm: '' } },
  { word: 'in der Schule', meta: { negation: 'nicht', keinForm: '' } },
  { word: 'müde', meta: { negation: 'nicht', keinForm: '' } },
  { word: 'schön', meta: { negation: 'nicht', keinForm: '' } },
  { word: 'schnell', meta: { negation: 'nicht', keinForm: '' } },
  { word: 'gut', meta: { negation: 'nicht', keinForm: '' } },
  { word: 'hier', meta: { negation: 'nicht', keinForm: '' } },
  { word: 'heute', meta: { negation: 'nicht', keinForm: '' } },
  { word: 'gern', meta: { negation: 'nicht', keinForm: '' } },
  { word: 'oft', meta: { negation: 'nicht', keinForm: '' } },
  { word: 'laut', meta: { negation: 'nicht', keinForm: '' } },
  { word: 'fertig', meta: { negation: 'nicht', keinForm: '' } },
  { word: 'richtig', meta: { negation: 'nicht', keinForm: '' } },
  { word: 'verheiratet', meta: { negation: 'nicht', keinForm: '' } },
];

const KEIN_WORDS_AKK: NegationWord[] = [
  { word: 'Hund', meta: { negation: 'kein', keinForm: 'keinen' } },
  { word: 'Auto', meta: { negation: 'kein', keinForm: 'kein' } },
  { word: 'Katze', meta: { negation: 'kein', keinForm: 'keine' } },
  { word: 'Bruder', meta: { negation: 'kein', keinForm: 'keinen' } },
  { word: 'Schwester', meta: { negation: 'kein', keinForm: 'keine' } },
  { word: 'Kind', meta: { negation: 'kein', keinForm: 'kein' } },
  { word: 'Geld', meta: { negation: 'kein', keinForm: 'kein' } },
  { word: 'Zeit', meta: { negation: 'kein', keinForm: 'keine' } },
  { word: 'Idee', meta: { negation: 'kein', keinForm: 'keine' } },
  { word: 'Problem', meta: { negation: 'kein', keinForm: 'kein' } },
  { word: 'Freund', meta: { negation: 'kein', keinForm: 'keinen' } },
  { word: 'Handy', meta: { negation: 'kein', keinForm: 'kein' } },
  { word: 'Fahrrad', meta: { negation: 'kein', keinForm: 'kein' } },
  { word: 'Buch', meta: { negation: 'kein', keinForm: 'kein' } },
  { word: 'Frage', meta: { negation: 'kein', keinForm: 'keine' } },
];

function correctIdx(w: { meta: Record<string, string> }): number {
  return w.meta.negation === 'nicht' ? 0 : 1;
}

export const nichtKeinTemplates: GrammarTemplateSet = {
  topicType: 'nicht_kein',
  templates: [
    {
      sentenceTemplate: 'Er ist ___ {word}.',
      options: ['nicht', 'kein'],
      getCorrectIndex: (w) => correctIdx(w),
      getExplanation: (w) => ({
        en: w.meta.negation === 'nicht'
          ? `"Nicht" negates adjectives/adverbs/prepositions: nicht ${w.word}.`
          : `"Kein" replaces the indefinite article: ${w.meta.keinForm} ${w.word}.`,
        de: w.meta.negation === 'nicht'
          ? `"Nicht" verneint Adjektive/Adverbien/Präpositionen: nicht ${w.word}.`
          : `"Kein" ersetzt den unbestimmten Artikel: ${w.meta.keinForm} ${w.word}.`,
        es: w.meta.negation === 'nicht'
          ? `"Nicht" niega adjetivos/adverbios/preposiciones: nicht ${w.word}.`
          : `"Kein" reemplaza el artículo indefinido: ${w.meta.keinForm} ${w.word}.`,
        fr: w.meta.negation === 'nicht'
          ? `"Nicht" nie les adjectifs/adverbes/prépositions : nicht ${w.word}.`
          : `"Kein" remplace l'article indéfini : ${w.meta.keinForm} ${w.word}.`,
      }),
    },
    {
      sentenceTemplate: 'Ich habe ___ {word}.',
      options: ['nicht', 'keinen'],
      getCorrectIndex: (w) => correctIdx(w),
      getExplanation: (w) => ({
        en: w.meta.negation === 'nicht'
          ? `"Nicht" negates the verb/context: habe nicht ${w.word}.`
          : `"Kein" replaces "einen" before nouns: ${w.meta.keinForm} ${w.word}.`,
        de: w.meta.negation === 'nicht'
          ? `"Nicht" verneint das Verb/den Kontext: habe nicht ${w.word}.`
          : `"Kein" ersetzt "einen" vor Nomen: ${w.meta.keinForm} ${w.word}.`,
        es: w.meta.negation === 'nicht'
          ? `"Nicht" niega el verbo/contexto: habe nicht ${w.word}.`
          : `"Kein" reemplaza "einen" antes de sustantivos: ${w.meta.keinForm} ${w.word}.`,
        fr: w.meta.negation === 'nicht'
          ? `"Nicht" nie le verbe/contexte : habe nicht ${w.word}.`
          : `"Kein" remplace "einen" devant les noms : ${w.meta.keinForm} ${w.word}.`,
      }),
    },
    {
      sentenceTemplate: 'Wir haben ___ {word}.',
      options: ['nicht', 'keine'],
      getCorrectIndex: (w) => correctIdx(w),
      getExplanation: (w) => ({
        en: w.meta.negation === 'nicht'
          ? `"Nicht" negates the verb: haben nicht ${w.word}.`
          : `"Kein" replaces the indefinite article: ${w.meta.keinForm} ${w.word}.`,
        de: w.meta.negation === 'nicht'
          ? `"Nicht" verneint das Verb: haben nicht ${w.word}.`
          : `"Kein" ersetzt den unbestimmten Artikel: ${w.meta.keinForm} ${w.word}.`,
        es: w.meta.negation === 'nicht'
          ? `"Nicht" niega el verbo: haben nicht ${w.word}.`
          : `"Kein" reemplaza el artículo indefinido: ${w.meta.keinForm} ${w.word}.`,
        fr: w.meta.negation === 'nicht'
          ? `"Nicht" nie le verbe : haben nicht ${w.word}.`
          : `"Kein" remplace l'article indéfini : ${w.meta.keinForm} ${w.word}.`,
      }),
    },
    {
      sentenceTemplate: 'Das ist ___ {word}.',
      options: ['nicht', 'kein'],
      getCorrectIndex: (w) => correctIdx(w),
      getExplanation: (w) => ({
        en: w.meta.negation === 'nicht'
          ? `"Nicht" negates adjectives: nicht ${w.word}.`
          : `"Kein" negates nouns with indefinite article: ${w.meta.keinForm} ${w.word}.`,
        de: w.meta.negation === 'nicht'
          ? `"Nicht" verneint Adjektive: nicht ${w.word}.`
          : `"Kein" verneint Nomen mit unbestimmtem Artikel: ${w.meta.keinForm} ${w.word}.`,
        es: w.meta.negation === 'nicht'
          ? `"Nicht" niega adjetivos: nicht ${w.word}.`
          : `"Kein" niega sustantivos con artículo indefinido: ${w.meta.keinForm} ${w.word}.`,
        fr: w.meta.negation === 'nicht'
          ? `"Nicht" nie les adjectifs : nicht ${w.word}.`
          : `"Kein" nie les noms avec article indéfini : ${w.meta.keinForm} ${w.word}.`,
      }),
    },
    {
      sentenceTemplate: 'Sie kommt ___ {word}.',
      options: ['nicht', 'keine'],
      getCorrectIndex: (w) => correctIdx(w),
      getExplanation: (w) => ({
        en: w.meta.negation === 'nicht'
          ? `"Nicht" negates prepositional phrases/adverbs: nicht ${w.word}.`
          : `"Kein" replaces the indefinite article: ${w.meta.keinForm} ${w.word}.`,
        de: w.meta.negation === 'nicht'
          ? `"Nicht" verneint Präpositionalgruppen/Adverbien: nicht ${w.word}.`
          : `"Kein" ersetzt den unbestimmten Artikel: ${w.meta.keinForm} ${w.word}.`,
        es: w.meta.negation === 'nicht'
          ? `"Nicht" niega frases preposicionales/adverbios: nicht ${w.word}.`
          : `"Kein" reemplaza el artículo indefinido: ${w.meta.keinForm} ${w.word}.`,
        fr: w.meta.negation === 'nicht'
          ? `"Nicht" nie les groupes prépositionnels/adverbes : nicht ${w.word}.`
          : `"Kein" remplace l'article indéfini : ${w.meta.keinForm} ${w.word}.`,
      }),
    },
  ],
  words: [...NICHT_WORDS, ...KEIN_WORDS_AKK],
};
