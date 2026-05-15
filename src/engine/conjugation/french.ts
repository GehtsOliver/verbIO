import { FrenchTense, VerbConjugation } from '../../types';

type VerbGroup = 'er' | 'ir' | 're';

export interface FrenchIrregularForms {
  pres?: [string, string, string, string, string, string];
  fut?: string;
  pp?: string;
  psStem?: string;
  psType?: 'i' | 'u' | 'in';
  subj?: [string, string, string, string, string, string];
  impStem?: string;
  imp?: [string, string, string];
  auxEtre?: boolean;
  full?: Partial<Record<string, VerbConjugation>>;
}

const PRONOUNS = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];
const IMPERATIVE_PRONOUNS = ['tu', 'nous', 'vous'];

const SIMPLE_ENDINGS: Record<VerbGroup, Record<string, string[]>> = {
  er: {
    present: ['e', 'es', 'e', 'ons', 'ez', 'ent'],
    imparfait: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'],
    passe_simple: ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'],
    subjonctif_present: ['e', 'es', 'e', 'ions', 'iez', 'ent'],
    subjonctif_imparfait: ['asse', 'asses', 'ât', 'assions', 'assiez', 'assent'],
    imperatif: ['e', 'ons', 'ez'],
  },
  ir: {
    present: ['is', 'is', 'it', 'issons', 'issez', 'issent'],
    imparfait: ['issais', 'issais', 'issait', 'issions', 'issiez', 'issaient'],
    passe_simple: ['is', 'is', 'it', 'îmes', 'îtes', 'irent'],
    subjonctif_present: ['isse', 'isses', 'isse', 'issions', 'issiez', 'issent'],
    subjonctif_imparfait: ['isse', 'isses', 'ît', 'issions', 'issiez', 'issent'],
    imperatif: ['is', 'issons', 'issez'],
  },
  re: {
    present: ['s', 's', '', 'ons', 'ez', 'ent'],
    imparfait: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'],
    passe_simple: ['is', 'is', 'it', 'îmes', 'îtes', 'irent'],
    subjonctif_present: ['e', 'es', 'e', 'ions', 'iez', 'ent'],
    subjonctif_imparfait: ['isse', 'isses', 'ît', 'issions', 'issiez', 'issent'],
    imperatif: ['s', 'ons', 'ez'],
  },
};

const FUTUR_ENDINGS = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];
const CONDITIONNEL_ENDINGS = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
const IMPARFAIT_ENDINGS = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];

const PS_ENDINGS: Record<string, string[]> = {
  i: ['is', 'is', 'it', 'îmes', 'îtes', 'irent'],
  u: ['us', 'us', 'ut', 'ûmes', 'ûtes', 'urent'],
  in: ['ins', 'ins', 'int', 'înmes', 'întes', 'inrent'],
};

const SUBJ_IMP_FROM_PS: Record<string, string[]> = {
  i: ['isse', 'isses', 'ît', 'issions', 'issiez', 'issent'],
  u: ['usse', 'usses', 'ût', 'ussions', 'ussiez', 'ussent'],
  in: ['insse', 'insses', 'înt', 'inssions', 'inssiez', 'inssent'],
};

const AVOIR_PRESENT = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
const AVOIR_IMPARFAIT = ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'];
const AVOIR_FUTUR = ['aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront'];
const AVOIR_CONDITIONNEL = ['aurais', 'aurais', 'aurait', 'aurions', 'auriez', 'auraient'];
const AVOIR_SUBJ_PRESENT = ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'];
const AVOIR_SUBJ_IMPARFAIT = ['eusse', 'eusses', 'eût', 'eussions', 'eussiez', 'eussent'];

const ETRE_PRESENT = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];
const ETRE_IMPARFAIT = ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'];
const ETRE_FUTUR = ['serai', 'seras', 'sera', 'serons', 'serez', 'seront'];
const ETRE_CONDITIONNEL = ['serais', 'serais', 'serait', 'serions', 'seriez', 'seraient'];
const ETRE_SUBJ_PRESENT = ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'];
const ETRE_SUBJ_IMPARFAIT = ['fusse', 'fusses', 'fût', 'fussions', 'fussiez', 'fussent'];

const ALLER_PRESENT = ['vais', 'vas', 'va', 'allons', 'allez', 'vont'];

function getGroup(infinitive: string): VerbGroup | null {
  if (infinitive.endsWith('er')) return 'er';
  if (infinitive.endsWith('ir')) return 'ir';
  if (infinitive.endsWith('re')) return 're';
  return null;
}

function buildConjugation(pronouns: string[], forms: string[]): VerbConjugation {
  const result: VerbConjugation = {};
  for (let i = 0; i < pronouns.length; i++) {
    result[pronouns[i]] = forms[i];
  }
  return result;
}

function buildCompound(auxForms: string[], participle: string): VerbConjugation {
  const forms = auxForms.map((f) => `${f} ${participle}`);
  return buildConjugation(PRONOUNS, forms);
}

