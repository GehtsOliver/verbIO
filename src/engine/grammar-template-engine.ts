import { ChoiceExerciseItem } from '../types';
import { UILanguage } from '../types';

export interface GrammarTemplate {
  sentenceTemplate: string;
  options: string[];
  getCorrectIndex: (word: WordEntry) => number;
  getExplanation: (word: WordEntry) => Record<UILanguage, string>;
}

export interface WordEntry {
  word: string;
  meta: Record<string, string>;
}

export interface GrammarTemplateSet {
  topicType: string;
  templates: GrammarTemplate[];
  words: WordEntry[];
}

let templateCounter = 0;
function nextTemplateId(): string {
  return `tpl-${Date.now()}-${templateCounter++}`;
}

function fillTemplate(template: string, word: WordEntry): string {
  let result = template;
  result = result.replace('{word}', word.word);
  for (const [key, value] of Object.entries(word.meta)) {
    result = result.replace(`{${key}}`, value);
  }
  return result;
}

export function generateFromTemplates(
  templateSet: GrammarTemplateSet,
  count: number
): ChoiceExerciseItem[] {
  const items: ChoiceExerciseItem[] = [];
  const combinations: [GrammarTemplate, WordEntry][] = [];

  for (const template of templateSet.templates) {
    for (const word of templateSet.words) {
      combinations.push([template, word]);
    }
  }

  for (let i = combinations.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [combinations[i], combinations[j]] = [combinations[j], combinations[i]];
  }

  const selected = combinations.slice(0, count);

  for (const [template, word] of selected) {
    const options = [...template.options];
    const correctIdx = template.getCorrectIndex(word);
    const correctOption = options[correctIdx];
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    items.push({
      id: nextTemplateId(),
      sentence: fillTemplate(template.sentenceTemplate, word),
      options,
      correctIndex: options.indexOf(correctOption),
      explanation: template.getExplanation(word),
    });
  }

  return items;
}
