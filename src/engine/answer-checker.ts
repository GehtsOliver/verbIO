import { AnswerResult } from '../types';
import { compareAnswers } from '../utils/normalize-accent';

export function checkAnswer(
  userInput: string,
  correctAnswer: string,
  explanation: string
): AnswerResult {
  const { correct, accentWarning } = compareAnswers(userInput, correctAnswer);
  return {
    correct,
    accentWarning,
    userAnswer: userInput.trim(),
    correctAnswer,
    explanation,
  };
}
