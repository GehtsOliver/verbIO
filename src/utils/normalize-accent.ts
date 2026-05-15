import { normalizeSentence } from './normalize-sentence';
import { levenshtein } from './levenshtein';

export function stripAccents(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function compareAnswers(
  userInput: string,
  correctAnswer: string,
  strictAccents: boolean = false
): { correct: boolean; accentWarning: boolean; nearMiss: boolean } {
  const trimmedUser = userInput.trim().toLowerCase();
  const trimmedCorrect = correctAnswer.trim().toLowerCase();

  if (trimmedUser === trimmedCorrect) {
    return { correct: true, accentWarning: false, nearMiss: false };
  }

  if (stripAccents(trimmedUser) === stripAccents(trimmedCorrect)) {
    if (strictAccents) return { correct: false, accentWarning: false, nearMiss: false };
    return { correct: true, accentWarning: true, nearMiss: false };
  }

  const normUser = normalizeSentence(userInput);
  const normCorrect = normalizeSentence(correctAnswer);

  if (normUser === normCorrect) {
    return { correct: true, accentWarning: false, nearMiss: false };
  }

  if (stripAccents(normUser) === stripAccents(normCorrect)) {
    if (strictAccents) return { correct: false, accentWarning: false, nearMiss: false };
    return { correct: true, accentWarning: true, nearMiss: false };
  }

  const dist = levenshtein(normUser, normCorrect);
  const threshold = Math.floor(normCorrect.length * 0.1);

  if (dist <= threshold) {
    return { correct: true, accentWarning: false, nearMiss: true };
  }

  return { correct: false, accentWarning: false, nearMiss: false };
}
