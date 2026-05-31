# VerbIO

## Vision: "Master every verb. Every form. Every context."

VerbIO is a verb mastery tool for B1+ adults learning Spanish, French, German, or English. Its core question is simple: *Can you produce the right verb form in any context — any tense, mood, person, register?* Everything in the app serves that goal: 2,000+ conjugable verbs per language, contextual grammar drills (subjunctive triggers, mood choice, tense sequencing, modal usage), an adaptive diagnostic test that pinpoints which verb situations break down, and SM-2 spaced repetition that brings weak forms back at the right intervals. No XP, no streaks. All content available offline. CEFR levels are labels for orientation, not gates.

**Key principles:**
- **Verbs at the center, grammar around them:** Articles, prepositions, pronouns, and connectors exist to set up the right verb form — they are scaffolding, not endpoints.
- **Production over recognition:** Real keyboard input. No multiple choice except where mood/auxiliary selection is the actual learning target.
- **Diagnostics, not course:** The diagnostic test maps weaknesses across tenses, moods, and structural triggers; the app suggests targeted drills.
- **CEFR as filter, not gate:** All topics immediately accessible. No sequential unlocking.
- **Login is optional, sync is the only reason for it:** The app works fully without an account. Logging in (Apple / Google / email magic link) only enables cross-device sync of progress and vocabulary — no marketing, no profile, no social. Export to CSV always available.

## Tech Stack
- **React Native + Expo** (SDK 52, expo-router with file-based routing)
- **Zustand** for state management with AsyncStorage persistence
- **i18next** for UI translations (English, Spanish, French, German)
- **TypeScript** throughout
- No backend. LLM Explainer uses Anthropic API (client-side, must move behind proxy before publishing).

