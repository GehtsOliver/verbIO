import { Exercise, PracticeLanguage, UILanguage, Tense, Verb } from '../types';
import { SM2Item } from '../types/sm2';
import { getVerbsForLanguage } from '../data/verbs';
import { tensesByLanguage } from '../data/tenses';
import { shuffle } from '../utils/shuffle';

const MAX_REVIEW_EXERCISES = 20;

let exerciseCounter = 0;
function nextId(): string {
  return `rev-${Date.now()}-${exerciseCounter++}`;
}

function getRandomPronoun(verb: Verb, tense: Tense): { pronoun: string; form: string } | null {
  const conjugation = verb.conjugations[tense];
  if (!conjugation) return null;
  const pronouns = Object.keys(conjugation);
  const pronoun = pronouns[Math.floor(Math.random() * pronouns.length)];
  return { pronoun, form: conjugation[pronoun] };
}

function buildExerciseForItem(
  item: SM2Item,
  verbs: Verb[],
  practiceLang: PracticeLanguage,
  uiLang: UILanguage,
  typeIndex: number,
): Exercise | null {
  const tense = item.tense as Tense;
  const verb = item.verb
    ? verbs.find((v) => v.infinitive === item.verb)
    : verbs.find((v) => v.conjugations[tense]);

  if (!verb) return null;

  const result = getRandomPronoun(verb, tense);
  if (!result) return null;

  const tenseDef = tensesByLanguage[practiceLang].find((t) => t.id === tense);
  const tenseName = tenseDef?.label[uiLang] ?? tense;
  const explanation = `${verb.infinitive} (${tenseName}): ${result.pronoun} → ${result.form}`;

  const type = typeIndex % 3;

  if (type === 0) {
    return {
      id: nextId(),
      type: 'conjugation',
      tense,
      verb: verb.infinitive,
      correctAnswer: result.form,
      explanation,
      pronoun: result.pronoun,
      infinitive: verb.infinitive,
    };
  }

  if (type === 1) {
    return {
      id: nextId(),
      type: 'fill_blank',
      tense,
      verb: verb.infinitive,
      correctAnswer: result.form,
      explanation,
      sentence: `______ (${verb.infinitive})`,
      pronoun: result.pronoun,
      inputMode: 'free_text' as const,
    };
  }

  const translation = verb.translation[uiLang] || verb.translation.en;
  const verbDisplay = uiLang === 'en' ? translation.replace(/^to /, '') : translation;

  return {
    id: nextId(),
    type: 'translation',
    tense,
    verb: verb.infinitive,
    correctAnswer: result.form,
    explanation,
    sourceSentence: verbDisplay,
    pronoun: result.pronoun,
  };
}

export function generateExercisesForReview(
  dueItems: SM2Item[],
  practiceLang: PracticeLanguage,
  uiLang: UILanguage
): Exercise[] {
  if (dueItems.length === 0) return [];

  const verbs = getVerbsForLanguage(practiceLang);
  const selected = shuffle([...dueItems]).slice(0, MAX_REVIEW_EXERCISES);
  const exercises: Exercise[] = [];

  for (let i = 0; i < selected.length; i++) {
    const exercise = buildExerciseForItem(selected[i], verbs, practiceLang, uiLang, i);
    if (exercise) {
      exercises.push(exercise);
    }
  }

  return shuffle(exercises);
}
