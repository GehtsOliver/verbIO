import { GrammarExplanation } from '../../types/curriculum';
import { PracticeLanguage } from '../../types/verb';
import { spanishGrammarExplanations } from './spanish';

const grammarByLanguage: Record<PracticeLanguage, Record<string, GrammarExplanation>> = {
  es: spanishGrammarExplanations,
  fr: {},
  de: {},
  en: {},
};

// Lazy-load French and German when available
try {
  const frMod = require('./french');
  grammarByLanguage.fr = frMod.frenchGrammarExplanations;
} catch {}

try {
  const deMod = require('./german');
  grammarByLanguage.de = deMod.germanGrammarExplanations;
} catch {}

try {
  const enMod = require('./english');
  grammarByLanguage.en = enMod.englishGrammarExplanations;
} catch {}

export function getGrammarExplanation(
  lang: PracticeLanguage,
  lessonId: string
): GrammarExplanation | null {
  return grammarByLanguage[lang]?.[lessonId] ?? null;
}
