import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PracticeLanguage, Tense } from '../types';

const WRONG_PENALTY = -3;
const CORRECT_REWARD = 1;

interface TenseMasteryState {
  scores: Record<PracticeLanguage, Partial<Record<Tense, number>>>;
  recordCorrect: (lang: PracticeLanguage, tense: Tense) => void;
  recordWrong: (lang: PracticeLanguage, tense: Tense) => void;
  getScore: (lang: PracticeLanguage, tense: Tense) => number;
  getWeakTenses: (lang: PracticeLanguage, limit?: number) => { tense: Tense; score: number }[];
  resetLanguage: (lang: PracticeLanguage) => void;
}

export const useTenseMasteryStore = create<TenseMasteryState>()(
  persist(
    (set, get) => ({
      scores: { es: {}, fr: {}, de: {}, en: {} },

      recordCorrect: (lang, tense) => {
        set((state) => {
          const current = state.scores[lang][tense] ?? 0;
          return {
            scores: {
              ...state.scores,
              [lang]: { ...state.scores[lang], [tense]: current + CORRECT_REWARD },
            },
          };
        });
      },

      recordWrong: (lang, tense) => {
        set((state) => {
          const current = state.scores[lang][tense] ?? 0;
          return {
            scores: {
              ...state.scores,
              [lang]: { ...state.scores[lang], [tense]: current + WRONG_PENALTY },
            },
          };
        });
      },

      getScore: (lang, tense) => {
        return get().scores[lang][tense] ?? 0;
      },

      getWeakTenses: (lang, limit = 3) => {
        const langScores = get().scores[lang];
        return Object.entries(langScores)
          .filter(([, score]) => (score ?? 0) < 0)
          .map(([tense, score]) => ({ tense: tense as Tense, score: score ?? 0 }))
          .sort((a, b) => a.score - b.score)
          .slice(0, limit);
      },

      resetLanguage: (lang) => {
        set((state) => ({
          scores: { ...state.scores, [lang]: {} },
        }));
      },
    }),
    {
      name: 'lingodrill-tense-mastery',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
