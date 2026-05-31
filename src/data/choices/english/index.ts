import { ChoiceExerciseSet } from '../../../types';
import { articlesEnSets } from './articles-en';
import { presentTensesSets } from './present-tenses';
import { pastTensesSets } from './past-tenses';
import { presentPerfectSets } from './present-perfect';
import { countableUncountableSets } from './countable-uncountable';
import { comparativesSets } from './comparatives';
import { prepositionsEnSets } from './prepositions-en';
import { goingToWillSets } from './going-to-will';
import { conditionalsSets } from './conditionals';
import { modalVerbsSets } from './modal-verbs';
import { passiveEnSets } from './passive-en';
import { relativeClausesSets } from './relative-clauses';
import { gerundInfinitiveSets } from './gerund-infinitive-en';
import { reportedSpeechSets } from './reported-speech-en';
import { phrasalVerbsSets } from './phrasal-verbs';
import { wordOrderSets } from './word-order';
import { formalRegisterEnSets } from './formal-register-en';
import { usedToSets } from './used-to';
import { causativeSets } from './causative';
import { connectorsSets } from './connectors';
import { thereIsSets } from './there-is';
import { agoForSinceSets } from './ago-for-since';
import { presentPerfectDurationSets } from './present-perfect-duration';

export {
  articlesEnSets,
  presentTensesSets,
  pastTensesSets,
  presentPerfectSets,
  countableUncountableSets,
  comparativesSets,
  prepositionsEnSets,
  goingToWillSets,
  conditionalsSets,
  modalVerbsSets,
  passiveEnSets,
  relativeClausesSets,
  gerundInfinitiveSets,
  reportedSpeechSets,
  phrasalVerbsSets,
  wordOrderSets,
  formalRegisterEnSets,
  usedToSets,
  causativeSets,
  connectorsSets,
  thereIsSets,
  agoForSinceSets,
  presentPerfectDurationSets,
};

const allSets: ChoiceExerciseSet[] = [
  ...articlesEnSets,
  ...presentTensesSets,
  ...pastTensesSets,
  ...presentPerfectSets,
  ...countableUncountableSets,
  ...comparativesSets,
  ...prepositionsEnSets,
  ...goingToWillSets,
  ...conditionalsSets,
  ...modalVerbsSets,
  ...passiveEnSets,
  ...relativeClausesSets,
  ...gerundInfinitiveSets,
  ...reportedSpeechSets,
  ...phrasalVerbsSets,
  ...wordOrderSets,
  ...formalRegisterEnSets,
  ...usedToSets,
  ...causativeSets,
  ...connectorsSets,
  ...thereIsSets,
  ...agoForSinceSets,
  ...presentPerfectDurationSets,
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