export function conjugateFrenchRegular(
  infinitive: string,
  irr?: FrenchIrregularForms
): Partial<Record<FrenchTense, VerbConjugation>> {
  if (irr?.full) return irr.full as Partial<Record<FrenchTense, VerbConjugation>>;

  const group = getGroup(infinitive);
  if (!group) return {};

  const stem = infinitive.slice(0, -2);
  const endings = SIMPLE_ENDINGS[group];

  // === PRESENT ===
  const presForms = irr?.pres
    ? [...irr.pres]
    : endings.present.map((e) => stem + e);

  // === IMPARFAIT ===
  let impStem: string;
  if (irr?.impStem) {
    impStem = irr.impStem;
  } else if (irr?.pres) {
    const nousForm = irr.pres[3];
    impStem = nousForm.endsWith('ons') ? nousForm.slice(0, -3) : nousForm;
  } else {
    impStem = stem + (group === 'ir' ? 'iss' : '');
  }
  const impForms = IMPARFAIT_ENDINGS.map((e) => impStem + e);

  // === PASSÉ SIMPLE ===
  let psForms: string[];
  if (irr?.psStem && irr?.psType) {
    psForms = PS_ENDINGS[irr.psType].map((e) => irr.psStem! + e);
  } else {
    psForms = endings.passe_simple.map((e) => stem + e);
  }

  // === FUTUR / CONDITIONNEL ===
  const futStem = irr?.fut || (group === 're' ? infinitive.slice(0, -1) : infinitive);
  const futForms = FUTUR_ENDINGS.map((e) => futStem + e);
  const condForms = CONDITIONNEL_ENDINGS.map((e) => futStem + e);

  // === SUBJONCTIF PRESENT ===
  let subjForms: string[];
  if (irr?.subj) {
    subjForms = [...irr.subj];
  } else if (irr?.pres) {
    const ilsStem = irr.pres[5].endsWith('ent')
      ? irr.pres[5].slice(0, -3)
      : irr.pres[5];
    const nousStem = irr.pres[3].endsWith('ons')
      ? irr.pres[3].slice(0, -3)
      : irr.pres[3];
    subjForms = [
      ilsStem + 'e', ilsStem + 'es', ilsStem + 'e',
      nousStem + 'ions', nousStem + 'iez',
      ilsStem + 'ent',
    ];
  } else {
    subjForms = endings.subjonctif_present.map((e) => stem + e);
  }

  // === SUBJONCTIF IMPARFAIT ===
  let subjImpForms: string[];
  if (irr?.psStem && irr?.psType) {
    subjImpForms = SUBJ_IMP_FROM_PS[irr.psType].map((e) => irr.psStem! + e);
  } else {
    subjImpForms = endings.subjonctif_imparfait.map((e) => stem + e);
  }

  // === IMPERATIF ===
  const impAffForms = irr?.imp
    ? [...irr.imp]
    : [presForms[0], presForms[3], presForms[4]];

  // === PAST PARTICIPLE ===
  let participle: string;
  if (irr?.pp) {
    participle = irr.pp;
  } else if (group === 'er') {
    participle = stem + 'é';
  } else if (group === 'ir') {
    participle = stem + 'i';
  } else {
    participle = stem + 'u';
  }

  // === COMPOUND TENSES ===
  const useEtre = irr?.auxEtre === true;
  const auxPres = useEtre ? ETRE_PRESENT : AVOIR_PRESENT;
  const auxImp = useEtre ? ETRE_IMPARFAIT : AVOIR_IMPARFAIT;
  const auxFut = useEtre ? ETRE_FUTUR : AVOIR_FUTUR;
  const auxCond = useEtre ? ETRE_CONDITIONNEL : AVOIR_CONDITIONNEL;
  const auxSubj = useEtre ? ETRE_SUBJ_PRESENT : AVOIR_SUBJ_PRESENT;
  const auxSubjImp = useEtre ? ETRE_SUBJ_IMPARFAIT : AVOIR_SUBJ_IMPARFAIT;

  const result: Partial<Record<FrenchTense, VerbConjugation>> = {
    present: buildConjugation(PRONOUNS, presForms),
    imparfait: buildConjugation(PRONOUNS, impForms),
    passe_simple: buildConjugation(PRONOUNS, psForms),
    futur_simple: buildConjugation(PRONOUNS, futForms),
    conditionnel_present: buildConjugation(PRONOUNS, condForms),
    subjonctif_present: buildConjugation(PRONOUNS, subjForms),
    subjonctif_imparfait: buildConjugation(PRONOUNS, subjImpForms),
    imperatif: buildConjugation(IMPERATIVE_PRONOUNS, impAffForms),
    passe_compose: buildCompound(auxPres, participle),
    plus_que_parfait: buildCompound(auxImp, participle),
    futur_anterieur: buildCompound(auxFut, participle),
    conditionnel_passe: buildCompound(auxCond, participle),
    subjonctif_passe: buildCompound(auxSubj, participle),
    subjonctif_plus_que_parfait: buildCompound(auxSubjImp, participle),
  };

  result.futur_proche = buildConjugation(
    PRONOUNS,
    ALLER_PRESENT.map((f) => `${f} ${infinitive}`),
  );

  return result;
}
