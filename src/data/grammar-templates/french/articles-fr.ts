import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

function defArticleIndex(meta: Record<string, string>): number {
  if (meta.nombre === 'pl') return 2; // les
  return meta.genre === 'm' ? 0 : 1; // le / la
}

function indefArticleIndex(meta: Record<string, string>): number {
  if (meta.nombre === 'pl') return 2; // des
  return meta.genre === 'm' ? 0 : 1; // un / une
}

function articleLabel(meta: Record<string, string>): { en: string; de: string; es: string; fr: string } {
  if (meta.nombre === 'pl') {
    return {
      en: 'plural',
      de: 'Plural',
      es: 'plural',
      fr: 'pluriel',
    };
  }
  if (meta.genre === 'm') {
    return {
      en: 'masculine singular',
      de: 'maskulin Singular',
      es: 'masculino singular',
      fr: 'masculin singulier',
    };
  }
  return {
    en: 'feminine singular',
    de: 'feminin Singular',
    es: 'femenino singular',
    fr: 'féminin singulier',
  };
}

export const articlesFrTemplates: GrammarTemplateSet = {
  topicType: 'articles_fr',
  templates: [
    {
      sentenceTemplate: '___ {word} est sur la table.',
      options: ['Le', 'La', 'Les'],
      getCorrectIndex: (w) => defArticleIndex(w.meta),
      getExplanation: (w) => {
        const lbl = articleLabel(w.meta);
        const arts = ['le', 'la', 'les'];
        const art = arts[defArticleIndex(w.meta)];
        return {
          en: `"${w.word}" is ${lbl.en}: ${art} ${w.word}.`,
          de: `"${w.word}" ist ${lbl.de}: ${art} ${w.word}.`,
          es: `"${w.word}" es ${lbl.es}: ${art} ${w.word}.`,
          fr: `"${w.word}" est ${lbl.fr} : ${art} ${w.word}.`,
        };
      },
    },
    {
      sentenceTemplate: "J'aime ___ {word}.",
      options: ['le', 'la', 'les'],
      getCorrectIndex: (w) => defArticleIndex(w.meta),
      getExplanation: (w) => {
        const lbl = articleLabel(w.meta);
        const arts = ['le', 'la', 'les'];
        const art = arts[defArticleIndex(w.meta)];
        return {
          en: `After "aimer", use definite article. "${w.word}" is ${lbl.en}: ${art} ${w.word}.`,
          de: `Nach "aimer" steht der bestimmte Artikel. "${w.word}" ist ${lbl.de}: ${art} ${w.word}.`,
          es: `Después de "aimer", se usa el artículo definido. "${w.word}" es ${lbl.es}: ${art} ${w.word}.`,
          fr: `Après "aimer", on utilise l'article défini. "${w.word}" est ${lbl.fr} : ${art} ${w.word}.`,
        };
      },
    },
    {
      sentenceTemplate: 'Il y a ___ {word} dans le jardin.',
      options: ['un', 'une', 'des'],
      getCorrectIndex: (w) => indefArticleIndex(w.meta),
      getExplanation: (w) => {
        const lbl = articleLabel(w.meta);
        const arts = ['un', 'une', 'des'];
        const art = arts[indefArticleIndex(w.meta)];
        return {
          en: `Indefinite article for ${lbl.en}: ${art} ${w.word}.`,
          de: `Unbestimmter Artikel für ${lbl.de}: ${art} ${w.word}.`,
          es: `Artículo indefinido para ${lbl.es}: ${art} ${w.word}.`,
          fr: `Article indéfini pour le ${lbl.fr} : ${art} ${w.word}.`,
        };
      },
    },
    {
      sentenceTemplate: 'Je cherche ___ {word}.',
      options: ['un', 'une', 'des'],
      getCorrectIndex: (w) => indefArticleIndex(w.meta),
      getExplanation: (w) => {
        const lbl = articleLabel(w.meta);
        const arts = ['un', 'une', 'des'];
        const art = arts[indefArticleIndex(w.meta)];
        return {
          en: `Indefinite article (unspecified): ${art} ${w.word} (${lbl.en}).`,
          de: `Unbestimmter Artikel (unspezifisch): ${art} ${w.word} (${lbl.de}).`,
          es: `Artículo indefinido (no específico): ${art} ${w.word} (${lbl.es}).`,
          fr: `Article indéfini (non spécifique) : ${art} ${w.word} (${lbl.fr}).`,
        };
      },
    },
    {
      sentenceTemplate: 'Où est ___ {word} ?',
      options: ['le', 'la', 'les'],
      getCorrectIndex: (w) => defArticleIndex(w.meta),
      getExplanation: (w) => {
        const lbl = articleLabel(w.meta);
        const arts = ['le', 'la', 'les'];
        const art = arts[defArticleIndex(w.meta)];
        return {
          en: `Definite article (specific item): ${art} ${w.word} (${lbl.en}).`,
          de: `Bestimmter Artikel (bestimmtes Objekt): ${art} ${w.word} (${lbl.de}).`,
          es: `Artículo definido (objeto específico): ${art} ${w.word} (${lbl.es}).`,
          fr: `Article défini (objet spécifique) : ${art} ${w.word} (${lbl.fr}).`,
        };
      },
    },
    {
      sentenceTemplate: 'Elle a acheté ___ {word}.',
      options: ['un', 'une', 'des'],
      getCorrectIndex: (w) => indefArticleIndex(w.meta),
      getExplanation: (w) => {
        const lbl = articleLabel(w.meta);
        const arts = ['un', 'une', 'des'];
        const art = arts[indefArticleIndex(w.meta)];
        return {
          en: `Indefinite article after "acheter": ${art} ${w.word} (${lbl.en}).`,
          de: `Unbestimmter Artikel nach "acheter": ${art} ${w.word} (${lbl.de}).`,
          es: `Artículo indefinido tras "acheter": ${art} ${w.word} (${lbl.es}).`,
          fr: `Article indéfini après "acheter" : ${art} ${w.word} (${lbl.fr}).`,
        };
      },
    },
  ],
  words: [
    // masculine singular
    { word: 'chat', meta: { genre: 'm', nombre: 'sg' } },
    { word: 'chien', meta: { genre: 'm', nombre: 'sg' } },
    { word: 'livre', meta: { genre: 'm', nombre: 'sg' } },
    { word: 'jardin', meta: { genre: 'm', nombre: 'sg' } },
    { word: 'vélo', meta: { genre: 'm', nombre: 'sg' } },
    { word: 'arbre', meta: { genre: 'm', nombre: 'sg' } },
    { word: 'film', meta: { genre: 'm', nombre: 'sg' } },
    { word: 'restaurant', meta: { genre: 'm', nombre: 'sg' } },
    { word: 'bureau', meta: { genre: 'm', nombre: 'sg' } },
    { word: 'chapeau', meta: { genre: 'm', nombre: 'sg' } },
    // feminine singular
    { word: 'maison', meta: { genre: 'f', nombre: 'sg' } },
    { word: 'voiture', meta: { genre: 'f', nombre: 'sg' } },
    { word: 'table', meta: { genre: 'f', nombre: 'sg' } },
    { word: 'fleur', meta: { genre: 'f', nombre: 'sg' } },
    { word: 'école', meta: { genre: 'f', nombre: 'sg' } },
    { word: 'rue', meta: { genre: 'f', nombre: 'sg' } },
    { word: 'chaise', meta: { genre: 'f', nombre: 'sg' } },
    { word: 'pomme', meta: { genre: 'f', nombre: 'sg' } },
    { word: 'lettre', meta: { genre: 'f', nombre: 'sg' } },
    { word: 'clé', meta: { genre: 'f', nombre: 'sg' } },
    // plural
    { word: 'enfants', meta: { genre: 'm', nombre: 'pl' } },
    { word: 'maisons', meta: { genre: 'f', nombre: 'pl' } },
    { word: 'livres', meta: { genre: 'm', nombre: 'pl' } },
    { word: 'fleurs', meta: { genre: 'f', nombre: 'pl' } },
    { word: 'chats', meta: { genre: 'm', nombre: 'pl' } },
    { word: 'voitures', meta: { genre: 'f', nombre: 'pl' } },
    { word: 'arbres', meta: { genre: 'm', nombre: 'pl' } },
    { word: 'chaises', meta: { genre: 'f', nombre: 'pl' } },
    { word: 'films', meta: { genre: 'm', nombre: 'pl' } },
    { word: 'pommes', meta: { genre: 'f', nombre: 'pl' } },
  ],
};
