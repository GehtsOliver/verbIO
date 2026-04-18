import {
  MinimalPairExercise,
  TensePair,
  Tense,
  PracticeLanguage,
  UILanguage,
} from '../types';
import { getVerbsForLanguage } from '../data/verbs';
import { shuffle } from '../utils/shuffle';

let counter = 0;
function nextId(): string {
  return `mp-${Date.now()}-${counter++}`;
}

// Context hints that make it unambiguous which tense is correct
const contextHints: Record<string, Record<UILanguage, [string, string]>> = {
  'es-indef-imperf': {
    en: ['A single completed action in the past', 'An ongoing/habitual action in the past'],
    es: ['Una accion completada en el pasado', 'Una accion habitual o continua en el pasado'],
    fr: ['Une action ponctuelle terminee dans le passe', 'Une action habituelle ou continue dans le passe'],
    de: ['Eine einzelne abgeschlossene Handlung in der Vergangenheit', 'Eine andauernde/gewohnheitsmaessige Handlung in der Vergangenheit'],
  },
  'es-perfecto-indef': {
    en: ['An action completed with present relevance (today, this week...)', 'A completed action at a specific past time'],
    es: ['Una accion completada con relevancia actual (hoy, esta semana...)', 'Una accion completada en un momento especifico del pasado'],
    fr: ['Une action achevee avec pertinence actuelle', 'Une action terminee a un moment precis du passe'],
    de: ['Eine abgeschlossene Handlung mit Gegenwartsbezug (heute, diese Woche...)', 'Eine abgeschlossene Handlung zu einem bestimmten Zeitpunkt'],
  },
  'es-subj-pres': {
    en: ['After expressions of doubt, wish, or emotion (que...)', 'A factual present action'],
    es: ['Despues de expresiones de duda, deseo o emocion (que...)', 'Una accion factual en el presente'],
    fr: ['Apres des expressions de doute, souhait ou emotion (que...)', 'Une action factuelle au present'],
    de: ['Nach Ausdruecken des Zweifels, Wunsches oder Gefuehls (que...)', 'Eine faktische Handlung in der Gegenwart'],
  },
  'es-fut-cond': {
    en: ['Something that will happen (certain future)', 'Something that would happen (hypothetical)'],
    es: ['Algo que ocurrira (futuro seguro)', 'Algo que ocurriria (hipotetico)'],
    fr: ['Quelque chose qui arrivera (futur certain)', 'Quelque chose qui arriverait (hypothetique)'],
    de: ['Etwas, das passieren wird (sichere Zukunft)', 'Etwas, das passieren wuerde (hypothetisch)'],
  },
  'es-subj-imp-imp': {
    en: ['After "si" in a hypothetical clause (past subjunctive)', 'Describing what used to happen (imperfect indicative)'],
    es: ['Despues de "si" en una clausula hipotetica (subjuntivo pasado)', 'Describiendo lo que solia pasar (imperfecto indicativo)'],
    fr: ['Apres "si" dans une clause hypothetique (subjonctif passe)', 'Decrivant ce qui se passait avant (imparfait indicatif)'],
    de: ['Nach "si" in einem hypothetischen Satz (Konjunktiv)', 'Beschreibung von Gewohnheiten (Imperfekt Indikativ)'],
  },
  'fr-pc-imp': {
    en: ['A single completed action in the past', 'An ongoing/habitual action in the past'],
    es: ['Una accion completada en el pasado', 'Una accion habitual o continua en el pasado'],
    fr: ['Une action ponctuelle terminee dans le passe', 'Une action habituelle ou continue dans le passe'],
    de: ['Eine einzelne abgeschlossene Handlung', 'Eine andauernde/gewohnheitsmaessige Handlung'],
  },
  'fr-fut-cond': {
    en: ['Something that will happen (certain future)', 'Something that would happen (hypothetical)'],
    es: ['Algo que ocurrira (futuro seguro)', 'Algo que ocurriria (hipotetico)'],
    fr: ['Quelque chose qui arrivera (futur certain)', 'Quelque chose qui arriverait (hypothetique)'],
    de: ['Etwas, das passieren wird (sicher)', 'Etwas, das passieren wuerde (hypothetisch)'],
  },
  'fr-subj-pres': {
    en: ['After expressions requiring subjunctive (il faut que...)', 'A factual present action'],
    es: ['Despues de expresiones que requieren subjuntivo (il faut que...)', 'Una accion factual en el presente'],
    fr: ['Apres des expressions exigeant le subjonctif (il faut que...)', 'Une action factuelle au present'],
    de: ['Nach Ausdruecken, die den Subjonctif erfordern (il faut que...)', 'Eine faktische Handlung in der Gegenwart'],
  },
  'fr-ps-imp': {
    en: ['A single completed action in literary past', 'An ongoing/habitual action in the past'],
    es: ['Una accion completada en el pasado literario', 'Una accion habitual o continua en el pasado'],
    fr: ['Une action ponctuelle au passe litteraire', 'Une action habituelle ou continue dans le passe'],
    de: ['Eine abgeschlossene Handlung (literarisch)', 'Eine andauernde/gewohnheitsmaessige Handlung'],
  },
  'fr-pqp-pc': {
    en: ['An action completed before another past action', 'A single completed action in the past'],
    es: ['Una accion completada antes de otra accion pasada', 'Una accion completada en el pasado'],
    fr: ['Une action achevee avant une autre action passee', 'Une action ponctuelle terminee dans le passe'],
    de: ['Eine Handlung, die vor einer anderen vergangenen Handlung abgeschlossen war', 'Eine einzelne abgeschlossene Handlung'],
  },
  'de-praet-perf': {
    en: ['Written/literary narrative style', 'Spoken language, everyday conversation'],
    es: ['Estilo narrativo escrito/literario', 'Lengua hablada, conversacion cotidiana'],
    fr: ['Style narratif ecrit/litteraire', 'Langue parlee, conversation quotidienne'],
    de: ['Schriftlicher/literarischer Erzaehlstil', 'Gesprochene Sprache, Alltagsgespraech'],
  },
  'de-konj1-konj2': {
    en: ['Indirect/reported speech (he said that...)', 'Unreal condition or polite request'],
    es: ['Discurso indirecto (el dijo que...)', 'Condicion irreal o peticion cortés'],
    fr: ['Discours indirect (il a dit que...)', 'Condition irreelle ou demande polie'],
    de: ['Indirekte Rede (er sagte, dass...)', 'Irreale Bedingung oder hoefliche Bitte'],
  },
  'de-praes-fut': {
    en: ['A current or habitual action', 'A future action (will + infinitive)'],
    es: ['Una accion actual o habitual', 'Una accion futura (werden + infinitivo)'],
    fr: ['Une action actuelle ou habituelle', 'Une action future (werden + infinitif)'],
    de: ['Eine aktuelle oder gewohnheitsmaessige Handlung', 'Eine zukuenftige Handlung (werden + Infinitiv)'],
  },
  'de-perf-pqp': {
    en: ['A completed action with present relevance', 'An action completed before another past action'],
    es: ['Una accion completada con relevancia actual', 'Una accion completada antes de otra pasada'],
    fr: ['Une action achevee avec pertinence actuelle', 'Une action achevee avant une autre action passee'],
    de: ['Eine abgeschlossene Handlung mit Gegenwartsbezug', 'Eine Handlung, die vor einer anderen vergangenen abgeschlossen war'],
  },
};

