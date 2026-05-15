import { CEFRLevel } from '../types';
import {
  DiagnosticArea,
  DiagnosticItem,
  DiagnosticState,
  DiagnosticItemAnswer,
  DiagnosticResult,
  AreaAdaptiveState,
  AreaResult,
  DIAGNOSTIC_AREAS,
} from '../types/diagnostic';

const CEFR_FROM_DIFFICULTY: Record<number, CEFRLevel> = {
  1: 'A2', 2: 'A2',
  3: 'B1', 4: 'B1',
  5: 'B2', 6: 'B2',
  7: 'C1', 8: 'C1',
  9: 'C2', 10: 'C2',
};

function cefrFromDifficulty(d: number): CEFRLevel {
  return CEFR_FROM_DIFFICULTY[Math.max(1, Math.min(10, Math.round(d)))] ?? 'B1';
}

const CEFR_NUMERIC: Record<CEFRLevel, number> = {
  A1: 0, A2: 1, B1: 2, B2: 3, C1: 4, C2: 5,
};

const NUMERIC_CEFR: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function createAreaState(): AreaAdaptiveState {
  return {
    currentDifficulty: 5,
    asked: 0,
    correct: 0,
    consecutiveCorrect: 0,
    consecutiveWrong: 0,
    difficultyHistory: [5],
    locked: false,
    reversed: false,
    lastDirection: null,
  };
}

export function createDiagnosticState(pool: DiagnosticItem[], previouslySeenIds?: Set<string>): DiagnosticState {
  const areaState = {} as Record<DiagnosticArea, AreaAdaptiveState>;
  for (const area of DIAGNOSTIC_AREAS) {
    areaState[area] = createAreaState();
  }

  const excludeIds = new Set<string>();
  if (previouslySeenIds && previouslySeenIds.size > 0) {
    for (const id of previouslySeenIds) excludeIds.add(id);
  }

  return {
    pool,
    answered: [],
    areaState,
    areaQueue: [...DIAGNOSTIC_AREAS],
    currentAreaIndex: 0,
    answeredIds: excludeIds,
  };
}

export function isPoolExhausted(pool: DiagnosticItem[], seenIds: Set<string>): boolean {
  const unseenCount = pool.filter((i) => !seenIds.has(i.id)).length;
  return unseenCount < 25;
}

export function pickSeenItems(pool: DiagnosticItem[], seenIds: Set<string>, count: number): DiagnosticItem[] {
  const seen = pool.filter((i) => seenIds.has(i.id));
  const perArea = Math.max(1, Math.ceil(count / DIAGNOSTIC_AREAS.length));
  const picked: DiagnosticItem[] = [];

  for (const area of DIAGNOSTIC_AREAS) {
    const areaSeen = seen.filter((i) => i.area === area);
    const shuffled = areaSeen.sort(() => Math.random() - 0.5);
    picked.push(...shuffled.slice(0, perArea));
  }

  return picked.slice(0, count);
}

