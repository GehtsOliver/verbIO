# VerbIO — Content Guide

> Content is indexed by `GrammarTopicType` for the grammar tree, with verbs as the core data layer. All exercise types (conjugation, choice, fill-blank, translation, tense recognition, transformation) are implemented across 4 languages and ultimately serve the same goal: producing the right verb form in context.

## CEFR Curriculum

Curriculum data lives in `src/data/curriculum/{spanish,french,german,english}.ts` (with index in `src/data/curriculum/index.ts`).

### Spanish Lessons (48 total across 6 CEFR levels)

| Level | Lessons | Focus |
|-------|---------|-------|
| A1 | 9 | Presente, SER/ESTAR basics, articles, basic conjugation |
| A2 | 8 | Past tenses (Indefinido, Imperfecto), POR/PARA, direct pronouns, comparisons |
| B1 | 11 | Perfecto/Pluscuamperfecto, Subjuntivo Presente, indirect pronouns, advanced SER/ESTAR and POR/PARA, passive voice, relative pronouns, modal verbs |
| B2 | 7 | Subjuntivo Imperfecto, Condicional, gerundio/infinitivo, prepositions, subjuntivo vs. indicativo |
| C1 | 6 | Advanced subjuntivo triggers, complex tense contrasts, nuanced grammar |
| C2 | 7 | Verbal periphrases, uses of SE, mixed conditionals, reported speech, formal register |

### French Lessons (49 total across 6 CEFR levels)

| Level | Lessons | Focus |
|-------|---------|-------|
| A1 | 9 | Présent, être/avoir basics, articles, basic conjugation |
| A2 | 8 | Past tenses (passé composé, imparfait), pronouns COD/COI, Y/EN, comparisons |
| B1 | 11 | Plus-que-parfait, subjonctif présent, prepositions, advanced être/avoir and articles |
| B2 | 9 | Subjonctif vs. indicatif, gérondif/infinitif, concordance des temps, passé composé vs. imparfait advanced |
| C1 | 5 | Advanced subjunctive, concordance advanced, gérondif advanced, discours indirect |
| C2 | 7 | Discours indirect advanced, formal register, advanced subjunctive triggers, mastery review |

### German Lessons (49 total across 6 CEFR levels)

| Level | Lessons | Focus |
|-------|---------|-------|
| A1 | 9 | Präsens, sein/haben basics, Artikel, basic conjugation |
| A2 | 9 | Past tenses (Präteritum, Perfekt), Dativ/Akkusativ, trennbare Verben |
| B1 | 11 | Plusquamperfekt, Konjunktiv II, Relativsätze, Passiv, Konjunktionen |
| B2 | 8 | Advanced Passiv, Präpositionen, indirekte Rede, Nominalisierung |
| C1 | 5 | Advanced Konjunktiv, Präpositionen advanced, Nominalisierung advanced |
| C2 | 7 | Indirekte Rede advanced, Konjunktionen advanced, Nominalisierung C2, mastery review |

### English Lessons (46 total across 6 CEFR levels)

| Level | Lessons | Focus |
|-------|---------|-------|
| A1 | 8 | Present Simple, TO BE/HAVE, articles, Present Continuous, countable/uncountable |
| A2 | 9 | Past Simple/Continuous, comparatives, prepositions, going to/will |
| B1 | 8 | Present Perfect, conditionals, modals, passive, relative clauses, gerund/infinitive |
| B2 | 8 | Past Perfect, reported speech, phrasal verbs, advanced passive/prepositions |
| C1 | 6 | Future Perfect, advanced modals, phrasal verbs advanced, word order/inversion |
| C2 | 7 | Formal register, advanced reported speech/conditionals/word order, mastery review |

Each lesson is defined by a `LessonDefinition` (in `src/types/curriculum.ts`) which specifies:
- CEFR level
- Grammar topic type (conjugation or grammar choice topic)
- Target tenses and/or verb filter list
- Display title (always in practice language) and description (in practice language from B1+, UI language for A1/A2)

### Grammar Explanations

