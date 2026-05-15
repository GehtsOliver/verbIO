# LingoDrill

## Overview
LingoDrill is a CEFR level-based (A1-C2) language learning app for Spanish, French, German, and English grammar practice. It goes beyond verb conjugation to include language-specific grammar topics. The app features an adaptive placement test to determine the user's level and organizes exercises as sequential lessons per level.

## Tech Stack
- **React Native + Expo** (SDK 52, expo-router with file-based routing)
- **Zustand** for state management with AsyncStorage persistence
- **i18next** for UI translations (English, Spanish, French, German)
- **TypeScript** throughout
- No backend, no API calls. All content generated locally.

## Architecture
- `app/` — Expo Router screens (file-based routing)
- `app/onboarding/` — Onboarding flow (language, experience, self-assessment, placement test, result)
- `app/(tabs)/` — Main tab navigation (Home with lesson list, Progress, Settings)
- `app/lesson/` — Lesson exercise screen (dynamic route `[lessonId]`)
- `app/levelup-test.tsx` — Level-up test screen (20 questions total distributed across lessons, 80% pass threshold)
- `app/mode-a/`, `app/mode-b/`, `app/mode-c/`, `app/mode-e/` — Legacy exercise modes (kept but not linked from home)
- `src/components/` — Reusable UI components
- `src/components/lesson/` — LessonCard, LevelHeader
- `src/components/exercise/` — Exercise type views (Conjugation, FillBlank, Translation, TenseRecognition, Choice), FeedbackOverlay, SessionComplete
- `src/components/animations/` — Reanimated micro-interactions (XPPopup, ComboCounter, CorrectFlash, ShakeView, ScoreCountUp)
- `src/components/mascot/` — Loro tropical parrot SVG mascot with 8 emotion variants (vivid multi-color palette)
- `src/components/onboarding/` — ProgressDots component for onboarding step indicators
- `src/components/home/` — DailyStatusBar (streak, XP ring, level badge)
- `src/data/verbs/` — Static verb data (TypeScript files, not JSON). Spanish: 100 verbs (base 40 + 6 modules of 10)
- `src/data/curriculum/` — CEFR level curriculum definitions per language
- `src/data/choices/` — Choice exercise data for grammar topics (30 items per set; SER/ESTAR, POR/PARA, etc.)
- `src/data/placement/` — Adaptive placement test questions
- `src/data/grammar/` — Grammar explanations per lesson (rule + examples in 4 languages)
- `src/data/context/` — Pre-written context sentences for Mode B (30 per category per language)
- `src/data/tenses.ts` — Tense definitions and grouping per language
- `src/engine/` — Pure function business logic
  - `exercise-generator.ts` — Generates conjugation exercises with verb filtering
  - `lesson-exercise-generator.ts` — Bridge between lesson definitions and exercise generation
  - `placement-engine.ts` — Adaptive placement test algorithm
  - `levelup-test-generator.ts` — Generates level-up test (20 questions distributed across lessons, 80% to pass)
  - `answer-checker.ts`, `context-checker.ts`, `speed-drill-generator.ts`, `minimal-pairs-generator.ts`
- `src/stores/` — Zustand stores
  - `settings-store.ts` — UI/practice language, onboarding state, exercise count (10/20), soundEnabled, OS language detection
  - `level-store.ts` — CEFR level, placement test results
  - `lesson-progress-store.ts` — Per-lesson progress tracking
  - `progress-store.ts` — Legacy per-mode progress (streak, tense accuracy)
  - `tense-mastery-store.ts` — Per-tense mastery scores (-3 wrong/+1 correct), weak tense detection
  - `verb-repeat-store.ts` — Tracks wrong verb+tense combos, requires 2 consecutive correct sessions to clear
  - `exercise-store.ts` — Active exercise session state (combo tracking, session XP)
  - `xp-store.ts` — XP system (totalXP, dailyGoal, weeklyHistory, streak freezes, XP levels)
  - `achievements-store.ts` — Badge tracking (19 badges, 6 categories, auto-check after sessions)
  - `daily-challenge-store.ts` — Tracks daily challenge completion per day
- `src/utils/` — Utilities
  - `haptics.ts` — Haptic feedback (success, error, warning, light, medium, heavy, selection)
  - `sounds.ts` — Sound manager with expo-av (9 sound slots, respects soundEnabled)
- `src/theme/` — ThemeContext with light/dark support
- `src/i18n/` — i18next setup with EN/ES/FR/DE translations
- `src/types/` — Shared TypeScript type definitions (verb, exercise, curriculum, progress)

