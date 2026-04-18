import {
  Exercise,
  LevelDefinition,
  PracticeLanguage,
  UILanguage,
} from '../types';
import { generateLessonExercises } from './lesson-exercise-generator';
import { shuffle } from '../utils/shuffle';

export const LEVELUP_TOTAL_QUESTIONS = 20;
export const LEVELUP_PASS_PERCENT = 80;

/**
 * Generates a level-up test with exactly 20 questions from the current level's lessons.
 * Distributes questions evenly across lessons, then fills remaining slots round-robin.
 */
export function generateLevelUpTest(
  levelDef: LevelDefinition,
  practiceLang: PracticeLanguage,
  uiLang: UILanguage
): Exercise[] {
  const lessonCount = levelDef.lessons.length;
  if (lessonCount === 0) return [];

  const perLesson = Math.floor(LEVELUP_TOTAL_QUESTIONS / lessonCount);
  let remaining = LEVELUP_TOTAL_QUESTIONS - perLesson * lessonCount;

  const allExercises: Exercise[] = [];

  for (const lesson of levelDef.lessons) {
    const lessonExercises = generateLessonExercises(lesson, practiceLang, uiLang);
    const take = perLesson + (remaining > 0 ? 1 : 0);
    if (remaining > 0) remaining--;
    const picked = shuffle(lessonExercises).slice(0, take);
    allExercises.push(...picked);
  }

  return shuffle(allExercises);
}
