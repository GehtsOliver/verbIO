import { Tense, UILanguage } from '../../types';
import { GrammarTopicType } from '../../types/curriculum';

export type TransformationType =
  | 'tense_change'
  | 'person_change'
  | 'mood_change'
  | 'negation'
  | 'voice_change'
  | 'question_form';

export interface TransformationItem {
  id: string;
  sourceSentence: string;
  targetSentence: string;
  alternativeAnswers?: string[];
  instruction: Record<UILanguage, string>;
  explanation: Record<UILanguage, string>;
  transformationType: TransformationType;
  tense?: Tense;
  sourceTense?: Tense;
  targetTense?: Tense;
  topicType?: GrammarTopicType;
  verb: string;
}