## Key Conventions
- Verb data authored as `.ts` files for compile-time validation
- Accent tolerance: answers without accents accepted but flagged with a warning
- Exercise types rotate round-robin for variety
- Streak logic: yesterday=increment, today=noop, older=reset to 1
- Path aliases: `@/` maps to `./src/`
- Lesson unlocking: sequential within level, lesson N requires N-1 completed (>= 70% accuracy)
- Level-up test: 20 questions total distributed across lessons in current level, 80% to advance
- Lesson titles always in practice language; descriptions in practice language from B1+
- Grammar explanations shown before exercises on first visit; note icon on LessonCard to re-read
- Settings: display language dropdown, reset progress with confirmation, level info
- CEFR levels: A1, A2, B1, B2, C1, C2

## Data Volume
- **Verbs**: Spanish 100, German 100, French 100, English 100
- **Choice exercises**: Spanish 30 items/set (20 files, 24 sets, 485 items), German 30 items/set (17 files, 31 sets, ~780 items), French 30 items/set (19 files, 32 sets, ~708 items), English 30 items/set (20 files, 35 sets, ~1125 items)
- **Context sentences**: Spanish 150 (30/category), German 150 (30/category), French 150 (30/category), English 150 (30/category)
- **Placement tests**: 54 questions each (9 per CEFR level)
- **Grammar explanations**: Spanish 46, French 47, German 46, English 44 (one per lesson)

## Current Scope
- **CEFR Level System** — 6 levels (A1-C2), 44-47 lessons per language
- **Languages** — Spanish, French, German, and English (full curriculum, choice exercises, placement tests, grammar explanations)
- **Onboarding** — Language selection → experience check → (if experienced: self-assessment → adaptive placement test → level result) with ProgressDots + Lingo mascot
- **Lesson System** — Sequential lessons per level with conjugation + choice exercises
- **Grammar Topics (Spanish)** — Conjugation, SER/ESTAR, POR/PARA, articles, pronouns, subjuntivo triggers, comparisons, prepositions, gerundio/infinitivo, verbal periphrases, uses of SE, mixed conditionals, reported speech, formal register, gustar-type verbs, conectores
- **Grammar Topics (French)** — Conjugation, ETRE/AVOIR, articles, passe compose/imparfait, pronouns COD/COI, Y/EN, comparisons, subjunctive triggers, prepositions, subjunctive/indicative, gerondif/infinitif, concordance des temps, discours indirect, registre formel, partitifs, pronoms relatifs
- **Grammar Topics (English)** — Conjugation, articles, present simple/continuous, past simple/continuous, present perfect/past, countable/uncountable, comparatives, prepositions, going to/will, conditionals, modal verbs, passive, relative clauses, gerund/infinitive, reported speech, phrasal verbs, word order/inversion, formal register, used to, causative have/get
- **Grammar Topics (Spanish)** — Conjugation, SER/ESTAR, POR/PARA, articles, pronouns, subjuntivo triggers, comparisons, prepositions, gerundio/infinitivo, verbal periphrases, uses of SE, mixed conditionals, reported speech, formal register, gustar-type verbs, conectores, passive voice, relative pronouns, modal verbs
- **Grammar Topics (French)** — Conjugation, ETRE/AVOIR, articles, passe compose/imparfait, pronouns COD/COI, Y/EN, comparisons, subjunctive triggers, prepositions, subjunctive/indicative, gerondif/infinitif, concordance des temps, discours indirect, registre formel, partitifs, pronoms relatifs, passive voice, conditional types, modal verbs, discourse connectors
- **Grammar Topics (German)** — Conjugation, SEIN/HABEN, Artikel, Dativ/Akkusativ, trennbare Verben, Prateritum/Perfekt, Konjunktiv triggers, Relativsatze, Passiv, Prapositionen, indirekte Rede, Nominalisierung, Konjunktionen, nicht/kein, Adjektivdeklination, Komparativ/Superlativ, Modalverben, Infinitivkonstruktionen, Konditionaltypen
- **Grammar Topics (English)** — Conjugation, articles, present simple/continuous, past simple/continuous, present perfect/past, countable/uncountable, comparatives, prepositions, going to/will, conditionals, modal verbs, passive, relative clauses, gerund/infinitive, reported speech, phrasal verbs, word order/inversion, formal register, used to, causative have/get, discourse connectors
- **Exercise Types** — Conjugation, fill-blank, translation, tense recognition, multiple choice
- **Gamification** — XP system, combos, daily challenge, review mode, achievements (19 badges), streak freezes
- **UX Polish** — Loro mascot (8 emotions), animations (XP popup, combo counter, correct flash, shake, score count-up), sound system, SessionComplete with medals
- **Progress Screen** — XP level card with ring, weekly bar chart, achievements scroll, tense mastery, per-level accuracy
- **Legacy Modes** — Mode A/B/C/E still in codebase but not linked from home screen

## Running
```bash
npm install
npx expo start
```
