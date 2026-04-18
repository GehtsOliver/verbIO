# LingoDrill — Project Memory

## Current State
- **Mode A (Tense Drill)**: fully implemented — 4 exercise types, 16 ES tenses, 15 FR tenses, 15 verbs/language
- **Mode B (Context Mode)**: fully implemented — 56 ES + 57 FR context sentences across 5 categories
- **Progress tracking**: per-language, per-mode (modeA byTense, modeB byCategory), global streak

## Open Todos
- **Content expansion**: currently 15 verbs/language, target is 50+
- **Context sentence expansion**: add more sentences per category for variety
- **Haptic feedback** on correct/incorrect answers (expo-haptics installed but not wired)
- **Animations** with react-native-reanimated for screen transitions
- **Dark mode polish**: theme system works but UI details may need tuning
- **App icons/splash screen**: still placeholder

## Future Mode Ideas
- Mode C (Speed Drill) — timed conjugation with highscore
- Mode D (Story Mode) — full text with all gaps visible at once
- Mode E (Minimal Pairs) — similar sentences side-by-side, spot the tense difference
- Mode F (Reverse) — identify infinitive + tense + person from conjugated form
- Mode G (Listening) — audio dictation with expo-speech
- Mode H (Daily Challenge) — 5 random exercises from all modes

## Known Issues
- App icons/splash screen are placeholder
- `babel-plugin-module-resolver` needed for `@/` path alias

## Decisions
- English added as third UI language (alongside ES/FR)
- Zustand chosen over Redux for simplicity
- Verb data as TypeScript (not JSON) for compile-time validation
- Context sentences as TypeScript (not JSON) for type safety
- Mode B uses pre-written sentences, not algorithmic generation — for quality control
- No difficulty levels in Mode B — user selects tense category instead
- Mode B feedback distinguishes tense error vs. conjugation error vs. both
- Onboarding removed — language selection via dropdowns in header
- Progress tracked separately per practice language (ES/FR)
- Tense Recognition exercise hidden when < 3 tenses selected
