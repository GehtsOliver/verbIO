import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

function partitifIndex(meta: Record<string, string>): number {
  // 0 = du (m, no vowel), 1 = de la (f, no vowel), 2 = de l' (vowel), 3 = des (pl)
  if (meta.nombre === 'pl') return 3;
  if (meta.voyelle === 'oui') return 2;
  return meta.genre === 'm' ? 0 : 1;
}

export const partitifTemplates: GrammarTemplateSet = {
  topicType: 'partitifs',
  templates: [
    {
      sentenceTemplate: 'Je voudrais ___ {word}.',
      options: ['du', 'de la', "de l'", 'des'],
      getCorrectIndex: (w) => partitifIndex(w.meta),
      getExplanation: (w) => {
        const arts = ['du', 'de la', "de l'", 'des'];
        const art = arts[partitifIndex(w.meta)];
        return {
          en: `Partitive article for "${w.word}": ${art}. ${w.meta.voyelle === 'oui' ? '"De l\'" before a vowel.' : w.meta.nombre === 'pl' ? '"Des" for plural.' : w.meta.genre === 'm' ? '"Du" for masculine.' : '"De la" for feminine.'}`,
          de: `Teilungsartikel für "${w.word}": ${art}. ${w.meta.voyelle === 'oui' ? '"De l\'" vor Vokal.' : w.meta.nombre === 'pl' ? '"Des" für Plural.' : w.meta.genre === 'm' ? '"Du" für Maskulinum.' : '"De la" für Femininum.'}`,
          es: `Artículo partitivo para "${w.word}": ${art}. ${w.meta.voyelle === 'oui' ? '"De l\'" ante vocal.' : w.meta.nombre === 'pl' ? '"Des" para plural.' : w.meta.genre === 'm' ? '"Du" para masculino.' : '"De la" para femenino.'}`,
          fr: `Article partitif pour "${w.word}" : ${art}. ${w.meta.voyelle === 'oui' ? '"De l\'" devant une voyelle.' : w.meta.nombre === 'pl' ? '"Des" pour le pluriel.' : w.meta.genre === 'm' ? '"Du" pour le masculin.' : '"De la" pour le féminin.'}`,
        };
      },
    },
    {
      sentenceTemplate: 'Il y a ___ {word} dans le frigo.',
      options: ['du', 'de la', "de l'", 'des'],
      getCorrectIndex: (w) => partitifIndex(w.meta),
      getExplanation: (w) => {
        const arts = ['du', 'de la', "de l'", 'des'];
        const art = arts[partitifIndex(w.meta)];
        return {
          en: `"${w.word}" takes the partitive ${art}.`,
          de: `"${w.word}" nimmt den Teilungsartikel ${art}.`,
          es: `"${w.word}" lleva el partitivo ${art}.`,
          fr: `"${w.word}" prend le partitif ${art}.`,
        };
      },
    },
    {
      sentenceTemplate: 'Tu veux ___ {word} ?',
      options: ['du', 'de la', "de l'", 'des'],
      getCorrectIndex: (w) => partitifIndex(w.meta),
      getExplanation: (w) => {
        const arts = ['du', 'de la', "de l'", 'des'];
        const art = arts[partitifIndex(w.meta)];
        return {
          en: `Partitive with "vouloir": ${art} ${w.word}.`,
          de: `Teilungsartikel mit "vouloir": ${art} ${w.word}.`,
          es: `Partitivo con "vouloir": ${art} ${w.word}.`,
          fr: `Partitif avec "vouloir" : ${art} ${w.word}.`,
        };
      },
    },
    {
      sentenceTemplate: 'Elle mange ___ {word} au petit-déjeuner.',
      options: ['du', 'de la', "de l'", 'des'],
      getCorrectIndex: (w) => partitifIndex(w.meta),
      getExplanation: (w) => {
        const arts = ['du', 'de la', "de l'", 'des'];
        const art = arts[partitifIndex(w.meta)];
        return {
          en: `With food, use the partitive: ${art} ${w.word}.`,
          de: `Bei Lebensmitteln den Teilungsartikel verwenden: ${art} ${w.word}.`,
          es: `Con alimentos, se usa el partitivo: ${art} ${w.word}.`,
          fr: `Avec les aliments, on utilise le partitif : ${art} ${w.word}.`,
        };
      },
    },
    {
      sentenceTemplate: 'Nous avons acheté ___ {word}.',
      options: ['du', 'de la', "de l'", 'des'],
      getCorrectIndex: (w) => partitifIndex(w.meta),
      getExplanation: (w) => {
        const arts = ['du', 'de la', "de l'", 'des'];
        const art = arts[partitifIndex(w.meta)];
        return {
          en: `Buying an unspecified quantity: ${art} ${w.word}.`,
          de: `Unbestimmte Menge kaufen: ${art} ${w.word}.`,
          es: `Comprar una cantidad indeterminada: ${art} ${w.word}.`,
          fr: `Acheter une quantité indéterminée : ${art} ${w.word}.`,
        };
      },
    },
    {
      sentenceTemplate: 'Il faut ___ {word} pour la recette.',
      options: ['du', 'de la', "de l'", 'des'],
      getCorrectIndex: (w) => partitifIndex(w.meta),
      getExplanation: (w) => {
        const arts = ['du', 'de la', "de l'", 'des'];
        const art = arts[partitifIndex(w.meta)];
        return {
          en: `Recipe ingredient (some of): ${art} ${w.word}.`,
          de: `Zutat (etwas davon): ${art} ${w.word}.`,
          es: `Ingrediente (algo de): ${art} ${w.word}.`,
          fr: `Ingrédient (une certaine quantité de) : ${art} ${w.word}.`,
        };
      },
    },
  ],
  words: [
    // masculine, no vowel → du
    { word: 'pain', meta: { genre: 'm', nombre: 'sg', voyelle: 'non' } },
    { word: 'fromage', meta: { genre: 'm', nombre: 'sg', voyelle: 'non' } },
    { word: 'riz', meta: { genre: 'm', nombre: 'sg', voyelle: 'non' } },
    { word: 'lait', meta: { genre: 'm', nombre: 'sg', voyelle: 'non' } },
    { word: 'beurre', meta: { genre: 'm', nombre: 'sg', voyelle: 'non' } },
    { word: 'chocolat', meta: { genre: 'm', nombre: 'sg', voyelle: 'non' } },
    { word: 'sucre', meta: { genre: 'm', nombre: 'sg', voyelle: 'non' } },
    // feminine, no vowel → de la
    { word: 'viande', meta: { genre: 'f', nombre: 'sg', voyelle: 'non' } },
    { word: 'confiture', meta: { genre: 'f', nombre: 'sg', voyelle: 'non' } },
    { word: 'salade', meta: { genre: 'f', nombre: 'sg', voyelle: 'non' } },
    { word: 'soupe', meta: { genre: 'f', nombre: 'sg', voyelle: 'non' } },
    { word: 'farine', meta: { genre: 'f', nombre: 'sg', voyelle: 'non' } },
    { word: 'crème', meta: { genre: 'f', nombre: 'sg', voyelle: 'non' } },
    { word: 'moutarde', meta: { genre: 'f', nombre: 'sg', voyelle: 'non' } },
    // vowel → de l'
    { word: 'eau', meta: { genre: 'f', nombre: 'sg', voyelle: 'oui' } },
    { word: 'huile', meta: { genre: 'f', nombre: 'sg', voyelle: 'oui' } },
    { word: 'argent', meta: { genre: 'm', nombre: 'sg', voyelle: 'oui' } },
    { word: 'air', meta: { genre: 'm', nombre: 'sg', voyelle: 'oui' } },
    { word: 'énergie', meta: { genre: 'f', nombre: 'sg', voyelle: 'oui' } },
    { word: 'ail', meta: { genre: 'm', nombre: 'sg', voyelle: 'oui' } },
    // plural → des
    { word: 'légumes', meta: { genre: 'm', nombre: 'pl', voyelle: 'non' } },
    { word: 'fruits', meta: { genre: 'm', nombre: 'pl', voyelle: 'non' } },
    { word: 'pâtes', meta: { genre: 'f', nombre: 'pl', voyelle: 'non' } },
    { word: 'tomates', meta: { genre: 'f', nombre: 'pl', voyelle: 'non' } },
    { word: 'œufs', meta: { genre: 'm', nombre: 'pl', voyelle: 'oui' } },
  ],
};
