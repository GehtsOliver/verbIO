import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Tense, PracticeLanguage } from '../types';
import { DailyStreak, LanguageProgress, TenseProgress, CategoryProgress, ModeCProgress, ModeEProgress } from '../types/progress';

const emptyModeCProgress: ModeCProgress = {
  highScore: 0,
  totalSessions: 0,
  totalAnswered: 0,
  totalCorrect: 0,
};

const emptyModeEProgress: ModeEProgress = {
  byPair: {},
  totalSessions: 0,
};

const emptyLanguageProgress: LanguageProgress = {
  modeA: { byTense: {}, totalSessions: 0 },
  modeB: { byCategory: {}, totalSessions: 0 },
  modeC: { ...emptyModeCProgress },
  modeE: { ...emptyModeEProgress },
  totalExercises: 0,
  totalCorrect: 0,
};

interface ProgressState {
  byLanguage: Record<PracticeLanguage, LanguageProgress>;
  streak: DailyStreak;
  recordAnswer: (lang: PracticeLanguage, tense: Tense, correct: boolean) => void;
  recordContextAnswer: (lang: PracticeLanguage, category: string, correct: boolean, tenseCorrect: boolean) => void;
  recordSpeedDrillAnswer: (lang: PracticeLanguage, correct: boolean) => void;
  completeSpeedDrillSession: (lang: PracticeLanguage, score: number) => void;
  recordMinimalPairAnswer: (lang: PracticeLanguage, pairId: string, correct: boolean) => void;
  completeMinimalPairSession: (lang: PracticeLanguage) => void;
  completeSession: (lang: PracticeLanguage) => void;
  completeContextSession: (lang: PracticeLanguage) => void;
  updateStreak: () => void;
  resetProgress: (lang: PracticeLanguage) => void;
  getLanguageProgress: (lang: PracticeLanguage) => LanguageProgress;
}

function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

