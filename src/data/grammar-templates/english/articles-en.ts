import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

function articleIndex(a: string): number {
  return a === 'a' ? 0 : a === 'an' ? 1 : a === 'the' ? 2 : 3;
}

const ARTICLE_LABELS = ['a', 'an', 'the', '—'];

export const articlesEnTemplates: GrammarTemplateSet = {
  topicType: 'articles_en',
  templates: [
    {
      sentenceTemplate: 'I need ___ {word}.',
      options: ['a', 'an', 'the', '—'],
      getCorrectIndex: (w) => articleIndex(w.meta.article),
      getExplanation: (w) => ({
        en: `"${w.word}" takes "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule}`,
        de: `"${w.word}" braucht "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_de}`,
        es: `"${w.word}" lleva "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_es}`,
        fr: `"${w.word}" prend "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_fr}`,
      }),
    },
    {
      sentenceTemplate: 'She bought ___ {word}.',
      options: ['a', 'an', 'the', '—'],
      getCorrectIndex: (w) => articleIndex(w.meta.article),
      getExplanation: (w) => ({
        en: `"${w.word}" takes "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule}`,
        de: `"${w.word}" braucht "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_de}`,
        es: `"${w.word}" lleva "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_es}`,
        fr: `"${w.word}" prend "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_fr}`,
      }),
    },
    {
      sentenceTemplate: 'Have you seen ___ {word}?',
      options: ['a', 'an', 'the', '—'],
      getCorrectIndex: (w) => articleIndex(w.meta.article),
      getExplanation: (w) => ({
        en: `"${w.word}" takes "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule}`,
        de: `"${w.word}" braucht "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_de}`,
        es: `"${w.word}" lleva "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_es}`,
        fr: `"${w.word}" prend "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_fr}`,
      }),
    },
    {
      sentenceTemplate: 'There is ___ {word} on the table.',
      options: ['a', 'an', 'the', '—'],
      getCorrectIndex: (w) => articleIndex(w.meta.article),
      getExplanation: (w) => ({
        en: `"${w.word}" takes "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule}`,
        de: `"${w.word}" braucht "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_de}`,
        es: `"${w.word}" lleva "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_es}`,
        fr: `"${w.word}" prend "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_fr}`,
      }),
    },
    {
      sentenceTemplate: 'He wants ___ {word}.',
      options: ['a', 'an', 'the', '—'],
      getCorrectIndex: (w) => articleIndex(w.meta.article),
      getExplanation: (w) => ({
        en: `"${w.word}" takes "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule}`,
        de: `"${w.word}" braucht "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_de}`,
        es: `"${w.word}" lleva "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_es}`,
        fr: `"${w.word}" prend "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_fr}`,
      }),
    },
    {
      sentenceTemplate: 'We don\'t have ___ {word}.',
      options: ['a', 'an', 'the', '—'],
      getCorrectIndex: (w) => articleIndex(w.meta.article),
      getExplanation: (w) => ({
        en: `"${w.word}" takes "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule}`,
        de: `"${w.word}" braucht "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_de}`,
        es: `"${w.word}" lleva "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_es}`,
        fr: `"${w.word}" prend "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_fr}`,
      }),
    },
    {
      sentenceTemplate: 'Can you pass me ___ {word}?',
      options: ['a', 'an', 'the', '—'],
      getCorrectIndex: (w) => articleIndex(w.meta.article),
      getExplanation: (w) => ({
        en: `"${w.word}" takes "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule}`,
        de: `"${w.word}" braucht "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_de}`,
        es: `"${w.word}" lleva "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_es}`,
        fr: `"${w.word}" prend "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_fr}`,
      }),
    },
    {
      sentenceTemplate: 'They found ___ {word} in the park.',
      options: ['a', 'an', 'the', '—'],
      getCorrectIndex: (w) => articleIndex(w.meta.article),
      getExplanation: (w) => ({
        en: `"${w.word}" takes "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule}`,
        de: `"${w.word}" braucht "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_de}`,
        es: `"${w.word}" lleva "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_es}`,
        fr: `"${w.word}" prend "${ARTICLE_LABELS[articleIndex(w.meta.article)]}". ${w.meta.rule_fr}`,
      }),
    },
  ],
  words: [
    // "a" — consonant sound
    { word: 'book', meta: { article: 'a', rule: '"A" before consonant sounds.', rule_de: '"A" vor Konsonantenklang.', rule_es: '"A" antes de sonido consonante.', rule_fr: '"A" devant un son consonne.' } },
    { word: 'car', meta: { article: 'a', rule: '"A" before consonant sounds.', rule_de: '"A" vor Konsonantenklang.', rule_es: '"A" antes de sonido consonante.', rule_fr: '"A" devant un son consonne.' } },
    { word: 'dog', meta: { article: 'a', rule: '"A" before consonant sounds.', rule_de: '"A" vor Konsonantenklang.', rule_es: '"A" antes de sonido consonante.', rule_fr: '"A" devant un son consonne.' } },
    { word: 'university', meta: { article: 'a', rule: '"A" because "university" starts with /juː/ (consonant sound).', rule_de: '"A" weil "university" mit /juː/ beginnt (Konsonantenklang).', rule_es: '"A" porque "university" empieza con /juː/ (sonido consonante).', rule_fr: '"A" car "university" commence par /juː/ (son consonne).' } },
    { word: 'European country', meta: { article: 'a', rule: '"A" because "European" starts with /jʊ/ (consonant sound).', rule_de: '"A" weil "European" mit /jʊ/ beginnt (Konsonantenklang).', rule_es: '"A" porque "European" empieza con /jʊ/ (sonido consonante).', rule_fr: '"A" car "European" commence par /jʊ/ (son consonne).' } },
    { word: 'table', meta: { article: 'a', rule: '"A" before consonant sounds.', rule_de: '"A" vor Konsonantenklang.', rule_es: '"A" antes de sonido consonante.', rule_fr: '"A" devant un son consonne.' } },
    { word: 'house', meta: { article: 'a', rule: '"A" before consonant sounds.', rule_de: '"A" vor Konsonantenklang.', rule_es: '"A" antes de sonido consonante.', rule_fr: '"A" devant un son consonne.' } },
    // "an" — vowel sound
    { word: 'apple', meta: { article: 'an', rule: '"An" before vowel sounds.', rule_de: '"An" vor Vokalklang.', rule_es: '"An" antes de sonido vocal.', rule_fr: '"An" devant un son voyelle.' } },
    { word: 'umbrella', meta: { article: 'an', rule: '"An" before vowel sounds.', rule_de: '"An" vor Vokalklang.', rule_es: '"An" antes de sonido vocal.', rule_fr: '"An" devant un son voyelle.' } },
    { word: 'hour', meta: { article: 'an', rule: '"An" because "hour" has a silent h (vowel sound).', rule_de: '"An" weil "hour" ein stummes h hat (Vokalklang).', rule_es: '"An" porque "hour" tiene h muda (sonido vocal).', rule_fr: '"An" car "hour" a un h muet (son voyelle).' } },
    { word: 'honest person', meta: { article: 'an', rule: '"An" because "honest" has a silent h (vowel sound).', rule_de: '"An" weil "honest" ein stummes h hat (Vokalklang).', rule_es: '"An" porque "honest" tiene h muda (sonido vocal).', rule_fr: '"An" car "honest" a un h muet (son voyelle).' } },
    { word: 'orange', meta: { article: 'an', rule: '"An" before vowel sounds.', rule_de: '"An" vor Vokalklang.', rule_es: '"An" antes de sonido vocal.', rule_fr: '"An" devant un son voyelle.' } },
    { word: 'idea', meta: { article: 'an', rule: '"An" before vowel sounds.', rule_de: '"An" vor Vokalklang.', rule_es: '"An" antes de sonido vocal.', rule_fr: '"An" devant un son voyelle.' } },
    { word: 'elephant', meta: { article: 'an', rule: '"An" before vowel sounds.', rule_de: '"An" vor Vokalklang.', rule_es: '"An" antes de sonido vocal.', rule_fr: '"An" devant un son voyelle.' } },
    // "the" — specific / unique
    { word: 'sun', meta: { article: 'the', rule: '"The" for unique things (there is only one sun).', rule_de: '"The" fuer einzigartige Dinge (es gibt nur eine Sonne).', rule_es: '"The" para cosas unicas (solo hay un sol).', rule_fr: '"The" pour les choses uniques (il n\'y a qu\'un soleil).' } },
    { word: 'moon', meta: { article: 'the', rule: '"The" for unique things (there is only one moon).', rule_de: '"The" fuer einzigartige Dinge (es gibt nur einen Mond).', rule_es: '"The" para cosas unicas (solo hay una luna).', rule_fr: '"The" pour les choses uniques (il n\'y a qu\'une lune).' } },
    { word: 'president', meta: { article: 'the', rule: '"The" for specific, known referents.', rule_de: '"The" fuer bestimmte, bekannte Bezugspersonen.', rule_es: '"The" para referentes especificos y conocidos.', rule_fr: '"The" pour des referents specifiques et connus.' } },
    { word: 'internet', meta: { article: 'the', rule: '"The" for unique things (there is only one internet).', rule_de: '"The" fuer einzigartige Dinge (es gibt nur ein Internet).', rule_es: '"The" para cosas unicas (solo hay un internet).', rule_fr: '"The" pour les choses uniques (il n\'y a qu\'un internet).' } },
    { word: 'weather', meta: { article: 'the', rule: '"The" when referring to the weather in general context.', rule_de: '"The" wenn man sich auf das Wetter im Allgemeinen bezieht.', rule_es: '"The" al referirse al tiempo en contexto general.', rule_fr: '"The" en parlant du temps en contexte general.' } },
    { word: 'beginning', meta: { article: 'the', rule: '"The" for specific, known referents.', rule_de: '"The" fuer bestimmte, bekannte Bezugspersonen.', rule_es: '"The" para referentes especificos y conocidos.', rule_fr: '"The" pour des referents specifiques et connus.' } },
    { word: 'answer', meta: { article: 'the', rule: '"The" for specific, known referents.', rule_de: '"The" fuer bestimmte, bekannte Bezugspersonen.', rule_es: '"The" para referentes especificos y conocidos.', rule_fr: '"The" pour des referents specifiques et connus.' } },
    // "zero" — uncountable / generalizations
    { word: 'water', meta: { article: 'zero', rule: 'No article for uncountable nouns in general sense.', rule_de: 'Kein Artikel bei unzaehlbaren Nomen im allgemeinen Sinn.', rule_es: 'Sin articulo para sustantivos incontables en sentido general.', rule_fr: 'Pas d\'article pour les noms indénombrables au sens general.' } },
    { word: 'music', meta: { article: 'zero', rule: 'No article for uncountable nouns in general sense.', rule_de: 'Kein Artikel bei unzaehlbaren Nomen im allgemeinen Sinn.', rule_es: 'Sin articulo para sustantivos incontables en sentido general.', rule_fr: 'Pas d\'article pour les noms indénombrables au sens general.' } },
    { word: 'information', meta: { article: 'zero', rule: 'No article for uncountable nouns in general sense.', rule_de: 'Kein Artikel bei unzaehlbaren Nomen im allgemeinen Sinn.', rule_es: 'Sin articulo para sustantivos incontables en sentido general.', rule_fr: 'Pas d\'article pour les noms indénombrables au sens general.' } },
    { word: 'advice', meta: { article: 'zero', rule: 'No article for uncountable nouns in general sense.', rule_de: 'Kein Artikel bei unzaehlbaren Nomen im allgemeinen Sinn.', rule_es: 'Sin articulo para sustantivos incontables en sentido general.', rule_fr: 'Pas d\'article pour les noms indénombrables au sens general.' } },
    { word: 'furniture', meta: { article: 'zero', rule: 'No article for uncountable nouns in general sense.', rule_de: 'Kein Artikel bei unzaehlbaren Nomen im allgemeinen Sinn.', rule_es: 'Sin articulo para sustantivos incontables en sentido general.', rule_fr: 'Pas d\'article pour les noms indénombrables au sens general.' } },
    { word: 'homework', meta: { article: 'zero', rule: 'No article for uncountable nouns in general sense.', rule_de: 'Kein Artikel bei unzaehlbaren Nomen im allgemeinen Sinn.', rule_es: 'Sin articulo para sustantivos incontables en sentido general.', rule_fr: 'Pas d\'article pour les noms indénombrables au sens general.' } },
    { word: 'luggage', meta: { article: 'zero', rule: 'No article for uncountable nouns in general sense.', rule_de: 'Kein Artikel bei unzaehlbaren Nomen im allgemeinen Sinn.', rule_es: 'Sin articulo para sustantivos incontables en sentido general.', rule_fr: 'Pas d\'article pour les noms indénombrables au sens general.' } },
  ],
};
