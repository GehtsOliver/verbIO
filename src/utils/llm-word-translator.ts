import { isOnline } from './llm-explainer';
import { lookupDictionary, getCachedWord, setCachedWord, loadPersistentCache, preloadDictionary } from '../data/dictionary';

const UI_LANG_NAMES: Record<string, string> = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
};

let initialized = false;

export async function initWordTranslator(practiceLanguage: string): Promise<void> {
  if (initialized) return;
  await loadPersistentCache();
  await preloadDictionary(practiceLanguage);
  initialized = true;
}

export function getCachedTranslation(word: string, practiceLanguage: string, uiLanguage: string): string | null {
  const dictResult = lookupDictionary(word, practiceLanguage, uiLanguage);
  if (dictResult) return dictResult;
  return getCachedWord(word, practiceLanguage, uiLanguage);
}

export async function translateWord(
  word: string,
  sentence: string,
  practiceLanguage: string,
  uiLanguage: string,
): Promise<string> {
  if (!initialized) await initWordTranslator(practiceLanguage);

  const dictResult = lookupDictionary(word, practiceLanguage, uiLanguage);
  if (dictResult) return dictResult;

  const cached = getCachedWord(word, practiceLanguage, uiLanguage);
  if (cached) return cached;

  const apiKey = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY;
  if (!apiKey) return '';

  if (!(await isOnline())) return '';

  const fromLang = UI_LANG_NAMES[practiceLanguage] ?? practiceLanguage;
  const toLang = UI_LANG_NAMES[uiLanguage] ?? uiLanguage;
  const sameLanguage = practiceLanguage === uiLanguage;

  const prompt = sameLanguage
    ? `Briefly define the ${fromLang} word "${word}" in ${fromLang}. Context: "${sentence}". Reply with ONLY a short definition (max 5 words), nothing else.`
    : `Translate the ${fromLang} word "${word}" to ${toLang}. Context sentence: "${sentence}". Reply with ONLY the translation, nothing else. If the word has multiple meanings, pick the one that fits the context. Keep it to 1-3 words maximum.`;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 30,
        messages: [{ role: 'user', content: prompt }],
      }),
      signal: controller.signal,
    }).finally(() => clearTimeout(timer));

    if (!response.ok) return '';

    const data = await response.json();
    const text = data.content?.find((b: any) => b.type === 'text')?.text?.trim() ?? '';

    if (text) {
      await setCachedWord(word, practiceLanguage, uiLanguage, text);
    }

    return text;
  } catch {
    return '';
  }
}

export async function fetchDistractors(
  word: string,
  translation: string,
  practiceLanguage: string,
  uiLanguage: string,
): Promise<string[]> {
  const apiKey = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY;
  if (!apiKey) return [];

  if (!(await isOnline())) return [];

  const fromLang = UI_LANG_NAMES[practiceLanguage] ?? practiceLanguage;
  const toLang = UI_LANG_NAMES[uiLanguage] ?? uiLanguage;
  const sameLanguage = practiceLanguage === uiLanguage;

  const prompt = sameLanguage
    ? `The ${fromLang} word "${word}" means "${translation}". Give 3 similar-sounding or easily confused ${fromLang} word definitions that are WRONG for "${word}" but plausible as distractors. Reply with ONLY 3 short definitions (max 5 words each), one per line, nothing else.`
    : `The ${fromLang} word "${word}" translates to ${toLang} "${translation}". Give 3 similar-sounding or easily confused ${toLang} translations that are WRONG for "${word}" but plausible as distractors. Reply with ONLY 3 words/short phrases (max 3 words each), one per line, nothing else.`;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 60,
        messages: [{ role: 'user', content: prompt }],
      }),
      signal: controller.signal,
    }).finally(() => clearTimeout(timer));

    if (!response.ok) return [];

    const data = await response.json();
    const text = data.content?.find((b: any) => b.type === 'text')?.text?.trim() ?? '';

    const lines = text.split('\n')
      .map((l: string) => l.replace(/^\d+[\.\)]\s*/, '').replace(/^[-•]\s*/, '').trim())
      .filter((l: string) => l.length > 0 && l.toLowerCase() !== translation.toLowerCase());

    return lines.slice(0, 3);
  } catch {
    return [];
  }
}
