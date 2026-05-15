import { Tense } from './verb';

export type ExerciseType = 'conjugation' | 'fill_blank' | 'translation' | 'tense_recognition' | 'choice' | 'transformation';
export type InputMode = 'free_text' | 'multiple_choice';

interface BaseExercise {
  id: string;
  type: ExerciseType;
  tense?: Tense;
  verb: string;
  correctAnswer: string;
  explanation: string;
}

export interface ConjugationExercise extends BaseExercise {
  type: 'conjugation';
  pronoun: string;
  infinitive: string;
}

export interface FillBlankExercise extends BaseExercise {
  type: 'fill_blank';
  sentence: string;
  pronoun?: string;
  inputMode: InputMode;
  options?: string[];
}

export interface TranslationExercise extends BaseExercise {
  type: 'translation';
  sourceSentence: string;
  pronoun?: string;
}

export interface TenseRecognitionExercise extends BaseExercise {
  type: 'tense_recognition';
  sentence: string;
  options: Tense[];
}

export interface ChoiceExercise extends BaseExercise {
  type: 'choice';
  sentence: string;
  options: string[];
  correctIndex: number;
}

export interface TransformationExercise extends BaseExercise {
  type: 'transformation';
  sourceSentence: string;
  instruction: string;
  alternativeAnswers?: string[];
}

export type Exercise =
  | ConjugationExercise
  | FillBlankExercise
  | TranslationExercise
  | TenseRecognitionExercise
  | ChoiceExercise
  | TransformationExercise;

export interface AnswerResult {
  correct: boolean;
  accentWarning: boolean;
  nearMiss: boolean;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
}