// Explanation templates
const explanationTemplates: Record<string, Record<UILanguage, [string, string]>> = {
  'es-indef-imperf': {
    en: ['Indefinido is used for completed, one-time past actions.', 'Imperfecto is used for habitual, ongoing, or descriptive past actions.'],
    es: ['El Indefinido se usa para acciones pasadas completadas y puntuales.', 'El Imperfecto se usa para acciones pasadas habituales, continuas o descriptivas.'],
    fr: ['L\'Indefinido s\'utilise pour des actions passees ponctuelles et terminees.', 'L\'Imperfecto s\'utilise pour des actions passees habituelles ou continues.'],
    de: ['Das Indefinido wird fuer abgeschlossene, einmalige Handlungen verwendet.', 'Das Imperfecto wird fuer gewohnheitsmaessige oder andauernde Handlungen verwendet.'],
  },
  'es-perfecto-indef': {
    en: ['Preterito Perfecto connects a past action to the present moment.', 'Indefinido marks a completed action at a specific past time.'],
    es: ['El Preterito Perfecto conecta una accion pasada con el presente.', 'El Indefinido marca una accion completada en un momento especifico del pasado.'],
    fr: ['Le Preterito Perfecto relie une action passee au moment present.', 'L\'Indefinido marque une action terminee a un moment precis du passe.'],
    de: ['Das Preterito Perfecto verbindet eine vergangene Handlung mit der Gegenwart.', 'Das Indefinido markiert eine abgeschlossene Handlung zu einem bestimmten Zeitpunkt.'],
  },
  'es-subj-pres': {
    en: ['Subjunctive is triggered by expressions of doubt, wish, emotion, or necessity.', 'Indicative present states facts and certainties.'],
    es: ['El Subjuntivo se usa con expresiones de duda, deseo, emocion o necesidad.', 'El Presente de Indicativo expresa hechos y certezas.'],
    fr: ['Le Subjonctif est declenche par des expressions de doute, souhait ou emotion.', 'Le Present de l\'Indicatif exprime des faits et certitudes.'],
    de: ['Der Subjuntivo wird bei Ausdruecken von Zweifel, Wunsch oder Gefuehl verwendet.', 'Das Presente de Indicativo drueckt Tatsachen und Gewissheiten aus.'],
  },
  'es-fut-cond': {
    en: ['Future simple expresses certainty about what will happen.', 'Conditional expresses what would happen under certain conditions.'],
    es: ['El Futuro Simple expresa certeza sobre lo que ocurrira.', 'El Condicional expresa lo que ocurriria bajo ciertas condiciones.'],
    fr: ['Le Futur Simple exprime la certitude sur ce qui arrivera.', 'Le Conditionnel exprime ce qui arriverait sous certaines conditions.'],
    de: ['Das Futuro Simple drueckt Gewissheit ueber zukuenftige Ereignisse aus.', 'Das Condicional drueckt aus, was unter bestimmten Bedingungen geschehen wuerde.'],
  },
  'es-subj-imp-imp': {
    en: ['Subjunctive imperfect is used in hypothetical "si" clauses.', 'Imperfect indicative describes habitual or ongoing past actions.'],
    es: ['El Subjuntivo Imperfecto se usa en clausulas hipoteticas con "si".', 'El Imperfecto de Indicativo describe acciones pasadas habituales o continuas.'],
    fr: ['Le Subjonctif Imparfait s\'utilise dans les clauses hypothetiques avec "si".', 'L\'Imparfait de l\'Indicatif decrit des actions passees habituelles ou continues.'],
    de: ['Der Subjuntivo Imperfecto wird in hypothetischen "si"-Saetzen verwendet.', 'Das Imperfecto de Indicativo beschreibt gewohnheitsmaessige vergangene Handlungen.'],
  },
  'fr-pc-imp': {
    en: ['Passe compose is used for completed, one-time past actions.', 'Imparfait is used for habitual, ongoing, or descriptive past actions.'],
    es: ['El Passe compose se usa para acciones pasadas completadas y puntuales.', 'El Imparfait se usa para acciones pasadas habituales o continuas.'],
    fr: ['Le Passe compose s\'utilise pour des actions passees ponctuelles.', 'L\'Imparfait s\'utilise pour des actions passees habituelles ou continues.'],
    de: ['Das Passe compose wird fuer abgeschlossene, einmalige Handlungen verwendet.', 'Das Imparfait wird fuer gewohnheitsmaessige oder beschreibende Handlungen verwendet.'],
  },
  'fr-fut-cond': {
    en: ['Futur simple expresses certainty about what will happen.', 'Conditionnel expresses what would happen under certain conditions.'],
    es: ['El Futur Simple expresa certeza sobre lo que ocurrira.', 'El Conditionnel expresa lo que ocurriria bajo ciertas condiciones.'],
    fr: ['Le Futur simple exprime la certitude sur ce qui arrivera.', 'Le Conditionnel exprime ce qui arriverait sous certaines conditions.'],
    de: ['Das Futur simple drueckt Gewissheit ueber zukuenftige Ereignisse aus.', 'Das Conditionnel drueckt aus, was unter bestimmten Bedingungen geschehen wuerde.'],
  },
  'fr-subj-pres': {
    en: ['Subjonctif is triggered by expressions requiring subjunctive mood.', 'Indicative present states facts and certainties.'],
    es: ['El Subjonctif se usa con expresiones que requieren subjuntivo.', 'El Presente de Indicativo expresa hechos y certezas.'],
    fr: ['Le Subjonctif est declenche par des expressions exigeant le subjonctif.', 'Le Present de l\'Indicatif exprime des faits et certitudes.'],
    de: ['Der Subjonctif wird durch Ausdruecke ausgeloest, die den Subjunktiv erfordern.', 'Das Present de l\'Indicatif drueckt Tatsachen und Gewissheiten aus.'],
  },
  'fr-ps-imp': {
    en: ['Passe simple is used for completed actions in literary/formal writing.', 'Imparfait is used for habitual, ongoing, or descriptive past actions.'],
    es: ['El Passe simple se usa para acciones completadas en textos literarios.', 'El Imparfait se usa para acciones pasadas habituales o continuas.'],
    fr: ['Le Passe simple s\'utilise pour des actions terminees en langue litteraire.', 'L\'Imparfait s\'utilise pour des actions passees habituelles ou continues.'],
    de: ['Das Passe simple wird fuer abgeschlossene Handlungen in literarischen Texten verwendet.', 'Das Imparfait wird fuer gewohnheitsmaessige oder andauernde Handlungen verwendet.'],
  },
  'fr-pqp-pc': {
    en: ['Plus-que-parfait describes an action completed before another past action.', 'Passe compose describes a single completed past action.'],
    es: ['El Plus-que-parfait describe una accion completada antes de otra pasada.', 'El Passe compose describe una accion pasada completada.'],
    fr: ['Le Plus-que-parfait decrit une action achevee avant une autre action passee.', 'Le Passe compose decrit une action passee ponctuelle.'],
    de: ['Das Plus-que-parfait beschreibt eine vor einer anderen vergangenen Handlung abgeschlossene Handlung.', 'Das Passe compose beschreibt eine einzelne abgeschlossene vergangene Handlung.'],
  },
  // German pairs
  'de-praet-perf': {
    en: ['Praeteritum is used in written/formal German for past actions.', 'Perfekt is used in spoken German for completed past actions.'],
    es: ['El Praeteritum se usa en aleman escrito/formal para acciones pasadas.', 'El Perfekt se usa en aleman hablado para acciones pasadas completadas.'],
    fr: ['Le Praeteritum s\'utilise en allemand ecrit/formel pour des actions passees.', 'Le Perfekt s\'utilise en allemand parle pour des actions passees achevees.'],
    de: ['Das Praeteritum wird in der Schriftsprache fuer vergangene Handlungen verwendet.', 'Das Perfekt wird in der gesprochenen Sprache fuer abgeschlossene Handlungen verwendet.'],
  },
  'de-konj1-konj2': {
    en: ['Konjunktiv I is used for indirect/reported speech.', 'Konjunktiv II is used for hypothetical or unreal conditions.'],
    es: ['El Konjunktiv I se usa para el discurso indirecto.', 'El Konjunktiv II se usa para condiciones hipoteticas o irreales.'],
    fr: ['Le Konjunktiv I s\'utilise pour le discours indirect.', 'Le Konjunktiv II s\'utilise pour des conditions hypothetiques ou irreelles.'],
    de: ['Der Konjunktiv I wird fuer die indirekte Rede verwendet.', 'Der Konjunktiv II wird fuer hypothetische oder irreale Bedingungen verwendet.'],
  },
  'de-praes-fut': {
    en: ['Praesens states facts, habits, or current actions.', 'Futur I expresses plans or predictions about the future.'],
    es: ['El Praesens expresa hechos, habitos o acciones actuales.', 'El Futur I expresa planes o predicciones sobre el futuro.'],
    fr: ['Le Praesens exprime des faits, habitudes ou actions actuelles.', 'Le Futur I exprime des plans ou predictions sur l\'avenir.'],
    de: ['Das Praesens drueckt Tatsachen, Gewohnheiten oder aktuelle Handlungen aus.', 'Das Futur I drueckt Plaene oder Vorhersagen ueber die Zukunft aus.'],
  },
  'de-perf-pqp': {
    en: ['Perfekt describes a completed past action.', 'Plusquamperfekt describes an action completed before another past action.'],
    es: ['El Perfekt describe una accion pasada completada.', 'El Plusquamperfekt describe una accion completada antes de otra pasada.'],
    fr: ['Le Perfekt decrit une action passee achevee.', 'Le Plusquamperfekt decrit une action achevee avant une autre action passee.'],
    de: ['Das Perfekt beschreibt eine abgeschlossene vergangene Handlung.', 'Das Plusquamperfekt beschreibt eine vor einer anderen vergangenen Handlung abgeschlossene Handlung.'],
  },
};

