import { ChoiceExerciseSet } from '../../types';
import { PracticeLanguage } from '../../types/verb';
import { getChoiceExerciseSet as getSpanishSet } from './spanish';

// These will be populated once the language data files exist
let getFrenchSet: ((id: string) => ChoiceExerciseSet | undefined) | null = null;
let getGermanSet: ((id: string) => ChoiceExerciseSet | undefined) | null = null;
let getEnglishSet: ((id: string) => ChoiceExerciseSet | undefined) | null = null;

try {
  const frenchModule = require('./french');
  getFrenchSet = frenchModule.getChoiceExerciseSet;
} catch {}

try {
  const germanModule = require('./german');
  getGermanSet = germanModule.getChoiceExerciseSet;
} catch {}

try {
  const englishModule = require('./english');
  getEnglishSet = englishModule.getChoiceExerciseSet;
} catch {}

export function getChoiceExerciseSetForLanguage(
  lang: PracticeLanguage,
  id: string
): ChoiceExerciseSet | undefined {
  switch (lang) {
    case 'es':
      return getSpanishSet(id);
    case 'fr':
      return getFrenchSet?.(id);
    case 'de':
      return getGermanSet?.(id);
    case 'en':
      return getEnglishSet?.(id);
    default:
      return undefined;
  }
}