## Architecture
- `app/` — Expo Router screens (file-based routing)
- `app/onboarding/` — Onboarding flow (language, experience check — 2 steps, then routes to diagnostic test)
- `app/(tabs)/` — Main tab navigation (Grammar tree, Verbs, Vocab, Diagnostics, Settings)
- `app/diagnostic/` — Grammar diagnostic test (intro, adaptive test, result with CEFR profile)
- `app/lesson/` — Lesson exercise screen (dynamic route `[lessonId]`)
- `app/drill/` — Drill screen for grammar tree topics (dynamic route `[topicId]`)
- `app/review.tsx` — SM-2 review screen for due items
- `app/vocab-review.tsx` — Vocabulary SM-2 review screen (flashcard + type-translation exercises)
- `app/sprint/` — Sprint mode (60s timed conjugation drill, accessible from grammar tree flash icon)
- `src/components/` — Reusable UI components
- `src/components/lesson/` — LessonCard, LevelHeader
- `src/components/exercise/` — Exercise type views (Conjugation, FillBlank, Translation, TenseRecognition, Choice, Transformation), FeedbackOverlay, SessionComplete, GrammarHelpButton, GrammarHelpOverlay, ExitSessionModal, TappableText
- `src/components/speed-drill/` — SpeedDrillView, TimerBar (used by sprint mode)
- `src/components/animations/` — CorrectFlash, ShakeView (functional feedback only)
- `src/components/verb/` — VerbCard (list row), ConjugationTable (expandable pronoun-form grid)
- `src/components/vocab/` — VocabFlashcard, VocabChoice, VocabTypeTranslation (exercise views), VocabRow (list row)
- `src/components/grammar-tree/` — GrammarTreeView, GrammarNodeRow, CEFRFilterBar
- `src/components/onboarding/` — ProgressDots component for onboarding step indicators
- `src/data/verbs/` — Two-tier verb data: irregular with override metadata (ES: 420, FR: 323, DE: 197, EN: 248) + overrides-*.ts (migrated full overrides, 100/language) + extended regular (on-demand conjugation via rule engine)
- `src/data/curriculum/` — CEFR level curriculum definitions per language (45 lessons each)
- `src/data/choices/` — Choice exercise data for grammar topics (30 items per set, static fallback)
- `src/data/grammar-templates/` — Template-based grammar exercises (template × word combinatorial, 1,080 DE + 850 ES + 774 FR + 842 EN combos)
- `src/data/placement/` — Adaptive placement test questions (54 per language, 9 per level)
- `src/data/grammar/` — Grammar explanations per lesson (4-8 sentence rules + 3 examples, 4 languages)
- `src/data/context/` — Pre-written context sentences (30 per category per language)
- `src/data/grammar-tree/` — Auto-generated hierarchical grammar tree from curriculum (categories, topic labels, CEFR tags)
- `src/data/diagnostic/` — Adaptive diagnostic test item pools (300 items per language, 60/area, 6/difficulty band)
- `src/data/dictionary/` — Static word dictionaries for tap-to-translate (ES: 606, FR: 596, DE: 567, EN: 676 entries). Each entry has translations to all other languages + same-language definition.
- `src/data/transformations/` — Static transformation exercises per language (mood_change, voice_change, negation, question_form only — tense_change/person_change generated dynamically)
- `src/data/tenses.ts` — Tense definitions and grouping per language
- `src/engine/` — Pure function business logic
  - `conjugation/` — Rule-based conjugation engine with irregular override support (spanish.ts, french.ts, german.ts, english.ts)
  - `exercise-generator.ts` — Generates conjugation exercises with verb filtering
  - `grammar-template-engine.ts` — Generates choice exercises from template × word combinations (replaces static pools for rule-based topics)
  - `llm-exercise-generator.ts` — Generates mixed choice + fill-blank exercises via Claude Haiku for complex grammar topics (Strategie C)
  - `lesson-exercise-generator.ts` — Bridge between lesson definitions and exercise generation (template engine → LLM cache → static fallback)
  - `placement-engine.ts` — Adaptive placement test algorithm
  - `levelup-test-generator.ts` — Generates level-up test (20 questions, 80% to pass)
  - `sm2.ts` — Pure SM-2 algorithm (calculateSM2, createSM2Item, createSM2TopicItem, isDue, gradeFromAnswer)
  - `review-exercise-generator.ts` — Generates exercises from SM-2 due items (verb+tense → conjugation/fill-blank/translation; topic → choice from static data)
  - `error-pattern-engine.ts` — Analyzes error logs: frequent topics/tenses, confusion pairs, weekly trends
  - `transformation-generator.ts` — Combines template-generated + static (mood/voice) transformation exercises
  - `transformation-template-engine.ts` — Generates tense_change, person_change, negation, and question_form exercises dynamically from verb conjugation data × sentence tails (thousands of combinations per language). Handles FR elision, DE Satzklammer, EN do-support.
  - `answer-checker.ts` — Validates answers with accent tolerance and strictness; supports multiple valid answers
  - `diagnostic-engine.ts` — Adaptive CAT algorithm: per-area difficulty branching, convergence detection, CEFR profile. Seen-item exclusion + pool exhaustion helpers.
  - `llm-diagnostic-generator.ts` — Generates diagnostic items via Claude Haiku when static pool exhausted (4 items/area, all 4 item types, difficulty-aware prompts)
  - `recommended-topics.ts` — Maps diagnostic area results (<60%) to grammar tree topicTypes for "Recommended" filter
  - `speed-drill-generator.ts` — Generates timed conjugation challenges for sprint mode
  - `vocab-sm2.ts` — SM-2 adapter for vocabulary items (reuses calculateSM2 from sm2.ts)
  - `vocab-exercise-generator.ts` — Generates vocab flashcard + type-translation exercises from due VocabItems
- `src/stores/` — Zustand stores
  - `settings-store.ts` — UI/practice language, onboarding state, exerciseCount (10/20), verbExerciseCount (10/20/30), soundEnabled, accentMode (strict/loose)
  - `level-store.ts` — CEFR level, placement test results
  - `lesson-progress-store.ts` — Per-lesson progress tracking
  - `progress-store.ts` — Legacy per-mode progress (retained for backward compatibility)
  - `sm2-store.ts` — SM-2 spaced repetition. Tracks per-item ease factor, interval, repetitions, next review date. Supports both verb+tense items and grammar topic items (recordTopicAnswer, getDueTopicItems, getWeakTopics)
  - `error-log-store.ts` — Logs wrong answers with full context (topicType, tense, verb, exerciseType). Max 500/language.
  - `problem-verbs-store.ts` — Marked problem verbs per language (persisted)
  - `vocab-store.ts` — Auto-collected vocabulary with embedded SM-2. Sources: TappableText lookups + wrong answers. Max 1000/language.
  - `diagnostic-store.ts` — Diagnostic test results history (persisted)
  - `session-history-store.ts` — Completed session records (type, accuracy, date, label). Max 500. Weekly accuracy aggregation.
  - `seen-exercises-store.ts` — Tracks completed choice/fill-blank item IDs per lang:topicType. Filters seen items from generation; when exhausted, mixes 1 seen + LLM-generated items.
  - `exercise-store.ts` — Active exercise session state
  - `llm-exercise-cache.ts` — Background LLM exercise batch cache (in-memory, 9 items/batch, 30-min TTL, mixed choice + fill_blank)