export const tensePairsByLanguage: Record<PracticeLanguage, TensePair[]> = {
  es: [
    { id: 'es-indef-imperf', tenseA: 'preterito_indefinido' as Tense, tenseB: 'preterito_imperfecto' as Tense, label: { en: 'Preterite vs. Imperfect', es: 'Indefinido vs. Imperfecto', fr: 'Indefinido vs. Imperfecto', de: 'Indefinido vs. Imperfecto' } },
    { id: 'es-perfecto-indef', tenseA: 'preterito_perfecto' as Tense, tenseB: 'preterito_indefinido' as Tense, label: { en: 'Present Perfect vs. Preterite', es: 'Perfecto vs. Indefinido', fr: 'Perfecto vs. Indefinido', de: 'Perfekt vs. Indefinido' } },
    { id: 'es-subj-pres', tenseA: 'subjuntivo_presente' as Tense, tenseB: 'presente' as Tense, label: { en: 'Subjunctive vs. Present', es: 'Subjuntivo vs. Presente', fr: 'Subjonctif vs. Present', de: 'Subjuntivo vs. Präsens' } },
    { id: 'es-fut-cond', tenseA: 'futuro_simple' as Tense, tenseB: 'condicional_simple' as Tense, label: { en: 'Future vs. Conditional', es: 'Futuro vs. Condicional', fr: 'Futur vs. Conditionnel', de: 'Futur vs. Konditional' } },
    { id: 'es-subj-imp-imp', tenseA: 'subjuntivo_imperfecto' as Tense, tenseB: 'preterito_imperfecto' as Tense, label: { en: 'Subj. Imperfect vs. Imperfect', es: 'Subj. Imperfecto vs. Imperfecto', fr: 'Subj. Imparfait vs. Imparfait', de: 'Subj. Imperfekt vs. Imperfekt' } },
  ],
  fr: [
    { id: 'fr-pc-imp', tenseA: 'passe_compose' as Tense, tenseB: 'imparfait' as Tense, label: { en: 'Passe compose vs. Imparfait', es: 'Passe compose vs. Imparfait', fr: 'Passe compose vs. Imparfait', de: 'Passe compose vs. Imparfait' } },
    { id: 'fr-fut-cond', tenseA: 'futur_simple' as Tense, tenseB: 'conditionnel_present' as Tense, label: { en: 'Future vs. Conditional', es: 'Futuro vs. Condicional', fr: 'Futur vs. Conditionnel', de: 'Futur vs. Konditional' } },
    { id: 'fr-subj-pres', tenseA: 'subjonctif_present' as Tense, tenseB: 'present' as Tense, label: { en: 'Subjunctive vs. Present', es: 'Subjuntivo vs. Presente', fr: 'Subjonctif vs. Present', de: 'Subjonctif vs. Präsens' } },
    { id: 'fr-ps-imp', tenseA: 'passe_simple' as Tense, tenseB: 'imparfait' as Tense, label: { en: 'Passe simple vs. Imparfait', es: 'Passe simple vs. Imparfait', fr: 'Passe simple vs. Imparfait', de: 'Passe simple vs. Imparfait' } },
    { id: 'fr-pqp-pc', tenseA: 'plus_que_parfait' as Tense, tenseB: 'passe_compose' as Tense, label: { en: 'Pluperfect vs. Passe compose', es: 'Pluscuamperfecto vs. Passe compose', fr: 'Plus-que-parfait vs. Passe compose', de: 'Plusquamperfekt vs. Passe compose' } },
  ],
  de: [
    { id: 'de-praet-perf', tenseA: 'praeteritum' as Tense, tenseB: 'perfekt' as Tense, label: { en: 'Simple Past vs. Present Perfect', es: 'Pretérito vs. Perfecto', fr: 'Prétérit vs. Parfait', de: 'Präteritum vs. Perfekt' } },
    { id: 'de-konj1-konj2', tenseA: 'konjunktiv_i' as Tense, tenseB: 'konjunktiv_ii' as Tense, label: { en: 'Subjunctive I vs. II', es: 'Subjuntivo I vs. II', fr: 'Subjonctif I vs. II', de: 'Konjunktiv I vs. II' } },
    { id: 'de-praes-fut', tenseA: 'praesens' as Tense, tenseB: 'futur_i' as Tense, label: { en: 'Present vs. Future I', es: 'Presente vs. Futuro I', fr: 'Présent vs. Futur I', de: 'Präsens vs. Futur I' } },
    { id: 'de-perf-pqp', tenseA: 'perfekt' as Tense, tenseB: 'plusquamperfekt' as Tense, label: { en: 'Perfect vs. Pluperfect', es: 'Perfecto vs. Pluscuamperfecto', fr: 'Parfait vs. Plus-que-parfait', de: 'Perfekt vs. Plusquamperfekt' } },
  ],
  en: [
    { id: 'en-simple-cont', tenseA: 'present_simple_en' as Tense, tenseB: 'present_continuous_en' as Tense, label: { en: 'Present Simple vs. Continuous', es: 'Presente Simple vs. Continuo', fr: 'Present Simple vs. Continu', de: 'Present Simple vs. Continuous' } },
    { id: 'en-past-perf', tenseA: 'past_simple_en' as Tense, tenseB: 'present_perfect_en' as Tense, label: { en: 'Past Simple vs. Present Perfect', es: 'Pasado Simple vs. Presente Perfecto', fr: 'Past Simple vs. Present Perfect', de: 'Past Simple vs. Present Perfect' } },
    { id: 'en-will-going', tenseA: 'future_will' as Tense, tenseB: 'future_going_to' as Tense, label: { en: 'Will vs. Going to', es: 'Will vs. Going to', fr: 'Will vs. Going to', de: 'Will vs. Going to' } },
    { id: 'en-cond-past', tenseA: 'conditional_en' as Tense, tenseB: 'past_simple_en' as Tense, label: { en: 'Conditional vs. Past Simple', es: 'Condicional vs. Pasado Simple', fr: 'Conditionnel vs. Past Simple', de: 'Konditional vs. Past Simple' } },
  ],
};

