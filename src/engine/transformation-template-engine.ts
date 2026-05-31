import { PracticeLanguage, UILanguage, Tense, Verb, TransformationExercise } from '../types';
import { getVerbsForLanguage } from '../data/verbs';
import { tensesByLanguage } from '../data/tenses';
import { shuffle } from '../utils/shuffle';

interface SentenceTail {
  tail: string;
  verbs: string[];
}

const sentenceTails: Record<PracticeLanguage, SentenceTail[]> = {
  es: [
    { tail: 'con mi madre.', verbs: ['hablar', 'vivir', 'salir', 'cenar'] },
    { tail: 'en el restaurante.', verbs: ['comer', 'cenar', 'trabajar', 'hablar'] },
    { tail: 'una carta.', verbs: ['escribir', 'leer', 'recibir', 'mandar'] },
    { tail: 'al parque.', verbs: ['ir', 'venir', 'correr', 'caminar'] },
    { tail: 'la verdad.', verbs: ['decir', 'saber', 'conocer', 'entender'] },
    { tail: 'un libro.', verbs: ['leer', 'comprar', 'escribir', 'buscar'] },
    { tail: 'en Madrid.', verbs: ['vivir', 'trabajar', 'estudiar', 'cenar'] },
    { tail: 'la tarea.', verbs: ['hacer', 'terminar', 'empezar', 'olvidar'] },
    { tail: 'mucho dinero.', verbs: ['tener', 'ganar', 'perder', 'gastar'] },
    { tail: 'español.', verbs: ['hablar', 'aprender', 'estudiar', 'enseñar'] },
    { tail: 'al cine.', verbs: ['ir', 'venir', 'correr', 'caminar'] },
    { tail: 'muy rápido.', verbs: ['correr', 'conducir', 'hablar', 'leer'] },
    { tail: 'a las ocho.', verbs: ['venir', 'llegar', 'salir', 'empezar'] },
    { tail: 'una pizza.', verbs: ['comer', 'pedir', 'hacer', 'traer'] },
    { tail: 'en la oficina.', verbs: ['trabajar', 'dormir', 'hablar', 'comer'] },
  ],
  fr: [
    { tail: 'avec mon ami.', verbs: ['parler', 'sortir', 'manger', 'dîner'] },
    { tail: 'au restaurant.', verbs: ['manger', 'aller', 'travailler', 'dîner'] },
    { tail: 'une lettre.', verbs: ['écrire', 'lire', 'recevoir', 'envoyer'] },
    { tail: 'au parc.', verbs: ['aller', 'courir', 'venir', 'marcher'] },
    { tail: 'la vérité.', verbs: ['dire', 'savoir', 'connaître', 'comprendre'] },
    { tail: 'un livre.', verbs: ['lire', 'acheter', 'écrire', 'chercher'] },
    { tail: 'à Paris.', verbs: ['vivre', 'habiter', 'aller', 'travailler'] },
    { tail: 'les devoirs.', verbs: ['faire', 'finir', 'commencer', 'oublier'] },
    { tail: 'beaucoup d\'argent.', verbs: ['avoir', 'gagner', 'perdre', 'dépenser'] },
    { tail: 'français.', verbs: ['parler', 'apprendre', 'étudier', 'enseigner'] },
    { tail: 'au cinéma.', verbs: ['aller', 'venir', 'courir', 'marcher'] },
    { tail: 'très vite.', verbs: ['courir', 'conduire', 'parler', 'lire'] },
    { tail: 'à huit heures.', verbs: ['venir', 'arriver', 'partir', 'commencer'] },
    { tail: 'une pizza.', verbs: ['manger', 'commander', 'faire', 'apporter'] },
    { tail: 'au bureau.', verbs: ['travailler', 'dormir', 'parler', 'manger'] },
  ],
  de: [
    { tail: 'mit meiner Mutter.', verbs: ['sprechen', 'sein', 'gehen', 'leben'] },
    { tail: 'im Restaurant.', verbs: ['essen', 'sein', 'arbeiten', 'sprechen'] },
    { tail: 'einen Brief.', verbs: ['schreiben', 'lesen', 'bekommen', 'schicken'] },
    { tail: 'in den Park.', verbs: ['gehen', 'kommen', 'laufen', 'fahren'] },
    { tail: 'die Wahrheit.', verbs: ['sagen', 'wissen', 'kennen', 'verstehen'] },
    { tail: 'ein Buch.', verbs: ['lesen', 'kaufen', 'schreiben', 'suchen'] },
    { tail: 'in Berlin.', verbs: ['leben', 'wohnen', 'sein', 'arbeiten'] },
    { tail: 'die Hausaufgaben.', verbs: ['machen', 'vergessen', 'beginnen', 'haben'] },
    { tail: 'viel Geld.', verbs: ['haben', 'verdienen', 'verlieren', 'brauchen'] },
    { tail: 'Deutsch.', verbs: ['sprechen', 'lernen', 'studieren', 'verstehen'] },
    { tail: 'ins Kino.', verbs: ['gehen', 'kommen', 'laufen', 'fahren'] },
    { tail: 'sehr schnell.', verbs: ['laufen', 'fahren', 'sprechen', 'lesen'] },
    { tail: 'um acht Uhr.', verbs: ['kommen', 'gehen', 'sein', 'bleiben'] },
    { tail: 'eine Pizza.', verbs: ['essen', 'bestellen', 'machen', 'bringen'] },
    { tail: 'im Büro.', verbs: ['arbeiten', 'sein', 'schlafen', 'sprechen'] },
  ],
  en: [
    { tail: 'with my mother.', verbs: ['speak', 'live', 'eat', 'go'] },
    { tail: 'at the restaurant.', verbs: ['eat', 'work', 'speak', 'sit'] },
    { tail: 'a letter.', verbs: ['write', 'read', 'send', 'receive'] },
    { tail: 'to the park.', verbs: ['go', 'come', 'run', 'walk'] },
    { tail: 'the truth.', verbs: ['tell', 'know', 'understand', 'see'] },
    { tail: 'a book.', verbs: ['read', 'buy', 'write', 'find'] },
    { tail: 'in London.', verbs: ['live', 'work', 'study', 'teach'] },
    { tail: 'the homework.', verbs: ['do', 'finish', 'start', 'forget'] },
    { tail: 'a lot of money.', verbs: ['have', 'earn', 'spend', 'lose'] },
    { tail: 'English.', verbs: ['speak', 'learn', 'study', 'teach'] },
    { tail: 'to the cinema.', verbs: ['go', 'come', 'walk', 'drive'] },
    { tail: 'very fast.', verbs: ['run', 'drive', 'speak', 'read'] },
    { tail: 'at eight o\'clock.', verbs: ['come', 'arrive', 'leave', 'start'] },
    { tail: 'a pizza.', verbs: ['eat', 'make', 'bring', 'buy'] },
    { tail: 'at the office.', verbs: ['work', 'sleep', 'speak', 'eat'] },
  ],
};

