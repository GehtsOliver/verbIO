import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

function tempsIndex(temps: string): number {
  return temps === 'pc' ? 0 : 1;
}

export const passeComposeImparfaitTemplates: GrammarTemplateSet = {
  topicType: 'passe_compose_imparfait',
  templates: [
    {
      sentenceTemplate: '{word}, il a mangé / il mangeait ?',
      options: ['Passé composé', 'Imparfait'],
      getCorrectIndex: (w) => tempsIndex(w.meta.temps),
      getExplanation: (w) => ({
        en: w.meta.temps === 'pc'
          ? `"${w.word}" signals a specific, completed action → Passé composé.`
          : `"${w.word}" signals an ongoing or habitual action → Imparfait.`,
        de: w.meta.temps === 'pc'
          ? `"${w.word}" signalisiert eine abgeschlossene Handlung → Passé composé.`
          : `"${w.word}" signalisiert eine andauernde oder gewohnheitsmäßige Handlung → Imparfait.`,
        es: w.meta.temps === 'pc'
          ? `"${w.word}" señala una acción completada → Passé composé.`
          : `"${w.word}" señala una acción habitual o en curso → Imparfait.`,
        fr: w.meta.temps === 'pc'
          ? `"${w.word}" indique une action terminée → Passé composé.`
          : `"${w.word}" indique une action habituelle ou en cours → Imparfait.`,
      }),
    },
    {
      sentenceTemplate: '{word}, elle a travaillé / elle travaillait ?',
      options: ['Passé composé', 'Imparfait'],
      getCorrectIndex: (w) => tempsIndex(w.meta.temps),
      getExplanation: (w) => ({
        en: w.meta.temps === 'pc'
          ? `Completed event with "${w.word}" → Passé composé.`
          : `Background/habitual with "${w.word}" → Imparfait.`,
        de: w.meta.temps === 'pc'
          ? `Abgeschlossenes Ereignis mit "${w.word}" → Passé composé.`
          : `Hintergrund/Gewohnheit mit "${w.word}" → Imparfait.`,
        es: w.meta.temps === 'pc'
          ? `Evento terminado con "${w.word}" → Passé composé.`
          : `Fondo/hábito con "${w.word}" → Imparfait.`,
        fr: w.meta.temps === 'pc'
          ? `Événement terminé avec "${w.word}" → Passé composé.`
          : `Arrière-plan/habitude avec "${w.word}" → Imparfait.`,
      }),
    },
    {
      sentenceTemplate: '{word}, nous sommes partis / nous partions ?',
      options: ['Passé composé', 'Imparfait'],
      getCorrectIndex: (w) => tempsIndex(w.meta.temps),
      getExplanation: (w) => ({
        en: w.meta.temps === 'pc'
          ? `"${w.word}" marks a punctual event → Passé composé.`
          : `"${w.word}" describes a repeated or ongoing situation → Imparfait.`,
        de: w.meta.temps === 'pc'
          ? `"${w.word}" markiert ein punktuelles Ereignis → Passé composé.`
          : `"${w.word}" beschreibt eine wiederholte oder andauernde Situation → Imparfait.`,
        es: w.meta.temps === 'pc'
          ? `"${w.word}" marca un evento puntual → Passé composé.`
          : `"${w.word}" describe una situación repetida o continua → Imparfait.`,
        fr: w.meta.temps === 'pc'
          ? `"${w.word}" marque un événement ponctuel → Passé composé.`
          : `"${w.word}" décrit une situation répétée ou continue → Imparfait.`,
      }),
    },
    {
      sentenceTemplate: '{word}, tu as compris / tu comprenais ?',
      options: ['Passé composé', 'Imparfait'],
      getCorrectIndex: (w) => tempsIndex(w.meta.temps),
      getExplanation: (w) => ({
        en: w.meta.temps === 'pc'
          ? `Single completed action ("${w.word}") → Passé composé.`
          : `Continuous state ("${w.word}") → Imparfait.`,
        de: w.meta.temps === 'pc'
          ? `Einmalige abgeschlossene Handlung ("${w.word}") → Passé composé.`
          : `Andauernder Zustand ("${w.word}") → Imparfait.`,
        es: w.meta.temps === 'pc'
          ? `Acción única completada ("${w.word}") → Passé composé.`
          : `Estado continuo ("${w.word}") → Imparfait.`,
        fr: w.meta.temps === 'pc'
          ? `Action unique terminée ("${w.word}") → Passé composé.`
          : `État continu ("${w.word}") → Imparfait.`,
      }),
    },
    {
      sentenceTemplate: '{word}, j\'ai vu / je voyais le chat ?',
      options: ['Passé composé', 'Imparfait'],
      getCorrectIndex: (w) => tempsIndex(w.meta.temps),
      getExplanation: (w) => ({
        en: w.meta.temps === 'pc'
          ? `"${w.word}" indicates a specific moment → Passé composé.`
          : `"${w.word}" indicates a description or background → Imparfait.`,
        de: w.meta.temps === 'pc'
          ? `"${w.word}" zeigt einen bestimmten Moment an → Passé composé.`
          : `"${w.word}" zeigt eine Beschreibung oder Hintergrund an → Imparfait.`,
        es: w.meta.temps === 'pc'
          ? `"${w.word}" indica un momento específico → Passé composé.`
          : `"${w.word}" indica una descripción o contexto → Imparfait.`,
        fr: w.meta.temps === 'pc'
          ? `"${w.word}" indique un moment précis → Passé composé.`
          : `"${w.word}" indique une description ou un arrière-plan → Imparfait.`,
      }),
    },
    {
      sentenceTemplate: '{word}, ils ont ri / ils riaient ?',
      options: ['Passé composé', 'Imparfait'],
      getCorrectIndex: (w) => tempsIndex(w.meta.temps),
      getExplanation: (w) => ({
        en: w.meta.temps === 'pc'
          ? `Sudden or completed action with "${w.word}" → Passé composé.`
          : `Ongoing or habitual action with "${w.word}" → Imparfait.`,
        de: w.meta.temps === 'pc'
          ? `Plötzliche oder abgeschlossene Handlung mit "${w.word}" → Passé composé.`
          : `Andauernde oder gewohnheitsmäßige Handlung mit "${w.word}" → Imparfait.`,
        es: w.meta.temps === 'pc'
          ? `Acción repentina o completada con "${w.word}" → Passé composé.`
          : `Acción continua o habitual con "${w.word}" → Imparfait.`,
        fr: w.meta.temps === 'pc'
          ? `Action soudaine ou terminée avec "${w.word}" → Passé composé.`
          : `Action continue ou habituelle avec "${w.word}" → Imparfait.`,
      }),
    },
  ],
  words: [
    // Passé composé — specific moments, completed actions, sudden events
    { word: 'Hier à 15h', meta: { temps: 'pc' } },
    { word: 'Soudain', meta: { temps: 'pc' } },
    { word: 'Lundi dernier', meta: { temps: 'pc' } },
    { word: 'Ce matin-là', meta: { temps: 'pc' } },
    { word: 'En 2019', meta: { temps: 'pc' } },
    { word: 'Tout à coup', meta: { temps: 'pc' } },
    { word: 'À ce moment-là', meta: { temps: 'pc' } },
    { word: 'Une fois', meta: { temps: 'pc' } },
    { word: 'D\'abord', meta: { temps: 'pc' } },
    { word: 'Finalement', meta: { temps: 'pc' } },
    { word: 'Le 14 juillet', meta: { temps: 'pc' } },
    // Imparfait — habits, descriptions, ongoing background
    { word: 'Tous les jours', meta: { temps: 'imp' } },
    { word: 'Quand j\'étais petit', meta: { temps: 'imp' } },
    { word: 'Chaque été', meta: { temps: 'imp' } },
    { word: 'D\'habitude', meta: { temps: 'imp' } },
    { word: 'Souvent', meta: { temps: 'imp' } },
    { word: 'Pendant ce temps', meta: { temps: 'imp' } },
    { word: 'À cette époque', meta: { temps: 'imp' } },
    { word: 'Il faisait beau et', meta: { temps: 'imp' } },
    { word: 'Autrefois', meta: { temps: 'imp' } },
    { word: 'Le dimanche', meta: { temps: 'imp' } },
    { word: 'Chaque matin', meta: { temps: 'imp' } },
    { word: 'En général', meta: { temps: 'imp' } },
  ],
};
