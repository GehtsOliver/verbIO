import { GrammarTemplateSet } from '../../../engine/grammar-template-engine';
import { serEstarTemplates } from './ser-estar';
import { porParaTemplates } from './por-para';
import { articulosTemplates } from './articulos';
import { indefinidoImperfectoTemplates } from './indefinido-imperfecto';
import { gustarVerbosTemplates } from './gustar-verbos';

const templateMap = new Map<string, GrammarTemplateSet>([
  [serEstarTemplates.topicType, serEstarTemplates],
  [porParaTemplates.topicType, porParaTemplates],
  [articulosTemplates.topicType, articulosTemplates],
  [indefinidoImperfectoTemplates.topicType, indefinidoImperfectoTemplates],
  [gustarVerbosTemplates.topicType, gustarVerbosTemplates],
]);

export function getGrammarTemplateSet(topicType: string): GrammarTemplateSet | undefined {
  return templateMap.get(topicType);
}
