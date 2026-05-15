# Changelog

## 2026-05-15 — Add German Komparativ & Superlativ Lesson

### Added
- **komparativ-superlativ.ts**: New choice exercise set with 30 items covering comparative and superlative forms (umlaut rules, irregular forms gut/viel/gern/nah, je...desto, attributive comparatives, am+sten predicative superlative, intensifiers viel/etwas)
- **german.ts (curriculum)**: New lesson `de_b1_10` — Komparativ & Superlativ (B1, topicType `komparativ_superlativ`)
- **german.ts (grammar)**: Grammar explanation for `de_b1_10` with rule + 3 examples in all 4 UI languages
- **curriculum.ts (types)**: Added `komparativ_superlativ` to `GrammarTopicType` union
- German lessons: 43 → 44, German choice items: ~690 → ~720
## 2026-05-15 — Close Cross-Language Grammar Gaps (11 new topics, 330 items)

### Added
- **Spanish**: 3 new B1 lessons — Passive voice (pasiva.ts, 30 items), Relative pronouns (relativos.ts, 30 items), Modal verbs (modales.ts, 30 items)
- **French**: 4 new lessons — Passive voice B1 (passif.ts, 30 items), Modal verbs B1 (modaux.ts, 30 items), Conditional types B2 (conditionnels.ts, 30 items), Discourse connectors B2 (connecteurs.ts, 30 items)
- **German**: 3 new lessons — Modal verbs A2 (modalverben.ts, 30 items), Infinitive constructions B1 (infinitivkonstruktionen.ts, 30 items), Conditional types B2 (konditional-typen.ts, 30 items)
- **English**: 1 new B2 lesson — Discourse connectors (connectors.ts, 30 items)
- Grammar explanations added for all 11 new lessons
- Curriculum entries added for all 11 new lessons
- 11 new GrammarTopicType values in curriculum.ts

### Changed
- Spanish: 43 → 46 lessons, 395 → 485 choice items (21 → 24 sets)
- French: 43 → 47 lessons, ~588 → ~708 choice items (28 → 32 sets)
- German: 43 → 46 lessons, ~690 → ~780 choice items (28 → 31 sets)
- English: 43 → 44 lessons, ~1095 → ~1125 choice items (34 → 35 sets)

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
