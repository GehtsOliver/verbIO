import { SpanishTense, VerbConjugation } from '../../types';

type VerbGroup = 'ar' | 'er' | 'ir';

export type StemChangeType = 'e>ie' | 'o>ue' | 'e>i' | 'u>ue' | 'i>ie';

export interface SpanishIrregularForms {
  sc?: StemChangeType;
  yo?: string;
  pret?: string;
  fut?: string;
  pp?: string;
  ger?: string;
  full?: Partial<Record<string, VerbConjugation>>;
}

const PRONOUNS = ['yo', 'tú', 'él/ella', 'nosotros', 'vosotros', 'ellos/ellas'];
const IMPERATIVE_PRONOUNS = ['tú', 'usted', 'nosotros', 'vosotros', 'ustedes'];

const SIMPLE_ENDINGS: Record<VerbGroup, Record<string, string[]>> = {
  ar: {
    presente: ['o', 'as', 'a', 'amos', 'áis', 'an'],
    preterito_indefinido: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'],
    preterito_imperfecto: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'],
    subjuntivo_presente: ['e', 'es', 'e', 'emos', 'éis', 'en'],
    subjuntivo_imperfecto: ['ara', 'aras', 'ara', 'áramos', 'arais', 'aran'],
    imperativo_afirmativo: ['a', 'e', 'emos', 'ad', 'en'],
    imperativo_negativo: ['es', 'e', 'emos', 'éis', 'en'],
  },
  er: {
    presente: ['o', 'es', 'e', 'emos', 'éis', 'en'],
    preterito_indefinido: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
    preterito_imperfecto: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
    subjuntivo_presente: ['a', 'as', 'a', 'amos', 'áis', 'an'],
    subjuntivo_imperfecto: ['iera', 'ieras', 'iera', 'iéramos', 'ierais', 'ieran'],
    imperativo_afirmativo: ['e', 'a', 'amos', 'ed', 'an'],
    imperativo_negativo: ['as', 'a', 'amos', 'áis', 'an'],
  },
  ir: {
    presente: ['o', 'es', 'e', 'imos', 'ís', 'en'],
    preterito_indefinido: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
    preterito_imperfecto: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
    subjuntivo_presente: ['a', 'as', 'a', 'amos', 'áis', 'an'],
    subjuntivo_imperfecto: ['iera', 'ieras', 'iera', 'iéramos', 'ierais', 'ieran'],
    imperativo_afirmativo: ['e', 'a', 'amos', 'id', 'an'],
    imperativo_negativo: ['as', 'a', 'amos', 'áis', 'an'],
  },
};

const FUTURE_ENDINGS = ['é', 'ás', 'á', 'emos', 'éis', 'án'];
const CONDITIONAL_ENDINGS = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'];

const ESTAR_PRESENTE = ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'];

const HABER: Record<string, string[]> = {
  preterito_perfecto: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'],
  preterito_pluscuamperfecto: ['había', 'habías', 'había', 'habíamos', 'habíais', 'habían'],
  futuro_perfecto: ['habré', 'habrás', 'habrá', 'habremos', 'habréis', 'habrán'],
  condicional_perfecto: ['habría', 'habrías', 'habría', 'habríamos', 'habríais', 'habrían'],
  subjuntivo_perfecto: ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'],
  subjuntivo_pluscuamperfecto: ['hubiera', 'hubieras', 'hubiera', 'hubiéramos', 'hubierais', 'hubieran'],
};

function buildConjugation(pronouns: string[], forms: string[]): VerbConjugation {
  const result: VerbConjugation = {};
  for (let i = 0; i < pronouns.length; i++) {
    result[pronouns[i]] = forms[i];
  }
  return result;
}

function changeStemVowel(stem: string, from: string, to: string): string {
  const idx = stem.lastIndexOf(from);
  if (idx === -1) return stem;
  return stem.slice(0, idx) + to + stem.slice(idx + from.length);
}

