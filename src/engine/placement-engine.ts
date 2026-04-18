import { CEFRLevel, PlacementQuestion } from '../types';

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function levelIndex(level: CEFRLevel): number {
  return LEVELS.indexOf(level);
}

function levelFromIndex(index: number): CEFRLevel {
  return LEVELS[Math.max(0, Math.min(index, LEVELS.length - 1))];
}

export interface PlacementState {
  allQuestions: PlacementQuestion[];
  asked: PlacementQuestion[];
  currentDifficulty: CEFRLevel;
  consecutiveCorrect: number;
  consecutiveWrong: number;
  results: Record<CEFRLevel, { correct: number; total: number }>;
  answeredIds: Set<string>;
  totalTarget: number;
}

export function createPlacementState(
  questions: PlacementQuestion[],
  selfAssessedLevel: CEFRLevel,
  totalTarget: number = 22
): PlacementState {
  const results = {} as Record<CEFRLevel, { correct: number; total: number }>;
  for (const level of LEVELS) {
    results[level] = { correct: 0, total: 0 };
  }
  return {
    allQuestions: questions,
    asked: [],
    currentDifficulty: selfAssessedLevel,
    consecutiveCorrect: 0,
    consecutiveWrong: 0,
    results,
    answeredIds: new Set(),
    totalTarget,
  };
}

export function getNextQuestion(state: PlacementState): PlacementQuestion | null {
  if (state.asked.length >= state.totalTarget) return null;

  const available = state.allQuestions.filter(
    (q) => !state.answeredIds.has(q.id) && q.level === state.currentDifficulty
  );

  if (available.length > 0) {
    return available[Math.floor(Math.random() * available.length)];
  }

  // Try adjacent levels
  const idx = levelIndex(state.currentDifficulty);
  for (let offset = 1; offset < LEVELS.length; offset++) {
    for (const dir of [1, -1]) {
      const tryIdx = idx + offset * dir;
      if (tryIdx >= 0 && tryIdx < LEVELS.length) {
        const tryLevel = LEVELS[tryIdx];
        const fallback = state.allQuestions.filter(
          (q) => !state.answeredIds.has(q.id) && q.level === tryLevel
        );
        if (fallback.length > 0) {
          return fallback[Math.floor(Math.random() * fallback.length)];
        }
      }
    }
  }

  return null;
}

export function recordAnswer(
  state: PlacementState,
  question: PlacementQuestion,
  correct: boolean
): PlacementState {
  const newResults = { ...state.results };
  const levelResult = newResults[question.level];
  newResults[question.level] = {
    correct: levelResult.correct + (correct ? 1 : 0),
    total: levelResult.total + 1,
  };

  const newAnsweredIds = new Set(state.answeredIds);
  newAnsweredIds.add(question.id);

  let newConsecutiveCorrect = correct ? state.consecutiveCorrect + 1 : 0;
  let newConsecutiveWrong = correct ? 0 : state.consecutiveWrong + 1;
  let newDifficulty = state.currentDifficulty;
  const idx = levelIndex(state.currentDifficulty);

  if (newConsecutiveCorrect >= 3 && idx < LEVELS.length - 1) {
    newDifficulty = levelFromIndex(idx + 1);
    newConsecutiveCorrect = 0;
    newConsecutiveWrong = 0;
  } else if (newConsecutiveWrong >= 3 && idx > 0) {
    newDifficulty = levelFromIndex(idx - 1);
    newConsecutiveCorrect = 0;
    newConsecutiveWrong = 0;
  }

  return {
    ...state,
    asked: [...state.asked, question],
    currentDifficulty: newDifficulty,
    consecutiveCorrect: newConsecutiveCorrect,
    consecutiveWrong: newConsecutiveWrong,
    results: newResults,
    answeredIds: newAnsweredIds,
  };
}

export function determineFinalLevel(state: PlacementState): CEFRLevel {
  let bestLevel: CEFRLevel = 'A1';

  for (const level of LEVELS) {
    const { correct, total } = state.results[level];
    if (total >= 2) {
      const accuracy = correct / total;
      if (accuracy >= 0.6) {
        bestLevel = level;
      }
    }
  }

  return bestLevel;
}

export function isTestComplete(state: PlacementState): boolean {
  return state.asked.length >= state.totalTarget;
}
