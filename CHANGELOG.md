# Changelog

## 2026-05-31 — Roadmap: On-device translation model (nice-to-have)

### Planning
- Added "On-device translation model for tap-to-translate" as nice-to-have in CLAUDE.md roadmap. Scoped to translation only (Tier 3 between persistent cache and remote LLM API). Other LLM features (explainer, exercise gen, diagnostic gen, answer validation) intentionally stay on remote LLM because small on-device models hallucinate grammar rules and miss difficulty calibration. Decision on model + runtime deferred until bundle/quality tradeoff is right; kept vendor-agnostic.

## 2026-05-31 — Implementation Plan: Auth + LLM-Proxy + Sync

### Planning
- **PLAN-auth-sync.md** added: 6-phase implementation plan covering Supabase backend setup, app auth (Apple / Google / Magic Link), LLM-proxy migration, sync engine, DSGVO/settings, and testing. Estimated 32–49h total.
- Bundles LLM-proxy (current release blocker) with auth + sync into one Supabase project. Saves backend setup work compared to building separately.
- 5 open decisions flagged (D1–D5) to confirm before Phase 1 starts: anonymous LLM access, first-login merge UX, anonymous cloud accounts, free-tier LLM rate, sync frequency.
- Recommended rollout: Phase 1 (backend) → Phase 3 (LLM-proxy alone fixes release blocker) → Phase 2+4 (auth UI + sync) → Phase 5 (DSGVO) → Phase 6 (testing).

## 2026-05-31 — Roadmap: Auth + Backend Sync (Supabase)

### Planning
- **Cross-device sync via login** added to roadmap. Providers planned: Sign in with Apple (mandatory on iOS when other OAuth is offered), Google Sign-in, and Email magic link. Backend: Supabase (Auth + Postgres + Row Level Security, free tier).
- Sync targets all Zustand stores: sm2, sm2-topic, vocab, diagnostic-history, settings, error-log, lesson-progress, session-history, seen-exercises. AsyncStorage becomes offline cache; cloud is source of truth when online + signed in.
- Conflict resolution: last-write-wins per-record with updated_at timestamps.
- Vision adjusted: "No accounts" → "Login is optional, sync is the only reason for it." The app stays fully functional offline without an account; signing in only enables cross-device sync — no marketing, profile, or social.
- Updated in CLAUDE.md, AGENTS.md, README.md.

## 2026-05-31 — Rebrand: Loro Grammar → VerbIO + vision reframed around verbs

### Changed
- **App name** "Loro Grammar" → **"VerbIO"** (display) / `verbio` (technical identifiers) across app.json, package.json, and all i18n welcome/title strings (de/en/es/fr)
- **Bundle identifier** `com.lorogrammar.app` → `com.verbio.app` (ios) + Android package
- **Slug + scheme** `loro-grammar` → `verbio`
- **Vision reframed** from "grammar drill tool" to "verb mastery tool" across CLAUDE.md, AGENTS.md, ARCHITECTURE.md, CONTENT.md. New claim: *"Master every verb. Every form. Every context."* Grammar topics now framed as scaffolding around verbs, not as standalone endpoints. Reflects what the app actually does: every exercise type ultimately tests whether you can produce the right verb form in context.
- **i18n subtitles** updated to the new brand claim across de/en/es/fr (parallel three-clause structure: Every verb. Every form. Every context.)
- **README.md added** with project overview, scope tables, tech stack, getting-started, and roadmap
- **"Serious" removed** from CLAUDE.md and AGENTS.md vision text (kept historical mention in old CHANGELOG entry for accuracy)
- Loro mascot code already absent from active codebase (lives only in archived worktrees); no UI component removals needed

## 2026-05-31 — Fix: Vocab tab swipe-to-delete not refreshing list

### Fixed
- **Vocab tab delete button** — `app/(tabs)/vocab.tsx` subscribed to `getAllVocab`/`getDueVocabCount` (function references — stable across renders), so deleting a word updated the store but never re-rendered the FlatList. Now subscribes to `items[practiceLanguage]` directly and derives `vocab` + `due` via `useMemo`.
- **Diagnostic result "Drill" button stuck on Loading** — `app/diagnostic/result.tsx` passed the `topicType` (e.g. `subjuntivo_triggers`) as `lessonIds` query param, but the drill screen expects actual curriculum lesson IDs (e.g. `es_b1_05`). Lookup found no lessons → `startSession` never fired → permanent "Loading...". Fix: convert weakness topicTypes to matching lesson IDs via the curriculum, with fallback to `AREA_TOPIC_MAP` when `weakTopicTypes` is empty. `AREA_TOPIC_MAP` now exported from `recommended-topics.ts`.

## 2026-05-16 — Grammar Info Modal, Literary Tense Tags, Dynamic Negation & Question Generators

