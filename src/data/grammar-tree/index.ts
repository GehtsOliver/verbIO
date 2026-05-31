import { PracticeLanguage, UILanguage, CEFRLevel, GrammarTopicType } from '../../types';
import { GrammarTree, GrammarNode, DrillMode } from '../../types/grammar-tree';
import { getCurriculumForLanguage } from '../curriculum';

interface TopicCategory {
  id: string;
  label: Record<UILanguage, string>;
  topics: GrammarTopicType[];
}

const CATEGORIES_ES: TopicCategory[] = [
  {
    id: 'es_verbs',
    label: { en: 'Verb Conjugation', es: 'Conjugación', fr: 'Conjugaison', de: 'Konjugation' },
    topics: ['conjugation'],
  },
  {
    id: 'es_structure',
    label: { en: 'Grammar', es: 'Gramática', fr: 'Grammaire', de: 'Grammatik' },
    topics: ['ser_estar', 'por_para', 'articulos', 'pronombres', 'preposiciones', 'comparaciones', 'gustar_verbos', 'conectores_es', 'subjuntivo_triggers', 'subjuntivo_indicativo', 'cohortativo_es', 'hay_existencial_es', 'hace_tiempo_es', 'llevar_desde_es', 'participio_concordancia_es'],
  },
  {
    id: 'es_advanced',
    label: { en: 'Advanced', es: 'Avanzado', fr: 'Avancé', de: 'Fortgeschritten' },
    topics: ['gerundio_infinitivo', 'indefinido_imperfecto', 'perifrasis', 'usos_de_se', 'condicionales_mixtas', 'estilo_indirecto', 'registro', 'cambios_estado_es', 'causativo_es'],
  },
];

const CATEGORIES_FR: TopicCategory[] = [
  {
    id: 'fr_verbs',
    label: { en: 'Verb Conjugation', es: 'Conjugación', fr: 'Conjugaison', de: 'Konjugation' },
    topics: ['conjugation'],
  },
  {
    id: 'fr_structure',
    label: { en: 'Grammar', es: 'Gramática', fr: 'Grammaire', de: 'Grammatik' },
    topics: ['etre_avoir', 'articles_fr', 'pronoms_cod_coi', 'pronoms_y_en', 'comparaisons', 'prepositions_fr', 'partitifs', 'pronoms_relatifs_fr', 'subjonctif_declencheurs', 'subjonctif_indicatif_fr', 'il_y_a_fr', 'negation_fr', 'depuis_fr', 'manquer_fr', 'imperatif_nous_fr', 'accord_participe_fr'],
  },
  {
    id: 'fr_advanced',
    label: { en: 'Advanced', es: 'Avanzado', fr: 'Avancé', de: 'Fortgeschritten' },
    topics: ['passe_compose_imparfait', 'gerondif_infinitif', 'concordance_temps', 'discours_indirect', 'registre_formel', 'causatif_fr'],
  },
];

const CATEGORIES_DE: TopicCategory[] = [
  {
    id: 'de_verbs',
    label: { en: 'Verb Conjugation', es: 'Conjugación', fr: 'Conjugaison', de: 'Konjugation' },
    topics: ['conjugation'],
  },
  {
    id: 'de_structure',
    label: { en: 'Grammar', es: 'Gramática', fr: 'Grammaire', de: 'Grammatik' },
    topics: ['sein_haben', 'artikel_de', 'dativ_akkusativ', 'nicht_kein', 'adjektivdeklination', 'praepositionen_de', 'konjunktionen', 'trennbare_verben', 'praeteritum_perfekt', 'konjunktiv_triggers', 'passiv'],
  },
  {
    id: 'de_advanced',
    label: { en: 'Advanced', es: 'Avanzado', fr: 'Avancé', de: 'Fortgeschritten' },
    topics: ['relativsaetze', 'indirekte_rede', 'nominalisierung'],
  },
];

const CATEGORIES_EN: TopicCategory[] = [
  {
    id: 'en_verbs',
    label: { en: 'Verb Conjugation', es: 'Conjugación', fr: 'Conjugaison', de: 'Konjugation' },
    topics: ['conjugation'],
  },
  {
    id: 'en_structure',
    label: { en: 'Grammar', es: 'Gramática', fr: 'Grammaire', de: 'Grammatik' },
    topics: ['present_simple_continuous', 'past_simple_continuous', 'present_perfect_past', 'going_to_will', 'used_to_en', 'articles_en', 'countable_uncountable', 'comparatives_en', 'prepositions_en', 'word_order_en', 'there_is_en', 'ago_for_since_en', 'present_perfect_duration_en'],
  },
  {
    id: 'en_advanced',
    label: { en: 'Advanced', es: 'Avanzado', fr: 'Avancé', de: 'Fortgeschritten' },
    topics: ['conditionals_en', 'modal_verbs_en', 'passive_en', 'relative_clauses_en', 'gerund_infinitive_en', 'reported_speech_en', 'phrasal_verbs', 'formal_register_en', 'causative_en'],
  },
];

