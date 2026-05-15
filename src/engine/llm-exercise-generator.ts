import { ChoiceExerciseItem, LLMExerciseItem } from '../types';
import { PracticeLanguage } from '../types';
import { isOnline } from '../utils/llm-explainer';

const PRACTICE_LANG_NAMES: Record<string, string> = {
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  en: 'English',
};

const TOPIC_DESCRIPTIONS: Record<string, string> = {
  konjunktiv_triggers: 'Konjunktiv II triggers and usage (wäre/hätte/würde, als ob, wishes, unreal conditions)',
  passiv: 'Passive voice (Vorgangspassiv with werden, Zustandspassiv with sein, von/durch agents)',
  nominalisierung: 'Nominalization (converting verbs/adjectives to nouns, e.g. das Lesen, die Schönheit)',
  indirekte_rede: 'Indirect speech (Konjunktiv I: er sei, er habe, er komme; reporting what someone said)',
  adjektivdeklination: 'Adjective declination (strong/weak/mixed endings after der/ein/no article)',
  relativsaetze: 'Relative clauses (der/die/das/den/dem/dessen/deren as relative pronouns, verb-final position)',
  konjunktionen: 'Conjunctions (weil/obwohl/dass + verb-final, aber/denn/oder + V2, deshalb/trotzdem + V1)',
  trennbare_verben: 'Separable verbs (prefix goes to end in main clause: anfangen → fange an, but stays in Nebensatz)',
  praepositionen_de: 'Prepositions with case (an/auf/in/über + Akk for movement, + Dat for location; mit/von/zu + Dat always)',
  // Spanish
  ser_estar: 'Ser vs. Estar (ser for identity/origin/material, estar for location/state/emotion)',
  por_para: 'Por vs. Para (por for cause/exchange/duration, para for purpose/destination/deadline)',
  subjuntivo_triggers: 'Subjunctive triggers (quiero que, es necesario que, ojalá, para que, etc.)',
  subjuntivo_indicativo: 'Subjunctive vs. Indicative mood choice in dependent clauses',
  perifrasis: 'Verbal periphrases (ir a + inf, estar + gerundio, acabar de + inf, etc.)',
  usos_de_se: 'Uses of "se" (reflexive, impersonal, passive, reciprocal, accidental)',
  condicionales_mixtas: 'Mixed conditionals (si hubiera + conditional, si tuviera + conditional perfect)',
  estilo_indirecto: 'Reported speech (tense shift: dijo que + imperfect/conditional)',
  registro: 'Formal vs. informal register (tú/usted, imperatives, subjunctive in formal requests)',
  pronombres: 'Object pronouns (lo/la/le/les, position with infinitives/gerunds/imperatives)',
  comparaciones: 'Comparisons (más/menos que, tan como, mejor/peor, superlatives)',
  gerundio_infinitivo: 'Gerund vs. Infinitive (estar + gerundio, verbs with preposition + infinitive)',
  preposiciones: 'Prepositions (a/de/en/con/por/para usage with verbs and expressions)',
  indefinido_imperfecto: 'Pretérito Indefinido vs. Imperfecto (completed vs. ongoing/habitual past)',
  conectores: 'Connectors (sin embargo, además, por lo tanto, en cambio, a pesar de)',
  gustar_verbos: 'Verbs like gustar (gustar/encantar/molestar + indirect object pronoun)',
  articulos: 'Articles (el/la/los/las, un/una, omission rules)',
  // French
  passe_compose_imparfait: 'Passé composé vs. Imparfait (completed vs. ongoing/habitual past)',
  pronoms_cod_coi: 'COD/COI pronouns (le/la/les, lui/leur, position and order)',
  pronoms_y_en: 'Pronouns y and en (y replaces à + noun, en replaces de + noun/partitive)',
  subjonctif_declencheurs: 'Subjunctive triggers (il faut que, je veux que, pour que, bien que)',
  subjonctif_indicatif_fr: 'Subjunctive vs. Indicative in dependent clauses',
  gerondif_infinitif: 'Gérondif vs. Infinitif (en + present participle, après + infinitive)',
  concordance_temps: 'Sequence of tenses (backshift in indirect speech and conditional)',
  discours_indirect: 'Indirect speech (il a dit que + imperfect, tense shift rules)',
  registre_formel: 'Formal register (vous/tu, inversion, subjunctive in formal expressions)',
  comparaisons: 'Comparisons (plus/moins que, aussi que, meilleur/mieux, superlatives)',
  prepositions_fr: 'Prepositions (à/de/en/dans/sur usage and expressions)',
  partitifs: 'Partitive articles (du/de la/des, de after negation, expressions of quantity)',
  pronoms_relatifs_fr: 'Relative pronouns (qui/que/dont/où, lequel/laquelle)',
  articles_fr: 'Articles (le/la/les, un/une/des, contractions with à/de)',
  etre_avoir: 'Être vs. Avoir as auxiliary (movement verbs with être, transitive with avoir)',
  // English
  conditionals: 'Conditionals (zero/first/second/third/mixed: if + tense combinations)',
  modal_verbs: 'Modal verbs (can/could/may/might/must/should/would + bare infinitive)',
  passive_en: 'Passive voice (be + past participle, by-agent, get-passive)',
  relative_clauses: 'Relative clauses (who/which/that/whose/where, defining vs. non-defining)',
  gerund_infinitive_en: 'Gerund vs. Infinitive (enjoy doing, want to do, stop doing/to do)',
  reported_speech_en: 'Reported speech (tense backshift, pronoun changes, say vs. tell)',
  phrasal_verbs: 'Phrasal verbs (look up, give in, put off — separable vs. inseparable)',
  word_order: 'Word order (adverb placement, inversion after negative adverbs, cleft sentences)',
  formal_register_en: 'Formal register (passive, subjunctive, complex sentences, formal vocabulary)',
  present_tenses: 'Present tenses (simple vs. continuous, stative verbs)',
  past_tenses: 'Past tenses (simple past vs. past continuous)',
  present_perfect: 'Present perfect (have + pp, for/since, already/yet/just)',
  countable_uncountable: 'Countable vs. Uncountable nouns (much/many, a few/a little, some/any)',
  comparatives: 'Comparatives and superlatives (-er/-est, more/most, irregular forms)',
  prepositions_en: 'Prepositions (at/in/on for time/place, dependent prepositions with verbs)',
  going_to_will: 'Going to vs. Will (plans/intentions vs. predictions/spontaneous decisions)',
  articles_en: 'Articles (a/an/the/zero article, generic vs. specific reference)',
  used_to: 'Used to / Would / Be used to (past habits, familiarity)',
  causative: 'Causative (have/get something done, make/let someone do)',
};