- `src/utils/` — Utilities
  - `haptics.ts` — Haptic feedback (success, error, warning, light, medium, heavy, selection)
  - `sounds.ts` — Sound manager with expo-av (9 sound slots, respects soundEnabled)
  - `normalize-accent.ts` — 4-tier answer comparison (exact, accent-stripped, sentence-normalized, Levenshtein near-miss at floor(length*0.1) threshold)
  - `levenshtein.ts` — Pure Levenshtein distance (Wagner-Fischer, single-row optimized)
  - `normalize-sentence.ts` — Strip punctuation + normalize whitespace
  - `export-csv.ts` — CSV export of error log + SM-2 data via expo-file-system + expo-sharing
  - `llm-explainer.ts` — Anthropic API client (Claude Haiku 4.5) for personalized grammar explanations + alternative answer validation (reason in UI language)
  - `llm-word-translator.ts` — 3-tier word translation: static dictionary → persistent cache (AsyncStorage) → Claude Haiku API. Used by TappableText.
- `src/theme/` — ThemeContext with light/dark support
- `src/i18n/` — i18next setup with EN/ES/FR/DE translations
- `src/types/` — Shared TypeScript type definitions (verb, exercise, curriculum, progress)

## Key Conventions
- Verb data authored as `.ts` files for compile-time validation
- Accent tolerance: answers without accents accepted but flagged with a warning (configurable strict/loose)
- Exercise types rotate round-robin for variety
- Path aliases: `@/` maps to `./src/`
- All lessons accessible immediately (no sequential locking — CEFR as filter, not gate)
- Lesson titles always in practice language; descriptions in practice language from B1+
- Grammar tree: 2-level flat (Category -> Lesson), 3 categories per language, card-based UI with search
- CEFR levels: A1, A2, B1, B2, C1, C2


