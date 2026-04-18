import { PracticeLanguage, ContextSentence } from '../../types';
import { spanishContextSentences } from './spanish';
import { frenchContextSentences } from './french';
import { germanContextSentences } from './german';
import { englishContextSentences } from './english';

const contextByLanguage: Record<PracticeLanguage, ContextSentence[]> = {
  es: spanishContextSentences,
  fr: frenchContextSentences,
  de: germanContextSentences,
  en: englishContextSentences,
};

export function getContextSentences(lang: PracticeLanguage): ContextSentence[] {
  return contextByLanguage[lang];
}