interface TenseChangePair {
  source: Tense;
  target: Tense;
  instructionKey: string;
}

const tenseChangePairs: Record<PracticeLanguage, TenseChangePair[]> = {
  es: [
    { source: 'presente', target: 'preterito_indefinido', instructionKey: 'pretérito indefinido' },
    { source: 'presente', target: 'preterito_imperfecto', instructionKey: 'pretérito imperfecto' },
    { source: 'presente', target: 'preterito_perfecto', instructionKey: 'pretérito perfecto' },
    { source: 'presente', target: 'futuro_simple', instructionKey: 'futuro simple' },
    { source: 'presente', target: 'condicional_simple', instructionKey: 'condicional simple' },
  ],
  fr: [
    { source: 'present', target: 'passe_compose', instructionKey: 'passé composé' },
    { source: 'present', target: 'imparfait', instructionKey: 'imparfait' },
    { source: 'present', target: 'futur_simple', instructionKey: 'futur simple' },
    { source: 'present', target: 'conditionnel_present', instructionKey: 'conditionnel présent' },
  ],
  de: [
    { source: 'praesens', target: 'perfekt', instructionKey: 'Perfekt' },
    { source: 'praesens', target: 'praeteritum', instructionKey: 'Präteritum' },
    { source: 'praesens', target: 'futur_i', instructionKey: 'Futur I' },
  ],
  en: [
    { source: 'present_simple_en', target: 'past_simple_en', instructionKey: 'past simple' },
    { source: 'present_simple_en', target: 'present_perfect_en', instructionKey: 'present perfect' },
    { source: 'present_simple_en', target: 'future_will', instructionKey: 'future (will)' },
    { source: 'present_simple_en', target: 'conditional_en', instructionKey: 'conditional' },
  ],
};

