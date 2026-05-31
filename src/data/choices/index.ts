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

let getAllSpanish: (() => ChoiceExerciseSet[]) | null = null;
let getAllFrench: (() => ChoiceExerciseSet[]) | null = null;
let getAllGerman: (() => ChoiceExerciseSet[]) | null = null;
let getAllEnglish: (() => ChoiceExerciseSet[]) | null = null;

try {
  const m = require('./spanish');
  getAllSpanish = m.getAllChoiceExerciseSets;
} catch {}
try {
  const m = require('./french');
  getAllFrench = m.getAllChoiceExerciseSets;
} catch {}
try {
  const m = require('./german');
  getAllGerman = m.getAllChoiceExerciseSets;
} catch {}
try {
  const m = require('./english');
  getAllEnglish = m.getAllChoiceExerciseSets;
} catch {}

export function getChoiceSetsByTopicType(
  lang: PracticeLanguage,
  topicType: string
): ChoiceExerciseSet[] {
  let allSets: ChoiceExerciseSet[] = [];
  switch (lang) {
    case 'es':
      allSets = getAllSpanish?.() ?? [];
      break;
    case 'fr':
      allSets = getAllFrench?.() ?? [];
      break;
    case 'de':
      allSets = getAllGerman?.() ?? [];
      break;
    case 'en':
      allSets = getAllEnglish?.() ?? [];
      break;
  }
  return allSets.filter((s) => s.topicType === topicType);
}
