import { create } from 'zustand';
import { Exercise, AnswerResult, Tense } from '../types';

interface ExerciseState {
  exercises: Exercise[];
  currentIndex: number;
  answers: AnswerResult[];
  sessionTenses: Tense[];
  lessonId: string | null;
  isSessionActive: boolean;
  startSession: (exercises: Exercise[], tenses: Tense[], lessonId?: string) => void;
  recordAnswer: (result: AnswerResult) => void;
  nextExercise: () => void;
  endSession: () => void;
  resetSession: () => void;
  getCurrentExercise: () => Exercise | null;
}

export const useExerciseStore = create<ExerciseState>()((set, get) => ({
  exercises: [],
  currentIndex: 0,
  answers: [],
  sessionTenses: [],
  lessonId: null,
  isSessionActive: false,

  startSession: (exercises, tenses, lessonId) => {
    set({
      exercises,
      currentIndex: 0,
      answers: [],
      sessionTenses: tenses,
      lessonId: lessonId ?? null,
      isSessionActive: true,
    });
  },

  recordAnswer: (result) => {
    set((state) => ({
      answers: [...state.answers, result],
    }));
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

  resetSession: () => {
    set({
      exercises: [],
      currentIndex: 0,
      answers: [],
      sessionTenses: [],
      lessonId: null,
      isSessionActive: false,
    });
  },

  getCurrentExercise: () => {
    const { exercises, currentIndex } = get();
    return exercises[currentIndex] ?? null;
  },
}));
