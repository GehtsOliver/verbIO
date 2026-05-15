import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

function auxIndex(aux: string): number {
  return aux === 'etre' ? 0 : 1;
}

export const etreAvoirTemplates: GrammarTemplateSet = {
  topicType: 'etre_avoir',
  templates: [
    {
      sentenceTemplate: "Il ___ {word}.",
      options: ['est', 'a'],
      getCorrectIndex: (w) => auxIndex(w.meta.aux),
      getExplanation: (w) => ({
        en: w.meta.aux === 'etre'
          ? `Verbs of movement/state change use "être": il est ${w.word}.`
          : `Transitive verbs use "avoir": il a ${w.word}.`,
        de: w.meta.aux === 'etre'
          ? `Verben der Bewegung/Zustandsänderung bilden das Passé composé mit "être": il est ${w.word}.`
          : `Transitive Verben bilden das Passé composé mit "avoir": il a ${w.word}.`,
        es: w.meta.aux === 'etre'
          ? `Los verbos de movimiento/cambio de estado usan "être": il est ${w.word}.`
          : `Los verbos transitivos usan "avoir": il a ${w.word}.`,
        fr: w.meta.aux === 'etre'
          ? `Les verbes de mouvement/changement d'état se conjuguent avec "être" : il est ${w.word}.`
          : `Les verbes transitifs se conjuguent avec "avoir" : il a ${w.word}.`,
      }),
    },
    {
      sentenceTemplate: "Elle ___ {word}.",
      options: ['est', 'a'],
      getCorrectIndex: (w) => auxIndex(w.meta.aux),
      getExplanation: (w) => ({
        en: w.meta.aux === 'etre'
          ? `"Être" is used with verbs like aller, venir, partir: elle est ${w.word}.`
          : `"Avoir" is the default auxiliary: elle a ${w.word}.`,
        de: w.meta.aux === 'etre'
          ? `"Être" wird mit Verben wie aller, venir, partir verwendet: elle est ${w.word}.`
          : `"Avoir" ist das Standard-Hilfsverb: elle a ${w.word}.`,
        es: w.meta.aux === 'etre'
          ? `"Être" se usa con verbos como aller, venir, partir: elle est ${w.word}.`
          : `"Avoir" es el auxiliar por defecto: elle a ${w.word}.`,
        fr: w.meta.aux === 'etre'
          ? `"Être" s'utilise avec les verbes comme aller, venir, partir : elle est ${w.word}.`
          : `"Avoir" est l'auxiliaire par défaut : elle a ${w.word}.`,
      }),
    },
    {
      sentenceTemplate: "Nous ___ {word}.",
      options: ['sommes', 'avons'],
      getCorrectIndex: (w) => auxIndex(w.meta.aux),
      getExplanation: (w) => ({
        en: w.meta.aux === 'etre'
          ? `Movement/state-change verbs take "être": nous sommes ${w.word}.`
          : `Most verbs take "avoir": nous avons ${w.word}.`,
        de: w.meta.aux === 'etre'
          ? `Bewegungs-/Zustandsverben nehmen "être": nous sommes ${w.word}.`
          : `Die meisten Verben nehmen "avoir": nous avons ${w.word}.`,
        es: w.meta.aux === 'etre'
          ? `Los verbos de movimiento/estado llevan "être": nous sommes ${w.word}.`
          : `La mayoría de verbos llevan "avoir": nous avons ${w.word}.`,
        fr: w.meta.aux === 'etre'
          ? `Les verbes de mouvement/état prennent "être" : nous sommes ${w.word}.`
          : `La plupart des verbes prennent "avoir" : nous avons ${w.word}.`,
      }),
    },
    {
      sentenceTemplate: "J'___ {word}.",
      options: ['suis', 'ai'],
      getCorrectIndex: (w) => auxIndex(w.meta.aux),
      getExplanation: (w) => ({
        en: w.meta.aux === 'etre'
          ? `First person with "être": je suis ${w.word}.`
          : `First person with "avoir": j'ai ${w.word}.`,
        de: w.meta.aux === 'etre'
          ? `Erste Person mit "être": je suis ${w.word}.`
          : `Erste Person mit "avoir": j'ai ${w.word}.`,
        es: w.meta.aux === 'etre'
          ? `Primera persona con "être": je suis ${w.word}.`
          : `Primera persona con "avoir": j'ai ${w.word}.`,
        fr: w.meta.aux === 'etre'
          ? `Première personne avec "être" : je suis ${w.word}.`
          : `Première personne avec "avoir" : j'ai ${w.word}.`,
      }),
    },
    {
      sentenceTemplate: "Ils ___ {word}.",
      options: ['sont', 'ont'],
      getCorrectIndex: (w) => auxIndex(w.meta.aux),
      getExplanation: (w) => ({
        en: w.meta.aux === 'etre'
          ? `Third person plural with "être": ils sont ${w.word}.`
          : `Third person plural with "avoir": ils ont ${w.word}.`,
        de: w.meta.aux === 'etre'
          ? `Dritte Person Plural mit "être": ils sont ${w.word}.`
          : `Dritte Person Plural mit "avoir": ils ont ${w.word}.`,
        es: w.meta.aux === 'etre'
          ? `Tercera persona plural con "être": ils sont ${w.word}.`
          : `Tercera persona plural con "avoir": ils ont ${w.word}.`,
        fr: w.meta.aux === 'etre'
          ? `Troisième personne du pluriel avec "être" : ils sont ${w.word}.`
          : `Troisième personne du pluriel avec "avoir" : ils ont ${w.word}.`,
      }),
    },
    {
      sentenceTemplate: "Tu ___ {word} ?",
      options: ['es', 'as'],
      getCorrectIndex: (w) => auxIndex(w.meta.aux),
      getExplanation: (w) => ({
        en: w.meta.aux === 'etre'
          ? `Second person with "être": tu es ${w.word}.`
          : `Second person with "avoir": tu as ${w.word}.`,
        de: w.meta.aux === 'etre'
          ? `Zweite Person mit "être": tu es ${w.word}.`
          : `Zweite Person mit "avoir": tu as ${w.word}.`,
        es: w.meta.aux === 'etre'
          ? `Segunda persona con "être": tu es ${w.word}.`
          : `Segunda persona con "avoir": tu as ${w.word}.`,
        fr: w.meta.aux === 'etre'
          ? `Deuxième personne avec "être" : tu es ${w.word}.`
          : `Deuxième personne avec "avoir" : tu as ${w.word}.`,
      }),
    },
  ],
  words: [
    // être — movement/state-change verbs
    { word: 'allé au cinéma', meta: { aux: 'etre' } },
    { word: 'venu chez moi', meta: { aux: 'etre' } },
    { word: 'arrivé en retard', meta: { aux: 'etre' } },
    { word: 'parti à huit heures', meta: { aux: 'etre' } },
    { word: 'monté au deuxième étage', meta: { aux: 'etre' } },
    { word: 'descendu dans la cave', meta: { aux: 'etre' } },
    { word: 'né en France', meta: { aux: 'etre' } },
    { word: 'resté à la maison', meta: { aux: 'etre' } },
    { word: 'tombé dans la rue', meta: { aux: 'etre' } },
    { word: 'devenu professeur', meta: { aux: 'etre' } },
    { word: 'entré dans le magasin', meta: { aux: 'etre' } },
    { word: 'sorti du bureau', meta: { aux: 'etre' } },
    { word: 'retourné à Paris', meta: { aux: 'etre' } },
    // avoir — transitive verbs
    { word: 'mangé une pizza', meta: { aux: 'avoir' } },
    { word: 'bu un café', meta: { aux: 'avoir' } },
    { word: 'acheté des fleurs', meta: { aux: 'avoir' } },
    { word: 'lu un livre', meta: { aux: 'avoir' } },
    { word: 'écrit une lettre', meta: { aux: 'avoir' } },
    { word: 'vu un film', meta: { aux: 'avoir' } },
    { word: 'fait les courses', meta: { aux: 'avoir' } },
    { word: 'pris le bus', meta: { aux: 'avoir' } },
    { word: 'dormi huit heures', meta: { aux: 'avoir' } },
    { word: 'travaillé toute la journée', meta: { aux: 'avoir' } },
    { word: 'parlé avec Marie', meta: { aux: 'avoir' } },
    { word: 'trouvé les clés', meta: { aux: 'avoir' } },
    { word: 'compris la leçon', meta: { aux: 'avoir' } },
  ],
};
