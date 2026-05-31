# VerbIO — Architecture

> Verb mastery tool for B1+ adults: produce the right verb form in any context. No gamification. Next: TestFlight beta.

## Screen Flow (Post Pivot)

```
App Launch → Onboarding (if not onboarded, 2 steps with ProgressDots)
  → Language Selection (practice language, UI defaults to OS language)
    → Experience Check (beginner → A1 direct, experienced → diagnostic test)
      → Diagnostic Test (adaptive CAT, 15-25 items) → Result (CEFR profile + level) → Grammar

Grammar (Tab 1) — Grammar Tree Browser
  ├── Diagnostic card → Grammar Diagnostic (app/diagnostic/)
  │     ├── Intro screen (app/diagnostic/intro.tsx) — description, last result, start/retake
  │     ├── Test screen (app/diagnostic/test.tsx) — adaptive CAT, 15-25 items
  │     │     └── 4 item types: fill_blank, transformation, error_finding, multiple_choice
  │     │     └── 5 areas tested independently with difficulty branching (1-10)
  │     │     └── Area locks after convergence (direction reversal) or 5 items
  │     └── Result screen (app/diagnostic/result.tsx) — CEFR profile, strengths, weaknesses, drill links
  ├── Review card (shown when SM-2 items are due) → Review Screen (app/review.tsx)
  ├── CEFR Filter Bar (All / A1 / A2 / B1 / B2 / C1 / C2 / Recommended)
  │     └── "Recommended" chip (red, fitness icon) — only shown when diagnostic test completed with weaknesses
  │     └── Filters grammar tree to topics from diagnostic areas scoring <60%
  │     └── Categories auto-expand when Recommended filter active
  ├── Search button (magnifying glass) in CEFR bar — filters topics by label
  ├── Collapsible grammar tree (Category → Lesson, 2-level flat)
  │     └── Tap lesson → Drill Screen (app/drill/[topicId].tsx)
  │     └── Tap flash icon → Sprint Screen (app/sprint/[topicId].tsx)
  │           └── 60s timed conjugation drill (+3s bonus, -2s penalty)
  │                 └── Game Over → Stats (score/total/accuracy%) → Grammar
  │           └── Exercise session (conjugation / choice / fill-blank / translation / tense-recognition / transformation)
  │                 ├── Topic title shown at top (h3), person badge (1. Sg., 3. Pl.) + pronoun + tense badges
  │                 ├── Each: answer → Feedback Overlay (correct/incorrect/near-miss + explanation) → next
  │                 └── After last: Session Complete (accuracy %, stats) → Grammar
  └── Legacy lesson route still available (app/lesson/[lessonId].tsx)

Diagnostics (Tab 2) — Diagnostic History + Error Patterns + SM-2 Queue
  ├── Diagnostic Results History
  │     ├── Date dropdown selector (modal, when multiple results exist)
  │     ├── Animated progress bars per area (600ms ease-out cubic, re-animate on result switch)
  │     ├── Diff badges vs. previous test (green ↑ / red ↓ with absolute difference)
  │     └── Comparison hint line when previous result available
  ├── Stats Row (accuracy, lessons completed, exercises done)
  ├── SM-2 Review Queue status + drill button
  └── Error Patterns (frequent topics/tenses, confusion pairs)

Verbs (Tab 2) — Verb Search + Conjugation + Targeted Drill
  ├── Search bar (filters by infinitive in practice language)
  ├── Problem verbs card (marked verbs, "Drill All" button)
  ├── Alphabetical verb list (~1,600-1,700 per language, VerbCard rows)
  │     └── Tap verb → Verb Detail (app/verb/[infinitive].tsx)
  │           ├── Expandable conjugation tables per tense (ConjugationTable)
  │           ├── Bookmark toggle (problem verb)
  │           └── "Start Drill" FAB → Tense Selection + Drill (app/verb/drill.tsx)
  │                 ├── Tense checkboxes, item count (10/20/30)
  │                 └── Exercise session with SM-2 + error logging

Settings (Tab 4) — Display language, exercise count, sounds, accents, export, reset
  └── Change UI language, exercise count (10/20), sound toggle, accent mode (strict/loose), CSV export, reset progress

```

## Component Hierarchy