function isYesterday(dateStr: string): boolean {
  if (!dateStr) return false;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return dateStr === yesterday.toISOString().split('T')[0];
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      byLanguage: {
        es: { ...emptyLanguageProgress },
        fr: { ...emptyLanguageProgress },
        de: { ...emptyLanguageProgress },
        en: { ...emptyLanguageProgress },
      },
      streak: {
        currentStreak: 0,
        longestStreak: 0,
        lastPracticeDate: '',
      },

      getLanguageProgress: (lang) => {
        return get().byLanguage[lang] ?? { ...emptyLanguageProgress };
      },

      recordAnswer: (lang, tense, correct) => {
        set((state) => {
          const lp = state.byLanguage[lang] ?? { ...emptyLanguageProgress };
          const existing: TenseProgress = lp.modeA.byTense[tense] ?? {
            tense,
            totalExercises: 0,
            correctAnswers: 0,
          };
          return {
            byLanguage: {
              ...state.byLanguage,
              [lang]: {
                ...lp,
                modeA: {
                  ...lp.modeA,
                  byTense: {
                    ...lp.modeA.byTense,
                    [tense]: {
                      ...existing,
                      totalExercises: existing.totalExercises + 1,
                      correctAnswers: existing.correctAnswers + (correct ? 1 : 0),
                    },
                  },
                },
                totalExercises: lp.totalExercises + 1,
                totalCorrect: lp.totalCorrect + (correct ? 1 : 0),
              },
            },
          };
        });
      },

      recordContextAnswer: (lang, category, correct, tenseCorrect) => {
        set((state) => {
          const lp = state.byLanguage[lang] ?? { ...emptyLanguageProgress };
          const modeB = lp.modeB ?? { byCategory: {}, totalSessions: 0 };
          const existing: CategoryProgress = modeB.byCategory[category] ?? {
            totalGaps: 0,
            correctGaps: 0,
            tenseCorrect: 0,
          };
          return {
            byLanguage: {
              ...state.byLanguage,
              [lang]: {
                ...lp,
                modeB: {
                  ...modeB,
                  byCategory: {
                    ...modeB.byCategory,
                    [category]: {
                      totalGaps: existing.totalGaps + 1,
                      correctGaps: existing.correctGaps + (correct ? 1 : 0),
                      tenseCorrect: existing.tenseCorrect + (tenseCorrect ? 1 : 0),
                    },
                  },
                },
                totalExercises: lp.totalExercises + 1,
                totalCorrect: lp.totalCorrect + (correct ? 1 : 0),
              },
            },
          };
        });
      },

      recordSpeedDrillAnswer: (lang, correct) => {
        set((state) => {
          const lp = state.byLanguage[lang] ?? { ...emptyLanguageProgress };
          const modeC = lp.modeC ?? { ...emptyModeCProgress };
          return {
            byLanguage: {
              ...state.byLanguage,
              [lang]: {
                ...lp,
                modeC: {
                  ...modeC,
                  totalAnswered: modeC.totalAnswered + 1,
                  totalCorrect: modeC.totalCorrect + (correct ? 1 : 0),
                },
                totalExercises: lp.totalExercises + 1,
                totalCorrect: lp.totalCorrect + (correct ? 1 : 0),
              },
            },
          };
        });
      },

      completeSpeedDrillSession: (lang, score) => {
        set((state) => {
          const lp = state.byLanguage[lang] ?? { ...emptyLanguageProgress };
          const modeC = lp.modeC ?? { ...emptyModeCProgress };
          return {
            byLanguage: {
              ...state.byLanguage,
              [lang]: {
                ...lp,
                modeC: {
                  ...modeC,
                  highScore: Math.max(modeC.highScore, score),
                  totalSessions: modeC.totalSessions + 1,
                },
              },
            },
          };
        });
        get().updateStreak();
      },

      recordMinimalPairAnswer: (lang, pairId, correct) => {
        set((state) => {
          const lp = state.byLanguage[lang] ?? { ...emptyLanguageProgress };
          const modeE = lp.modeE ?? { ...emptyModeEProgress };
          const existing = modeE.byPair[pairId] ?? { total: 0, correct: 0 };
          return {
            byLanguage: {
              ...state.byLanguage,
              [lang]: {
                ...lp,
                modeE: {
                  ...modeE,
                  byPair: {
                    ...modeE.byPair,
                    [pairId]: {
                      total: existing.total + 1,
                      correct: existing.correct + (correct ? 1 : 0),
                    },
                  },
                },
                totalExercises: lp.totalExercises + 1,
                totalCorrect: lp.totalCorrect + (correct ? 1 : 0),
              },
            },
          };
        });
      },

      completeMinimalPairSession: (lang) => {
        set((state) => {
          const lp = state.byLanguage[lang] ?? { ...emptyLanguageProgress };
          const modeE = lp.modeE ?? { ...emptyModeEProgress };
          return {
            byLanguage: {
              ...state.byLanguage,
              [lang]: {
                ...lp,
                modeE: {
                  ...modeE,
                  totalSessions: modeE.totalSessions + 1,
                },
              },
            },
          };
        });
        get().updateStreak();
      },

      completeContextSession: (lang) => {
        set((state) => {
          const lp = state.byLanguage[lang] ?? { ...emptyLanguageProgress };
          const modeB = lp.modeB ?? { byCategory: {}, totalSessions: 0 };
          return {
            byLanguage: {
              ...state.byLanguage,
              [lang]: {
                ...lp,
                modeB: {
                  ...modeB,
                  totalSessions: modeB.totalSessions + 1,
                },
              },
            },
          };
        });
        get().updateStreak();
      },

      completeSession: (lang) => {
        set((state) => {
          const lp = state.byLanguage[lang] ?? { ...emptyLanguageProgress };
          return {
            byLanguage: {
              ...state.byLanguage,
              [lang]: {
                ...lp,
                modeA: {
                  ...lp.modeA,
                  totalSessions: lp.modeA.totalSessions + 1,
                },
              },
            },
          };
        });
        get().updateStreak();
      },

      updateStreak: () => {
        set((state) => {
          const today = getToday();
          const { lastPracticeDate, currentStreak, longestStreak } = state.streak;

          if (lastPracticeDate === today) {
            return state;
          }

          let newStreak: number;
          if (isYesterday(lastPracticeDate)) {
            newStreak = currentStreak + 1;
          } else if (currentStreak > 0) {
            // Try to consume a streak freeze before resetting
            try {
              const { useXPStore } = require('./xp-store');
              const consumed = useXPStore.getState().consumeStreakFreeze();
              if (consumed) {
                newStreak = currentStreak + 1; // Freeze saved the streak
              } else {
                newStreak = 1;
              }
            } catch {
              newStreak = 1;
            }
          } else {
            newStreak = 1;
          }

          return {
            streak: {
              currentStreak: newStreak,
              longestStreak: Math.max(longestStreak, newStreak),
              lastPracticeDate: today,
            },
          };
        });
      },

      resetProgress: (lang) => {
        set((state) => ({
          byLanguage: {
            ...state.byLanguage,
            [lang]: { ...emptyLanguageProgress },
          },
        }));
      },
    }),
    {
      name: 'lingodrill-progress',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