### Added
- **Grammar info icon in Grammar Tree** — Each topic with a grammar explanation shows a document icon; tapping opens a bottom-sheet modal with rule text (markdown-rendered) + example sentences
- **Literary tense `[Lit.]` tag** — French literary tenses marked with `[Lit.]` in verb drill tense selection, conjugation tables, and progress tense mastery
- **Dynamic negation generator** — Template-based negation exercises: ES (no + verb), FR (ne...pas with elision), DE (nicht), EN (do-support: don't/doesn't/didn't + auxiliary negation haven't/won't/wouldn't)
- **Dynamic question_form generator** — Template-based yes/no question exercises: ES (¿verb...?), FR (Est-ce que with qu' elision), DE (verb-first Entscheidungsfrage with Satzklammer), EN (do-support + auxiliary inversion)
- `literary?: boolean` field on `TenseDefinition` in `src/types/verb.ts`
- `generateNegationExercises()` and `generateQuestionFormExercises()` in transformation-template-engine

### Fixed
- `german.ts` curriculum: missing object separator between `de_b1_10` and `de_b1_11` (9 TS errors)
- `spanish.ts` transformations: 5× wrong `topicType: 'passiv'` → `'pasiva_es'`
- `french.ts` transformations: 4× wrong `topicType: 'passiv'` → `'passif_fr'`
- FR elision now applied in template engine explanation strings (not just sentences)
- EN question generator: "I" stays capitalized in questions ("Do I...", not "Do i...")

## 2026-05-15 — SM-2 Spaced Repetition for Grammar Topics

### Added
- **Topic-level SM-2 tracking** — Grammar topics (ser/estar, Relativsätze, conditionals, etc.) now tracked as SM-2 items alongside verb+tense items
- `SM2Item.topicType` optional field for grammar topic items
- `createSM2TopicItem()` in `src/engine/sm2.ts`
- `recordTopicAnswer()`, `getDueTopicItems()`, `getDueTopicCount()`, `getWeakTopics()` in sm2-store
- `getChoiceSetsByTopicType()` in choices index for topic-based exercise lookup
- Topic review exercises: due topic items generate choice exercises from static choice data in review sessions
- Review screen records topic-level SM-2 grades for topic-sourced exercises

### Changed
- `app/lesson/[lessonId].tsx` — Records topic SM-2 answer for non-conjugation exercises
- `app/drill/[topicId].tsx` — Records topic SM-2 answer for all non-conjugation topic types in drill
- `app/review.tsx` — Records topic SM-2 answer when reviewing topic-sourced exercises
- `review-exercise-generator.ts` — Handles topic SM-2 items by generating choice exercises
- Review due count on home screen now includes both tense and topic due items

## 2026-05-15 — Close All Cross-Language Grammar Gaps (12 new lessons)

### Added
- **German: Komparativ & Superlativ** (`de_b1_10`) — 30 choice items (umlaut rules, irregular forms, je...desto)
- **German: Modalverben** (`de_a2_09`) — 30 choice items (können/müssen/dürfen/sollen/wollen/möchten)
- **German: Infinitivkonstruktionen** (`de_b1_11`) — 30 choice items (um...zu, ohne...zu, statt...zu)
- **German: Konditionaltypen** (`de_b2_08`) — 30 choice items (Typ I/II/III, mixed conditionals)
- **Spanish: Pasiva** (`es_b1_09`) — 30 choice items (ser+pp vs. se-passive)
- **Spanish: Relativos** (`es_b1_10`) — 30 choice items (que/quien/cual/donde/cuyo)
- **Spanish: Modales** (`es_b1_11`) — 30 choice items (poder/deber/tener que/hay que/soler)
- **French: Passif** (`fr_b1_10`) — 30 choice items (être+pp, par/de agent)
- **French: Modaux** (`fr_b1_11`) — 30 choice items (pouvoir/devoir/falloir/savoir/vouloir)
- **French: Conditionnels** (`fr_b2_08`) — 30 choice items (Type 1/2/3, mixed)
- **French: Connecteurs** (`fr_b2_09`) — 30 choice items (cependant/néanmoins/par conséquent)
- **English: Connectors** (`en_b2_08`) — 30 choice items (however/nevertheless/therefore/furthermore)
- Grammar explanations added for all 12 new lessons (rule + 3 examples in 4 UI languages)
- 12 new `GrammarTopicType` values added to type system

### Changed
- Lessons per language: Spanish 48, French 49, German 49, English 46
- Grammar explanations: Spanish 48, French 49, German 50, English 46
## 2026-04-26 — Vocabulary Learning (Grammar-Integrated)

### Added
- **Vocabulary Tab** — 5th tab "Vokabeln" for auto-collected vocabulary with SM-2 spaced repetition
  - `app/(tabs)/vocab.tsx` — Word list with search, sort (newest/A-Z/weakest), ease indicators, delete
  - `app/vocab-review.tsx` — Vocab review screen with progress bar, 3 exercise types
  - `src/stores/vocab-store.ts` — Zustand store: collectWord, getDueVocab, recordVocabAnswer, setDistractors (max 1000/language)
  - `src/engine/vocab-sm2.ts` — SM-2 adapter reusing `calculateSM2` from grammar SM-2 engine
  - `src/engine/vocab-exercise-generator.ts` — Generates 30% flashcard / 30% choice / 20% type-translation, shuffled
  - `src/types/vocab.ts` — VocabItem (with distractors), VocabFlashcard/Choice/TypeTranslation exercise types
  - `src/components/vocab/VocabFlashcard.tsx` — Show word → reveal translation → self-grade (Know/Don't Know)
  - `src/components/vocab/VocabChoice.tsx` — Multiple choice: 4 options (1 correct + 3 distractors)
  - `src/components/vocab/VocabTypeTranslation.tsx` — Type translation with answer checking
  - `src/components/vocab/VocabRow.tsx` — List row with ease dot, source icon, delete button

- **Auto-Collection from TappableText** — Every word lookup via tap-to-translate is automatically collected into vocabulary store with context sentence

- **LLM Distractors** — When a word is looked up via API, 3 similar-sounding/confusable translations are fetched in the background and stored on the VocabItem for Choice exercises. Fallback: random other vocab translations as distractors.

- **Auto-Collection from Errors** — Wrong answers (≤3 words, non-conjugation) auto-collected as vocabulary from drill, lesson, and review screens

- **Tap-to-Translate in Conjugation Exercises** — Verb infinitive is now tappable in all conjugation exercises (was plain text before)

- **Vocab Review on HomeScreen** — 3rd button (purple gradient) alongside Random Exercises and Grammar Review, with animated due-count badge

### Changed
- `app/(tabs)/_layout.tsx` — Added 5th tab (Vocab) between Verbs and Diagnostics
- `app/(tabs)/index.tsx` — Added Vocab Review button with pulse badge animation
- `src/components/exercise/TappableText.tsx` — Emits to vocab store on successful translation
- `app/review.tsx`, `app/drill/[topicId].tsx`, `app/lesson/[lessonId].tsx` — Error-based vocab collection
- `src/stores/session-history-store.ts` — Added `'vocab_review'` to SessionType
- `src/i18n/{en,de,es,fr}.json` — Added vocab tab + vocabulary UI translation keys

### Fixed
- **Vocab session abort no longer clears due items** — SM-2 grades are deferred until session completion; aborting mid-session leaves all items still due
- **HomeScreen review buttons clearly distinguished** — Grammar Review (school-outline icon, "Grammar"/"Grammatik"/...) vs. Vocab Review (book-outline icon, "Vocabulary"/"Vokabeln"/...). Descriptive subtitles when no items due ("Spaced repetition" / "Word review" etc.)

---

## 2026-04-26 — UX Improvements, Word Translation, Multilingual Diagnostic Hints

### Added
- **Tap-to-Translate Words** — Tap any word in exercise sentences to see its translation
  - `src/components/exercise/TappableText.tsx` — Splits sentence into tappable words, shows tooltip with translation
  - `src/utils/llm-word-translator.ts` — 3-tier lookup: static dictionary → persistent cache (AsyncStorage) → Claude Haiku API
  - `src/data/dictionary/` — Static offline dictionaries: ES (606), FR (596), DE (567), EN (676) entries with translations to all other languages + same-language definitions
  - Persistent cache survives app restarts (AsyncStorage, max 2000 entries)
  - Same-language tap shows brief word definition instead of translation
  - Integrated in: ChoiceExercise, FillBlankExercise, TranslationExercise, TransformationExercise, TenseRecognitionExercise, diagnostic test

- **Separate Exercise Count Settings** — Grammar and verb drills have independent exercise counts
  - `exerciseCount` (10/20) for grammar drills, `verbExerciseCount` (10/20/30) for verb drills
  - Random drill now respects exerciseCount setting (previously generated 30-40 exercises)
  - Verb drill exercise count selector moved from drill screen to Settings

- **Multilingual Diagnostic Hints** — All 427 diagnostic item hints converted to `Record<string, string>`
  - Hints now display in the user's UI language instead of always English
  - `hint` type changed to `string | Record<string, string>` for backward compatibility
  - All 4 language files updated: Spanish (94), French (106), German (107), English (120)

---

## 2026-04-26 — UX Improvements: Exit Dialog, Session History, Re-Test Prompt

### Added
- **Exit Session Dialog** — Warning modal when navigating back mid-session in drill, lesson, sprint, review, and diagnostic screens
  - `src/components/exercise/ExitSessionModal.tsx` — Reusable confirmation modal with "Stay" / "Leave" buttons
  - Android hardware back button intercepted via `BackHandler` in all session screens
  - Close button (X) added to drill, lesson, sprint, and review screen headers
  - Diagnostic test close button now shows confirmation instead of immediate back navigation
  - i18n: `session.exitTitle`, `session.exitMessage`, `session.stay`, `session.leave` in all 4 languages

- **Session History** — Tracks completed sessions with accuracy data
  - `src/stores/session-history-store.ts` — Persisted Zustand store recording session type, accuracy, exercise count, label
  - Session recording added to drill, lesson, sprint, review, and diagnostic finish handlers
  - Weekly accuracy bar chart on Progress tab (last 8 weeks, color-coded by performance)
  - Recent sessions list on Progress tab (last 10 sessions with type badge, label, date, accuracy)
  - i18n: `sessionHistory.*` keys in all 4 languages

- **Re-Diagnose Prompt** — Suggests retaking diagnostic test after 4+ weeks
  - Card on home screen when last diagnostic is ≥28 days old
  - Shows days since last test, "Retake Test" button navigating to diagnostic intro
  - Dismissible per session ("Later" button)
  - i18n: `retestPrompt.*` keys in all 4 languages

### Changed
- Drill, lesson, sprint, review screens now have close button in header row
- Progress tab empty state now also checks session history before showing "no data" message

---

## 2026-04-25 — Random Exercises per CEFR Level

### Added
- "Random Exercises" card on Grammar Tree tab (shuffle icon, between review card and CEFR filter)
- Picks up to 8 random lessons from the selected CEFR level (or user's current level if no filter)
- Navigates to existing drill screen with mixed lesson IDs
- i18n: `home.randomDrill` and `home.randomDrillDesc` in all 4 languages
- Level displayed in card subtitle and drill header (e.g. "Random Exercises (B2)")

---

## 2026-04-25 — LLM Fallback for Exhausted Diagnostic Pools

### Added
- `src/engine/llm-diagnostic-generator.ts` — Generates diagnostic items via Claude Haiku when static pool is exhausted
  - `generateLLMDiagnosticItems()`: per-area generation with difficulty/type-specific prompts
  - `generateLLMDiagnosticBatch()`: generates 4 items per area (20 total) in parallel
  - Supports all 4 item types: fill_blank, multiple_choice, transformation, error_finding
- `isPoolExhausted()` and `pickSeenItems()` helpers in diagnostic-engine.ts
- Async initialization in `diagnostic/test.tsx` with loading spinner when LLM items are being fetched
- When all 300 static items are exhausted: 5 items from seen pool (1 per area) + ~20 LLM-generated items
- Falls back to full static pool (no seen filter) if LLM fails and combined pool < 15

### Changed
- `createDiagnosticState()` always excludes seen IDs (no more "drop filter when exhausted" logic)
- `diagnostic/test.tsx` uses `useEffect` async init instead of synchronous `useState` initializer
- i18n: added `diagnostic.preparing` key in all 4 languages

---

## 2026-04-25 — Diagnostic Item Expansion (200 → 300 per language) + Seen Tracking + Bugfixes

### Added
- Expanded diagnostic item pools from 200 to 300 per language (100 new items each): ES, FR, DE, EN
- Each area now has 60 items (was 40), 6 per difficulty band (was 4)
- Seen-tracking for diagnostic items via `seen-exercises-store` with key `diagnostic`
- `createDiagnosticState()` now accepts `previouslySeenIds` — filters out items from prior tests
- Items marked as seen after each completed test in `diagnostic/test.tsx`

### Fixed
- **Diagnostic history not updating**: `progress.tsx` selected `getResultHistory` function reference (stable) instead of `results` array (reactive). Second test result was invisible until app restart.
- **CEFR "+" level logic**: Removed aggressive rounding that jumped from "B2" to "C1" at frac ≥ 0.7. Now: frac < 0.3 = base level, frac ≥ 0.3 = base+. No more skipping "+" at high fractions.

---

## 2026-04-25 — Diagnostic History with Animated Comparison

### Added
- Diagnostic result history on Diagnostics tab with date-based dropdown selector (modal)
- Animated progress bars per grammar area (600ms ease-out cubic transition when switching results)
- Diff badges showing percentage change vs. previous test (green arrow up / red arrow down)
- Comparison hint line ("Vergleich mit vorherigem Test") when previous result exists
- Date selector shows date + time + overall CEFR level per result
- Single-result view shows date without dropdown
- Always compares selected result to the chronologically previous one
- i18n dropdown labels in 4 languages
- CEFR level change indicator below level badge (e.g. "B2 → C1" with green arrow) when overall level changed between tests

---

## 2026-04-25 — Recommended Topics Filter (Diagnostic-driven)

### Added
- New `src/engine/recommended-topics.ts` — Maps diagnostic area results (<60% score) to grammar tree topicTypes per language
- "Recommended" filter chip in Grammar Tree (red, with fitness icon), appears only when diagnostic test has been completed and weaknesses exist
- Static mapping `AREA_TOPIC_MAP` per language: each diagnostic area maps to relevant grammar tree topicTypes
- When "Recommended" filter active: categories auto-expand, only weak topics shown
- Empty state message when no weaknesses found ("Keine Schwachstellen gefunden — gut gemacht!")
- Always uses the latest diagnostic result; re-taking the test automatically updates recommendations
- i18n keys for "Recommended" in all 4 languages (en/de/es/fr)
- Extended `CEFRFilterBar` to accept `FilterValue = CEFRLevel | 'recommended' | null`
- Extended `settings-store.cefrFilter` type to support `'recommended'`
- Extended `GrammarTreeView` with `recommendedTopics` prop for filtered rendering

### Threshold Logic
- Diagnostic test asks 3-5 questions per grammar area (adaptive CAT, locks at 3 with direction reversal or max 5)
- Weakness threshold: <60% per area (chosen because possible scores at 3-5 items are 0%, 25%, 33%, 40%, 50%, 60%, 67%, 75%, 80%, 100% — 60% cleanly separates real gaps from minor mistakes)

---

## 2026-04-24 — Seen Exercises Tracking (No-Repeat System)

### Added
- New `src/stores/seen-exercises-store.ts` — Zustand + AsyncStorage persisted store tracking which choice/fill-blank exercise items a user has completed per `lang:topicType`
- Methods: `markSeen()`, `filterUnseen()`, `isExhausted()`, `pickRandomSeen()`, `resetTopic()`
- Modified `generateChoiceExercises()` in `lesson-exercise-generator.ts` to filter out already-seen static items
- When all static items exhausted: picks 1 random from seen pool + fills rest from LLM cache
- Added `markSeen` calls in `app/drill/[topicId].tsx` and `app/lesson/[lessonId].tsx` on session finish
- Only static item IDs tracked (LLM-generated items with `choice-*` prefix excluded)
- SM-2 review exercises unaffected (they use a separate generation path)

---

## 2026-04-24 — French Choice Exercise Expansion (~588 → ~1,498 items)

### Added
- Expanded 13 French choice exercise files with ~910 new items total
- articles.ts: 30 → 100 items (new A2 set +35, new B1 set +35)
- etre-avoir.ts: 30 → 100 items (new A2 set +35, new B1 set +35)
- partitifs.ts: 30 → 100 items (new A2 set +35, new B1 set +35)
- pronoms-y-en.ts: 30 → 100 items (new B1 set +35, new B2 set +35)
- passe-compose-imparfait.ts: 60 → 98 items (new B2 set +38)
- concordance-temps.ts: 70 → 100 items (new C1 set +30)
- discours-indirect.ts: 70 → 100 items (new C1 set +30)
- prepositions.ts: 70 → 100 items (new C1 set +30)
- pronoms-relatifs.ts: 70 → 100 items (new C1 set +30)
- registre-formel.ts: 70 → 100 items (new C1 set +30)
- subjonctif-declencheurs.ts: 85 → 100 items (C1 +15)
- subjonctif-indicatif.ts: 80 → 100 items (C1 +20)
- pronoms-cod-coi.ts: 90 → 100 items (B2 +10)
- All new items have varied correctIndex, natural French B1-C1 sentences, plausible distractors, and 4-language explanations
- Updated CLAUDE.md French choice item count

---

## 2026-04-24 — German Choice Exercise Expansion (~690 → ~920 items)

### Added
- Expanded 9 German choice exercise files with 230 new items total
- konjunktiv-triggers.ts: 60 → 80 items (B1 +10, C1 +10)
- passiv.ts: 60 → 100 items (B1 +20, B2 +20)
- nominalisierung.ts: 60 → 80 items (B2 +10, C2 +10)
- indirekte-rede.ts: 60 → 80 items (B2 +10, C2 +10)
- adjektivdeklination.ts: 30 → 70 items (B1 +10, new B2 set +30)
- relativsaetze.ts: 60 → 80 items (B1 +10, B2 +10)
- konjunktionen.ts: 60 → 80 items (B1 +10, C2 +10)
- trennbare-verben.ts: 60 → 80 items (A1 +10, B1 +10)
- praepositionen.ts: 60 → 80 items (A2 +10, B1 +10)
- All new items have varied correctIndex (0/1/2), natural German sentences, plausible distractors, and 4-language explanations

---

## 2026-04-24 — LLM-Generated Fill-Blank Exercises

### Added
- LLM batch generator now produces a mix of choice (50%) and fill_blank (50%) exercises instead of choice-only
- New `LLMFillBlankItem` type and `LLMExerciseItem` union type in `src/types/curriculum.ts`
- `llmItemToExercise()` converter in `lesson-exercise-generator.ts` handles both LLM exercise types
- Fill-blank exercises use free-text input with LLM validation for alternative answers

### Changed
- `src/engine/llm-exercise-generator.ts` — Prompt requests mixed exercise types, parser handles both `choice` and `fill_blank` JSON items
- `src/stores/llm-exercise-cache.ts` — Cache stores `LLMExerciseItem[]` instead of `ChoiceExerciseItem[]`
- `src/engine/lesson-exercise-generator.ts` — `generateChoiceExercises()` returns `Exercise[]` to support both types from LLM cache

---

## 2026-04-24 — Shuffle Choice Exercise Options

### Fixed
- Choice exercise options are now randomly shuffled (Fisher-Yates) so the correct answer no longer appears at a predictable position
- Shuffle applied at 3 levels: `choiceItemToExercise()` (catches all paths), `grammar-template-engine.ts` (template combos), `llm-exercise-generator.ts` (LLM responses)

---

## 2026-04-24 — LLM Request Logging

### Added
- `console.log('LLM requested: ...')` before every LLM API call in:
  - `explainAnswer()` in `src/utils/llm-explainer.ts`
  - `validateAlternativeAnswer()` in `src/utils/llm-explainer.ts`
  - `generateLLMExercises()` in `src/engine/llm-exercise-generator.ts`

---

## 2026-04-24 — Pronoun Quotes in Transformation Instructions

### Changed
- `src/data/transformations/german.ts` — Wrapped pronouns in German quotes (`„er"`, `„wir"`)
- `src/data/transformations/spanish.ts` — Wrapped pronouns in Spanish quotes (`«él»`, `«nosotros»`)
- `src/data/transformations/french.ts` — Wrapped pronouns in French quotes (`« il »`, `« nous »`)
- `src/data/transformations/english.ts` — Wrapped pronouns in English quotes (`"he"`, `"we"`)

---

## 2026-04-24 — Person Badges in Exercise Headers

### Added
- Grammatical person badges (e.g., "1. Sg.", "3. Pl.") shown as first badge in conjugation exercises
- `PERSON_LABELS` mapping for all 4 languages' pronoun systems in `app/drill/[topicId].tsx`, `app/lesson/[lessonId].tsx`, `app/review.tsx`

---

## 2026-04-24 — Fix "sie/Sie" Display in German Verb Data

### Fixed
- `src/engine/conjugation/german.ts` — Changed `PRONOUNS` from `'sie/Sie'` to `'sie'`
- `src/data/tenses.ts` — Changed `germanPronouns` from `'sie/Sie'` to `'sie'`
- `src/data/verbs/overrides-de.ts` — Replaced 752 occurrences of `'sie/Sie':` → `'sie':`

---

## 2026-04-24 — Fix Near-Miss Threshold for Short Answers

### Fixed
- `src/utils/normalize-accent.ts` — Removed `Math.max(1, ...)` from Levenshtein threshold. Previously, answers ≤9 characters had a guaranteed threshold of 1, allowing wrong conjugations to pass as near-miss (e.g. "schreiben" accepted for "schreibe"). Now: threshold = `floor(length * 0.1)`, so short answers must be exact.

---

## 2026-04-24 — Remove Translation from Conjugation Exercises

### Changed
- `src/engine/exercise-generator.ts` — Removed `buildTranslationExercise` and `translation` from exercise type rotation. Conjugation drills now use only `conjugation` + `tense_recognition` (≥3 tenses). Translation exercises were redundant (single-word translation = conjugation with extra step).

---

## 2026-04-24 — French Grammar Templates

### Added
- **French grammar template sets** (`src/data/grammar-templates/french/`) — 5 topics, 774 template × word combos total
  - `etre-avoir.ts`: 6 templates × 26 verbs = 156 combos (être for movement/state-change, avoir for transitive)
  - `articles-fr.ts`: 6 templates × 30 nouns = 180 combos (le/la/les, un/une/des)
  - `passe-compose-imparfait.ts`: 6 templates × 23 words = 138 combos (PC vs. Imparfait by time markers)
  - `partitifs.ts`: 6 templates × 25 nouns = 150 combos (du/de la/de l'/des)
  - `pronoms-y-en.ts`: 6 templates × 25 phrases = 150 combos (y replaces à+noun, en replaces de+noun)

### Changed
- `src/engine/lesson-exercise-generator.ts` — Added French template lookup in `getTemplateSet()`
- CLAUDE.md, ARCHITECTURE.md — Updated grammar template counts and French template documentation

---

## 2026-04-24 — English Grammar Templates

### Added
- **English grammar template sets** (`src/data/grammar-templates/english/`) — 5 topics, 842 template x word combos total
  - `articles-en.ts`: 8 templates x 28 nouns = 224 combos (a/an/the/zero article by sound and countability)
  - `present-tenses.ts`: 6 templates x 26 words = 156 combos (Present Simple vs. Present Continuous by time marker)
  - `going-to-will.ts`: 6 templates x 26 words = 156 combos (going to for plans vs. will for spontaneous decisions)
  - `countable-uncountable.ts`: 6 templates x 26 nouns = 156 combos (much/many, a few/a little, fewer/less)
  - `comparatives.ts`: 6 templates x 25 adjectives = 150 combos (-er/-est vs. more/most vs. irregular forms)

### Changed
- `src/engine/lesson-exercise-generator.ts` — Added English template lookup in `getTemplateSet()`
- CLAUDE.md, ARCHITECTURE.md — Updated grammar template counts and English template documentation

---

## 2026-04-24 — Spanish Grammar Templates

### Added
- **Spanish grammar template sets** (`src/data/grammar-templates/spanish/`) — 5 topics, 850 template × word combos total
  - `ser-estar.ts`: 8 templates × 26 words = 208 combos (ser for identity/origin, estar for state/location)
  - `por-para.ts`: 6 templates × 26 words = 156 combos (por for cause/exchange, para for purpose/destination)
  - `articulos.ts`: 6 templates × 32 nouns = 192 combos (el/la/los/las article selection)
  - `indefinido-imperfecto.ts`: 6 templates × 24 words = 144 combos (tense selection by time marker)
  - `gustar-verbos.ts`: 6 templates × 25 words = 150 combos (gusta vs. gustan agreement)

### Changed
- `src/engine/lesson-exercise-generator.ts` — Added Spanish template lookup in `getTemplateSet()`
- CLAUDE.md, ARCHITECTURE.md — Updated grammar template counts and Spanish template documentation

---

## 2026-04-24 — LLM Batch Exercise Generator (Strategie C)

### Added
- **LLM exercise generator** (`src/engine/llm-exercise-generator.ts`) — Generates choice exercises via Claude Haiku for complex grammar topics
  - Supports all 4 languages, 60+ topic types with detailed grammar descriptions
  - Structured JSON output with multilingual explanations (en/de/es/fr)
  - 15s timeout, online check, robust JSON parsing with validation
- **LLM exercise cache** (`src/stores/llm-exercise-cache.ts`) — Zustand store for background batch caching
  - Batch size: 9 items per fetch, 30-min TTL
  - `consumeItems()` for FIFO consumption, `fetchBatch()` for background pre-loading
  - Prevents duplicate fetches, graceful offline fallback

### Changed
- `src/engine/lesson-exercise-generator.ts` — 3-tier exercise generation: templates → LLM cache → static pool
- `app/drill/[topicId].tsx` — Pre-fetches LLM exercises when entering choice-based drills
- ARCHITECTURE.md, CLAUDE.md — Documented Strategie C architecture

---

## 2026-04-24 — Grammar Template Engine (Strategie A)

### Added
- **Grammar template engine** (`src/engine/grammar-template-engine.ts`) — Generates choice exercises from template × word combinations instead of static pools
- **5 German template sets** in `src/data/grammar-templates/german/`:
  - `artikel.ts` — 8 templates × 50 nouns = 400 combos (der/die/das across Nom/Akk/Dat)
  - `sein-haben.ts` — 6 templates × 30 words = 180 combos (auxiliary verb selection)
  - `nicht-kein.ts` — 5 templates × 30 words = 150 combos (negation rules)
  - `dativ-akkusativ.ts` — 10 templates × 20 nouns = 200 combos (case after verbs)
  - `praeteritum-perfekt.ts` — 6 templates × 25 words = 150 combos (tense selection)
- Total: **1,080 unique exercises** from templates (vs. ~150 static items for same topics)

### Changed
- `src/engine/lesson-exercise-generator.ts` — Template engine integrated: checks for templates before falling back to static choice pool
- ARCHITECTURE.md — Documented template engine architecture and strategy

---

## 2026-04-24 — Merge Placement Test + Diagnostic Test

### Changed
- **Onboarding now uses diagnostic test** instead of separate placement test
  - `app/onboarding/experience.tsx` — "Has experience" routes to `diagnostic/test?fromOnboarding=true`
  - `app/diagnostic/test.tsx` — Reads `fromOnboarding` param, hides close button during onboarding
  - `app/diagnostic/result.tsx` — When `fromOnboarding`: sets CEFR level, completes onboarding, shows "Start Learning" button
  - ProgressDots updated from 3 to 2 steps (language.tsx, experience.tsx)
- `src/i18n/{en,es,fr,de}.json` — Added `diagnostic.startLearning` key

### Removed
- `app/onboarding/placement-test.tsx` — Replaced by diagnostic test
- `app/onboarding/result.tsx` — Replaced by diagnostic result screen

---

## 2026-04-20 — FR/EN Irregular Verb Expansion

### Changed
- `src/data/verbs/irregular-fr.ts` — Expanded from 290 to 323 entries (+33 rare 3rd group verbs: défaillir, saillir, poindre, ouïr, férir, seoir, messeoir, enquérir, etc.). FR irregular coverage: ~87% (323/370)
- `src/data/verbs/irregular-en.ts` — Expanded from 185 to 248 entries (+63 verbs: bereave, chide, gild, gird, heave, hew, lade, shrive, recast, etc.). EN irregular coverage: ~89% (248/280)

---

## 2026-04-20 — German + English Diagnostic Item Pools

### Added
- `src/data/diagnostic/german.ts` — 200 diagnostic items (40 per area, 8 per difficulty band 1-10)
  - indicative_tenses: Präsens, Perfekt, Präteritum, Plusquamperfekt, Futur I/II
  - subjuntivo: Konjunktiv II (würde + synthetic), Konjunktiv I (indirekte Rede)
  - conditional_hypotheses: wenn-Sätze (Gegenwart/Vergangenheit), verb-first conditionals, mixed time
  - mood_distinction: indirekte Rede, als ob, newspaper Konjunktiv, register shifts
  - structural_grammar: Artikel, Dativ/Akkusativ, trennbare Verben, Wortstellung, Relativsätze, Passiv, Adjektivdeklination
- `src/data/diagnostic/english.ts` — 200 diagnostic items (40 per area, 8 per difficulty band 1-10)
  - indicative_tenses: simple/continuous/perfect across past/present/future
  - subjuntivo: mandative subjunctive, unreal past, wish/if only, were-subjunctive
  - conditional_hypotheses: zero/first/second/third conditionals, mixed conditionals
  - mood_distinction: modals, reported speech, indirect questions
  - structural_grammar: articles, relative clauses, passive, inversion, cleft sentences

### Changed
- All 4 diagnostic item pools now complete (800 total items across ES/FR/DE/EN)

---

## 2026-04-20 — French Diagnostic Item Pool

### Added
- `src/data/diagnostic/french.ts` — 200 diagnostic items (40 per area, 8 per difficulty band 1-10)
  - indicative_tenses: présent, passé composé (être/avoir + accord), imparfait, plus-que-parfait, futur, passé simple
  - subjuntivo: subjonctif triggers, irregular stems, subjonctif passé/imparfait/plus-que-parfait
  - conditional_hypotheses: all 3 si-clause patterns, mixed conditionals, conditionnel passé, literary forms
  - mood_distinction: indicatif vs subjonctif (penser/croire, après que, il semble, superlative relatives)
  - structural_grammar: partitifs, pronoms y/en/COD/COI, relatifs, accord participe passé, gérondif

---

## 2026-04-20 — LLM Alternative Answer Validation

### Added
- **LLM-based alternative answer validation** — auto-validates potentially correct alternatives when static check fails
  - `src/utils/llm-explainer.ts` — Added `validateAlternativeAnswer()`, `shouldValidateWithLLM()`, `ValidationContext` type
  - Precise prompt returns ACCEPTED/REJECTED with brief reason; max 60 tokens
  - Eligible types: fill_blank, translation, transformation (NOT conjugation, choice, tense_recognition)
- `src/components/exercise/FeedbackOverlay.tsx` — Auto-triggers LLM validation on wrong answers for eligible types; shows "Valid alternative" banner when accepted; `onOverrideCorrect` callback for SM-2 correction
- `app/diagnostic/test.tsx` — LLM validation for fill_blank and transformation diagnostic items; flips feedback to correct if accepted
- `app/drill/[topicId].tsx`, `app/review.tsx`, `app/lesson/[lessonId].tsx`, `app/verb/drill.tsx` — Pass `onOverrideCorrect` to FeedbackOverlay for SM-2 grade correction
- `src/i18n/{en,es,fr,de}.json` — Added `exercise.alternativeAccepted` and `exercise.validating` keys

---

## 2026-04-19 — Grammar Diagnostic Test (Adaptive CAT)

### Added
- **Adaptive grammar diagnostic test** — main conversion feature
  - `src/types/diagnostic.ts` — Type definitions: DiagnosticItem (4 subtypes), DiagnosticState, DiagnosticResult, AreaResult
  - `src/engine/diagnostic-engine.ts` — Adaptive CAT algorithm: per-area difficulty branching, convergence detection, CEFR profile generation
  - `src/stores/diagnostic-store.ts` — Zustand store for persisting diagnostic results (history, comparison)
  - `src/data/diagnostic/index.ts` — Language-specific item pool loader
  - `src/data/diagnostic/spanish.ts` — 200 diagnostic items (40 per area, 8 per difficulty band 1-10)
  - `src/data/diagnostic/french.ts`, `german.ts`, `english.ts` — Empty stubs for future expansion
  - `app/diagnostic/_layout.tsx` — Stack navigation layout
  - `app/diagnostic/intro.tsx` — Pre-test intro screen (description, last result, start/retake)
  - `app/diagnostic/test.tsx` — Main test screen (4 item types, progress bar, area badge, feedback banners)
  - `app/diagnostic/result.tsx` — Structured result screen (CEFR profile, strengths, weaknesses with drill links, delta comparison)

### Changed
- `app/(tabs)/index.tsx` — Added diagnostic card at top of Grammar tab (navigates to diagnostic intro)
- `src/i18n/{en,es,fr,de}.json` — Added `diagnostic` section with 18 keys each
- `src/types/index.ts` — Re-exports diagnostic types

### Architecture
- 5 diagnostic areas tested independently: indicative_tenses, subjuntivo, conditional_hypotheses, mood_distinction, structural_grammar
- 4 item types: fill_blank (typed), transformation (typed), error_finding (MC), multiple_choice (MC)
- Difficulty 1-10 maps to CEFR A2-C2; areas converge after direction reversal or 5 items
- Test completes in 15-25 items (~6-8 minutes), permanently accessible for retake

---

## 2026-04-19 — Grammar UX Improvements + Irregular Verb Expansion

### Grammar Explanations Reformatted
- All 4 grammar data files (spanish.ts, french.ts, german.ts, english.ts) reformatted for readability
- 720 rule text blocks now use `**bold**` for key terms, `\n` line breaks, and `•` bullet lists
- GrammarHelpOverlay updated to render structured markup (bold, bullets, paragraphs)

### CEFR Filter Persisted
- Moved CEFR level filter from local `useState` to `settings-store` (Zustand + AsyncStorage)
- Filter selection now survives navigation to exercises and back

### Exercise Session Reset Fix
- Added `resetSession()` to `exercise-store.ts` — fully clears old exercises, answers, and index
- All exercise screens (drill, lesson, review, verb drill) call `resetSession()` on mount
- Fixes bug where old exercises appeared when starting a new session after browser-back exit

### French Irregular Verb Expansion (95 → 290)
- `src/data/verbs/irregular-fr.ts` — Expanded from 95 to 290 irregular verb entries (+195)
- New groups: -indre, -oindre, -uire, -ire, -aître, -endre/-ondre, -ettre, -attre, -ompre, -oir, 3rd group -ir, -ivre, -aire, -clure, -oudre, faire compounds, special verbs
- **French irregular coverage:** ~78% (290/370) — up from ~26% (95/370)

---

## 2026-04-19 — English Irregular Verb Expansion (73 → 185 forms, 155 entries)

### Added
- `src/data/verbs/irregular-en.ts` — Expanded from 73 to 155 irregular verb entries (+82) and from 96 to 185 irregular forms (+89)
- New categories: compound/prefix verbs (foresee, overthrow, rebuild, redo, rewrite, etc.), literary verbs (beseech, cleave, smite, slay, strew), practical verbs (proofread, sunburn, sublet, wed)
- All new verbs include accurate translations in all 4 languages (en, es, fr, de)

### Updated
- **English verb total:** 2,070 (1,828 extended + 155 irregular + 100 overrides, deduplicated)
- **English irregular coverage:** ~66% (185/280) — up from ~29% (73/250)

---

## 2026-04-19 — Static Verb Elimination + All Languages to 2,000+

### Architecture Change: Three-Tier → Two-Tier
- **Eliminated static verb tier entirely.** Old hand-verified conjugation tables (100/language) migrated to `static-*.ts` files with `full` overrides, merged into the irregular forms map. No more separate static verb loading.
- Added `full` field to all 4 override interfaces (SpanishIrregularForms, FrenchIrregularForms, GermanIrregularForms, EnglishIrregularForms) — engine returns provided conjugation table directly for suppletive verbs
- `src/data/verbs/index.ts` — Rewritten: two-tier loading (irregular+static → extended), dedup via seen Set

### Deleted (28 static verb files + 3 migration scripts)
- `src/data/verbs/spanish.ts`, `spanish-41-50.ts` … `spanish-91-100.ts` (7 files)
- `src/data/verbs/french.ts`, `french-41-50.ts` … `french-91-100.ts` (7 files)
- `src/data/verbs/german.ts`, `german-41-50.ts` … `german-91-100.ts` (7 files)
- `src/data/verbs/english.ts`, `english-41-50.ts` … `english-91-100.ts` (7 files)
- `scripts/verify-engine.ts`, `scripts/extract-static.ts`, `scripts/generate-overridess.ts`

### Added
- `src/data/verbs/overrides-es.ts` — 60 full overrides + 40 engine-matching entries (migrated from old static)
- `src/data/verbs/overrides-fr.ts` — 63 full overrides + 37 engine-matching entries
- `src/data/verbs/overrides-de.ts` — 94 full overrides + 6 engine-matching entries
- `src/data/verbs/overrides-en.ts` — 63 full overrides + 37 engine-matching entries
- `src/data/verbs/extended-de.ts` — +281 regular German verbs (1,460 → 1,726)
- `src/data/verbs/extended-en.ts` — +273 regular English verbs (1,557 → 1,829)

### Final Verb Counts (all 2,000+)
- **Spanish:** 2,043 (1,524 extended + 420 irregular + 100 overrides, deduplicated)
- **French:** 2,004 (1,810 extended + 95 irregular + 100 overrides, deduplicated)
- **German:** 2,000 (1,726 extended + 197 irregular + 100 overrides, deduplicated)
- **English:** 2,001 (1,829 extended + 73 irregular + 100 overrides, deduplicated)

## 2026-04-19 — German Irregular Verb System (197 verbs)

### Added
- `src/data/verbs/irregular-de.ts` — 197 German irregular (strong/mixed) verbs with override metadata
  - `GermanIrregularForms` overrides: `pres23` (du/er vowel changes), `praet` (Präteritum stem), `pp` (past participle), `konjII` (Konjunktiv II stem), `auxSein` (sein auxiliary), `imp` (imperative du-form)
  - Categories: a→ä/u/ie, e→i/ie, ei→ie/i, ie→o, i→a/u, mixed verbs (brennen/kennen/etc.), separable prefix verbs (45+)
  - Three-tier architecture: static (100) → irregular (197) → regular (1,503) = ~1,700 total

### Changed
- `src/data/verbs/index.ts` — Three-tier verb loading now active for German (was `de: []` / `de: {}`, now uses `germanIrregularEntries` / `germanIrregularForms`)
- `CONTENT.md` — Updated verb totals and irregular verb documentation

## 2026-04-19 — Verb Scaling to 2000 (Spanish + French)

### Added
- Spanish irregular verb system (390→420 verbs):
  - `src/data/verbs/irregular-es.ts` — 420 irregular Spanish verbs with override metadata
  - `SpanishIrregularForms` interface: stem changes (e>ie, o>ue, e>i, u>ue, i>ie), irregular yo, preterite stems, future stems, past participles, gerunds
  - Three-tier architecture: static (100) → irregular (420) → regular (1541) = **2000 total**
- French irregular verb system (95 verbs):
  - `src/data/verbs/irregular-fr.ts` — 95 irregular French verbs with override metadata
  - `FrenchIrregularForms` interface: present forms, future stems, past participles, passé simple stems/patterns, subjunctive overrides, être auxiliary support
  - Three-tier architecture: static (100) → irregular (95) → regular (1862) = **2004 total**
- `src/engine/conjugation/french.ts` — Extended with irregular override support (present, imparfait, passé simple, futur, subjonctif, être auxiliary for compound tenses)
- `src/engine/conjugation/spanish.ts` — Extended with irregular override support

### Changed
- `src/engine/conjugation/index.ts` — `conjugateIrregular()` now passes overrides to French engine
- `src/data/verbs/index.ts` — Three-tier verb loading for ES and FR (static → irregular → regular, dedup via seen Set)

## 2026-04-19 — Verb Scaling (Rule Engine + Extended Dictionaries)

### Added
- `src/engine/conjugation/` — Rule-based conjugation engine for regular verbs (4 languages)
  - `spanish.ts` — All 16 Spanish tenses for regular -ar/-er/-ir verbs
  - `french.ts` — All 15 French tenses for regular -er/-ir/-re verbs
  - `german.ts` — All 9 German tenses for regular (weak) verbs, with e-insertion and ge- prefix logic
  - `english.ts` — All 15 English tenses with morphology helpers (past, -ing, 3rd person)
  - `index.ts` — Unified API: `conjugateRegular(lang, infinitive)`
- Extended verb dictionaries (regular verbs only, with 4-language translations):
  - `src/data/verbs/extended-es.ts` — 1,541 Spanish regular verbs
  - `src/data/verbs/extended-fr.ts` — 1,862 French regular verbs
  - `src/data/verbs/extended-de.ts` — 1,503 German regular (weak) verbs
  - `src/data/verbs/extended-en.ts` — 1,597 English regular verbs

### Changed
- `src/data/verbs/index.ts` — Merges static verbs (100/language, hand-verified) with irregular + extended verbs (conjugations generated on-demand via rule engine, cached).

## 2026-04-19 — Verb Search + Targeted Drill

### Added
- New "Verbs" tab (2nd tab) with search bar, problem verbs card, and alphabetical verb list
- `app/verb/[infinitive].tsx` — Verb detail screen with expandable conjugation tables per tense, bookmark toggle, drill FAB
- `app/verb/drill.tsx` — Tense selection + drill session with SM-2 + error logging integration
- `src/components/verb/VerbCard.tsx` — List row component (infinitive, translation, irregular badge, bookmark)
- `src/components/verb/ConjugationTable.tsx` — Expandable pronoun-form grid per tense
- `src/stores/problem-verbs-store.ts` — Zustand store for marking problem verbs (persisted)
- Exercise header badges (pronoun + tense) in verb drill, matching grammar drill style
- i18n: 15 new keys under "verb" namespace in all 4 languages

### Changed
- Verb search filters by practice language infinitive only (not UI language translations)

### Fixed
- Exercise spread algorithm: no more 3-4 same tenses in a row, maximizes distance between same-tense exercises
- SM-2 date crash (`Invalid time value` on `toISOString`) — replaced `new Date("YYYY-MM-DD")` with safe local date construction

## 2026-04-19 — Title Quality & TS Fixes

### Fixed
- All "vs" abbreviations in curriculum titles now have a period: "vs." (102 occurrences across 4 languages)
- ~130 accent and capitalization fixes in lesson titles/descriptions (French accents, German capitalization, English Title Case)
- `src/engine/context-checker.ts` — Fixed 4 TypeScript errors: `gap.explanation.en` (type `string | undefined`) now uses `?? ''` fallback

## 2026-04-19 — LLM Explainer (Nice-to-Have)

### Added
- `src/utils/llm-explainer.ts` — Anthropic API client (Claude Haiku 4.5) that generates personalized grammar explanations from exercise context
- `.env.example` — Template for API key configuration
- "Explain" button in FeedbackOverlay on wrong answers — triggers LLM call, shows AI explanation inline
- `src/components/ui/Button.tsx` — Added `icon` prop for icon+text buttons
- i18n: `exercise.explainMore`, `exercise.thinking`, `exercise.aiExplanation` in all 4 languages

### Changed
- `src/components/exercise/FeedbackOverlay.tsx` — New props: `exercise`, `grammarRule`, `practiceLanguage`, `uiLanguage`. Shows "Explain" button on wrong answers, loading state, LLM response card.
- `app/drill/[topicId].tsx` — Passes exercise context to FeedbackOverlay
- `app/lesson/[lessonId].tsx` — Passes exercise context to FeedbackOverlay
- `app/review.tsx` — Passes exercise context to FeedbackOverlay

## 2026-04-19 — Grammar Tree UX Redesign

### Added
- Search button (magnifying glass) in CEFR filter bar — opens search bar that filters all drillable topics by label across all languages
- i18n: `home.searchPlaceholder` in all 4 languages

### Changed
- `src/data/grammar-tree/index.ts` — Flattened tree: removed all leaf nodes (depth 2), topics are directly drillable. Consolidated categories from 4 to 3 per language (Conjugation, Grammar, Advanced). CEFR badges only shown on topics with a single level, omitted for multi-level topics.
- `src/components/grammar-tree/GrammarTreeView.tsx` — Complete rewrite: card-based categories, animated expand/collapse, maxWidth 640px, search results view. No more 3-level nesting.
- `src/components/grammar-tree/GrammarNodeRow.tsx` — Simplified to 2 depths: category headers and drillable topic rows.
- `src/components/grammar-tree/CEFRFilterBar.tsx` — Integrated search button, maxWidth constraint
- `app/(tabs)/index.tsx` — Search bar, review card with maxWidth

## 2026-04-19 — Grammar Explanations Rewrite & Data Audit

### Rewritten
- `src/data/grammar/spanish.ts` — All 45 explanations rewritten with 4-8 sentence rules covering formation, usage, signal words, exceptions, common mistakes, and contrasts (4 UI languages)
- `src/data/grammar/french.ts` — All 45 explanations rewritten (same comprehensive format)
- `src/data/grammar/german.ts` — All 45 explanations rewritten (same comprehensive format)
- `src/data/grammar/english.ts` — All 45 explanations rewritten (same comprehensive format)

### Fixed (Data Audit)
- `src/data/choices/spanish/gustar-verbos.ts` — ~13 accent fixes
- `src/data/choices/spanish/conectores.ts` — ~40+ accent fixes
- `src/data/choices/german/trennbare-verben.ts` — Fixed auxiliary verb (hat → ist for aufstehen)
- `src/data/context/french.ts` — 8 grammar/accent fixes
- `src/data/choices/english/conditionals.ts` — Grammar fixes
- `src/data/context/english.ts` — Grammar fixes
- `src/types/verb.ts` — Added `past_perfect_continuous_en` and `future_continuous_en` to `EnglishTense` type
- `src/data/tenses.ts` — Added tense definitions for the two new English tense types

## 2026-04-18 — Phase 7: Onboarding Simplification & Export (COMPLETE)

### Added
- `src/utils/export-csv.ts` — CSV export of error log + SM-2 review items via expo-file-system + expo-sharing
- Accent strictness toggle (strict/loose) in settings — strict mode rejects accent-free answers
- i18n: `settings.accentMode`, `accentLoose`, `accentStrict`, `accentLooseDesc`, `accentStrictDesc`, `exportData` in all 4 languages

### Changed
- `src/stores/settings-store.ts` — Added `accentMode: 'strict' | 'loose'` setting with `setAccentMode`
- `src/stores/sm2-store.ts` — Added `getAllItems(lang)` method for export
- `src/utils/normalize-accent.ts` — `compareAnswers` accepts `strictAccents` param; strict mode rejects accent mismatches
- `src/engine/answer-checker.ts` — `checkAnswer` passes `strictAccents` through to `compareAnswers`
- All exercise screens (drill, lesson, review, sprint) pass `accentMode === 'strict'` to answer checker
- `app/(tabs)/settings.tsx` — Added accent toggle (Tolerant/Strict) and Export Data (CSV) button

### Simplified
- Onboarding: removed self-assessment screen (users go directly from experience check to placement test)
- Progress dots reduced from 4 to 3 steps

### Deleted
- `app/onboarding/self-assessment.tsx` — Redundant level picker (placement test determines level automatically)

## 2026-04-18 — Phase 6: Grammar Reference per Exercise (COMPLETE)

### Added
- `src/components/exercise/GrammarHelpButton.tsx` — "?" icon button (36px circle)
- `src/components/exercise/GrammarHelpOverlay.tsx` — Bottom sheet modal with grammar rule + examples from lesson data
- Grammar help button visible during exercises when explanation data exists for the current topic

### Changed
- `app/drill/[topicId].tsx` — Added GrammarHelpButton in progress bar + GrammarHelpOverlay, looks up explanation via `getGrammarExplanation`
- `app/lesson/[lessonId].tsx` — Same grammar help integration (already had grammar data loaded)

## 2026-04-18 — Phase 5: Sprint & Context Integration (COMPLETE)

### Added
- `app/sprint/[topicId].tsx` — New sprint screen: 60s timer, +3s correct bonus, -2s wrong penalty, 50 speed drill challenges, SM-2 + error-log integration, game-over stats (score/total/accuracy%)
- `app/sprint/_layout.tsx` — Stack layout for sprint route
- i18n: `sprint.*` keys (score, gameOver, correct, total) in all 4 languages

### Changed
- `src/components/grammar-tree/GrammarNodeRow.tsx` — Added sprint icon (flash) for leaf nodes with conjugation drill mode
- `src/components/grammar-tree/GrammarTreeView.tsx` — Added `onSprint` callback prop, passed through to GrammarNodeRow
- `app/(tabs)/index.tsx` — Added `handleSprint` handler navigating to `/sprint/[topicId]`

### Deleted
- `app/mode-a/` — Legacy tense drill mode (replaced by grammar tree drills)
- `app/mode-b/` — Legacy context mode (context data retained for future use)
- `app/mode-c/` — Legacy speed drill mode (replaced by new sprint)
- `app/mode-e/` — Legacy minimal pairs mode
- `src/stores/context-store.ts` — Legacy context state
- `src/stores/speed-drill-store.ts` — Legacy speed drill state
- `src/stores/minimal-pairs-store.ts` — Legacy minimal pairs state

## 2026-04-18 — Phase 4b: Fuzzy Matching Layer (COMPLETE)

### Added
- `src/utils/levenshtein.ts` — Pure Levenshtein distance (Wagner-Fischer, O(n*m), single-row optimized)
- `src/utils/normalize-sentence.ts` — Strip punctuation + normalize whitespace for sentence comparison
- Near-miss feedback: orange banner showing user's answer vs correct answer

### Changed
- `src/utils/normalize-accent.ts` — Complete rewrite with 4-tier comparison + Levenshtein fallback (threshold: max(1, floor(length * 0.1)))
- `src/types/exercise.ts` — `AnswerResult` extended with `nearMiss: boolean`
- `src/engine/sm2.ts` — `gradeFromAnswer` updated: nearMiss counts as grade 3 (correct with warning)
- `src/components/exercise/FeedbackOverlay.tsx` — Near-miss banner, disabled auto-advance for nearMiss + accentWarning
- All exercise screens: pass `result.nearMiss` to `gradeFromAnswer`
- i18n: `exercise.nearMiss` key in all 4 languages

## 2026-04-18 — Phase 4: Transformation Exercise (COMPLETE)

### Added
- `src/types/exercise.ts` — New `TransformationExercise` type with `sourceSentence`, `instruction`, `alternativeAnswers`
- `src/components/exercise/TransformationExercise.tsx` — Exercise view: instruction card + source sentence + text input
- `src/engine/transformation-generator.ts` — `generateTransformationExercises()` from template data, filtered by tense
- `src/data/transformations/types.ts` — `TransformationItem` type (6 transformation types: tense_change, person_change, mood_change, negation, voice_change, question_form)
- `src/data/transformations/spanish.ts` — 30 transformation items (tense changes, person changes, negation, subjuntivo, imperativo, questions)
- `src/data/transformations/french.ts` — 20 items (passé composé with être, imparfait, futur, subjonctif, negation, questions)
- `src/data/transformations/german.ts` — 20 items (Perfekt with sein/haben, Präteritum, Futur I, Konjunktiv II, negation, questions)
- `src/data/transformations/english.ts` — 20 items (past simple, present perfect, continuous, conditional, negation, questions)
- `src/data/transformations/index.ts` — Language accessor + tense filter

### Changed
- `src/engine/answer-checker.ts` — `checkAnswer()` now accepts optional `alternativeAnswers` array, checks all candidates
- `src/engine/lesson-exercise-generator.ts` — Conjugation lessons now include ~20% transformation exercises mixed in
- `src/types/grammar-tree.ts` — `DrillMode` union extended with `'transformation'`
- `app/drill/[topicId].tsx` — Renders TransformationExerciseView, passes alternativeAnswers to checkAnswer
- `app/lesson/[lessonId].tsx` — Same transformation rendering + answer checking
- `app/review.tsx` — Same transformation rendering + answer checking

## 2026-04-18 — Phase 3: Diagnostics & Error Pattern Recognition (COMPLETE)

### Added
- `src/types/error-pattern.ts` — ErrorLogEntry, ErrorPattern types (frequent_topic, frequent_tense, confusion_pair)
- `src/stores/error-log-store.ts` — Zustand store logging wrong answers with full context (max 500/language, persisted)
- `src/engine/error-pattern-engine.ts` — `analyzeErrorPatterns()` detects frequent topics (>=3), tenses (>=3), confusion pairs (>=2). `getWeeklyTrend()` returns last 8 weeks of error counts.
- i18n: `diagnostics.*` keys added to all 4 language files (en/es/fr/de)

### Changed
- `app/(tabs)/progress.tsx` — Complete rewrite as Diagnostics tab: stats overview (accuracy, lessons, 30-day errors), SM-2 review queue with drill button, error pattern cards, weekly error trend chart, tense mastery bars
- `app/lesson/[lessonId].tsx` — Logs errors to error-log-store on wrong answers (with topicType, tense, verb)
- `app/drill/[topicId].tsx` — Logs errors to error-log-store on wrong answers
- `app/review.tsx` — Logs errors to error-log-store on wrong answers
- `app/mode-a/exercise.tsx` — Logs errors to error-log-store on wrong answers
- `app/(tabs)/settings.tsx` — Reset progress now also clears error log

## 2026-04-18 — Phase 2: Grammar Tree Navigation (COMPLETE)

### Added
- `src/types/grammar-tree.ts` — GrammarNode, GrammarTree, DrillMode type definitions
- `src/data/grammar-tree/index.ts` — Auto-generates hierarchical grammar tree from existing curriculum. Categories per language (Verbs, Structure, Subjunctive, Advanced), topic labels for all 75 GrammarTopicTypes in 4 languages.
- `src/components/grammar-tree/GrammarTreeView.tsx` — Collapsible tree browser with CEFR filtering
- `src/components/grammar-tree/GrammarNodeRow.tsx` — Tree row with expand/collapse, CEFR badge, drill button
- `src/components/grammar-tree/CEFRFilterBar.tsx` — Horizontal chip bar: All / A1 / A2 / B1 / B2 / C1 / C2
- `app/drill/[topicId].tsx` — Drill screen parametrized by topic (accepts lessonIds, generates exercises from matched lessons)

### Changed
- `app/(tabs)/index.tsx` — Complete rewrite: flat lesson list replaced by hierarchical grammar tree browser with CEFR filter + SM-2 review card
- `app/(tabs)/_layout.tsx` — Tabs renamed: "Grammar" (library icon), "Diagnostics" (analytics icon), "Settings"
- All topics immediately accessible — CEFR is filter, not gate

---

## 2026-04-18 — Phase 1: SM-2 Spaced Repetition (COMPLETE)

### Added
- `src/types/sm2.ts` — SM2Item, SM2Grade, SM2ReviewResult type definitions
- `src/engine/sm2.ts` — Pure SM-2 algorithm (calculateSM2, createSM2Item, isDue, gradeFromAnswer)
- `src/stores/sm2-store.ts` — Zustand store replacing tense-mastery-store + verb-repeat-store with real SM-2 intervals
- `src/engine/review-exercise-generator.ts` — Generates exercises from SM-2 due items
- `app/review.tsx` — Review screen for SM-2 due items (accessible from home screen)

### Changed
- `app/lesson/[lessonId].tsx` — Uses SM-2 grades (0-5) instead of binary correct/wrong for tense and verb tracking
- `app/mode-a/exercise.tsx` — Uses SM-2 grades instead of old mastery store
- `app/(tabs)/index.tsx` — Shows "Review" card when SM-2 items are due, uses SM-2 store for weak tenses
- `app/(tabs)/progress.tsx` — Tense mastery scores computed from SM-2 ease factors instead of flat scores
- `app/(tabs)/settings.tsx` — Reset clears SM-2 store instead of old tense-mastery + verb-repeat stores

### Deleted
- `src/stores/tense-mastery-store.ts` — Replaced by SM-2 store
- `src/stores/verb-repeat-store.ts` — Replaced by SM-2 store

### SM-2 Algorithm Details
- Grade mapping: wrong=1, correct-with-accent-warning=3, correct=4
- EF formula: EF' = max(1.3, EF + (0.1 - (5-q) * (0.08 + (5-q) * 0.02)))
- Intervals: 1d → 6d → I(n) = I(n-1) * EF
- Failed items (grade < 3) reset to interval=1, repetitions=0
- Due items shown as review card on home screen

---

## 2026-04-18 — Phase 0: Gamification Teardown (COMPLETE)

### Deleted
- `src/stores/xp-store.ts` — XP system (totalXP, dailyGoal, weeklyHistory, streak freezes, levels)
- `src/stores/achievements-store.ts` — 19 badges, 6 categories
- `src/stores/daily-challenge-store.ts` — Daily challenge tracking
- `src/components/animations/XPPopup.tsx`, `ComboCounter.tsx`, `ScoreCountUp.tsx` — Gamification animations
- `src/components/mascot/Lingo.tsx` — Loro parrot mascot (8 emotions)
- `src/components/home/DailyStatusBar.tsx` — Streak flame, XP ring, level badge
- `app/daily-challenge.tsx`, `app/review.tsx`, `app/levelup-test.tsx` — Gamification routes

### Changed
- `src/stores/exercise-store.ts` — Removed combo and XP fields (currentCombo, bestCombo, sessionXP, addSessionXP)
- `src/stores/progress-store.ts` — Removed XP store dependency from streak freeze logic
- `src/components/animations/index.ts` — Only exports CorrectFlash and ShakeView
- `src/components/exercise/FeedbackOverlay.tsx` — Removed XP/combo display, kept correct/incorrect feedback
- `src/components/exercise/SessionComplete.tsx` — Removed medals/XP/mascot, shows accuracy % + stats
- `app/lesson/[lessonId].tsx` — Removed XP calculation, achievement hooks, combo tracking
- `app/(tabs)/index.tsx` — Removed Loro, DailyStatusBar, challenge card, review card, level-up test button, sequential unlock logic (all lessons now active)
- `app/(tabs)/progress.tsx` — Removed XPLevelCard, WeeklyChart, AchievementsScroll, streak display
- `app/(tabs)/settings.tsx` — Removed Daily Goal XP section and useXPStore import
- `app/onboarding/language.tsx` — Removed Loro mascot, updated branding to LingoDrill
- `app/onboarding/result.tsx` — Replaced Loro mascot with target emoji

---

## 2026-04-18 — Project Start

### Added
- **Git repository initialized** with initial commit (233 files, 74k lines)
- Pivot from gamified Duolingo-style app to serious grammar drill tool for B1+ adults (8 phases, all completed)

### Added (Monetization Strategy)
- **Freemium model:** Spanisch A1-A2 gratis + voller Diagnosetest. B1+/weitere Sprachen = Premium.
- **Pricing:** Single Language 14,99 EUR / Polyglot Lifetime 49,99 EUR. Keine Abos.
- **Early Bird Launch:** 9,99 EUR (3 Monate), dann regulaer 14,99 EUR.
- **Paywall design:** Transparent (Premium-Icons), kontextuell (nach Diagnose), keine Dark Patterns.
- **Conversion mechanics:** Premium-Wochenende, Geschenk-Optionen, Bildungsrabatt, offene Roadmap.
- **Launch-Plan:** Monat 1-6 nur Spanisch, Monat 6-12 Franzoesisch dazu, danach iterativ.

### Changed
- Updated CLAUDE.md, ARCHITECTURE.md, CONTENT.md with pivot context and planned changes

---

## 2026-04-18 — Expand English Choice Exercises (6 files, 12 sets)

### Changed
- **relative-clauses.ts**: Expanded both sets from 15 to 30 items each (B1: who/which/that/whose/where defining clauses; B2: non-defining with commas, preposition+which/whom, reduced relative clauses, quantifier+of which/of whom)
- **gerund-infinitive-en.ts**: Expanded both sets from 15 to 30 items each (B1: enjoy/avoid/finish/mind/suggest+gerund, want/decide/hope/plan/agree+infinitive; B2: stop/remember/try/forget/regret/go on/mean with meaning changes)
- **reported-speech-en.ts**: Expanded both sets from 15 to 30 items each (B2: tense backshift, time/place/demonstrative changes, reported questions with if/whether; C2: reporting verbs deny/admit/suggest/insist on/accuse of/warn/refuse/convince)
- **present-perfect.ts**: Expanded both sets from 15 to 30 items each (B1: just/already/yet/ever/never vs yesterday/last week/ago signal words; B2: present perfect continuous, for/since duration, past perfect continuous for cause)
- **word-order.ts**: Expanded both sets from 15 to 30 items each (C1: inversion after negative adverbials never/seldom/rarely/hardly/no sooner/nowhere; C2: conditional inversion Had/Were/Should, So+adj inversion, cleft sentences, literary fronting)
- **phrasal-verbs.ts**: Expanded both sets from 15 to 30 items each (B2: carry out/figure out/pick up/bring up/set up/work out/find out/point out/run out of/make up; C1: come up with/put up with/get away with/do away with/keep up with/live up to/look down on/stand up for)
- English choice items total: 915 → 1095 (+180 items across 12 sets)

## 2026-04-18 — Expand Spanish Choice Exercises (ser-estar, por-para, pronombres, subjuntivo-triggers)

### Changed
- **ser-estar.ts**: Expanded both sets from 15 to 30 items each (A1: nationality, profession, location, emotions, time, events, temperature, appearance; B1: ser/estar malo, bueno, rico, seguro, atento meaning changes + passive ser+pp vs state estar+pp)
- **por-para.ts**: Expanded both sets from 15 to 30 items each (A2: purpose, destination, deadline, recipient, duration, exchange, through; B1: por lo visto, por si acaso, para colmo, por más que, por supuesto, por fin, para empezar, no estar para)
- **pronombres.ts**: Expanded both sets from 15 to 30 items each (A2: lo/la/los/las with masculine/feminine/plural nouns; B1: combined pronouns se lo/se la/se los/se las + indirect with gustar-type verbs)
- **subjuntivo-triggers.ts**: Expanded both sets from 15 to 30 items each (B1: es probable que, recomendar que, preferir que, prohibir que, tener miedo de que; C1: para que, como si+imperfect subjunctive, ojalá+pluperfect, sin que, hasta que, dondequiera que, siempre que dual meaning)
- Spanish choice items total: 275 → 395 (+120 items across 8 sets)

## 2026-04-18 — Expand French Choice Exercises (4 files, 8 sets)

### Changed
- **passe-compose-imparfait.ts**: Expanded both sets from 15 to 30 items each (A2: completed vs habitual/ongoing, specific time markers, weather descriptions, sudden events; B1: interruption patterns, simultaneous actions, background vs foreground, scene-setting, sequential vs ongoing)
- **pronoms-cod-coi.ts**: Expanded both sets from 15 to 30 items each (A2: le/la/les/l' with masculine/feminine/plural nouns, elision before vowels; B1: lui/leur with verbs requiring "à", prêter/montrer/rendre/raconter/interdire/obéir)
- **prepositions.ts**: Expanded both sets from 15 to 30 items each (B1: countries/cities en/au/aux/à, s'occuper de, avoir besoin de, penser à; B2: depuis/pendant/pour/en/dans temporal, grâce à/à cause de/faute de/en raison de, adjective + à/de + infinitive)
- **subjonctif-declencheurs.ts**: Expanded both sets from 15 to 30 items each (B1: préférer/exiger/regretter que, jusqu'à ce que, afin que, sans que; C1: à condition que, de peur que, sans que, après que + indicative, pendant que + indicative, quoi que, qui que)
- French choice items total: ~528 → ~588 (+60 items across 8 sets)

## 2026-04-18 — Expand German Choice Exercises (Dativ/Akkusativ, trennbare Verben, Präpositionen)

### Changed
- **dativ-akkusativ.ts**: Expanded both sets from 15 to 30 items each (A2: helfen, danken, gehören, gefallen, schmecken, brauchen, haben, kaufen, sehen; B1: Wechselpräpositionen legen/liegen, stellen/stehen, hängen, setzen/sitzen + folgen, antworten, gratulieren)
- **trennbare-verben.ts**: Expanded both sets from 15 to 30 items each (A1: aufstehen, fernsehen, mitbringen, aufmachen, einladen, einkaufen, anrufen, anfangen + imperatives; B1: Perfekt participles with ge- insertion, subordinate clauses with dass/weil/obwohl where verbs stay together)
- **praepositionen.ts**: Expanded both sets from 15 to 30 items each (A2: zu/zur, von, in, an, auf, aus, seit, für, nach, neben + correct case; B1: Wechselpräpositionen Wo?/Wohin? pairs + temporal seit, nach, vor, während, bis)
- German choice items total: ~600 → ~690 (+90 items across 6 sets)

## 2026-04-18 — Expand German Choice Exercises (indirekte Rede, Nominalisierung, Konjunktionen)

### Changed
- **indirekte-rede.ts**: Expanded both sets from 15 to 30 items each (B2: Konjunktiv I with sein/haben/werden/modal verbs; C2: K2 when K1=indicative, formal requests with "möge", journalistic/legal attribution)
- **nominalisierung.ts**: Expanded both sets from 15 to 30 items each (B2: -ung/-keit/-heit/-nis suffixes, infinitive nouns; C2: possessive + infinitive, compound nouns, -ierung, formal genitive constructions)
- **konjunktionen.ts**: Expanded both sets from 15 to 30 items each (B1: coordinating vs subordinating, word order, temporal conjunctions; C2: je...desto, ohne dass, anstatt dass, als ob+K2, adverbial connectors)
- German choice items total: ~510 → ~600 (+90 items across 6 sets)

## 2026-04-18 — Expand German Choice Exercises (konjunktiv, passiv, relativsaetze)

### Changed
- **konjunktiv-triggers.ts**: Expanded both sets from 15 to 30 items each (B1: wishes, polite requests, unreal conditions; C1: K1 vs K2 distinction, indirect speech, K1=indicative replacement)
- **passiv.ts**: Expanded both sets from 15 to 30 items each (B1: Vorgangspassiv all tenses, Zustandspassiv; B2: Zustandspassiv vs Vorgangspassiv, sich lassen, sein+zu+Inf, subjectless passive)
- **relativsaetze.ts**: Expanded both sets from 15 to 30 items each (B1: Nom/Akk/Dat/Gen relative pronouns, verb-final order; B2: Dativ/Genitiv, prepositions, "was" after indefinite pronouns)
- German choice items total: ~420 → ~510 (+90 items across 6 sets)

## 2026-04-18 — CEFR Curriculum Expansion: 8 New Grammar Topics (all languages)

### Added
- **8 new choice exercise sets** (30 items each, 240 total new exercises):
  - German A1: nicht vs. kein (negation)
  - German B1: Adjektivdeklination (adjective endings)
  - Spanish A1: Gustar-type verbs (gustar/encantar/interesar)
  - Spanish C1: Conectores del discurso (discourse connectors)
  - French A1: Partitive articles (du/de la/des)
  - French B1: Pronoms relatifs (qui/que/ou/dont)
  - English A2: Used to (past habits)
  - English C1: Causative have/get/make/let
- **8 new curriculum lessons** — all 4 languages: 43 → 45 lessons each
- **8 new grammar explanations** with rules and examples in 4 UI languages
- **8 new GrammarTopicTypes** in types/curriculum.ts
- Updated all choice index files, curriculum files, and grammar files

### Changed
- Lesson counts per level: A1 now 9 (DE/ES/FR), A2 now 9 (EN), B1 now 9 (DE/FR), C1 now 6 (ES/EN)

---

## 2026-04-18 — Two New Spanish Choice Exercise Sets (gustar-verbos + conectores)

### Added
- **src/data/choices/spanish/gustar-verbos.ts** — 30 items (A1 level) covering gustar-type verbs (gustar, encantar, interesar, molestar, importar, parecer, doler, quedar, faltar, sobrar). Focus on correct indirect object pronoun (me/te/le/nos/os/les) and gusta vs. gustan (singular vs. plural complement).
- **src/data/choices/spanish/conectores.ts** — 30 items (C1 level) covering discourse connectors (sin embargo, no obstante, por lo tanto, en cambio, de ahi que, a pesar de que, dado que, puesto que, siempre y cuando, por mas que, aunque, si bien). Students choose the correct connector for context.
- Both files registered in `src/data/choices/spanish/index.ts`
- Spanish choice exercises: 15 → 17 files, 450 → 510 items
- Updated CLAUDE.md, CONTENT.md, ARCHITECTURE.md

---

## 2026-04-18 — French Choice Exercises: Partitifs + Pronoms Relatifs

### Added
- **src/data/choices/french/partitifs.ts** — 30 items (A1) covering partitive articles (du/de la/de l'/des), negation rules, quantity expressions, and definite vs. partitive distinctions
- **src/data/choices/french/pronoms-relatifs.ts** — 30 items (B1) covering relative pronouns (qui/que/où/dont), including subject/object distinction, place/time usage, and "de" complement patterns
- Both files registered in French choice index
- Updated CLAUDE.md, CONTENT.md data counts (French: 13 → 15 files, ~468 → ~528 items)

---

## 2026-04-18 — English Data Expansion Complete (100 Verbs + 30+ Choices + 150 Context)

### Changed
- **English verbs expanded from 40 → 100**: 6 new module files (english-41-50.ts through english-91-100.ts)
  - 60 new verbs covering the most common English verbs (feel, leave, put, mean, keep, let, become, show, hear, turn, bring, hold, stand, lose, pay, meet, sit, grow, send, fall, spend, win, teach, fly, catch, carry, believe, happen, build, choose, reach, kill, remain, suggest, raise, pass, sell, require, report, decide, pull, develop, move, return, cut, offer, remember, consider, appear, love, die, follow, create, continue, change, watch, walk, wait, stop, try)
  - All 13 English tenses conjugated per verb, all 5 pronouns
  - Module imports merged into english.ts via spread pattern
- **All 4 languages now at 100 verbs** (ES, FR, DE, EN)
- **English choice exercises**: all 17 files expanded to 30+ items per set (~540 total)
- **English context sentences**: expanded from 45 → 150 (30 per category)
- Updated CLAUDE.md data volume section

---

## 2026-04-18 — English Context Sentences Expansion (45 → 150)

### Changed
- **src/data/context/english.ts** expanded from 45 to 150 sentences (30 per category)
  - past: 12 → 30 (added Past Perfect Continuous forms, more diverse verbs/pronouns)
  - present: 11 → 30 (added state verbs, trends, schedules, annoying habits)
  - future: 11 → 30 (added more going to / will / future perfect / future continuous)
  - conditional: 11 → 30 (added more 2nd/3rd/mixed conditionals, wish + past/past perfect)
  - mixed: 0 → 30 (new category combining multiple tenses in complex sentences)
- All sentences include 4-language explanations (en/es/fr/de), diverse verbs and pronouns
- Updated CLAUDE.md data volume to reflect English 150 (30/category)

---

## 2026-04-18 — English Choice Exercises Expansion (all files to 15/set)

### Changed
- **16 English choice exercise files** expanded to 15 items per set (30 per file):
  - Batch 1 (12→30): comparatives.ts, countable-uncountable.ts, formal-register-en.ts, going-to-will.ts, past-tenses.ts, present-tenses.ts
  - Batch 2 (24→30): articles-en.ts, gerund-infinitive-en.ts, modal-verbs.ts, passive-en.ts, phrasal-verbs.ts, prepositions-en.ts, present-perfect.ts, relative-clauses.ts, reported-speech-en.ts, word-order.ts
  - conditionals.ts expanded from 36→45 (3 sets × 15)
- Total English choice items: ~360 → ~426 (all 2-set files now 30, 3-set conditionals now 45)
- All new items follow existing id prefix patterns and include 4-language explanations (en/es/fr/de)

---

## 2026-04-18 — French Data Expansion (100 Verbs + 30 Sentences)

### Added
- **60 new French verbs** (total: 100) with full conjugations across all 16 tenses
  - Split into 6 module files: `french-41-50.ts` through `french-91-100.ts`
  - Includes irregular verbs: préférer, permettre, reconnaître, paraître, suffire, devenir, revenir, etc.
  - Être-auxiliary verbs (arriver, descendre, rentrer, retourner, mourir, naître, devenir, revenir)
  - Stem-changing verbs (acheter, appeler, jeter, préférer, créer, envoyer)
- **French context sentences** expanded from 57 to 150 (30 per category: past, present, future, subjunctive, conditional)

### Changed
- **All French choice exercise sets** expanded to 30 items each (previously 12-16):
  - articles (12→30), être-avoir (12→30), comparaisons (12→30)
  - pronoms-y-en (12→30), gérondif-infinitif (12→30)
  - concordance-temps (12→30), discours-indirect (12→30)
  - registre-formel (12→30), subjonctif-indicatif (15→30)
  - prépositions (24→30), pronoms-cod-coi (24→30)
- `french.ts` refactored: base 40 verbs + 6 imported verb modules merged via spread operator

## 2026-04-18 — French Context Sentences Expansion to 150

### Changed
- **French context sentences** expanded from 57 to 150 (30 per category: past, present, future, subjunctive, conditional)
- Added 93 new context sentences in `src/data/context/french.ts`
- Covers diverse verbs (regular + irregular), all pronouns (je/tu/il/elle/nous/vous/ils/elles/on)
- Tenses used: présent, futur proche, passé composé, imparfait, plus-que-parfait, futur simple, futur antérieur, conditionnel présent, conditionnel passé, subjonctif présent

---

## 2026-04-18 — French Choice Exercise Expansion (4 files to 30 items)

### Changed
- **concordance-temps.ts** expanded from 12 to 30 items (concordance des temps at C2)
- **discours-indirect.ts** expanded from 12 to 30 items (reported speech at C2)
- **registre-formel.ts** expanded from 12 to 30 items (formal register at C2)
- **subjonctif-indicatif.ts** expanded from 15 to 30 items (subjunctive vs indicative at B2)
- French choice exercise total: ~312 → ~378 items

## 2026-04-17 — German Data Expansion (100 Verbs + 30 Sentences)

### Added
- **60 new German verbs** (total: 100) with full conjugations across all 9 tenses
  - Split into 6 module files: `german-41-50.ts` through `german-91-100.ts`
  - Includes sein-auxiliary verbs (bleiben, erscheinen, wachsen, entstehen, folgen, sterben)
  - Separable prefix verbs (annehmen, aufnehmen, ausgeben, herstellen, festhalten, etc.)
  - Mixed verbs (nennen, kennen, erkennen), modal (mögen), strong verbs with Umlaut
- **German context sentences** expanded from 50 to 150 (30 per category: past, present, future, subjunctive, imperative)

### Changed
- **All German choice exercise sets** expanded to 30 items each (previously 12-24):
  - artikel (12→30), sein-haben (12→30), praeteritum-perfekt (15→30)
  - dativ-akkusativ (24→30), trennbare-verben (24→30), konjunktiv-triggers (24→30)
  - passiv (24→30), relativsaetze (24→30), indirekte-rede (24→30)
  - nominalisierung (24→30), konjunktionen (24→30), praepositionen (24→30)
- `german.ts` refactored: base 40 verbs + 6 imported verb modules merged via spread operator

## 2026-04-17 — Spanish Data Expansion (100 Verbs + 30 Sentences)

### Added
- **60 new Spanish verbs** (total: 100) with full conjugations across all 16 tenses
  - Split into 6 module files: `spanish-41-50.ts` through `spanish-91-100.ts`
  - Includes irregular verbs: volver, empezar, oír, suponer, mantener, obtener, construir, elegir, etc.
  - All stem changes, spelling changes, and irregular participles handled correctly
- **Spanish context sentences** expanded from 56 to 150 (30 per category: past, present, future, conditional, subjunctive)

### Changed
- **All Spanish choice exercise sets** expanded to 30 items each (previously 12-15):
  - artículos (15→30), comparaciones (15→30), condicionales-mixtas (12→30)
  - estilo-indirecto (12→30), gerundio-infinitivo (12→30), indefinido-imperfecto (15→30)
  - perífrasis (12→30), preposiciones (12→30), registro (12→30)
  - subjuntivo-indicativo (15→30), usos-de-se (12→30)
- `spanish.ts` refactored: base 40 verbs + 6 imported verb modules merged via spread operator

## 2026-04-17 — Phase 4: Polish & Retention

### Added
- **Progress Screen overhaul**: XP Level card with ring progress, weekly activity bar chart (7 days), horizontal achievements scroll with earned/locked badges, 3-column stats row (streak, accuracy, lessons)
- **Onboarding ProgressDots** (`src/components/onboarding/ProgressDots.tsx`): animated dot indicators across all 4 onboarding steps
- **Onboarding Loro mascot**: waving on language selection, celebrating on result screen
- **Result screen celebration**: spring-animated mascot entrance, level badge scale-in with level-specific colors, content fade-in, button slide-up
- **Level-Up celebration sequence** in `app/levelup-test.tsx`: confetti particle burst (12 particles), Loro mascot (celebrating/motivating), animated level badge with CEFR-colored border, staggered entrance animations
- i18n keys for progress screen (xpLevel, total, weeklyActivity, achievements, lessons, completed) in all 4 languages

### Changed
- Onboarding screens: all wrapped in SafeAreaView, consistent paddingTop, ProgressDots at top
- Progress screen: restructured layout — XP card at top, 3-column stats, weekly chart, achievements, then existing tense mastery and per-level sections
- Level-up test result: replaced Ionicons trophy with Loro mascot + confetti animation

## 2026-04-17 — Phase 3: Engagement Features

### Added
- **Daily Status Bar** on Home Screen: streak flame, circular XP progress ring (daily goal), XP level badge
- **Daily Challenge** (`app/daily-challenge.tsx`): 5 questions from weak areas, 2x XP multiplier, once per day
  - Gold card on home screen when available, disappears when done
  - `src/stores/daily-challenge-store.ts` tracks completion per day
- **Review Mode** (`app/review.tsx`): exercises from weak tenses + repeat verbs, 1.5x XP, shown when 5+ weak items
  - Amber card on home screen
- **Achievements System** (`src/stores/achievements-store.ts`): 19 badges across 6 categories
  - Streak (3/7/30/100 days), Accuracy (perfect, 5x90%+), Progress (first lesson, A2, B1, C2, polyglot)
  - Volume (100/1000 exercises), Combo (5x/10x/15x), XP (500/5000/50000)
  - Auto-checked after each session, persisted via AsyncStorage
- **Streak Freeze**: auto-consumed from xp-store when streak would break, preserves streak
- i18n keys for dailyChallenge, reviewMode in all 4 languages

### Changed
- Home screen: added DailyStatusBar, Daily Challenge card, Review card above lesson list
- Lesson handleFinish: records session to achievements store, checks for new badges
- progress-store updateStreak: integrates streak freeze consumption before resetting

## 2026-04-17 — Color Scheme Overhaul & Mascot "Loro"

### Added
- **Mascot "Loro"**: Geometrisch-flat Papagei als SVG-Komponente (`src/components/mascot/Lingo.tsx`)
  - 8 Emotionen: neutral, celebrating, motivating, sad, surprised, sleeping, waving, proud
  - Schwanzfedern in 4 Sprach-Farben (ES=Rot, FR=Blau, DE=Gold, EN=Grün)
  - Integriert in SessionComplete (feiernd/motivierend je nach Score) und Home Screen Header
- New color tokens: `accent` (#14B8A6 Teal) und `accentLight` in both themes
- Dependency: `react-native-svg` for mascot SVG rendering

### Changed
- **Complete color scheme overhaul** — "Frisch & Tropisch" theme replacing generic blue:
  - Light: Mint background (#F0FDFA), Sky Blue primary (#0EA5E9), Teal accent (#14B8A6)
  - Dark: Ocean Dark background (#0C1A25), Light Sky primary (#38BDF8), Light Teal accent (#2DD4BF)
  - Rose error (#F43F5E) instead of aggressive red, Amber warning (#F59E0B)
  - All text colors teal-tinted for cohesion
- **CEFR Level Colors** updated to match tropical palette (A1=Green, A2=Teal, B1=Sky, B2=Indigo, C1=Amber, C2=Violet)
- **app.json**: Splash backgroundColor → #0EA5E9 (Sky Blue)

## 2026-04-17 — Gamification & UX Overhaul (Phase 1-2)

### Added
- **XP System**: `src/stores/xp-store.ts` — totalXP, todayXP, dailyGoal (50/100/150/200), weeklyHistory, streak freezes, XP level calculation
- **XP Earning**: correct answers earn XP (base 10 × combo multiplier up to 3x + streak bonus), session complete +20 XP, perfect session +50 XP
- **Combo Tracking**: `exercise-store.ts` now tracks currentCombo, bestCombo, sessionXP per session
- **Animation Components** (`src/components/animations/`):
  - `XPPopup.tsx` — "+N XP" flies up and fades out (reanimated)
  - `ComboCounter.tsx` — combo badge with scale bounce, color escalation (blue→gold→purple)
  - `CorrectFlash.tsx` — green overlay flash on correct answers
  - `ShakeView.tsx` — horizontal shake wrapper for wrong answers
  - `ScoreCountUp.tsx` — animated number counter (0→value)
- **SessionComplete component** (`src/components/exercise/SessionComplete.tsx`): medals (bronze/silver/gold), animated score count-up, XP summary, best combo display
- **Sound System**: `src/utils/sounds.ts` with expo-av, 9 sound slots (correct, wrong, combo, etc.), respects soundEnabled setting
- **Settings**: dailyGoal selector (50/100/150/200 XP), sound on/off toggle, soundEnabled in settings-store
- **Color Tokens**: xp, xpLight, combo, comboLight, celebration, premium in both light/dark themes
- **LEVEL_COLORS**: centralized CEFR level colors in `colors.ts` (was duplicated in LevelHeader + progress)
- **Custom Fonts**: Inter (400-800) + Space Grotesk (700) via @expo-google-fonts, loaded in `_layout.tsx`
- **Typography Styles**: xpDisplay, streakNumber, comboText, scoreNumber in `typography.ts`
- **Haptics**: hapticMedium, hapticHeavy, hapticSelection added to `utils/haptics.ts`
- i18n keys for dailyGoal, sounds, soundOn/Off in all 4 languages

### Changed
- **FeedbackOverlay**: complete overhaul with animated icon (spring scale), XP popup, combo badge, auto-advance (1.2s) on correct, no auto-advance on wrong, correction row with strikethrough
- **Lesson Exercise Screen**: animated progress bar (smooth withTiming), XP counter + combo badge in top bar, CorrectFlash overlay, ShakeView on wrong, XP earning on correct answers, SessionComplete replaces inline complete view
- **Progress bar**: now uses react-native-reanimated for smooth animation instead of hard jumps

### Dependencies
- Added: expo-av, @expo-google-fonts/inter, @expo-google-fonts/space-grotesk

## 2026-04-17 — Verb Repeat System, Exercise Count Setting & Mastery Improvements

### Added
- Verb repeat store (`src/stores/verb-repeat-store.ts`): tracks wrong verb+tense combos, requires 2 consecutive correct sessions to clear
- Exercise count setting (10 or 20) in settings, persisted in settings-store
- Verb repeat data prioritizes repeat verbs in exercise generation (up to half the session)
- Tense mastery store (`src/stores/tense-mastery-store.ts`): per-language per-tense scoring (-3 wrong, +1 correct), persisted
- Weak tenses: recommended lessons sorted to top of home screen with flame icon + orange highlight
- Mastery recording in lesson exercises, level-up test, and mode-a tense drill
- Tense mastery scores displayed on progress tab
- i18n keys for weak tenses and exercise count in all 4 languages

### Changed
- Removed retry stack (no same-session repeats) — wrong verbs come back in next session instead
- Unified exercise header layout: instruction text at top, pronoun + tense as side-by-side badges (lesson, mode-a, levelup-test screens)
- Pronouns always in practice language, capitalized in badges
- Removed pronoun/instruction rendering from individual exercise components (ConjugationExercise, FillBlankExercise, TranslationExercise)
- Removed tense name from translation exercise source text
- Pronoun field added to FillBlankExercise and TranslationExercise types
- Reset progress now also clears tense mastery and verb repeat data

## 2026-04-17 — English Full CEFR Expansion

### Added
- Full English curriculum: 43 lessons across 6 CEFR levels (A1-C2) in `src/data/curriculum/english.ts`
- English verb data: 40 verbs (30 irregular + 10 regular) with 13 tenses in `src/data/verbs/english.ts`
- English choice exercises: 17 grammar topic files (~30 sets, ~360 items) in `src/data/choices/english/`
  - articles-en, present-tenses, past-tenses, present-perfect, countable-uncountable, comparatives, prepositions-en, going-to-will, conditionals, modal-verbs, passive-en, relative-clauses, gerund-infinitive-en, reported-speech-en, phrasal-verbs, word-order, formal-register-en
- English placement test: 54 questions (9 per CEFR level A1-C2) in `src/data/placement/english.ts`
- English grammar explanations: 43 explanations (one per lesson) in `src/data/grammar/english.ts`
- English context sentences: ~45 sentences across 4 categories in `src/data/context/english.ts`
- 13 EnglishTense values and 17 English GrammarTopicType values in types
- English tense definitions, pronouns, and tense groups in `src/data/tenses.ts`
- English minimal pairs (4 tense pairs) in `src/engine/minimal-pairs-generator.ts`
- English enabled in onboarding language selection (all 4 languages now selectable)
- English lazy-loading in curriculum, grammar, placement, choice data, and lesson-exercise-generator indexes

## 2026-04-17 — French & German Full CEFR Expansion

### Added
- Full French curriculum: 43 lessons across 6 CEFR levels (A1-C2) in `src/data/curriculum/french.ts`
- Full German curriculum: 43 lessons across 6 CEFR levels (A1-C2) in `src/data/curriculum/german.ts`
- French choice exercises: 13 grammar topic files (26 sets, ~312 items) in `src/data/choices/french/`
  - etre-avoir, articles, passe-compose-imparfait, pronoms-cod-coi, pronoms-y-en, comparaisons, subjonctif-declencheurs, prepositions, subjonctif-indicatif, gerondif-infinitif, concordance-temps, discours-indirect, registre-formel
- German choice exercises: 12 grammar topic files (24 sets, ~288 items) in `src/data/choices/german/`
  - sein-haben, artikel, dativ-akkusativ, trennbare-verben, praeteritum-perfekt, konjunktiv-triggers, relativsaetze, passiv, praepositionen, indirekte-rede, nominalisierung, konjunktionen
- French placement test: 54 questions (9 per level) in `src/data/placement/french.ts`
- German placement test: 54 questions (9 per level) in `src/data/placement/german.ts`
- French grammar explanations: 43 explanations (one per lesson) in `src/data/grammar/french.ts`
- German grammar explanations: 43 explanations (one per lesson) in `src/data/grammar/german.ts`
- ~25 new GrammarTopicType values for French/German grammar topics
- Language-aware lazy-loading in curriculum, grammar, placement, and choice data indexes

### Changed
- `lesson-exercise-generator.ts` now language-aware with `getChoiceSet(lang, id)` switching on practice language
- `placement-engine.ts` / `placement-test.tsx` now uses `getPlacementQuestions(lang)` instead of hardcoded Spanish
- Curriculum, grammar, and placement index files use `require()` lazy-loading for French/German modules
- Level-up test: always 20 questions total (distributed evenly across lessons, not fixed 2 per lesson)
- Level-up test button on home screen shows next level instead of current level

## 2026-04-17 — Grammar Explanations Before Exercises

### Added
- Grammar explanation screen shown before exercises on first lesson visit
- Each lesson has a concise rule explanation (in UI language) with 2-3 example sentences (in practice language with translations)
- Grammar explanation data for all 43 Spanish lessons (`src/data/grammar/spanish.ts`)
- `GrammarExplanation` type in `src/types/curriculum.ts`
- `viewedExplanations` tracking in lesson-progress-store (persisted via AsyncStorage)
- Note icon button on LessonCard to re-read grammar explanation after first view
- Query parameter `showExplanation=true` on lesson route to force re-display
- Explanation-related i18n keys in all 4 languages (examples, startExercises)

### Changed
- LessonCard: new `hasExplanation` and `onNotesPress` props for the note icon
- Lesson screen: explanation phase before exercises on first visit, direct to exercises on subsequent visits

## 2026-04-17 — C2 Level, Level-Up Test, Settings & UX Improvements

### Added
- C2 CEFR level (Mastery) with 7 lessons: verbal periphrases, uses of SE, mixed conditionals, reported speech, formal register, nuanced subjunctive, mastery review
- 5 new choice exercise sets (60 items): perifrasis, usos de SE, condicionales mixtas, estilo indirecto, registro formal
- 9 C2 placement test questions
- New grammar topic types: perifrasis, usos_de_se, condicionales_mixtas, estilo_indirecto, registro
- C2 added to self-assessment, result screen, settings, level headers, progress screen
- Level-up test (`app/levelup-test.tsx`): 2 exercises per lesson, 80% pass threshold to advance
- Level-up test engine (`src/engine/levelup-test-generator.ts`)
- Settings: display language as dropdown menu (modal overlay)
- Settings: reset progress button with confirmation popup (resets all stores, restarts onboarding)
- Reset-related i18n keys in all 4 languages

### Changed
- Lesson titles always displayed in practice/learning language (all screens)
- Lesson descriptions displayed in practice language from B1+ (in UI language for A1/A2)
- Home screen: next level preview replaced with level-up test button
- Home screen: "max level reached" message shown at C2

### Fixed
- German umlauts missing in curriculum data (spanish.ts): ae→ä, oe→ö, ue→ü throughout
- Ambiguous comparaciones exercises: removed mejor/peor as simultaneous options (cm-a2-007, cm-a2-010)

## 2026-04-17 — CEFR Level-Based Redesign

### Added
- CEFR level system (A1-C1) with 36 Spanish lessons across 5 levels
- Onboarding flow: language selection → experience check → self-assessment → adaptive placement test → level result
- Experience screen: beginners skip directly to A1, experienced users proceed to placement test
- Settings tab with display language picker and level info
- OS language auto-detection for initial display language
- Lesson-based home screen with sequential unlocking and progress tracking
- Choice exercise type for grammar topics (SER/ESTAR, POR/PARA, articles, pronouns, etc.)
- Placement engine with adaptive difficulty algorithm
- Level store and lesson progress store
- Lesson exercise generator bridging curriculum to exercises
- LessonCard and LevelHeader UI components
- Level-based progress screen with per-lesson accuracy

### Changed
- Home screen: lesson list replaces mode cards
- Tab layout: level badge in header, language dropdowns removed (moved to Settings tab)
- Exercise types: tense field now optional (supports non-conjugation exercises)
- Exercise generator: supports verb filtering by infinitive list
- Progress screen: shows per-lesson progress instead of per-tense

### Removed
- Old onboarding redirect (replaced by full onboarding flow)
- Mode cards from home screen (legacy routes kept but unlinked)

## 2026-04-17 — Choice Exercise Data (Spanish)

### Added
- Choice exercise data for 10 Spanish grammar topics (155 total items):
  - SER vs ESTAR: A1 (15) + B1 (15)
  - POR vs PARA: A2 (15) + B1 (15)
  - Artículos: A1 (15) — el/la/un/una
  - Pronombres directos: A2 (15) + indirectos B1 (15)
  - Comparaciones: A2 (15) — más/menos/tan
  - Subjuntivo Triggers: B1 (15) + C1 (15)
  - Gerundio vs Infinitivo: B2 (12)
  - Preposiciones: B2 (12) — a/en/de/con
  - Indefinido vs Imperfecto: A2 (15)
  - Subjuntivo vs Indicativo: B2 (15)
- Index file with `getChoiceExerciseSet(id)` lookup function
- New GrammarTopicType values: `indefinido_imperfecto`, `subjuntivo_indicativo`

## 2026-04-07 — Mode B (Context Mode)

### Added
- Mode B — Context Mode:
  - Category selection screen (Past, Present, Future, Subjunctive, Conditional)
  - Context exercise screen: sentences with 1-3 gaps, only infinitive as hint
  - User must identify correct tense from context AND conjugate correctly
  - Detailed feedback: distinguishes wrong tense vs. wrong conjugation vs. both
  - Session summary with overall accuracy + tense recognition accuracy
- 56 Spanish context sentences across 5 categories
- 57 French context sentences across 5 categories
- Context answer checker with tense/conjugation differentiation
- Context session store (context-store.ts)
- Mode B progress tracking (per-category: totalGaps, correctGaps, tenseCorrect)
- Mode B card on Home screen
- i18n keys for Mode B in EN/ES/FR

### Changed
- Imperativo Negativo added (16 Spanish tenses, all 15 verbs)
- Futur proche added (15 French tenses, all 15 verbs)
- Tense badge shown on all exercise types (except Tense Recognition)
- Fill-in-blank now shows verb infinitive + tense badge instead of "todos los días"
- Input field clears between exercises (key-based remounting)
- Tense Recognition only appears when 3+ tenses selected
- Source/Target language dropdowns labeled in UI language
- "Select All" button on tense category cards
- Tense categories show "X tiempos verbales" instead of "Ejercicios"

## 2026-04-07 — Initial Implementation

### Added
- Project scaffolding with Expo SDK 52, expo-router, TypeScript
- Home screen with Mode A card
- Mode A — Tense Drill:
  - Two-level tense selection (category → tenses) with multi-select
  - 4 exercise types: Conjugation, Fill-in-the-blank, Translation, Tense Recognition
  - Feedback overlay with correct/incorrect display, accent warnings, explanations
  - Progress bar and session completion summary
- Progress Dashboard: streak display, overall accuracy, per-tense breakdown
- 15 Spanish verbs with full conjugations across 16 tenses
- 15 French verbs with full conjugations across 15 tenses
- Zustand stores with AsyncStorage persistence (settings, progress, exercise session)
- i18n support for English, Spanish, and French
- Theme system with light/dark mode support
- Accent tolerance: answers without accents accepted with soft warning
- Language dropdowns in header (Source + Target with flags)
- Per-language progress tracking (separate stats for ES and FR)
