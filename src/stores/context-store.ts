import { create } from 'zustand';
import { ContextSentence, ContextAnswerResult } from '../types';

interface ContextState {
  sentences: ContextSentence[];
  currentSentenceIndex: number;
  currentGapIndex: number;
  answers: ContextAnswerResult[];
  isSessionActive: boolean;
  startSession: (sentences: ContextSentence[]) => void;
  recordAnswer: (result: ContextAnswerResult) => void;
  nextGap: () => void;
  endSession: () => void;
  getTotalGaps: () => number;
  getCompletedGaps: () => number;
}

export const useContextStore = create<ContextState>()((set, get) => ({
  sentences: [],
  currentSentenceIndex: 0,
  currentGapIndex: 0,
  answers: [],
  isSessionActive: false,

  startSession: (sentences) => {
    set({
      sentences,
      currentSentenceIndex: 0,
      currentGapIndex: 0,
      answers: [],
      isSessionActive: true,
    });
  },

  recordAnswer: (result) => {
    set((state) => ({
      answers: [...state.answers, result],
    }));
  },

  nextGap: () => {
    const { sentences, currentSentenceIndex, currentGapIndex } = get();
    const currentSentence = sentences[currentSentenceIndex];
    if (!currentSentence) return;

    if (currentGapIndex < currentSentence.gaps.length - 1) {
      // More gaps in current sentence
      set({ currentGapIndex: currentGapIndex + 1 });
    } else {
      // Move to next sentence
      set({
        currentSentenceIndex: currentSentenceIndex + 1,
        currentGapIndex: 0,
      });
    }
  },

  endSession: () => {
    set({ isSessionActive: false });
  },

  getTotalGaps: () => {
    return get().sentences.reduce((sum, s) => sum + s.gaps.length, 0);
  },

  getCompletedGaps: () => {
    return get().answers.length;
  },
}));
