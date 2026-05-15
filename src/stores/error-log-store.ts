import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PracticeLanguage, Tense } from '../types';
import { GrammarTopicType } from '../types/curriculum';
import { ErrorLogEntry } from '../types/error-pattern';

const MAX_ENTRIES_PER_LANG = 500;

let errorCounter = 0;
function nextId(): string {
  return `err-${Date.now()}-${errorCounter++}`;
}

interface ErrorLogState {
  entries: Record<PracticeLanguage, ErrorLogEntry[]>;

  logError: (
    lang: PracticeLanguage,
    userAnswer: string,
    correctAnswer: string,
    exerciseType: string,
    topicType?: GrammarTopicType,
    tense?: Tense,
    verb?: string
  ) => void;

  getErrors: (lang: PracticeLanguage) => ErrorLogEntry[];
  getRecentErrors: (lang: PracticeLanguage, days: number) => ErrorLogEntry[];
  resetLanguage: (lang: PracticeLanguage) => void;
}

export const useErrorLogStore = create<ErrorLogState>()(
  persist(
    (set, get) => ({
      entries: { es: [], fr: [], de: [], en: [] },

      logError: (lang, userAnswer, correctAnswer, exerciseType, topicType, tense, verb) => {
        const entry: ErrorLogEntry = {
          id: nextId(),
          timestamp: new Date().toISOString(),
          lang,
          topicType,
          tense,
          verb,
          userAnswer,
          correctAnswer,
          exerciseType,
        };

        set((state) => {
          const existing = state.entries[lang];
          const updated = [entry, ...existing].slice(0, MAX_ENTRIES_PER_LANG);
          return {
            entries: { ...state.entries, [lang]: updated },
          };
        });
      },

      getErrors: (lang) => get().entries[lang],

      getRecentErrors: (lang, days) => {
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - days);
        const cutoffStr = cutoff.toISOString();
        return get().entries[lang].filter((e) => e.timestamp >= cutoffStr);
      },

      resetLanguage: (lang) => {
        set((state) => ({
          entries: { ...state.entries, [lang]: [] },
        }));
      },
    }),
    {
      name: 'lingodrill-error-log',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