export function generateMinimalPairExercises(
  practiceLang: PracticeLanguage,
  uiLang: UILanguage,
  pair: TensePair,
  count: number = 10
): MinimalPairExercise[] {
  const verbs = getVerbsForLanguage(practiceLang);
  const exercises: MinimalPairExercise[] = [];
  const maxAttempts = count * 10;
  let attempts = 0;

  const hints = contextHints[pair.id];
  const explanations = explanationTemplates[pair.id];

  while (exercises.length < count && attempts < maxAttempts) {
    attempts++;
    const verb = verbs[Math.floor(Math.random() * verbs.length)];

    // Alternate between tenseA and tenseB
    const useTenseA = exercises.length % 2 === 0;
    const correctTense = useTenseA ? pair.tenseA : pair.tenseB;
    const wrongTense = useTenseA ? pair.tenseB : pair.tenseA;
    const hintIndex = useTenseA ? 0 : 1;
    const explIndex = useTenseA ? 0 : 1;

    const conjugation = verb.conjugations[correctTense];
    if (!conjugation) continue;

    const pronouns = Object.keys(conjugation);
    const pronoun = pronouns[Math.floor(Math.random() * pronouns.length)];
    const form = conjugation[pronoun];
    if (!form) continue;

    // Randomize option order
    const options: [Tense, Tense] = Math.random() < 0.5
      ? [pair.tenseA, pair.tenseB]
      : [pair.tenseB, pair.tenseA];

    exercises.push({
      id: nextId(),
      verb: verb.infinitive,
      infinitive: verb.infinitive,
      pronoun,
      conjugatedForm: form,
      contextHint: hints
        ? { en: hints.en[hintIndex], es: hints.es[hintIndex], fr: hints.fr[hintIndex], de: hints.de[hintIndex] }
        : { en: '', es: '', fr: '', de: '' },
      correctTense,
      wrongTense,
      options,
      explanation: explanations
        ? { en: explanations.en[explIndex], es: explanations.es[explIndex], fr: explanations.fr[explIndex], de: explanations.de[explIndex] }
        : { en: '', es: '', fr: '', de: '' },
    });
  }

  return shuffle(exercises);
}
