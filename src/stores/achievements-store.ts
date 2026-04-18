import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type BadgeCategory = 'streak' | 'accuracy' | 'progress' | 'volume' | 'combo' | 'xp';

export interface Badge {
  id: string;
  category: BadgeCategory;
  name: string;
  description: string;
  icon: string;
}

export const ALL_BADGES: Badge[] = [
  // Streak
  { id: 'streak_3', category: 'streak', name: 'Getting Started', description: '3-day streak', icon: '🔥' },
  { id: 'streak_7', category: 'streak', name: 'Week Warrior', description: '7-day streak', icon: '🔥' },
  { id: 'streak_30', category: 'streak', name: 'Monthly Master', description: '30-day streak', icon: '🔥' },
  { id: 'streak_100', category: 'streak', name: 'Century Club', description: '100-day streak', icon: '💎' },
  // Accuracy
  { id: 'perfectionist', category: 'accuracy', name: 'Perfectionist', description: '100% in a session', icon: '🎯' },
  { id: 'sharp_shooter', category: 'accuracy', name: 'Sharp Shooter', description: '5x sessions with 90%+', icon: '🏹' },
  // Progress
  { id: 'first_steps', category: 'progress', name: 'First Steps', description: 'Complete first lesson', icon: '👣' },
  { id: 'level_a2', category: 'progress', name: 'Level Climber', description: 'Reach A2', icon: '📈' },
  { id: 'level_b1', category: 'progress', name: 'Intermediate', description: 'Reach B1', icon: '📊' },
  { id: 'level_c2', category: 'progress', name: 'Language Master', description: 'Reach C2', icon: '🏆' },
  { id: 'polyglot', category: 'progress', name: 'Polyglot', description: 'Practice 2+ languages', icon: '🌍' },
  // Volume
  { id: 'century', category: 'volume', name: 'Century', description: '100 exercises', icon: '💯' },
  { id: 'thousand', category: 'volume', name: 'Thousand Club', description: '1000 exercises', icon: '🏅' },
  // Combo
  { id: 'combo_5', category: 'combo', name: 'Combo Starter', description: '5x combo', icon: '⚡' },
  { id: 'combo_10', category: 'combo', name: 'Combo Master', description: '10x combo', icon: '⚡' },
  { id: 'combo_15', category: 'combo', name: 'Unstoppable', description: '15x combo', icon: '💥' },
  // XP
  { id: 'xp_500', category: 'xp', name: 'XP Rookie', description: '500 total XP', icon: '⭐' },
  { id: 'xp_5000', category: 'xp', name: 'XP Champion', description: '5000 total XP', icon: '🌟' },
  { id: 'xp_50000', category: 'xp', name: 'XP Legend', description: '50000 total XP', icon: '👑' },
];

interface CheckContext {
  currentStreak: number;
  totalXP: number;
  bestCombo: number;
  sessionAccuracy: number; // 0-100
  totalExercises: number;
  highAccuracySessions: number; // sessions with >= 90%
  currentLevel: string;
  languagesPracticed: number;
  lessonsCompleted: number;
}

function checkBadge(id: string, ctx: CheckContext): boolean {
  switch (id) {
    case 'streak_3': return ctx.currentStreak >= 3;
    case 'streak_7': return ctx.currentStreak >= 7;
    case 'streak_30': return ctx.currentStreak >= 30;
    case 'streak_100': return ctx.currentStreak >= 100;
    case 'perfectionist': return ctx.sessionAccuracy === 100;
    case 'sharp_shooter': return ctx.highAccuracySessions >= 5;
    case 'first_steps': return ctx.lessonsCompleted >= 1;
    case 'level_a2': return ['A2', 'B1', 'B2', 'C1', 'C2'].includes(ctx.currentLevel);
    case 'level_b1': return ['B1', 'B2', 'C1', 'C2'].includes(ctx.currentLevel);
    case 'level_c2': return ctx.currentLevel === 'C2';
    case 'polyglot': return ctx.languagesPracticed >= 2;
    case 'century': return ctx.totalExercises >= 100;
    case 'thousand': return ctx.totalExercises >= 1000;
    case 'combo_5': return ctx.bestCombo >= 5;
    case 'combo_10': return ctx.bestCombo >= 10;
    case 'combo_15': return ctx.bestCombo >= 15;
    case 'xp_500': return ctx.totalXP >= 500;
    case 'xp_5000': return ctx.totalXP >= 5000;
    case 'xp_50000': return ctx.totalXP >= 50000;
    default: return false;
  }
}

interface AchievementsState {
  earned: Record<string, string>; // badgeId → date earned
  totalExercises: number;
  highAccuracySessions: number;
  allTimeBestCombo: number;
  languagesPracticed: string[];

  recordSession: (accuracy: number, combo: number, lang: string) => void;
  checkAchievements: (ctx: Omit<CheckContext, 'totalExercises' | 'highAccuracySessions' | 'bestCombo' | 'languagesPracticed'>) => string[];
  getEarnedBadges: () => Badge[];
  isEarned: (badgeId: string) => boolean;
}

export const useAchievementsStore = create<AchievementsState>()(
  persist(
    (set, get) => ({
      earned: {},
      totalExercises: 0,
      highAccuracySessions: 0,
      allTimeBestCombo: 0,
      languagesPracticed: [],

      recordSession: (accuracy, combo, lang) => {
        set((state) => {
          const newLangs = state.languagesPracticed.includes(lang)
            ? state.languagesPracticed
            : [...state.languagesPracticed, lang];
          return {
            totalExercises: state.totalExercises + 1,
            highAccuracySessions: accuracy >= 90 ? state.highAccuracySessions + 1 : state.highAccuracySessions,
            allTimeBestCombo: Math.max(state.allTimeBestCombo, combo),
            languagesPracticed: newLangs,
          };
        });
      },

      checkAchievements: (partialCtx) => {
        const state = get();
        const ctx: CheckContext = {
          ...partialCtx,
          totalExercises: state.totalExercises,
          highAccuracySessions: state.highAccuracySessions,
          bestCombo: state.allTimeBestCombo,
          languagesPracticed: state.languagesPracticed.length,
        };

        const newBadges: string[] = [];
        const today = new Date().toISOString().slice(0, 10);

        for (const badge of ALL_BADGES) {
          if (state.earned[badge.id]) continue;
          if (checkBadge(badge.id, ctx)) {
            newBadges.push(badge.id);
          }
        }

        if (newBadges.length > 0) {
          set((s) => {
            const updated = { ...s.earned };
            for (const id of newBadges) {
              updated[id] = today;
            }
            return { earned: updated };
          });
        }

        return newBadges;
      },

      getEarnedBadges: () => {
        const { earned } = get();
        return ALL_BADGES.filter((b) => earned[b.id]);
      },

      isEarned: (badgeId) => {
        return !!get().earned[badgeId];
      },
    }),
    {
      name: 'lingodrill-achievements',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
