import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PracticeLanguage, Tense } from '../types';

/**
 * Tracks verb+tense combos that were answered wrong.
 * A wrong answer adds the combo with consecutiveCorrect = 0.
 * Each session where it's answered correctly increments consecutiveCorrect.
 * Once consecutiveCorrect >= 2, the combo is removed (mastered).
 */

// Key format: "infinitive::tense"
type VerbTenseKey = string;

interface VerbRepeatEntry {
  consecutiveCorrect: number;
}

interface VerbRepeatState {
  entries: Record<PracticeLanguage, Record<VerbTenseKey, VerbRepeatEntry>>;
  recordWrong: (lang: PracticeLanguage, infinitive: string, tense: Tense) => void;
  recordCorrect: (lang: PracticeLanguage, infinitive: string, tense: Tense) => void;
  getRepeatVerbs: (lang: PracticeLanguage, tense: Tense) => string[];
  resetLanguage: (lang: PracticeLanguage) => void;
}

function makeKey(infinitive: string, tense: Tense): VerbTenseKey {
  return `${infinitive}::${tense}`;
}

export const useVerbRepeatStore = create<VerbRepeatState>()(
  persist(
    (set, get) => ({
      entries: { es: {}, fr: {}, de: {}, en: {} },

      recordWrong: (lang, infinitive, tense) => {
        const key = makeKey(infinitive, tense);
        set((state) => ({
          entries: {
            ...state.entries,
            [lang]: {
              ...state.entries[lang],
              [key]: { consecutiveCorrect: 0 },
            },
          },
        }));
      },

      recordCorrect: (lang, infinitive, tense) => {
        const key = makeKey(infinitive, tense);
        set((state) => {
          const entry = state.entries[lang][key];
          if (!entry) return state; // not tracked, nothing to do

          const next = entry.consecutiveCorrect + 1;
          if (next >= 2) {
            // Mastered — remove from repeat list
            const { [key]: _, ...rest } = state.entries[lang];
            return { entries: { ...state.entries, [lang]: rest } };
          }

          return {
            entries: {
              ...state.entries,
              [lang]: {
                ...state.entries[lang],
                [key]: { consecutiveCorrect: next },
              },
            },
          };
        });
      },

      getRepeatVerbs: (lang, tense) => {
        const langEntries = get().entries[lang];
        const suffix = `::${tense}`;
        return Object.keys(langEntries)
          .filter((key) => key.endsWith(suffix))
          .map((key) => key.slice(0, key.length - suffix.length));
      },

      resetLanguage: (lang) => {
        set((state) => ({
          entries: { ...state.entries, [lang]: {} },
        }));
      },
    }),
    {
      name: 'lingodrill-verb-repeat',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
