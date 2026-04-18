import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PracticeLanguage, LessonProgress } from '../types';

interface LessonProgressState {
  byLanguage: Record<PracticeLanguage, Record<string, LessonProgress>>;
  viewedExplanations: Record<PracticeLanguage, string[]>;
  recordLessonResult: (
    lang: PracticeLanguage,
    lessonId: string,
    totalExercises: number,
    correctAnswers: number
  ) => void;
  getLessonProgress: (lang: PracticeLanguage, lessonId: string) => LessonProgress | null;
  isLessonCompleted: (lang: PracticeLanguage, lessonId: string) => boolean;
  hasViewedExplanation: (lang: PracticeLanguage, lessonId: string) => boolean;
  markExplanationViewed: (lang: PracticeLanguage, lessonId: string) => void;
  resetLanguageProgress: (lang: PracticeLanguage) => void;
}

export const useLessonProgressStore = create<LessonProgressState>()(
  persist(
    (set, get) => ({
      byLanguage: { es: {}, fr: {}, de: {}, en: {} },
      viewedExplanations: { es: [], fr: [], de: [], en: [] },

      recordLessonResult: (lang, lessonId, totalExercises, correctAnswers) => {
        const accuracy = totalExercises > 0
          ? Math.round((correctAnswers / totalExercises) * 100)
          : 0;

        set((state) => {
          const existing = state.byLanguage[lang][lessonId];
          const completedSessions = (existing?.completedSessions ?? 0) + 1;
          const bestAccuracy = Math.max(existing?.bestAccuracy ?? 0, accuracy);

          return {
            byLanguage: {
              ...state.byLanguage,
              [lang]: {
                ...state.byLanguage[lang],
                [lessonId]: {
                  lessonId,
                  totalExercises,
                  correctAnswers,
                  completedSessions,
                  bestAccuracy,
                  lastPracticedAt: new Date().toISOString(),
                },
              },
            },
          };
        });
      },

      getLessonProgress: (lang, lessonId) => {
        return get().byLanguage[lang][lessonId] ?? null;
      },

      isLessonCompleted: (lang, lessonId) => {
        const progress = get().byLanguage[lang][lessonId];
        return (progress?.bestAccuracy ?? 0) >= 70;
      },

      hasViewedExplanation: (lang, lessonId) => {
        return get().viewedExplanations[lang]?.includes(lessonId) ?? false;
      },

      markExplanationViewed: (lang, lessonId) => {
        set((state) => {
          const current = state.viewedExplanations[lang] ?? [];
          if (current.includes(lessonId)) return state;
          return {
            viewedExplanations: {
              ...state.viewedExplanations,
              [lang]: [...current, lessonId],
            },
          };
        });
      },

      resetLanguageProgress: (lang) => {
        set((state) => ({
          byLanguage: {
            ...state.byLanguage,
            [lang]: {},
          },
          viewedExplanations: {
            ...state.viewedExplanations,
            [lang]: [],
          },
        }));
      },
    }),
    {
      name: 'lingodrill-lesson-progress',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
