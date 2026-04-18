import { PracticeLanguage, PlacementQuestion } from '../../types';
import { spanishPlacementQuestions } from './spanish';

const placementByLanguage: Record<PracticeLanguage, PlacementQuestion[]> = {
  es: spanishPlacementQuestions,
  fr: [],
  de: [],
  en: [],
};

// Lazy-load French and German when available
try {
  const frMod = require('./french');
  placementByLanguage.fr = frMod.frenchPlacementQuestions;
} catch {}

try {
  const deMod = require('./german');
  placementByLanguage.de = deMod.germanPlacementQuestions;
} catch {}

try {
  const enMod = require('./english');
  placementByLanguage.en = enMod.englishPlacementQuestions;
} catch {}

export function getPlacementQuestions(lang: PracticeLanguage): PlacementQuestion[] {
  return placementByLanguage[lang] ?? [];
}