```
RootLayout (ThemeContext, i18n init)
├── app/index.tsx (redirect: onboarding if not onboarded, else tabs)
├── onboarding/
│   ├── _layout.tsx (stack layout)
│   ├── language.tsx (practice language selection, UI in OS language)
│   └── experience.tsx (beginner → A1 direct, experienced → diagnostic test)
├── (tabs)/
│   ├── _layout.tsx (Tab bar)
│   ├── index.tsx (Grammar Tree: hierarchical topic browser, CEFR filter, SM-2 review card, re-test prompt)
│   ├── progress.tsx (Diagnostics: diagnostic history, error patterns, SM-2 queue, session history + weekly accuracy)
│   ├── verbs.tsx (Verb tab: search, problem verbs, alphabetical list)
│   └── settings.tsx (Display language, exercise count, sound toggle, accent mode, CSV export, reset progress)
├── lesson/
│   ├── _layout.tsx (stack layout)
│   └── [lessonId].tsx (exercise session for a specific lesson)
│       ├── ConjugationExerciseView
│       ├── FillBlankExerciseView
│       ├── TranslationExerciseView
│       ├── TenseRecognitionExerciseView
│       ├── ChoiceExercise (multiple choice for grammar topics)
│       ├── TransformationExerciseView
│       ├── GrammarHelpButton ("?" icon) + GrammarHelpOverlay (bottom sheet)
│       ├── FeedbackOverlay (correct/incorrect/near-miss + explanation, auto-advance)
│       └── SessionComplete (accuracy %, stats)
├── diagnostic/
│   ├── _layout.tsx (stack layout)
│   ├── intro.tsx (pre-test intro: description, last result, start/retake button)
│   ├── test.tsx (adaptive CAT test: 4 item types, progress bar, area badge, feedback)
│   └── result.tsx (CEFR profile card, strengths, all areas with bars, weaknesses with drill links)
├── drill/
│   ├── _layout.tsx (stack layout)
│   └── [topicId].tsx (drill session, GrammarHelpButton, ExitSessionModal, session recording)
├── verb/
│   ├── _layout.tsx (stack layout)
│   ├── [infinitive].tsx (verb detail: conjugation tables, bookmark, drill FAB)
│   └── drill.tsx (tense selection + exercise session with SM-2)
├── review.tsx (SM-2 due items review session, ExitSessionModal, session recording)
└── sprint/
    ├── _layout.tsx (stack layout)
    └── [topicId].tsx (60s timed drill, SM-2 + error-log, ExitSessionModal, session recording)
```

## Data Flow

### Onboarding + Diagnostic
```
Language Selection (UI auto-detected from OS) → Experience Check
  → Beginner: sets A1, skips test → Home
  → Experienced: Diagnostic Test (adaptive CAT, same as Grammar tab diagnostic)
    → diagnostic-engine.ts: 5 grammar areas, difficulty 1-10, convergence detection
    → Seen-tracking: excludes previously answered items via seen-exercises-store
    → When pool exhausted: 5 seen items (1/area) + ~20 LLM-generated items (llm-diagnostic-generator.ts)
    → Falls back to full pool if LLM unavailable
    → After 15-25 items → determines per-area CEFR profile + overall level
      → diagnostic-store.addResult() (persists history)
      → level-store.setCurrentLevel(overallLevel)
      → settings-store.setOnboarded(true)
```

### Lesson Exercises
```
Curriculum (src/data/curriculum/{spanish,french,german,english}.ts) — 45 lessons each across 6 CEFR levels
  → Home screen loads lessons for current level via getCurriculumForLanguage(lang)
    → User taps LessonCard → lesson/[lessonId].tsx
      → lesson-exercise-generator.ts (bridges lesson definition to exercises)
        → For conjugation topics: exercise-generator.ts (with verbFilter for lesson's verb list)
        → For grammar topics (choice):
          1. Template engine check: getTemplateSet(lang, topicType) — if templates exist, generates from templates
             → grammar-template-engine.ts: template × word combinatorial generation (1,080 DE + 850 ES + 774 FR + 842 EN combos)
          2. Fallback: static ChoiceExerciseSet via getChoiceSet(lang, id) from src/data/choices/{es,fr,de,en}/
          → exercise-store (holds current session + lessonId)
            → Exercise Screen (renders by type)
              → answer-checker.ts (validates answer)
                → lesson-progress-store.recordLessonAnswer (persists via AsyncStorage)
                → error-log-store.logError (on wrong answers — feeds diagnostics)
                  → error-pattern-engine.ts (analyzeErrorPatterns, getWeeklyTrend)
```

