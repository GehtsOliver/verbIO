import {
  Exercise,
  ExerciseType,
  Tense,
  PracticeLanguage,
  UILanguage,
  Verb,
  ConjugationExercise,
  TenseRecognitionExercise,
} from '../types';
import { getVerbsForLanguage } from '../data/verbs';
import { tensesByLanguage } from '../data/tenses';
import { shuffle } from '../utils/shuffle';

let exerciseCounter = 0;
function nextId(): string {
  return `ex-${Date.now()}-${exerciseCounter++}`;
}

function getExerciseTypes(selectedTenseCount: number): ExerciseType[] {
  const types: ExerciseType[] = ['conjugation'];
  if (selectedTenseCount >= 3) {
    types.push('tense_recognition');
  }
  return types;
}

function getRandomPronoun(verb: Verb, tense: Tense, pronounFilter?: string[]): { pronoun: string; form: string } | null {
  const conjugation = verb.conjugations[tense];
  if (!conjugation) return null;
  let pronouns = Object.keys(conjugation);
  if (pronounFilter && pronounFilter.length > 0) {
    const filtered = pronouns.filter((p) => pronounFilter.includes(p));
    if (filtered.length > 0) pronouns = filtered;
  }
  const pronoun = pronouns[Math.floor(Math.random() * pronouns.length)];
  return { pronoun, form: conjugation[pronoun] };
}

function buildConjugationExercise(
  verb: Verb,
  tense: Tense,
  uiLang: UILanguage,
  tenseName: string,
  pronounFilter?: string[]
): ConjugationExercise | null {
  const result = getRandomPronoun(verb, tense, pronounFilter);
  if (!result) return null;
  return {
    id: nextId(),
    type: 'conjugation',
    tense,
    verb: verb.infinitive,
    correctAnswer: result.form,
    explanation: `${verb.infinitive} in ${tenseName}: ${result.pronoun} → ${result.form}`,
    pronoun: result.pronoun,
    infinitive: verb.infinitive,
  };
}


const tenseRecognitionTemplates: Record<UILanguage, (form: string, verb: string, tense: string) => string> = {
  en: (form, verb, tense) => `"${form}" is ${verb} conjugated in ${tense}`,
  de: (form, verb, tense) => `"${form}" ist ${verb} konjugiert im ${tense}`,
  es: (form, verb, tense) => `"${form}" es ${verb} conjugado en ${tense}`,
  fr: (form, verb, tense) => `"${form}" est ${verb} conjugué au ${tense}`,
};

function buildTenseRecognitionExercise(
  verb: Verb,
  tense: Tense,
  practiceLang: PracticeLanguage,
  tenseName: string,
  uiLang: UILanguage,
  pronounFilter?: string[]
): TenseRecognitionExercise | null {
  const result = getRandomPronoun(verb, tense, pronounFilter);
  if (!result) return null;

  const allTenses = tensesByLanguage[practiceLang].map((t) => t.id);
  const otherTenses = allTenses.filter((t) => t !== tense);
  const wrongOptions = shuffle(otherTenses).slice(0, 3);
  const options = shuffle([tense, ...wrongOptions]) as Tense[];

  const template = tenseRecognitionTemplates[uiLang] || tenseRecognitionTemplates.en;

  return {
    id: nextId(),
    type: 'tense_recognition',
    tense,
    verb: verb.infinitive,
    correctAnswer: tense,
    explanation: template(result.form, verb.infinitive, tenseName),
    sentence: `${result.pronoun} ${result.form}`,
    options,
  };
}

export function generateExercises(
  practiceLang: PracticeLanguage,
  uiLang: UILanguage,
  selectedTenses: Tense[],
  count: number = 10,
  verbFilter?: { infinitives?: string[]; irregularOnly?: boolean },
  repeatVerbs?: string[],
  pronounFilter?: string[],
): Exercise[] {
  let verbs = getVerbsForLanguage(practiceLang);
  if (verbFilter?.infinitives) {
    const allowed = new Set(verbFilter.infinitives);
    verbs = verbs.filter((v) => allowed.has(v.infinitive));
  }
  if (verbFilter?.irregularOnly) {
    verbs = verbs.filter((v) => v.isIrregular);
  }
  if (verbs.length === 0) {
    verbs = getVerbsForLanguage(practiceLang);
  }

  // Separate repeat verbs (priority) from normal verbs
  const repeatSet = new Set(repeatVerbs ?? []);
  const priorityVerbs = repeatSet.size > 0 ? verbs.filter((v) => repeatSet.has(v.infinitive)) : [];
  const normalVerbs = repeatSet.size > 0 ? verbs.filter((v) => !repeatSet.has(v.infinitive)) : verbs;

  const tenseDefinitions = tensesByLanguage[practiceLang];
  const exercises: Exercise[] = [];
  const types = getExerciseTypes(selectedTenses.length);
  let typeIndex = 0;

  const maxAttempts = count * 10;
  let attempts = 0;

  // Fill priority slots first (repeat verbs), then normal
  const priorityCount = Math.min(priorityVerbs.length, Math.floor(count / 2));

  while (exercises.length < count && attempts < maxAttempts) {
    attempts++;
    const tense = selectedTenses[exercises.length % selectedTenses.length];
    const usePriority = exercises.length < priorityCount && priorityVerbs.length > 0;
    const pool = usePriority ? priorityVerbs : (normalVerbs.length > 0 ? normalVerbs : verbs);
    const verb = pool[Math.floor(Math.random() * pool.length)];
    const type = types[typeIndex % types.length];
    const tenseDef = tenseDefinitions.find((t) => t.id === tense);
    const tenseName = tenseDef?.label[uiLang] || tense;

    let exercise: Exercise | null = null;

    switch (type) {
      case 'conjugation':
        exercise = buildConjugationExercise(verb, tense, uiLang, tenseName, pronounFilter);
        break;
      case 'tense_recognition':
        exercise = buildTenseRecognitionExercise(verb, tense, practiceLang, tenseName, uiLang, pronounFilter);
        break;
    }

    if (exercise) {
      exercises.push(exercise);
      typeIndex++;
    }
  }

  return spreadExercises(exercises);
}

function spreadExercises(exercises: Exercise[]): Exercise[] {
  if (exercises.length <= 2) return shuffle(exercises);

  const byTense = new Map<string | undefined, Exercise[]>();
  for (const ex of shuffle(exercises)) {
    const key = ex.tense ?? '__none__';
    if (!byTense.has(key)) byTense.set(key, []);
    byTense.get(key)!.push(ex);
  }

  const buckets = [...byTense.values()].sort((a, b) => b.length - a.length);
  const result: Exercise[] = [];

  while (buckets.some((b) => b.length > 0)) {
    buckets.sort((a, b) => b.length - a.length);
    for (const bucket of buckets) {
      if (bucket.length === 0) continue;
      const lastTense = result.length > 0 ? result[result.length - 1].tense : undefined;
      if (bucket[0].tense === lastTense && buckets.some((b) => b.length > 0 && b[0].tense !== lastTense)) {
        continue;
      }
      result.push(bucket.shift()!);
      break;
    }
  }

  return result;
}
