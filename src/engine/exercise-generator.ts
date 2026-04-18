import {
  Exercise,
  ExerciseType,
  Tense,
  PracticeLanguage,
  UILanguage,
  Verb,
  ConjugationExercise,
  FillBlankExercise,
  TranslationExercise,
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
  const types: ExerciseType[] = ['conjugation', 'fill_blank', 'translation'];
  if (selectedTenseCount >= 3) {
    types.push('tense_recognition');
  }
  return types;
}

function getRandomPronoun(verb: Verb, tense: Tense): { pronoun: string; form: string } | null {
  const conjugation = verb.conjugations[tense];
  if (!conjugation) return null;
  const pronouns = Object.keys(conjugation);
  const pronoun = pronouns[Math.floor(Math.random() * pronouns.length)];
  return { pronoun, form: conjugation[pronoun] };
}

function buildConjugationExercise(
  verb: Verb,
  tense: Tense,
  uiLang: UILanguage,
  tenseName: string
): ConjugationExercise | null {
  const result = getRandomPronoun(verb, tense);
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

function buildFillBlankExercise(
  verb: Verb,
  tense: Tense,
  practiceLang: PracticeLanguage,
  tenseName: string
): FillBlankExercise | null {
  const result = getRandomPronoun(verb, tense);
  if (!result) return null;

  return {
    id: nextId(),
    type: 'fill_blank',
    tense,
    verb: verb.infinitive,
    correctAnswer: result.form,
    explanation: `${verb.infinitive} (${tenseName}): ${result.pronoun} → ${result.form}`,
    sentence: `______ (${verb.infinitive})`,
    pronoun: result.pronoun,
    inputMode: 'free_text',
  };
}

function buildTranslationExercise(
  verb: Verb,
  tense: Tense,
  uiLang: UILanguage,
  tenseName: string
): TranslationExercise | null {
  const result = getRandomPronoun(verb, tense);
  if (!result) return null;

  const translation = verb.translation[uiLang] || verb.translation.en;
  const verbDisplay = uiLang === 'en' ? translation.replace(/^to /, '') : translation;

  return {
    id: nextId(),
    type: 'translation',
    tense,
    verb: verb.infinitive,
    correctAnswer: result.form,
    explanation: `${verb.infinitive} (${tenseName}): ${result.pronoun} → ${result.form}`,
    sourceSentence: verbDisplay,
    pronoun: result.pronoun,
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
  uiLang: UILanguage
): TenseRecognitionExercise | null {
  const result = getRandomPronoun(verb, tense);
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
  repeatVerbs?: string[]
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
        exercise = buildConjugationExercise(verb, tense, uiLang, tenseName);
        break;
      case 'fill_blank':
        exercise = buildFillBlankExercise(verb, tense, practiceLang, tenseName);
        break;
      case 'translation':
        exercise = buildTranslationExercise(verb, tense, uiLang, tenseName);
        break;
      case 'tense_recognition':
        exercise = buildTenseRecognitionExercise(verb, tense, practiceLang, tenseName, uiLang);
        break;
    }

    if (exercise) {
      exercises.push(exercise);
      typeIndex++;
    }
  }

  return shuffle(exercises);
}
