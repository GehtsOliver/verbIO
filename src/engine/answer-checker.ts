import { AnswerResult } from '../types';
import { compareAnswers } from '../utils/normalize-accent';

export function checkAnswer(
  userInput: string,
  correctAnswer: string,
  explanation: string,
  alternativeAnswers?: string[],
  strictAccents?: boolean
): AnswerResult {
  const candidates = [correctAnswer, ...(alternativeAnswers ?? [])];

  for (const candidate of candidates) {
    const { correct, accentWarning, nearMiss } = compareAnswers(userInput, candidate, strictAccents);
    if (correct) {
      return {
        correct: true,
        accentWarning,
        nearMiss,
        userAnswer: userInput.trim(),
        correctAnswer,
        explanation,
      };
    }
  }

  return {
    correct: false,
    accentWarning: false,
    nearMiss: false,
    userAnswer: userInput.trim(),
    correctAnswer,
    explanation,
  };
}
