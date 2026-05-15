import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

function futureIndex(f: string): number {
  return f === 'going_to' ? 0 : 1;
}

export const goingToWillTemplates: GrammarTemplateSet = {
  topicType: 'going_to_will',
  templates: [
    {
      sentenceTemplate: '{word} I ___ help you.',
      options: ['going to', 'will'],
      getCorrectIndex: (w) => futureIndex(w.meta.future),
      getExplanation: (w) => ({
        en: `${w.meta.future === 'going_to' ? '"Going to" for plans, intentions, or evidence-based predictions.' : '"Will" for spontaneous decisions, promises, or predictions without evidence.'}`,
        de: `${w.meta.future === 'going_to' ? '"Going to" fuer Plaene, Absichten oder evidenzbasierte Vorhersagen.' : '"Will" fuer spontane Entscheidungen, Versprechen oder Vorhersagen ohne Evidenz.'}`,
        es: `${w.meta.future === 'going_to' ? '"Going to" para planes, intenciones o predicciones basadas en evidencia.' : '"Will" para decisiones espontaneas, promesas o predicciones sin evidencia.'}`,
        fr: `${w.meta.future === 'going_to' ? '"Going to" pour les projets, intentions ou predictions basees sur des preuves.' : '"Will" pour les decisions spontanees, promesses ou predictions sans preuve.'}`,
      }),
    },
    {
      sentenceTemplate: '{word} She ___ travel to Spain.',
      options: ['going to', 'will'],
      getCorrectIndex: (w) => futureIndex(w.meta.future),
      getExplanation: (w) => ({
        en: `${w.meta.future === 'going_to' ? '"Going to" for plans, intentions, or evidence-based predictions.' : '"Will" for spontaneous decisions, promises, or predictions without evidence.'}`,
        de: `${w.meta.future === 'going_to' ? '"Going to" fuer Plaene, Absichten oder evidenzbasierte Vorhersagen.' : '"Will" fuer spontane Entscheidungen, Versprechen oder Vorhersagen ohne Evidenz.'}`,
        es: `${w.meta.future === 'going_to' ? '"Going to" para planes, intenciones o predicciones basadas en evidencia.' : '"Will" para decisiones espontaneas, promesas o predicciones sin evidencia.'}`,
        fr: `${w.meta.future === 'going_to' ? '"Going to" pour les projets, intentions ou predictions basees sur des preuves.' : '"Will" pour les decisions spontanees, promesses ou predictions sans preuve.'}`,
      }),
    },
    {
      sentenceTemplate: '{word} We ___ buy a new car.',
      options: ['going to', 'will'],
      getCorrectIndex: (w) => futureIndex(w.meta.future),
      getExplanation: (w) => ({
        en: `${w.meta.future === 'going_to' ? '"Going to" for plans, intentions, or evidence-based predictions.' : '"Will" for spontaneous decisions, promises, or predictions without evidence.'}`,
        de: `${w.meta.future === 'going_to' ? '"Going to" fuer Plaene, Absichten oder evidenzbasierte Vorhersagen.' : '"Will" fuer spontane Entscheidungen, Versprechen oder Vorhersagen ohne Evidenz.'}`,
        es: `${w.meta.future === 'going_to' ? '"Going to" para planes, intenciones o predicciones basadas en evidencia.' : '"Will" para decisiones espontaneas, promesas o predicciones sin evidencia.'}`,
        fr: `${w.meta.future === 'going_to' ? '"Going to" pour les projets, intentions ou predictions basees sur des preuves.' : '"Will" pour les decisions spontanees, promesses ou predictions sans preuve.'}`,
      }),
    },
    {
      sentenceTemplate: '{word} They ___ finish the project.',
      options: ['going to', 'will'],
      getCorrectIndex: (w) => futureIndex(w.meta.future),
      getExplanation: (w) => ({
        en: `${w.meta.future === 'going_to' ? '"Going to" for plans, intentions, or evidence-based predictions.' : '"Will" for spontaneous decisions, promises, or predictions without evidence.'}`,
        de: `${w.meta.future === 'going_to' ? '"Going to" fuer Plaene, Absichten oder evidenzbasierte Vorhersagen.' : '"Will" fuer spontane Entscheidungen, Versprechen oder Vorhersagen ohne Evidenz.'}`,
        es: `${w.meta.future === 'going_to' ? '"Going to" para planes, intenciones o predicciones basadas en evidencia.' : '"Will" para decisiones espontaneas, promesas o predicciones sin evidencia.'}`,
        fr: `${w.meta.future === 'going_to' ? '"Going to" pour les projets, intentions ou predictions basees sur des preuves.' : '"Will" pour les decisions spontanees, promesses ou predictions sans preuve.'}`,
      }),
    },
    {
      sentenceTemplate: '{word} He ___ call you back.',
      options: ['going to', 'will'],
      getCorrectIndex: (w) => futureIndex(w.meta.future),
      getExplanation: (w) => ({
        en: `${w.meta.future === 'going_to' ? '"Going to" for plans, intentions, or evidence-based predictions.' : '"Will" for spontaneous decisions, promises, or predictions without evidence.'}`,
        de: `${w.meta.future === 'going_to' ? '"Going to" fuer Plaene, Absichten oder evidenzbasierte Vorhersagen.' : '"Will" fuer spontane Entscheidungen, Versprechen oder Vorhersagen ohne Evidenz.'}`,
        es: `${w.meta.future === 'going_to' ? '"Going to" para planes, intenciones o predicciones basadas en evidencia.' : '"Will" para decisiones espontaneas, promesas o predicciones sin evidencia.'}`,
        fr: `${w.meta.future === 'going_to' ? '"Going to" pour les projets, intentions ou predictions basees sur des preuves.' : '"Will" pour les decisions spontanees, promesses ou predictions sans preuve.'}`,
      }),
    },
    {
      sentenceTemplate: '{word} It ___ rain tomorrow.',
      options: ['going to', 'will'],
      getCorrectIndex: (w) => futureIndex(w.meta.future),
      getExplanation: (w) => ({
        en: `${w.meta.future === 'going_to' ? '"Going to" for plans, intentions, or evidence-based predictions.' : '"Will" for spontaneous decisions, promises, or predictions without evidence.'}`,
        de: `${w.meta.future === 'going_to' ? '"Going to" fuer Plaene, Absichten oder evidenzbasierte Vorhersagen.' : '"Will" fuer spontane Entscheidungen, Versprechen oder Vorhersagen ohne Evidenz.'}`,
        es: `${w.meta.future === 'going_to' ? '"Going to" para planes, intenciones o predicciones basadas en evidencia.' : '"Will" para decisiones espontaneas, promesas o predicciones sin evidencia.'}`,
        fr: `${w.meta.future === 'going_to' ? '"Going to" pour les projets, intentions ou predictions basees sur des preuves.' : '"Will" pour les decisions spontanees, promesses ou predictions sans preuve.'}`,
      }),
    },
  ],
  words: [
    // going_to — plans, intentions, evidence-based predictions
    { word: 'I\'ve already decided.', meta: { future: 'going_to' } },
    { word: 'We planned it last week.', meta: { future: 'going_to' } },
    { word: 'Look at those clouds!', meta: { future: 'going_to' } },
    { word: 'I\'ve booked the tickets.', meta: { future: 'going_to' } },
    { word: 'She has been saving money.', meta: { future: 'going_to' } },
    { word: 'The schedule is set.', meta: { future: 'going_to' } },
    { word: 'He\'s been training for months.', meta: { future: 'going_to' } },
    { word: 'We have a plan.', meta: { future: 'going_to' } },
    { word: 'The signs are clear.', meta: { future: 'going_to' } },
    { word: 'I made up my mind.', meta: { future: 'going_to' } },
    { word: 'Everything is arranged.', meta: { future: 'going_to' } },
    { word: 'She told me her plan.', meta: { future: 'going_to' } },
    { word: 'The evidence suggests it.', meta: { future: 'going_to' } },
    // will — spontaneous decisions, promises, predictions without evidence
    { word: 'Oh, the phone is ringing!', meta: { future: 'will' } },
    { word: 'I promise.', meta: { future: 'will' } },
    { word: 'I think...', meta: { future: 'will' } },
    { word: 'Don\'t worry.', meta: { future: 'will' } },
    { word: 'Wait, I just had an idea!', meta: { future: 'will' } },
    { word: 'In my opinion...', meta: { future: 'will' } },
    { word: 'I believe...', meta: { future: 'will' } },
    { word: 'Sure, no problem!', meta: { future: 'will' } },
    { word: 'I expect...', meta: { future: 'will' } },
    { word: 'Perhaps...', meta: { future: 'will' } },
    { word: 'I suppose...', meta: { future: 'will' } },
    { word: 'Probably...', meta: { future: 'will' } },
    { word: 'I\'m not sure, but...', meta: { future: 'will' } },
  ],
};
