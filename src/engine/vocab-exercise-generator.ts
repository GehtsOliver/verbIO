import { VocabItem, VocabExercise, VocabFlashcardExercise, VocabTypeTranslationExercise, VocabChoiceExercise } from '../types/vocab';

let counter = 0;

function makeId(): string {
  return `vocab-${Date.now()}-${counter++}`;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildChoiceOptions(
  item: VocabItem,
  allItems: VocabItem[],
): { options: string[]; correctIndex: number } | null {
  let distractors: string[] = [];

  if (item.distractors && item.distractors.length >= 3) {
    distractors = item.distractors.slice(0, 3);
  } else {
    const others = allItems
      .filter((v) => v.key !== item.key && v.translation && v.translation !== item.translation)
      .map((v) => v.translation);
    const unique = [...new Set(others)];
    if (unique.length < 3) return null;
    distractors = shuffle(unique).slice(0, 3);
  }

  const options = shuffle([item.translation, ...distractors]);
  const correctIndex = options.indexOf(item.translation);
  return { options, correctIndex };
}

export function generateVocabExercises(
  dueItems: VocabItem[],
  count: number = 10,
  allItems?: VocabItem[],
): VocabExercise[] {
  const items = dueItems.slice(0, count);
  const pool = allItems ?? dueItems;
  const exercises: VocabExercise[] = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const mod = i % 10;
    // Distribution: 3 flashcard, 3 choice, 2 type-translation per 10
    const exerciseKind = mod < 3 ? 'flashcard' : mod < 6 ? 'choice' : 'type';

    if (exerciseKind === 'choice') {
      const choice = buildChoiceOptions(item, pool);
      if (choice) {
        exercises.push({
          id: makeId(),
          type: 'vocab_choice',
          word: item.word,
          translation: item.translation,
          contextSentence: item.contextSentence,
          vocabKey: item.key,
          options: choice.options,
          correctIndex: choice.correctIndex,
        } satisfies VocabChoiceExercise);
        continue;
      }
    }

    if (exerciseKind === 'flashcard' || exerciseKind === 'choice') {
      exercises.push({
        id: makeId(),
        type: 'vocab_flashcard',
        word: item.word,
        translation: item.translation,
        contextSentence: item.contextSentence,
        vocabKey: item.key,
      } satisfies VocabFlashcardExercise);
    } else {
      exercises.push({
        id: makeId(),
        type: 'vocab_type_translation',
        word: item.word,
        translation: item.translation,
        contextSentence: item.contextSentence,
        vocabKey: item.key,
        correctAnswer: item.translation,
        explanation: `${item.word} → ${item.translation}`,
      } satisfies VocabTypeTranslationExercise);
    }
  }

  return shuffle(exercises);
}
