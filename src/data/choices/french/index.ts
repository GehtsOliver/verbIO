import { ChoiceExerciseSet } from '../../../types';
import { etreAvoirSets } from './etre-avoir';
import { articlesSets } from './articles';
import { passeComposeImparfaitSets } from './passe-compose-imparfait';
import { pronomsCodCoiSets } from './pronoms-cod-coi';
import { pronomsYEnSets } from './pronoms-y-en';
import { comparaisonsSets } from './comparaisons';
import { subjonctifDeclencheursSets } from './subjonctif-declencheurs';
import { prepositionsSets } from './prepositions';
import { subjonctifIndicatifSets } from './subjonctif-indicatif';
import { gerondifInfinitifSets } from './gerondif-infinitif';
import { concordanceTempsSets } from './concordance-temps';
import { discoursIndirectSets } from './discours-indirect';
import { registreFormelSets } from './registre-formel';
import { partitifsSets } from './partitifs';
import { pronomsRelatifsSets } from './pronoms-relatifs';
import { passifSets } from './passif';
import { conditionnelsSets } from './conditionnels';
import { modauxSets } from './modaux';
import { connecteursSets } from './connecteurs';
import { ilYaSets } from './il-y-a';
import { negationSets } from './negation';
import { depuisSets } from './depuis';
import { manquerSets } from './manquer';
import { imperatifNousSets } from './imperatif-nous';
import { causatifSets } from './causatif';
import { accordParticipeSets } from './accord-participe';

const allSets: ChoiceExerciseSet[] = [
  ...etreAvoirSets,
  ...articlesSets,
  ...passeComposeImparfaitSets,
  ...pronomsCodCoiSets,
  ...pronomsYEnSets,
  ...comparaisonsSets,
  ...subjonctifDeclencheursSets,
  ...prepositionsSets,
  ...subjonctifIndicatifSets,
  ...gerondifInfinitifSets,
  ...concordanceTempsSets,
  ...discoursIndirectSets,
  ...registreFormelSets,
  ...partitifsSets,
  ...pronomsRelatifsSets,
  ...passifSets,
  ...conditionnelsSets,
  ...modauxSets,
  ...connecteursSets,
  ...ilYaSets,
  ...negationSets,
  ...depuisSets,
  ...manquerSets,
  ...imperatifNousSets,
  ...causatifSets,
  ...accordParticipeSets,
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
