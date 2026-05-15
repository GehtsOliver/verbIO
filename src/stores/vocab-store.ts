import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PracticeLanguage, UILanguage } from '../types';
import { SM2Grade } from '../types/sm2';
import { VocabItem, VocabSource } from '../types/vocab';
import { createVocabSM2Fields, applyVocabSM2, isVocabDue } from '../engine/vocab-sm2';

const MAX_ITEMS_PER_LANG = 1000;
const ARCHIVE_BATCH = 50;

interface VocabState {
  items: Record<PracticeLanguage, Record<string, VocabItem>>;

  collectWord: (
    lang: PracticeLanguage,
    word: string,
    translation: string,
    uiLang: UILanguage,
    contextSentence: string,
    source: VocabSource,
  ) => void;

  getDueVocab: (lang: PracticeLanguage) => VocabItem[];
  getDueVocabCount: (lang: PracticeLanguage) => number;
  getAllVocab: (lang: PracticeLanguage) => VocabItem[];
  recordVocabAnswer: (lang: PracticeLanguage, key: string, grade: SM2Grade) => void;
  setDistractors: (lang: PracticeLanguage, key: string, distractors: string[]) => void;
  deleteWord: (lang: PracticeLanguage, key: string) => void;
  resetLanguage: (lang: PracticeLanguage) => void;
}

export const useVocabStore = create<VocabState>()(
  persist(
    (set, get) => ({
      items: { es: {}, fr: {}, de: {}, en: {} },

      collectWord: (lang, word, translation, uiLang, contextSentence, source) => {
        const key = word.toLowerCase();
        set((state) => {
          const langItems = { ...state.items[lang] };
          const existing = langItems[key];

          if (existing) {
            if (source === 'error' && existing.source === 'lookup') {
              langItems[key] = { ...existing, source: 'error', contextSentence };
            }
            return { items: { ...state.items, [lang]: langItems } };
          }

          const sm2 = createVocabSM2Fields();
          langItems[key] = {
            key,
            word,
            translation,
            lang,
            uiLang,
            contextSentence,
            source,
            collectedAt: new Date().toISOString(),
            ...sm2,
          };

          if (Object.keys(langItems).length > MAX_ITEMS_PER_LANG) {
            const sorted = Object.values(langItems)
              .filter((v) => v.easeFactor > 2.8 && v.interval > 60)
              .sort((a, b) => b.interval - a.interval || b.easeFactor - a.easeFactor);
            for (let i = 0; i < Math.min(ARCHIVE_BATCH, sorted.length); i++) {
              delete langItems[sorted[i].key];
            }
          }

          return { items: { ...state.items, [lang]: langItems } };
        });
      },

      getDueVocab: (lang) => {
        return Object.values(get().items[lang]).filter(isVocabDue);
      },

      getDueVocabCount: (lang) => {
        return get().getDueVocab(lang).length;
      },

      getAllVocab: (lang) => {
        return Object.values(get().items[lang]);
      },

      recordVocabAnswer: (lang, key, grade) => {
        set((state) => {
          const langItems = state.items[lang];
          const item = langItems[key];
          if (!item) return state;
          const updated = applyVocabSM2(item, grade);
          return {
            items: {
              ...state.items,
              [lang]: { ...langItems, [key]: updated },
            },
          };
        });
      },

      setDistractors: (lang, key, distractors) => {
        set((state) => {
          const langItems = state.items[lang];
          const item = langItems[key];
          if (!item) return state;
          return {
            items: {
              ...state.items,
              [lang]: { ...langItems, [key]: { ...item, distractors } },
            },
          };
        });
      },

      deleteWord: (lang, key) => {
        set((state) => {
          const langItems = { ...state.items[lang] };
          delete langItems[key];
          return { items: { ...state.items, [lang]: langItems } };
        });
      },

      resetLanguage: (lang) => {
        set((state) => ({
          items: { ...state.items, [lang]: {} },
        }));
      },
    }),
    {
      name: 'lingodrill-vocab',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
