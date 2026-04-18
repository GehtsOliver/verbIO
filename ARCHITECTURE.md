# LingoDrill — Architecture

## Screen Flow

```
App Launch → Onboarding (if not onboarded, with ProgressDots across all steps)
  → Language Selection (Loro mascot waving, practice language, UI defaults to OS language)
    → Experience Check (beginner → A1 direct, experienced → assessment)
      → Self-Assessment → Placement Test (20-25 questions) → Result (Lingo celebrating, animated level badge) → Home

Home (Tab 1) — Lesson List
  ├── Brand Header (Loro mascot + "LingoDrill")
  ├── DailyStatusBar (streak flame, XP ring, level badge)
  ├── Daily Challenge card (gold, 5 questions from weak areas, 2x XP — once per day)
  ├── Review card (amber, exercises from weak tenses + repeat verbs, 1.5x XP — shown when 5+ weak items)
  ├── LevelHeader (current CEFR level badge)
  ├── Weak tenses section (recommended practice, flame icon)
  ├── Scrollable lesson list (per level, sequential unlocking)
  │     └── LessonCard (note icon to re-read explanation) → Lesson Exercise Screen (app/lesson/[lessonId].tsx)
  │           ├── First visit: Grammar Explanation (rule + examples) → Start Exercises
  │           └── Exercise session (conjugation / choice / fill-blank / translation / tense-recognition)
  │                 ├── Each: answer → Feedback Overlay (XP popup, combo badge, auto-advance) → next
  │                 └── After last: Session Complete (Loro mascot, medal, XP summary) → Home
  └── Level-Up Test button → app/levelup-test.tsx
        └── 20 questions distributed across lessons, 80% to advance, celebration with confetti + Loro

Progress (Tab 2) — XP Level + Weekly Chart + Achievements + Per-Lesson Accuracy
  ├── XP Level Card (ring progress, level number, XP to next level)
  ├── Stats Row (streak, accuracy, lessons completed)
  ├── Weekly Activity Bar Chart (7-day XP history)
  ├── Achievements Scroll (earned badges with gold border, locked with lock icon)
  ├── Total Exercises / Lessons Summary
  ├── Tense Mastery Scores (positive/negative bars)
  └── Per-level lesson accuracy breakdown

Settings (Tab 3) — Display language, exercise count, daily goal, sounds, reset
  └── Change UI language, exercise count (10/20), daily XP goal (50-200), sound toggle, reset progress

Header (all tab screens)
  └── CEFR level badge

Legacy Mode Routes (still in codebase, not linked from home)
  ├── mode-a/ — Tense Drill
  ├── mode-b/ — Context Mode
  ├── mode-c/ — Speed Drill
  └── mode-e/ — Minimal Pairs
```

## Component Hierarchy

```
RootLayout (ThemeContext, i18n init)
├── app/index.tsx (redirect: onboarding if not onboarded, else tabs)
├── onboarding/
│   ├── _layout.tsx (stack layout)
│   ├── language.tsx (practice language selection, UI in OS language)
│   ├── experience.tsx (beginner vs experienced fork)
│   ├── self-assessment.tsx (user self-rates their level)
│   ├── placement-test.tsx (adaptive 20-25 question test)
│   └── result.tsx (shows determined CEFR level)
├── (tabs)/
│   ├── _layout.tsx (Tab bar + level badge in header)
│   ├── index.tsx (Home: Brand header, DailyStatusBar, Daily Challenge/Review cards, LessonCard list)
│   ├── progress.tsx (XP level card, stats row, weekly chart, achievements, tense mastery, per-level accuracy)
│   └── settings.tsx (Display language, exercise count, daily goal, sound toggle, reset progress)
├── levelup-test.tsx (level-up test: 2 exercises/lesson, 80% to advance, celebration with confetti + Loro)
├── lesson/
│   ├── _layout.tsx (stack layout)
│   └── [lessonId].tsx (exercise session for a specific lesson)
│       ├── ConjugationExerciseView
│       ├── FillBlankExerciseView
│       ├── TranslationExerciseView
│       ├── TenseRecognitionExerciseView
│       ├── ChoiceExercise (multiple choice for grammar topics)
│       ├── FeedbackOverlay (animated: XP popup, combo badge, auto-advance)
│       └── SessionComplete (medals, animated score, XP summary)
├── daily-challenge.tsx (5 exercises from weak areas, 2x XP multiplier)
├── review.tsx (exercises from weak tenses + repeat verbs, 1.5x XP)
├── mode-a/ (legacy, unlinked)
├── mode-b/ (legacy, unlinked)
├── mode-c/ (legacy, unlinked)
└── mode-e/ (legacy, unlinked)
```

## Data Flow

### Onboarding + Placement
```
Language Selection (UI auto-detected from OS) → Experience Check
  → Beginner: sets A1, skips placement → Home
  → Experienced: Self-Assessment (user picks estimated level)
  → Placement Engine (src/engine/placement-engine.ts)
    → Loads questions from src/data/placement/{spanish,french,german,english}.ts (54 questions each, 9 per level)
    → Adaptive algorithm: adjusts difficulty based on consecutive correct/wrong answers
    → After 20-25 questions → determines CEFR level
      → level-store.setLevel() (persists via AsyncStorage)
      → settings-store.setOnboardingStep('complete')
```

