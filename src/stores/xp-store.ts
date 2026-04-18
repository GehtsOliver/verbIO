import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type DailyGoal = 50 | 100 | 150 | 200;

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function xpForLevel(level: number): number {
  return level * level * 50;
}

interface XPState {
  totalXP: number;
  todayXP: number;
  todayDate: string;
  dailyGoal: DailyGoal;
  weeklyHistory: number[]; // last 7 days, index 0 = oldest
  streakFreezes: number;
  isFirstSessionToday: boolean;

  addXP: (amount: number) => void;
  getDailyProgress: () => number;
  getXPLevel: () => number;
  getXPToNextLevel: () => { current: number; needed: number };
  setDailyGoal: (goal: DailyGoal) => void;
  consumeStreakFreeze: () => boolean;
  awardStreakFreeze: () => void;
  rolloverDay: () => void;
}

export function calculateXP(
  baseXP: number,
  comboCount: number,
  currentStreak: number,
): number {
  // Combo multiplier: 1x, 1.5x, 2x, 2.5x, 3x (cap)
  const comboMultiplier = Math.min(1 + (comboCount - 1) * 0.5, 3);
  const multiplied = Math.round(baseXP * (comboCount >= 1 ? comboMultiplier : 1));

  // Streak bonus
  const streakBonus = currentStreak * 2;

  return multiplied + streakBonus;
}

export const useXPStore = create<XPState>()(
  persist(
    (set, get) => ({
      totalXP: 0,
      todayXP: 0,
      todayDate: todayStr(),
      dailyGoal: 50,
      weeklyHistory: [0, 0, 0, 0, 0, 0, 0],
      streakFreezes: 1,
      isFirstSessionToday: true,

      addXP: (amount) => {
        const today = todayStr();
        set((state) => {
          const isNewDay = state.todayDate !== today;
          const newTodayXP = (isNewDay ? 0 : state.todayXP) + amount;
          const newWeekly = isNewDay
            ? [...state.weeklyHistory.slice(1), state.todayXP]
            : [...state.weeklyHistory];
          if (!isNewDay) {
            newWeekly[newWeekly.length - 1] = newTodayXP;
          }

          return {
            totalXP: state.totalXP + amount,
            todayXP: newTodayXP,
            todayDate: today,
            weeklyHistory: newWeekly,
            isFirstSessionToday: isNewDay ? false : state.isFirstSessionToday,
          };
        });
      },

      getDailyProgress: () => {
        const state = get();
        const today = todayStr();
        const xp = state.todayDate === today ? state.todayXP : 0;
        return Math.min(xp / state.dailyGoal, 1);
      },

      getXPLevel: () => {
        const { totalXP } = get();
        let level = 1;
        while (xpForLevel(level + 1) <= totalXP) level++;
        return level;
      },

      getXPToNextLevel: () => {
        const { totalXP } = get();
        let level = 1;
        while (xpForLevel(level + 1) <= totalXP) level++;
        const currentLevelXP = xpForLevel(level);
        const nextLevelXP = xpForLevel(level + 1);
        return {
          current: totalXP - currentLevelXP,
          needed: nextLevelXP - currentLevelXP,
        };
      },

      setDailyGoal: (goal) => set({ dailyGoal: goal }),

      consumeStreakFreeze: () => {
        const state = get();
        if (state.streakFreezes <= 0) return false;
        set({ streakFreezes: state.streakFreezes - 1 });
        return true;
      },

      awardStreakFreeze: () => {
        set((state) => ({ streakFreezes: state.streakFreezes + 1 }));
      },

      rolloverDay: () => {
        const today = todayStr();
        set((state) => {
          if (state.todayDate === today) return state;
          return {
            weeklyHistory: [...state.weeklyHistory.slice(1), 0],
            todayXP: 0,
            todayDate: today,
            isFirstSessionToday: true,
          };
        });
      },
    }),
    {
      name: 'lingodrill-xp',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
