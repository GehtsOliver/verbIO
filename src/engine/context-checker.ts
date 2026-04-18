import { ContextAnswerResult, ContextGap, Tense, PracticeLanguage, Verb } from '../types';
import { compareAnswers } from '../utils/normalize-accent';
import { getVerbsForLanguage } from '../data/verbs';

/**
 * Check if the user's answer matches ANY conjugation of the given verb in a specific tense.
 * Returns the matching form if found.
 */
function findFormInTense(verb: Verb, tense: Tense, userInput: string): string | null {
  const conjugation = verb.conjugations[tense];
  if (!conjugation) return null;
  const trimmed = userInput.trim().toLowerCase();
  for (const form of Object.values(conjugation)) {
    if (form.toLowerCase() === trimmed) return form;
  }
  return null;
}

/**
 * Check if the user answered with the right tense but wrong conjugation (wrong pronoun form).
 */
function isCorrectTenseWrongForm(verb: Verb, correctTense: Tense, userInput: string, correctForm: string): boolean {
  const conjugation = verb.conjugations[correctTense];
  if (!conjugation) return false;
  const trimmed = userInput.trim().toLowerCase();
  // User typed a valid form of the correct tense, but not the right one for this pronoun
  for (const form of Object.values(conjugation)) {
    if (form.toLowerCase() === trimmed && form.toLowerCase() !== correctForm.toLowerCase()) {
      return true;
    }
  }
  return false;
}

export function checkContextAnswer(
  userInput: string,
  gap: ContextGap,
  practiceLang: PracticeLanguage
): ContextAnswerResult {
  const { correct, accentWarning } = compareAnswers(userInput, gap.correctForm);

  if (correct) {
    return {
      correct: true,
      accentWarning,
      tenseCorrect: true,
      conjugationCorrect: true,
      userAnswer: userInput.trim(),
      correctAnswer: gap.correctForm,
      correctTense: gap.correctTense,
      explanation: gap.explanation.en, // will be overridden by UI based on uiLang
    };
  }

  // Not an exact match — figure out what went wrong
  const verbs = getVerbsForLanguage(practiceLang);
  const verb = verbs.find((v) => v.infinitive === gap.infinitive);

  if (verb) {
    // Check if user used the correct tense but wrong pronoun form
    if (isCorrectTenseWrongForm(verb, gap.correctTense, userInput, gap.correctForm)) {
      return {
        correct: false,
        accentWarning: false,
        tenseCorrect: true,
        conjugationCorrect: false,
        userAnswer: userInput.trim(),
        correctAnswer: gap.correctForm,
        correctTense: gap.correctTense,
        explanation: gap.explanation.en,
      };
    }

    // Check if user used a wrong tense entirely
    const allTenses = Object.keys(verb.conjugations) as Tense[];
    for (const tense of allTenses) {
      if (tense !== gap.correctTense && findFormInTense(verb, tense, userInput)) {
        return {
          correct: false,
          accentWarning: false,
          tenseCorrect: false,
          conjugationCorrect: true, // they conjugated correctly, just wrong tense
          userAnswer: userInput.trim(),
          correctAnswer: gap.correctForm,
          correctTense: gap.correctTense,
          explanation: gap.explanation.en,
        };
      }
    }
  }

  // Completely wrong
  return {
    correct: false,
    accentWarning: false,
    tenseCorrect: false,
    conjugationCorrect: false,
    userAnswer: userInput.trim(),
    correctAnswer: gap.correctForm,
    correctTense: gap.correctTense,
    explanation: gap.explanation.en,
  };
}
