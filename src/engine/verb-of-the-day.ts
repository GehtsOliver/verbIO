import { PracticeLanguage, UILanguage } from '../types';
import { getVerbsForLanguage } from '../data/verbs';

export function getVerbOfTheDay(
  lang: PracticeLanguage,
  problemVerbs: string[],
  weakVerbs: string[],
): { infinitive: string; translation: Record<UILanguage, string> } | null {
  const today = new Date();
  const dayIndex = today.getFullYear() * 400 + (today.getMonth() + 1) * 32 + today.getDate();

  const allVerbs = getVerbsForLanguage(lang);
  let pool: typeof allVerbs;

  if (problemVerbs.length > 0) {
    pool = allVerbs.filter(v => problemVerbs.includes(v.infinitive));
  } else if (weakVerbs.length > 0) {
    pool = allVerbs.filter(v => weakVerbs.includes(v.infinitive));
  } else {
    pool = allVerbs;
  }

  if (pool.length === 0) pool = allVerbs;
  if (pool.length === 0) return null;

  const verb = pool[dayIndex % pool.length];
  return { infinitive: verb.infinitive, translation: verb.translation };
}
