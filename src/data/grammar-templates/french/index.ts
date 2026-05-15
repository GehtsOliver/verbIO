import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';
import { etreAvoirTemplates } from './etre-avoir';
import { articlesFrTemplates } from './articles-fr';
import { passeComposeImparfaitTemplates } from './passe-compose-imparfait';
import { partitifTemplates } from './partitifs';
import { pronomsYEnTemplates } from './pronoms-y-en';

const templateMap = new Map<string, GrammarTemplateSet>([
  [etreAvoirTemplates.topicType, etreAvoirTemplates],
  [articlesFrTemplates.topicType, articlesFrTemplates],
  [passeComposeImparfaitTemplates.topicType, passeComposeImparfaitTemplates],
  [partitifTemplates.topicType, partitifTemplates],
  [pronomsYEnTemplates.topicType, pronomsYEnTemplates],
]);

export function getGrammarTemplateSet(topicType: string): GrammarTemplateSet | undefined {
  return templateMap.get(topicType);
}
