import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PracticeLanguage } from '../types';

interface ProblemVerbsState {
  markedVerbs: Record<PracticeLanguage, string[]>;

  toggleVerb: (lang: PracticeLanguage, infinitive: string) => void;
  isMarked: (lang: PracticeLanguage, infinitive: string) => boolean;
  getMarkedVerbs: (lang: PracticeLanguage) => string[];
  resetLanguage: (lang: PracticeLanguage) => void;
}

export const useProblemVerbsStore = create<ProblemVerbsState>()(
  persist(
    (set, get) => ({
      markedVerbs: { es: [], fr: [], de: [], en: [] },

      toggleVerb: (lang, infinitive) => {
        set((state) => {
          const current = state.markedVerbs[lang] ?? [];
          const exists = current.includes(infinitive);
          return {
            markedVerbs: {
              ...state.markedVerbs,
              [lang]: exists
                ? current.filter((v) => v !== infinitive)
                : [...current, infinitive],
            },
          };
        });
      },

      isMarked: (lang, infinitive) => {
        return (get().markedVerbs[lang] ?? []).includes(infinitive);
      },

      getMarkedVerbs: (lang) => {
        return get().markedVerbs[lang] ?? [];
      },

      resetLanguage: (lang) =>
        set((state) => ({
          markedVerbs: { ...state.markedVerbs, [lang]: [] },
        })),
    }),
    {
      name: 'problem-verbs-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