const instructionTemplates: Record<PracticeLanguage, {
  tenseChange: (tense: string) => Record<UILanguage, string>;
  personChange: (pronoun: string) => Record<UILanguage, string>;
}> = {
  es: {
    tenseChange: (t) => ({
      en: `Rewrite in ${t}`, es: `Reescribe en ${t}`,
      fr: `Réécris au ${t}`, de: `Schreibe im ${t} um`,
    }),
    personChange: (p) => ({
      en: `Change subject to "${p}"`, es: `Cambia el sujeto a «${p}»`,
      fr: `Change le sujet en « ${p} »`, de: `Ändere das Subjekt zu „${p}"`,
    }),
  },
  fr: {
    tenseChange: (t) => ({
      en: `Rewrite in ${t}`, es: `Reescribe en ${t}`,
      fr: `Réécris au ${t}`, de: `Schreibe im ${t} um`,
    }),
    personChange: (p) => ({
      en: `Change subject to "${p}"`, es: `Cambia el sujeto a «${p}»`,
      fr: `Change le sujet en « ${p} »`, de: `Ändere das Subjekt zu „${p}"`,
    }),
  },
  de: {
    tenseChange: (t) => ({
      en: `Rewrite in ${t}`, es: `Reescribe en ${t}`,
      fr: `Réécris au ${t}`, de: `Schreibe im ${t} um`,
    }),
    personChange: (p) => ({
      en: `Change subject to "${p}"`, es: `Cambia el sujeto a «${p}»`,
      fr: `Change le sujet en « ${p} »`, de: `Ändere das Subjekt zu „${p}"`,
    }),
  },
  en: {
    tenseChange: (t) => ({
      en: `Rewrite in ${t}`, es: `Reescribe en ${t}`,
      fr: `Réécris au ${t}`, de: `Schreibe im ${t} um`,
    }),
    personChange: (p) => ({
      en: `Change subject to "${p}"`, es: `Cambia el sujeto a «${p}»`,
      fr: `Change le sujet en « ${p} »`, de: `Ändere das Subjekt zu „${p}"`,
    }),
  },
};

function applyFrenchElision(pronoun: string, nextWord: string): string {
  const vowelOrH = /^[aeéèêiïoôuùûyh]/i;
  if (!vowelOrH.test(nextWord)) return `${pronoun} `;
  const elisionMap: Record<string, string> = {
    'je': "j'", 'me': "m'", 'te': "t'", 'le': "l'", 'la': "l'",
    'se': "s'", 'ne': "n'", 'de': "d'", 'que': "qu'",
  };
  return elisionMap[pronoun.toLowerCase()] ?? `${pronoun} `;
}

function buildSentence(pronoun: string, form: string, tail: string, lang: PracticeLanguage): string {
  if (lang === 'fr') {
    const prefix = applyFrenchElision(pronoun, form);
    return `${prefix}${form} ${tail}`.trim();
  }
  if (lang === 'de') {
    const parts = form.split(' ');
    if (parts.length >= 2) {
      const aux = parts[0];
      const rest = parts.slice(1).join(' ');
      const tailNoPunct = tail.replace(/[.!?]$/, '');
      return `${pronoun} ${aux} ${tailNoPunct} ${rest}.`.replace(/\s+/g, ' ').trim();
    }
    return `${pronoun} ${form} ${tail}`.trim();
  }
  return `${pronoun} ${form} ${tail}`.trim();
}

