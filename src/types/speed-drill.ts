import { Tense } from './verb';

export interface SpeedDrillChallenge {
  id: string;
  tense: Tense;
  verb: string;
  infinitive: string;
  pronoun: string;
  correctAnswer: string;
  tenseName: string;
}

export interface SpeedDrillResult {
  correct: boolean;
  accentWarning: boolean;
  userAnswer: string;
  correctAnswer: string;
  timeBonus: number;
}
