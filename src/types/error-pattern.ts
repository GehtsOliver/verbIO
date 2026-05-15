import { PracticeLanguage, Tense } from './verb';
import { GrammarTopicType } from './curriculum';

export interface ErrorLogEntry {
  id: string;
  timestamp: string;
  lang: PracticeLanguage;
  topicType?: GrammarTopicType;
  tense?: Tense;
  verb?: string;
  userAnswer: string;
  correctAnswer: string;
  exerciseType: string;
}

export interface ErrorPattern {
  type: 'frequent_topic' | 'frequent_tense' | 'confusion_pair';
  label: string;
  count: number;
  percentage: number;
  topicType?: GrammarTopicType;
  tense?: Tense;
  pair?: [string, string];
}

export interface ConfusionPairDef {
  id: string;
  pair: [string, string];
  label: Record<'en' | 'es' | 'fr' | 'de', string>;
  topicType: GrammarTopicType;
}