Grammar explanation data lives in `src/data/grammar/{spanish,french,german,english}.ts` (with index in `src/data/grammar/index.ts`).

Each lesson has a `GrammarExplanation` with:
- `rule` — comprehensive grammar rule in 4 languages (EN/ES/FR/DE), 4-8 sentences covering: formation rules, usage contexts, signal words, exceptions, common mistakes, and contrasts with similar structures
- `examples` — 3 example sentences in the practice language with translations in all 4 UI languages

On first visit to a lesson, the explanation is shown before exercises. After viewing, a note icon appears on the LessonCard to re-read it.

**Spanish:** 48 grammar explanations (one per lesson), covering all levels A1-C2.
**French:** 49 grammar explanations (one per lesson), covering all levels A1-C2, in `src/data/grammar/french.ts`.
**German:** 50 grammar explanations (one per lesson), covering all levels A1-C2, in `src/data/grammar/german.ts`.
**English:** 46 grammar explanations (one per lesson), covering all levels A1-C2, in `src/data/grammar/english.ts`.

### Lesson Unlocking
Lessons unlock sequentially within each level. A lesson must be completed before the next one becomes available.

## Placement Test

Placement test data lives in `src/data/placement/{spanish,french,german,english}.ts` (with index in `src/data/placement/index.ts`).

### Placement Questions per Language (54 each)
- 9 questions per CEFR level (A1, A2, B1, B2, C1, C2)
- Each question is a `PlacementQuestion` with sentence, options, correct answer, and target level
- The placement engine (`src/engine/placement-engine.ts`) uses an adaptive algorithm:
  - Starts at A2 difficulty
  - Moves up on consecutive correct answers, down on consecutive wrong answers
  - Terminates after 20-25 questions
  - Determines final CEFR level based on performance pattern
- Languages: Spanish (54), French (54), German (54), English (54) — all 4 languages fully supported

## Choice Exercises (Grammar Topics)

Choice exercise data lives in `src/data/choices/{spanish,french,german,english}/` (each with its own `index.ts`).

### Spanish Topics (21 files, 27 sets, ~1,790 items)

| File | Topic | Level | Items |
|------|-------|-------|-------|
| ser-estar.ts | SER vs ESTAR | A1, B1 | 100 |
| por-para.ts | POR vs PARA | A2, B1 | 100 |
| articulos.ts | el/la/un/una | A1 | 100 |
| pronombres.ts | Direct pronouns (lo/la/los/las) | A2 | 30 |
| pronombres.ts | Indirect pronouns (me/te/le/nos/les) | B1 | 30 |
| pronombres.ts | Combined pronouns (se lo/se la/etc.) | B2 | 40 |
| comparaciones.ts | más/menos/tan...que/como | A2 | 30 |
| comparaciones.ts | Advanced comparisons (de lo que, cuanto más, superlatives) | B1 | 70 |
| subjuntivo-triggers.ts | Subjuntivo triggers | B1 | 50 |
| subjuntivo-triggers.ts | Advanced subjuntivo triggers | C1 | 50 |
| gerundio-infinitivo.ts | Gerundio vs infinitivo | B2 | 100 |
| preposiciones.ts | a/en/de/con with verbs | B2 | 100 |
| indefinido-imperfecto.ts | Indefinido vs imperfecto | A2 | 100 |
| subjuntivo-indicativo.ts | Subjuntivo vs indicativo | B2 | 100 |
| perifrasis.ts | Verbal periphrases (ir/venir/andar/llevar/tener) | C2 | 100 |
| usos-de-se.ts | Uses of SE (reflexive/reciprocal/impersonal/passive/dative) | C2 | 100 |
| condicionales-mixtas.ts | Mixed conditionals | C2 | 100 |
| estilo-indirecto.ts | Reported speech (tense shifts) | C2 | 100 |
| registro.ts | Formal register (passive, connectors, academic) | C2 | 100 |
| gustar-verbos.ts | Gustar-type verbs (gustar/encantar/interesar/molestar/importar/parecer/doler/quedar/faltar/sobrar) | A1 | 100 |
| conectores.ts | Discourse connectors (sin embargo/no obstante/por lo tanto/de ahi que/siempre y cuando/por mas que) | C1 | 100 |
| pasiva.ts | Passive voice (ser+pp vs. se-passive) | B1 | 30 |
| relativos.ts | Relative pronouns (que/quien/cual/donde/cuyo) | B1 | 30 |
| modales.ts | Modal verbs (poder/deber/tener que/hay que/soler) | B1 | 30 |