const CATEGORIES_BY_LANG: Record<PracticeLanguage, TopicCategory[]> = {
  es: CATEGORIES_ES,
  fr: CATEGORIES_FR,
  de: CATEGORIES_DE,
  en: CATEGORIES_EN,
};

const TOPIC_LABELS: Partial<Record<GrammarTopicType, Record<UILanguage, string>>> = {
  conjugation: { en: 'Conjugation', es: 'Conjugación', fr: 'Conjugaison', de: 'Konjugation' },
  ser_estar: { en: 'Ser vs. Estar', es: 'Ser vs. Estar', fr: 'Ser vs. Estar', de: 'Ser vs. Estar' },
  por_para: { en: 'Por vs. Para', es: 'Por vs. Para', fr: 'Por vs. Para', de: 'Por vs. Para' },
  articulos: { en: 'Articles', es: 'Artículos', fr: 'Articles', de: 'Artikel' },
  pronombres: { en: 'Pronouns', es: 'Pronombres', fr: 'Pronoms', de: 'Pronomen' },
  subjuntivo_triggers: { en: 'Subjunctive', es: 'Subjuntivo', fr: 'Subjonctif', de: 'Subjuntivo' },
  comparaciones: { en: 'Comparisons', es: 'Comparaciones', fr: 'Comparaisons', de: 'Vergleiche' },
  preposiciones: { en: 'Prepositions', es: 'Preposiciones', fr: 'Prépositions', de: 'Präpositionen' },
  gerundio_infinitivo: { en: 'Gerund/Infinitive', es: 'Gerundio/Infinitivo', fr: 'Gérondif/Infinitif', de: 'Gerundium/Infinitiv' },
  indefinido_imperfecto: { en: 'Indefinido/Imperfecto', es: 'Indefinido/Imperfecto', fr: 'Indéfini/Imparfait', de: 'Indefinido/Imperfecto' },
  subjuntivo_indicativo: { en: 'Subjunctive/Indicative', es: 'Subjuntivo/Indicativo', fr: 'Subjonctif/Indicatif', de: 'Subjuntivo/Indikativ' },
  perifrasis: { en: 'Verbal Periphrasis', es: 'Perífrasis verbales', fr: 'Périphrases', de: 'Verbalperiphrasen' },
  usos_de_se: { en: 'Uses of SE', es: 'Usos de SE', fr: 'Usages de SE', de: 'Gebrauch von SE' },
  condicionales_mixtas: { en: 'Mixed Conditionals', es: 'Condicionales mixtas', fr: 'Conditionnels mixtes', de: 'Mischkonditionale' },
  estilo_indirecto: { en: 'Reported Speech', es: 'Estilo indirecto', fr: 'Discours indirect', de: 'Indirekte Rede' },
  registro: { en: 'Formal Register', es: 'Registro formal', fr: 'Registre formel', de: 'Formeller Stil' },
  gustar_verbos: { en: 'Gustar-type Verbs', es: 'Verbos tipo gustar', fr: 'Verbes type gustar', de: 'Gustar-Verben' },
  conectores_es: { en: 'Connectors', es: 'Conectores', fr: 'Connecteurs', de: 'Konnektoren' },
  etre_avoir: { en: 'Être vs. Avoir', es: 'Être vs. Avoir', fr: 'Être vs. Avoir', de: 'Être vs. Avoir' },
  articles_fr: { en: 'Articles', es: 'Artículos', fr: 'Articles', de: 'Artikel' },
  pronoms_y_en: { en: 'Y and EN', es: 'Y y EN', fr: 'Y et EN', de: 'Y und EN' },
  pronoms_cod_coi: { en: 'COD/COI Pronouns', es: 'Pronombres COD/COI', fr: 'Pronoms COD/COI', de: 'COD/COI Pronomen' },
  comparaisons: { en: 'Comparisons', es: 'Comparaciones', fr: 'Comparaisons', de: 'Vergleiche' },
  subjonctif_declencheurs: { en: 'Subjunctive Triggers', es: 'Triggers del subjuntivo', fr: 'Déclencheurs du subjonctif', de: 'Konjunktiv-Auslöser' },
  subjonctif_indicatif_fr: { en: 'Subjunctive/Indicative', es: 'Subjuntivo/Indicativo', fr: 'Subjonctif/Indicatif', de: 'Konjunktiv/Indikativ' },
  passe_compose_imparfait: { en: 'Passé Composé/Imparfait', es: 'Passé Composé/Imparfait', fr: 'Passé Composé/Imparfait', de: 'Passé Composé/Imparfait' },
  gerondif_infinitif: { en: 'Gerund/Infinitive', es: 'Gerundio/Infinitivo', fr: 'Gérondif/Infinitif', de: 'Gerundium/Infinitiv' },
  prepositions_fr: { en: 'Prepositions', es: 'Preposiciones', fr: 'Prépositions', de: 'Präpositionen' },
  discours_indirect: { en: 'Reported Speech', es: 'Estilo indirecto', fr: 'Discours indirect', de: 'Indirekte Rede' },
  registre_formel: { en: 'Formal Register', es: 'Registro formal', fr: 'Registre formel', de: 'Formeller Stil' },
  concordance_temps: { en: 'Tense Agreement', es: 'Concordancia de tiempos', fr: 'Concordance des temps', de: 'Zeitenfolge' },
  partitifs: { en: 'Partitives', es: 'Partitivos', fr: 'Partitifs', de: 'Partitiv' },
  pronoms_relatifs_fr: { en: 'Relative Pronouns', es: 'Pronombres relativos', fr: 'Pronoms relatifs', de: 'Relativpronomen' },
  sein_haben: { en: 'Sein vs. Haben', es: 'Sein vs. Haben', fr: 'Sein vs. Haben', de: 'Sein vs. Haben' },
  artikel_de: { en: 'Articles', es: 'Artículos', fr: 'Articles', de: 'Artikel' },
  dativ_akkusativ: { en: 'Dative/Accusative', es: 'Dativo/Acusativo', fr: 'Datif/Accusatif', de: 'Dativ/Akkusativ' },
  trennbare_verben: { en: 'Separable Verbs', es: 'Verbos separables', fr: 'Verbes séparables', de: 'Trennbare Verben' },
  praeteritum_perfekt: { en: 'Preterite/Perfect', es: 'Pretérito/Perfecto', fr: 'Prétérit/Parfait', de: 'Präteritum/Perfekt' },
  konjunktiv_triggers: { en: 'Subjunctive Triggers', es: 'Triggers del Konjunktiv', fr: 'Déclencheurs du Konjunktiv', de: 'Konjunktiv-Auslöser' },
  relativsaetze: { en: 'Relative Clauses', es: 'Oraciones de relativo', fr: 'Propositions relatives', de: 'Relativsätze' },
  passiv: { en: 'Passive Voice', es: 'Voz pasiva', fr: 'Voix passive', de: 'Passiv' },
  praepositionen_de: { en: 'Prepositions', es: 'Preposiciones', fr: 'Prépositions', de: 'Präpositionen' },
  indirekte_rede: { en: 'Reported Speech', es: 'Estilo indirecto', fr: 'Discours indirect', de: 'Indirekte Rede' },
  nominalisierung: { en: 'Nominalization', es: 'Nominalización', fr: 'Nominalisation', de: 'Nominalisierung' },
  konjunktionen: { en: 'Conjunctions', es: 'Conjunciones', fr: 'Conjonctions', de: 'Konjunktionen' },
  nicht_kein: { en: 'Nicht/Kein', es: 'Nicht/Kein', fr: 'Nicht/Kein', de: 'Nicht/Kein' },
  adjektivdeklination: { en: 'Adjective Declension', es: 'Declinación de adjetivos', fr: 'Déclinaison des adjectifs', de: 'Adjektivdeklination' },
  articles_en: { en: 'Articles', es: 'Artículos', fr: 'Articles', de: 'Artikel' },
  present_simple_continuous: { en: 'Present Simple/Continuous', es: 'Presente Simple/Continuo', fr: 'Présent Simple/Continu', de: 'Present Simple/Continuous' },
  past_simple_continuous: { en: 'Past Simple/Continuous', es: 'Pasado Simple/Continuo', fr: 'Passé Simple/Continu', de: 'Past Simple/Continuous' },
  present_perfect_past: { en: 'Present Perfect/Past', es: 'Present Perfect/Pasado', fr: 'Present Perfect/Passé', de: 'Present Perfect/Past' },
  countable_uncountable: { en: 'Countable/Uncountable', es: 'Contable/Incontable', fr: 'Comptable/Incomptable', de: 'Zählbar/Unzählbar' },
  comparatives_en: { en: 'Comparatives', es: 'Comparativos', fr: 'Comparatifs', de: 'Komparative' },
  prepositions_en: { en: 'Prepositions', es: 'Preposiciones', fr: 'Prépositions', de: 'Präpositionen' },
  going_to_will: { en: 'Going to/Will', es: 'Going to/Will', fr: 'Going to/Will', de: 'Going to/Will' },
  conditionals_en: { en: 'Conditionals', es: 'Condicionales', fr: 'Conditionnels', de: 'Konditionale' },
  modal_verbs_en: { en: 'Modal Verbs', es: 'Verbos modales', fr: 'Verbes modaux', de: 'Modalverben' },
  passive_en: { en: 'Passive Voice', es: 'Voz pasiva', fr: 'Voix passive', de: 'Passiv' },
  relative_clauses_en: { en: 'Relative Clauses', es: 'Oraciones de relativo', fr: 'Propositions relatives', de: 'Relativsätze' },
  gerund_infinitive_en: { en: 'Gerund/Infinitive', es: 'Gerundio/Infinitivo', fr: 'Gérondif/Infinitif', de: 'Gerundium/Infinitiv' },
  reported_speech_en: { en: 'Reported Speech', es: 'Estilo indirecto', fr: 'Discours indirect', de: 'Indirekte Rede' },
  phrasal_verbs: { en: 'Phrasal Verbs', es: 'Phrasal Verbs', fr: 'Phrasal Verbs', de: 'Phrasal Verbs' },
  word_order_en: { en: 'Word Order', es: 'Orden de palabras', fr: 'Ordre des mots', de: 'Wortstellung' },
  formal_register_en: { en: 'Formal Register', es: 'Registro formal', fr: 'Registre formel', de: 'Formeller Stil' },
  used_to_en: { en: 'Used to', es: 'Used to', fr: 'Used to', de: 'Used to' },
  causative_en: { en: 'Causative Have/Get', es: 'Have/Get causativo', fr: 'Have/Get causatif', de: 'Kausativ Have/Get' },
};

