import { Tense, UILanguage } from './verb';

export interface TensePair {
  id: string;
  tenseA: Tense;
  tenseB: Tense;
  label: Record<UILanguage, string>;
}

export interface MinimalPairExercise {
  id: string;
  verb: string;
  infinitive: string;
  pronoun: string;
  conjugatedForm: string;
  contextHint: Record<UILanguage, string>;
  correctTense: Tense;
  wrongTense: Tense;
  options: [Tense, Tense];
  explanation: Record<UILanguage, string>;
}

export interface MinimalPairResult {
  correct: boolean;
  userAnswer: Tense;
  correctTense: Tense;
  wrongTense: Tense;
  explanation: string;
}
