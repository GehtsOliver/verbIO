import { PracticeLanguage } from '../types';
import { DiagnosticItem, DiagnosticArea, DiagnosticItemType } from '../types/diagnostic';
import { isOnline } from '../utils/llm-explainer';

const PRACTICE_LANG_NAMES: Record<string, string> = {
  es: 'Spanish', fr: 'French', de: 'German', en: 'English',
};

const AREA_DESCRIPTIONS: Record<DiagnosticArea, Record<string, string>> = {
  indicative_tenses: {
    es: 'indicative tenses (presente, pretérito, imperfecto, futuro, condicional)',
    fr: 'indicative tenses (présent, passé composé, imparfait, futur, conditionnel)',
    de: 'indicative tenses (Präsens, Präteritum, Perfekt, Futur, Konjunktiv II)',
    en: 'indicative tenses (present simple/continuous, past simple/continuous, future, present perfect)',
  },
  subjuntivo: {
    es: 'subjunctive mood (presente de subjuntivo, imperfecto de subjuntivo, triggers like quiero que, es necesario que)',
    fr: 'subjunctive mood (subjonctif présent, triggers like il faut que, je veux que, pour que)',
    de: 'Konjunktiv (Konjunktiv II for wishes/unreal conditions, Konjunktiv I for indirect speech)',
    en: 'subjunctive and modal patterns (I wish + past, if I were, it is essential that + base form)',
  },
  conditional_hypotheses: {
    es: 'conditionals and hypotheses (si + imperfecto subjuntivo → condicional, si + pluscuamperfecto → condicional perfecto)',
    fr: 'conditionals and hypotheses (si + imparfait → conditionnel, si + plus-que-parfait → conditionnel passé)',
    de: 'conditionals and hypotheses (wenn + Konjunktiv II, hätte/wäre + Partizip II)',
    en: 'conditionals (zero/first/second/third conditional, mixed conditionals)',
  },
  mood_distinction: {
    es: 'mood choice between indicative and subjunctive in dependent clauses (creo que + indicativo vs. no creo que + subjuntivo)',
    fr: 'mood choice between indicative and subjunctive (je pense que + indicatif vs. je ne pense pas que + subjonctif)',
    de: 'mood distinction (Indikativ vs. Konjunktiv, real vs. unreal statements)',
    en: 'mood and modality distinctions (factual vs. hypothetical, formal subjunctive)',
  },
  structural_grammar: {
    es: 'structural grammar (ser/estar, por/para, object pronouns, prepositions, articles)',
    fr: 'structural grammar (être/avoir as auxiliary, partitive articles, y/en pronouns, prepositions)',
    de: 'structural grammar (Artikel, Adjektivdeklination, Präpositionen mit Kasus, trennbare Verben)',
    en: 'structural grammar (articles, prepositions, countable/uncountable, comparatives, phrasal verbs)',
  },
};

const AREA_TOPIC_TYPES: Record<DiagnosticArea, Record<string, string[]>> = {
  indicative_tenses: {
    es: ['indicative_tenses'], fr: ['indicative_tenses'], de: ['indicative_tenses'], en: ['indicative_tenses'],
  },
  subjuntivo: {
    es: ['subjuntivo'], fr: ['subjuntivo'], de: ['subjuntivo'], en: ['subjuntivo'],
  },
  conditional_hypotheses: {
    es: ['conditional_hypotheses'], fr: ['conditional_hypotheses'], de: ['conditional_hypotheses'], en: ['conditional_hypotheses'],
  },
  mood_distinction: {
    es: ['mood_distinction'], fr: ['mood_distinction'], de: ['mood_distinction'], en: ['mood_distinction'],
  },
  structural_grammar: {
    es: ['structural_grammar'], fr: ['structural_grammar'], de: ['structural_grammar'], en: ['structural_grammar'],
  },
};

let idCounter = 0;
function nextId(area: DiagnosticArea): string {
  return `llm-diag-${area}-${Date.now()}-${idCounter++}`;
}

function buildPrompt(
  area: DiagnosticArea,
  difficulty: number,
  lang: PracticeLanguage,
  count: number,
  existingSentences: string[]
): string {
  const practiceLang = PRACTICE_LANG_NAMES[lang] ?? lang;
  const areaDesc = AREA_DESCRIPTIONS[area][lang] ?? AREA_DESCRIPTIONS[area].en;
  const avoidList = existingSentences.length > 0
    ? `\n\nDo NOT reuse these sentences:\n${existingSentences.slice(0, 15).map(s => `- ${s}`).join('\n')}`
    : '';

  return `Generate ${count} grammar diagnostic items for ${practiceLang} learners.

Grammar area: ${areaDesc}
Target difficulty: ${difficulty}/10 (1=A2 beginner, 5=B2 intermediate, 10=C2 advanced)

Generate a MIX of item types:
- "fill_blank": Sentence with ___ blank, learner types the answer
- "multiple_choice": Sentence with 4 options, one correct
- "transformation": Source sentence + instruction, learner transforms it
- "error_finding": Sentence with 4 options identifying the error

Each item is a JSON object with these required fields:
- "type": one of "fill_blank", "multiple_choice", "transformation", "error_finding"
- "area": "${area}"
- "difficulty": ${difficulty}
- "topicType": "${area}"
- "explanation": {"en":"...","de":"...","es":"...","fr":"..."} (1 sentence each)

Type-specific fields:
- fill_blank: "sentence" (with ___), "correctAnswer", "alternativeAnswers" (array, optional)
- multiple_choice: "sentence", "options" (4 strings), "correctIndex" (0-3)
- transformation: "instruction" ({"en":"...","de":"...","es":"...","fr":"..."}), "sourceSentence", "correctAnswer", "alternativeAnswers" (optional)
- error_finding: "sentence" (asking what's wrong), "options" (4 strings), "correctIndex" (0-3)

Requirements:
- All sentences in ${practiceLang}
- Difficulty ${difficulty}/10: ${difficulty <= 3 ? 'simple vocabulary, common patterns' : difficulty <= 6 ? 'intermediate vocabulary, less common patterns' : 'advanced vocabulary, nuanced/rare patterns'}
- Each item tests a different aspect of the grammar area
- Distractors must be plausible learner mistakes${avoidList}

Reply with ONLY a JSON array, no markdown:`;
}