function getDrillModes(exerciseTypes: string[]): DrillMode[] {
  const modes: DrillMode[] = [];
  if (exerciseTypes.includes('conjugation')) modes.push('conjugation');
  if (exerciseTypes.includes('fill_blank')) modes.push('fill_blank');
  if (exerciseTypes.includes('choice')) modes.push('choice');
  return modes.length > 0 ? modes : ['conjugation'];
}

export function buildGrammarTree(lang: PracticeLanguage): GrammarTree {
  const curriculum = getCurriculumForLanguage(lang);
  const categories = CATEGORIES_BY_LANG[lang] ?? [];
  const nodes: Record<string, GrammarNode> = {};
  const rootIds: string[] = [];

  const allLessons = curriculum.flatMap((lv) => lv.lessons);

  for (const cat of categories) {
    const catNode: GrammarNode = {
      id: cat.id,
      parentId: null,
      label: cat.label,
      drillModes: [],
      lessonIds: [],
      children: [],
    };

    for (const topicType of cat.topics) {
      const topicLessons = allLessons.filter((l) => l.topicType === topicType);
      if (topicLessons.length === 0) continue;

      for (const lesson of topicLessons) {
        const nodeId = `${lang}_lesson_${lesson.id}`;
        const node: GrammarNode = {
          id: nodeId,
          parentId: cat.id,
          label: lesson.title,
          cefrLevel: lesson.level,
          topicType,
          drillModes: getDrillModes(lesson.exerciseTypes),
          lessonIds: [lesson.id],
          children: [],
        };
        nodes[nodeId] = node;
        catNode.children.push(nodeId);
      }
    }

    if (catNode.children.length > 0) {
      nodes[cat.id] = catNode;
      rootIds.push(cat.id);
    }
  }

  return { nodes, rootIds };
}

export function getTopicLabel(topicType: GrammarTopicType): Record<UILanguage, string> {
  return TOPIC_LABELS[topicType] ?? { en: topicType, es: topicType, fr: topicType, de: topicType };
}