let batchCounter = 0;
function nextBatchId(): string {
  return `llm-${Date.now()}-${batchCounter++}`;
}

function buildBatchPrompt(
  topicType: string,
  practiceLanguage: PracticeLanguage,
  count: number,
  existingSentences: string[]
): string {
  const practiceLang = PRACTICE_LANG_NAMES[practiceLanguage] ?? practiceLanguage;
  const topicDesc = TOPIC_DESCRIPTIONS[topicType] ?? topicType;
  const avoidList = existingSentences.length > 0
    ? `\n\nDo NOT reuse these sentences:\n${existingSentences.slice(0, 10).map(s => `- ${s}`).join('\n')}`
    : '';

  const choiceCount = Math.ceil(count * 0.5);
  const fillBlankCount = count - choiceCount;

  return `Generate ${count} grammar exercises for ${practiceLang} learners.

Topic: ${topicDesc}

Generate a MIX of exercise types:
- ${choiceCount} "choice" exercises (multiple choice)
- ${fillBlankCount} "fill_blank" exercises (learner types the answer)

Each exercise is a JSON object. The "type" field determines the format:

**For "choice" exercises:**
- "type": "choice"
- "sentence": A ${practiceLang} sentence with exactly one blank marked as "___"
- "options": Array of 2-3 ${practiceLang} answer choices (the correct one + 1-2 plausible distractors)
- "correctIndex": Index (0-based) of the correct answer in the options array
- "explanation": Object with keys "en", "de", "es", "fr"

**For "fill_blank" exercises:**
- "type": "fill_blank"
- "sentence": A ${practiceLang} sentence with exactly one blank marked as "___"
- "correctAnswer": The correct word or short phrase to fill the blank (1-3 words max)
- "explanation": Object with keys "en", "de", "es", "fr"

Requirements:
- Sentences must be natural, everyday ${practiceLang} (B1-C1 level)
- For choice: distractors must be plausible mistakes a learner would make
- For fill_blank: the answer must be unambiguous from context (only one correct answer possible)
- Vary sentence structures (statements, questions, subordinate clauses)
- Each exercise tests a different aspect of the topic
- Explanations must be concise (1 sentence max) and mention the specific rule${avoidList}

Reply with ONLY a JSON array, no markdown, no explanation:
[{"type":"choice","sentence":"...","options":["..."],"correctIndex":0,"explanation":{"en":"...","de":"...","es":"...","fr":"..."}},{"type":"fill_blank","sentence":"...","correctAnswer":"...","explanation":{"en":"...","de":"...","es":"...","fr":"..."}}]`;
}