function parseItems(text: string, area: DiagnosticArea, difficulty: number): DiagnosticItem[] {
  const jsonMatch = text.match(/\[[\s\S]*\]/);
  if (!jsonMatch) return [];

  try {
    const parsed = JSON.parse(jsonMatch[0]);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((item: any) => {
        if (!item.type || !item.explanation) return false;
        switch (item.type) {
          case 'fill_blank':
            return typeof item.sentence === 'string' && typeof item.correctAnswer === 'string';
          case 'multiple_choice':
            return typeof item.sentence === 'string' && Array.isArray(item.options) && item.options.length >= 3 && typeof item.correctIndex === 'number';
          case 'transformation':
            return typeof item.sourceSentence === 'string' && typeof item.correctAnswer === 'string' && typeof item.instruction === 'object';
          case 'error_finding':
            return typeof item.sentence === 'string' && Array.isArray(item.options) && item.options.length >= 3 && typeof item.correctIndex === 'number';
          default:
            return false;
        }
      })
      .map((item: any): DiagnosticItem => {
        const id = nextId(area);
        const explanation = {
          en: item.explanation.en ?? '',
          de: item.explanation.de ?? '',
          es: item.explanation.es ?? '',
          fr: item.explanation.fr ?? '',
        };
        const base = { id, area, difficulty, topicType: area as any, explanation };

        switch (item.type) {
          case 'fill_blank':
            return {
              ...base,
              type: 'fill_blank',
              sentence: item.sentence,
              correctAnswer: item.correctAnswer,
              alternativeAnswers: item.alternativeAnswers,
              hint: item.hint,
            };
          case 'transformation':
            return {
              ...base,
              type: 'transformation',
              instruction: {
                en: item.instruction.en ?? '',
                de: item.instruction.de ?? '',
                es: item.instruction.es ?? '',
                fr: item.instruction.fr ?? '',
              },
              sourceSentence: item.sourceSentence,
              correctAnswer: item.correctAnswer,
              alternativeAnswers: item.alternativeAnswers,
            };
          case 'error_finding':
            return {
              ...base,
              type: 'error_finding',
              sentence: item.sentence,
              options: item.options.slice(0, 4),
              correctIndex: Math.min(item.correctIndex, (item.options?.length ?? 4) - 1),
            };
          default:
            return {
              ...base,
              type: 'multiple_choice',
              sentence: item.sentence,
              options: item.options.slice(0, 4),
              correctIndex: Math.min(item.correctIndex, (item.options?.length ?? 4) - 1),
            };
        }
      });
  } catch {
    return [];
  }
}

export async function generateLLMDiagnosticItems(
  area: DiagnosticArea,
  difficulty: number,
  lang: PracticeLanguage,
  count: number,
  existingSentences: string[] = []
): Promise<DiagnosticItem[]> {
  const apiKey = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY;
  if (!apiKey) return [];
  if (!(await isOnline())) return [];

  const prompt = buildPrompt(area, difficulty, lang, count, existingSentences);

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);

    console.log(`LLM requested: generateLLMDiagnosticItems (${area}, diff=${difficulty})`);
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
        max_tokens: 3000,
        messages: [{ role: 'user', content: prompt }],
      }),
      signal: controller.signal,
    });

    clearTimeout(timer);
    if (!response.ok) return [];

    const data = await response.json();
    const textBlock = data.content?.find((b: any) => b.type === 'text');
    if (!textBlock?.text) return [];

    return parseItems(textBlock.text, area, difficulty);
  } catch {
    return [];
  }
}

export async function generateLLMDiagnosticBatch(
  lang: PracticeLanguage,
  existingSentences: string[] = []
): Promise<DiagnosticItem[]> {
  const areas: DiagnosticArea[] = [
    'indicative_tenses', 'subjuntivo', 'conditional_hypotheses',
    'mood_distinction', 'structural_grammar',
  ];

  const promises = areas.map((area) =>
    generateLLMDiagnosticItems(area, 5, lang, 4, existingSentences)
  );

  const results = await Promise.all(promises);
  return results.flat();
}