### Grammar Template Engine (Strategie A — Rule-Based Topics)
```
src/engine/grammar-template-engine.ts — Core engine
  → GrammarTemplate: sentenceTemplate + options + getCorrectIndex(word) + getExplanation(word)
  → WordEntry: word string + meta Record<string, string>
  → generateFromTemplates(templateSet, count): shuffles all template×word combos, picks N

src/data/grammar-templates/german/ — German template sets (5 topics, 1,080 combos total)
  → artikel.ts:             8 templates × 50 nouns = 400 (Nom/Akk/Dat cases)
  → sein-haben.ts:          6 templates × 30 words = 180 (state vs. possession)
  → nicht-kein.ts:          5 templates × 30 words = 150 (negation rules)
  → dativ-akkusativ.ts:    10 templates × 20 nouns = 200 (case after verbs)
  → praeteritum-perfekt.ts: 6 templates × 25 words = 150 (tense selection)

src/data/grammar-templates/spanish/ — Spanish template sets (5 topics, 850 combos total)
  → ser-estar.ts:            8 templates × 26 words = 208 (identity/origin vs. state/location)
  → por-para.ts:             6 templates × 26 words = 156 (cause/exchange vs. purpose/destination)
  → articulos.ts:            6 templates × 32 nouns = 192 (el/la/los/las)
  → indefinido-imperfecto.ts:6 templates × 24 words = 144 (completed vs. habitual past)
  → gustar-verbos.ts:        6 templates × 25 words = 150 (gusta vs. gustan)

src/data/grammar-templates/french/ — French template sets (5 topics, 750+ combos total)
  → etre-avoir.ts:              6 templates × 26 words = 156 (être vs. avoir as auxiliary)
  → articles-fr.ts:             6 templates × 30 nouns = 180 (le/la/les, un/une/des)
  → passe-compose-imparfait.ts: 6 templates × 23 words = 138 (PC vs. Imparfait context signals)
  → partitifs.ts:               6 templates × 25 nouns = 150 (du/de la/de l'/des)
  → pronoms-y-en.ts:            6 templates × 25 phrases = 150 (y vs. en pronoun replacement)

src/data/grammar-templates/english/ — English template sets (5 topics, 842 combos total)
  → articles-en.ts:            8 templates × 28 nouns = 224 (a/an/the/zero article)
  → present-tenses.ts:         6 templates × 26 words = 156 (simple vs. continuous)
  → going-to-will.ts:          6 templates × 26 words = 156 (plans vs. spontaneous)
  → countable-uncountable.ts:  6 templates × 26 nouns = 156 (much/many, few/little, fewer/less)
  → comparatives.ts:           6 templates × 25 adjectives = 150 (-er/-est vs. more/most vs. irregular)

Integration: lesson-exercise-generator.ts checks for templates before static pool.
Templates preferred because: virtually infinite variety, no repetition, zero storage cost.
Static pool remains as fallback for topics without templates.
```

### LLM Batch Generator (Strategie C — Complex Topics)
```
src/engine/llm-exercise-generator.ts — Generates mixed exercises via Claude Haiku
  → buildBatchPrompt(): topic description + count + avoid-list → structured JSON prompt
    → Requests 50% choice + 50% fill_blank exercises per batch
  → generateLLMExercises(): API call (Haiku 4.5, 2000 tokens, 15s timeout)
  → parseResponse(): extracts + validates JSON array, handles both exercise types
    → Choice items: options shuffled (Fisher-Yates) so correct answer position is random
    → Fill-blank items: sentence with ___, correctAnswer, free-text input

src/stores/llm-exercise-cache.ts — Background batch cache (Zustand, in-memory)
  → Stores LLMExerciseItem[] (union of choice + fill_blank items)
  → fetchBatch(lang, topicType): triggers background generation of 9 items
  → consumeItems(lang, topicType, count): FIFO consumption for exercise sessions
  → Prevents duplicate fetches, 30-min TTL, graceful offline fallback

3-tier generation flow (lesson-exercise-generator.ts):
  1. Templates exist (5 DE + 5 ES + 5 FR + 5 EN topics) → template engine (instant, 3,546 combos)
  2. LLM cache has items → serve from cache + pre-fetch next batch
     → llmItemToExercise() converts to ChoiceExercise or FillBlankExercise
  3. Fallback → static choice pool (30 items per set)

Pre-fetch trigger: drill/[topicId].tsx fires fetchBatch() on mount for choice topics,
so LLM items are ready by the time the user finishes static exercises.

Applicable to 60+ topics across 4 languages (all complex grammar without templates).
Cost: ~$0.001 per batch (9 items × Haiku), amortized across sessions.
```