Each item has: sentence with `___` blank, 2-3 options, correct index, and explanations in EN/ES/FR/DE.

### French Topics (19 files, 45 sets, ~1,618 items)

| File | Topic | Levels | Items |
|------|-------|--------|-------|
| etre-avoir.ts | ETRE vs AVOIR | A1, A2, B1 | 100 |
| articles.ts | Articles (le/la/un/une/du/de la) | A1, A2, B1 | 100 |
| partitifs.ts | Partitive articles (du/de la/de l'/des) | A1, A2, B1 | 100 |
| passe-compose-imparfait.ts | Passe compose vs imparfait | A2, B1, B2 | 98 |
| pronoms-cod-coi.ts | Direct/indirect pronouns | A2, B1, B2 | 100 |
| pronoms-y-en.ts | Pronouns Y and EN | A2, B1, B2 | 100 |
| comparaisons.ts | Comparisons (plus/moins/aussi) | A2, B1, B2 | 100 |
| subjonctif-declencheurs.ts | Subjunctive triggers | B1, C1 | 100 |
| prepositions.ts | Prepositions (a/de/en/dans/pour) | B1, B2, C1 | 100 |
| pronoms-relatifs.ts | Relative pronouns (qui/que/où/dont) | B1, B2, C1 | 100 |
| subjonctif-indicatif.ts | Subjunctive vs indicative | B2, C1 | 100 |
| gerondif-infinitif.ts | Gerondif vs infinitif | B2, C1 | 100 |
| concordance-temps.ts | Tense agreement | B2, C1, C2 | 100 |
| discours-indirect.ts | Reported speech | B2, C1, C2 | 100 |
| registre-formel.ts | Formal register | B2, C1, C2 | 100 |
| passif.ts | Passive voice | B1 | 30 |
| modaux.ts | Modal verbs | B1 | 30 |
| conditionnels.ts | Conditional types | B2 | 30 |
| connecteurs.ts | Discourse connectors | B2 | 30 |

### German Topics (17 files, 35 sets, ~1,010 items)

| File | Topic | Levels | Items |
|------|-------|--------|-------|
| sein-haben.ts | SEIN vs HABEN | A1, B1 | ~24 |
| artikel.ts | Articles (der/die/das) | A1, B1 | ~24 |
| nicht-kein.ts | Negation: nicht vs. kein | A1 | 30 |
| dativ-akkusativ.ts | Dative vs accusative | A2, B1 | 60 |
| trennbare-verben.ts | Separable verbs | A1, B1 | 80 |
| praeteritum-perfekt.ts | Prateritum vs Perfekt | A2, B2 | ~24 |
| komparativ-superlativ.ts | Comparative & Superlative | B1 | 30 |
| adjektivdeklination.ts | Adjective declension | B1, B2 | 70 |
| konjunktiv-triggers.ts | Konjunktiv II triggers | B1, C1 | 80 |
| relativsaetze.ts | Relative clauses | B1, B2 | 80 |
| passiv.ts | Passive voice | B1, B2 | 100 |
| praepositionen.ts | Prepositions (Wechselprapositionen) | A2, B1 | 80 |
| indirekte-rede.ts | Indirect speech (Konjunktiv I) | B2, C2 | 80 |
| nominalisierung.ts | Nominalization | B2, C2 | 80 |
| konjunktionen.ts | Conjunctions | B1, C2 | 80 |
| modalverben.ts | Modal verbs | A2 | 30 |
| infinitivkonstruktionen.ts | Infinitive constructions | B1 | 30 |
| konditional-typen.ts | Conditional types | B2 | 30 |

### English Topics (20 files, ~35 sets, ~840 items)

| File | Topic | Levels | Items |
|------|-------|--------|-------|
| articles-en.ts | Articles (a/an/the) | A1, B1 | 30 |
| present-tenses.ts | Present Simple vs Continuous | A1 | 30 |
| past-tenses.ts | Past Simple vs Continuous | A2 | 30 |
| present-perfect.ts | Present Perfect vs Past Simple | B1, B2 | 60 |
| countable-uncountable.ts | Countable vs Uncountable | A1 | 30 |
| comparatives.ts | Comparatives/Superlatives | A2 | 30 |
| prepositions-en.ts | Prepositions (in/on/at) | A2, B2 | 30 |
| going-to-will.ts | Going to vs Will | A2 | 30 |
| conditionals.ts | Conditionals (1st/2nd/3rd/mixed) | B1, B2, C2 | 45 |
| modal-verbs.ts | Modal verbs | B1, C1 | 30 |
| passive-en.ts | Passive voice | B1, B2 | 30 |
| relative-clauses.ts | Relative clauses | B1, B2 | 60 |
| gerund-infinitive-en.ts | Gerund vs Infinitive | B1, B2 | 60 |
| reported-speech-en.ts | Reported speech | B2, C2 | 60 |
| phrasal-verbs.ts | Phrasal verbs | B2, C1 | 60 |
| word-order.ts | Word order/Inversion | C1, C2 | 60 |
| formal-register-en.ts | Formal register | C2 | 30 |
| used-to.ts | Used to (past habits) | A2 | 30 |
| causative.ts | Causative have/get/make/let | C1 | 30 |
| connectors.ts | Discourse connectors | B2 | 30 |

ID convention: `{topic_abbrev}-{level}-{number}`, e.g. `se-a1-001`, `pp-b1-003`, `st-c1-012`.

### Adding New Choice Exercises

Each set follows the `ChoiceExerciseSet` interface (defined in `src/types/curriculum.ts`):

```typescript
{
  id: string;              // e.g. "ser_estar_a1"
  topicType: GrammarTopicType;
  level: CEFRLevel;
  items: ChoiceExerciseItem[];
}
```

Each item:
```typescript
{
  id: string;
  sentence: string;       // with ___ for blank
  options: string[];
  correctIndex: number;
  explanation: Record<UILanguage, string>;
}
```

## Verb Data (Conjugation Exercises)

Verb data lives in `src/data/verbs/` with a two-tier architecture managed by `index.ts`.

### Two-Tier Verb Architecture

Verbs are loaded in two tiers (irregular → extended), deduplicated by infinitive:

1. **Irregular** (override metadata + rule engine conjugation)
   - `irregular-es.ts` — 420 verbs: stem changes, irregular yo/pret/fut/pp/ger
   - `irregular-fr.ts` — 290 verbs: present forms, future stems, passé simple, être auxiliary, subjunctive overrides
   - `irregular-de.ts` — 197 verbs: vowel changes (pres23), Präteritum/Konjunktiv II stems, pp, sein auxiliary, separable prefix support
   - `irregular-en.ts` — 155 entries + 185 irregular forms: irregular past/pp forms, compound/prefix verbs
   - `overrides-*.ts` — Volle Konjugationstabellen für Verben, die der Engine nicht korrekt berechnen kann (100/Sprache)
2. **Extended** (ES: 1,524, FR: 1,810, DE: 1,726, EN: 1,828) — On-demand conjugation via rule engine

**Totals (deduplicated):** Spanish 2,043 | French ~2,100 | German 2,000 | English ~2,070

### Current Verbs

**Spanish (40):** hablar, comer, vivir, ser, estar, tener, ir, hacer, poder, decir, querer, saber, dar, trabajar, escribir, venir, poner, salir, conocer, leer, dormir, pensar, sentir, jugar, encontrar, llevar, llamar, creer, seguir, parecer, quedar, pasar, mirar, contar, caer, pedir, entender, morir, abrir, cerrar

**French (40):** parler, manger, finir, etre, avoir, aller, faire, pouvoir, vouloir, dire, savoir, donner, travailler, ecrire, venir, prendre, devoir, voir, lire, mettre, dormir, sentir, croire, suivre, connaitre, sortir, courir, recevoir, ouvrir, tenir, vivre, perdre, apprendre, comprendre, attendre, repondre, entendre, tomber, rester, partir

**German (40):** machen, sein, haben, gehen, kommen, sprechen, sehen, geben, nehmen, wissen, konnen, wollen, arbeiten, schreiben, essen, lesen, fahren, finden, werden, denken, spielen, kaufen, lernen, verstehen, helfen, tragen, schlafen, laufen, fallen, halten, stehen, liegen, sitzen, ziehen, bringen, rufen, steigen, schliessen, beginnen, vergessen

**English (40):** be, have, do, go, come, say, make, take, get, know, think, see, want, give, find, tell, work, call, try, leave, keep, let, begin, show, hear, play, run, move, live, write, read, speak, bring, hold, stand, set, put, turn, pay, buy

### Supported Tenses

**Spanish (16):** Presente, Presente Continuo, Preterito Indefinido, Preterito Imperfecto, Preterito Perfecto, Preterito Pluscuamperfecto, Futuro Simple, Futuro Perfecto, Condicional Simple, Condicional Perfecto, Subjuntivo Presente, Subjuntivo Imperfecto, Subjuntivo Perfecto, Subjuntivo Pluscuamperfecto, Imperativo Afirmativo, Imperativo Negativo

**French (15):** Present, Passe Compose, Imparfait, Passe Simple, Plus-que-parfait, Futur Simple, Futur Anterieur, Conditionnel Present, Conditionnel Passe, Subjonctif Present, Subjonctif Imparfait, Subjonctif Passe, Subjonctif Plus-que-parfait, Imperatif, Futur Proche

**German (9):** Prasens, Prateritum, Perfekt, Plusquamperfekt, Futur I, Futur II, Konjunktiv I, Konjunktiv II, Imperativ

**English (13):** Present Simple, Present Continuous, Past Simple, Past Continuous, Present Perfect, Present Perfect Continuous, Past Perfect, Future (will), Future (going to), Future Perfect, Conditional, Conditional Perfect, Imperative

### Adding New Verbs

Each verb follows the `Verb` interface:

```typescript
{
  infinitive: string;
  translation: { en: string; es: string; fr: string; de: string };
  isIrregular: boolean;
  conjugations: {
    [tense]: {
      [pronoun]: string; // conjugated form
    }
  }
}
```

**Pronouns:**
- Spanish: yo, tu, el/ella, nosotros, vosotros, ellos/ellas
- Spanish (Imperative): tu, usted, nosotros, vosotros, ustedes
- French: je, tu, il/elle, nous, vous, ils/elles
- French (Imperative): tu, nous, vous
- German: ich, du, er/sie/es, wir, ihr, sie/Sie
- German (Imperative): du, ihr, Sie

## Context Sentences (Legacy Mode B)

Context data lives in `src/data/context/spanish.ts`, `src/data/context/french.ts`, `src/data/context/german.ts`, and `src/data/context/english.ts`.

### Current Content

**Spanish:** 56 sentences across 5 categories (Past 12, Present 11, Future 11, Subjunctive 11, Conditional 11)

**French:** 150 sentences across 5 categories (Past 30, Present 30, Future 30, Subjunctive 30, Conditional 30)

**German:** 50 sentences across 5 categories (Past 12, Present 11, Future 11, Subjunctive 11, Imperative 5)

**English:** 150 sentences across 5 categories (Past 30, Present 30, Future 30, Conditional 30, Mixed 30)

### Categories
- **past** — Indefinido vs. Imperfecto vs. Perfecto vs. Pluscuamperfecto (ES) / Passe compose vs. Imparfait vs. Plus-que-parfait (FR)
- **present** — Presente vs. Presente Continuo (ES) / Present vs. Futur proche (FR)
- **future** — Futuro Simple vs. Futuro Perfecto (ES) / Futur simple vs. Futur anterieur (FR)
- **subjunctive** — Subjuntivo Presente vs. Subjuntivo Imperfecto (ES) / Subjonctif present (FR)
- **conditional** — Condicional Simple vs. Condicional Perfecto (ES) / Conditionnel present vs. Conditionnel passe (FR)

### Adding New Context Sentences

Each sentence follows the `ContextSentence` interface:

```typescript
{
  id: string;                    // e.g. "es-past-001"
  template: string;              // "Ayer, Maria {0} al mercado y {1} frutas."
  gaps: ContextGap[];            // 1-3 gaps per sentence
  category: string;              // "past", "present", "future", "subjunctive", "conditional"
  language: PracticeLanguage;    // "es", "fr", or "de"
}
```

Each gap:
```typescript
{
  infinitive: string;                        // the verb in infinitive form
  correctTense: Tense;                       // which tense is correct
  correctForm: string;                       // the correct conjugated form
  pronoun: string;                           // for explanation purposes
  explanation: Partial<Record<UILanguage, string>>;  // why this tense (en, es, fr, de)
}
```

**Key rule:** The sentence context must make it **unambiguous** which tense is correct. Use clear context clues (temporal markers, trigger phrases, etc.).

## Speed Drill (Legacy Mode C)

Mode C reuses Mode A's verb data. No additional content needed -- challenges are generated from the same verb conjugation tables. The generator picks random verb + tense + pronoun combos and the user conjugates under time pressure.

## Minimal Pairs (Legacy Mode E)

Confusable tense pairs are defined in `src/engine/minimal-pairs-generator.ts`.

### Spanish Pairs (5)
- **Indefinido vs. Imperfecto** — the classic confusion (completed vs. habitual past)
- **Perfecto vs. Indefinido** — present relevance vs. specific past moment
- **Subjuntivo Presente vs. Presente** — subjunctive triggers vs. factual statements
- **Futuro Simple vs. Condicional Simple** — certain future vs. hypothetical
- **Subjuntivo Imperfecto vs. Imperfecto** — hypothetical "si" clauses vs. habitual past

### French Pairs (5)
- **Passe compose vs. Imparfait** — completed vs. habitual past
- **Futur simple vs. Conditionnel present** — certain future vs. hypothetical
- **Subjonctif present vs. Present** — subjunctive triggers vs. factual
- **Passe simple vs. Imparfait** — literary past vs. habitual past
- **Plus-que-parfait vs. Passe compose** — action before another past action vs. simple past

### German Pairs (4)
- **Prateritum vs. Perfekt** — written/formal past vs. spoken past
- **Konjunktiv I vs. Konjunktiv II** — indirect speech vs. hypothetical conditions
- **Prasens vs. Futur I** — present facts vs. future plans
- **Perfekt vs. Plusquamperfekt** — completed past vs. action before another past action

Each pair has quadrilingual context hints and explanations (EN/ES/FR/DE) that clarify why each tense is used in a given context.

## Tense Definitions

Tense metadata lives in `src/data/tenses.ts`. Each tense has:
- `id` — machine-readable key
- `label` — display name per UI language (EN/ES/FR/DE)
- `pronouns` — list of pronouns for that language

Groups are defined in `getTenseGroupsForLanguage()`: Present, Past, Future, Conditional, Subjunctive, Imperative.

## Grammar Diagnostic Items

Diagnostic item pools live in `src/data/diagnostic/{spanish,french,german,english}.ts`.

### Structure
- 5 areas: indicative_tenses, subjuntivo, conditional_hypotheses, mood_distinction, structural_grammar
- 4 item types: fill_blank (typed), transformation (typed), error_finding (MC), multiple_choice (MC)
- Difficulty scale 1-10: 1-2=A2, 3-4=B1, 5-6=B2, 7-8=C1, 9-10=C2
- Each item has quadrilingual explanations (en/es/fr/de)

### Coverage
| Language | Items | Status |
|----------|-------|--------|
| Spanish | 200 | Complete (40/area, 8/difficulty band) |
| French | 0 | Stub |
| German | 0 | Stub |
| English | 0 | Stub |
