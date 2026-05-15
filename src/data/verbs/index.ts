import { PracticeLanguage, Verb } from '../../types';
import { spanishExtended } from './extended-es';
import { frenchExtended } from './extended-fr';
import { germanExtended } from './extended-de';
import { englishExtended } from './extended-en';
import { spanishIrregularEntries, spanishIrregularForms } from './irregular-es';
import { frenchIrregularEntries, frenchIrregularForms } from './irregular-fr';
import { germanIrregularEntries, germanIrregularForms } from './irregular-de';
import { englishIrregularEntries, englishIrregularForms } from './irregular-en';
import { esOverrideForms, esOverrideEntries } from './overrides-es';
import { frOverrideForms, frOverrideEntries } from './overrides-fr';
import { deOverrideForms, deOverrideEntries } from './overrides-de';
import { enOverrideForms, enOverrideEntries } from './overrides-en';
import { conjugateRegular, conjugateIrregular } from '../../engine/conjugation';
import { VerbEntry } from './extended-es';

const extendedEntries: Record<PracticeLanguage, VerbEntry[]> = {
  es: spanishExtended,
  fr: frenchExtended,
  de: germanExtended,
  en: englishExtended,
};

const irregularEntries: Record<PracticeLanguage, VerbEntry[]> = {
  es: [...esOverrideEntries, ...spanishIrregularEntries],
  fr: [...frOverrideEntries, ...frenchIrregularEntries],
  de: [...deOverrideEntries, ...germanIrregularEntries],
  en: [...enOverrideEntries, ...englishIrregularEntries],
};

const irregularFormsMap: Record<PracticeLanguage, Record<string, any>> = {
  es: { ...spanishIrregularForms, ...esOverrideForms },
  fr: { ...frenchIrregularForms, ...frOverrideForms },
  de: { ...germanIrregularForms, ...deOverrideForms },
  en: { ...englishIrregularForms, ...enOverrideForms },
};

const cache = new Map<PracticeLanguage, Verb[]>();

export function getVerbsForLanguage(lang: PracticeLanguage): Verb[] {
  const cached = cache.get(lang);
  if (cached) return cached;

  const seen = new Set<string>();

  const irrEntries = irregularEntries[lang];
  const irrForms = irregularFormsMap[lang];
  const irregulars: Verb[] = irrEntries
    .filter((e) => {
      if (seen.has(e.infinitive)) return false;
      seen.add(e.infinitive);
      return true;
    })
    .map((e) => ({
      infinitive: e.infinitive,
      translation: e.translation,
      isIrregular: true,
      conjugations: conjugateIrregular(lang, e.infinitive, irrForms[e.infinitive] || {}),
    }));

  const extended: Verb[] = extendedEntries[lang]
    .filter((e) => {
      if (seen.has(e.infinitive)) return false;
      seen.add(e.infinitive);
      return true;
    })
    .map((e) => {
      const irr = irrForms[e.infinitive];
      return {
        infinitive: e.infinitive,
        translation: e.translation,
        isIrregular: !!irr,
        conjugations: irr
          ? conjugateIrregular(lang, e.infinitive, irr)
          : conjugateRegular(lang, e.infinitive),
      };
    });

  const merged = [...irregulars, ...extended];
  cache.set(lang, merged);
  return merged;
}