let counter = 0;
function nextId(): string {
  return `tf-gen-${Date.now()}-${counter++}`;
}

function findTailForVerb(lang: PracticeLanguage, infinitive: string): SentenceTail | null {
  const tails = sentenceTails[lang].filter((t) => t.verbs.includes(infinitive));
  if (tails.length === 0) return null;
  return tails[Math.floor(Math.random() * tails.length)];
}

function getTailVerbs(lang: PracticeLanguage): Set<string> {
  const verbs = new Set<string>();
  for (const tail of sentenceTails[lang]) {
    for (const v of tail.verbs) verbs.add(v);
  }
  return verbs;
}

export function generateTenseChangeExercises(
  lang: PracticeLanguage,
  uiLang: UILanguage,
  count: number,
  targetTenses?: Tense[],
): TransformationExercise[] {
  const allVerbs = getVerbsForLanguage(lang);
  const tailVerbs = getTailVerbs(lang);
  const verbs = allVerbs.filter((v) => tailVerbs.has(v.infinitive));
  const pairs = tenseChangePairs[lang];
  const filteredPairs = targetTenses && targetTenses.length > 0
    ? pairs.filter((p) => targetTenses.includes(p.target))
    : pairs;

  if (filteredPairs.length === 0) return [];

  const exercises: TransformationExercise[] = [];
  const maxAttempts = count * 15;
  let attempts = 0;
  const seen = new Set<string>();

  while (exercises.length < count && attempts < maxAttempts) {
    attempts++;
    const pair = filteredPairs[Math.floor(Math.random() * filteredPairs.length)];
    const verb = verbs[Math.floor(Math.random() * verbs.length)];

    const sourceConj = verb.conjugations[pair.source];
    const targetConj = verb.conjugations[pair.target];
    if (!sourceConj || !targetConj) continue;

    const pronouns = Object.keys(sourceConj).filter((p) => targetConj[p]);
    if (pronouns.length === 0) continue;

    const pronoun = pronouns[Math.floor(Math.random() * pronouns.length)];
    const sourceForm = sourceConj[pronoun];
    const targetForm = targetConj[pronoun];
    if (!sourceForm || !targetForm || sourceForm === targetForm) continue;

    const key = `${verb.infinitive}-${pair.target}-${pronoun}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const tail = findTailForVerb(lang, verb.infinitive);
    const tailStr = tail ? tail.tail : '';

    const sourceSentence = buildSentence(pronoun, sourceForm, tailStr, lang);
    const targetSentence = buildSentence(pronoun, targetForm, tailStr, lang);

    const tenseDef = tensesByLanguage[lang].find((t) => t.id === pair.target);
    const tenseName = tenseDef?.label[uiLang] || pair.instructionKey;

    exercises.push({
      id: nextId(),
      type: 'transformation',
      tense: pair.target,
      verb: verb.infinitive,
      correctAnswer: targetSentence,
      explanation: `${verb.infinitive}: ${lang === 'fr' ? applyFrenchElision(pronoun, sourceForm) : pronoun + ' ' + sourceForm} → ${lang === 'fr' ? applyFrenchElision(pronoun, targetForm) : pronoun + ' ' + targetForm} (${tenseName})`,
      sourceSentence,
      instruction: instructionTemplates[lang].tenseChange(pair.instructionKey)[uiLang]
        || instructionTemplates[lang].tenseChange(pair.instructionKey).en,
    });
  }

  return shuffle(exercises).slice(0, count);
}

export function generatePersonChangeExercises(
  lang: PracticeLanguage,
  uiLang: UILanguage,
  count: number,
  tenses?: Tense[],
): TransformationExercise[] {
  const allVerbs = getVerbsForLanguage(lang);
  const tailVerbs = getTailVerbs(lang);
  const verbs = allVerbs.filter((v) => tailVerbs.has(v.infinitive));
  const langTenses = tensesByLanguage[lang];
  const availableTenses = tenses && tenses.length > 0
    ? langTenses.filter((t) => tenses.includes(t.id))
    : langTenses.slice(0, 3);

  if (availableTenses.length === 0) return [];

  const exercises: TransformationExercise[] = [];
  const maxAttempts = count * 15;
  let attempts = 0;
  const seen = new Set<string>();

  while (exercises.length < count && attempts < maxAttempts) {
    attempts++;
    const tenseDef = availableTenses[Math.floor(Math.random() * availableTenses.length)];
    const verb = verbs[Math.floor(Math.random() * verbs.length)];
    const conj = verb.conjugations[tenseDef.id];
    if (!conj) continue;

    const pronouns = Object.keys(conj).filter((p) => conj[p]);
    if (pronouns.length < 2) continue;

    const srcIdx = Math.floor(Math.random() * pronouns.length);
    let tgtIdx = Math.floor(Math.random() * (pronouns.length - 1));
    if (tgtIdx >= srcIdx) tgtIdx++;

    const srcPronoun = pronouns[srcIdx];
    const tgtPronoun = pronouns[tgtIdx];
    const srcForm = conj[srcPronoun];
    const tgtForm = conj[tgtPronoun];
    if (!srcForm || !tgtForm || srcForm === tgtForm) continue;

    const key = `${verb.infinitive}-${tenseDef.id}-${srcPronoun}-${tgtPronoun}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const tail = findTailForVerb(lang, verb.infinitive);
    const tailStr = tail ? tail.tail : '';

    const sourceSentence = buildSentence(srcPronoun, srcForm, tailStr, lang);
    const targetSentence = buildSentence(tgtPronoun, tgtForm, tailStr, lang);

    exercises.push({
      id: nextId(),
      type: 'transformation',
      tense: tenseDef.id,
      verb: verb.infinitive,
      correctAnswer: targetSentence,
      explanation: `${verb.infinitive}: ${lang === 'fr' ? applyFrenchElision(srcPronoun, srcForm) : srcPronoun + ' ' + srcForm} → ${lang === 'fr' ? applyFrenchElision(tgtPronoun, tgtForm) : tgtPronoun + ' ' + tgtForm}`,
      sourceSentence,
      instruction: instructionTemplates[lang].personChange(tgtPronoun)[uiLang]
        || instructionTemplates[lang].personChange(tgtPronoun).en,
    });
  }

  return shuffle(exercises).slice(0, count);
}