### Lesson Exercises
```
Curriculum (src/data/curriculum/{spanish,french,german,english}.ts) — 45 lessons each across 6 CEFR levels
  → Home screen loads lessons for current level via getCurriculumForLanguage(lang)
    → User taps LessonCard → lesson/[lessonId].tsx
      → lesson-exercise-generator.ts (bridges lesson definition to exercises)
        → For conjugation topics: exercise-generator.ts (with verbFilter for lesson's verb list)
        → For grammar topics: loads ChoiceExerciseSet via getChoiceSet(lang, id) from src/data/choices/{es,fr,de,en}/
          → exercise-store (holds current session + lessonId)
            → Exercise Screen (renders by type)
              → answer-checker.ts (validates answer)
                → lesson-progress-store.recordLessonAnswer (persists via AsyncStorage)
```

### Data Volume (Spanish — reference implementation)
```
src/data/verbs/spanish.ts + spanish-41-50.ts ... spanish-91-100.ts
  → 100 verbs × 16 tenses × 6 pronouns = ~9,600 conjugation forms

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
src/data/verbs/german.ts + german-41-50.ts ... german-91-100.ts
  → 100 verbs × 9 tenses × 6 pronouns = ~5,400 conjugation forms

src/data/choices/german/ (14 topic files)
  → 30 items per set = ~690 choice exercise items

src/data/context/german.ts
  → 150 context sentences (30 per category: past/present/future/subjunctive/imperative)

src/data/placement/german.ts → 54 placement questions
src/data/grammar/german.ts  → 45 grammar explanations
src/data/curriculum/german.ts → 45 lessons across 6 CEFR levels
```

### Legacy Mode A
```
Verb Data (src/data/verbs/*.ts)
  → exercise-generator.ts (produces Exercise[])
    → exercise-store (holds current session)
      → Exercise Screen (renders by type)
        → answer-checker.ts (validates answer)
          → progress-store.recordAnswer (persists via AsyncStorage)
```

### Legacy Mode B
```
Context Sentences (src/data/context/*.ts)
  → category-selection.tsx (filters by category, shuffles, picks 10)
    → context-store (holds current session, tracks sentence + gap index)
      → ContextExerciseView (renders sentence with gaps)
        → context-checker.ts (checks tense + conjugation separately)
          → progress-store.recordContextAnswer (persists via AsyncStorage)
```

### Legacy Mode C
```
Verb Data (src/data/verbs/*.ts)
  → speed-drill-generator.ts (produces SpeedDrillChallenge[], 50 at a time)
    → speed-drill-store (holds session, score, timeRemaining)
      → SpeedDrillView (pronoun + infinitive + tense, text input)
        → compareAnswers (accent-tolerant check)
          → progress-store.recordSpeedDrillAnswer + completeSpeedDrillSession (highscore)
```

### Legacy Mode E
```
Tense Pairs (src/engine/minimal-pairs-generator.ts)
  → pair-selection.tsx (user picks a confusable pair)
    → generateMinimalPairExercises (verb + tense + context hint)
      → minimal-pairs-store (holds session)
        → MinimalPairView (conjugated form + context + 2 options)
          → progress-store.recordMinimalPairAnswer (persists via AsyncStorage)
```

## Stores

| Store | Persistence | Purpose |
|-------|------------|---------|
| settings-store | AsyncStorage | UI language (defaults to OS), practice language, onboardingStep, exerciseCount, soundEnabled |
| level-store | AsyncStorage | CEFR level, placement test results |
| lesson-progress-store | AsyncStorage | Per-lesson progress (accuracy, completion, viewed explanations) |
| progress-store | AsyncStorage | Legacy per-language stats (modeA + modeB + modeC + modeE), streak |
| tense-mastery-store | AsyncStorage | Per-language per-tense mastery scores (-3 wrong, +1 correct) |
| verb-repeat-store | AsyncStorage | Tracks wrong verb+tense combos, 2 consecutive correct to clear |
| xp-store | AsyncStorage | XP system (totalXP, todayXP, dailyGoal, weeklyHistory, streak freezes, levels) |
| achievements-store | AsyncStorage | 19 badges across 6 categories, auto-checked after sessions |
| daily-challenge-store | AsyncStorage | Tracks daily challenge completion per day |
| exercise-store | Ephemeral | Exercise session state (+ lessonId, combo, sessionXP) |
| context-store | Ephemeral | Legacy Mode B session state |
| speed-drill-store | Ephemeral | Legacy Mode C session state (score, timer) |
| minimal-pairs-store | Ephemeral | Legacy Mode E session state |

## AsyncStorage Keys
- `lingodrill-settings` — UI language, practice language, onboardingStep, exerciseCount, soundEnabled
- `lingodrill-level` — CEFR level, placement test results
- `lingodrill-lesson-progress` — per-lesson accuracy, completion, and viewed grammar explanations
- `lingodrill-progress` — legacy per-language stats (modeA byTense, modeB byCategory), streak
- `lingodrill-xp` — totalXP, todayXP, dailyGoal, weeklyHistory, streakFreezes
- `lingodrill-achievements` — earned badges with dates, totalExercises, highAccuracySessions, allTimeBestCombo
- `lingodrill-daily-challenge` — lastCompletedDate
- `lingodrill-tense-mastery` — per-language per-tense mastery scores
- `lingodrill-verb-repeat` — wrong verb+tense combos for spaced repetition
