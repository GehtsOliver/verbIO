import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';
import { articlesEnTemplates } from './articles-en';
import { presentTensesTemplates } from './present-tenses';
import { goingToWillTemplates } from './going-to-will';
import { countableUncountableTemplates } from './countable-uncountable';
import { comparativesTemplates } from './comparatives';

const templateMap = new Map<string, GrammarTemplateSet>([
  [articlesEnTemplates.topicType, articlesEnTemplates],
  [presentTensesTemplates.topicType, presentTensesTemplates],
  [goingToWillTemplates.topicType, goingToWillTemplates],
  [countableUncountableTemplates.topicType, countableUncountableTemplates],
  [comparativesTemplates.topicType, comparativesTemplates],
]);

export function getGrammarTemplateSet(topicType: string): GrammarTemplateSet | undefined {
  return templateMap.get(topicType);
}
