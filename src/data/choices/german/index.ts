import { ChoiceExerciseSet } from '../../../types';
import { seinHabenSets } from './sein-haben';
import { artikelSets } from './artikel';
import { dativAkkusativSets } from './dativ-akkusativ';
import { trennbareVerbenSets } from './trennbare-verben';
import { praeteritumPerfektSets } from './praeteritum-perfekt';
import { konjunktivTriggersSets } from './konjunktiv-triggers';
import { relativsaetzeSets } from './relativsaetze';
import { passivSets } from './passiv';
import { praepositionenSets } from './praepositionen';
import { indirekteRedeSets } from './indirekte-rede';
import { nominalisierungSets } from './nominalisierung';
import { konjunktionenSets } from './konjunktionen';
import { nichtKeinSets } from './nicht-kein';
import { adjektivdeklinationSets } from './adjektivdeklination';

const allSets: ChoiceExerciseSet[] = [
  ...seinHabenSets,
  ...artikelSets,
  ...dativAkkusativSets,
  ...trennbareVerbenSets,
  ...praeteritumPerfektSets,
  ...konjunktivTriggersSets,
  ...relativsaetzeSets,
  ...passivSets,
  ...praepositionenSets,
  ...indirekteRedeSets,
  ...nominalisierungSets,
  ...konjunktionenSets,
  ...nichtKeinSets,
  ...adjektivdeklinationSets,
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
