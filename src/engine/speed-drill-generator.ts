import { SpeedDrillChallenge, Tense, PracticeLanguage, UILanguage, Verb } from '../types';
import { getVerbsForLanguage } from '../data/verbs';
import { tensesByLanguage } from '../data/tenses';
import { shuffle } from '../utils/shuffle';

let counter = 0;
function nextId(): string {
  return `sd-${Date.now()}-${counter++}`;
}

export function generateSpeedDrillChallenges(
  practiceLang: PracticeLanguage,
  uiLang: UILanguage,
  selectedTenses: Tense[],
  count: number = 50,
  pronounFilter?: string[],
): SpeedDrillChallenge[] {
  const verbs = getVerbsForLanguage(practiceLang);
  const tenseDefinitions = tensesByLanguage[practiceLang];
  const challenges: SpeedDrillChallenge[] = [];
  const maxAttempts = count * 10;
  let attempts = 0;

  while (challenges.length < count && attempts < maxAttempts) {
    attempts++;
    const tense = selectedTenses[Math.floor(Math.random() * selectedTenses.length)];
    const verb = verbs[Math.floor(Math.random() * verbs.length)];
    const conjugation = verb.conjugations[tense];
    if (!conjugation) continue;

    const allPronouns = Object.keys(conjugation);
    const pronouns = pronounFilter && pronounFilter.length > 0
      ? allPronouns.filter((p) => pronounFilter.includes(p))
      : allPronouns;
    if (pronouns.length === 0) continue;
    const pronoun = pronouns[Math.floor(Math.random() * pronouns.length)];
    const form = conjugation[pronoun];
    if (!form) continue;

    const tenseDef = tenseDefinitions.find((t) => t.id === tense);
    const tenseName = tenseDef?.label[uiLang] || tense;

    challenges.push({
      id: nextId(),
      tense,
      verb: verb.infinitive,
      infinitive: verb.infinitive,
      pronoun,
      correctAnswer: form,
      tenseName,
    });
  }

  return shuffle(challenges);
}
