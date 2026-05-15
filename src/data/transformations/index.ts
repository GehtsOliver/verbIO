import { PracticeLanguage, Tense } from '../../types';
import { TransformationItem } from './types';
import { spanishTransformations } from './spanish';
import { frenchTransformations } from './french';
import { germanTransformations } from './german';
import { englishTransformations } from './english';

const transformationsByLanguage: Record<PracticeLanguage, TransformationItem[]> = {
  es: spanishTransformations,
  fr: frenchTransformations,
  de: germanTransformations,
  en: englishTransformations,
};

export function getTransformations(lang: PracticeLanguage): TransformationItem[] {
  return transformationsByLanguage[lang] ?? [];
}

export function getTransformationsByTense(
  lang: PracticeLanguage,
  tenses: Tense[]
): TransformationItem[] {
  const tenseSet = new Set<string>(tenses);
  return transformationsByLanguage[lang].filter(
    (t) => (t.tense && tenseSet.has(t.tense)) || (t.targetTense && tenseSet.has(t.targetTense))
  );
}

export { TransformationItem } from './types';
