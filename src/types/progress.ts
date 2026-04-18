import { Tense } from './verb';

export interface TenseProgress {
  tense: Tense;
  totalExercises: number;
  correctAnswers: number;
}

export interface ModeAProgress {
  byTense: Partial<Record<Tense, TenseProgress>>;
  totalSessions: number;
}

export interface CategoryProgress {
  totalGaps: number;
  correctGaps: number;
  tenseCorrect: number;
}

export interface ModeBProgress {
  byCategory: Partial<Record<string, CategoryProgress>>;
  totalSessions: number;
}

export interface ModeCProgress {
  highScore: number;
  totalSessions: number;
  totalAnswered: number;
  totalCorrect: number;
}

export interface ModeEProgress {
  byPair: Partial<Record<string, { total: number; correct: number }>>;
  totalSessions: number;
}

export interface LanguageProgress {
  modeA: ModeAProgress;
  modeB: ModeBProgress;
  modeC: ModeCProgress;
  modeE: ModeEProgress;
  totalExercises: number;
  totalCorrect: number;
}

export interface DailyStreak {
  currentStreak: number;
  longestStreak: number;
  lastPracticeDate: string;
}
