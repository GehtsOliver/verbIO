import { ErrorLogEntry, ErrorPattern } from '../types/error-pattern';
import { GrammarTopicType } from '../types/curriculum';
import { Tense } from '../types';

export function analyzeErrorPatterns(errors: ErrorLogEntry[]): ErrorPattern[] {
  if (errors.length === 0) return [];

  const patterns: ErrorPattern[] = [];

  const byTopic: Record<string, ErrorLogEntry[]> = {};
  const byTense: Record<string, ErrorLogEntry[]> = {};

  for (const err of errors) {
    if (err.topicType) {
      if (!byTopic[err.topicType]) byTopic[err.topicType] = [];
      byTopic[err.topicType].push(err);
    }
    if (err.tense) {
      if (!byTense[err.tense]) byTense[err.tense] = [];
      byTense[err.tense].push(err);
    }
  }

  for (const [topic, entries] of Object.entries(byTopic)) {
    if (entries.length >= 3) {
      patterns.push({
        type: 'frequent_topic',
        label: topic,
        count: entries.length,
        percentage: Math.round((entries.length / errors.length) * 100),
        topicType: topic as GrammarTopicType,
      });
    }
  }

  for (const [tense, entries] of Object.entries(byTense)) {
    if (entries.length >= 3) {
      patterns.push({
        type: 'frequent_tense',
        label: tense,
        count: entries.length,
        percentage: Math.round((entries.length / errors.length) * 100),
        tense: tense as Tense,
      });
    }
  }

  const confusionCounts: Record<string, { pair: [string, string]; count: number }> = {};
  for (const err of errors) {
    if (!err.userAnswer || !err.correctAnswer) continue;
    const a = err.userAnswer.toLowerCase().trim();
    const b = err.correctAnswer.toLowerCase().trim();
    if (a === b) continue;
    const key = [a, b].sort().join('::');
    if (!confusionCounts[key]) {
      confusionCounts[key] = { pair: [a, b], count: 0 };
    }
    confusionCounts[key].count++;
  }

  for (const { pair, count } of Object.values(confusionCounts)) {
    if (count >= 2) {
      patterns.push({
        type: 'confusion_pair',
        label: `${pair[0]} ↔ ${pair[1]}`,
        count,
        percentage: Math.round((count / errors.length) * 100),
        pair,
      });
    }
  }

  patterns.sort((a, b) => b.count - a.count);

  return patterns.slice(0, 10);
}

export function getWeeklyTrend(errors: ErrorLogEntry[]): { week: string; count: number }[] {
  const weeks: Record<string, number> = {};

  for (const err of errors) {
    const date = new Date(err.timestamp);
    const yearWeek = getYearWeek(date);
    weeks[yearWeek] = (weeks[yearWeek] ?? 0) + 1;
  }

  return Object.entries(weeks)
    .map(([week, count]) => ({ week, count }))
    .sort((a, b) => a.week.localeCompare(b.week))
    .slice(-8);
}

function getYearWeek(date: Date): string {
  const d = new Date(date.getTime());
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const week1 = new Date(d.getFullYear(), 0, 4);
  const weekNum = 1 + Math.round(((d.getTime() - week1.getTime()) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7);
  return `${d.getFullYear()}-W${String(weekNum).padStart(2, '0')}`;
}
