import {
  Exercise,
  LessonDefinition,
  PracticeLanguage,
  UILanguage,
  ChoiceExercise,
  ChoiceExerciseSet,
} from '../types';
import { generateExercises } from './exercise-generator';
import { getChoiceExerciseSet as getSpanishChoiceSet } from '../data/choices/spanish';
import { shuffle } from '../utils/shuffle';

let choiceCounter = 0;
function nextChoiceId(): string {
  return `choice-${Date.now()}-${choiceCounter++}`;
}

function getChoiceSet(lang: PracticeLanguage, id: string): ChoiceExerciseSet | undefined {
  switch (lang) {
    case 'es':
      return getSpanishChoiceSet(id);
    case 'fr': {
      try {
        const mod = require('../data/choices/french');
        return mod.getChoiceExerciseSet(id);
      } catch { return undefined; }
    }
    case 'de': {
      try {
        const mod = require('../data/choices/german');
        return mod.getChoiceExerciseSet(id);
      } catch { return undefined; }
    }
    case 'en': {
      try {
        const mod = require('../data/choices/english');
        return mod.getChoiceExerciseSet(id);
      } catch { return undefined; }
    }
    default:
      return undefined;
  }
}

function generateChoiceExercises(
  lang: PracticeLanguage,
  choiceDataId: string,
  count: number,
  uiLang: UILanguage
): ChoiceExercise[] {
  const set = getChoiceSet(lang, choiceDataId);
  if (!set) return [];

  const items = shuffle([...set.items]).slice(0, count);
  return items.map((item) => ({
    id: nextChoiceId(),
    type: 'choice' as const,
    verb: '',
    correctAnswer: item.options[item.correctIndex],
    explanation: item.explanation[uiLang] || item.explanation.en,
    sentence: item.sentence,
    options: item.options,
    correctIndex: item.correctIndex,
  }));
}

export function generateLessonExercises(
  lesson: LessonDefinition,
  practiceLang: PracticeLanguage,
  uiLang: UILanguage,
  exerciseCount?: number,
  repeatVerbs?: string[]
): Exercise[] {
  const count = exerciseCount ?? lesson.exerciseCount;
  const exercises: Exercise[] = [];

  if (lesson.topicType === 'conjugation' && lesson.tenses && lesson.tenses.length > 0) {
    const conjugationExercises = generateExercises(
      practiceLang,
      uiLang,
      lesson.tenses,
      count,
      lesson.verbFilter,
      repeatVerbs
    );
    exercises.push(...conjugationExercises);
  } else if (lesson.choiceDataId) {
    const choiceExercises = generateChoiceExercises(
      practiceLang,
      lesson.choiceDataId,
      count,
      uiLang
    );
    exercises.push(...choiceExercises);
  }

  // For mixed lessons (multiple exercise types), generate a mix
  if (exercises.length === 0 && lesson.exerciseTypes.length > 0) {
    // Fallback: if the lesson has tenses, generate conjugation exercises
    if (lesson.tenses && lesson.tenses.length > 0) {
      const fallback = generateExercises(
        practiceLang,
        uiLang,
        lesson.tenses,
        count,
        lesson.verbFilter,
        repeatVerbs
      );
      exercises.push(...fallback);
    }
  }

  return shuffle(exercises);
}