### Grammar Diagnostic (Adaptive CAT)
```
Grammar Tab (diagnostic card) → diagnostic/intro.tsx
  → getDiagnosticItems(lang) — loads item pool from src/data/diagnostic/{lang}.ts
  → createDiagnosticState(pool) — initializes 5 areas at difficulty 5
  → Test loop (diagnostic/test.tsx):
    → getNextItem(state) — round-robin area, difficulty-matched item picking
    → User answers → checkAnswer() for typed items, index comparison for MC/error_finding
    → recordAnswer(state, item, correct) — adjusts area difficulty (+1/+2 or -1/-2)
      → Detects convergence (direction reversal after 3+ items, or 5 items max → locks area)
    → isDiagnosticComplete(state) — all areas locked or 25 items reached
  → determineDiagnosticProfile(state, lang) — per-area CEFR from settled difficulty
    → diagnostic-store.addResult() (persists via AsyncStorage)
  → Result screen (diagnostic/result.tsx) — strengths (≥70%), weaknesses (<50%), drill links
```

### Diagnostic Data Volume
```
src/data/diagnostic/spanish.ts — 300 items (60 per area, 6 per difficulty band)
src/data/diagnostic/french.ts  — 300 items (60 per area, 6 per difficulty band)
src/data/diagnostic/german.ts  — 300 items (60 per area, 6 per difficulty band)
src/data/diagnostic/english.ts — 300 items (60 per area, 6 per difficulty band)

5 areas: indicative_tenses, subjuntivo, conditional_hypotheses, mood_distinction, structural_grammar
4 item types: fill_blank, transformation, error_finding, multiple_choice
Difficulty scale: 1-10 (1-2=A2, 3-4=B1, 5-6=B2, 7-8=C1, 9-10=C2)

Seen-tracking: Items from prior tests are excluded via seen-exercises-store (key: 'diagnostic').
When all items seen (300 used up after ~12-15 tests), seen filter drops and items recycle.
```

### Diagnostic Test Algorithm (CAT)
```
Adaptive algorithm per area (5 areas tested independently):
  Start: difficulty 5 (mid B2), 0 items asked
  On correct: difficulty +1 (or +2 after 2 consecutive correct)
  On wrong:   difficulty -1 (or -2 after 2 consecutive wrong)
  Lock condition: (asked ≥ 3 AND direction reversed) OR asked ≥ 5
  → Typical result: 3-5 items per area, 15-25 total, ~6-8 minutes

Area rotation: round-robin across unlocked areas (avoids monotony)
Item selection: exact difficulty match → ±1 → ±2 → random from area pool
CEFR from difficulty: settled difficulty average of last 3 → A2/B1/B2/C1/C2

Possible per-area scores at 3-5 items:
  3 items: 0%, 33%, 67%, 100%
  4 items: 0%, 25%, 50%, 75%, 100%
  5 items: 0%, 20%, 40%, 60%, 80%, 100%
```

### Recommended Topics Filter (recommended-topics.ts)
```
Input: latest DiagnosticResult from diagnostic-store
Threshold: <60% per area → area is "weak"
Mapping: AREA_TOPIC_MAP per language maps diagnostic areas to grammar tree topicTypes:
  ES: indicative_tenses → [conjugation, indefinido_imperfecto]
      subjuntivo → [subjuntivo_triggers, subjuntivo_indicativo, conjugation]
      conditional_hypotheses → [condicionales_mixtas, conjugation]
      mood_distinction → [subjuntivo_indicativo, subjuntivo_triggers]
      structural_grammar → [ser_estar, por_para, articulos, pronombres, preposiciones, gustar_verbos]
  (similar mappings for FR, DE, EN)

Output: Set<GrammarTopicType> of recommended topics
UI: "Recommended" chip (red) in CEFRFilterBar, only shown when diagnostic result exists with weaknesses
Grammar tree auto-expands categories and filters to recommended topics only
Re-taking diagnostic test automatically updates recommendations (always uses latest result)
```

