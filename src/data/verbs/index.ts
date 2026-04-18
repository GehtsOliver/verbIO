import { PracticeLanguage, Verb } from '../../types';
import { spanishVerbs } from './spanish';
import { frenchVerbs } from './french';
import { germanVerbs } from './german';
import { englishVerbs } from './english';

export { spanishVerbs, frenchVerbs, germanVerbs, englishVerbs };

const verbsByLanguage: Record<PracticeLanguage, Verb[]> = {
  es: spanishVerbs,
  fr: frenchVerbs,
  de: germanVerbs,
  en: englishVerbs,
};

export function getVerbsForLanguage(lang: PracticeLanguage): Verb[] {
  return verbsByLanguage[lang];
}
