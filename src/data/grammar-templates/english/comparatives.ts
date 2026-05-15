import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

function formIndex(f: string): number {
  return f === 'er' ? 0 : f === 'more' ? 1 : 2; // 2 = irregular
}

export const comparativesTemplates: GrammarTemplateSet = {
  topicType: 'comparatives',
  templates: [
    {
      sentenceTemplate: 'This is ___ than that. ({word})',
      options: ['-er form', 'more + adj', 'irregular form'],
      getCorrectIndex: (w) => formIndex(w.meta.form),
      getExplanation: (w) => ({
        en: `"${w.word}" → comparative: "${w.meta.comparative}". ${w.meta.form === 'er' ? 'Short adjectives (1-2 syllables) add -er.' : w.meta.form === 'more' ? 'Long adjectives (2+ syllables) use "more".' : 'This adjective has an irregular comparative form.'}`,
        de: `"${w.word}" → Komparativ: "${w.meta.comparative}". ${w.meta.form === 'er' ? 'Kurze Adjektive (1-2 Silben) bekommen -er.' : w.meta.form === 'more' ? 'Lange Adjektive (2+ Silben) verwenden "more".' : 'Dieses Adjektiv hat eine unregelmaessige Komparativform.'}`,
        es: `"${w.word}" → comparativo: "${w.meta.comparative}". ${w.meta.form === 'er' ? 'Adjetivos cortos (1-2 silabas) anaden -er.' : w.meta.form === 'more' ? 'Adjetivos largos (2+ silabas) usan "more".' : 'Este adjetivo tiene una forma comparativa irregular.'}`,
        fr: `"${w.word}" → comparatif : "${w.meta.comparative}". ${w.meta.form === 'er' ? 'Les adjectifs courts (1-2 syllabes) ajoutent -er.' : w.meta.form === 'more' ? 'Les adjectifs longs (2+ syllabes) utilisent "more".' : 'Cet adjectif a une forme comparative irreguliere.'}`,
      }),
    },
    {
      sentenceTemplate: 'She is the ___ in the class. ({word})',
      options: ['-est form', 'most + adj', 'irregular form'],
      getCorrectIndex: (w) => formIndex(w.meta.form),
      getExplanation: (w) => ({
        en: `"${w.word}" → superlative: "${w.meta.superlative}". ${w.meta.form === 'er' ? 'Short adjectives add -est for superlative.' : w.meta.form === 'more' ? 'Long adjectives use "most" for superlative.' : 'This adjective has an irregular superlative form.'}`,
        de: `"${w.word}" → Superlativ: "${w.meta.superlative}". ${w.meta.form === 'er' ? 'Kurze Adjektive bekommen -est im Superlativ.' : w.meta.form === 'more' ? 'Lange Adjektive verwenden "most" im Superlativ.' : 'Dieses Adjektiv hat eine unregelmaessige Superlativform.'}`,
        es: `"${w.word}" → superlativo: "${w.meta.superlative}". ${w.meta.form === 'er' ? 'Adjetivos cortos anaden -est para el superlativo.' : w.meta.form === 'more' ? 'Adjetivos largos usan "most" para el superlativo.' : 'Este adjetivo tiene una forma superlativa irregular.'}`,
        fr: `"${w.word}" → superlatif : "${w.meta.superlative}". ${w.meta.form === 'er' ? 'Les adjectifs courts ajoutent -est au superlatif.' : w.meta.form === 'more' ? 'Les adjectifs longs utilisent "most" au superlatif.' : 'Cet adjectif a une forme superlative irreguliere.'}`,
      }),
    },
    {
      sentenceTemplate: 'My house is ___ than yours. ({word})',
      options: ['-er form', 'more + adj', 'irregular form'],
      getCorrectIndex: (w) => formIndex(w.meta.form),
      getExplanation: (w) => ({
        en: `"${w.word}" → comparative: "${w.meta.comparative}". ${w.meta.form === 'er' ? 'Short adjectives add -er.' : w.meta.form === 'more' ? 'Long adjectives use "more".' : 'Irregular form.'}`,
        de: `"${w.word}" → Komparativ: "${w.meta.comparative}". ${w.meta.form === 'er' ? 'Kurze Adjektive bekommen -er.' : w.meta.form === 'more' ? 'Lange Adjektive verwenden "more".' : 'Unregelmaessige Form.'}`,
        es: `"${w.word}" → comparativo: "${w.meta.comparative}". ${w.meta.form === 'er' ? 'Adjetivos cortos anaden -er.' : w.meta.form === 'more' ? 'Adjetivos largos usan "more".' : 'Forma irregular.'}`,
        fr: `"${w.word}" → comparatif : "${w.meta.comparative}". ${w.meta.form === 'er' ? 'Les adjectifs courts ajoutent -er.' : w.meta.form === 'more' ? 'Les adjectifs longs utilisent "more".' : 'Forme irreguliere.'}`,
      }),
    },
    {
      sentenceTemplate: 'This is the ___ movie I have ever seen. ({word})',
      options: ['-est form', 'most + adj', 'irregular form'],
      getCorrectIndex: (w) => formIndex(w.meta.form),
      getExplanation: (w) => ({
        en: `"${w.word}" → superlative: "${w.meta.superlative}". ${w.meta.form === 'er' ? 'Short adjectives add -est.' : w.meta.form === 'more' ? 'Long adjectives use "most".' : 'Irregular form.'}`,
        de: `"${w.word}" → Superlativ: "${w.meta.superlative}". ${w.meta.form === 'er' ? 'Kurze Adjektive bekommen -est.' : w.meta.form === 'more' ? 'Lange Adjektive verwenden "most".' : 'Unregelmaessige Form.'}`,
        es: `"${w.word}" → superlativo: "${w.meta.superlative}". ${w.meta.form === 'er' ? 'Adjetivos cortos anaden -est.' : w.meta.form === 'more' ? 'Adjetivos largos usan "most".' : 'Forma irregular.'}`,
        fr: `"${w.word}" → superlatif : "${w.meta.superlative}". ${w.meta.form === 'er' ? 'Les adjectifs courts ajoutent -est.' : w.meta.form === 'more' ? 'Les adjectifs longs utilisent "most".' : 'Forme irreguliere.'}`,
      }),
    },
    {
      sentenceTemplate: 'He runs ___ than his brother. ({word})',
      options: ['-er form', 'more + adj', 'irregular form'],
      getCorrectIndex: (w) => formIndex(w.meta.form),
      getExplanation: (w) => ({
        en: `"${w.word}" → comparative: "${w.meta.comparative}". ${w.meta.form === 'er' ? 'Short adjectives add -er.' : w.meta.form === 'more' ? 'Long adjectives use "more".' : 'Irregular form.'}`,
        de: `"${w.word}" → Komparativ: "${w.meta.comparative}". ${w.meta.form === 'er' ? 'Kurze Adjektive bekommen -er.' : w.meta.form === 'more' ? 'Lange Adjektive verwenden "more".' : 'Unregelmaessige Form.'}`,
        es: `"${w.word}" → comparativo: "${w.meta.comparative}". ${w.meta.form === 'er' ? 'Adjetivos cortos anaden -er.' : w.meta.form === 'more' ? 'Adjetivos largos usan "more".' : 'Forma irregular.'}`,
        fr: `"${w.word}" → comparatif : "${w.meta.comparative}". ${w.meta.form === 'er' ? 'Les adjectifs courts ajoutent -er.' : w.meta.form === 'more' ? 'Les adjectifs longs utilisent "more".' : 'Forme irreguliere.'}`,
      }),
    },
    {
      sentenceTemplate: 'That was the ___ day of my life. ({word})',
      options: ['-est form', 'most + adj', 'irregular form'],
      getCorrectIndex: (w) => formIndex(w.meta.form),
      getExplanation: (w) => ({
        en: `"${w.word}" → superlative: "${w.meta.superlative}". ${w.meta.form === 'er' ? 'Short adjectives add -est.' : w.meta.form === 'more' ? 'Long adjectives use "most".' : 'Irregular form.'}`,
        de: `"${w.word}" → Superlativ: "${w.meta.superlative}". ${w.meta.form === 'er' ? 'Kurze Adjektive bekommen -est.' : w.meta.form === 'more' ? 'Lange Adjektive verwenden "most".' : 'Unregelmaessige Form.'}`,
        es: `"${w.word}" → superlativo: "${w.meta.superlative}". ${w.meta.form === 'er' ? 'Adjetivos cortos anaden -est.' : w.meta.form === 'more' ? 'Adjetivos largos usan "most".' : 'Forma irregular.'}`,
        fr: `"${w.word}" → superlatif : "${w.meta.superlative}". ${w.meta.form === 'er' ? 'Les adjectifs courts ajoutent -est.' : w.meta.form === 'more' ? 'Les adjectifs longs utilisent "most".' : 'Forme irreguliere.'}`,
      }),
    },
  ],
  words: [
    // -er/-est (short adjectives)
    { word: 'tall', meta: { form: 'er', comparative: 'taller', superlative: 'tallest' } },
    { word: 'short', meta: { form: 'er', comparative: 'shorter', superlative: 'shortest' } },
    { word: 'fast', meta: { form: 'er', comparative: 'faster', superlative: 'fastest' } },
    { word: 'slow', meta: { form: 'er', comparative: 'slower', superlative: 'slowest' } },
    { word: 'old', meta: { form: 'er', comparative: 'older', superlative: 'oldest' } },
    { word: 'young', meta: { form: 'er', comparative: 'younger', superlative: 'youngest' } },
    { word: 'cheap', meta: { form: 'er', comparative: 'cheaper', superlative: 'cheapest' } },
    { word: 'clean', meta: { form: 'er', comparative: 'cleaner', superlative: 'cleanest' } },
    { word: 'cold', meta: { form: 'er', comparative: 'colder', superlative: 'coldest' } },
    { word: 'warm', meta: { form: 'er', comparative: 'warmer', superlative: 'warmest' } },
    { word: 'long', meta: { form: 'er', comparative: 'longer', superlative: 'longest' } },
    // more/most (long adjectives)
    { word: 'beautiful', meta: { form: 'more', comparative: 'more beautiful', superlative: 'most beautiful' } },
    { word: 'expensive', meta: { form: 'more', comparative: 'more expensive', superlative: 'most expensive' } },
    { word: 'interesting', meta: { form: 'more', comparative: 'more interesting', superlative: 'most interesting' } },
    { word: 'comfortable', meta: { form: 'more', comparative: 'more comfortable', superlative: 'most comfortable' } },
    { word: 'difficult', meta: { form: 'more', comparative: 'more difficult', superlative: 'most difficult' } },
    { word: 'important', meta: { form: 'more', comparative: 'more important', superlative: 'most important' } },
    { word: 'dangerous', meta: { form: 'more', comparative: 'more dangerous', superlative: 'most dangerous' } },
    { word: 'intelligent', meta: { form: 'more', comparative: 'more intelligent', superlative: 'most intelligent' } },
    { word: 'popular', meta: { form: 'more', comparative: 'more popular', superlative: 'most popular' } },
    // Irregular
    { word: 'good', meta: { form: 'irregular', comparative: 'better', superlative: 'best' } },
    { word: 'bad', meta: { form: 'irregular', comparative: 'worse', superlative: 'worst' } },
    { word: 'far', meta: { form: 'irregular', comparative: 'farther', superlative: 'farthest' } },
    { word: 'little', meta: { form: 'irregular', comparative: 'less', superlative: 'least' } },
    { word: 'much', meta: { form: 'irregular', comparative: 'more', superlative: 'most' } },
  ],
};
