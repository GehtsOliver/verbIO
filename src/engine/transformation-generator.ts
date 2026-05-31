import { TransformationExercise, PracticeLanguage, UILanguage, Tense } from '../types';
import { getTransformations, getTransformationsByTense, TransformationItem } from '../data/transformations';
import { generateTemplateTransformations } from './transformation-template-engine';
import { shuffle } from '../utils/shuffle';

let transformCounter = 0;
function nextId(): string {
  return `tf-${Date.now()}-${transformCounter++}`;
}

function itemToExercise(item: TransformationItem, uiLang: UILanguage): TransformationExercise {
  return {
    id: nextId(),
    type: 'transformation',
    tense: item.tense,
    verb: item.verb,
    correctAnswer: item.targetSentence,
    explanation: item.explanation[uiLang] || item.explanation.en,
    sourceSentence: item.sourceSentence,
    instruction: item.instruction[uiLang] || item.instruction.en,
    alternativeAnswers: item.alternativeAnswers,
  };
}

export function generateTransformationExercises(
  lang: PracticeLanguage,
  uiLang: UILanguage,
  count: number,
  tenses?: Tense[]
): TransformationExercise[] {
  const staticItems = tenses && tenses.length > 0
    ? getTransformationsByTense(lang, tenses)
    : getTransformations(lang);

  const staticExercises = shuffle([...staticItems])
    .slice(0, count)
    .map((item) => itemToExercise(item, uiLang));

  const remaining = count - staticExercises.length;
  const templateExercises = remaining > 0
    ? generateTemplateTransformations(lang, uiLang, remaining, tenses)
    : [];

  return shuffle([...staticExercises, ...templateExercises]);
}