export function getNextItem(state: DiagnosticState): DiagnosticItem | null {
  const unlockedAreas = state.areaQueue.filter((a) => !state.areaState[a].locked);
  if (unlockedAreas.length === 0) return null;

  const areaIdx = state.currentAreaIndex % unlockedAreas.length;
  const area = unlockedAreas[areaIdx];
  const as = state.areaState[area];
  const target = as.currentDifficulty;

  const candidates = state.pool.filter(
    (item) => item.area === area && !state.answeredIds.has(item.id)
  );

  if (candidates.length === 0) {
    state.areaState[area].locked = true;
    return getNextItem(state);
  }

  const exact = candidates.filter((i) => i.difficulty === target);
  if (exact.length > 0) return exact[Math.floor(Math.random() * exact.length)];

  const near = candidates.filter((i) => Math.abs(i.difficulty - target) <= 1);
  if (near.length > 0) return near[Math.floor(Math.random() * near.length)];

  const wider = candidates.filter((i) => Math.abs(i.difficulty - target) <= 2);
  if (wider.length > 0) return wider[Math.floor(Math.random() * wider.length)];

  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function recordAnswer(
  state: DiagnosticState,
  item: DiagnosticItem,
  correct: boolean,
  userAnswer: string
): DiagnosticState {
  const newAnsweredIds = new Set(state.answeredIds);
  newAnsweredIds.add(item.id);

  const answer: DiagnosticItemAnswer = {
    itemId: item.id,
    area: item.area,
    correct,
    userAnswer,
    difficulty: item.difficulty,
  };

  const as = { ...state.areaState[item.area] };
  as.asked += 1;
  if (correct) {
    as.correct += 1;
    as.consecutiveCorrect += 1;
    as.consecutiveWrong = 0;
    const step = as.consecutiveCorrect >= 2 ? 2 : 1;
    const newDiff = Math.min(10, as.currentDifficulty + step);
    if (as.lastDirection === 'down') as.reversed = true;
    as.lastDirection = 'up';
    as.currentDifficulty = newDiff;
    if (as.consecutiveCorrect >= 2) as.consecutiveCorrect = 0;
  } else {
    as.consecutiveWrong += 1;
    as.consecutiveCorrect = 0;
    const step = as.consecutiveWrong >= 2 ? 2 : 1;
    const newDiff = Math.max(1, as.currentDifficulty - step);
    if (as.lastDirection === 'up') as.reversed = true;
    as.lastDirection = 'down';
    as.currentDifficulty = newDiff;
    if (as.consecutiveWrong >= 2) as.consecutiveWrong = 0;
  }
  as.difficultyHistory.push(as.currentDifficulty);

  if ((as.asked >= 3 && as.reversed) || as.asked >= 5) {
    as.locked = true;
  }

  const newAreaState = { ...state.areaState, [item.area]: as };

  const unlockedAreas = state.areaQueue.filter((a) => !newAreaState[a].locked);
  const newAreaIndex = unlockedAreas.length > 0
    ? (state.currentAreaIndex + 1) % unlockedAreas.length
    : 0;

  return {
    ...state,
    answered: [...state.answered, answer],
    areaState: newAreaState,
    currentAreaIndex: newAreaIndex,
    answeredIds: newAnsweredIds,
  };
}

export function isDiagnosticComplete(state: DiagnosticState): boolean {
  if (state.answered.length >= 25) return true;
  return DIAGNOSTIC_AREAS.every((a) => state.areaState[a].locked);
}

export function determineDiagnosticProfile(
  state: DiagnosticState,
  lang: string
): DiagnosticResult {
  const areaResults = {} as Record<DiagnosticArea, AreaResult>;
  let totalCorrect = 0;
  let overallNumeric = 0;
  let areasWithData = 0;

  for (const area of DIAGNOSTIC_AREAS) {
    const as = state.areaState[area];
    const percentage = as.asked > 0 ? Math.round((as.correct / as.asked) * 100) : 0;

    const history = as.difficultyHistory;
    const settledDiffs = history.slice(-3);
    const avgDiff = settledDiffs.reduce((a, b) => a + b, 0) / settledDiffs.length;
    const level = cefrFromDifficulty(avgDiff);

    const weakTopics: string[] = [];
    if (percentage < 50) {
      const areaItems = state.answered.filter((a2) => a2.area === area && !a2.correct);
      const topicSet = new Set<string>();
      for (const ans of areaItems) {
        const item = state.pool.find((i) => i.id === ans.itemId);
        if (item) topicSet.add(item.topicType);
      }
      weakTopics.push(...topicSet);
    }

    areaResults[area] = {
      level,
      percentage,
      itemsAsked: as.asked,
      itemsCorrect: as.correct,
      weakTopicTypes: weakTopics as any[],
    };

    totalCorrect += as.correct;
    if (as.asked > 0) {
      overallNumeric += CEFR_NUMERIC[level];
      areasWithData++;
    }
  }

  const avgLevel = areasWithData > 0 ? overallNumeric / areasWithData : 2;
  const floorLevel = Math.floor(avgLevel);
  const baseLevel = NUMERIC_CEFR[Math.min(floorLevel, 5)];
  const frac = avgLevel - floorLevel;
  const overallLevel = frac >= 0.5 ? baseLevel + '+' : baseLevel;

  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    lang: lang as any,
    completedAt: new Date().toISOString(),
    totalItems: state.answered.length,
    totalCorrect,
    overallLevel,
    areaResults,
  };
}
