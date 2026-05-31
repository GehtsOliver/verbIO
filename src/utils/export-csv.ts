import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { useErrorLogStore } from '../stores/error-log-store';
import { useSM2Store } from '../stores/sm2-store';
import { PracticeLanguage } from '../types';

function escapeCsv(val: string): string {
  if (val.includes(',') || val.includes('"') || val.includes('\n')) {
    return `"${val.replace(/"/g, '""')}"`;
  }
  return val;
}

export async function exportDataAsCsv(lang: PracticeLanguage): Promise<void> {
  const errors = useErrorLogStore.getState().getErrors(lang);
  const sm2Items = useSM2Store.getState().getAllItems(lang);

  const lines: string[] = [];

  lines.push('--- Error Log ---');
  lines.push('Date,User Answer,Correct Answer,Exercise Type,Topic,Tense,Verb');
  for (const e of errors) {
    lines.push([
      new Date(e.timestamp).toISOString(),
      escapeCsv(e.userAnswer),
      escapeCsv(e.correctAnswer),
      e.exerciseType ?? '',
      e.topicType ?? '',
      e.tense ?? '',
      e.verb ?? '',
    ].join(','));
  }

  lines.push('');
  lines.push('--- SM-2 Review Items ---');
  lines.push('Tense,Verb,Ease Factor,Interval (days),Repetitions,Next Review');
  for (const item of sm2Items) {
    lines.push([
      item.tense,
      item.verb ?? '',
      item.easeFactor.toFixed(2),
      item.interval.toString(),
      item.repetitions.toString(),
      new Date(item.nextReviewDate).toISOString(),
    ].join(','));
  }

  const csv = lines.join('\n');
  const fileName = `lingodrill-${lang}-${new Date().toISOString().slice(0, 10)}.csv`;
  const filePath = `${FileSystem.cacheDirectory}${fileName}`;

  await FileSystem.writeAsStringAsync(filePath, csv, { encoding: FileSystem.EncodingType.UTF8 });

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(filePath, { mimeType: 'text/csv', UTI: 'public.comma-separated-values-text' });
  }
}