function scVowels(sc: StemChangeType): [string, string] {
  const m: Record<StemChangeType, [string, string]> = {
    'e>ie': ['e', 'ie'],
    'o>ue': ['o', 'ue'],
    'e>i': ['e', 'i'],
    'u>ue': ['u', 'ue'],
    'i>ie': ['i', 'ie'],
  };
  return m[sc];
}

export function conjugateSpanishRegular(
  infinitive: string,
  irr?: SpanishIrregularForms
): Partial<Record<SpanishTense, VerbConjugation>> {
  if (irr?.full) return irr.full as Partial<Record<SpanishTense, VerbConjugation>>;

  const base = infinitive.endsWith('se') ? infinitive.slice(0, -2) : infinitive;
  const ending = base.slice(-2) as VerbGroup;
  if (ending !== 'ar' && ending !== 'er' && ending !== 'ir') return {};

  const stem = base.slice(0, -2);
  const endings = SIMPLE_ENDINGS[ending];

  // === PRESENTE ===
  const presForms = endings.presente.map((e, i) => {
    if (irr?.sc && [0, 1, 2, 5].includes(i)) {
      const [from, to] = scVowels(irr.sc);
      return changeStemVowel(stem, from, to) + e;
    }
    return stem + e;
  });
  if (irr?.yo) presForms[0] = irr.yo;

  // === PRETÉRITO INDEFINIDO ===
  let pretForms: string[];
  if (irr?.pret) {
    const pe = irr.pret.endsWith('j')
      ? ['e', 'iste', 'o', 'imos', 'isteis', 'eron']
      : ['e', 'iste', 'o', 'imos', 'isteis', 'ieron'];
    pretForms = pe.map(e => irr.pret! + e);
  } else if (irr?.sc === 'e>i' && ending === 'ir') {
    const cs = changeStemVowel(stem, 'e', 'i');
    pretForms = endings.preterito_indefinido.map((e, i) =>
      [2, 5].includes(i) ? cs + e : stem + e
    );
  } else if ((irr?.sc === 'e>ie' || irr?.sc === 'o>ue') && ending === 'ir') {
    const secondary = irr.sc === 'e>ie' ? changeStemVowel(stem, 'e', 'i') : changeStemVowel(stem, 'o', 'u');
    pretForms = endings.preterito_indefinido.map((e, i) =>
      [2, 5].includes(i) ? secondary + e : stem + e
    );
  } else {
    pretForms = endings.preterito_indefinido.map(e => stem + e);
  }

  // === IMPERFECTO (always regular) ===
  const impForms = endings.preterito_imperfecto.map(e => stem + e);

  // === SUBJUNTIVO PRESENTE ===
  const subjEndingsArr = ending === 'ar'
    ? ['e', 'es', 'e', 'emos', 'éis', 'en']
    : ['a', 'as', 'a', 'amos', 'áis', 'an'];

  let subjForms: string[];
  if (irr?.yo) {
    const subjStem = irr.yo.endsWith('oy') ? irr.yo.slice(0, -2) : irr.yo.slice(0, -1);
    subjForms = subjEndingsArr.map((e, i) => {
      if (irr.sc && [3, 4].includes(i) && ending === 'ir') {
        const [from] = scVowels(irr.sc);
        const secTo = from === 'o' ? 'u' : 'i';
        return changeStemVowel(stem, from, secTo) + e;
      }
      return subjStem + e;
    });
  } else if (irr?.sc) {
    const [from, to] = scVowels(irr.sc);
    subjForms = subjEndingsArr.map((e, i) => {
      if ([0, 1, 2, 5].includes(i)) {
        return changeStemVowel(stem, from, to) + e;
      }
      if (ending === 'ir') {
        if (irr.sc === 'e>ie' || irr.sc === 'e>i') return changeStemVowel(stem, 'e', 'i') + e;
        if (irr.sc === 'o>ue') return changeStemVowel(stem, 'o', 'u') + e;
      }
      return stem + e;
    });
  } else {
    subjForms = subjEndingsArr.map(e => stem + e);
  }

  // === SUBJUNTIVO IMPERFECTO ===
  let subjImpForms: string[];
  if (irr?.pret) {
    const sie = irr.pret.endsWith('j')
      ? ['era', 'eras', 'era', 'éramos', 'erais', 'eran']
      : ['iera', 'ieras', 'iera', 'iéramos', 'ierais', 'ieran'];
    subjImpForms = sie.map(e => irr.pret! + e);
  } else if (irr?.sc === 'e>i' && ending === 'ir') {
    const cs = changeStemVowel(stem, 'e', 'i');
    subjImpForms = endings.subjuntivo_imperfecto.map(e => cs + e);
  } else if ((irr?.sc === 'e>ie' || irr?.sc === 'o>ue') && ending === 'ir') {
    const secondary = irr?.sc === 'e>ie' ? changeStemVowel(stem, 'e', 'i') : changeStemVowel(stem, 'o', 'u');
    subjImpForms = endings.subjuntivo_imperfecto.map(e => secondary + e);
  } else {
    subjImpForms = endings.subjuntivo_imperfecto.map(e => stem + e);
  }

  // === IMPERATIVO ===
  const impAff = [
    presForms[2],
    subjForms[2],
    subjForms[3],
    stem + endings.imperativo_afirmativo[3],
    subjForms[5],
  ];
  const impNeg = [subjForms[1], subjForms[2], subjForms[3], subjForms[4], subjForms[5]].map(f => `no ${f}`);

  // === FUTURO / CONDICIONAL ===
  const futStem = irr?.fut || base;
  const futForms = FUTURE_ENDINGS.map(e => futStem + e);
  const condForms = CONDITIONAL_ENDINGS.map(e => futStem + e);

  // === GERUNDIO ===
  let gerund: string;
  if (irr?.ger) {
    gerund = irr.ger;
  } else if (irr?.sc === 'e>i' && ending === 'ir') {
    gerund = changeStemVowel(stem, 'e', 'i') + 'iendo';
  } else if ((irr?.sc === 'e>ie' || irr?.sc === 'o>ue') && ending === 'ir') {
    const secStem = irr?.sc === 'e>ie' ? changeStemVowel(stem, 'e', 'i') : changeStemVowel(stem, 'o', 'u');
    gerund = secStem + 'iendo';
  } else {
    gerund = ending === 'ar' ? `${stem}ando` : `${stem}iendo`;
  }
  const contForms = ESTAR_PRESENTE.map(estar => `${estar} ${gerund}`);

  // === PARTICIPIO ===
  const participle = irr?.pp || (ending === 'ar' ? `${stem}ado` : `${stem}ido`);

  // === BUILD RESULT ===
  const result: Partial<Record<SpanishTense, VerbConjugation>> = {
    presente: buildConjugation(PRONOUNS, presForms),
    preterito_indefinido: buildConjugation(PRONOUNS, pretForms),
    preterito_imperfecto: buildConjugation(PRONOUNS, impForms),
    subjuntivo_presente: buildConjugation(PRONOUNS, subjForms),
    subjuntivo_imperfecto: buildConjugation(PRONOUNS, subjImpForms),
    imperativo_afirmativo: buildConjugation(IMPERATIVE_PRONOUNS, impAff),
    imperativo_negativo: buildConjugation(IMPERATIVE_PRONOUNS, impNeg),
    futuro_simple: buildConjugation(PRONOUNS, futForms),
    condicional_simple: buildConjugation(PRONOUNS, condForms),
    presente_continuo: buildConjugation(PRONOUNS, contForms),
  };

  const compoundTenses = Object.keys(HABER) as SpanishTense[];
  for (const tense of compoundTenses) {
    result[tense] = buildConjugation(
      PRONOUNS,
      HABER[tense].map(h => `${h} ${participle}`),
    );
  }

  return result;
}
