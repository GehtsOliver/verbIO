import { PracticeLanguage, Tense } from './verb';
import { GrammarTopicType } from './curriculum';

export type SM2Grade = 0 | 1 | 2 | 3 | 4 | 5;

export interface SM2Item {
  key: string;
  lang: PracticeLanguage;
  tense: Tense;
  verb?: string;
  topicType?: GrammarTopicType;
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReviewDate: string;
  lastReviewDate: string;
}

export interface SM2ReviewResult {
  grade: SM2Grade;
  item: SM2Item;
}
