import { CEFRLevel, GrammarTopicType, LessonDefinition } from './curriculum';
import { UILanguage } from './verb';

export type DrillMode = 'conjugation' | 'fill_blank' | 'choice' | 'transformation';

export interface GrammarNode {
  id: string;
  parentId: string | null;
  label: Record<UILanguage, string>;
  cefrLevel?: CEFRLevel;
  topicType?: GrammarTopicType;
  drillModes: DrillMode[];
  lessonIds: string[];
  children: string[];
}

export interface GrammarTree {
  nodes: Record<string, GrammarNode>;
  rootIds: string[];
}
