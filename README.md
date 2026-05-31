# VerbIO

> **Master every verb. Every form. Every context.**

A verb conjugation mastery app for B1+ adult learners of Spanish, French, German, and English. Built around one question: *can you produce the right verb form in any context — any tense, mood, person, register?*

Everything in the app serves that goal. Articles, prepositions, pronouns, and connectors exist as scaffolding around verbs, not as standalone endpoints. The diagnostic test maps where your verb production breaks down. The drill engine brings the weak forms back at the right intervals.

No XP, no streaks. All content available offline. Login is optional and only enables cross-device sync.

## Why this app exists

Most language apps optimize for engagement: streaks, hearts, dopamine loops. That works for casual exposure but not for production. If you can read Spanish news but freeze when you need to produce *"hubiera tenido"* in conversation, gamification didn't get you there.

VerbIO inverts the premise:

- **Production over recognition** — real keyboard input. No multiple choice except where mood or auxiliary selection is itself the learning target.
- **Diagnostics over course** — an adaptive CAT test (15-25 items, ~6-8 min) finds your actual weaknesses across tenses, moods, and structural triggers. The app then suggests targeted drills.
- **CEFR as filter, not gate** — all topics immediately accessible. No sequential unlocking.
- **Login is optional, sync is the only reason for it** — the app works fully without an account. Login (Apple / Google / email magic link) enables cross-device sync only; no marketing, no profile, no social. Export your stats as CSV anytime.

## Scope

**Languages:** Spanish, French, German, English — all with full curriculum, grammar drills, diagnostic test pools, and grammar explanations.

**Verbs:** 2,000+ conjugable per language. Two-tier engine: irregular verbs as authored data (with full irregular form overrides), regular verbs conjugated on-demand by rule engines.

| Language | Total verbs | Irregular coverage |
|----------|-------------|--------------------|
| Spanish  | 2,043       | ~100% (vs RAE)     |
| French   | 2,033       | ~87% (vs Bescherelle) |
| German   | 2,000       | ~98% (vs Duden)    |
| English  | 2,077       | ~89% (vs OED)      |

**Exercise types:** Conjugation (typed), fill-blank, translation, tense recognition, multiple choice (where the choice IS the learning target — e.g. mood selection), transformation (negation, question form, mood change, voice change, person change, tense change).

**Diagnostic test:** Adaptive CAT across 5 grammar areas (indicative tenses, subjunctive, conditionals, mood distinction, structural grammar). 300 calibrated items per language. Re-testable after 28+ days with diff badges showing progress.

**Spaced repetition:** SM-2 algorithm on both verb+tense pairs and grammar topics. Due items surface in dedicated review queue.

**Vocabulary:** Auto-collected from tap-to-translate lookups and wrong answers. Separate SM-2 queue with flashcard, choice, and type-translation exercise types. Max 1,000 words per language.

## Tech stack

- **React Native + Expo** (SDK 52, expo-router file-based routing, New Architecture enabled)
- **TypeScript** throughout, strict
- **Zustand** + AsyncStorage for state persistence
- **i18next** for UI translations (en/es/fr/de)
- **Anthropic Claude Haiku 4.5** for optional LLM features (explainer on wrong answers, alternative answer validation, tap-to-translate fallback, diagnostic item generation when static pool exhausted)
- No backend — everything runs on device. LLM proxy planned before public release.

## Project structure

```
app/                  Expo Router screens (file-based routing)
├── (tabs)/           Main tabs: Grammar tree, Verbs, Vocab, Progress, Settings
├── onboarding/       Language + experience check
├── diagnostic/       Adaptive grammar diagnostic test
├── lesson/           Curriculum lesson exercises
├── drill/            Grammar tree topic drills
├── sprint/           60s timed conjugation drill
└── review.tsx        SM-2 spaced repetition review

src/
├── components/       Reusable UI (exercise views, grammar tree, vocab cards, ...)
├── data/             Verbs, curriculum, grammar templates, diagnostic pools, dictionary
├── engine/           Pure-function logic (conjugation, SM-2, exercise generation, diagnostic CAT)
├── stores/           Zustand stores
├── types/            Shared TypeScript types
├── utils/            Helpers (haptics, sounds, accent normalization, CSV export, LLM client)
├── theme/            Light/dark color tokens + typography
└── i18n/             UI translations
```

## Getting started

```bash
npm install
npx expo start
```

Then scan the QR code with Expo Go (iOS / Android) or press `i` / `a` for simulator.

For LLM-powered features (optional), create a `.env` with:

```
EXPO_PUBLIC_ANTHROPIC_API_KEY=sk-ant-...
```

Note: this key is bundled into the app. For any distribution beyond personal testing, move the key behind a backend proxy.

## Roadmap

- [x] All 4 languages with full curriculum + grammar drills
- [x] 2,000+ verbs per language
- [x] Diagnostic CAT test (300 items × 4 languages)
- [x] SM-2 spaced repetition (verbs + grammar topics + vocabulary)
- [x] Tap-to-translate with auto-vocab collection
- [x] Transformation engine (negation, question form, mood/tense/person/voice change)
- [ ] LLM proxy (release blocker for public distribution)
- [ ] Auth + cross-device sync (Supabase: Apple / Google / email magic link)
- [ ] Home-screen radar dashboard (per-area mastery visualization)
- [ ] Push notifications for review reminders
- [ ] Freemium paywall (free: ES A1-A2 + diagnostic; premium: B1+ across all languages)

## License

Personal project, not yet licensed for redistribution. Contact the maintainer for use beyond personal testing.
