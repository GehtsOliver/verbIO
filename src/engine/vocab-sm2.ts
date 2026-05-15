import { SM2Grade, SM2Item } from '../types/sm2';
import { calculateSM2 } from './sm2';
import { VocabItem } from '../types/vocab';

function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getToday(): string {
  return formatDate(new Date());
}

export function createVocabSM2Fields() {
  return {
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    nextReviewDate: getToday(),
    lastReviewDate: '',
  };
}

export function applyVocabSM2(item: VocabItem, grade: SM2Grade): VocabItem {
  const shell: SM2Item = {
    key: item.key,
    lang: item.lang,
    tense: '' as any,
    easeFactor: item.easeFactor,
    interval: item.interval,
    repetitions: item.repetitions,
    nextReviewDate: item.nextReviewDate,
    lastReviewDate: item.lastReviewDate,
  };
  const updated = calculateSM2(shell, grade);
  return {
    ...item,
    easeFactor: updated.easeFactor,
    interval: updated.interval,
    repetitions: updated.repetitions,
    nextReviewDate: updated.nextReviewDate,
    lastReviewDate: updated.lastReviewDate,
  };
}

export function isVocabDue(item: VocabItem): boolean {
  return item.nextReviewDate <= getToday();
}
