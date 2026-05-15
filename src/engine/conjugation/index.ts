import { PracticeLanguage, Tense, VerbConjugation } from '../../types';
import { conjugateSpanishRegular, SpanishIrregularForms } from './spanish';
import { conjugateFrenchRegular, FrenchIrregularForms } from './french';
import { conjugateGermanRegular, GermanIrregularForms } from './german';
import { conjugateEnglishRegular, EnglishIrregularForms } from './english';

export type { SpanishIrregularForms, FrenchIrregularForms, GermanIrregularForms, EnglishIrregularForms };

export function conjugateRegular(
  lang: PracticeLanguage,
  infinitive: string
): Partial<Record<Tense, VerbConjugation>> {
  switch (lang) {
    case 'es':
      return conjugateSpanishRegular(infinitive);
    case 'fr':
      return conjugateFrenchRegular(infinitive);
    case 'de':
      return conjugateGermanRegular(infinitive);
    case 'en':
      return conjugateEnglishRegular(infinitive);
  }
}

export function conjugateIrregular(
  lang: PracticeLanguage,
  infinitive: string,
  overrides: any
): Partial<Record<Tense, VerbConjugation>> {
  switch (lang) {
    case 'es':
      return conjugateSpanishRegular(infinitive, overrides as SpanishIrregularForms);
    case 'fr':
      return conjugateFrenchRegular(infinitive, overrides as FrenchIrregularForms);
    case 'de':
      return conjugateGermanRegular(infinitive, overrides as GermanIrregularForms);
    case 'en':
      return conjugateEnglishRegular(infinitive, overrides as EnglishIrregularForms);
  }
}
