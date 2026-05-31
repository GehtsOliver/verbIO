import { SM2Grade, SM2Item } from '../types/sm2';

function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getToday(): string {
  return formatDate(new Date());
}

export function calculateSM2(item: SM2Item, grade: SM2Grade): SM2Item {
  const today = getToday();

  let { easeFactor, interval, repetitions } = item;

  if (grade < 3) {
    repetitions = 0;
    interval = 1;
  } else {
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions += 1;
  }

  easeFactor = easeFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;

  const [y, m, d] = today.split('-').map(Number);
  const nextDate = new Date(y, m - 1, d + interval);

  return {
    ...item,
    easeFactor,
    interval,
    repetitions,
    nextReviewDate: formatDate(nextDate),
    lastReviewDate: today,
  };
}

export function createSM2Item(
  key: string,
  lang: SM2Item['lang'],
  tense: SM2Item['tense'],
  verb?: string
): SM2Item {
  return {
    key,
    lang,
    tense,
    verb,
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    nextReviewDate: getToday(),
    lastReviewDate: '',
  };
}

export function createSM2TopicItem(
  key: string,
  lang: SM2Item['lang'],
  topicType: string,
): SM2Item {
  return {
    key,
    lang,
    tense: '' as any,
    topicType: topicType as any,
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    nextReviewDate: getToday(),
    lastReviewDate: '',
  };
}

export function isDue(item: SM2Item): boolean {
  return item.nextReviewDate <= getToday();
}

export function gradeFromAnswer(correct: boolean, accentWarning: boolean, nearMiss?: boolean): SM2Grade {
  if (!correct) return 1;
  if (accentWarning || nearMiss) return 3;
  return 4;
}