// ─── Negation & Question generators ─────────────────────────────────

const negQuestionTenses: Record<PracticeLanguage, Tense[]> = {
  es: ['presente', 'preterito_indefinido', 'preterito_imperfecto', 'preterito_perfecto', 'futuro_simple'],
  fr: ['present', 'imparfait', 'passe_compose', 'futur_simple', 'conditionnel_present'],
  de: ['praesens', 'praeteritum', 'perfekt', 'futur_i'],
  en: ['present_simple_en', 'past_simple_en', 'present_perfect_en', 'future_will', 'conditional_en'],
};

const enDoSupportTenses = new Set<Tense>(['present_simple_en', 'past_simple_en']);

function capitalizeFirst(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function isENThirdPerson(pronoun: string): boolean {
  const p = pronoun.toLowerCase().split('/')[0];
  return p === 'he' || p === 'she' || p === 'it';
}

function negateENAux(aux: string): string {
  const map: Record<string, string> = {
    have: "haven't", has: "hasn't", had: "hadn't",
    will: "won't", would: "wouldn't",
    am: "am not", is: "isn't", are: "aren't",
    was: "wasn't", were: "weren't",
  };
  return map[aux.toLowerCase()] ?? `${aux} not`;
}

function buildNegatedSentence(
  pronoun: string, form: string, tail: string, lang: PracticeLanguage,
  tense: Tense, infinitive: string,
): string {
  const t = tail.replace(/[.!?]$/, '');

  if (lang === 'es') {
    return `${pronoun} no ${form} ${t}.`;
  }

  if (lang === 'fr') {
    const parts = form.split(' ');
    const ne = applyFrenchElision('ne', parts[0]);
    const negated = parts.length > 1
      ? `${ne}${parts[0]} pas ${parts.slice(1).join(' ')}`
      : `${ne}${parts[0]} pas`;
    return `${pronoun} ${negated} ${t}.`.replace(/\s+/g, ' ').trim();
  }

  if (lang === 'de') {
    const parts = form.split(' ');
    if (parts.length >= 2) {
      return `${pronoun} ${parts[0]} nicht ${t} ${parts.slice(1).join(' ')}.`.replace(/\s+/g, ' ').trim();
    }
    return `${pronoun} ${form} nicht ${t}.`;
  }

  if (enDoSupportTenses.has(tense)) {
    const doNeg = tense === 'past_simple_en' ? "didn't" : (isENThirdPerson(pronoun) ? "doesn't" : "don't");
    return `${pronoun} ${doNeg} ${infinitive} ${t}.`;
  }
  const parts = form.split(' ');
  return `${pronoun} ${negateENAux(parts[0])} ${parts.slice(1).join(' ')} ${t}.`.replace(/\s+/g, ' ').trim();
}

function buildQuestionSentence(
  pronoun: string, form: string, tail: string, lang: PracticeLanguage,
  tense: Tense, infinitive: string,
): string {
  const t = tail.replace(/[.!?]$/, '');

  if (lang === 'es') {
    return `¿${capitalizeFirst(form)} ${t}?`;
  }

  if (lang === 'fr') {
    const decl = buildSentence(pronoun, form, t + '.', lang);
    const body = decl.charAt(0).toLowerCase() + decl.slice(1).replace(/\.$/, '');
    return /^[aeéèêiïoôuùûyh]/i.test(body)
      ? `Est-ce qu'${body} ?`
      : `Est-ce que ${body} ?`;
  }

  if (lang === 'de') {
    const pQ = pronoun === 'Sie' ? 'Sie' : pronoun.toLowerCase();
    const parts = form.split(' ');
    if (parts.length >= 2) {
      return `${capitalizeFirst(parts[0])} ${pQ} ${t} ${parts.slice(1).join(' ')}?`.replace(/\s+/g, ' ').trim();
    }
    return `${capitalizeFirst(form)} ${pQ} ${t}?`.replace(/\s+/g, ' ').trim();
  }

  const pEN = pronoun === 'I' ? 'I' : pronoun.toLowerCase();
  if (enDoSupportTenses.has(tense)) {
    const doQ = tense === 'past_simple_en' ? 'Did' : (isENThirdPerson(pronoun) ? 'Does' : 'Do');
    return `${doQ} ${pEN} ${infinitive} ${t}?`;
  }
  const parts = form.split(' ');
  return `${capitalizeFirst(parts[0])} ${pEN} ${parts.slice(1).join(' ')} ${t}?`.replace(/\s+/g, ' ').trim();
}

const negationInstructions: Record<PracticeLanguage, Record<UILanguage, string>> = {
  es: { en: 'Make negative', es: 'Haz la negación', fr: 'Mets à la forme négative', de: 'Verneine den Satz' },
  fr: { en: 'Make negative', es: 'Haz la negación', fr: 'Mets à la forme négative', de: 'Verneine den Satz' },
  de: { en: 'Make negative (use nicht)', es: 'Haz la negación (usa nicht)', fr: 'Mets à la forme négative (utilise nicht)', de: 'Verneine den Satz (benutze nicht)' },
  en: { en: 'Make negative', es: 'Haz la negación', fr: 'Mets à la forme négative', de: 'Verneine den Satz' },
};

const questionInstructions: Record<PracticeLanguage, Record<UILanguage, string>> = {
  es: { en: 'Form a yes/no question', es: 'Formula una pregunta de sí/no', fr: 'Forme une question oui/non', de: 'Bilde eine Ja/Nein-Frage' },
  fr: { en: 'Form a question (Est-ce que)', es: 'Formula una pregunta (Est-ce que)', fr: 'Forme une question (Est-ce que)', de: 'Bilde eine Frage (Est-ce que)' },
  de: { en: 'Form a yes/no question', es: 'Formula una pregunta de sí/no', fr: 'Forme une question oui/non', de: 'Bilde eine Ja/Nein-Frage' },
  en: { en: 'Form a yes/no question', es: 'Formula una pregunta de sí/no', fr: 'Forme une question oui/non', de: 'Bilde eine Ja/Nein-Frage' },
};

export function generateNegationExercises(
  lang: PracticeLanguage,
  uiLang: UILanguage,
  count: number,
  tenses?: Tense[],
): TransformationExercise[] {
  const allVerbs = getVerbsForLanguage(lang);
  const tailVerbs = getTailVerbs(lang);
  const verbs = allVerbs.filter((v) => tailVerbs.has(v.infinitive));
  const pool = negQuestionTenses[lang];
  const availTenses = tenses && tenses.length > 0
    ? pool.filter((t) => tenses.includes(t))
    : pool;

  if (availTenses.length === 0 || verbs.length === 0) return [];

  const exercises: TransformationExercise[] = [];
  const maxAttempts = count * 15;
  let attempts = 0;
  const seen = new Set<string>();

  while (exercises.length < count && attempts < maxAttempts) {
    attempts++;
    const tense = availTenses[Math.floor(Math.random() * availTenses.length)];
    const verb = verbs[Math.floor(Math.random() * verbs.length)];
    const conj = verb.conjugations[tense];
    if (!conj) continue;

    const pronouns = Object.keys(conj).filter((p) => conj[p]);
    if (pronouns.length === 0) continue;
    const pronoun = pronouns[Math.floor(Math.random() * pronouns.length)];
    const form = conj[pronoun];
    if (!form) continue;

    const key = `neg-${verb.infinitive}-${tense}-${pronoun}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const tail = findTailForVerb(lang, verb.infinitive);
    const tailStr = tail ? tail.tail : '';
    const src = buildSentence(pronoun, form, tailStr, lang);
    const tgt = buildNegatedSentence(pronoun, form, tailStr, lang, tense, verb.infinitive);

    let expl: string;
    if (lang === 'es') expl = `${form} → no ${form}`;
    else if (lang === 'fr') {
      const ne = applyFrenchElision('ne', form.split(' ')[0]);
      const fp = form.split(' ');
      expl = fp.length > 1
        ? `${form} → ${ne}${fp[0]} pas ${fp.slice(1).join(' ')}`
        : `${form} → ${ne}${fp[0]} pas`;
    } else if (lang === 'de') {
      expl = form.split(' ').length >= 2
        ? `${form} → ${form.split(' ')[0]} nicht ... ${form.split(' ').slice(1).join(' ')}`
        : `${form} → ${form} nicht`;
    } else if (enDoSupportTenses.has(tense)) {
      const doNeg = tense === 'past_simple_en' ? "didn't" : (isENThirdPerson(pronoun) ? "doesn't" : "don't");
      expl = `${form} → ${doNeg} ${verb.infinitive}`;
    } else {
      const fp = form.split(' ');
      expl = `${form} → ${negateENAux(fp[0])} ${fp.slice(1).join(' ')}`;
    }

    exercises.push({
      id: nextId(),
      type: 'transformation',
      tense,
      verb: verb.infinitive,
      correctAnswer: tgt,
      explanation: `${verb.infinitive}: ${expl}`,
      sourceSentence: src,
      instruction: negationInstructions[lang][uiLang] || negationInstructions[lang].en,
    });
  }

  return shuffle(exercises).slice(0, count);
}

export function generateQuestionFormExercises(
  lang: PracticeLanguage,
  uiLang: UILanguage,
  count: number,
  tenses?: Tense[],
): TransformationExercise[] {
  const allVerbs = getVerbsForLanguage(lang);
  const tailVerbs = getTailVerbs(lang);
  const verbs = allVerbs.filter((v) => tailVerbs.has(v.infinitive));
  const pool = negQuestionTenses[lang];
  const availTenses = tenses && tenses.length > 0
    ? pool.filter((t) => tenses.includes(t))
    : pool;

  if (availTenses.length === 0 || verbs.length === 0) return [];

  const exercises: TransformationExercise[] = [];
  const maxAttempts = count * 15;
  let attempts = 0;
  const seen = new Set<string>();

  while (exercises.length < count && attempts < maxAttempts) {
    attempts++;
    const tense = availTenses[Math.floor(Math.random() * availTenses.length)];
    const verb = verbs[Math.floor(Math.random() * verbs.length)];
    const conj = verb.conjugations[tense];
    if (!conj) continue;

    const pronouns = Object.keys(conj).filter((p) => conj[p]);
    if (pronouns.length === 0) continue;
    const pronoun = pronouns[Math.floor(Math.random() * pronouns.length)];
    const form = conj[pronoun];
    if (!form) continue;

    const key = `q-${verb.infinitive}-${tense}-${pronoun}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const tail = findTailForVerb(lang, verb.infinitive);
    const tailStr = tail ? tail.tail : '';
    const src = buildSentence(pronoun, form, tailStr, lang);
    const tgt = buildQuestionSentence(pronoun, form, tailStr, lang, tense, verb.infinitive);

    let expl: string;
    if (lang === 'es') expl = `${pronoun} ${form} → ¿${capitalizeFirst(form)}...?`;
    else if (lang === 'fr') {
      const srcStr = `${applyFrenchElision(pronoun, form)}${form}`;
      expl = `${srcStr} → Est-ce que ... ?`;
    } else if (lang === 'de') {
      const pQ = pronoun === 'Sie' ? 'Sie' : pronoun.toLowerCase();
      expl = `${pronoun} ${form} → ${capitalizeFirst(form.split(' ')[0])} ${pQ}...?`;
    } else if (enDoSupportTenses.has(tense)) {
      const doQ = tense === 'past_simple_en' ? 'did' : (isENThirdPerson(pronoun) ? 'does' : 'do');
      expl = `${form} → ${doQ} ... ${verb.infinitive}?`;
    } else {
      expl = `${form} → ${capitalizeFirst(form.split(' ')[0])} ...?`;
    }

    exercises.push({
      id: nextId(),
      type: 'transformation',
      tense,
      verb: verb.infinitive,
      correctAnswer: tgt,
      explanation: `${verb.infinitive}: ${expl}`,
      sourceSentence: src,
      instruction: questionInstructions[lang][uiLang] || questionInstructions[lang].en,
    });
  }

  return shuffle(exercises).slice(0, count);
}

export function generateTemplateTransformations(
  lang: PracticeLanguage,
  uiLang: UILanguage,
  count: number,
  tenses?: Tense[],
): TransformationExercise[] {
  const quarter = Math.max(1, Math.floor(count / 4));
  const tenseCount = quarter;
  const personCount = quarter;
  const negCount = quarter;
  const questionCount = Math.max(1, count - tenseCount - personCount - negCount);

  const tenseExercises = generateTenseChangeExercises(lang, uiLang, tenseCount, tenses);
  const personExercises = generatePersonChangeExercises(lang, uiLang, personCount, tenses);
  const negExercises = generateNegationExercises(lang, uiLang, negCount, tenses);
  const questionExercises = generateQuestionFormExercises(lang, uiLang, questionCount, tenses);

  return shuffle([...tenseExercises, ...personExercises, ...negExercises, ...questionExercises]);
}
