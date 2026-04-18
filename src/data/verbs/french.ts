import { Verb } from '../../types';
import { frenchVerbs41to50 } from './french-41-50';
import { frenchVerbs51to60 } from './french-51-60';
import { frenchVerbs61to70 } from './french-61-70';
import { frenchVerbs71to80 } from './french-71-80';
import { frenchVerbs81to90 } from './french-81-90';
import { frenchVerbs91to100 } from './french-91-100';

const frenchVerbsBase: Verb[] = [
  // ──────────────────────────────────────────────
  // 1. PARLER (regular -er)
  // ──────────────────────────────────────────────
  {
    infinitive: 'parler',
    translation: { en: 'to speak', es: 'hablar', fr: 'parler', de: 'sprechen' },
    isIrregular: false,
    conjugations: {
      present: { je: 'parle', tu: 'parles', 'il/elle': 'parle', nous: 'parlons', vous: 'parlez', 'ils/elles': 'parlent' },
      passe_compose: { je: 'ai parlé', tu: 'as parlé', 'il/elle': 'a parlé', nous: 'avons parlé', vous: 'avez parlé', 'ils/elles': 'ont parlé' },
      imparfait: { je: 'parlais', tu: 'parlais', 'il/elle': 'parlait', nous: 'parlions', vous: 'parliez', 'ils/elles': 'parlaient' },
      passe_simple: { je: 'parlai', tu: 'parlas', 'il/elle': 'parla', nous: 'parlâmes', vous: 'parlâtes', 'ils/elles': 'parlèrent' },
      plus_que_parfait: { je: 'avais parlé', tu: 'avais parlé', 'il/elle': 'avait parlé', nous: 'avions parlé', vous: 'aviez parlé', 'ils/elles': 'avaient parlé' },
      futur_simple: { je: 'parlerai', tu: 'parleras', 'il/elle': 'parlera', nous: 'parlerons', vous: 'parlerez', 'ils/elles': 'parleront' },
      futur_anterieur: { je: 'aurai parlé', tu: 'auras parlé', 'il/elle': 'aura parlé', nous: 'aurons parlé', vous: 'aurez parlé', 'ils/elles': 'auront parlé' },
      conditionnel_present: { je: 'parlerais', tu: 'parlerais', 'il/elle': 'parlerait', nous: 'parlerions', vous: 'parleriez', 'ils/elles': 'parleraient' },
      conditionnel_passe: { je: 'aurais parlé', tu: 'aurais parlé', 'il/elle': 'aurait parlé', nous: 'aurions parlé', vous: 'auriez parlé', 'ils/elles': 'auraient parlé' },
      subjonctif_present: { je: 'parle', tu: 'parles', 'il/elle': 'parle', nous: 'parlions', vous: 'parliez', 'ils/elles': 'parlent' },
      subjonctif_imparfait: { je: 'parlasse', tu: 'parlasses', 'il/elle': 'parlât', nous: 'parlassions', vous: 'parlassiez', 'ils/elles': 'parlassent' },
      subjonctif_passe: { je: 'aie parlé', tu: 'aies parlé', 'il/elle': 'ait parlé', nous: 'ayons parlé', vous: 'ayez parlé', 'ils/elles': 'aient parlé' },
      subjonctif_plus_que_parfait: { je: 'eusse parlé', tu: 'eusses parlé', 'il/elle': 'eût parlé', nous: 'eussions parlé', vous: 'eussiez parlé', 'ils/elles': 'eussent parlé' },
      imperatif: { tu: 'parle', nous: 'parlons', vous: 'parlez' },
      futur_proche: { je: 'vais parler', tu: 'vas parler', 'il/elle': 'va parler', nous: 'allons parler', vous: 'allez parler', 'ils/elles': 'vont parler' },
    },
  },

  // ──────────────────────────────────────────────
  // 2. MANGER (regular -er with ge- spelling)
  // ──────────────────────────────────────────────
  {
    infinitive: 'manger',
    translation: { en: 'to eat', es: 'comer', fr: 'manger', de: 'essen' },
    isIrregular: false,
    conjugations: {
      present: { je: 'mange', tu: 'manges', 'il/elle': 'mange', nous: 'mangeons', vous: 'mangez', 'ils/elles': 'mangent' },
      passe_compose: { je: 'ai mangé', tu: 'as mangé', 'il/elle': 'a mangé', nous: 'avons mangé', vous: 'avez mangé', 'ils/elles': 'ont mangé' },
      imparfait: { je: 'mangeais', tu: 'mangeais', 'il/elle': 'mangeait', nous: 'mangions', vous: 'mangiez', 'ils/elles': 'mangeaient' },
      passe_simple: { je: 'mangeai', tu: 'mangeas', 'il/elle': 'mangea', nous: 'mangeâmes', vous: 'mangeâtes', 'ils/elles': 'mangèrent' },
      plus_que_parfait: { je: 'avais mangé', tu: 'avais mangé', 'il/elle': 'avait mangé', nous: 'avions mangé', vous: 'aviez mangé', 'ils/elles': 'avaient mangé' },
      futur_simple: { je: 'mangerai', tu: 'mangeras', 'il/elle': 'mangera', nous: 'mangerons', vous: 'mangerez', 'ils/elles': 'mangeront' },
      futur_anterieur: { je: 'aurai mangé', tu: 'auras mangé', 'il/elle': 'aura mangé', nous: 'aurons mangé', vous: 'aurez mangé', 'ils/elles': 'auront mangé' },
      conditionnel_present: { je: 'mangerais', tu: 'mangerais', 'il/elle': 'mangerait', nous: 'mangerions', vous: 'mangeriez', 'ils/elles': 'mangeraient' },
      conditionnel_passe: { je: 'aurais mangé', tu: 'aurais mangé', 'il/elle': 'aurait mangé', nous: 'aurions mangé', vous: 'auriez mangé', 'ils/elles': 'auraient mangé' },
      subjonctif_present: { je: 'mange', tu: 'manges', 'il/elle': 'mange', nous: 'mangions', vous: 'mangiez', 'ils/elles': 'mangent' },
      subjonctif_imparfait: { je: 'mangeasse', tu: 'mangeasses', 'il/elle': 'mangeât', nous: 'mangeassions', vous: 'mangeassiez', 'ils/elles': 'mangeassent' },
      subjonctif_passe: { je: 'aie mangé', tu: 'aies mangé', 'il/elle': 'ait mangé', nous: 'ayons mangé', vous: 'ayez mangé', 'ils/elles': 'aient mangé' },
      subjonctif_plus_que_parfait: { je: 'eusse mangé', tu: 'eusses mangé', 'il/elle': 'eût mangé', nous: 'eussions mangé', vous: 'eussiez mangé', 'ils/elles': 'eussent mangé' },
      imperatif: { tu: 'mange', nous: 'mangeons', vous: 'mangez' },
      futur_proche: { je: 'vais manger', tu: 'vas manger', 'il/elle': 'va manger', nous: 'allons manger', vous: 'allez manger', 'ils/elles': 'vont manger' },
    },
  },

  // ──────────────────────────────────────────────
  // 3. FINIR (regular -ir)
  // ──────────────────────────────────────────────
  {
    infinitive: 'finir',
    translation: { en: 'to finish', es: 'terminar', fr: 'finir', de: 'beenden' },
    isIrregular: false,
    conjugations: {
      present: { je: 'finis', tu: 'finis', 'il/elle': 'finit', nous: 'finissons', vous: 'finissez', 'ils/elles': 'finissent' },
      passe_compose: { je: 'ai fini', tu: 'as fini', 'il/elle': 'a fini', nous: 'avons fini', vous: 'avez fini', 'ils/elles': 'ont fini' },
      imparfait: { je: 'finissais', tu: 'finissais', 'il/elle': 'finissait', nous: 'finissions', vous: 'finissiez', 'ils/elles': 'finissaient' },
      passe_simple: { je: 'finis', tu: 'finis', 'il/elle': 'finit', nous: 'finîmes', vous: 'finîtes', 'ils/elles': 'finirent' },
      plus_que_parfait: { je: 'avais fini', tu: 'avais fini', 'il/elle': 'avait fini', nous: 'avions fini', vous: 'aviez fini', 'ils/elles': 'avaient fini' },
      futur_simple: { je: 'finirai', tu: 'finiras', 'il/elle': 'finira', nous: 'finirons', vous: 'finirez', 'ils/elles': 'finiront' },
      futur_anterieur: { je: 'aurai fini', tu: 'auras fini', 'il/elle': 'aura fini', nous: 'aurons fini', vous: 'aurez fini', 'ils/elles': 'auront fini' },
      conditionnel_present: { je: 'finirais', tu: 'finirais', 'il/elle': 'finirait', nous: 'finirions', vous: 'finiriez', 'ils/elles': 'finiraient' },
      conditionnel_passe: { je: 'aurais fini', tu: 'aurais fini', 'il/elle': 'aurait fini', nous: 'aurions fini', vous: 'auriez fini', 'ils/elles': 'auraient fini' },
      subjonctif_present: { je: 'finisse', tu: 'finisses', 'il/elle': 'finisse', nous: 'finissions', vous: 'finissiez', 'ils/elles': 'finissent' },
      subjonctif_imparfait: { je: 'finisse', tu: 'finisses', 'il/elle': 'finît', nous: 'finissions', vous: 'finissiez', 'ils/elles': 'finissent' },
      subjonctif_passe: { je: 'aie fini', tu: 'aies fini', 'il/elle': 'ait fini', nous: 'ayons fini', vous: 'ayez fini', 'ils/elles': 'aient fini' },
      subjonctif_plus_que_parfait: { je: 'eusse fini', tu: 'eusses fini', 'il/elle': 'eût fini', nous: 'eussions fini', vous: 'eussiez fini', 'ils/elles': 'eussent fini' },
      imperatif: { tu: 'finis', nous: 'finissons', vous: 'finissez' },
      futur_proche: { je: 'vais finir', tu: 'vas finir', 'il/elle': 'va finir', nous: 'allons finir', vous: 'allez finir', 'ils/elles': 'vont finir' },
    },
  },

  // ──────────────────────────────────────────────
  // 4. ETRE (irregular)
  // ──────────────────────────────────────────────
  {
    infinitive: 'être',
    translation: { en: 'to be', es: 'ser/estar', fr: 'être', de: 'sein' },
    isIrregular: true,
    conjugations: {
      present: { je: 'suis', tu: 'es', 'il/elle': 'est', nous: 'sommes', vous: 'êtes', 'ils/elles': 'sont' },
      passe_compose: { je: 'ai été', tu: 'as été', 'il/elle': 'a été', nous: 'avons été', vous: 'avez été', 'ils/elles': 'ont été' },
      imparfait: { je: 'étais', tu: 'étais', 'il/elle': 'était', nous: 'étions', vous: 'étiez', 'ils/elles': 'étaient' },
      passe_simple: { je: 'fus', tu: 'fus', 'il/elle': 'fut', nous: 'fûmes', vous: 'fûtes', 'ils/elles': 'furent' },
      plus_que_parfait: { je: 'avais été', tu: 'avais été', 'il/elle': 'avait été', nous: 'avions été', vous: 'aviez été', 'ils/elles': 'avaient été' },
      futur_simple: { je: 'serai', tu: 'seras', 'il/elle': 'sera', nous: 'serons', vous: 'serez', 'ils/elles': 'seront' },
      futur_anterieur: { je: 'aurai été', tu: 'auras été', 'il/elle': 'aura été', nous: 'aurons été', vous: 'aurez été', 'ils/elles': 'auront été' },
      conditionnel_present: { je: 'serais', tu: 'serais', 'il/elle': 'serait', nous: 'serions', vous: 'seriez', 'ils/elles': 'seraient' },
      conditionnel_passe: { je: 'aurais été', tu: 'aurais été', 'il/elle': 'aurait été', nous: 'aurions été', vous: 'auriez été', 'ils/elles': 'auraient été' },
      subjonctif_present: { je: 'sois', tu: 'sois', 'il/elle': 'soit', nous: 'soyons', vous: 'soyez', 'ils/elles': 'soient' },
      subjonctif_imparfait: { je: 'fusse', tu: 'fusses', 'il/elle': 'fût', nous: 'fussions', vous: 'fussiez', 'ils/elles': 'fussent' },
      subjonctif_passe: { je: 'aie été', tu: 'aies été', 'il/elle': 'ait été', nous: 'ayons été', vous: 'ayez été', 'ils/elles': 'aient été' },
      subjonctif_plus_que_parfait: { je: 'eusse été', tu: 'eusses été', 'il/elle': 'eût été', nous: 'eussions été', vous: 'eussiez été', 'ils/elles': 'eussent été' },
      imperatif: { tu: 'sois', nous: 'soyons', vous: 'soyez' },
      futur_proche: { je: 'vais être', tu: 'vas être', 'il/elle': 'va être', nous: 'allons être', vous: 'allez être', 'ils/elles': 'vont être' },
    },
  },

  // ──────────────────────────────────────────────
  // 5. AVOIR (irregular)
  // ──────────────────────────────────────────────
  {
    infinitive: 'avoir',
    translation: { en: 'to have', es: 'tener', fr: 'avoir', de: 'haben' },
    isIrregular: true,
    conjugations: {
      present: { je: 'ai', tu: 'as', 'il/elle': 'a', nous: 'avons', vous: 'avez', 'ils/elles': 'ont' },
      passe_compose: { je: 'ai eu', tu: 'as eu', 'il/elle': 'a eu', nous: 'avons eu', vous: 'avez eu', 'ils/elles': 'ont eu' },
      imparfait: { je: 'avais', tu: 'avais', 'il/elle': 'avait', nous: 'avions', vous: 'aviez', 'ils/elles': 'avaient' },
      passe_simple: { je: 'eus', tu: 'eus', 'il/elle': 'eut', nous: 'eûmes', vous: 'eûtes', 'ils/elles': 'eurent' },
      plus_que_parfait: { je: 'avais eu', tu: 'avais eu', 'il/elle': 'avait eu', nous: 'avions eu', vous: 'aviez eu', 'ils/elles': 'avaient eu' },
      futur_simple: { je: 'aurai', tu: 'auras', 'il/elle': 'aura', nous: 'aurons', vous: 'aurez', 'ils/elles': 'auront' },
      futur_anterieur: { je: 'aurai eu', tu: 'auras eu', 'il/elle': 'aura eu', nous: 'aurons eu', vous: 'aurez eu', 'ils/elles': 'auront eu' },
      conditionnel_present: { je: 'aurais', tu: 'aurais', 'il/elle': 'aurait', nous: 'aurions', vous: 'auriez', 'ils/elles': 'auraient' },
      conditionnel_passe: { je: 'aurais eu', tu: 'aurais eu', 'il/elle': 'aurait eu', nous: 'aurions eu', vous: 'auriez eu', 'ils/elles': 'auraient eu' },
      subjonctif_present: { je: 'aie', tu: 'aies', 'il/elle': 'ait', nous: 'ayons', vous: 'ayez', 'ils/elles': 'aient' },
      subjonctif_imparfait: { je: 'eusse', tu: 'eusses', 'il/elle': 'eût', nous: 'eussions', vous: 'eussiez', 'ils/elles': 'eussent' },
      subjonctif_passe: { je: 'aie eu', tu: 'aies eu', 'il/elle': 'ait eu', nous: 'ayons eu', vous: 'ayez eu', 'ils/elles': 'aient eu' },
      subjonctif_plus_que_parfait: { je: 'eusse eu', tu: 'eusses eu', 'il/elle': 'eût eu', nous: 'eussions eu', vous: 'eussiez eu', 'ils/elles': 'eussent eu' },
      imperatif: { tu: 'aie', nous: 'ayons', vous: 'ayez' },
      futur_proche: { je: 'vais avoir', tu: 'vas avoir', 'il/elle': 'va avoir', nous: 'allons avoir', vous: 'allez avoir', 'ils/elles': 'vont avoir' },
    },
  },

  // ──────────────────────────────────────────────
  // 6. ALLER (irregular, auxiliary: être)
  // ──────────────────────────────────────────────
  {
    infinitive: 'aller',
    translation: { en: 'to go', es: 'ir', fr: 'aller', de: 'gehen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'vais', tu: 'vas', 'il/elle': 'va', nous: 'allons', vous: 'allez', 'ils/elles': 'vont' },
      passe_compose: { je: 'suis allé', tu: 'es allé', 'il/elle': 'est allé', nous: 'sommes allés', vous: 'êtes allés', 'ils/elles': 'sont allés' },
      imparfait: { je: 'allais', tu: 'allais', 'il/elle': 'allait', nous: 'allions', vous: 'alliez', 'ils/elles': 'allaient' },
      passe_simple: { je: 'allai', tu: 'allas', 'il/elle': 'alla', nous: 'allâmes', vous: 'allâtes', 'ils/elles': 'allèrent' },
      plus_que_parfait: { je: 'étais allé', tu: 'étais allé', 'il/elle': 'était allé', nous: 'étions allés', vous: 'étiez allés', 'ils/elles': 'étaient allés' },
      futur_simple: { je: 'irai', tu: 'iras', 'il/elle': 'ira', nous: 'irons', vous: 'irez', 'ils/elles': 'iront' },
      futur_anterieur: { je: 'serai allé', tu: 'seras allé', 'il/elle': 'sera allé', nous: 'serons allés', vous: 'serez allés', 'ils/elles': 'seront allés' },
      conditionnel_present: { je: 'irais', tu: 'irais', 'il/elle': 'irait', nous: 'irions', vous: 'iriez', 'ils/elles': 'iraient' },
      conditionnel_passe: { je: 'serais allé', tu: 'serais allé', 'il/elle': 'serait allé', nous: 'serions allés', vous: 'seriez allés', 'ils/elles': 'seraient allés' },
      subjonctif_present: { je: 'aille', tu: 'ailles', 'il/elle': 'aille', nous: 'allions', vous: 'alliez', 'ils/elles': 'aillent' },
      subjonctif_imparfait: { je: 'allasse', tu: 'allasses', 'il/elle': 'allât', nous: 'allassions', vous: 'allassiez', 'ils/elles': 'allassent' },
      subjonctif_passe: { je: 'sois allé', tu: 'sois allé', 'il/elle': 'soit allé', nous: 'soyons allés', vous: 'soyez allés', 'ils/elles': 'soient allés' },
      subjonctif_plus_que_parfait: { je: 'fusse allé', tu: 'fusses allé', 'il/elle': 'fût allé', nous: 'fussions allés', vous: 'fussiez allés', 'ils/elles': 'fussent allés' },
      imperatif: { tu: 'va', nous: 'allons', vous: 'allez' },
      futur_proche: { je: 'vais aller', tu: 'vas aller', 'il/elle': 'va aller', nous: 'allons aller', vous: 'allez aller', 'ils/elles': 'vont aller' },
    },
  },

  // ──────────────────────────────────────────────
  // 7. FAIRE (irregular)
  // ──────────────────────────────────────────────
  {
    infinitive: 'faire',
    translation: { en: 'to do/make', es: 'hacer', fr: 'faire', de: 'machen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'fais', tu: 'fais', 'il/elle': 'fait', nous: 'faisons', vous: 'faites', 'ils/elles': 'font' },
      passe_compose: { je: 'ai fait', tu: 'as fait', 'il/elle': 'a fait', nous: 'avons fait', vous: 'avez fait', 'ils/elles': 'ont fait' },
      imparfait: { je: 'faisais', tu: 'faisais', 'il/elle': 'faisait', nous: 'faisions', vous: 'faisiez', 'ils/elles': 'faisaient' },
      passe_simple: { je: 'fis', tu: 'fis', 'il/elle': 'fit', nous: 'fîmes', vous: 'fîtes', 'ils/elles': 'firent' },
      plus_que_parfait: { je: 'avais fait', tu: 'avais fait', 'il/elle': 'avait fait', nous: 'avions fait', vous: 'aviez fait', 'ils/elles': 'avaient fait' },
      futur_simple: { je: 'ferai', tu: 'feras', 'il/elle': 'fera', nous: 'ferons', vous: 'ferez', 'ils/elles': 'feront' },
      futur_anterieur: { je: 'aurai fait', tu: 'auras fait', 'il/elle': 'aura fait', nous: 'aurons fait', vous: 'aurez fait', 'ils/elles': 'auront fait' },
      conditionnel_present: { je: 'ferais', tu: 'ferais', 'il/elle': 'ferait', nous: 'ferions', vous: 'feriez', 'ils/elles': 'feraient' },
      conditionnel_passe: { je: 'aurais fait', tu: 'aurais fait', 'il/elle': 'aurait fait', nous: 'aurions fait', vous: 'auriez fait', 'ils/elles': 'auraient fait' },
      subjonctif_present: { je: 'fasse', tu: 'fasses', 'il/elle': 'fasse', nous: 'fassions', vous: 'fassiez', 'ils/elles': 'fassent' },
      subjonctif_imparfait: { je: 'fisse', tu: 'fisses', 'il/elle': 'fît', nous: 'fissions', vous: 'fissiez', 'ils/elles': 'fissent' },
      subjonctif_passe: { je: 'aie fait', tu: 'aies fait', 'il/elle': 'ait fait', nous: 'ayons fait', vous: 'ayez fait', 'ils/elles': 'aient fait' },
      subjonctif_plus_que_parfait: { je: 'eusse fait', tu: 'eusses fait', 'il/elle': 'eût fait', nous: 'eussions fait', vous: 'eussiez fait', 'ils/elles': 'eussent fait' },
      imperatif: { tu: 'fais', nous: 'faisons', vous: 'faites' },
      futur_proche: { je: 'vais faire', tu: 'vas faire', 'il/elle': 'va faire', nous: 'allons faire', vous: 'allez faire', 'ils/elles': 'vont faire' },
    },
  },

  // ──────────────────────────────────────────────
  // 8. POUVOIR (irregular)
  // ──────────────────────────────────────────────
  {
    infinitive: 'pouvoir',
    translation: { en: 'to be able to', es: 'poder', fr: 'pouvoir', de: 'koennen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'peux', tu: 'peux', 'il/elle': 'peut', nous: 'pouvons', vous: 'pouvez', 'ils/elles': 'peuvent' },
      passe_compose: { je: 'ai pu', tu: 'as pu', 'il/elle': 'a pu', nous: 'avons pu', vous: 'avez pu', 'ils/elles': 'ont pu' },
      imparfait: { je: 'pouvais', tu: 'pouvais', 'il/elle': 'pouvait', nous: 'pouvions', vous: 'pouviez', 'ils/elles': 'pouvaient' },
      passe_simple: { je: 'pus', tu: 'pus', 'il/elle': 'put', nous: 'pûmes', vous: 'pûtes', 'ils/elles': 'purent' },
      plus_que_parfait: { je: 'avais pu', tu: 'avais pu', 'il/elle': 'avait pu', nous: 'avions pu', vous: 'aviez pu', 'ils/elles': 'avaient pu' },
      futur_simple: { je: 'pourrai', tu: 'pourras', 'il/elle': 'pourra', nous: 'pourrons', vous: 'pourrez', 'ils/elles': 'pourront' },
      futur_anterieur: { je: 'aurai pu', tu: 'auras pu', 'il/elle': 'aura pu', nous: 'aurons pu', vous: 'aurez pu', 'ils/elles': 'auront pu' },
      conditionnel_present: { je: 'pourrais', tu: 'pourrais', 'il/elle': 'pourrait', nous: 'pourrions', vous: 'pourriez', 'ils/elles': 'pourraient' },
      conditionnel_passe: { je: 'aurais pu', tu: 'aurais pu', 'il/elle': 'aurait pu', nous: 'aurions pu', vous: 'auriez pu', 'ils/elles': 'auraient pu' },
      subjonctif_present: { je: 'puisse', tu: 'puisses', 'il/elle': 'puisse', nous: 'puissions', vous: 'puissiez', 'ils/elles': 'puissent' },
      subjonctif_imparfait: { je: 'pusse', tu: 'pusses', 'il/elle': 'pût', nous: 'pussions', vous: 'pussiez', 'ils/elles': 'pussent' },
      subjonctif_passe: { je: 'aie pu', tu: 'aies pu', 'il/elle': 'ait pu', nous: 'ayons pu', vous: 'ayez pu', 'ils/elles': 'aient pu' },
      subjonctif_plus_que_parfait: { je: 'eusse pu', tu: 'eusses pu', 'il/elle': 'eût pu', nous: 'eussions pu', vous: 'eussiez pu', 'ils/elles': 'eussent pu' },
      imperatif: { tu: '-', nous: '-', vous: '-' },
      futur_proche: { je: 'vais pouvoir', tu: 'vas pouvoir', 'il/elle': 'va pouvoir', nous: 'allons pouvoir', vous: 'allez pouvoir', 'ils/elles': 'vont pouvoir' },
    },
  },

  // ──────────────────────────────────────────────
  // 9. VOULOIR (irregular)
  // ──────────────────────────────────────────────
  {
    infinitive: 'vouloir',
    translation: { en: 'to want', es: 'querer', fr: 'vouloir', de: 'wollen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'veux', tu: 'veux', 'il/elle': 'veut', nous: 'voulons', vous: 'voulez', 'ils/elles': 'veulent' },
      passe_compose: { je: 'ai voulu', tu: 'as voulu', 'il/elle': 'a voulu', nous: 'avons voulu', vous: 'avez voulu', 'ils/elles': 'ont voulu' },
      imparfait: { je: 'voulais', tu: 'voulais', 'il/elle': 'voulait', nous: 'voulions', vous: 'vouliez', 'ils/elles': 'voulaient' },
      passe_simple: { je: 'voulus', tu: 'voulus', 'il/elle': 'voulut', nous: 'voulûmes', vous: 'voulûtes', 'ils/elles': 'voulurent' },
      plus_que_parfait: { je: 'avais voulu', tu: 'avais voulu', 'il/elle': 'avait voulu', nous: 'avions voulu', vous: 'aviez voulu', 'ils/elles': 'avaient voulu' },
      futur_simple: { je: 'voudrai', tu: 'voudras', 'il/elle': 'voudra', nous: 'voudrons', vous: 'voudrez', 'ils/elles': 'voudront' },
      futur_anterieur: { je: 'aurai voulu', tu: 'auras voulu', 'il/elle': 'aura voulu', nous: 'aurons voulu', vous: 'aurez voulu', 'ils/elles': 'auront voulu' },
      conditionnel_present: { je: 'voudrais', tu: 'voudrais', 'il/elle': 'voudrait', nous: 'voudrions', vous: 'voudriez', 'ils/elles': 'voudraient' },
      conditionnel_passe: { je: 'aurais voulu', tu: 'aurais voulu', 'il/elle': 'aurait voulu', nous: 'aurions voulu', vous: 'auriez voulu', 'ils/elles': 'auraient voulu' },
      subjonctif_present: { je: 'veuille', tu: 'veuilles', 'il/elle': 'veuille', nous: 'voulions', vous: 'vouliez', 'ils/elles': 'veuillent' },
      subjonctif_imparfait: { je: 'voulusse', tu: 'voulusses', 'il/elle': 'voulût', nous: 'voulussions', vous: 'voulussiez', 'ils/elles': 'voulussent' },
      subjonctif_passe: { je: 'aie voulu', tu: 'aies voulu', 'il/elle': 'ait voulu', nous: 'ayons voulu', vous: 'ayez voulu', 'ils/elles': 'aient voulu' },
      subjonctif_plus_que_parfait: { je: 'eusse voulu', tu: 'eusses voulu', 'il/elle': 'eût voulu', nous: 'eussions voulu', vous: 'eussiez voulu', 'ils/elles': 'eussent voulu' },
      imperatif: { tu: 'veuille', nous: 'veuillons', vous: 'veuillez' },
      futur_proche: { je: 'vais vouloir', tu: 'vas vouloir', 'il/elle': 'va vouloir', nous: 'allons vouloir', vous: 'allez vouloir', 'ils/elles': 'vont vouloir' },
    },
  },

  // ──────────────────────────────────────────────
  // 10. DIRE (irregular)
  // ──────────────────────────────────────────────
  {
    infinitive: 'dire',
    translation: { en: 'to say/tell', es: 'decir', fr: 'dire', de: 'sagen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'dis', tu: 'dis', 'il/elle': 'dit', nous: 'disons', vous: 'dites', 'ils/elles': 'disent' },
      passe_compose: { je: 'ai dit', tu: 'as dit', 'il/elle': 'a dit', nous: 'avons dit', vous: 'avez dit', 'ils/elles': 'ont dit' },
      imparfait: { je: 'disais', tu: 'disais', 'il/elle': 'disait', nous: 'disions', vous: 'disiez', 'ils/elles': 'disaient' },
      passe_simple: { je: 'dis', tu: 'dis', 'il/elle': 'dit', nous: 'dîmes', vous: 'dîtes', 'ils/elles': 'dirent' },
      plus_que_parfait: { je: 'avais dit', tu: 'avais dit', 'il/elle': 'avait dit', nous: 'avions dit', vous: 'aviez dit', 'ils/elles': 'avaient dit' },
      futur_simple: { je: 'dirai', tu: 'diras', 'il/elle': 'dira', nous: 'dirons', vous: 'direz', 'ils/elles': 'diront' },
      futur_anterieur: { je: 'aurai dit', tu: 'auras dit', 'il/elle': 'aura dit', nous: 'aurons dit', vous: 'aurez dit', 'ils/elles': 'auront dit' },
      conditionnel_present: { je: 'dirais', tu: 'dirais', 'il/elle': 'dirait', nous: 'dirions', vous: 'diriez', 'ils/elles': 'diraient' },
      conditionnel_passe: { je: 'aurais dit', tu: 'aurais dit', 'il/elle': 'aurait dit', nous: 'aurions dit', vous: 'auriez dit', 'ils/elles': 'auraient dit' },
      subjonctif_present: { je: 'dise', tu: 'dises', 'il/elle': 'dise', nous: 'disions', vous: 'disiez', 'ils/elles': 'disent' },
      subjonctif_imparfait: { je: 'disse', tu: 'disses', 'il/elle': 'dît', nous: 'dissions', vous: 'dissiez', 'ils/elles': 'dissent' },
      subjonctif_passe: { je: 'aie dit', tu: 'aies dit', 'il/elle': 'ait dit', nous: 'ayons dit', vous: 'ayez dit', 'ils/elles': 'aient dit' },
      subjonctif_plus_que_parfait: { je: 'eusse dit', tu: 'eusses dit', 'il/elle': 'eût dit', nous: 'eussions dit', vous: 'eussiez dit', 'ils/elles': 'eussent dit' },
      imperatif: { tu: 'dis', nous: 'disons', vous: 'dites' },
      futur_proche: { je: 'vais dire', tu: 'vas dire', 'il/elle': 'va dire', nous: 'allons dire', vous: 'allez dire', 'ils/elles': 'vont dire' },
    },
  },

  // ──────────────────────────────────────────────
  // 11. SAVOIR (irregular)
  // ──────────────────────────────────────────────
  {
    infinitive: 'savoir',
    translation: { en: 'to know', es: 'saber', fr: 'savoir', de: 'wissen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'sais', tu: 'sais', 'il/elle': 'sait', nous: 'savons', vous: 'savez', 'ils/elles': 'savent' },
      passe_compose: { je: 'ai su', tu: 'as su', 'il/elle': 'a su', nous: 'avons su', vous: 'avez su', 'ils/elles': 'ont su' },
      imparfait: { je: 'savais', tu: 'savais', 'il/elle': 'savait', nous: 'savions', vous: 'saviez', 'ils/elles': 'savaient' },
      passe_simple: { je: 'sus', tu: 'sus', 'il/elle': 'sut', nous: 'sûmes', vous: 'sûtes', 'ils/elles': 'surent' },
      plus_que_parfait: { je: 'avais su', tu: 'avais su', 'il/elle': 'avait su', nous: 'avions su', vous: 'aviez su', 'ils/elles': 'avaient su' },
      futur_simple: { je: 'saurai', tu: 'sauras', 'il/elle': 'saura', nous: 'saurons', vous: 'saurez', 'ils/elles': 'sauront' },
      futur_anterieur: { je: 'aurai su', tu: 'auras su', 'il/elle': 'aura su', nous: 'aurons su', vous: 'aurez su', 'ils/elles': 'auront su' },
      conditionnel_present: { je: 'saurais', tu: 'saurais', 'il/elle': 'saurait', nous: 'saurions', vous: 'sauriez', 'ils/elles': 'sauraient' },
      conditionnel_passe: { je: 'aurais su', tu: 'aurais su', 'il/elle': 'aurait su', nous: 'aurions su', vous: 'auriez su', 'ils/elles': 'auraient su' },
      subjonctif_present: { je: 'sache', tu: 'saches', 'il/elle': 'sache', nous: 'sachions', vous: 'sachiez', 'ils/elles': 'sachent' },
      subjonctif_imparfait: { je: 'susse', tu: 'susses', 'il/elle': 'sût', nous: 'sussions', vous: 'sussiez', 'ils/elles': 'sussent' },
      subjonctif_passe: { je: 'aie su', tu: 'aies su', 'il/elle': 'ait su', nous: 'ayons su', vous: 'ayez su', 'ils/elles': 'aient su' },
      subjonctif_plus_que_parfait: { je: 'eusse su', tu: 'eusses su', 'il/elle': 'eût su', nous: 'eussions su', vous: 'eussiez su', 'ils/elles': 'eussent su' },
      imperatif: { tu: 'sache', nous: 'sachons', vous: 'sachez' },
      futur_proche: { je: 'vais savoir', tu: 'vas savoir', 'il/elle': 'va savoir', nous: 'allons savoir', vous: 'allez savoir', 'ils/elles': 'vont savoir' },
    },
  },

  // ──────────────────────────────────────────────
  // 12. DONNER (regular -er)
  // ──────────────────────────────────────────────
  {
    infinitive: 'donner',
    translation: { en: 'to give', es: 'dar', fr: 'donner', de: 'geben' },
    isIrregular: false,
    conjugations: {
      present: { je: 'donne', tu: 'donnes', 'il/elle': 'donne', nous: 'donnons', vous: 'donnez', 'ils/elles': 'donnent' },
      passe_compose: { je: 'ai donné', tu: 'as donné', 'il/elle': 'a donné', nous: 'avons donné', vous: 'avez donné', 'ils/elles': 'ont donné' },
      imparfait: { je: 'donnais', tu: 'donnais', 'il/elle': 'donnait', nous: 'donnions', vous: 'donniez', 'ils/elles': 'donnaient' },
      passe_simple: { je: 'donnai', tu: 'donnas', 'il/elle': 'donna', nous: 'donnâmes', vous: 'donnâtes', 'ils/elles': 'donnèrent' },
      plus_que_parfait: { je: 'avais donné', tu: 'avais donné', 'il/elle': 'avait donné', nous: 'avions donné', vous: 'aviez donné', 'ils/elles': 'avaient donné' },
      futur_simple: { je: 'donnerai', tu: 'donneras', 'il/elle': 'donnera', nous: 'donnerons', vous: 'donnerez', 'ils/elles': 'donneront' },
      futur_anterieur: { je: 'aurai donné', tu: 'auras donné', 'il/elle': 'aura donné', nous: 'aurons donné', vous: 'aurez donné', 'ils/elles': 'auront donné' },
      conditionnel_present: { je: 'donnerais', tu: 'donnerais', 'il/elle': 'donnerait', nous: 'donnerions', vous: 'donneriez', 'ils/elles': 'donneraient' },
      conditionnel_passe: { je: 'aurais donné', tu: 'aurais donné', 'il/elle': 'aurait donné', nous: 'aurions donné', vous: 'auriez donné', 'ils/elles': 'auraient donné' },
      subjonctif_present: { je: 'donne', tu: 'donnes', 'il/elle': 'donne', nous: 'donnions', vous: 'donniez', 'ils/elles': 'donnent' },
      subjonctif_imparfait: { je: 'donnasse', tu: 'donnasses', 'il/elle': 'donnât', nous: 'donnassions', vous: 'donnassiez', 'ils/elles': 'donnassent' },
      subjonctif_passe: { je: 'aie donné', tu: 'aies donné', 'il/elle': 'ait donné', nous: 'ayons donné', vous: 'ayez donné', 'ils/elles': 'aient donné' },
      subjonctif_plus_que_parfait: { je: 'eusse donné', tu: 'eusses donné', 'il/elle': 'eût donné', nous: 'eussions donné', vous: 'eussiez donné', 'ils/elles': 'eussent donné' },
      imperatif: { tu: 'donne', nous: 'donnons', vous: 'donnez' },
      futur_proche: { je: 'vais donner', tu: 'vas donner', 'il/elle': 'va donner', nous: 'allons donner', vous: 'allez donner', 'ils/elles': 'vont donner' },
    },
  },

  // ──────────────────────────────────────────────
  // 13. TRAVAILLER (regular -er)
  // ──────────────────────────────────────────────
  {
    infinitive: 'travailler',
    translation: { en: 'to work', es: 'trabajar', fr: 'travailler', de: 'arbeiten' },
    isIrregular: false,
    conjugations: {
      present: { je: 'travaille', tu: 'travailles', 'il/elle': 'travaille', nous: 'travaillons', vous: 'travaillez', 'ils/elles': 'travaillent' },
      passe_compose: { je: 'ai travaillé', tu: 'as travaillé', 'il/elle': 'a travaillé', nous: 'avons travaillé', vous: 'avez travaillé', 'ils/elles': 'ont travaillé' },
      imparfait: { je: 'travaillais', tu: 'travaillais', 'il/elle': 'travaillait', nous: 'travaillions', vous: 'travailliez', 'ils/elles': 'travaillaient' },
      passe_simple: { je: 'travaillai', tu: 'travaillas', 'il/elle': 'travailla', nous: 'travaillâmes', vous: 'travaillâtes', 'ils/elles': 'travaillèrent' },
      plus_que_parfait: { je: 'avais travaillé', tu: 'avais travaillé', 'il/elle': 'avait travaillé', nous: 'avions travaillé', vous: 'aviez travaillé', 'ils/elles': 'avaient travaillé' },
      futur_simple: { je: 'travaillerai', tu: 'travailleras', 'il/elle': 'travaillera', nous: 'travaillerons', vous: 'travaillerez', 'ils/elles': 'travailleront' },
      futur_anterieur: { je: 'aurai travaillé', tu: 'auras travaillé', 'il/elle': 'aura travaillé', nous: 'aurons travaillé', vous: 'aurez travaillé', 'ils/elles': 'auront travaillé' },
      conditionnel_present: { je: 'travaillerais', tu: 'travaillerais', 'il/elle': 'travaillerait', nous: 'travaillerions', vous: 'travailleriez', 'ils/elles': 'travailleraient' },
      conditionnel_passe: { je: 'aurais travaillé', tu: 'aurais travaillé', 'il/elle': 'aurait travaillé', nous: 'aurions travaillé', vous: 'auriez travaillé', 'ils/elles': 'auraient travaillé' },
      subjonctif_present: { je: 'travaille', tu: 'travailles', 'il/elle': 'travaille', nous: 'travaillions', vous: 'travailliez', 'ils/elles': 'travaillent' },
      subjonctif_imparfait: { je: 'travaillasse', tu: 'travaillasses', 'il/elle': 'travaillât', nous: 'travaillassions', vous: 'travaillassiez', 'ils/elles': 'travaillassent' },
      subjonctif_passe: { je: 'aie travaillé', tu: 'aies travaillé', 'il/elle': 'ait travaillé', nous: 'ayons travaillé', vous: 'ayez travaillé', 'ils/elles': 'aient travaillé' },
      subjonctif_plus_que_parfait: { je: 'eusse travaillé', tu: 'eusses travaillé', 'il/elle': 'eût travaillé', nous: 'eussions travaillé', vous: 'eussiez travaillé', 'ils/elles': 'eussent travaillé' },
      imperatif: { tu: 'travaille', nous: 'travaillons', vous: 'travaillez' },
      futur_proche: { je: 'vais travailler', tu: 'vas travailler', 'il/elle': 'va travailler', nous: 'allons travailler', vous: 'allez travailler', 'ils/elles': 'vont travailler' },
    },
  },

  // ──────────────────────────────────────────────
  // 14. ECRIRE (irregular)
  // ──────────────────────────────────────────────
  {
    infinitive: 'écrire',
    translation: { en: 'to write', es: 'escribir', fr: 'écrire', de: 'schreiben' },
    isIrregular: true,
    conjugations: {
      present: { je: 'écris', tu: 'écris', 'il/elle': 'écrit', nous: 'écrivons', vous: 'écrivez', 'ils/elles': 'écrivent' },
      passe_compose: { je: 'ai écrit', tu: 'as écrit', 'il/elle': 'a écrit', nous: 'avons écrit', vous: 'avez écrit', 'ils/elles': 'ont écrit' },
      imparfait: { je: 'écrivais', tu: 'écrivais', 'il/elle': 'écrivait', nous: 'écrivions', vous: 'écriviez', 'ils/elles': 'écrivaient' },
      passe_simple: { je: 'écrivis', tu: 'écrivis', 'il/elle': 'écrivit', nous: 'écrivîmes', vous: 'écrivîtes', 'ils/elles': 'écrivirent' },
      plus_que_parfait: { je: 'avais écrit', tu: 'avais écrit', 'il/elle': 'avait écrit', nous: 'avions écrit', vous: 'aviez écrit', 'ils/elles': 'avaient écrit' },
      futur_simple: { je: 'écrirai', tu: 'écriras', 'il/elle': 'écrira', nous: 'écrirons', vous: 'écrirez', 'ils/elles': 'écriront' },
      futur_anterieur: { je: 'aurai écrit', tu: 'auras écrit', 'il/elle': 'aura écrit', nous: 'aurons écrit', vous: 'aurez écrit', 'ils/elles': 'auront écrit' },
      conditionnel_present: { je: 'écrirais', tu: 'écrirais', 'il/elle': 'écrirait', nous: 'écririons', vous: 'écririez', 'ils/elles': 'écriraient' },
      conditionnel_passe: { je: 'aurais écrit', tu: 'aurais écrit', 'il/elle': 'aurait écrit', nous: 'aurions écrit', vous: 'auriez écrit', 'ils/elles': 'auraient écrit' },
      subjonctif_present: { je: 'écrive', tu: 'écrives', 'il/elle': 'écrive', nous: 'écrivions', vous: 'écriviez', 'ils/elles': 'écrivent' },
      subjonctif_imparfait: { je: 'écrivisse', tu: 'écrivisses', 'il/elle': 'écrivît', nous: 'écrivissions', vous: 'écrivissiez', 'ils/elles': 'écrivissent' },
      subjonctif_passe: { je: 'aie écrit', tu: 'aies écrit', 'il/elle': 'ait écrit', nous: 'ayons écrit', vous: 'ayez écrit', 'ils/elles': 'aient écrit' },
      subjonctif_plus_que_parfait: { je: 'eusse écrit', tu: 'eusses écrit', 'il/elle': 'eût écrit', nous: 'eussions écrit', vous: 'eussiez écrit', 'ils/elles': 'eussent écrit' },
      imperatif: { tu: 'écris', nous: 'écrivons', vous: 'écrivez' },
      futur_proche: { je: 'vais écrire', tu: 'vas écrire', 'il/elle': 'va écrire', nous: 'allons écrire', vous: 'allez écrire', 'ils/elles': 'vont écrire' },
    },
  },

  // ──────────────────────────────────────────────
  // 15. VENIR (irregular, auxiliary: être)
  // ──────────────────────────────────────────────
  {
    infinitive: 'venir',
    translation: { en: 'to come', es: 'venir', fr: 'venir', de: 'kommen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'viens', tu: 'viens', 'il/elle': 'vient', nous: 'venons', vous: 'venez', 'ils/elles': 'viennent' },
      passe_compose: { je: 'suis venu', tu: 'es venu', 'il/elle': 'est venu', nous: 'sommes venus', vous: 'êtes venus', 'ils/elles': 'sont venus' },
      imparfait: { je: 'venais', tu: 'venais', 'il/elle': 'venait', nous: 'venions', vous: 'veniez', 'ils/elles': 'venaient' },
      passe_simple: { je: 'vins', tu: 'vins', 'il/elle': 'vint', nous: 'vînmes', vous: 'vîntes', 'ils/elles': 'vinrent' },
      plus_que_parfait: { je: 'étais venu', tu: 'étais venu', 'il/elle': 'était venu', nous: 'étions venus', vous: 'étiez venus', 'ils/elles': 'étaient venus' },
      futur_simple: { je: 'viendrai', tu: 'viendras', 'il/elle': 'viendra', nous: 'viendrons', vous: 'viendrez', 'ils/elles': 'viendront' },
      futur_anterieur: { je: 'serai venu', tu: 'seras venu', 'il/elle': 'sera venu', nous: 'serons venus', vous: 'serez venus', 'ils/elles': 'seront venus' },
      conditionnel_present: { je: 'viendrais', tu: 'viendrais', 'il/elle': 'viendrait', nous: 'viendrions', vous: 'viendriez', 'ils/elles': 'viendraient' },
      conditionnel_passe: { je: 'serais venu', tu: 'serais venu', 'il/elle': 'serait venu', nous: 'serions venus', vous: 'seriez venus', 'ils/elles': 'seraient venus' },
      subjonctif_present: { je: 'vienne', tu: 'viennes', 'il/elle': 'vienne', nous: 'venions', vous: 'veniez', 'ils/elles': 'viennent' },
      subjonctif_imparfait: { je: 'vinsse', tu: 'vinsses', 'il/elle': 'vînt', nous: 'vinssions', vous: 'vinssiez', 'ils/elles': 'vinssent' },
      subjonctif_passe: { je: 'sois venu', tu: 'sois venu', 'il/elle': 'soit venu', nous: 'soyons venus', vous: 'soyez venus', 'ils/elles': 'soient venus' },
      subjonctif_plus_que_parfait: { je: 'fusse venu', tu: 'fusses venu', 'il/elle': 'fût venu', nous: 'fussions venus', vous: 'fussiez venus', 'ils/elles': 'fussent venus' },
      imperatif: { tu: 'viens', nous: 'venons', vous: 'venez' },
      futur_proche: { je: 'vais venir', tu: 'vas venir', 'il/elle': 'va venir', nous: 'allons venir', vous: 'allez venir', 'ils/elles': 'vont venir' },
    },
  },
  // ──────────────────────────────────────────────
  // 16. PRENDRE (irregular)
  // ──────────────────────────────────────────────
  {
    infinitive: 'prendre',
    translation: { en: 'to take', es: 'tomar', fr: 'prendre', de: 'nehmen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'prends', tu: 'prends', 'il/elle': 'prend', nous: 'prenons', vous: 'prenez', 'ils/elles': 'prennent' },
      passe_compose: { je: 'ai pris', tu: 'as pris', 'il/elle': 'a pris', nous: 'avons pris', vous: 'avez pris', 'ils/elles': 'ont pris' },
      imparfait: { je: 'prenais', tu: 'prenais', 'il/elle': 'prenait', nous: 'prenions', vous: 'preniez', 'ils/elles': 'prenaient' },
      passe_simple: { je: 'pris', tu: 'pris', 'il/elle': 'prit', nous: 'prîmes', vous: 'prîtes', 'ils/elles': 'prirent' },
      plus_que_parfait: { je: 'avais pris', tu: 'avais pris', 'il/elle': 'avait pris', nous: 'avions pris', vous: 'aviez pris', 'ils/elles': 'avaient pris' },
      futur_simple: { je: 'prendrai', tu: 'prendras', 'il/elle': 'prendra', nous: 'prendrons', vous: 'prendrez', 'ils/elles': 'prendront' },
      futur_anterieur: { je: 'aurai pris', tu: 'auras pris', 'il/elle': 'aura pris', nous: 'aurons pris', vous: 'aurez pris', 'ils/elles': 'auront pris' },
      conditionnel_present: { je: 'prendrais', tu: 'prendrais', 'il/elle': 'prendrait', nous: 'prendrions', vous: 'prendriez', 'ils/elles': 'prendraient' },
      conditionnel_passe: { je: 'aurais pris', tu: 'aurais pris', 'il/elle': 'aurait pris', nous: 'aurions pris', vous: 'auriez pris', 'ils/elles': 'auraient pris' },
      subjonctif_present: { je: 'prenne', tu: 'prennes', 'il/elle': 'prenne', nous: 'prenions', vous: 'preniez', 'ils/elles': 'prennent' },
      subjonctif_imparfait: { je: 'prisse', tu: 'prisses', 'il/elle': 'prît', nous: 'prissions', vous: 'prissiez', 'ils/elles': 'prissent' },
      subjonctif_passe: { je: 'aie pris', tu: 'aies pris', 'il/elle': 'ait pris', nous: 'ayons pris', vous: 'ayez pris', 'ils/elles': 'aient pris' },
      subjonctif_plus_que_parfait: { je: 'eusse pris', tu: 'eusses pris', 'il/elle': 'eût pris', nous: 'eussions pris', vous: 'eussiez pris', 'ils/elles': 'eussent pris' },
      imperatif: { tu: 'prends', nous: 'prenons', vous: 'prenez' },
      futur_proche: { je: 'vais prendre', tu: 'vas prendre', 'il/elle': 'va prendre', nous: 'allons prendre', vous: 'allez prendre', 'ils/elles': 'vont prendre' },
    },
  },
  // ──────────────────────────────────────────────
  // 17. DEVOIR (irregular)
  // ──────────────────────────────────────────────
  {
    infinitive: 'devoir',
    translation: { en: 'to must/owe', es: 'deber', fr: 'devoir', de: 'muessen/schulden' },
    isIrregular: true,
    conjugations: {
      present: { je: 'dois', tu: 'dois', 'il/elle': 'doit', nous: 'devons', vous: 'devez', 'ils/elles': 'doivent' },
      passe_compose: { je: 'ai dû', tu: 'as dû', 'il/elle': 'a dû', nous: 'avons dû', vous: 'avez dû', 'ils/elles': 'ont dû' },
      imparfait: { je: 'devais', tu: 'devais', 'il/elle': 'devait', nous: 'devions', vous: 'deviez', 'ils/elles': 'devaient' },
      passe_simple: { je: 'dus', tu: 'dus', 'il/elle': 'dut', nous: 'dûmes', vous: 'dûtes', 'ils/elles': 'durent' },
      plus_que_parfait: { je: 'avais dû', tu: 'avais dû', 'il/elle': 'avait dû', nous: 'avions dû', vous: 'aviez dû', 'ils/elles': 'avaient dû' },
      futur_simple: { je: 'devrai', tu: 'devras', 'il/elle': 'devra', nous: 'devrons', vous: 'devrez', 'ils/elles': 'devront' },
      futur_anterieur: { je: 'aurai dû', tu: 'auras dû', 'il/elle': 'aura dû', nous: 'aurons dû', vous: 'aurez dû', 'ils/elles': 'auront dû' },
      conditionnel_present: { je: 'devrais', tu: 'devrais', 'il/elle': 'devrait', nous: 'devrions', vous: 'devriez', 'ils/elles': 'devraient' },
      conditionnel_passe: { je: 'aurais dû', tu: 'aurais dû', 'il/elle': 'aurait dû', nous: 'aurions dû', vous: 'auriez dû', 'ils/elles': 'auraient dû' },
      subjonctif_present: { je: 'doive', tu: 'doives', 'il/elle': 'doive', nous: 'devions', vous: 'deviez', 'ils/elles': 'doivent' },
      subjonctif_imparfait: { je: 'dusse', tu: 'dusses', 'il/elle': 'dût', nous: 'dussions', vous: 'dussiez', 'ils/elles': 'dussent' },
      subjonctif_passe: { je: 'aie dû', tu: 'aies dû', 'il/elle': 'ait dû', nous: 'ayons dû', vous: 'ayez dû', 'ils/elles': 'aient dû' },
      subjonctif_plus_que_parfait: { je: 'eusse dû', tu: 'eusses dû', 'il/elle': 'eût dû', nous: 'eussions dû', vous: 'eussiez dû', 'ils/elles': 'eussent dû' },
      imperatif: { tu: 'dois', nous: 'devons', vous: 'devez' },
      futur_proche: { je: 'vais devoir', tu: 'vas devoir', 'il/elle': 'va devoir', nous: 'allons devoir', vous: 'allez devoir', 'ils/elles': 'vont devoir' },
    },
  },
  // ──────────────────────────────────────────────
  // 18. VOIR (irregular)
  // ──────────────────────────────────────────────
  {
    infinitive: 'voir',
    translation: { en: 'to see', es: 'ver', fr: 'voir', de: 'sehen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'vois', tu: 'vois', 'il/elle': 'voit', nous: 'voyons', vous: 'voyez', 'ils/elles': 'voient' },
      passe_compose: { je: 'ai vu', tu: 'as vu', 'il/elle': 'a vu', nous: 'avons vu', vous: 'avez vu', 'ils/elles': 'ont vu' },
      imparfait: { je: 'voyais', tu: 'voyais', 'il/elle': 'voyait', nous: 'voyions', vous: 'voyiez', 'ils/elles': 'voyaient' },
      passe_simple: { je: 'vis', tu: 'vis', 'il/elle': 'vit', nous: 'vîmes', vous: 'vîtes', 'ils/elles': 'virent' },
      plus_que_parfait: { je: 'avais vu', tu: 'avais vu', 'il/elle': 'avait vu', nous: 'avions vu', vous: 'aviez vu', 'ils/elles': 'avaient vu' },
      futur_simple: { je: 'verrai', tu: 'verras', 'il/elle': 'verra', nous: 'verrons', vous: 'verrez', 'ils/elles': 'verront' },
      futur_anterieur: { je: 'aurai vu', tu: 'auras vu', 'il/elle': 'aura vu', nous: 'aurons vu', vous: 'aurez vu', 'ils/elles': 'auront vu' },
      conditionnel_present: { je: 'verrais', tu: 'verrais', 'il/elle': 'verrait', nous: 'verrions', vous: 'verriez', 'ils/elles': 'verraient' },
      conditionnel_passe: { je: 'aurais vu', tu: 'aurais vu', 'il/elle': 'aurait vu', nous: 'aurions vu', vous: 'auriez vu', 'ils/elles': 'auraient vu' },
      subjonctif_present: { je: 'voie', tu: 'voies', 'il/elle': 'voie', nous: 'voyions', vous: 'voyiez', 'ils/elles': 'voient' },
      subjonctif_imparfait: { je: 'visse', tu: 'visses', 'il/elle': 'vît', nous: 'vissions', vous: 'vissiez', 'ils/elles': 'vissent' },
      subjonctif_passe: { je: 'aie vu', tu: 'aies vu', 'il/elle': 'ait vu', nous: 'ayons vu', vous: 'ayez vu', 'ils/elles': 'aient vu' },
      subjonctif_plus_que_parfait: { je: 'eusse vu', tu: 'eusses vu', 'il/elle': 'eût vu', nous: 'eussions vu', vous: 'eussiez vu', 'ils/elles': 'eussent vu' },
      imperatif: { tu: 'vois', nous: 'voyons', vous: 'voyez' },
      futur_proche: { je: 'vais voir', tu: 'vas voir', 'il/elle': 'va voir', nous: 'allons voir', vous: 'allez voir', 'ils/elles': 'vont voir' },
    },
  },
  // ──────────────────────────────────────────────
  // 19. LIRE (irregular)
  // ──────────────────────────────────────────────
  {
    infinitive: 'lire',
    translation: { en: 'to read', es: 'leer', fr: 'lire', de: 'lesen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'lis', tu: 'lis', 'il/elle': 'lit', nous: 'lisons', vous: 'lisez', 'ils/elles': 'lisent' },
      passe_compose: { je: 'ai lu', tu: 'as lu', 'il/elle': 'a lu', nous: 'avons lu', vous: 'avez lu', 'ils/elles': 'ont lu' },
      imparfait: { je: 'lisais', tu: 'lisais', 'il/elle': 'lisait', nous: 'lisions', vous: 'lisiez', 'ils/elles': 'lisaient' },
      passe_simple: { je: 'lus', tu: 'lus', 'il/elle': 'lut', nous: 'lûmes', vous: 'lûtes', 'ils/elles': 'lurent' },
      plus_que_parfait: { je: 'avais lu', tu: 'avais lu', 'il/elle': 'avait lu', nous: 'avions lu', vous: 'aviez lu', 'ils/elles': 'avaient lu' },
      futur_simple: { je: 'lirai', tu: 'liras', 'il/elle': 'lira', nous: 'lirons', vous: 'lirez', 'ils/elles': 'liront' },
      futur_anterieur: { je: 'aurai lu', tu: 'auras lu', 'il/elle': 'aura lu', nous: 'aurons lu', vous: 'aurez lu', 'ils/elles': 'auront lu' },
      conditionnel_present: { je: 'lirais', tu: 'lirais', 'il/elle': 'lirait', nous: 'lirions', vous: 'liriez', 'ils/elles': 'liraient' },
      conditionnel_passe: { je: 'aurais lu', tu: 'aurais lu', 'il/elle': 'aurait lu', nous: 'aurions lu', vous: 'auriez lu', 'ils/elles': 'auraient lu' },
      subjonctif_present: { je: 'lise', tu: 'lises', 'il/elle': 'lise', nous: 'lisions', vous: 'lisiez', 'ils/elles': 'lisent' },
      subjonctif_imparfait: { je: 'lusse', tu: 'lusses', 'il/elle': 'lût', nous: 'lussions', vous: 'lussiez', 'ils/elles': 'lussent' },
      subjonctif_passe: { je: 'aie lu', tu: 'aies lu', 'il/elle': 'ait lu', nous: 'ayons lu', vous: 'ayez lu', 'ils/elles': 'aient lu' },
      subjonctif_plus_que_parfait: { je: 'eusse lu', tu: 'eusses lu', 'il/elle': 'eût lu', nous: 'eussions lu', vous: 'eussiez lu', 'ils/elles': 'eussent lu' },
      imperatif: { tu: 'lis', nous: 'lisons', vous: 'lisez' },
      futur_proche: { je: 'vais lire', tu: 'vas lire', 'il/elle': 'va lire', nous: 'allons lire', vous: 'allez lire', 'ils/elles': 'vont lire' },
    },
  },
  // ──────────────────────────────────────────────
  // 20. METTRE (irregular)
  // ──────────────────────────────────────────────
  {
    infinitive: 'mettre',
    translation: { en: 'to put', es: 'poner', fr: 'mettre', de: 'stellen/legen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'mets', tu: 'mets', 'il/elle': 'met', nous: 'mettons', vous: 'mettez', 'ils/elles': 'mettent' },
      passe_compose: { je: 'ai mis', tu: 'as mis', 'il/elle': 'a mis', nous: 'avons mis', vous: 'avez mis', 'ils/elles': 'ont mis' },
      imparfait: { je: 'mettais', tu: 'mettais', 'il/elle': 'mettait', nous: 'mettions', vous: 'mettiez', 'ils/elles': 'mettaient' },
      passe_simple: { je: 'mis', tu: 'mis', 'il/elle': 'mit', nous: 'mîmes', vous: 'mîtes', 'ils/elles': 'mirent' },
      plus_que_parfait: { je: 'avais mis', tu: 'avais mis', 'il/elle': 'avait mis', nous: 'avions mis', vous: 'aviez mis', 'ils/elles': 'avaient mis' },
      futur_simple: { je: 'mettrai', tu: 'mettras', 'il/elle': 'mettra', nous: 'mettrons', vous: 'mettrez', 'ils/elles': 'mettront' },
      futur_anterieur: { je: 'aurai mis', tu: 'auras mis', 'il/elle': 'aura mis', nous: 'aurons mis', vous: 'aurez mis', 'ils/elles': 'auront mis' },
      conditionnel_present: { je: 'mettrais', tu: 'mettrais', 'il/elle': 'mettrait', nous: 'mettrions', vous: 'mettriez', 'ils/elles': 'mettraient' },
      conditionnel_passe: { je: 'aurais mis', tu: 'aurais mis', 'il/elle': 'aurait mis', nous: 'aurions mis', vous: 'auriez mis', 'ils/elles': 'auraient mis' },
      subjonctif_present: { je: 'mette', tu: 'mettes', 'il/elle': 'mette', nous: 'mettions', vous: 'mettiez', 'ils/elles': 'mettent' },
      subjonctif_imparfait: { je: 'misse', tu: 'misses', 'il/elle': 'mît', nous: 'missions', vous: 'missiez', 'ils/elles': 'missent' },
      subjonctif_passe: { je: 'aie mis', tu: 'aies mis', 'il/elle': 'ait mis', nous: 'ayons mis', vous: 'ayez mis', 'ils/elles': 'aient mis' },
      subjonctif_plus_que_parfait: { je: 'eusse mis', tu: 'eusses mis', 'il/elle': 'eût mis', nous: 'eussions mis', vous: 'eussiez mis', 'ils/elles': 'eussent mis' },
      imperatif: { tu: 'mets', nous: 'mettons', vous: 'mettez' },
      futur_proche: { je: 'vais mettre', tu: 'vas mettre', 'il/elle': 'va mettre', nous: 'allons mettre', vous: 'allez mettre', 'ils/elles': 'vont mettre' },
    },
  },

  // ──────────────────────────────────────────────
  // 21. DORMIR (irregular 3rd group)
  // ──────────────────────────────────────────────
  {
    infinitive: 'dormir',
    translation: { en: 'to sleep', es: 'dormir', fr: 'dormir', de: 'schlafen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'dors', tu: 'dors', 'il/elle': 'dort', nous: 'dormons', vous: 'dormez', 'ils/elles': 'dorment' },
      passe_compose: { je: 'ai dormi', tu: 'as dormi', 'il/elle': 'a dormi', nous: 'avons dormi', vous: 'avez dormi', 'ils/elles': 'ont dormi' },
      imparfait: { je: 'dormais', tu: 'dormais', 'il/elle': 'dormait', nous: 'dormions', vous: 'dormiez', 'ils/elles': 'dormaient' },
      passe_simple: { je: 'dormis', tu: 'dormis', 'il/elle': 'dormit', nous: 'dormîmes', vous: 'dormîtes', 'ils/elles': 'dormirent' },
      plus_que_parfait: { je: 'avais dormi', tu: 'avais dormi', 'il/elle': 'avait dormi', nous: 'avions dormi', vous: 'aviez dormi', 'ils/elles': 'avaient dormi' },
      futur_simple: { je: 'dormirai', tu: 'dormiras', 'il/elle': 'dormira', nous: 'dormirons', vous: 'dormirez', 'ils/elles': 'dormiront' },
      futur_anterieur: { je: 'aurai dormi', tu: 'auras dormi', 'il/elle': 'aura dormi', nous: 'aurons dormi', vous: 'aurez dormi', 'ils/elles': 'auront dormi' },
      conditionnel_present: { je: 'dormirais', tu: 'dormirais', 'il/elle': 'dormirait', nous: 'dormirions', vous: 'dormiriez', 'ils/elles': 'dormiraient' },
      conditionnel_passe: { je: 'aurais dormi', tu: 'aurais dormi', 'il/elle': 'aurait dormi', nous: 'aurions dormi', vous: 'auriez dormi', 'ils/elles': 'auraient dormi' },
      subjonctif_present: { je: 'dorme', tu: 'dormes', 'il/elle': 'dorme', nous: 'dormions', vous: 'dormiez', 'ils/elles': 'dorment' },
      subjonctif_imparfait: { je: 'dormisse', tu: 'dormisses', 'il/elle': 'dormît', nous: 'dormissions', vous: 'dormissiez', 'ils/elles': 'dormissent' },
      subjonctif_passe: { je: 'aie dormi', tu: 'aies dormi', 'il/elle': 'ait dormi', nous: 'ayons dormi', vous: 'ayez dormi', 'ils/elles': 'aient dormi' },
      subjonctif_plus_que_parfait: { je: 'eusse dormi', tu: 'eusses dormi', 'il/elle': 'eût dormi', nous: 'eussions dormi', vous: 'eussiez dormi', 'ils/elles': 'eussent dormi' },
      imperatif: { tu: 'dors', nous: 'dormons', vous: 'dormez' },
      futur_proche: { je: 'vais dormir', tu: 'vas dormir', 'il/elle': 'va dormir', nous: 'allons dormir', vous: 'allez dormir', 'ils/elles': 'vont dormir' },
    },
  },

  // ──────────────────────────────────────────────
  // 22. SENTIR (irregular 3rd group)
  // ──────────────────────────────────────────────
  {
    infinitive: 'sentir',
    translation: { en: 'to feel', es: 'sentir', fr: 'sentir', de: 'fühlen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'sens', tu: 'sens', 'il/elle': 'sent', nous: 'sentons', vous: 'sentez', 'ils/elles': 'sentent' },
      passe_compose: { je: 'ai senti', tu: 'as senti', 'il/elle': 'a senti', nous: 'avons senti', vous: 'avez senti', 'ils/elles': 'ont senti' },
      imparfait: { je: 'sentais', tu: 'sentais', 'il/elle': 'sentait', nous: 'sentions', vous: 'sentiez', 'ils/elles': 'sentaient' },
      passe_simple: { je: 'sentis', tu: 'sentis', 'il/elle': 'sentit', nous: 'sentîmes', vous: 'sentîtes', 'ils/elles': 'sentirent' },
      plus_que_parfait: { je: 'avais senti', tu: 'avais senti', 'il/elle': 'avait senti', nous: 'avions senti', vous: 'aviez senti', 'ils/elles': 'avaient senti' },
      futur_simple: { je: 'sentirai', tu: 'sentiras', 'il/elle': 'sentira', nous: 'sentirons', vous: 'sentirez', 'ils/elles': 'sentiront' },
      futur_anterieur: { je: 'aurai senti', tu: 'auras senti', 'il/elle': 'aura senti', nous: 'aurons senti', vous: 'aurez senti', 'ils/elles': 'auront senti' },
      conditionnel_present: { je: 'sentirais', tu: 'sentirais', 'il/elle': 'sentirait', nous: 'sentirions', vous: 'sentiriez', 'ils/elles': 'sentiraient' },
      conditionnel_passe: { je: 'aurais senti', tu: 'aurais senti', 'il/elle': 'aurait senti', nous: 'aurions senti', vous: 'auriez senti', 'ils/elles': 'auraient senti' },
      subjonctif_present: { je: 'sente', tu: 'sentes', 'il/elle': 'sente', nous: 'sentions', vous: 'sentiez', 'ils/elles': 'sentent' },
      subjonctif_imparfait: { je: 'sentisse', tu: 'sentisses', 'il/elle': 'sentît', nous: 'sentissions', vous: 'sentissiez', 'ils/elles': 'sentissent' },
      subjonctif_passe: { je: 'aie senti', tu: 'aies senti', 'il/elle': 'ait senti', nous: 'ayons senti', vous: 'ayez senti', 'ils/elles': 'aient senti' },
      subjonctif_plus_que_parfait: { je: 'eusse senti', tu: 'eusses senti', 'il/elle': 'eût senti', nous: 'eussions senti', vous: 'eussiez senti', 'ils/elles': 'eussent senti' },
      imperatif: { tu: 'sens', nous: 'sentons', vous: 'sentez' },
      futur_proche: { je: 'vais sentir', tu: 'vas sentir', 'il/elle': 'va sentir', nous: 'allons sentir', vous: 'allez sentir', 'ils/elles': 'vont sentir' },
    },
  },

  // ──────────────────────────────────────────────
  // 23. CROIRE (irregular 3rd group)
  // ──────────────────────────────────────────────
  {
    infinitive: 'croire',
    translation: { en: 'to believe', es: 'creer', fr: 'croire', de: 'glauben' },
    isIrregular: true,
    conjugations: {
      present: { je: 'crois', tu: 'crois', 'il/elle': 'croit', nous: 'croyons', vous: 'croyez', 'ils/elles': 'croient' },
      passe_compose: { je: 'ai cru', tu: 'as cru', 'il/elle': 'a cru', nous: 'avons cru', vous: 'avez cru', 'ils/elles': 'ont cru' },
      imparfait: { je: 'croyais', tu: 'croyais', 'il/elle': 'croyait', nous: 'croyions', vous: 'croyiez', 'ils/elles': 'croyaient' },
      passe_simple: { je: 'crus', tu: 'crus', 'il/elle': 'crut', nous: 'crûmes', vous: 'crûtes', 'ils/elles': 'crurent' },
      plus_que_parfait: { je: 'avais cru', tu: 'avais cru', 'il/elle': 'avait cru', nous: 'avions cru', vous: 'aviez cru', 'ils/elles': 'avaient cru' },
      futur_simple: { je: 'croirai', tu: 'croiras', 'il/elle': 'croira', nous: 'croirons', vous: 'croirez', 'ils/elles': 'croiront' },
      futur_anterieur: { je: 'aurai cru', tu: 'auras cru', 'il/elle': 'aura cru', nous: 'aurons cru', vous: 'aurez cru', 'ils/elles': 'auront cru' },
      conditionnel_present: { je: 'croirais', tu: 'croirais', 'il/elle': 'croirait', nous: 'croirions', vous: 'croiriez', 'ils/elles': 'croiraient' },
      conditionnel_passe: { je: 'aurais cru', tu: 'aurais cru', 'il/elle': 'aurait cru', nous: 'aurions cru', vous: 'auriez cru', 'ils/elles': 'auraient cru' },
      subjonctif_present: { je: 'croie', tu: 'croies', 'il/elle': 'croie', nous: 'croyions', vous: 'croyiez', 'ils/elles': 'croient' },
      subjonctif_imparfait: { je: 'crusse', tu: 'crusses', 'il/elle': 'crût', nous: 'crussions', vous: 'crussiez', 'ils/elles': 'crussent' },
      subjonctif_passe: { je: 'aie cru', tu: 'aies cru', 'il/elle': 'ait cru', nous: 'ayons cru', vous: 'ayez cru', 'ils/elles': 'aient cru' },
      subjonctif_plus_que_parfait: { je: 'eusse cru', tu: 'eusses cru', 'il/elle': 'eût cru', nous: 'eussions cru', vous: 'eussiez cru', 'ils/elles': 'eussent cru' },
      imperatif: { tu: 'crois', nous: 'croyons', vous: 'croyez' },
      futur_proche: { je: 'vais croire', tu: 'vas croire', 'il/elle': 'va croire', nous: 'allons croire', vous: 'allez croire', 'ils/elles': 'vont croire' },
    },
  },

  // ──────────────────────────────────────────────
  // 24. SUIVRE (irregular 3rd group)
  // ──────────────────────────────────────────────
  {
    infinitive: 'suivre',
    translation: { en: 'to follow', es: 'seguir', fr: 'suivre', de: 'folgen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'suis', tu: 'suis', 'il/elle': 'suit', nous: 'suivons', vous: 'suivez', 'ils/elles': 'suivent' },
      passe_compose: { je: 'ai suivi', tu: 'as suivi', 'il/elle': 'a suivi', nous: 'avons suivi', vous: 'avez suivi', 'ils/elles': 'ont suivi' },
      imparfait: { je: 'suivais', tu: 'suivais', 'il/elle': 'suivait', nous: 'suivions', vous: 'suiviez', 'ils/elles': 'suivaient' },
      passe_simple: { je: 'suivis', tu: 'suivis', 'il/elle': 'suivit', nous: 'suivîmes', vous: 'suivîtes', 'ils/elles': 'suivirent' },
      plus_que_parfait: { je: 'avais suivi', tu: 'avais suivi', 'il/elle': 'avait suivi', nous: 'avions suivi', vous: 'aviez suivi', 'ils/elles': 'avaient suivi' },
      futur_simple: { je: 'suivrai', tu: 'suivras', 'il/elle': 'suivra', nous: 'suivrons', vous: 'suivrez', 'ils/elles': 'suivront' },
      futur_anterieur: { je: 'aurai suivi', tu: 'auras suivi', 'il/elle': 'aura suivi', nous: 'aurons suivi', vous: 'aurez suivi', 'ils/elles': 'auront suivi' },
      conditionnel_present: { je: 'suivrais', tu: 'suivrais', 'il/elle': 'suivrait', nous: 'suivrions', vous: 'suivriez', 'ils/elles': 'suivraient' },
      conditionnel_passe: { je: 'aurais suivi', tu: 'aurais suivi', 'il/elle': 'aurait suivi', nous: 'aurions suivi', vous: 'auriez suivi', 'ils/elles': 'auraient suivi' },
      subjonctif_present: { je: 'suive', tu: 'suives', 'il/elle': 'suive', nous: 'suivions', vous: 'suiviez', 'ils/elles': 'suivent' },
      subjonctif_imparfait: { je: 'suivisse', tu: 'suivisses', 'il/elle': 'suivît', nous: 'suivissions', vous: 'suivissiez', 'ils/elles': 'suivissent' },
      subjonctif_passe: { je: 'aie suivi', tu: 'aies suivi', 'il/elle': 'ait suivi', nous: 'ayons suivi', vous: 'ayez suivi', 'ils/elles': 'aient suivi' },
      subjonctif_plus_que_parfait: { je: 'eusse suivi', tu: 'eusses suivi', 'il/elle': 'eût suivi', nous: 'eussions suivi', vous: 'eussiez suivi', 'ils/elles': 'eussent suivi' },
      imperatif: { tu: 'suis', nous: 'suivons', vous: 'suivez' },
      futur_proche: { je: 'vais suivre', tu: 'vas suivre', 'il/elle': 'va suivre', nous: 'allons suivre', vous: 'allez suivre', 'ils/elles': 'vont suivre' },
    },
  },

  // ──────────────────────────────────────────────
  // 25. CONNAÎTRE (irregular 3rd group)
  // ──────────────────────────────────────────────
  {
    infinitive: 'connaître',
    translation: { en: 'to know', es: 'conocer', fr: 'connaître', de: 'kennen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'connais', tu: 'connais', 'il/elle': 'connaît', nous: 'connaissons', vous: 'connaissez', 'ils/elles': 'connaissent' },
      passe_compose: { je: 'ai connu', tu: 'as connu', 'il/elle': 'a connu', nous: 'avons connu', vous: 'avez connu', 'ils/elles': 'ont connu' },
      imparfait: { je: 'connaissais', tu: 'connaissais', 'il/elle': 'connaissait', nous: 'connaissions', vous: 'connaissiez', 'ils/elles': 'connaissaient' },
      passe_simple: { je: 'connus', tu: 'connus', 'il/elle': 'connut', nous: 'connûmes', vous: 'connûtes', 'ils/elles': 'connurent' },
      plus_que_parfait: { je: 'avais connu', tu: 'avais connu', 'il/elle': 'avait connu', nous: 'avions connu', vous: 'aviez connu', 'ils/elles': 'avaient connu' },
      futur_simple: { je: 'connaîtrai', tu: 'connaîtras', 'il/elle': 'connaîtra', nous: 'connaîtrons', vous: 'connaîtrez', 'ils/elles': 'connaîtront' },
      futur_anterieur: { je: 'aurai connu', tu: 'auras connu', 'il/elle': 'aura connu', nous: 'aurons connu', vous: 'aurez connu', 'ils/elles': 'auront connu' },
      conditionnel_present: { je: 'connaîtrais', tu: 'connaîtrais', 'il/elle': 'connaîtrait', nous: 'connaîtrions', vous: 'connaîtriez', 'ils/elles': 'connaîtraient' },
      conditionnel_passe: { je: 'aurais connu', tu: 'aurais connu', 'il/elle': 'aurait connu', nous: 'aurions connu', vous: 'auriez connu', 'ils/elles': 'auraient connu' },
      subjonctif_present: { je: 'connaisse', tu: 'connaisses', 'il/elle': 'connaisse', nous: 'connaissions', vous: 'connaissiez', 'ils/elles': 'connaissent' },
      subjonctif_imparfait: { je: 'connusse', tu: 'connusses', 'il/elle': 'connût', nous: 'connussions', vous: 'connussiez', 'ils/elles': 'connussent' },
      subjonctif_passe: { je: 'aie connu', tu: 'aies connu', 'il/elle': 'ait connu', nous: 'ayons connu', vous: 'ayez connu', 'ils/elles': 'aient connu' },
      subjonctif_plus_que_parfait: { je: 'eusse connu', tu: 'eusses connu', 'il/elle': 'eût connu', nous: 'eussions connu', vous: 'eussiez connu', 'ils/elles': 'eussent connu' },
      imperatif: { tu: 'connais', nous: 'connaissons', vous: 'connaissez' },
      futur_proche: { je: 'vais connaître', tu: 'vas connaître', 'il/elle': 'va connaître', nous: 'allons connaître', vous: 'allez connaître', 'ils/elles': 'vont connaître' },
    },
  },

  // ──────────────────────────────────────────────
  // 26. SORTIR (irregular 3rd group, être aux.)
  // ──────────────────────────────────────────────
  {
    infinitive: 'sortir',
    translation: { en: 'to go out', es: 'salir', fr: 'sortir', de: 'ausgehen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'sors', tu: 'sors', 'il/elle': 'sort', nous: 'sortons', vous: 'sortez', 'ils/elles': 'sortent' },
      passe_compose: { je: 'suis sorti', tu: 'es sorti', 'il/elle': 'est sorti', nous: 'sommes sortis', vous: 'êtes sortis', 'ils/elles': 'sont sortis' },
      imparfait: { je: 'sortais', tu: 'sortais', 'il/elle': 'sortait', nous: 'sortions', vous: 'sortiez', 'ils/elles': 'sortaient' },
      passe_simple: { je: 'sortis', tu: 'sortis', 'il/elle': 'sortit', nous: 'sortîmes', vous: 'sortîtes', 'ils/elles': 'sortirent' },
      plus_que_parfait: { je: 'étais sorti', tu: 'étais sorti', 'il/elle': 'était sorti', nous: 'étions sortis', vous: 'étiez sortis', 'ils/elles': 'étaient sortis' },
      futur_simple: { je: 'sortirai', tu: 'sortiras', 'il/elle': 'sortira', nous: 'sortirons', vous: 'sortirez', 'ils/elles': 'sortiront' },
      futur_anterieur: { je: 'serai sorti', tu: 'seras sorti', 'il/elle': 'sera sorti', nous: 'serons sortis', vous: 'serez sortis', 'ils/elles': 'seront sortis' },
      conditionnel_present: { je: 'sortirais', tu: 'sortirais', 'il/elle': 'sortirait', nous: 'sortirions', vous: 'sortiriez', 'ils/elles': 'sortiraient' },
      conditionnel_passe: { je: 'serais sorti', tu: 'serais sorti', 'il/elle': 'serait sorti', nous: 'serions sortis', vous: 'seriez sortis', 'ils/elles': 'seraient sortis' },
      subjonctif_present: { je: 'sorte', tu: 'sortes', 'il/elle': 'sorte', nous: 'sortions', vous: 'sortiez', 'ils/elles': 'sortent' },
      subjonctif_imparfait: { je: 'sortisse', tu: 'sortisses', 'il/elle': 'sortît', nous: 'sortissions', vous: 'sortissiez', 'ils/elles': 'sortissent' },
      subjonctif_passe: { je: 'sois sorti', tu: 'sois sorti', 'il/elle': 'soit sorti', nous: 'soyons sortis', vous: 'soyez sortis', 'ils/elles': 'soient sortis' },
      subjonctif_plus_que_parfait: { je: 'fusse sorti', tu: 'fusses sorti', 'il/elle': 'fût sorti', nous: 'fussions sortis', vous: 'fussiez sortis', 'ils/elles': 'fussent sortis' },
      imperatif: { tu: 'sors', nous: 'sortons', vous: 'sortez' },
      futur_proche: { je: 'vais sortir', tu: 'vas sortir', 'il/elle': 'va sortir', nous: 'allons sortir', vous: 'allez sortir', 'ils/elles': 'vont sortir' },
    },
  },

  // ──────────────────────────────────────────────
  // 27. COURIR (irregular 3rd group)
  // ──────────────────────────────────────────────
  {
    infinitive: 'courir',
    translation: { en: 'to run', es: 'correr', fr: 'courir', de: 'laufen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'cours', tu: 'cours', 'il/elle': 'court', nous: 'courons', vous: 'courez', 'ils/elles': 'courent' },
      passe_compose: { je: 'ai couru', tu: 'as couru', 'il/elle': 'a couru', nous: 'avons couru', vous: 'avez couru', 'ils/elles': 'ont couru' },
      imparfait: { je: 'courais', tu: 'courais', 'il/elle': 'courait', nous: 'courions', vous: 'couriez', 'ils/elles': 'couraient' },
      passe_simple: { je: 'courus', tu: 'courus', 'il/elle': 'courut', nous: 'courûmes', vous: 'courûtes', 'ils/elles': 'coururent' },
      plus_que_parfait: { je: 'avais couru', tu: 'avais couru', 'il/elle': 'avait couru', nous: 'avions couru', vous: 'aviez couru', 'ils/elles': 'avaient couru' },
      futur_simple: { je: 'courrai', tu: 'courras', 'il/elle': 'courra', nous: 'courrons', vous: 'courrez', 'ils/elles': 'courront' },
      futur_anterieur: { je: 'aurai couru', tu: 'auras couru', 'il/elle': 'aura couru', nous: 'aurons couru', vous: 'aurez couru', 'ils/elles': 'auront couru' },
      conditionnel_present: { je: 'courrais', tu: 'courrais', 'il/elle': 'courrait', nous: 'courrions', vous: 'courriez', 'ils/elles': 'courraient' },
      conditionnel_passe: { je: 'aurais couru', tu: 'aurais couru', 'il/elle': 'aurait couru', nous: 'aurions couru', vous: 'auriez couru', 'ils/elles': 'auraient couru' },
      subjonctif_present: { je: 'coure', tu: 'coures', 'il/elle': 'coure', nous: 'courions', vous: 'couriez', 'ils/elles': 'courent' },
      subjonctif_imparfait: { je: 'courusse', tu: 'courusses', 'il/elle': 'courût', nous: 'courussions', vous: 'courussiez', 'ils/elles': 'courussent' },
      subjonctif_passe: { je: 'aie couru', tu: 'aies couru', 'il/elle': 'ait couru', nous: 'ayons couru', vous: 'ayez couru', 'ils/elles': 'aient couru' },
      subjonctif_plus_que_parfait: { je: 'eusse couru', tu: 'eusses couru', 'il/elle': 'eût couru', nous: 'eussions couru', vous: 'eussiez couru', 'ils/elles': 'eussent couru' },
      imperatif: { tu: 'cours', nous: 'courons', vous: 'courez' },
      futur_proche: { je: 'vais courir', tu: 'vas courir', 'il/elle': 'va courir', nous: 'allons courir', vous: 'allez courir', 'ils/elles': 'vont courir' },
    },
  },

  // ──────────────────────────────────────────────
  // 28. RECEVOIR (irregular 3rd group)
  // ──────────────────────────────────────────────
  {
    infinitive: 'recevoir',
    translation: { en: 'to receive', es: 'recibir', fr: 'recevoir', de: 'empfangen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'reçois', tu: 'reçois', 'il/elle': 'reçoit', nous: 'recevons', vous: 'recevez', 'ils/elles': 'reçoivent' },
      passe_compose: { je: 'ai reçu', tu: 'as reçu', 'il/elle': 'a reçu', nous: 'avons reçu', vous: 'avez reçu', 'ils/elles': 'ont reçu' },
      imparfait: { je: 'recevais', tu: 'recevais', 'il/elle': 'recevait', nous: 'recevions', vous: 'receviez', 'ils/elles': 'recevaient' },
      passe_simple: { je: 'reçus', tu: 'reçus', 'il/elle': 'reçut', nous: 'reçûmes', vous: 'reçûtes', 'ils/elles': 'reçurent' },
      plus_que_parfait: { je: 'avais reçu', tu: 'avais reçu', 'il/elle': 'avait reçu', nous: 'avions reçu', vous: 'aviez reçu', 'ils/elles': 'avaient reçu' },
      futur_simple: { je: 'recevrai', tu: 'recevras', 'il/elle': 'recevra', nous: 'recevrons', vous: 'recevrez', 'ils/elles': 'recevront' },
      futur_anterieur: { je: 'aurai reçu', tu: 'auras reçu', 'il/elle': 'aura reçu', nous: 'aurons reçu', vous: 'aurez reçu', 'ils/elles': 'auront reçu' },
      conditionnel_present: { je: 'recevrais', tu: 'recevrais', 'il/elle': 'recevrait', nous: 'recevrions', vous: 'recevriez', 'ils/elles': 'recevraient' },
      conditionnel_passe: { je: 'aurais reçu', tu: 'aurais reçu', 'il/elle': 'aurait reçu', nous: 'aurions reçu', vous: 'auriez reçu', 'ils/elles': 'auraient reçu' },
      subjonctif_present: { je: 'reçoive', tu: 'reçoives', 'il/elle': 'reçoive', nous: 'recevions', vous: 'receviez', 'ils/elles': 'reçoivent' },
      subjonctif_imparfait: { je: 'reçusse', tu: 'reçusses', 'il/elle': 'reçût', nous: 'reçussions', vous: 'reçussiez', 'ils/elles': 'reçussent' },
      subjonctif_passe: { je: 'aie reçu', tu: 'aies reçu', 'il/elle': 'ait reçu', nous: 'ayons reçu', vous: 'ayez reçu', 'ils/elles': 'aient reçu' },
      subjonctif_plus_que_parfait: { je: 'eusse reçu', tu: 'eusses reçu', 'il/elle': 'eût reçu', nous: 'eussions reçu', vous: 'eussiez reçu', 'ils/elles': 'eussent reçu' },
      imperatif: { tu: 'reçois', nous: 'recevons', vous: 'recevez' },
      futur_proche: { je: 'vais recevoir', tu: 'vas recevoir', 'il/elle': 'va recevoir', nous: 'allons recevoir', vous: 'allez recevoir', 'ils/elles': 'vont recevoir' },
    },
  },

  // ──────────────────────────────────────────────
  // 29. OUVRIR (irregular 3rd group, -er present)
  // ──────────────────────────────────────────────
  {
    infinitive: 'ouvrir',
    translation: { en: 'to open', es: 'abrir', fr: 'ouvrir', de: 'öffnen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'ouvre', tu: 'ouvres', 'il/elle': 'ouvre', nous: 'ouvrons', vous: 'ouvrez', 'ils/elles': 'ouvrent' },
      passe_compose: { je: 'ai ouvert', tu: 'as ouvert', 'il/elle': 'a ouvert', nous: 'avons ouvert', vous: 'avez ouvert', 'ils/elles': 'ont ouvert' },
      imparfait: { je: 'ouvrais', tu: 'ouvrais', 'il/elle': 'ouvrait', nous: 'ouvrions', vous: 'ouvriez', 'ils/elles': 'ouvraient' },
      passe_simple: { je: 'ouvris', tu: 'ouvris', 'il/elle': 'ouvrit', nous: 'ouvrîmes', vous: 'ouvrîtes', 'ils/elles': 'ouvrirent' },
      plus_que_parfait: { je: 'avais ouvert', tu: 'avais ouvert', 'il/elle': 'avait ouvert', nous: 'avions ouvert', vous: 'aviez ouvert', 'ils/elles': 'avaient ouvert' },
      futur_simple: { je: 'ouvrirai', tu: 'ouvriras', 'il/elle': 'ouvrira', nous: 'ouvrirons', vous: 'ouvrirez', 'ils/elles': 'ouvriront' },
      futur_anterieur: { je: 'aurai ouvert', tu: 'auras ouvert', 'il/elle': 'aura ouvert', nous: 'aurons ouvert', vous: 'aurez ouvert', 'ils/elles': 'auront ouvert' },
      conditionnel_present: { je: 'ouvrirais', tu: 'ouvrirais', 'il/elle': 'ouvrirait', nous: 'ouvririons', vous: 'ouvririez', 'ils/elles': 'ouvriraient' },
      conditionnel_passe: { je: 'aurais ouvert', tu: 'aurais ouvert', 'il/elle': 'aurait ouvert', nous: 'aurions ouvert', vous: 'auriez ouvert', 'ils/elles': 'auraient ouvert' },
      subjonctif_present: { je: 'ouvre', tu: 'ouvres', 'il/elle': 'ouvre', nous: 'ouvrions', vous: 'ouvriez', 'ils/elles': 'ouvrent' },
      subjonctif_imparfait: { je: 'ouvrisse', tu: 'ouvrisses', 'il/elle': 'ouvrît', nous: 'ouvrissions', vous: 'ouvrissiez', 'ils/elles': 'ouvrissent' },
      subjonctif_passe: { je: 'aie ouvert', tu: 'aies ouvert', 'il/elle': 'ait ouvert', nous: 'ayons ouvert', vous: 'ayez ouvert', 'ils/elles': 'aient ouvert' },
      subjonctif_plus_que_parfait: { je: 'eusse ouvert', tu: 'eusses ouvert', 'il/elle': 'eût ouvert', nous: 'eussions ouvert', vous: 'eussiez ouvert', 'ils/elles': 'eussent ouvert' },
      imperatif: { tu: 'ouvre', nous: 'ouvrons', vous: 'ouvrez' },
      futur_proche: { je: 'vais ouvrir', tu: 'vas ouvrir', 'il/elle': 'va ouvrir', nous: 'allons ouvrir', vous: 'allez ouvrir', 'ils/elles': 'vont ouvrir' },
    },
  },

  // ──────────────────────────────────────────────
  // 30. TENIR (irregular 3rd group)
  // ──────────────────────────────────────────────
  {
    infinitive: 'tenir',
    translation: { en: 'to hold', es: 'tener', fr: 'tenir', de: 'halten' },
    isIrregular: true,
    conjugations: {
      present: { je: 'tiens', tu: 'tiens', 'il/elle': 'tient', nous: 'tenons', vous: 'tenez', 'ils/elles': 'tiennent' },
      passe_compose: { je: 'ai tenu', tu: 'as tenu', 'il/elle': 'a tenu', nous: 'avons tenu', vous: 'avez tenu', 'ils/elles': 'ont tenu' },
      imparfait: { je: 'tenais', tu: 'tenais', 'il/elle': 'tenait', nous: 'tenions', vous: 'teniez', 'ils/elles': 'tenaient' },
      passe_simple: { je: 'tins', tu: 'tins', 'il/elle': 'tint', nous: 'tînmes', vous: 'tîntes', 'ils/elles': 'tinrent' },
      plus_que_parfait: { je: 'avais tenu', tu: 'avais tenu', 'il/elle': 'avait tenu', nous: 'avions tenu', vous: 'aviez tenu', 'ils/elles': 'avaient tenu' },
      futur_simple: { je: 'tiendrai', tu: 'tiendras', 'il/elle': 'tiendra', nous: 'tiendrons', vous: 'tiendrez', 'ils/elles': 'tiendront' },
      futur_anterieur: { je: 'aurai tenu', tu: 'auras tenu', 'il/elle': 'aura tenu', nous: 'aurons tenu', vous: 'aurez tenu', 'ils/elles': 'auront tenu' },
      conditionnel_present: { je: 'tiendrais', tu: 'tiendrais', 'il/elle': 'tiendrait', nous: 'tiendrions', vous: 'tiendriez', 'ils/elles': 'tiendraient' },
      conditionnel_passe: { je: 'aurais tenu', tu: 'aurais tenu', 'il/elle': 'aurait tenu', nous: 'aurions tenu', vous: 'auriez tenu', 'ils/elles': 'auraient tenu' },
      subjonctif_present: { je: 'tienne', tu: 'tiennes', 'il/elle': 'tienne', nous: 'tenions', vous: 'teniez', 'ils/elles': 'tiennent' },
      subjonctif_imparfait: { je: 'tinsse', tu: 'tinsses', 'il/elle': 'tînt', nous: 'tinssions', vous: 'tinssiez', 'ils/elles': 'tinssent' },
      subjonctif_passe: { je: 'aie tenu', tu: 'aies tenu', 'il/elle': 'ait tenu', nous: 'ayons tenu', vous: 'ayez tenu', 'ils/elles': 'aient tenu' },
      subjonctif_plus_que_parfait: { je: 'eusse tenu', tu: 'eusses tenu', 'il/elle': 'eût tenu', nous: 'eussions tenu', vous: 'eussiez tenu', 'ils/elles': 'eussent tenu' },
      imperatif: { tu: 'tiens', nous: 'tenons', vous: 'tenez' },
      futur_proche: { je: 'vais tenir', tu: 'vas tenir', 'il/elle': 'va tenir', nous: 'allons tenir', vous: 'allez tenir', 'ils/elles': 'vont tenir' },
    },
  },

  // ──────────────────────────────────────────────
  // 31. VIVRE (irregular 3rd group)
  // ──────────────────────────────────────────────
  {
    infinitive: 'vivre',
    translation: { en: 'to live', es: 'vivir', fr: 'vivre', de: 'leben' },
    isIrregular: true,
    conjugations: {
      present: { je: 'vis', tu: 'vis', 'il/elle': 'vit', nous: 'vivons', vous: 'vivez', 'ils/elles': 'vivent' },
      passe_compose: { je: 'ai vécu', tu: 'as vécu', 'il/elle': 'a vécu', nous: 'avons vécu', vous: 'avez vécu', 'ils/elles': 'ont vécu' },
      imparfait: { je: 'vivais', tu: 'vivais', 'il/elle': 'vivait', nous: 'vivions', vous: 'viviez', 'ils/elles': 'vivaient' },
      passe_simple: { je: 'vécus', tu: 'vécus', 'il/elle': 'vécut', nous: 'vécûmes', vous: 'vécûtes', 'ils/elles': 'vécurent' },
      plus_que_parfait: { je: 'avais vécu', tu: 'avais vécu', 'il/elle': 'avait vécu', nous: 'avions vécu', vous: 'aviez vécu', 'ils/elles': 'avaient vécu' },
      futur_simple: { je: 'vivrai', tu: 'vivras', 'il/elle': 'vivra', nous: 'vivrons', vous: 'vivrez', 'ils/elles': 'vivront' },
      futur_anterieur: { je: 'aurai vécu', tu: 'auras vécu', 'il/elle': 'aura vécu', nous: 'aurons vécu', vous: 'aurez vécu', 'ils/elles': 'auront vécu' },
      conditionnel_present: { je: 'vivrais', tu: 'vivrais', 'il/elle': 'vivrait', nous: 'vivrions', vous: 'vivriez', 'ils/elles': 'vivraient' },
      conditionnel_passe: { je: 'aurais vécu', tu: 'aurais vécu', 'il/elle': 'aurait vécu', nous: 'aurions vécu', vous: 'auriez vécu', 'ils/elles': 'auraient vécu' },
      subjonctif_present: { je: 'vive', tu: 'vives', 'il/elle': 'vive', nous: 'vivions', vous: 'viviez', 'ils/elles': 'vivent' },
      subjonctif_imparfait: { je: 'vécusse', tu: 'vécusses', 'il/elle': 'vécût', nous: 'vécussions', vous: 'vécussiez', 'ils/elles': 'vécussent' },
      subjonctif_passe: { je: 'aie vécu', tu: 'aies vécu', 'il/elle': 'ait vécu', nous: 'ayons vécu', vous: 'ayez vécu', 'ils/elles': 'aient vécu' },
      subjonctif_plus_que_parfait: { je: 'eusse vécu', tu: 'eusses vécu', 'il/elle': 'eût vécu', nous: 'eussions vécu', vous: 'eussiez vécu', 'ils/elles': 'eussent vécu' },
      imperatif: { tu: 'vis', nous: 'vivons', vous: 'vivez' },
      futur_proche: { je: 'vais vivre', tu: 'vas vivre', 'il/elle': 'va vivre', nous: 'allons vivre', vous: 'allez vivre', 'ils/elles': 'vont vivre' },
    },
  },

  // ──────────────────────────────────────────────
  // 32. PERDRE (regular -re)
  // ──────────────────────────────────────────────
  {
    infinitive: 'perdre',
    translation: { en: 'to lose', es: 'perder', fr: 'perdre', de: 'verlieren' },
    isIrregular: false,
    conjugations: {
      present: { je: 'perds', tu: 'perds', 'il/elle': 'perd', nous: 'perdons', vous: 'perdez', 'ils/elles': 'perdent' },
      passe_compose: { je: 'ai perdu', tu: 'as perdu', 'il/elle': 'a perdu', nous: 'avons perdu', vous: 'avez perdu', 'ils/elles': 'ont perdu' },
      imparfait: { je: 'perdais', tu: 'perdais', 'il/elle': 'perdait', nous: 'perdions', vous: 'perdiez', 'ils/elles': 'perdaient' },
      passe_simple: { je: 'perdis', tu: 'perdis', 'il/elle': 'perdit', nous: 'perdîmes', vous: 'perdîtes', 'ils/elles': 'perdirent' },
      plus_que_parfait: { je: 'avais perdu', tu: 'avais perdu', 'il/elle': 'avait perdu', nous: 'avions perdu', vous: 'aviez perdu', 'ils/elles': 'avaient perdu' },
      futur_simple: { je: 'perdrai', tu: 'perdras', 'il/elle': 'perdra', nous: 'perdrons', vous: 'perdrez', 'ils/elles': 'perdront' },
      futur_anterieur: { je: 'aurai perdu', tu: 'auras perdu', 'il/elle': 'aura perdu', nous: 'aurons perdu', vous: 'aurez perdu', 'ils/elles': 'auront perdu' },
      conditionnel_present: { je: 'perdrais', tu: 'perdrais', 'il/elle': 'perdrait', nous: 'perdrions', vous: 'perdriez', 'ils/elles': 'perdraient' },
      conditionnel_passe: { je: 'aurais perdu', tu: 'aurais perdu', 'il/elle': 'aurait perdu', nous: 'aurions perdu', vous: 'auriez perdu', 'ils/elles': 'auraient perdu' },
      subjonctif_present: { je: 'perde', tu: 'perdes', 'il/elle': 'perde', nous: 'perdions', vous: 'perdiez', 'ils/elles': 'perdent' },
      subjonctif_imparfait: { je: 'perdisse', tu: 'perdisses', 'il/elle': 'perdît', nous: 'perdissions', vous: 'perdissiez', 'ils/elles': 'perdissent' },
      subjonctif_passe: { je: 'aie perdu', tu: 'aies perdu', 'il/elle': 'ait perdu', nous: 'ayons perdu', vous: 'ayez perdu', 'ils/elles': 'aient perdu' },
      subjonctif_plus_que_parfait: { je: 'eusse perdu', tu: 'eusses perdu', 'il/elle': 'eût perdu', nous: 'eussions perdu', vous: 'eussiez perdu', 'ils/elles': 'eussent perdu' },
      imperatif: { tu: 'perds', nous: 'perdons', vous: 'perdez' },
      futur_proche: { je: 'vais perdre', tu: 'vas perdre', 'il/elle': 'va perdre', nous: 'allons perdre', vous: 'allez perdre', 'ils/elles': 'vont perdre' },
    },
  },

  // ──────────────────────────────────────────────
  // 33. APPRENDRE (irregular, like prendre)
  // ──────────────────────────────────────────────
  {
    infinitive: 'apprendre',
    translation: { en: 'to learn', es: 'aprender', fr: 'apprendre', de: 'lernen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'apprends', tu: 'apprends', 'il/elle': 'apprend', nous: 'apprenons', vous: 'apprenez', 'ils/elles': 'apprennent' },
      passe_compose: { je: 'ai appris', tu: 'as appris', 'il/elle': 'a appris', nous: 'avons appris', vous: 'avez appris', 'ils/elles': 'ont appris' },
      imparfait: { je: 'apprenais', tu: 'apprenais', 'il/elle': 'apprenait', nous: 'apprenions', vous: 'appreniez', 'ils/elles': 'apprenaient' },
      passe_simple: { je: 'appris', tu: 'appris', 'il/elle': 'apprit', nous: 'apprîmes', vous: 'apprîtes', 'ils/elles': 'apprirent' },
      plus_que_parfait: { je: 'avais appris', tu: 'avais appris', 'il/elle': 'avait appris', nous: 'avions appris', vous: 'aviez appris', 'ils/elles': 'avaient appris' },
      futur_simple: { je: 'apprendrai', tu: 'apprendras', 'il/elle': 'apprendra', nous: 'apprendrons', vous: 'apprendrez', 'ils/elles': 'apprendront' },
      futur_anterieur: { je: 'aurai appris', tu: 'auras appris', 'il/elle': 'aura appris', nous: 'aurons appris', vous: 'aurez appris', 'ils/elles': 'auront appris' },
      conditionnel_present: { je: 'apprendrais', tu: 'apprendrais', 'il/elle': 'apprendrait', nous: 'apprendrions', vous: 'apprendriez', 'ils/elles': 'apprendraient' },
      conditionnel_passe: { je: 'aurais appris', tu: 'aurais appris', 'il/elle': 'aurait appris', nous: 'aurions appris', vous: 'auriez appris', 'ils/elles': 'auraient appris' },
      subjonctif_present: { je: 'apprenne', tu: 'apprennes', 'il/elle': 'apprenne', nous: 'apprenions', vous: 'appreniez', 'ils/elles': 'apprennent' },
      subjonctif_imparfait: { je: 'apprisse', tu: 'apprisses', 'il/elle': 'apprît', nous: 'apprissions', vous: 'apprissiez', 'ils/elles': 'apprissent' },
      subjonctif_passe: { je: 'aie appris', tu: 'aies appris', 'il/elle': 'ait appris', nous: 'ayons appris', vous: 'ayez appris', 'ils/elles': 'aient appris' },
      subjonctif_plus_que_parfait: { je: 'eusse appris', tu: 'eusses appris', 'il/elle': 'eût appris', nous: 'eussions appris', vous: 'eussiez appris', 'ils/elles': 'eussent appris' },
      imperatif: { tu: 'apprends', nous: 'apprenons', vous: 'apprenez' },
      futur_proche: { je: 'vais apprendre', tu: 'vas apprendre', 'il/elle': 'va apprendre', nous: 'allons apprendre', vous: 'allez apprendre', 'ils/elles': 'vont apprendre' },
    },
  },

  // ──────────────────────────────────────────────
  // 34. COMPRENDRE (irregular, like prendre)
  // ──────────────────────────────────────────────
  {
    infinitive: 'comprendre',
    translation: { en: 'to understand', es: 'comprender', fr: 'comprendre', de: 'verstehen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'comprends', tu: 'comprends', 'il/elle': 'comprend', nous: 'comprenons', vous: 'comprenez', 'ils/elles': 'comprennent' },
      passe_compose: { je: 'ai compris', tu: 'as compris', 'il/elle': 'a compris', nous: 'avons compris', vous: 'avez compris', 'ils/elles': 'ont compris' },
      imparfait: { je: 'comprenais', tu: 'comprenais', 'il/elle': 'comprenait', nous: 'comprenions', vous: 'compreniez', 'ils/elles': 'comprenaient' },
      passe_simple: { je: 'compris', tu: 'compris', 'il/elle': 'comprit', nous: 'comprîmes', vous: 'comprîtes', 'ils/elles': 'comprirent' },
      plus_que_parfait: { je: 'avais compris', tu: 'avais compris', 'il/elle': 'avait compris', nous: 'avions compris', vous: 'aviez compris', 'ils/elles': 'avaient compris' },
      futur_simple: { je: 'comprendrai', tu: 'comprendras', 'il/elle': 'comprendra', nous: 'comprendrons', vous: 'comprendrez', 'ils/elles': 'comprendront' },
      futur_anterieur: { je: 'aurai compris', tu: 'auras compris', 'il/elle': 'aura compris', nous: 'aurons compris', vous: 'aurez compris', 'ils/elles': 'auront compris' },
      conditionnel_present: { je: 'comprendrais', tu: 'comprendrais', 'il/elle': 'comprendrait', nous: 'comprendrions', vous: 'comprendriez', 'ils/elles': 'comprendraient' },
      conditionnel_passe: { je: 'aurais compris', tu: 'aurais compris', 'il/elle': 'aurait compris', nous: 'aurions compris', vous: 'auriez compris', 'ils/elles': 'auraient compris' },
      subjonctif_present: { je: 'comprenne', tu: 'comprennes', 'il/elle': 'comprenne', nous: 'comprenions', vous: 'compreniez', 'ils/elles': 'comprennent' },
      subjonctif_imparfait: { je: 'comprisse', tu: 'comprisses', 'il/elle': 'comprît', nous: 'comprissions', vous: 'comprissiez', 'ils/elles': 'comprissent' },
      subjonctif_passe: { je: 'aie compris', tu: 'aies compris', 'il/elle': 'ait compris', nous: 'ayons compris', vous: 'ayez compris', 'ils/elles': 'aient compris' },
      subjonctif_plus_que_parfait: { je: 'eusse compris', tu: 'eusses compris', 'il/elle': 'eût compris', nous: 'eussions compris', vous: 'eussiez compris', 'ils/elles': 'eussent compris' },
      imperatif: { tu: 'comprends', nous: 'comprenons', vous: 'comprenez' },
      futur_proche: { je: 'vais comprendre', tu: 'vas comprendre', 'il/elle': 'va comprendre', nous: 'allons comprendre', vous: 'allez comprendre', 'ils/elles': 'vont comprendre' },
    },
  },

  // ──────────────────────────────────────────────
  // 35. ATTENDRE (regular -re)
  // ──────────────────────────────────────────────
  {
    infinitive: 'attendre',
    translation: { en: 'to wait', es: 'esperar', fr: 'attendre', de: 'warten' },
    isIrregular: false,
    conjugations: {
      present: { je: 'attends', tu: 'attends', 'il/elle': 'attend', nous: 'attendons', vous: 'attendez', 'ils/elles': 'attendent' },
      passe_compose: { je: 'ai attendu', tu: 'as attendu', 'il/elle': 'a attendu', nous: 'avons attendu', vous: 'avez attendu', 'ils/elles': 'ont attendu' },
      imparfait: { je: 'attendais', tu: 'attendais', 'il/elle': 'attendait', nous: 'attendions', vous: 'attendiez', 'ils/elles': 'attendaient' },
      passe_simple: { je: 'attendis', tu: 'attendis', 'il/elle': 'attendit', nous: 'attendîmes', vous: 'attendîtes', 'ils/elles': 'attendirent' },
      plus_que_parfait: { je: 'avais attendu', tu: 'avais attendu', 'il/elle': 'avait attendu', nous: 'avions attendu', vous: 'aviez attendu', 'ils/elles': 'avaient attendu' },
      futur_simple: { je: 'attendrai', tu: 'attendras', 'il/elle': 'attendra', nous: 'attendrons', vous: 'attendrez', 'ils/elles': 'attendront' },
      futur_anterieur: { je: 'aurai attendu', tu: 'auras attendu', 'il/elle': 'aura attendu', nous: 'aurons attendu', vous: 'aurez attendu', 'ils/elles': 'auront attendu' },
      conditionnel_present: { je: 'attendrais', tu: 'attendrais', 'il/elle': 'attendrait', nous: 'attendrions', vous: 'attendriez', 'ils/elles': 'attendraient' },
      conditionnel_passe: { je: 'aurais attendu', tu: 'aurais attendu', 'il/elle': 'aurait attendu', nous: 'aurions attendu', vous: 'auriez attendu', 'ils/elles': 'auraient attendu' },
      subjonctif_present: { je: 'attende', tu: 'attendes', 'il/elle': 'attende', nous: 'attendions', vous: 'attendiez', 'ils/elles': 'attendent' },
      subjonctif_imparfait: { je: 'attendisse', tu: 'attendisses', 'il/elle': 'attendît', nous: 'attendissions', vous: 'attendissiez', 'ils/elles': 'attendissent' },
      subjonctif_passe: { je: 'aie attendu', tu: 'aies attendu', 'il/elle': 'ait attendu', nous: 'ayons attendu', vous: 'ayez attendu', 'ils/elles': 'aient attendu' },
      subjonctif_plus_que_parfait: { je: 'eusse attendu', tu: 'eusses attendu', 'il/elle': 'eût attendu', nous: 'eussions attendu', vous: 'eussiez attendu', 'ils/elles': 'eussent attendu' },
      imperatif: { tu: 'attends', nous: 'attendons', vous: 'attendez' },
      futur_proche: { je: 'vais attendre', tu: 'vas attendre', 'il/elle': 'va attendre', nous: 'allons attendre', vous: 'allez attendre', 'ils/elles': 'vont attendre' },
    },
  },

  // ──────────────────────────────────────────────
  // 36. RÉPONDRE (regular -re)
  // ──────────────────────────────────────────────
  {
    infinitive: 'répondre',
    translation: { en: 'to answer', es: 'responder', fr: 'répondre', de: 'antworten' },
    isIrregular: false,
    conjugations: {
      present: { je: 'réponds', tu: 'réponds', 'il/elle': 'répond', nous: 'répondons', vous: 'répondez', 'ils/elles': 'répondent' },
      passe_compose: { je: 'ai répondu', tu: 'as répondu', 'il/elle': 'a répondu', nous: 'avons répondu', vous: 'avez répondu', 'ils/elles': 'ont répondu' },
      imparfait: { je: 'répondais', tu: 'répondais', 'il/elle': 'répondait', nous: 'répondions', vous: 'répondiez', 'ils/elles': 'répondaient' },
      passe_simple: { je: 'répondis', tu: 'répondis', 'il/elle': 'répondit', nous: 'répondîmes', vous: 'répondîtes', 'ils/elles': 'répondirent' },
      plus_que_parfait: { je: 'avais répondu', tu: 'avais répondu', 'il/elle': 'avait répondu', nous: 'avions répondu', vous: 'aviez répondu', 'ils/elles': 'avaient répondu' },
      futur_simple: { je: 'répondrai', tu: 'répondras', 'il/elle': 'répondra', nous: 'répondrons', vous: 'répondrez', 'ils/elles': 'répondront' },
      futur_anterieur: { je: 'aurai répondu', tu: 'auras répondu', 'il/elle': 'aura répondu', nous: 'aurons répondu', vous: 'aurez répondu', 'ils/elles': 'auront répondu' },
      conditionnel_present: { je: 'répondrais', tu: 'répondrais', 'il/elle': 'répondrait', nous: 'répondrions', vous: 'répondriez', 'ils/elles': 'répondraient' },
      conditionnel_passe: { je: 'aurais répondu', tu: 'aurais répondu', 'il/elle': 'aurait répondu', nous: 'aurions répondu', vous: 'auriez répondu', 'ils/elles': 'auraient répondu' },
      subjonctif_present: { je: 'réponde', tu: 'répondes', 'il/elle': 'réponde', nous: 'répondions', vous: 'répondiez', 'ils/elles': 'répondent' },
      subjonctif_imparfait: { je: 'répondisse', tu: 'répondisses', 'il/elle': 'répondît', nous: 'répondissions', vous: 'répondissiez', 'ils/elles': 'répondissent' },
      subjonctif_passe: { je: 'aie répondu', tu: 'aies répondu', 'il/elle': 'ait répondu', nous: 'ayons répondu', vous: 'ayez répondu', 'ils/elles': 'aient répondu' },
      subjonctif_plus_que_parfait: { je: 'eusse répondu', tu: 'eusses répondu', 'il/elle': 'eût répondu', nous: 'eussions répondu', vous: 'eussiez répondu', 'ils/elles': 'eussent répondu' },
      imperatif: { tu: 'réponds', nous: 'répondons', vous: 'répondez' },
      futur_proche: { je: 'vais répondre', tu: 'vas répondre', 'il/elle': 'va répondre', nous: 'allons répondre', vous: 'allez répondre', 'ils/elles': 'vont répondre' },
    },
  },

  // ──────────────────────────────────────────────
  // 37. ENTENDRE (regular -re)
  // ──────────────────────────────────────────────
  {
    infinitive: 'entendre',
    translation: { en: 'to hear', es: 'oír', fr: 'entendre', de: 'hören' },
    isIrregular: false,
    conjugations: {
      present: { je: 'entends', tu: 'entends', 'il/elle': 'entend', nous: 'entendons', vous: 'entendez', 'ils/elles': 'entendent' },
      passe_compose: { je: 'ai entendu', tu: 'as entendu', 'il/elle': 'a entendu', nous: 'avons entendu', vous: 'avez entendu', 'ils/elles': 'ont entendu' },
      imparfait: { je: 'entendais', tu: 'entendais', 'il/elle': 'entendait', nous: 'entendions', vous: 'entendiez', 'ils/elles': 'entendaient' },
      passe_simple: { je: 'entendis', tu: 'entendis', 'il/elle': 'entendit', nous: 'entendîmes', vous: 'entendîtes', 'ils/elles': 'entendirent' },
      plus_que_parfait: { je: 'avais entendu', tu: 'avais entendu', 'il/elle': 'avait entendu', nous: 'avions entendu', vous: 'aviez entendu', 'ils/elles': 'avaient entendu' },
      futur_simple: { je: 'entendrai', tu: 'entendras', 'il/elle': 'entendra', nous: 'entendrons', vous: 'entendrez', 'ils/elles': 'entendront' },
      futur_anterieur: { je: 'aurai entendu', tu: 'auras entendu', 'il/elle': 'aura entendu', nous: 'aurons entendu', vous: 'aurez entendu', 'ils/elles': 'auront entendu' },
      conditionnel_present: { je: 'entendrais', tu: 'entendrais', 'il/elle': 'entendrait', nous: 'entendrions', vous: 'entendriez', 'ils/elles': 'entendraient' },
      conditionnel_passe: { je: 'aurais entendu', tu: 'aurais entendu', 'il/elle': 'aurait entendu', nous: 'aurions entendu', vous: 'auriez entendu', 'ils/elles': 'auraient entendu' },
      subjonctif_present: { je: 'entende', tu: 'entendes', 'il/elle': 'entende', nous: 'entendions', vous: 'entendiez', 'ils/elles': 'entendent' },
      subjonctif_imparfait: { je: 'entendisse', tu: 'entendisses', 'il/elle': 'entendît', nous: 'entendissions', vous: 'entendissiez', 'ils/elles': 'entendissent' },
      subjonctif_passe: { je: 'aie entendu', tu: 'aies entendu', 'il/elle': 'ait entendu', nous: 'ayons entendu', vous: 'ayez entendu', 'ils/elles': 'aient entendu' },
      subjonctif_plus_que_parfait: { je: 'eusse entendu', tu: 'eusses entendu', 'il/elle': 'eût entendu', nous: 'eussions entendu', vous: 'eussiez entendu', 'ils/elles': 'eussent entendu' },
      imperatif: { tu: 'entends', nous: 'entendons', vous: 'entendez' },
      futur_proche: { je: 'vais entendre', tu: 'vas entendre', 'il/elle': 'va entendre', nous: 'allons entendre', vous: 'allez entendre', 'ils/elles': 'vont entendre' },
    },
  },

  // ──────────────────────────────────────────────
  // 38. TOMBER (regular -er, être aux.)
  // ──────────────────────────────────────────────
  {
    infinitive: 'tomber',
    translation: { en: 'to fall', es: 'caer', fr: 'tomber', de: 'fallen' },
    isIrregular: false,
    conjugations: {
      present: { je: 'tombe', tu: 'tombes', 'il/elle': 'tombe', nous: 'tombons', vous: 'tombez', 'ils/elles': 'tombent' },
      passe_compose: { je: 'suis tombé', tu: 'es tombé', 'il/elle': 'est tombé', nous: 'sommes tombés', vous: 'êtes tombés', 'ils/elles': 'sont tombés' },
      imparfait: { je: 'tombais', tu: 'tombais', 'il/elle': 'tombait', nous: 'tombions', vous: 'tombiez', 'ils/elles': 'tombaient' },
      passe_simple: { je: 'tombai', tu: 'tombas', 'il/elle': 'tomba', nous: 'tombâmes', vous: 'tombâtes', 'ils/elles': 'tombèrent' },
      plus_que_parfait: { je: 'étais tombé', tu: 'étais tombé', 'il/elle': 'était tombé', nous: 'étions tombés', vous: 'étiez tombés', 'ils/elles': 'étaient tombés' },
      futur_simple: { je: 'tomberai', tu: 'tomberas', 'il/elle': 'tombera', nous: 'tomberons', vous: 'tomberez', 'ils/elles': 'tomberont' },
      futur_anterieur: { je: 'serai tombé', tu: 'seras tombé', 'il/elle': 'sera tombé', nous: 'serons tombés', vous: 'serez tombés', 'ils/elles': 'seront tombés' },
      conditionnel_present: { je: 'tomberais', tu: 'tomberais', 'il/elle': 'tomberait', nous: 'tomberions', vous: 'tomberiez', 'ils/elles': 'tomberaient' },
      conditionnel_passe: { je: 'serais tombé', tu: 'serais tombé', 'il/elle': 'serait tombé', nous: 'serions tombés', vous: 'seriez tombés', 'ils/elles': 'seraient tombés' },
      subjonctif_present: { je: 'tombe', tu: 'tombes', 'il/elle': 'tombe', nous: 'tombions', vous: 'tombiez', 'ils/elles': 'tombent' },
      subjonctif_imparfait: { je: 'tombasse', tu: 'tombasses', 'il/elle': 'tombât', nous: 'tombassions', vous: 'tombassiez', 'ils/elles': 'tombassent' },
      subjonctif_passe: { je: 'sois tombé', tu: 'sois tombé', 'il/elle': 'soit tombé', nous: 'soyons tombés', vous: 'soyez tombés', 'ils/elles': 'soient tombés' },
      subjonctif_plus_que_parfait: { je: 'fusse tombé', tu: 'fusses tombé', 'il/elle': 'fût tombé', nous: 'fussions tombés', vous: 'fussiez tombés', 'ils/elles': 'fussent tombés' },
      imperatif: { tu: 'tombe', nous: 'tombons', vous: 'tombez' },
      futur_proche: { je: 'vais tomber', tu: 'vas tomber', 'il/elle': 'va tomber', nous: 'allons tomber', vous: 'allez tomber', 'ils/elles': 'vont tomber' },
    },
  },

  // ──────────────────────────────────────────────
  // 39. RESTER (regular -er, être aux.)
  // ──────────────────────────────────────────────
  {
    infinitive: 'rester',
    translation: { en: 'to stay', es: 'quedarse', fr: 'rester', de: 'bleiben' },
    isIrregular: false,
    conjugations: {
      present: { je: 'reste', tu: 'restes', 'il/elle': 'reste', nous: 'restons', vous: 'restez', 'ils/elles': 'restent' },
      passe_compose: { je: 'suis resté', tu: 'es resté', 'il/elle': 'est resté', nous: 'sommes restés', vous: 'êtes restés', 'ils/elles': 'sont restés' },
      imparfait: { je: 'restais', tu: 'restais', 'il/elle': 'restait', nous: 'restions', vous: 'restiez', 'ils/elles': 'restaient' },
      passe_simple: { je: 'restai', tu: 'restas', 'il/elle': 'resta', nous: 'restâmes', vous: 'restâtes', 'ils/elles': 'restèrent' },
      plus_que_parfait: { je: 'étais resté', tu: 'étais resté', 'il/elle': 'était resté', nous: 'étions restés', vous: 'étiez restés', 'ils/elles': 'étaient restés' },
      futur_simple: { je: 'resterai', tu: 'resteras', 'il/elle': 'restera', nous: 'resterons', vous: 'resterez', 'ils/elles': 'resteront' },
      futur_anterieur: { je: 'serai resté', tu: 'seras resté', 'il/elle': 'sera resté', nous: 'serons restés', vous: 'serez restés', 'ils/elles': 'seront restés' },
      conditionnel_present: { je: 'resterais', tu: 'resterais', 'il/elle': 'resterait', nous: 'resterions', vous: 'resteriez', 'ils/elles': 'resteraient' },
      conditionnel_passe: { je: 'serais resté', tu: 'serais resté', 'il/elle': 'serait resté', nous: 'serions restés', vous: 'seriez restés', 'ils/elles': 'seraient restés' },
      subjonctif_present: { je: 'reste', tu: 'restes', 'il/elle': 'reste', nous: 'restions', vous: 'restiez', 'ils/elles': 'restent' },
      subjonctif_imparfait: { je: 'restasse', tu: 'restasses', 'il/elle': 'restât', nous: 'restassions', vous: 'restassiez', 'ils/elles': 'restassent' },
      subjonctif_passe: { je: 'sois resté', tu: 'sois resté', 'il/elle': 'soit resté', nous: 'soyons restés', vous: 'soyez restés', 'ils/elles': 'soient restés' },
      subjonctif_plus_que_parfait: { je: 'fusse resté', tu: 'fusses resté', 'il/elle': 'fût resté', nous: 'fussions restés', vous: 'fussiez restés', 'ils/elles': 'fussent restés' },
      imperatif: { tu: 'reste', nous: 'restons', vous: 'restez' },
      futur_proche: { je: 'vais rester', tu: 'vas rester', 'il/elle': 'va rester', nous: 'allons rester', vous: 'allez rester', 'ils/elles': 'vont rester' },
    },
  },

  // ──────────────────────────────────────────────
  // 40. PARTIR (irregular 3rd group, être aux.)
  // ──────────────────────────────────────────────
  {
    infinitive: 'partir',
    translation: { en: 'to leave', es: 'partir', fr: 'partir', de: 'weggehen' },
    isIrregular: true,
    conjugations: {
      present: { je: 'pars', tu: 'pars', 'il/elle': 'part', nous: 'partons', vous: 'partez', 'ils/elles': 'partent' },
      passe_compose: { je: 'suis parti', tu: 'es parti', 'il/elle': 'est parti', nous: 'sommes partis', vous: 'êtes partis', 'ils/elles': 'sont partis' },
      imparfait: { je: 'partais', tu: 'partais', 'il/elle': 'partait', nous: 'partions', vous: 'partiez', 'ils/elles': 'partaient' },
      passe_simple: { je: 'partis', tu: 'partis', 'il/elle': 'partit', nous: 'partîmes', vous: 'partîtes', 'ils/elles': 'partirent' },
      plus_que_parfait: { je: 'étais parti', tu: 'étais parti', 'il/elle': 'était parti', nous: 'étions partis', vous: 'étiez partis', 'ils/elles': 'étaient partis' },
      futur_simple: { je: 'partirai', tu: 'partiras', 'il/elle': 'partira', nous: 'partirons', vous: 'partirez', 'ils/elles': 'partiront' },
      futur_anterieur: { je: 'serai parti', tu: 'seras parti', 'il/elle': 'sera parti', nous: 'serons partis', vous: 'serez partis', 'ils/elles': 'seront partis' },
      conditionnel_present: { je: 'partirais', tu: 'partirais', 'il/elle': 'partirait', nous: 'partirions', vous: 'partiriez', 'ils/elles': 'partiraient' },
      conditionnel_passe: { je: 'serais parti', tu: 'serais parti', 'il/elle': 'serait parti', nous: 'serions partis', vous: 'seriez partis', 'ils/elles': 'seraient partis' },
      subjonctif_present: { je: 'parte', tu: 'partes', 'il/elle': 'parte', nous: 'partions', vous: 'partiez', 'ils/elles': 'partent' },
      subjonctif_imparfait: { je: 'partisse', tu: 'partisses', 'il/elle': 'partît', nous: 'partissions', vous: 'partissiez', 'ils/elles': 'partissent' },
      subjonctif_passe: { je: 'sois parti', tu: 'sois parti', 'il/elle': 'soit parti', nous: 'soyons partis', vous: 'soyez partis', 'ils/elles': 'soient partis' },
      subjonctif_plus_que_parfait: { je: 'fusse parti', tu: 'fusses parti', 'il/elle': 'fût parti', nous: 'fussions partis', vous: 'fussiez partis', 'ils/elles': 'fussent partis' },
      imperatif: { tu: 'pars', nous: 'partons', vous: 'partez' },
      futur_proche: { je: 'vais partir', tu: 'vas partir', 'il/elle': 'va partir', nous: 'allons partir', vous: 'allez partir', 'ils/elles': 'vont partir' },
    },
  },
];

export const frenchVerbs: Verb[] = [
  ...frenchVerbsBase,
  ...frenchVerbs41to50,
  ...frenchVerbs51to60,
  ...frenchVerbs61to70,
  ...frenchVerbs71to80,
  ...frenchVerbs81to90,
  ...frenchVerbs91to100,
];
