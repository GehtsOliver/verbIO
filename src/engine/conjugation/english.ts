import { EnglishTense, VerbConjugation } from '../../types';

export interface EnglishIrregularForms {
  past?: string;
  pp?: string;
  third?: string;
  ing?: string;
  full?: Partial<Record<string, VerbConjugation>>;
}

const VOWELS = 'aeiou';

function isConsonant(ch: string): boolean {
  return ch.length === 1 && /[a-z]/i.test(ch) && !VOWELS.includes(ch.toLowerCase());
}

function isVowel(ch: string): boolean {
  return VOWELS.includes(ch.toLowerCase());
}

function shouldDoubleConsonant(infinitive: string): boolean {
  const w = infinitive.toLowerCase();
  if (w.length < 3) return false;
  const last = w[w.length - 1];
  const secondLast = w[w.length - 2];
  const thirdLast = w[w.length - 3];
  if (last === 'w' || last === 'x' || last === 'y') return false;
  if (!isConsonant(last)) return false;
  if (!isVowel(secondLast)) return false;
  if (isVowel(thirdLast)) return false;
  return true;
}

function pastForm(infinitive: string): string {
  const w = infinitive.toLowerCase();
  if (w.endsWith('e')) return infinitive + 'd';
  if (w.length >= 3 && isConsonant(w[w.length - 2]) && w.endsWith('y')) {
    return infinitive.slice(0, -1) + 'ied';
  }
  if (shouldDoubleConsonant(infinitive)) {
    return infinitive + infinitive[infinitive.length - 1] + 'ed';
  }
  return infinitive + 'ed';
}

function presentParticiple(infinitive: string): string {
  const w = infinitive.toLowerCase();
  if (w.endsWith('ie')) return infinitive.slice(0, -2) + 'ying';
  if (w.endsWith('e') && !w.endsWith('ee')) return infinitive.slice(0, -1) + 'ing';
  if (shouldDoubleConsonant(infinitive)) {
    return infinitive + infinitive[infinitive.length - 1] + 'ing';
  }
  return infinitive + 'ing';
}

function thirdPersonSingular(infinitive: string): string {
  const w = infinitive.toLowerCase();
  if (w.endsWith('s') || w.endsWith('sh') || w.endsWith('ch') || w.endsWith('x') || w.endsWith('z')) {
    return infinitive + 'es';
  }
  if (w.length >= 2 && isConsonant(w[w.length - 2]) && w.endsWith('y')) {
    return infinitive.slice(0, -1) + 'ies';
  }
  return infinitive + 's';
}

export function conjugateEnglishRegular(
  infinitive: string,
  irr?: EnglishIrregularForms
): Partial<Record<EnglishTense, VerbConjugation>> {
  if (irr?.full) return irr.full as Partial<Record<EnglishTense, VerbConjugation>>;

  const past = irr?.past ?? pastForm(infinitive);
  const pp = irr?.pp ?? past;
  const ing = irr?.ing ?? presentParticiple(infinitive);
  const third = irr?.third ?? thirdPersonSingular(infinitive);

  const pronouns = ['I', 'you', 'he/she', 'we', 'they'];

  function makeConjugation(forms: string[]): VerbConjugation {
    const result: VerbConjugation = {};
    pronouns.forEach((p, i) => {
      result[p] = forms[i];
    });
    return result;
  }

  function allSame(form: string): VerbConjugation {
    return makeConjugation([form, form, form, form, form]);
  }

  return {
    present_simple_en: makeConjugation([infinitive, infinitive, third, infinitive, infinitive]),

    present_continuous_en: makeConjugation([
      `am ${ing}`,
      `are ${ing}`,
      `is ${ing}`,
      `are ${ing}`,
      `are ${ing}`,
    ]),

    past_simple_en: allSame(past),

    past_continuous_en: makeConjugation([
      `was ${ing}`,
      `were ${ing}`,
      `was ${ing}`,
      `were ${ing}`,
      `were ${ing}`,
    ]),

    present_perfect_en: makeConjugation([
      `have ${pp}`,
      `have ${pp}`,
      `has ${pp}`,
      `have ${pp}`,
      `have ${pp}`,
    ]),

    present_perfect_continuous_en: makeConjugation([
      `have been ${ing}`,
      `have been ${ing}`,
      `has been ${ing}`,
      `have been ${ing}`,
      `have been ${ing}`,
    ]),

    past_perfect_en: allSame(`had ${pp}`),

    past_perfect_continuous_en: allSame(`had been ${ing}`),

    future_will: allSame(`will ${infinitive}`),

    future_continuous_en: allSame(`will be ${ing}`),

    future_going_to: makeConjugation([
      `am going to ${infinitive}`,
      `are going to ${infinitive}`,
      `is going to ${infinitive}`,
      `are going to ${infinitive}`,
      `are going to ${infinitive}`,
    ]),

    future_perfect_en: allSame(`will have ${pp}`),

    conditional_en: allSame(`would ${infinitive}`),

    conditional_perfect_en: allSame(`would have ${pp}`),

    imperative_en: { you: infinitive },
  };
}
