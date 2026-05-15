import { GermanTense, VerbConjugation } from '../../types';

export interface GermanIrregularForms {
  pres23?: [string, string];
  praet?: string;
  pp?: string;
  konjII?: string;
  auxSein?: boolean;
  imp?: string;
  full?: Partial<Record<string, VerbConjugation>>;
}

const INSEPARABLE_PREFIXES = ['be', 'emp', 'ent', 'er', 'ge', 'miss', 'ver', 'zer'];

const HABEN_PRESENT = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'];
const HABEN_PRAETERITUM = ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'];
const SEIN_PRESENT = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'];
const SEIN_PRAETERITUM = ['war', 'warst', 'war', 'waren', 'wart', 'waren'];
const WERDEN_PRESENT = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'];

const PRONOUNS = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie'];
const IMPERATIVE_PRONOUNS = ['du', 'ihr', 'Sie'];

function needsEInsertion(stem: string): boolean {
  if (stem.endsWith('t') || stem.endsWith('d')) return true;
  if (stem.endsWith('chn') || stem.endsWith('ffn') || stem.endsWith('gn')) return true;
  return false;
}

function getStem(infinitive: string): string {
  if (infinitive.endsWith('en')) return infinitive.slice(0, -2);
  if (infinitive.endsWith('n')) return infinitive.slice(0, -1);
  return infinitive;
}

function buildConjugation(forms: string[]): VerbConjugation {
  const result: VerbConjugation = {};
  for (let i = 0; i < PRONOUNS.length; i++) {
    result[PRONOUNS[i]] = forms[i];
  }
  return result;
}

function getPastParticiple(infinitive: string, stem: string): string {
  const suffix = needsEInsertion(stem) ? 'et' : 't';
  if (infinitive.endsWith('ieren')) return stem + suffix;
  const hasInseparablePrefix = INSEPARABLE_PREFIXES.some(p => infinitive.startsWith(p));
  if (hasInseparablePrefix) return stem + suffix;
  return 'ge' + stem + suffix;
}

export function conjugateGermanRegular(
  infinitive: string,
  irr?: GermanIrregularForms
): Partial<Record<GermanTense, VerbConjugation>> {
  if (irr?.full) return irr.full as Partial<Record<GermanTense, VerbConjugation>>;

  if (!infinitive.endsWith('en') && !infinitive.endsWith('n')) return {};

  const stem = getStem(infinitive);
  const eInsert = needsEInsertion(stem);
  const e = eInsert ? 'e' : '';

  // === PRÄSENS ===
  const presForms = [
    stem + 'e',
    irr?.pres23 ? irr.pres23[0] : stem + e + 'st',
    irr?.pres23 ? irr.pres23[1] : stem + e + 't',
    stem + 'en',
    stem + e + 't',
    stem + 'en',
  ];

  // === PRÄTERITUM ===
  let praetForms: string[];
  if (irr?.praet) {
    const ps = irr.praet;
    const pe = needsEInsertion(ps) ? 'e' : '';
    praetForms = [
      ps,
      ps + pe + 'st',
      ps,
      ps + 'en',
      ps + pe + 't',
      ps + 'en',
    ];
  } else {
    praetForms = [
      stem + 'te',
      stem + 'te' + e + 'st',
      stem + 'te',
      stem + 'te' + e + 'n',
      stem + 'te' + e + 't',
      stem + 'te' + e + 'n',
    ];
  }

  // === KONJUNKTIV I ===
  const konjIForms = [
    stem + 'e',
    stem + 'est',
    stem + 'e',
    stem + 'en',
    stem + 'et',
    stem + 'en',
  ];

  // === KONJUNKTIV II ===
  let konjIIForms: string[];
  if (irr?.konjII) {
    const ks = irr.konjII;
    konjIIForms = [
      ks + 'e',
      ks + 'est',
      ks + 'e',
      ks + 'en',
      ks + 'et',
      ks + 'en',
    ];
  } else {
    konjIIForms = [
      stem + 'te',
      stem + 'te' + e + 'st',
      stem + 'te',
      stem + 'te' + e + 'n',
      stem + 'te' + e + 't',
      stem + 'te' + e + 'n',
    ];
  }

  // === IMPERATIV ===
  const imperativ: VerbConjugation = {};
  imperativ[IMPERATIVE_PRONOUNS[0]] = irr?.imp ?? (stem + 'e');
  imperativ[IMPERATIVE_PRONOUNS[1]] = stem + e + 't';
  imperativ[IMPERATIVE_PRONOUNS[2]] = stem + 'en Sie';

  // === PARTIZIP II ===
  const participle = irr?.pp ?? getPastParticiple(infinitive, stem);

  // === COMPOUND TENSES ===
  const useSein = irr?.auxSein === true;
  const auxPres = useSein ? SEIN_PRESENT : HABEN_PRESENT;
  const auxPraet = useSein ? SEIN_PRAETERITUM : HABEN_PRAETERITUM;
  const auxInf = useSein ? 'sein' : 'haben';

  const perfekt = buildConjugation(auxPres.map(aux => `${aux} ${participle}`));
  const plusquamperfekt = buildConjugation(auxPraet.map(aux => `${aux} ${participle}`));
  const futur_i = buildConjugation(WERDEN_PRESENT.map(aux => `${aux} ${infinitive}`));
  const futur_ii = buildConjugation(WERDEN_PRESENT.map(aux => `${aux} ${participle} ${auxInf}`));

  return {
    praesens: buildConjugation(presForms),
    praeteritum: buildConjugation(praetForms),
    perfekt,
    plusquamperfekt,
    futur_i,
    futur_ii,
    konjunktiv_i: buildConjugation(konjIForms),
    konjunktiv_ii: buildConjugation(konjIIForms),
    imperativ_de: imperativ,
  };
}
