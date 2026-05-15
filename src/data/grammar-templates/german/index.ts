import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';
import { artikelTemplates } from './artikel';
import { seinHabenTemplates } from './sein-haben';
import { nichtKeinTemplates } from './nicht-kein';
import { dativAkkusativTemplates } from './dativ-akkusativ';
import { praeteritumPerfektTemplates } from './praeteritum-perfekt';

const templateMap = new Map<string, GrammarTemplateSet>([
  [artikelTemplates.topicType, artikelTemplates],
  [seinHabenTemplates.topicType, seinHabenTemplates],
  [nichtKeinTemplates.topicType, nichtKeinTemplates],
  [dativAkkusativTemplates.topicType, dativAkkusativTemplates],
  [praeteritumPerfektTemplates.topicType, praeteritumPerfektTemplates],
]);

export function getGrammarTemplateSet(topicType: string): GrammarTemplateSet | undefined {
  return templateMap.get(topicType);
}
