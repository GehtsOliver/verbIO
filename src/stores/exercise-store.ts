import { create } from 'zustand';
import { Exercise, AnswerResult, Tense } from '../types';

interface ExerciseState {
  exercises: Exercise[];
  currentIndex: number;
  answers: AnswerResult[];
  sessionTenses: Tense[];
  lessonId: string | null;
  isSessionActive: boolean;
  currentCombo: number;
  bestCombo: number;
  sessionXP: number;
  startSession: (exercises: Exercise[], tenses: Tense[], lessonId?: string) => void;
  recordAnswer: (result: AnswerResult) => void;
  addSessionXP: (amount: number) => void;
  nextExercise: () => void;
  endSession: () => void;
  getCurrentExercise: () => Exercise | null;
}

export const useExerciseStore = create<ExerciseState>()((set, get) => ({
  exercises: [],
  currentIndex: 0,
  answers: [],
  sessionTenses: [],
  lessonId: null,
  isSessionActive: false,
  currentCombo: 0,
  bestCombo: 0,
  sessionXP: 0,

  startSession: (exercises, tenses, lessonId) => {
    set({
      exercises,
      currentIndex: 0,
      answers: [],
      sessionTenses: tenses,
      lessonId: lessonId ?? null,
      isSessionActive: true,
      currentCombo: 0,
      bestCombo: 0,
      sessionXP: 0,
    });
  },

  recordAnswer: (result) => {
    set((state) => {
      const newCombo = result.correct ? state.currentCombo + 1 : 0;
      return {
        answers: [...state.answers, result],
        currentCombo: newCombo,
        bestCombo: Math.max(state.bestCombo, newCombo),
      };
    });
  },

  addSessionXP: (amount) => {
    set((state) => ({ sessionXP: state.sessionXP + amount }));
  },

  nextExercise: () => {
    set((state) => ({
      currentIndex: state.currentIndex + 1,
    }));
  },

  endSession: () => {
    set({
      isSessionActive: false,
    });
  },

  getCurrentExercise: () => {
    const { exercises, currentIndex } = get();
    return exercises[currentIndex] ?? null;
  },
}));
