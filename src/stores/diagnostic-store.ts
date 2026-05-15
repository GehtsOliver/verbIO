import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PracticeLanguage } from '../types';
import { DiagnosticResult } from '../types/diagnostic';

interface DiagnosticStoreState {
  results: DiagnosticResult[];
  addResult: (result: DiagnosticResult) => void;
  getLatestResult: (lang: PracticeLanguage) => DiagnosticResult | null;
  getResultHistory: (lang: PracticeLanguage) => DiagnosticResult[];
  getPreviousResult: (lang: PracticeLanguage) => DiagnosticResult | null;
  resetLanguage: (lang: PracticeLanguage) => void;
}

export const useDiagnosticStore = create<DiagnosticStoreState>()(
  persist(
    (set, get) => ({
      results: [],

      addResult: (result) =>
        set((state) => ({ results: [...state.results, result] })),

      getLatestResult: (lang) => {
        const langResults = get().results.filter((r) => r.lang === lang);
        return langResults.length > 0 ? langResults[langResults.length - 1] : null;
      },

      getResultHistory: (lang) =>
        get().results.filter((r) => r.lang === lang),

      getPreviousResult: (lang) => {
        const langResults = get().results.filter((r) => r.lang === lang);
        return langResults.length > 1 ? langResults[langResults.length - 2] : null;
      },

      resetLanguage: (lang) =>
        set((state) => ({ results: state.results.filter((r) => r.lang !== lang) })),
    }),
    {
      name: 'lingodrill-diagnostic',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
