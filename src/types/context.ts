import { Tense, UILanguage, PracticeLanguage } from './verb';

export interface ContextGap {
  infinitive: string;
  correctTense: Tense;
  correctForm: string;
  pronoun: string;
  explanation: Partial<Record<UILanguage, string>>;
}

export interface ContextSentence {
  id: string;
  template: string; // "Ayer, María {0} al mercado y {1} frutas."
  gaps: ContextGap[];
  category: string; // "past", "present", "future", "subjunctive", "conditional"
  language: PracticeLanguage;
}

export interface ContextAnswerResult {
  correct: boolean;
  accentWarning: boolean;
  tenseCorrect: boolean;
  conjugationCorrect: boolean;
  userAnswer: string;
  correctAnswer: string;
  correctTense: Tense;
  explanation: string;
}
