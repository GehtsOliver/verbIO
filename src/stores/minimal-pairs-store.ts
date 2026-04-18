import { create } from 'zustand';
import { MinimalPairExercise, MinimalPairResult } from '../types';

interface MinimalPairsState {
  exercises: MinimalPairExercise[];
  currentIndex: number;
  answers: MinimalPairResult[];
  pairId: string;
  isSessionActive: boolean;
  startSession: (exercises: MinimalPairExercise[], pairId: string) => void;
  recordAnswer: (result: MinimalPairResult) => void;
  nextExercise: () => void;
  endSession: () => void;
  getCurrentExercise: () => MinimalPairExercise | null;
}

export const useMinimalPairsStore = create<MinimalPairsState>()((set, get) => ({
  exercises: [],
  currentIndex: 0,
  answers: [],
  pairId: '',
  isSessionActive: false,

  startSession: (exercises, pairId) => {
    set({
      exercises,
      currentIndex: 0,
      answers: [],
      pairId,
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
    set({ isSessionActive: false });
  },

  getCurrentExercise: () => {
    const { exercises, currentIndex } = get();
    return exercises[currentIndex] ?? null;
  },
}));
