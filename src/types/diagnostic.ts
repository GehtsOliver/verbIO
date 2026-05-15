import { CEFRLevel, GrammarTopicType } from './curriculum';
import { UILanguage, PracticeLanguage } from './verb';

export type DiagnosticArea =
  | 'indicative_tenses'
  | 'subjuntivo'
  | 'conditional_hypotheses'
  | 'mood_distinction'
  | 'structural_grammar';

export const DIAGNOSTIC_AREAS: DiagnosticArea[] = [
  'indicative_tenses',
  'subjuntivo',
  'conditional_hypotheses',
  'mood_distinction',
  'structural_grammar',
];

export type DiagnosticItemType = 'fill_blank' | 'transformation' | 'error_finding' | 'multiple_choice';

interface BaseDiagnosticItem {
  id: string;
  area: DiagnosticArea;
  type: DiagnosticItemType;
  difficulty: number;
  explanation: Record<UILanguage, string>;
  topicType: GrammarTopicType;
}

export interface FillBlankDiagnosticItem extends BaseDiagnosticItem {
  type: 'fill_blank';
  sentence: string;
  hint?: string | Record<string, string>;
  correctAnswer: string;
  alternativeAnswers?: string[];
}

export interface TransformationDiagnosticItem extends BaseDiagnosticItem {
  type: 'transformation';
  instruction: Record<UILanguage, string>;
  sourceSentence: string;
  correctAnswer: string;
  alternativeAnswers?: string[];
}

export interface ErrorFindingDiagnosticItem extends BaseDiagnosticItem {
  type: 'error_finding';
  sentence: string;
  options: string[];
  correctIndex: number;
}

export interface MCDiagnosticItem extends BaseDiagnosticItem {
  type: 'multiple_choice';
  sentence: string;
  options: string[];
  correctIndex: number;
}

export type DiagnosticItem =
  | FillBlankDiagnosticItem
  | TransformationDiagnosticItem
  | ErrorFindingDiagnosticItem
  | MCDiagnosticItem;

export interface AreaAdaptiveState {
  currentDifficulty: number;
  asked: number;
  correct: number;
  consecutiveCorrect: number;
  consecutiveWrong: number;
  difficultyHistory: number[];
  locked: boolean;
  reversed: boolean;
  lastDirection: 'up' | 'down' | null;
}

export interface DiagnosticItemAnswer {
  itemId: string;
  area: DiagnosticArea;
  correct: boolean;
  userAnswer: string;
  difficulty: number;
}

export interface DiagnosticState {
  pool: DiagnosticItem[];
  answered: DiagnosticItemAnswer[];
  areaState: Record<DiagnosticArea, AreaAdaptiveState>;
  areaQueue: DiagnosticArea[];
  currentAreaIndex: number;
  answeredIds: Set<string>;
}

export interface AreaResult {
  level: CEFRLevel;
  percentage: number;
  itemsAsked: number;
  itemsCorrect: number;
  weakTopicTypes: GrammarTopicType[];
}

export interface DiagnosticResult {
  id: string;
  lang: PracticeLanguage;
  completedAt: string;
  totalItems: number;
  totalCorrect: number;
  overallLevel: string;
  areaResults: Record<DiagnosticArea, AreaResult>;
}
