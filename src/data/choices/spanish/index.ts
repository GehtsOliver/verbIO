import { ChoiceExerciseSet } from '../../../types';
import { serEstarSets } from './ser-estar';
import { porParaSets } from './por-para';
import { articulosSets } from './articulos';
import { pronombresSets } from './pronombres';
import { comparacionesSets } from './comparaciones';
import { subjuntivoTriggersSets } from './subjuntivo-triggers';
import { gerundioInfinitivoSets } from './gerundio-infinitivo';
import { preposicionesSets } from './preposiciones';
import { indefinidoImperfectoSets } from './indefinido-imperfecto';
import { subjuntivoIndicativoSets } from './subjuntivo-indicativo';
import { perifrasisSets } from './perifrasis';
import { usosDeSeSets } from './usos-de-se';
import { condicionalesMixtasSets } from './condicionales-mixtas';
import { estiloIndirectoSets } from './estilo-indirecto';
import { registroSets } from './registro';
import { gustarVerbosSets } from './gustar-verbos';
import { conectoresSets } from './conectores';
import { pasivaSets } from './pasiva';
import { relativosSets } from './relativos';
import { modalesSets } from './modales';
import { cohortativoSets } from './cohortativo';
import { hayExistencialSets } from './hay-existencial';
import { haceTiempoSets } from './hace-tiempo';
import { llevarDesdeSets } from './llevar-desde';
import { cambiosEstadoSets } from './cambios-estado';
import { causativoSets } from './causativo';
import { participioConcordanciaSets } from './participio-concordancia';

export {
  serEstarSets,
  porParaSets,
  articulosSets,
  pronombresSets,
  comparacionesSets,
  subjuntivoTriggersSets,
  gerundioInfinitivoSets,
  preposicionesSets,
  indefinidoImperfectoSets,
  subjuntivoIndicativoSets,
  perifrasisSets,
  usosDeSeSets,
  condicionalesMixtasSets,
  estiloIndirectoSets,
  registroSets,
  gustarVerbosSets,
  conectoresSets,
  pasivaSets,
  relativosSets,
  modalesSets,
  cohortativoSets,
  hayExistencialSets,
  haceTiempoSets,
  llevarDesdeSets,
  cambiosEstadoSets,
  causativoSets,
  participioConcordanciaSets,
};

const allSets: ChoiceExerciseSet[] = [
  ...serEstarSets,
  ...porParaSets,
  ...articulosSets,
  ...pronombresSets,
  ...comparacionesSets,
  ...subjuntivoTriggersSets,
  ...gerundioInfinitivoSets,
  ...preposicionesSets,
  ...indefinidoImperfectoSets,
  ...subjuntivoIndicativoSets,
  ...perifrasisSets,
  ...usosDeSeSets,
  ...condicionalesMixtasSets,
  ...estiloIndirectoSets,
  ...registroSets,
  ...gustarVerbosSets,
  ...conectoresSets,
  ...pasivaSets,
  ...relativosSets,
  ...modalesSets,
  ...cohortativoSets,
  ...hayExistencialSets,
  ...haceTiempoSets,
  ...llevarDesdeSets,
  ...cambiosEstadoSets,
  ...causativoSets,
  ...participioConcordanciaSets,
];

const choiceExerciseMap = new Map<string, ChoiceExerciseSet>(
  allSets.map((set) => [set.id, set])
);

export function getChoiceExerciseSet(id: string): ChoiceExerciseSet | undefined {
  return choiceExerciseMap.get(id);
}

export function getAllChoiceExerciseSets(): ChoiceExerciseSet[] {
  return allSets;
}