## Current Scope
- **CEFR Level System** — 6 levels (A1-C2), 48-55 lessons per language
- **Languages** — Spanish, French, German, and English (full curriculum, choice exercises, placement tests, grammar explanations)
- **Onboarding** — Language selection → experience check → (if experienced: self-assessment → adaptive placement test → level result) with ProgressDots + Lingo mascot
- **Lesson System** — Sequential lessons per level with conjugation + choice exercises
- **Grammar Topics (Spanish)** — Conjugation, SER/ESTAR, POR/PARA, articles, pronouns, subjuntivo triggers, comparisons, prepositions, gerundio/infinitivo, verbal periphrases, uses of SE, mixed conditionals, reported speech, formal register, gustar-type verbs, conectores, passive voice, relative pronouns, modal verbs, cohortative (vamos a/subjuntivo nosotros), hay (existential), hace+tiempo, llevar+gerundio (duration), cambios de estado (hacerse/ponerse/volverse), causative (hacer+infinitivo)
- **Grammar Topics (French)** — Conjugation, ETRE/AVOIR, articles, passe compose/imparfait, pronouns COD/COI, Y/EN, comparisons, subjunctive triggers, prepositions, subjunctive/indicative, gerondif/infinitif, concordance des temps, discours indirect, registre formel, partitifs, pronoms relatifs, passive voice, modal verbs, conditional types, discourse connectors, il y a (existence+time), negation (ne...pas/rien/jamais), depuis+present (duration), manquer (reversed subject), imperatif nous (let's), causative (faire+infinitif)
- **Grammar Topics (German)** — Conjugation, SEIN/HABEN, Artikel, Dativ/Akkusativ, trennbare Verben, Prateritum/Perfekt, Konjunktiv triggers, Relativsatze, Passiv, Prapositionen, indirekte Rede, Nominalisierung, Konjunktionen, nicht/kein, Adjektivdeklination, Komparativ/Superlativ, Modalverben, Infinitivkonstruktionen, Konditionaltypen
- **Grammar Topics (English)** — Conjugation, articles, present simple/continuous, past simple/continuous, present perfect/past, countable/uncountable, comparatives, prepositions, going to/will, conditionals, modal verbs, passive, relative clauses, gerund/infinitive, reported speech, phrasal verbs, word order/inversion, formal register, used to, causative have/get, discourse connectors, there is/are (existential), ago/for/since, present perfect continuous (duration)
- **Exercise Types** — Conjugation, fill-blank, translation, tense recognition, multiple choice
- **Gamification** — XP system, combos, daily challenge, review mode, achievements (19 badges), streak freezes
- **UX Polish** — Loro mascot (8 emotions), animations (XP popup, combo counter, correct flash, shake, score count-up), sound system, SessionComplete with medals
- **Progress Screen** — XP level card with ring, weekly bar chart, achievements scroll, tense mastery, per-level accuracy
- **Legacy Modes** — Mode A/B/C/E still in codebase but not linked from home screen

### Verb Reference (authoritative sources)
| Language | Source | Total verbs | Irregular | Common |
|----------|--------|-------------|-----------|--------|
| Spanish | RAE | ~12,000 | ~370-400 | ~2,000-3,000 |
| French | Bescherelle | ~12,000 | ~350-400 (3rd group) | ~2,000-3,000 |
| German | Duden | ~10,000-15,000 | ~170-200 (strong/mixed) | ~2,000-3,000 |
| English | Oxford English Dict. | ~25,000+ | ~200-280 | ~3,000-5,000 |

### LingoDrill Coverage
- **Verbs**: Spanish 2,043 (1,524 extended + 420 irregular + 100 overrides), French ~2,033 (1,810 extended + 323 irregular + 100 overrides), German 2,000 (1,726 extended + 197 irregular + 100 overrides), English ~2,077 (1,828 extended + 248 irregular + 100 overrides) — all deduplicated
- **Irregular coverage**: ES ~100%, DE ~98%, FR ~87% (323/370), EN ~89% (248/280)
- **Choice exercises**: Spanish ~1,970, German ~1,010, French ~1,798, English ~2,020 items (30 per set for transfer topics, 100 per set for others, static)
- **Grammar templates**: German 1,080 combos (5 topics: artikel, sein-haben, nicht-kein, dativ-akkusativ, praeteritum-perfekt), Spanish 850 combos (5 topics: ser-estar, por-para, articulos, indefinido-imperfecto, gustar-verbos), French 774 combos (5 topics: etre-avoir, articles-fr, passe-compose-imparfait, partitifs, pronoms-y-en), English 842 combos (5 topics: articles, present-tenses, going-to-will, countable-uncountable, comparatives)
- **Context sentences**: 150 per language (30 per category)
- **Placement tests**: 54 questions per language (9 per CEFR level)
- **Grammar explanations**: 48-56 per language (one per lesson)
- **Transformation exercises**: ES 33, FR 31, DE 35, EN 30 static (mood_change/voice_change only) + unlimited dynamic via template engine: tense_change, person_change, negation (ES no/FR ne...pas/DE nicht/EN do-support), question_form (ES ¿verb?/FR Est-ce que/DE verb-first/EN do-support inversion)
- **Diagnostic items**: 300 per language (60/area, 6/difficulty band) — all 4 languages complete. Seen-tracking prevents repeat items across tests.
- **Dictionary entries**: ES 606, FR 596, DE 567, EN 676 — static word dictionaries for tap-to-translate (3-tier: dictionary → persistent cache → API)

## Features
- **Grammar Tree** — Hierarchical topic browser (Category -> Lesson, 2-level flat), CEFR filter chips, search, drill-on-tap, sprint icon for conjugation topics, grammar info icon (shows rule + examples in modal), random exercises per CEFR level
- **SM-2 Spaced Repetition** — Real SM-2 algorithm with due-item review
- **Exercise Types** — Conjugation, fill-blank, tense recognition, multiple choice (options shuffled), transformation
- **Grammar Reference** — "?" button during exercises opens bottom sheet with rule + examples
- **Sprint Mode** — 60s timed conjugation drill, +3s bonus / -2s penalty, SM-2 + error-log integrated
- **Fuzzy Matching** — 4-tier answer comparison (exact, accent-stripped, sentence-normalized, Levenshtein near-miss at 10% threshold)
- **LLM Answer Validation** — Auto-validates alternative answers via Claude Haiku when static check fails (fill_blank, translation, transformation only — NOT conjugation). Validation reason in UI language. Overrides SM-2 grade on acceptance.
- **LLM Explainer** — "Explain" button on wrong answers calls Claude Haiku 4.5 for personalized grammar explanations
- **Tap-to-Translate** — Tap any word in exercise sentences to see LLM-powered translation in UI language. Works in all exercise types (except conjugation) and diagnostic test. Disabled when practice=UI language.
- **Diagnostics Tab** — Diagnostic result history with date dropdown selector, animated progress bars per area (600ms transitions), diff badges vs. previous test, error pattern recognition, SM-2 review queue status
- **Verb Search + Drill** — Dedicated verb tab with search (practice language only), conjugation tables, per-verb targeted drill with tense selection, problem verb bookmarks
- **Vocabulary Learning** — Grammar-integrated vocab recycling. Words auto-collected from TappableText lookups + wrong answers (≤3 words). SM-2 spaced repetition with 3 exercise types: flashcard (self-grade), choice (4 options with LLM-generated distractors), type-translation. Dedicated Vocab tab with search, sort, ease indicators. Max 1000 words/language. Deferred SM-2 grades (abort-safe).
- **HomeScreen Action Buttons** — 3 buttons: Random Exercises (shuffle icon, green), Grammar Review (school-outline icon, amber), Vocab Review (book-outline icon, purple). Each shows due count badge when items pending, descriptive subtitle when empty. Always visible.
- **CSV Export** — Error log + SM-2 review data exportable via share sheet
- **Grammar Diagnostic Test** — Adaptive CAT test across 5 grammar areas (15-25 items, ~6-8 min), per-area CEFR profile, strengths/weaknesses with drill links, retakeable. 300 items per language, all 4 complete. 3-5 items per area (locks at convergence or max 5). Seen-tracking prevents repeat items across tests. When all 300 exhausted: 5 seen items (1/area) + ~20 LLM-generated items via Claude Haiku. Loading spinner during async init.
- **Recommended Topics Filter** — "Empfohlen" chip in Grammar Tree, based on latest diagnostic test. Areas scoring <60% map to grammar tree topics via static per-language mapping. Auto-updates on re-test. Categories auto-expand.
- **Onboarding** — Language selection -> experience check -> diagnostic test -> CEFR profile + level (2 onboarding steps + diagnostic)
- **Exit Session Dialog** — Warning modal when navigating back mid-session (drill, lesson, sprint, review, diagnostic). Android hardware back button intercepted. Close button (X) in session headers.
- **Session History** — Tracks completed sessions with type, accuracy, exercise count. Weekly accuracy bar chart (8 weeks) and recent sessions list on Progress tab. Persisted via Zustand/AsyncStorage, max 500 records.
- **Re-Diagnose Prompt** — Card on home screen when last diagnostic test is ≥28 days old. Dismissible per session. Links to diagnostic intro.

## Roadmap (not yet implemented)

### Before Publishing
- **LLM Proxy** — API key currently in client (.env). Must move behind backend proxy before app store release.
- **Auth + Backend Sync** — Cross-device sync via login. Supabase recommended (Auth + Postgres + Row Level Security, free tier covers thousands of users, native Expo support). Providers: **Sign in with Apple** (mandatory on iOS if any other OAuth is offered, per App Store guideline 4.8), **Google Sign-in**, and **Email magic link** as low-friction default. Sync targets: all Zustand stores (sm2, sm2-topic, vocab, diagnostic-history, settings, error-log, lesson-progress, session-history, seen-exercises). AsyncStorage stays as offline cache; on login + connectivity, push/pull from Supabase. Conflict resolution: last-write-wins per-record with updated_at timestamps. Position the auth as **optional but encouraged**: full local mode keeps working, login unlocks sync. Aufwand 25-40h app + 3-5h Backend-Setup.
- ~~**Diagnostic item pools**~~ — All 4 languages complete (200 items each)

### Grammatik-Diagnosetest (Hauptfeature fuer Conversion + Nutzerbindung)

Wichtigstes Single-Feature. Loest drei Probleme: Onboarding ohne Langeweile, natuerlicher Paywall-Moment, Personalisierung ohne Formular.

**Konzept: Grammatik-Diagnose, kein CEFR-Zertifikat**
- Misst nur Grammatik-Produktion (unsere Domaene), nicht Lesen/Hoeren/Schreiben/Sprechen
- CEFR nur als Orientierungs-Label: "Dein Grammatik-Niveau (CEFR-Orientierung): B1+" — nicht "Du bist B1"
- Bescheidene Formulierung vermeidet rechtliche/fachliche Probleme gegenueber DELE/TELC/Goethe

**Adaptives Testen (CAT)**
- Start mit B1-Items, dann verzweigen: richtig → schwerer, falsch → leichter
- Nach 15-25 Items ist das Niveau pro Grammatikbereich eingegrenzt
- Wie Sehtest beim Augenarzt — springt zur Unschaerfe-Grenze, grenzt ein
- Algorithmus: Adaptives Verzweigen nach Entscheidungsbaum (IRT ist Overkill fuer Indie-App, reine Punktezaehlung zu ungenau)

**Itemstruktur (20-25 Items, 6-8 Minuten, max 10 Min)**
- Indikativ-Zeiten (Presente, Preterito, Imperfecto, Futuro): 4-6 Items
- Subjuntivo (alle Zeiten): 4-6 Items
- Konditional + Hypothesen: 3-4 Items
- Modusunterscheidung (Indikativ vs. Subjuntivo): 3-4 Items
- Ser/Estar, Por/Para, Pronomen: 3-4 Items

**Item-Typen (gemischt, nicht nur MC)**
- Lueckentext mit Tippen: "Si _____ (tener) tiempo, iria" → tuviera
- Transformations-Item: "Aendere von Indikativ zu Subjuntivo"
- Fehler finden: Satz mit Grammatikfehler markieren
- Multiple Choice nur fuer Modus-Entscheidungen (Espero que viene/venga)
- Mischung verhindert Strategie-Hacking und Rateeffekt

**Output-Design: Strukturiertes Diagnose-Ergebnis**
```
Dein Grammatik-Profil (CEFR-Orientierung)
Gesamtniveau: B1+ / B2

Staerken:
  Indikativ-Zeitenfolge  (94%)
  Ser vs. Estar          (88%)
  Objektpronomen         (82%)

Baustellen:
  Subjuntivo Imperfecto  (31%)  → Drill starten
  Konditional Perfekt    (28%)  → Drill starten
  Hypothetische Saetze   (22%)  → Drill starten

Geschaetzter Drill-Bedarf: ~4 Stunden fuer spuerbaren Fortschritt
```
- Jede Baustelle direkt klickbar → passender Drill
- Kette: Test → Diagnose → Drill-Empfehlung → (Paywall falls Premium-Thema) → Drill → Re-Test

**Wiederholbarkeit**
- Nach 4-6 Wochen Nutzung: Re-Test-Vorschlag
- Vergleichsansicht: "Damals 31% Subjuntivo, heute 67%"
- Permanent zugaenglich ("Jetzt neu testen"), nicht nur Onboarding
- Ehrlichster Motivationsbooster — sichtbarer Fortschritt statt Streaks

**Itempool-Anforderungen**
- Pro Niveau (A2, B1, B2, C1): ~30-50 kalibrierte Items pro Grammatikbereich
- Gesamt pro Sprache: ~500-800 Items fuer robusten Pool
- Jedes Item mit Schwierigkeitsstufe (1-10)
- Kalibrierung: Beta-Test mit bekannten Niveau-Nutzern (Tag 1), danach Self-Calibration ueber Nutzerdaten

**Fallstricke**
- Ueber 10 Minuten: Haelfte bricht ab. Progress-Bar zeigen.
- Pseudo-Praezision vermeiden: "B1+" oder "zwischen B1 und B2", nicht "B1.7"
- Share-Bild fuer Screenshot-Moment (freiwillig, Gratis-Marketing)
- Test immer gratis — er ist der beste Werbetext fuer Premium

**Freemium-Einordnung**
- Test selbst: gratis (Gratis-Diagnose + bezahlte Therapie)
- Premium: detaillierte Drills zu den Baustellen

**Aufwand pro Sprache: ~150-250h einmalig**
- Itempool schreiben: 60-120h fuer 500 Items
- Algorithmus: 20-40h
- UI Test + Auswertung: 30-50h
- Kalibrierung/Beta-Test: 20-40h

**Priorisierung:** Nach Kern-Drill-System, vor Feature-Expansion. Ein Test + zwei Sprachen > kein Test + sechs Sprachen.

### UX-Verbesserungen
- **Fortschritts-Dashboard auf Startseite** — Radar-Chart oder Balkendiagramm pro Grammatikbereich (Daten aus Diagnosetest + SM-2). Nutzer sieht sofort wo er steht.
- ~~**Abbruch-Dialog**~~ — Done: ExitSessionModal in all session screens + BackHandler
- ~~**Session-Historie**~~ — Done: session-history-store + weekly accuracy chart + recent sessions on Progress tab
- ~~**Re-Diagnose Prompt**~~ — Done: Card on home screen after 28+ days since last diagnostic

### Content-Erweiterungen
- ~~**Transformation-Übungen ausbauen**~~ — Done: 80 pro Sprache (ES 80, FR 80, DE 80, EN 80). Abdeckung: alle Zeitformen, Passiv, Konjunktiv/Conditional, Imperativ, indirekte Rede, Negation, Frageform, Personenwechsel
- ~~**SM-2 auf Topic-Ebene**~~ — Done: recordTopicAnswer + getDueTopicItems + getWeakTopics in sm2-store

### Verb-Erweiterungen
- ~~FR irregular expansion to 90%+~~ — Done: 323/370 (~87%)
- ~~EN irregular expansion to 90%+~~ — Done: 248/280 (~89%)
- ~~**Person-Filter**~~ — Done: Pronoun filter chips in Settings + durchgereicht an alle Drill-Modi (verb drill, grammar tree, lesson, sprint, review)
- ~~**Verb des Tages**~~ — Done: verb-of-the-day.ts engine + Homescreen-Karte mit Drill-Link aus Problem-Verb-Liste

### Push-Notifications
- **Review-Reminder** — "Du hast 12 fällige Reviews" als tägliche Notification
- **Kein Gamification** — Rein funktional als Tool-Reminder, keine Streaks

### Monetization (Freemium)
- **Free tier:** Full diagnostic test + Spanish A1-A2 drills + verb search/reference for core verbs. No time limits, no ad walls.
- **Premium:** B1+ content, additional languages, error pattern analysis, CSV export, sprint mode, all 2,000+ verbs drillable, problem verb list, custom verb collections.
- **Pricing:** Single Language 14,99 EUR / Polyglot Lifetime 49,99 EUR. No subscriptions.
- **Early Bird:** 9,99 EUR launch price (3 months), then regular.
- **Tech:** `expo-iap` or RevenueCat, `premium-store.ts`, `app/paywall.tsx`.

### Nice-to-Have
- **Eigene Saetze** — User inputs sentence, app generates variants (needs LLM or templates)
- **Widget/Lock-Screen** — Needs native modules or expo-widgets (experimental)
- **On-device translation model for tap-to-translate** — Insert a local model as Tier 3 in the 3-tier translation pipeline (between persistent cache and remote LLM API). Scoped to translation only — other LLM features (explainer, exercise gen, diagnostic gen, answer validation) stay on the remote LLM because small on-device models hallucinate grammar rules and miss difficulty calibration. Benefits: cuts ~70% of API calls (translation is the most frequent), restores fully-offline operation for the most-used LLM feature, eliminates per-user translation cost. Decision deferred: pick model + runtime when the right tradeoff between bundle size (target < 500 MB) and quality emerges. Candidates include OS-provided foundation-model APIs (when stable Expo bindings appear), distilled translation models via `react-native-executorch` or similar runtimes, or per-language-pair distilled OPUS-MT-style models. Trigger to revisit: API translation costs become material, or a clear bundle-friendly option ships.

## Running
```bash
npm install
npx expo start
```