### LLM Integration (src/utils/llm-explainer.ts)
```
Answer Validation (auto, on wrong answer for eligible types):
  → checkAnswer() returns incorrect
    → shouldValidateWithLLM(exerciseType) — true for fill_blank, translation, transformation
    → validateAlternativeAnswer(ctx) — Claude Haiku, max 60 tokens
      → Prompt: expected answer + user answer + context → ACCEPTED/REJECTED + reason
      → Reason returned in UI language (uiLanguage passed via ValidationContext)
      → ACCEPTED: FeedbackOverlay flips to correct, SM-2 grade overridden to 4 (easy)
      → REJECTED: normal wrong feedback shown
  → NOT triggered for: conjugation (specific tense required), choice, tense_recognition
  → All LLM calls preceded by console.log('LLM requested: <function>')

Grammar Explanation (manual, "Explain" button on wrong answers):
  → explainAnswer(ctx) — Claude Haiku 4.5, max 300 tokens
    → Personalized explanation in UI language, 2-3 sentences

Word Translation (tap any word in exercise sentences):
  → TappableText component splits sentence into tappable words
  → On tap: 3-tier lookup in llm-word-translator.ts:
    1. Static dictionary (src/data/dictionary/) — ~600 entries/language, instant
    2. Persistent cache (AsyncStorage, max 2000 entries, FIFO eviction of 200)
    3. Claude Haiku API — max 30 tokens, 5s timeout (result cached to tier 2)
  → Same language (practice=UI): shows word definition instead of translation
  → Tooltip shows word + translation/definition (with loading spinner)
  → Integrated in: Choice, FillBlank, Translation, Transformation, TenseRecognition, diagnostic test
  → Auto-collects words to vocab-store on successful translation
  → Fetches 3 LLM distractors in background (similar-sounding/confusable translations)
```

### Vocabulary Learning (Grammar-Integrated)
```
Auto-Collection (passive, no user action required):
  → TappableText lookup → successful translation → vocab-store.collectWord(source: 'lookup')
    → Background: fetchDistractors() → 3 similar-sounding wrong translations via Claude Haiku
    → Stored on VocabItem.distractors[] for Choice exercises
  → Wrong answer (≤3 words, non-conjugation) → vocab-store.collectWord(source: 'error')
  → Each VocabItem stores: word, translation, contextSentence, distractors?, SM-2 fields

Vocab Review (app/vocab-review.tsx):
  → getDueVocab(lang) → vocab-exercise-generator → 30% flashcard / 30% choice / 20% type-translation
  → Flashcard: show word → reveal → self-grade (Know=4, Don't Know=1)
  → Choice: word + 4 options (1 correct + 3 distractors or random vocab translations) → tap answer
  → Type Translation: word + context → type answer → checkAnswer → FeedbackOverlay
  → SM-2 grades deferred (pendingGrades) until session completion — abort leaves items still due
  → On finish: pendingGrades flushed to vocab-store, then session recorded to session-history-store (type: 'vocab_review')

Distractor Sources (priority order):
  1. LLM-generated distractors stored on VocabItem (from fetchDistractors at lookup time)
  2. Fallback: random translations from other VocabItems in same language (needs ≥3 other words)
  3. No choice exercise generated if neither source has enough distractors

Vocab Tab (app/(tabs)/vocab.tsx):
  → Word list: search, sort (newest/A-Z/weakest), ease dot (red/yellow/green)
  → Review button with due count badge
  → Delete individual words
  → Max 1000 items/language, archives mastered words (easeFactor > 2.8, interval > 60)
```

### Data Volume (Spanish — reference implementation)
```
src/data/verbs/overrides-es.ts
  → 100 full overrides for verbs the engine can't compute correctly
src/data/verbs/irregular-es.ts
  → 420 irregular verbs with override metadata (stem changes, irregular yo/pret/fut/pp/ger)
src/data/verbs/extended-es.ts
  → 1,524 regular verbs (conjugations generated on-demand via rule engine)
  → Total: 2,043 Spanish verbs (deduplicated)

src/data/choices/spanish/ (17 topic files, 21 sets)
  → 630 choice exercise items

src/data/context/spanish.ts
  → 150 context sentences (30 per category: past/present/future/conditional/subjunctive)

src/data/placement/spanish.ts → 54 placement questions
src/data/grammar/spanish.ts  → 45 grammar explanations
src/data/curriculum/spanish.ts → 45 lessons across 6 CEFR levels
```