function parseResponse(text: string): LLMExerciseItem[] {
  const jsonMatch = text.match(/\[[\s\S]*\]/);
  if (!jsonMatch) return [];

  try {
    const parsed = JSON.parse(jsonMatch[0]);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((item: any) => {
        if (typeof item.sentence !== 'string') return false;
        if (typeof item.explanation !== 'object') return false;

        if (item.type === 'fill_blank') {
          return typeof item.correctAnswer === 'string' && item.correctAnswer.length > 0;
        }
        // Default: treat as choice
        return (
          Array.isArray(item.options) &&
          item.options.length >= 2 &&
          typeof item.correctIndex === 'number' &&
          item.correctIndex >= 0 &&
          item.correctIndex < item.options.length
        );
      })
      .map((item: any): LLMExerciseItem => {
        const explanation = {
          en: item.explanation.en ?? '',
          de: item.explanation.de ?? '',
          es: item.explanation.es ?? '',
          fr: item.explanation.fr ?? '',
        };

        if (item.type === 'fill_blank') {
          return {
            itemType: 'fill_blank' as const,
            id: nextBatchId(),
            sentence: item.sentence,
            correctAnswer: item.correctAnswer,
            explanation,
          };
        }

        const options: string[] = [...item.options];
        const correctOption = options[item.correctIndex];
        for (let i = options.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [options[i], options[j]] = [options[j], options[i]];
        }
        return {
          itemType: 'choice' as const,
          id: nextBatchId(),
          sentence: item.sentence,
          options,
          correctIndex: options.indexOf(correctOption),
          explanation,
        } as LLMExerciseItem;
      });
  } catch {
    return [];
  }
}

export async function generateLLMExercises(
  topicType: string,
  practiceLanguage: PracticeLanguage,
  count: number,
  existingSentences: string[] = []
): Promise<LLMExerciseItem[]> {
  const apiKey = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY;
  if (!apiKey) return [];

  if (!(await isOnline())) return [];

  const prompt = buildBatchPrompt(topicType, practiceLanguage, count, existingSentences);

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);

    console.log('LLM requested: generateLLMExercises');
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
        max_tokens: 2000,
        messages: [{ role: 'user', content: prompt }],
      }),
      signal: controller.signal,
    });

    clearTimeout(timer);

    if (!response.ok) return [];

    const data = await response.json();
    const textBlock = data.content?.find((b: any) => b.type === 'text');
    if (!textBlock?.text) return [];

    return parseResponse(textBlock.text);
  } catch {
    return [];
  }
}
