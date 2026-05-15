import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';

function correctIndex(w: { meta: Record<string, string> }): number {
  return w.meta.tense === 'indef' ? 0 : 1;
}

function explain(w: { word: string; meta: Record<string, string> }): Record<string, string> {
  const isIndef = w.meta.tense === 'indef';
  return {
    en: isIndef
      ? `"${w.word}" signals a completed, specific action: use Preterito Indefinido.`
      : `"${w.word}" signals a habitual or ongoing past state: use Preterito Imperfecto.`,
    de: isIndef
      ? `"${w.word}" signalisiert eine abgeschlossene, punktuelle Handlung: Preterito Indefinido verwenden.`
      : `"${w.word}" signalisiert eine gewohnheitsmaessige oder andauernde Handlung: Preterito Imperfecto verwenden.`,
    es: isIndef
      ? `"${w.word}" indica una accion puntual y terminada: se usa el Preterito Indefinido.`
      : `"${w.word}" indica una accion habitual o un estado continuo: se usa el Preterito Imperfecto.`,
    fr: isIndef
      ? `"${w.word}" indique une action ponctuelle et terminee : utiliser le Preterito Indefinido.`
      : `"${w.word}" indique une action habituelle ou un etat continu : utiliser le Preterito Imperfecto.`,
  };
}

export const indefinidoImperfectoTemplates: GrammarTemplateSet = {
  topicType: 'indefinido_imperfecto',
  templates: [
    {
      sentenceTemplate: '{word}, yo (hablar) con Maria. ?Que tiempo verbal?',
      options: ['Indefinido', 'Imperfecto'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: '{word}, el (comer) en el restaurante.',
      options: ['Indefinido', 'Imperfecto'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: '{word}, nosotros (vivir) en Barcelona.',
      options: ['Indefinido', 'Imperfecto'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Ella (estudiar) {word}.',
      options: ['Indefinido', 'Imperfecto'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: '{word}, tu (trabajar) mucho.',
      options: ['Indefinido', 'Imperfecto'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
    {
      sentenceTemplate: 'Ellos (viajar) a Mexico {word}.',
      options: ['Indefinido', 'Imperfecto'],
      getCorrectIndex: (w) => correctIndex(w),
      getExplanation: (w) => explain(w),
    },
  ],
  words: [
    // Indefinido: completed, specific moments, sequences
    { word: 'Ayer', meta: { tense: 'indef' } },
    { word: 'Ayer a las tres', meta: { tense: 'indef' } },
    { word: 'El lunes pasado', meta: { tense: 'indef' } },
    { word: 'La semana pasada', meta: { tense: 'indef' } },
    { word: 'El ano pasado', meta: { tense: 'indef' } },
    { word: 'De repente', meta: { tense: 'indef' } },
    { word: 'En ese momento', meta: { tense: 'indef' } },
    { word: 'Una vez', meta: { tense: 'indef' } },
    { word: 'El 5 de marzo', meta: { tense: 'indef' } },
    { word: 'Anoche', meta: { tense: 'indef' } },
    { word: 'Hace dos dias', meta: { tense: 'indef' } },
    // Imperfecto: habits, descriptions, ongoing states
    { word: 'Todos los dias', meta: { tense: 'imperf' } },
    { word: 'Siempre', meta: { tense: 'imperf' } },
    { word: 'Normalmente', meta: { tense: 'imperf' } },
    { word: 'A menudo', meta: { tense: 'imperf' } },
    { word: 'Cada verano', meta: { tense: 'imperf' } },
    { word: 'De nino', meta: { tense: 'imperf' } },
    { word: 'Cuando era joven', meta: { tense: 'imperf' } },
    { word: 'Generalmente', meta: { tense: 'imperf' } },
    { word: 'Frecuentemente', meta: { tense: 'imperf' } },
    { word: 'Mientras', meta: { tense: 'imperf' } },
    { word: 'En aquella epoca', meta: { tense: 'imperf' } },
    { word: 'Cada manana', meta: { tense: 'imperf' } },
  ],
};
