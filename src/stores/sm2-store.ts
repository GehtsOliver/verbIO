import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PracticeLanguage, Tense } from '../types';
import { SM2Item, SM2Grade } from '../types/sm2';
import { calculateSM2, createSM2Item, isDue } from '../engine/sm2';

function makeKey(tense: Tense, verb?: string): string {
  return verb ? `${verb}::${tense}` : `tense::${tense}`;
}

interface SM2State {
  items: Record<PracticeLanguage, Record<string, SM2Item>>;

  recordAnswer: (
    lang: PracticeLanguage,
    tense: Tense,
    grade: SM2Grade,
    verb?: string
  ) => void;

  getDueItems: (lang: PracticeLanguage) => SM2Item[];
  getDueCount: (lang: PracticeLanguage) => number;

  getWeakTenses: (
    lang: PracticeLanguage,
    limit?: number
  ) => { tense: Tense; score: number }[];

  getRepeatVerbs: (lang: PracticeLanguage, tense: Tense) => string[];

  getAllItems: (lang: PracticeLanguage) => SM2Item[];
  resetLanguage: (lang: PracticeLanguage) => void;
}

export const useSM2Store = create<SM2State>()(
  persist(
    (set, get) => ({
      items: { es: {}, fr: {}, de: {}, en: {} },

      recordAnswer: (lang, tense, grade, verb) => {
        set((state) => {
          const key = makeKey(tense, verb);
          const langItems = state.items[lang];
          const existing = langItems[key] ?? createSM2Item(key, lang, tense, verb);
          const updated = calculateSM2(existing, grade);

          return {
            items: {
              ...state.items,
              [lang]: { ...langItems, [key]: updated },
            },
          };
        });
      },

      getDueItems: (lang) => {
        const langItems = get().items[lang];
        return Object.values(langItems).filter(isDue);
      },

      getDueCount: (lang) => {
        return get().getDueItems(lang).length;
      },

      getWeakTenses: (lang, limit = 3) => {
        const langItems = get().items[lang];
        const tenseScores: Record<string, { total: number; count: number }> = {};

        for (const item of Object.values(langItems)) {
          if (!tenseScores[item.tense]) {
            tenseScores[item.tense] = { total: 0, count: 0 };
          }
          const score = item.repetitions === 0
            ? -3
            : item.easeFactor < 1.8
              ? -2
              : item.easeFactor < 2.2
                ? -1
                : 1;
          tenseScores[item.tense].total += score;
          tenseScores[item.tense].count += 1;
        }

        return Object.entries(tenseScores)
          .filter(([, s]) => s.total < 0)
          .map(([tense, s]) => ({ tense: tense as Tense, score: s.total }))
          .sort((a, b) => a.score - b.score)
          .slice(0, limit);
      },

      getRepeatVerbs: (lang, tense) => {
        const langItems = get().items[lang];
        return Object.values(langItems)
          .filter((item) => item.tense === tense && item.verb && isDue(item))
          .map((item) => item.verb!)
          .filter((v, i, a) => a.indexOf(v) === i);
      },

      getAllItems: (lang) => {
        return Object.values(get().items[lang]);
      },

      resetLanguage: (lang) => {
        set((state) => ({
          items: { ...state.items, [lang]: {} },
        }));
      },
    }),
    {
      name: 'lingodrill-sm2',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