### Data Volume (German)
```
src/data/verbs/overrides-de.ts
  → 100 full overrides for verbs the engine can't compute correctly
src/data/verbs/irregular-de.ts
  → 197 irregular (strong/mixed) verbs with override metadata (vowel changes, Präteritum/KonjII stems, pp, sein aux, separable prefixes)
src/data/verbs/extended-de.ts
  → 1,726 regular (weak) verbs (conjugations generated on-demand via rule engine)
  → Total: 2,000 German verbs (deduplicated)

src/data/choices/german/ (14 topic files)
  → 30 items per set = ~690 choice exercise items

src/data/context/german.ts
  → 150 context sentences (30 per category: past/present/future/subjunctive/imperative)

src/data/placement/german.ts → 54 placement questions
src/data/grammar/german.ts  → 45 grammar explanations
src/data/curriculum/german.ts → 45 lessons across 6 CEFR levels
```

### Data Volume (French)
```
src/data/verbs/overrides-fr.ts
  → 100 full overrides for verbs the engine can't compute correctly
src/data/verbs/irregular-fr.ts
  → 323 irregular (3rd group) verbs with override metadata (present forms, future stems, pp, passé simple, subjunctive, être aux)
src/data/verbs/extended-fr.ts
  → 1,810 regular verbs (conjugations generated on-demand via rule engine)
  → Total: ~2,033 French verbs (deduplicated)
```

### Data Volume (English)
```
src/data/verbs/overrides-en.ts
  → 100 full overrides for verbs the engine can't compute correctly
src/data/verbs/irregular-en.ts
  → 248 irregular verb entries with past/participle overrides
src/data/verbs/extended-en.ts
  → 1,829 regular verbs (conjugations generated on-demand via rule engine)
  → Total: ~2,077 English verbs (deduplicated)
```

### Sprint Mode
```
Grammar Tree (tap flash icon on conjugation topic)
  → app/sprint/[topicId].tsx
    → speed-drill-generator.ts (produces SpeedDrillChallenge[], 50 at a time)
      → SpeedDrillView (pronoun + infinitive + tense, text input)
        → 60s timer (+3s correct bonus, -2s wrong penalty)
          → compareAnswers (accent-tolerant check)
            → sm2-store.recordReview (SM-2 grade)
            → error-log-store.logError (on wrong answers)
              → Game Over → Stats (score/total/accuracy%)
```

## Stores

| Store | Persistence | Purpose |
|-------|------------|---------|
| settings-store | AsyncStorage | UI language (defaults to OS), practice language, onboardingStep, exerciseCount, soundEnabled, accentMode (strict/loose) |
| level-store | AsyncStorage | CEFR level, placement test results |
| lesson-progress-store | AsyncStorage | Per-lesson progress (accuracy, completion, viewed explanations) |
| progress-store | AsyncStorage | Legacy per-language stats (retained for backward compatibility) |
| sm2-store | AsyncStorage | SM-2 spaced repetition (ease factor, interval, repetitions, next review date per item). Tracks both verb+tense items and grammar topic items (topic::topicType keys). |
| error-log-store | AsyncStorage | Wrong answers with full context (topicType, tense, verb, exerciseType). Max 500/language. |
| exercise-store | Ephemeral | Active exercise session state (lessonId, current exercises) |
| seen-exercises-store | AsyncStorage | Tracks completed choice/fill-blank item IDs per lang:topicType. Prevents repeats until pool exhausted, then mixes 1 seen + LLM items. |
| vocab-store | AsyncStorage | Auto-collected vocabulary with embedded SM-2. Sources: TappableText lookups + error-based (≤3 word answers). Max 1000/language, archives mastered words. |
| session-history-store | AsyncStorage | Completed session records (type, accuracy, date, label). Max 500. Includes `vocab_review` type. |

## AsyncStorage Keys
- `lingodrill-settings` — UI language, practice language, onboardingStep, exerciseCount, soundEnabled, accentMode
- `lingodrill-level` — CEFR level, placement test results
- `lingodrill-lesson-progress` — per-lesson accuracy, completion, and viewed grammar explanations
- `lingodrill-progress` — legacy per-language stats
- `lingodrill-sm2` — SM-2 items per language (verb+tense items keyed as `verb::tense` or `tense::tense`, grammar topic items keyed as `topic::topicType`)
- `lingodrill-error-log` — wrong answers with full context for pattern detection
- `seen-exercises-store` — completed exercise item IDs per lang:topicType for no-repeat tracking
- `lingodrill-vocab` — auto-collected vocabulary items with embedded SM-2 fields per language
- `lingodrill-word-cache` — persistent translation cache for tap-to-translate (max 2000 entries)
