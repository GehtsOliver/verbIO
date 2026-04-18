export function stripAccents(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function compareAnswers(
  userInput: string,
  correctAnswer: string
): { correct: boolean; accentWarning: boolean } {
  const trimmedUser = userInput.trim().toLowerCase();
  const trimmedCorrect = correctAnswer.trim().toLowerCase();

  if (trimmedUser === trimmedCorrect) {
    return { correct: true, accentWarning: false };
  }

  if (stripAccents(trimmedUser) === stripAccents(trimmedCorrect)) {
    return { correct: true, accentWarning: true };
  }

  return { correct: false, accentWarning: false };
}
