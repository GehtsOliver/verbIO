import { PracticeLanguage, UILanguage } from './verb';

export type VocabSource = 'lookup' | 'error';

export interface VocabItem {
  key: string;
  word: string;
  translation: string;
  lang: PracticeLanguage;
  uiLang: UILanguage;
  contextSentence: string;
  source: VocabSource;
  collectedAt: string;
  distractors?: string[];
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReviewDate: string;
  lastReviewDate: string;
}

export interface VocabFlashcardExercise {
  id: string;
  type: 'vocab_flashcard';
  word: string;
  translation: string;
  contextSentence: string;
  vocabKey: string;
}

export interface VocabTypeTranslationExercise {
  id: string;
  type: 'vocab_type_translation';
  word: string;
  translation: string;
  contextSentence: string;
  vocabKey: string;
  correctAnswer: string;
  explanation: string;
}

export interface VocabChoiceExercise {
  id: string;
  type: 'vocab_choice';
  word: string;
  translation: string;
  contextSentence: string;
  vocabKey: string;
  options: string[];
  correctIndex: number;
}

export type VocabExercise = VocabFlashcardExercise | VocabTypeTranslationExercise | VocabChoiceExercise;
