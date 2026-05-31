import {
  Exercise,
  LessonDefinition,
  PracticeLanguage,
  UILanguage,
  ChoiceExercise,
  FillBlankExercise,
  ChoiceExerciseSet,
  ChoiceExerciseItem,
  LLMExerciseItem,
} from '../types';
import { generateExercises } from './exercise-generator';
import { generateTransformationExercises } from './transformation-generator';
import { generateFromTemplates, GrammarTemplateSet } from './grammar-template-engine';
import { getChoiceExerciseSet as getSpanishChoiceSet } from '../data/choices/spanish';
import { useLLMExerciseCache } from '../stores/llm-exercise-cache';
import { useSeenExercisesStore } from '../stores/seen-exercises-store';
import { shuffle } from '../utils/shuffle';

let choiceCounter = 0;
function nextChoiceId(): string {
  return `choice-${Date.now()}-${choiceCounter++}`;
}

function getChoiceSet(lang: PracticeLanguage, id: string): ChoiceExerciseSet | undefined {
  switch (lang) {
    case 'es':
      return getSpanishChoiceSet(id);
    case 'fr': {
      try {
        const mod = require('../data/choices/french');
        return mod.getChoiceExerciseSet(id);
      } catch { return undefined; }
    }
    case 'de': {
      try {
        const mod = require('../data/choices/german');
        return mod.getChoiceExerciseSet(id);
      } catch { return undefined; }
    }
    case 'en': {
      try {
        const mod = require('../data/choices/english');
        return mod.getChoiceExerciseSet(id);
      } catch { return undefined; }
    }
    default:
      return undefined;
  }
}

function getTemplateSet(lang: PracticeLanguage, topicType: string): GrammarTemplateSet | undefined {
  if (lang === 'de') {
    try {
      const mod = require('../data/grammar-templates/german');
      return mod.getGrammarTemplateSet(topicType);
    } catch { return undefined; }
  }
  if (lang === 'es') {
    try {
      const mod = require('../data/grammar-templates/spanish');
      return mod.getGrammarTemplateSet(topicType);
    } catch { return undefined; }
  }
  if (lang === 'fr') {
    try {
      const mod = require('../data/grammar-templates/french');
      return mod.getGrammarTemplateSet(topicType);
    } catch { return undefined; }
  }
  if (lang === 'en') {
    try {
      const mod = require('../data/grammar-templates/english');
      return mod.getGrammarTemplateSet(topicType);
    } catch { return undefined; }
  }
  return undefined;
}

function choiceItemToExercise(item: ChoiceExerciseItem, uiLang: UILanguage): ChoiceExercise {
  const options = [...item.options];
  const correctOption = options[item.correctIndex];
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return {
    id: item.id || nextChoiceId(),
    type: 'choice' as const,
    verb: '',
    correctAnswer: correctOption,
    explanation: item.explanation[uiLang] || item.explanation.en,
    sentence: item.sentence,
    options,
    correctIndex: options.indexOf(correctOption),
  };
}

function llmItemToExercise(item: LLMExerciseItem, uiLang: UILanguage): Exercise {
  if (item.itemType === 'fill_blank') {
    return {
      id: item.id || nextChoiceId(),
      type: 'fill_blank' as const,
      verb: '',
      correctAnswer: item.correctAnswer,
      explanation: item.explanation[uiLang] || item.explanation.en,
      sentence: item.sentence,
      inputMode: 'free_text' as const,
    };
  }
  return choiceItemToExercise(item as ChoiceExerciseItem, uiLang);
}

function generateChoiceExercises(
  lang: PracticeLanguage,
  topicType: string,
  choiceDataId: string,
  count: number,
  uiLang: UILanguage
): Exercise[] {
  const templateSet = getTemplateSet(lang, topicType);
  if (templateSet) {
    return generateFromTemplates(templateSet, count).map((i) => choiceItemToExercise(i, uiLang));
  }

  const set = getChoiceSet(lang, choiceDataId);
  const allStaticItems = set ? [...set.items] : [];
  const seenStore = useSeenExercisesStore.getState();
  const exhausted = allStaticItems.length > 0 && seenStore.isExhausted(lang, topicType, allStaticItems.length);

  if (exhausted) {
    const seenPick = seenStore.pickRandomSeen(lang, topicType, allStaticItems, 1);
    const seenExercises = seenPick.map((i) => choiceItemToExercise(i, uiLang));

    const llmCount = count - seenExercises.length;
    const cache = useLLMExerciseCache.getState();
    const cachedLLM = cache.consumeItems(lang, topicType, llmCount);
    const llmExercises = cachedLLM.map((i) => llmItemToExercise(i, uiLang));

    const result = [...seenExercises, ...llmExercises];

    if (result.length < count) {
      const extraStatic = shuffle([...allStaticItems]).slice(0, count - result.length);
      result.push(...extraStatic.map((i) => choiceItemToExercise(i, uiLang)));
    }

    cache.fetchBatch(lang, topicType, cachedLLM.map((i) => i.sentence));
    return shuffle(result);
  }

  const unseenItems = seenStore.filterUnseen(lang, topicType, allStaticItems);
  const staticItems = shuffle([...unseenItems]);

  const cache = useLLMExerciseCache.getState();
  const cachedLLM = cache.consumeItems(lang, topicType, count);

  if (cachedLLM.length >= count) {
    cache.fetchBatch(lang, topicType, cachedLLM.map((i) => i.sentence));
    return cachedLLM.slice(0, count).map((i) => llmItemToExercise(i, uiLang));
  }

  const result: Exercise[] = cachedLLM.map((i) => llmItemToExercise(i, uiLang));
  const remaining = count - result.length;
  const staticFill = staticItems.slice(0, remaining);
  result.push(...staticFill.map((i) => choiceItemToExercise(i, uiLang)));

  cache.fetchBatch(lang, topicType, [...cachedLLM, ...staticFill].map((i) => i.sentence));

  return result;
}

export function generateLessonExercises(
  lesson: LessonDefinition,
  practiceLang: PracticeLanguage,
  uiLang: UILanguage,
  exerciseCount?: number,
  repeatVerbs?: string[],
  pronounFilter?: string[],
): Exercise[] {
  const count = exerciseCount ?? lesson.exerciseCount;
  const exercises: Exercise[] = [];

  if (lesson.topicType === 'conjugation' && lesson.tenses && lesson.tenses.length > 0) {
    const transformCount = Math.max(1, Math.floor(count * 0.2));
    const conjugationCount = count - transformCount;
    const conjugationExercises = generateExercises(
      practiceLang,
      uiLang,
      lesson.tenses,
      conjugationCount,
      lesson.verbFilter,
      repeatVerbs,
      pronounFilter,
    );
    exercises.push(...conjugationExercises);
    const transformations = generateTransformationExercises(practiceLang, uiLang, transformCount, lesson.tenses);
    exercises.push(...transformations);
  } else if (lesson.choiceDataId) {
    const choiceExercises = generateChoiceExercises(
      practiceLang,
      lesson.topicType,
      lesson.choiceDataId,
      count,
      uiLang
    );
    exercises.push(...choiceExercises);
  }

  if (exercises.length === 0 && lesson.exerciseTypes.length > 0) {
    if (lesson.tenses && lesson.tenses.length > 0) {
      const fallback = generateExercises(
        practiceLang,
        uiLang,
        lesson.tenses,
        count,
        lesson.verbFilter,
        repeatVerbs,
        pronounFilter,
      );
      exercises.push(...fallback);
    }
  }

  return shuffle(exercises);
}
