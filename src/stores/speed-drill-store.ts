import { create } from 'zustand';
import { SpeedDrillChallenge, SpeedDrillResult, Tense } from '../types';

const INITIAL_TIME = 10000; // 10 seconds
const TIME_BONUS = 2000;    // +2s per correct answer
const TIME_PENALTY = 3000;  // -3s per wrong answer

interface SpeedDrillState {
  challenges: SpeedDrillChallenge[];
  currentIndex: number;
  score: number;
  timeRemaining: number;
  answers: SpeedDrillResult[];
  sessionTenses: Tense[];
  isSessionActive: boolean;
  isGameOver: boolean;
  startSession: (challenges: SpeedDrillChallenge[], tenses: Tense[]) => void;
  recordAnswer: (result: SpeedDrillResult) => void;
  nextChallenge: () => void;
  tickTime: (elapsed: number) => void;
  gameOver: () => void;
  endSession: () => void;
  getCurrentChallenge: () => SpeedDrillChallenge | null;
}

export { INITIAL_TIME, TIME_BONUS, TIME_PENALTY };

export const useSpeedDrillStore = create<SpeedDrillState>()((set, get) => ({
  challenges: [],
  currentIndex: 0,
  score: 0,
  timeRemaining: INITIAL_TIME,
  answers: [],
  sessionTenses: [],
  isSessionActive: false,
  isGameOver: false,

  startSession: (challenges, tenses) => {
    set({
      challenges,
      currentIndex: 0,
      score: 0,
      timeRemaining: INITIAL_TIME,
      answers: [],
      sessionTenses: tenses,
      isSessionActive: true,
      isGameOver: false,
    });
  },

  recordAnswer: (result) => {
    set((state) => ({
      answers: [...state.answers, result],
      score: result.correct ? state.score + 1 : state.score,
      timeRemaining: result.correct
        ? state.timeRemaining + TIME_BONUS
        : Math.max(0, state.timeRemaining - TIME_PENALTY),
    }));
  },

  nextChallenge: () => {
    set((state) => ({
      currentIndex: state.currentIndex + 1,
    }));
  },

  tickTime: (elapsed) => {
    set((state) => {
      const newTime = Math.max(0, state.timeRemaining - elapsed);
      return {
        timeRemaining: newTime,
        isGameOver: newTime <= 0,
      };
    });
  },

  gameOver: () => {
    set({ isGameOver: true });
  },

  endSession: () => {
    set({ isSessionActive: false });
  },

  getCurrentChallenge: () => {
    const { challenges, currentIndex } = get();
    return challenges[currentIndex] ?? null;
  },
}));
