import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

function pronomIndex(pronom: string): number {
  return pronom === 'y' ? 0 : 1;
}

export const pronomsYEnTemplates: GrammarTemplateSet = {
  topicType: 'pronoms_y_en',
  templates: [
    {
      sentenceTemplate: 'Il pense {word}. → Il ___ pense.',
      options: ['y', 'en'],
      getCorrectIndex: (w) => pronomIndex(w.meta.pronom),
      getExplanation: (w) => ({
        en: w.meta.pronom === 'y'
          ? `"Y" replaces "à + noun": ${w.word} → y.`
          : `"En" replaces "de + noun": ${w.word} → en.`,
        de: w.meta.pronom === 'y'
          ? `"Y" ersetzt "à + Nomen": ${w.word} → y.`
          : `"En" ersetzt "de + Nomen": ${w.word} → en.`,
        es: w.meta.pronom === 'y'
          ? `"Y" reemplaza "à + sustantivo": ${w.word} → y.`
          : `"En" reemplaza "de + sustantivo": ${w.word} → en.`,
        fr: w.meta.pronom === 'y'
          ? `"Y" remplace "à + nom" : ${w.word} → y.`
          : `"En" remplace "de + nom" : ${w.word} → en.`,
      }),
    },
    {
      sentenceTemplate: 'Elle parle {word}. → Elle ___ parle.',
      options: ['y', 'en'],
      getCorrectIndex: (w) => pronomIndex(w.meta.pronom),
      getExplanation: (w) => ({
        en: w.meta.pronom === 'y'
          ? `"Y" replaces a place or "à + noun": ${w.word}.`
          : `"En" replaces "de + noun" or a partitive: ${w.word}.`,
        de: w.meta.pronom === 'y'
          ? `"Y" ersetzt einen Ort oder "à + Nomen": ${w.word}.`
          : `"En" ersetzt "de + Nomen" oder einen Teilungsartikel: ${w.word}.`,
        es: w.meta.pronom === 'y'
          ? `"Y" reemplaza un lugar o "à + sustantivo": ${w.word}.`
          : `"En" reemplaza "de + sustantivo" o un partitivo: ${w.word}.`,
        fr: w.meta.pronom === 'y'
          ? `"Y" remplace un lieu ou "à + nom" : ${w.word}.`
          : `"En" remplace "de + nom" ou un partitif : ${w.word}.`,
      }),
    },
    {
      sentenceTemplate: 'Nous allons {word}. → Nous ___ allons.',
      options: ['y', 'en'],
      getCorrectIndex: (w) => pronomIndex(w.meta.pronom),
      getExplanation: (w) => ({
        en: w.meta.pronom === 'y'
          ? `"Y" replaces a destination or "à + place": ${w.word}.`
          : `"En" replaces origin "de + place": ${w.word}.`,
        de: w.meta.pronom === 'y'
          ? `"Y" ersetzt ein Ziel oder "à + Ort": ${w.word}.`
          : `"En" ersetzt Herkunft "de + Ort": ${w.word}.`,
        es: w.meta.pronom === 'y'
          ? `"Y" reemplaza un destino o "à + lugar": ${w.word}.`
          : `"En" reemplaza origen "de + lugar": ${w.word}.`,
        fr: w.meta.pronom === 'y'
          ? `"Y" remplace une destination ou "à + lieu" : ${w.word}.`
          : `"En" remplace la provenance "de + lieu" : ${w.word}.`,
      }),
    },
    {
      sentenceTemplate: 'Tu as besoin {word} ? → Tu ___ as besoin ?',
      options: ['y', 'en'],
      getCorrectIndex: (w) => pronomIndex(w.meta.pronom),
      getExplanation: (w) => ({
        en: w.meta.pronom === 'y'
          ? `"Y" for "à" complements: ${w.word} → y.`
          : `"En" for "de" complements (avoir besoin de): ${w.word} → en.`,
        de: w.meta.pronom === 'y'
          ? `"Y" für "à"-Ergänzungen: ${w.word} → y.`
          : `"En" für "de"-Ergänzungen (avoir besoin de): ${w.word} → en.`,
        es: w.meta.pronom === 'y'
          ? `"Y" para complementos con "à": ${w.word} → y.`
          : `"En" para complementos con "de" (avoir besoin de): ${w.word} → en.`,
        fr: w.meta.pronom === 'y'
          ? `"Y" pour les compléments en "à" : ${w.word} → y.`
          : `"En" pour les compléments en "de" (avoir besoin de) : ${w.word} → en.`,
      }),
    },
    {
      sentenceTemplate: 'Je m\'intéresse {word}. → Je m\'___ intéresse.',
      options: ['y', 'en'],
      getCorrectIndex: (w) => pronomIndex(w.meta.pronom),
      getExplanation: (w) => ({
        en: w.meta.pronom === 'y'
          ? `"S'intéresser à" → "y": ${w.word}.`
          : `"En" replaces "de + noun": ${w.word}.`,
        de: w.meta.pronom === 'y'
          ? `"S'intéresser à" → "y": ${w.word}.`
          : `"En" ersetzt "de + Nomen": ${w.word}.`,
        es: w.meta.pronom === 'y'
          ? `"S'intéresser à" → "y": ${w.word}.`
          : `"En" reemplaza "de + sustantivo": ${w.word}.`,
        fr: w.meta.pronom === 'y'
          ? `"S'intéresser à" → "y" : ${w.word}.`
          : `"En" remplace "de + nom" : ${w.word}.`,
      }),
    },
    {
      sentenceTemplate: 'Ils reviennent {word}. → Ils ___ reviennent.',
      options: ['y', 'en'],
      getCorrectIndex: (w) => pronomIndex(w.meta.pronom),
      getExplanation: (w) => ({
        en: w.meta.pronom === 'y'
          ? `"Y" replaces a place (going to): ${w.word}.`
          : `"En" replaces a place (coming from "de"): ${w.word}.`,
        de: w.meta.pronom === 'y'
          ? `"Y" ersetzt einen Ort (Hinbewegung): ${w.word}.`
          : `"En" ersetzt einen Ort (Herkunft "de"): ${w.word}.`,
        es: w.meta.pronom === 'y'
          ? `"Y" reemplaza un lugar (ir a): ${w.word}.`
          : `"En" reemplaza un lugar (venir de): ${w.word}.`,
        fr: w.meta.pronom === 'y'
          ? `"Y" remplace un lieu (direction) : ${w.word}.`
          : `"En" remplace un lieu (provenance "de") : ${w.word}.`,
      }),
    },
  ],
  words: [
    // y — replaces "à + noun" or place
    { word: 'à Paris', meta: { pronom: 'y' } },
    { word: 'à l\'école', meta: { pronom: 'y' } },
    { word: 'au cinéma', meta: { pronom: 'y' } },
    { word: 'à cette idée', meta: { pronom: 'y' } },
    { word: 'à ce projet', meta: { pronom: 'y' } },
    { word: 'au restaurant', meta: { pronom: 'y' } },
    { word: 'à la maison', meta: { pronom: 'y' } },
    { word: 'en France', meta: { pronom: 'y' } },
    { word: 'à la réunion', meta: { pronom: 'y' } },
    { word: 'au bureau', meta: { pronom: 'y' } },
    { word: 'à l\'hôpital', meta: { pronom: 'y' } },
    { word: 'au marché', meta: { pronom: 'y' } },
    { word: 'à ce problème', meta: { pronom: 'y' } },
    // en — replaces "de + noun", partitive, quantity
    { word: 'du café', meta: { pronom: 'en' } },
    { word: 'de ce livre', meta: { pronom: 'en' } },
    { word: 'de la musique', meta: { pronom: 'en' } },
    { word: 'des vacances', meta: { pronom: 'en' } },
    { word: 'de Paris', meta: { pronom: 'en' } },
    { word: 'de ce problème', meta: { pronom: 'en' } },
    { word: 'du chocolat', meta: { pronom: 'en' } },
    { word: 'de l\'argent', meta: { pronom: 'en' } },
    { word: 'de ses études', meta: { pronom: 'en' } },
    { word: 'de cette histoire', meta: { pronom: 'en' } },
    { word: 'du travail', meta: { pronom: 'en' } },
    { word: 'de la France', meta: { pronom: 'en' } },
  ],
};
