import NetInfo from '@react-native-community/netinfo';
import { ExerciseType } from '../types/exercise';

export type LLMValidationResult = {
  accepted: boolean;
  reason: string;
};

const EXERCISE_TYPES_FOR_VALIDATION: Set<string> = new Set([
  'fill_blank',
  'translation',
  'transformation',
]);

export function shouldValidateWithLLM(exerciseType: string): boolean {
  return EXERCISE_TYPES_FOR_VALIDATION.has(exerciseType);
}

export interface ExplainerContext {
  exerciseType: ExerciseType;
  sentence?: string;
  userAnswer: string;
  correctAnswer: string;
  tense?: string;
  verb?: string;
  grammarRule?: string;
  practiceLanguage: string;
  uiLanguage: string;
}

const UI_LANG_NAMES: Record<string, string> = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
};

function buildPrompt(ctx: ExplainerContext): string {
  const uiLang = UI_LANG_NAMES[ctx.uiLanguage] ?? 'English';
  const practiceLang = UI_LANG_NAMES[ctx.practiceLanguage] ?? ctx.practiceLanguage;

  let exerciseDesc = '';
  switch (ctx.exerciseType) {
    case 'conjugation':
      exerciseDesc = `Conjugate the verb "${ctx.verb}" in the tense "${ctx.tense}".`;
      break;
    case 'fill_blank':
      exerciseDesc = `Fill in the blank: ${ctx.sentence}`;
      break;
    case 'translation':
      exerciseDesc = `Translate: ${ctx.sentence}`;
      break;
    case 'tense_recognition':
      exerciseDesc = `Identify the tense used in: ${ctx.sentence}`;
      break;
    case 'choice':
      exerciseDesc = `Choose the correct option: ${ctx.sentence}`;
      break;
    case 'transformation':
      exerciseDesc = `Transform the sentence: ${ctx.sentence}`;
      break;
  }

  let ruleSection = '';
  if (ctx.grammarRule) {
    ruleSection = `\nRelevant grammar rule: ${ctx.grammarRule}\n`;
  }

  return `You are a concise ${practiceLang} grammar tutor. The user is learning ${practiceLang} and got an exercise wrong. Explain why their answer is incorrect and why the correct answer is right. Be specific about the grammar rule that applies.

Exercise: ${exerciseDesc}
User's answer: "${ctx.userAnswer}"
Correct answer: "${ctx.correctAnswer}"
${ctx.tense ? `Tense: ${ctx.tense}` : ''}
${ruleSection}
Reply in ${uiLang}. Maximum 2-3 sentences. Do NOT start with a generic statement about what the user did wrong (like "Du hast die falsche Form gewählt" or "You picked the wrong tense") — jump straight into the explanation of WHY and HOW. If the user's answer is a valid conjugation of a different tense/mood, identify which tense it actually belongs to (e.g. "adulterais ist Condicional Simple, 2. Person Plural"). Address the user directly with "du" (German), "you" (English), "tú" (Spanish), or "tu" (French) — never refer to them in the third person. Start each sentence on a new line. Be precise and helpful, not patronizing.`;
}

export async function isOnline(): Promise<boolean> {
  try {
    const state = await NetInfo.fetch();
    return state.isConnected === true;
  } catch {
    return false;
  }
}

function fetchWithTimeout(url: string, options: RequestInit, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timer));
}

export async function explainAnswer(ctx: ExplainerContext): Promise<string> {
  const apiKey = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY;
  if (!apiKey) return '';

  if (!(await isOnline())) return '';

  try {
    console.log('LLM requested: explainAnswer');
    const response = await fetchWithTimeout('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 300,
        messages: [
          { role: 'user', content: buildPrompt(ctx) },
        ],
      }),
    }, 10000);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API error ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    const textBlock = data.content?.find((b: any) => b.type === 'text');
    return textBlock?.text ?? '';
  } catch {
    return '';
  }
}

export interface ValidationContext {
  userAnswer: string;
  expectedAnswer: string;
  exerciseType: string;
  practiceLanguage: string;
  uiLanguage?: string;
  tense?: string;
  verb?: string;
  sentence?: string;
  instruction?: string;
}

function buildValidationPrompt(ctx: ValidationContext): string {
  const practiceLang = UI_LANG_NAMES[ctx.practiceLanguage] ?? ctx.practiceLanguage;
  const uiLang = UI_LANG_NAMES[ctx.uiLanguage ?? 'en'] ?? 'English';

  let exerciseDesc = '';
  if (ctx.exerciseType === 'fill_blank' && ctx.sentence) {
    exerciseDesc = `Fill in the blank: ${ctx.sentence}`;
  } else if (ctx.exerciseType === 'translation') {
    exerciseDesc = `Translation exercise${ctx.sentence ? `: "${ctx.sentence}"` : ''}`;
  } else if (ctx.exerciseType === 'transformation') {
    exerciseDesc = `Transformation exercise${ctx.instruction ? `: ${ctx.instruction}` : ''}${ctx.sentence ? ` — Source: "${ctx.sentence}"` : ''}`;
  }

  return `You are a ${practiceLang} grammar validator. A language learner gave an answer that does not match the expected answer. Determine if the learner's answer is a grammatically correct and semantically equivalent alternative.

Exercise: ${exerciseDesc}
${ctx.verb ? `Verb: ${ctx.verb}` : ''}
${ctx.tense ? `Expected tense: ${ctx.tense}` : ''}
Expected answer: "${ctx.expectedAnswer}"
Learner's answer: "${ctx.userAnswer}"

Rules:
- ACCEPTED only if the answer is grammatically correct ${practiceLang} AND conveys the same meaning in the same context.
- If the exercise specifies a tense (e.g. "futuro simple") and the learner uses a different tense (e.g. "ir a + infinitive"), that is STILL ACCEPTED if both express the same temporal meaning in this context.
- Minor differences in word order, articles, or synonymous phrasing are acceptable.
- Spelling errors, wrong conjugations, or answers that change the meaning are REJECTED.
- If the answer is partially correct but has a grammatical error, it is REJECTED.

Reply with EXACTLY one line in this format:
ACCEPTED: <brief reason in ${uiLang}, max 15 words>
or
REJECTED: <brief reason in ${uiLang}, max 15 words>

Nothing else.`;
}

export async function validateAlternativeAnswer(ctx: ValidationContext): Promise<LLMValidationResult> {
  const apiKey = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY;
  if (!apiKey) return { accepted: false, reason: '' };

  if (!(await isOnline())) return { accepted: false, reason: '' };

  try {
    console.log('LLM requested: validateAlternativeAnswer');
    const response = await fetchWithTimeout('https://api.anthropic.com/v1/messages', {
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
        messages: [
          { role: 'user', content: buildValidationPrompt(ctx) },
        ],
      }),
    }, 5000);

    if (!response.ok) {
      return { accepted: false, reason: 'API error' };
    }

    const data = await response.json();
    const text = data.content?.find((b: any) => b.type === 'text')?.text ?? '';
    const trimmed = text.trim();

    if (trimmed.startsWith('ACCEPTED:')) {
      return { accepted: true, reason: trimmed.slice(9).trim() };
    }
    return { accepted: false, reason: trimmed.startsWith('REJECTED:') ? trimmed.slice(9).trim() : trimmed };
  } catch {
    return { accepted: false, reason: 'No connection' };
  }
}
