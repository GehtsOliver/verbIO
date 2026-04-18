import { Verb } from '../../types';

export const spanishVerbs51to60: Verb[] = [
  // ============================================================
  // EMPEZAR (irregular: e→ie stem change + z→c before e)
  // ============================================================
  {
    infinitive: 'empezar',
    translation: { en: 'to begin', es: 'empezar', fr: 'commencer', de: 'anfangen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'empiezo', tú: 'empiezas', 'él/ella': 'empieza', nosotros: 'empezamos', vosotros: 'empezáis', 'ellos/ellas': 'empiezan' },
      presente_continuo: { yo: 'estoy empezando', tú: 'estás empezando', 'él/ella': 'está empezando', nosotros: 'estamos empezando', vosotros: 'estáis empezando', 'ellos/ellas': 'están empezando' },
      preterito_indefinido: { yo: 'empecé', tú: 'empezaste', 'él/ella': 'empezó', nosotros: 'empezamos', vosotros: 'empezasteis', 'ellos/ellas': 'empezaron' },
      preterito_imperfecto: { yo: 'empezaba', tú: 'empezabas', 'él/ella': 'empezaba', nosotros: 'empezábamos', vosotros: 'empezabais', 'ellos/ellas': 'empezaban' },
      preterito_perfecto: { yo: 'he empezado', tú: 'has empezado', 'él/ella': 'ha empezado', nosotros: 'hemos empezado', vosotros: 'habéis empezado', 'ellos/ellas': 'han empezado' },
      preterito_pluscuamperfecto: { yo: 'había empezado', tú: 'habías empezado', 'él/ella': 'había empezado', nosotros: 'habíamos empezado', vosotros: 'habíais empezado', 'ellos/ellas': 'habían empezado' },
      futuro_simple: { yo: 'empezaré', tú: 'empezarás', 'él/ella': 'empezará', nosotros: 'empezaremos', vosotros: 'empezaréis', 'ellos/ellas': 'empezarán' },
      futuro_perfecto: { yo: 'habré empezado', tú: 'habrás empezado', 'él/ella': 'habrá empezado', nosotros: 'habremos empezado', vosotros: 'habréis empezado', 'ellos/ellas': 'habrán empezado' },
      condicional_simple: { yo: 'empezaría', tú: 'empezarías', 'él/ella': 'empezaría', nosotros: 'empezaríamos', vosotros: 'empezaríais', 'ellos/ellas': 'empezarían' },
      condicional_perfecto: { yo: 'habría empezado', tú: 'habrías empezado', 'él/ella': 'habría empezado', nosotros: 'habríamos empezado', vosotros: 'habríais empezado', 'ellos/ellas': 'habrían empezado' },
      subjuntivo_presente: { yo: 'empiece', tú: 'empieces', 'él/ella': 'empiece', nosotros: 'empecemos', vosotros: 'empecéis', 'ellos/ellas': 'empiecen' },
      subjuntivo_imperfecto: { yo: 'empezara', tú: 'empezaras', 'él/ella': 'empezara', nosotros: 'empezáramos', vosotros: 'empezarais', 'ellos/ellas': 'empezaran' },
      subjuntivo_perfecto: { yo: 'haya empezado', tú: 'hayas empezado', 'él/ella': 'haya empezado', nosotros: 'hayamos empezado', vosotros: 'hayáis empezado', 'ellos/ellas': 'hayan empezado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera empezado', tú: 'hubieras empezado', 'él/ella': 'hubiera empezado', nosotros: 'hubiéramos empezado', vosotros: 'hubierais empezado', 'ellos/ellas': 'hubieran empezado' },
      imperativo_afirmativo: { tú: 'empieza', usted: 'empiece', nosotros: 'empecemos', vosotros: 'empezad', ustedes: 'empiecen' },
      imperativo_negativo: { tú: 'no empieces', usted: 'no empiece', nosotros: 'no empecemos', vosotros: 'no empecéis', ustedes: 'no empiecen' },
    },
  },

  // ============================================================
  // TOCAR (spelling change: c→qu before e)
  // ============================================================
  {
    infinitive: 'tocar',
    translation: { en: 'to touch/play (instrument)', es: 'tocar', fr: 'toucher/jouer', de: 'berühren/spielen' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'toco', tú: 'tocas', 'él/ella': 'toca', nosotros: 'tocamos', vosotros: 'tocáis', 'ellos/ellas': 'tocan' },
      presente_continuo: { yo: 'estoy tocando', tú: 'estás tocando', 'él/ella': 'está tocando', nosotros: 'estamos tocando', vosotros: 'estáis tocando', 'ellos/ellas': 'están tocando' },
      preterito_indefinido: { yo: 'toqué', tú: 'tocaste', 'él/ella': 'tocó', nosotros: 'tocamos', vosotros: 'tocasteis', 'ellos/ellas': 'tocaron' },
      preterito_imperfecto: { yo: 'tocaba', tú: 'tocabas', 'él/ella': 'tocaba', nosotros: 'tocábamos', vosotros: 'tocabais', 'ellos/ellas': 'tocaban' },
      preterito_perfecto: { yo: 'he tocado', tú: 'has tocado', 'él/ella': 'ha tocado', nosotros: 'hemos tocado', vosotros: 'habéis tocado', 'ellos/ellas': 'han tocado' },
      preterito_pluscuamperfecto: { yo: 'había tocado', tú: 'habías tocado', 'él/ella': 'había tocado', nosotros: 'habíamos tocado', vosotros: 'habíais tocado', 'ellos/ellas': 'habían tocado' },
      futuro_simple: { yo: 'tocaré', tú: 'tocarás', 'él/ella': 'tocará', nosotros: 'tocaremos', vosotros: 'tocaréis', 'ellos/ellas': 'tocarán' },
      futuro_perfecto: { yo: 'habré tocado', tú: 'habrás tocado', 'él/ella': 'habrá tocado', nosotros: 'habremos tocado', vosotros: 'habréis tocado', 'ellos/ellas': 'habrán tocado' },
      condicional_simple: { yo: 'tocaría', tú: 'tocarías', 'él/ella': 'tocaría', nosotros: 'tocaríamos', vosotros: 'tocaríais', 'ellos/ellas': 'tocarían' },
      condicional_perfecto: { yo: 'habría tocado', tú: 'habrías tocado', 'él/ella': 'habría tocado', nosotros: 'habríamos tocado', vosotros: 'habríais tocado', 'ellos/ellas': 'habrían tocado' },
      subjuntivo_presente: { yo: 'toque', tú: 'toques', 'él/ella': 'toque', nosotros: 'toquemos', vosotros: 'toquéis', 'ellos/ellas': 'toquen' },
      subjuntivo_imperfecto: { yo: 'tocara', tú: 'tocaras', 'él/ella': 'tocara', nosotros: 'tocáramos', vosotros: 'tocarais', 'ellos/ellas': 'tocaran' },
      subjuntivo_perfecto: { yo: 'haya tocado', tú: 'hayas tocado', 'él/ella': 'haya tocado', nosotros: 'hayamos tocado', vosotros: 'hayáis tocado', 'ellos/ellas': 'hayan tocado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera tocado', tú: 'hubieras tocado', 'él/ella': 'hubiera tocado', nosotros: 'hubiéramos tocado', vosotros: 'hubierais tocado', 'ellos/ellas': 'hubieran tocado' },
      imperativo_afirmativo: { tú: 'toca', usted: 'toque', nosotros: 'toquemos', vosotros: 'tocad', ustedes: 'toquen' },
      imperativo_negativo: { tú: 'no toques', usted: 'no toque', nosotros: 'no toquemos', vosotros: 'no toquéis', ustedes: 'no toquen' },
    },
  },

  // ============================================================
  // GANAR (regular -ar)
  // ============================================================
  {
    infinitive: 'ganar',
    translation: { en: 'to win/earn', es: 'ganar', fr: 'gagner', de: 'gewinnen/verdienen' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'gano', tú: 'ganas', 'él/ella': 'gana', nosotros: 'ganamos', vosotros: 'ganáis', 'ellos/ellas': 'ganan' },
      presente_continuo: { yo: 'estoy ganando', tú: 'estás ganando', 'él/ella': 'está ganando', nosotros: 'estamos ganando', vosotros: 'estáis ganando', 'ellos/ellas': 'están ganando' },
      preterito_indefinido: { yo: 'gané', tú: 'ganaste', 'él/ella': 'ganó', nosotros: 'ganamos', vosotros: 'ganasteis', 'ellos/ellas': 'ganaron' },
      preterito_imperfecto: { yo: 'ganaba', tú: 'ganabas', 'él/ella': 'ganaba', nosotros: 'ganábamos', vosotros: 'ganabais', 'ellos/ellas': 'ganaban' },
      preterito_perfecto: { yo: 'he ganado', tú: 'has ganado', 'él/ella': 'ha ganado', nosotros: 'hemos ganado', vosotros: 'habéis ganado', 'ellos/ellas': 'han ganado' },
      preterito_pluscuamperfecto: { yo: 'había ganado', tú: 'habías ganado', 'él/ella': 'había ganado', nosotros: 'habíamos ganado', vosotros: 'habíais ganado', 'ellos/ellas': 'habían ganado' },
      futuro_simple: { yo: 'ganaré', tú: 'ganarás', 'él/ella': 'ganará', nosotros: 'ganaremos', vosotros: 'ganaréis', 'ellos/ellas': 'ganarán' },
      futuro_perfecto: { yo: 'habré ganado', tú: 'habrás ganado', 'él/ella': 'habrá ganado', nosotros: 'habremos ganado', vosotros: 'habréis ganado', 'ellos/ellas': 'habrán ganado' },
      condicional_simple: { yo: 'ganaría', tú: 'ganarías', 'él/ella': 'ganaría', nosotros: 'ganaríamos', vosotros: 'ganaríais', 'ellos/ellas': 'ganarían' },
      condicional_perfecto: { yo: 'habría ganado', tú: 'habrías ganado', 'él/ella': 'habría ganado', nosotros: 'habríamos ganado', vosotros: 'habríais ganado', 'ellos/ellas': 'habrían ganado' },
      subjuntivo_presente: { yo: 'gane', tú: 'ganes', 'él/ella': 'gane', nosotros: 'ganemos', vosotros: 'ganéis', 'ellos/ellas': 'ganen' },
      subjuntivo_imperfecto: { yo: 'ganara', tú: 'ganaras', 'él/ella': 'ganara', nosotros: 'ganáramos', vosotros: 'ganarais', 'ellos/ellas': 'ganaran' },
      subjuntivo_perfecto: { yo: 'haya ganado', tú: 'hayas ganado', 'él/ella': 'haya ganado', nosotros: 'hayamos ganado', vosotros: 'hayáis ganado', 'ellos/ellas': 'hayan ganado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera ganado', tú: 'hubieras ganado', 'él/ella': 'hubiera ganado', nosotros: 'hubiéramos ganado', vosotros: 'hubierais ganado', 'ellos/ellas': 'hubieran ganado' },
      imperativo_afirmativo: { tú: 'gana', usted: 'gane', nosotros: 'ganemos', vosotros: 'ganad', ustedes: 'ganen' },
      imperativo_negativo: { tú: 'no ganes', usted: 'no gane', nosotros: 'no ganemos', vosotros: 'no ganéis', ustedes: 'no ganen' },
    },
  },

  // ============================================================
  // ACABAR (regular -ar)
  // ============================================================
  {
    infinitive: 'acabar',
    translation: { en: 'to finish', es: 'acabar', fr: 'finir/terminer', de: 'beenden' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'acabo', tú: 'acabas', 'él/ella': 'acaba', nosotros: 'acabamos', vosotros: 'acabáis', 'ellos/ellas': 'acaban' },
      presente_continuo: { yo: 'estoy acabando', tú: 'estás acabando', 'él/ella': 'está acabando', nosotros: 'estamos acabando', vosotros: 'estáis acabando', 'ellos/ellas': 'están acabando' },
      preterito_indefinido: { yo: 'acabé', tú: 'acabaste', 'él/ella': 'acabó', nosotros: 'acabamos', vosotros: 'acabasteis', 'ellos/ellas': 'acabaron' },
      preterito_imperfecto: { yo: 'acababa', tú: 'acababas', 'él/ella': 'acababa', nosotros: 'acabábamos', vosotros: 'acababais', 'ellos/ellas': 'acababan' },
      preterito_perfecto: { yo: 'he acabado', tú: 'has acabado', 'él/ella': 'ha acabado', nosotros: 'hemos acabado', vosotros: 'habéis acabado', 'ellos/ellas': 'han acabado' },
      preterito_pluscuamperfecto: { yo: 'había acabado', tú: 'habías acabado', 'él/ella': 'había acabado', nosotros: 'habíamos acabado', vosotros: 'habíais acabado', 'ellos/ellas': 'habían acabado' },
      futuro_simple: { yo: 'acabaré', tú: 'acabarás', 'él/ella': 'acabará', nosotros: 'acabaremos', vosotros: 'acabaréis', 'ellos/ellas': 'acabarán' },
      futuro_perfecto: { yo: 'habré acabado', tú: 'habrás acabado', 'él/ella': 'habrá acabado', nosotros: 'habremos acabado', vosotros: 'habréis acabado', 'ellos/ellas': 'habrán acabado' },
      condicional_simple: { yo: 'acabaría', tú: 'acabarías', 'él/ella': 'acabaría', nosotros: 'acabaríamos', vosotros: 'acabaríais', 'ellos/ellas': 'acabarían' },
      condicional_perfecto: { yo: 'habría acabado', tú: 'habrías acabado', 'él/ella': 'habría acabado', nosotros: 'habríamos acabado', vosotros: 'habríais acabado', 'ellos/ellas': 'habrían acabado' },
      subjuntivo_presente: { yo: 'acabe', tú: 'acabes', 'él/ella': 'acabe', nosotros: 'acabemos', vosotros: 'acabéis', 'ellos/ellas': 'acaben' },
      subjuntivo_imperfecto: { yo: 'acabara', tú: 'acabaras', 'él/ella': 'acabara', nosotros: 'acabáramos', vosotros: 'acabarais', 'ellos/ellas': 'acabaran' },
      subjuntivo_perfecto: { yo: 'haya acabado', tú: 'hayas acabado', 'él/ella': 'haya acabado', nosotros: 'hayamos acabado', vosotros: 'hayáis acabado', 'ellos/ellas': 'hayan acabado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera acabado', tú: 'hubieras acabado', 'él/ella': 'hubiera acabado', nosotros: 'hubiéramos acabado', vosotros: 'hubierais acabado', 'ellos/ellas': 'hubieran acabado' },
      imperativo_afirmativo: { tú: 'acaba', usted: 'acabe', nosotros: 'acabemos', vosotros: 'acabad', ustedes: 'acaben' },
      imperativo_negativo: { tú: 'no acabes', usted: 'no acabe', nosotros: 'no acabemos', vosotros: 'no acabéis', ustedes: 'no acaben' },
    },
  },

  // ============================================================
  // SACAR (spelling change: c→qu before e)
  // ============================================================
  {
    infinitive: 'sacar',
    translation: { en: 'to take out', es: 'sacar', fr: 'sortir/retirer', de: 'herausnehmen' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'saco', tú: 'sacas', 'él/ella': 'saca', nosotros: 'sacamos', vosotros: 'sacáis', 'ellos/ellas': 'sacan' },
      presente_continuo: { yo: 'estoy sacando', tú: 'estás sacando', 'él/ella': 'está sacando', nosotros: 'estamos sacando', vosotros: 'estáis sacando', 'ellos/ellas': 'están sacando' },
      preterito_indefinido: { yo: 'saqué', tú: 'sacaste', 'él/ella': 'sacó', nosotros: 'sacamos', vosotros: 'sacasteis', 'ellos/ellas': 'sacaron' },
      preterito_imperfecto: { yo: 'sacaba', tú: 'sacabas', 'él/ella': 'sacaba', nosotros: 'sacábamos', vosotros: 'sacabais', 'ellos/ellas': 'sacaban' },
      preterito_perfecto: { yo: 'he sacado', tú: 'has sacado', 'él/ella': 'ha sacado', nosotros: 'hemos sacado', vosotros: 'habéis sacado', 'ellos/ellas': 'han sacado' },
      preterito_pluscuamperfecto: { yo: 'había sacado', tú: 'habías sacado', 'él/ella': 'había sacado', nosotros: 'habíamos sacado', vosotros: 'habíais sacado', 'ellos/ellas': 'habían sacado' },
      futuro_simple: { yo: 'sacaré', tú: 'sacarás', 'él/ella': 'sacará', nosotros: 'sacaremos', vosotros: 'sacaréis', 'ellos/ellas': 'sacarán' },
      futuro_perfecto: { yo: 'habré sacado', tú: 'habrás sacado', 'él/ella': 'habrá sacado', nosotros: 'habremos sacado', vosotros: 'habréis sacado', 'ellos/ellas': 'habrán sacado' },
      condicional_simple: { yo: 'sacaría', tú: 'sacarías', 'él/ella': 'sacaría', nosotros: 'sacaríamos', vosotros: 'sacaríais', 'ellos/ellas': 'sacarían' },
      condicional_perfecto: { yo: 'habría sacado', tú: 'habrías sacado', 'él/ella': 'habría sacado', nosotros: 'habríamos sacado', vosotros: 'habríais sacado', 'ellos/ellas': 'habrían sacado' },
      subjuntivo_presente: { yo: 'saque', tú: 'saques', 'él/ella': 'saque', nosotros: 'saquemos', vosotros: 'saquéis', 'ellos/ellas': 'saquen' },
      subjuntivo_imperfecto: { yo: 'sacara', tú: 'sacaras', 'él/ella': 'sacara', nosotros: 'sacáramos', vosotros: 'sacarais', 'ellos/ellas': 'sacaran' },
      subjuntivo_perfecto: { yo: 'haya sacado', tú: 'hayas sacado', 'él/ella': 'haya sacado', nosotros: 'hayamos sacado', vosotros: 'hayáis sacado', 'ellos/ellas': 'hayan sacado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera sacado', tú: 'hubieras sacado', 'él/ella': 'hubiera sacado', nosotros: 'hubiéramos sacado', vosotros: 'hubierais sacado', 'ellos/ellas': 'hubieran sacado' },
      imperativo_afirmativo: { tú: 'saca', usted: 'saque', nosotros: 'saquemos', vosotros: 'sacad', ustedes: 'saquen' },
      imperativo_negativo: { tú: 'no saques', usted: 'no saque', nosotros: 'no saquemos', vosotros: 'no saquéis', ustedes: 'no saquen' },
    },
  },

  // ============================================================
  // APRENDER (regular -er)
  // ============================================================
  {
    infinitive: 'aprender',
    translation: { en: 'to learn', es: 'aprender', fr: 'apprendre', de: 'lernen' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'aprendo', tú: 'aprendes', 'él/ella': 'aprende', nosotros: 'aprendemos', vosotros: 'aprendéis', 'ellos/ellas': 'aprenden' },
      presente_continuo: { yo: 'estoy aprendiendo', tú: 'estás aprendiendo', 'él/ella': 'está aprendiendo', nosotros: 'estamos aprendiendo', vosotros: 'estáis aprendiendo', 'ellos/ellas': 'están aprendiendo' },
      preterito_indefinido: { yo: 'aprendí', tú: 'aprendiste', 'él/ella': 'aprendió', nosotros: 'aprendimos', vosotros: 'aprendisteis', 'ellos/ellas': 'aprendieron' },
      preterito_imperfecto: { yo: 'aprendía', tú: 'aprendías', 'él/ella': 'aprendía', nosotros: 'aprendíamos', vosotros: 'aprendíais', 'ellos/ellas': 'aprendían' },
      preterito_perfecto: { yo: 'he aprendido', tú: 'has aprendido', 'él/ella': 'ha aprendido', nosotros: 'hemos aprendido', vosotros: 'habéis aprendido', 'ellos/ellas': 'han aprendido' },
      preterito_pluscuamperfecto: { yo: 'había aprendido', tú: 'habías aprendido', 'él/ella': 'había aprendido', nosotros: 'habíamos aprendido', vosotros: 'habíais aprendido', 'ellos/ellas': 'habían aprendido' },
      futuro_simple: { yo: 'aprenderé', tú: 'aprenderás', 'él/ella': 'aprenderá', nosotros: 'aprenderemos', vosotros: 'aprenderéis', 'ellos/ellas': 'aprenderán' },
      futuro_perfecto: { yo: 'habré aprendido', tú: 'habrás aprendido', 'él/ella': 'habrá aprendido', nosotros: 'habremos aprendido', vosotros: 'habréis aprendido', 'ellos/ellas': 'habrán aprendido' },
      condicional_simple: { yo: 'aprendería', tú: 'aprenderías', 'él/ella': 'aprendería', nosotros: 'aprenderíamos', vosotros: 'aprenderíais', 'ellos/ellas': 'aprenderían' },
      condicional_perfecto: { yo: 'habría aprendido', tú: 'habrías aprendido', 'él/ella': 'habría aprendido', nosotros: 'habríamos aprendido', vosotros: 'habríais aprendido', 'ellos/ellas': 'habrían aprendido' },
      subjuntivo_presente: { yo: 'aprenda', tú: 'aprendas', 'él/ella': 'aprenda', nosotros: 'aprendamos', vosotros: 'aprendáis', 'ellos/ellas': 'aprendan' },
      subjuntivo_imperfecto: { yo: 'aprendiera', tú: 'aprendieras', 'él/ella': 'aprendiera', nosotros: 'aprendiéramos', vosotros: 'aprendierais', 'ellos/ellas': 'aprendieran' },
      subjuntivo_perfecto: { yo: 'haya aprendido', tú: 'hayas aprendido', 'él/ella': 'haya aprendido', nosotros: 'hayamos aprendido', vosotros: 'hayáis aprendido', 'ellos/ellas': 'hayan aprendido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera aprendido', tú: 'hubieras aprendido', 'él/ella': 'hubiera aprendido', nosotros: 'hubiéramos aprendido', vosotros: 'hubierais aprendido', 'ellos/ellas': 'hubieran aprendido' },
      imperativo_afirmativo: { tú: 'aprende', usted: 'aprenda', nosotros: 'aprendamos', vosotros: 'aprended', ustedes: 'aprendan' },
      imperativo_negativo: { tú: 'no aprendas', usted: 'no aprenda', nosotros: 'no aprendamos', vosotros: 'no aprendáis', ustedes: 'no aprendan' },
    },
  },

  // ============================================================
  // CAMBIAR (regular -ar)
  // ============================================================
  {
    infinitive: 'cambiar',
    translation: { en: 'to change', es: 'cambiar', fr: 'changer', de: 'ändern/wechseln' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'cambio', tú: 'cambias', 'él/ella': 'cambia', nosotros: 'cambiamos', vosotros: 'cambiáis', 'ellos/ellas': 'cambian' },
      presente_continuo: { yo: 'estoy cambiando', tú: 'estás cambiando', 'él/ella': 'está cambiando', nosotros: 'estamos cambiando', vosotros: 'estáis cambiando', 'ellos/ellas': 'están cambiando' },
      preterito_indefinido: { yo: 'cambié', tú: 'cambiaste', 'él/ella': 'cambió', nosotros: 'cambiamos', vosotros: 'cambiasteis', 'ellos/ellas': 'cambiaron' },
      preterito_imperfecto: { yo: 'cambiaba', tú: 'cambiabas', 'él/ella': 'cambiaba', nosotros: 'cambiábamos', vosotros: 'cambiabais', 'ellos/ellas': 'cambiaban' },
      preterito_perfecto: { yo: 'he cambiado', tú: 'has cambiado', 'él/ella': 'ha cambiado', nosotros: 'hemos cambiado', vosotros: 'habéis cambiado', 'ellos/ellas': 'han cambiado' },
      preterito_pluscuamperfecto: { yo: 'había cambiado', tú: 'habías cambiado', 'él/ella': 'había cambiado', nosotros: 'habíamos cambiado', vosotros: 'habíais cambiado', 'ellos/ellas': 'habían cambiado' },
      futuro_simple: { yo: 'cambiaré', tú: 'cambiarás', 'él/ella': 'cambiará', nosotros: 'cambiaremos', vosotros: 'cambiaréis', 'ellos/ellas': 'cambiarán' },
      futuro_perfecto: { yo: 'habré cambiado', tú: 'habrás cambiado', 'él/ella': 'habrá cambiado', nosotros: 'habremos cambiado', vosotros: 'habréis cambiado', 'ellos/ellas': 'habrán cambiado' },
      condicional_simple: { yo: 'cambiaría', tú: 'cambiarías', 'él/ella': 'cambiaría', nosotros: 'cambiaríamos', vosotros: 'cambiaríais', 'ellos/ellas': 'cambiarían' },
      condicional_perfecto: { yo: 'habría cambiado', tú: 'habrías cambiado', 'él/ella': 'habría cambiado', nosotros: 'habríamos cambiado', vosotros: 'habríais cambiado', 'ellos/ellas': 'habrían cambiado' },
      subjuntivo_presente: { yo: 'cambie', tú: 'cambies', 'él/ella': 'cambie', nosotros: 'cambiemos', vosotros: 'cambiéis', 'ellos/ellas': 'cambien' },
      subjuntivo_imperfecto: { yo: 'cambiara', tú: 'cambiaras', 'él/ella': 'cambiara', nosotros: 'cambiáramos', vosotros: 'cambiarais', 'ellos/ellas': 'cambiaran' },
      subjuntivo_perfecto: { yo: 'haya cambiado', tú: 'hayas cambiado', 'él/ella': 'haya cambiado', nosotros: 'hayamos cambiado', vosotros: 'hayáis cambiado', 'ellos/ellas': 'hayan cambiado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera cambiado', tú: 'hubieras cambiado', 'él/ella': 'hubiera cambiado', nosotros: 'hubiéramos cambiado', vosotros: 'hubierais cambiado', 'ellos/ellas': 'hubieran cambiado' },
      imperativo_afirmativo: { tú: 'cambia', usted: 'cambie', nosotros: 'cambiemos', vosotros: 'cambiad', ustedes: 'cambien' },
      imperativo_negativo: { tú: 'no cambies', usted: 'no cambie', nosotros: 'no cambiemos', vosotros: 'no cambiéis', ustedes: 'no cambien' },
    },
  },

  // ============================================================
  // INTENTAR (regular -ar)
  // ============================================================
  {
    infinitive: 'intentar',
    translation: { en: 'to try', es: 'intentar', fr: 'essayer', de: 'versuchen' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'intento', tú: 'intentas', 'él/ella': 'intenta', nosotros: 'intentamos', vosotros: 'intentáis', 'ellos/ellas': 'intentan' },
      presente_continuo: { yo: 'estoy intentando', tú: 'estás intentando', 'él/ella': 'está intentando', nosotros: 'estamos intentando', vosotros: 'estáis intentando', 'ellos/ellas': 'están intentando' },
      preterito_indefinido: { yo: 'intenté', tú: 'intentaste', 'él/ella': 'intentó', nosotros: 'intentamos', vosotros: 'intentasteis', 'ellos/ellas': 'intentaron' },
      preterito_imperfecto: { yo: 'intentaba', tú: 'intentabas', 'él/ella': 'intentaba', nosotros: 'intentábamos', vosotros: 'intentabais', 'ellos/ellas': 'intentaban' },
      preterito_perfecto: { yo: 'he intentado', tú: 'has intentado', 'él/ella': 'ha intentado', nosotros: 'hemos intentado', vosotros: 'habéis intentado', 'ellos/ellas': 'han intentado' },
      preterito_pluscuamperfecto: { yo: 'había intentado', tú: 'habías intentado', 'él/ella': 'había intentado', nosotros: 'habíamos intentado', vosotros: 'habíais intentado', 'ellos/ellas': 'habían intentado' },
      futuro_simple: { yo: 'intentaré', tú: 'intentarás', 'él/ella': 'intentará', nosotros: 'intentaremos', vosotros: 'intentaréis', 'ellos/ellas': 'intentarán' },
      futuro_perfecto: { yo: 'habré intentado', tú: 'habrás intentado', 'él/ella': 'habrá intentado', nosotros: 'habremos intentado', vosotros: 'habréis intentado', 'ellos/ellas': 'habrán intentado' },
      condicional_simple: { yo: 'intentaría', tú: 'intentarías', 'él/ella': 'intentaría', nosotros: 'intentaríamos', vosotros: 'intentaríais', 'ellos/ellas': 'intentarían' },
      condicional_perfecto: { yo: 'habría intentado', tú: 'habrías intentado', 'él/ella': 'habría intentado', nosotros: 'habríamos intentado', vosotros: 'habríais intentado', 'ellos/ellas': 'habrían intentado' },
      subjuntivo_presente: { yo: 'intente', tú: 'intentes', 'él/ella': 'intente', nosotros: 'intentemos', vosotros: 'intentéis', 'ellos/ellas': 'intenten' },
      subjuntivo_imperfecto: { yo: 'intentara', tú: 'intentaras', 'él/ella': 'intentara', nosotros: 'intentáramos', vosotros: 'intentarais', 'ellos/ellas': 'intentaran' },
      subjuntivo_perfecto: { yo: 'haya intentado', tú: 'hayas intentado', 'él/ella': 'haya intentado', nosotros: 'hayamos intentado', vosotros: 'hayáis intentado', 'ellos/ellas': 'hayan intentado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera intentado', tú: 'hubieras intentado', 'él/ella': 'hubiera intentado', nosotros: 'hubiéramos intentado', vosotros: 'hubierais intentado', 'ellos/ellas': 'hubieran intentado' },
      imperativo_afirmativo: { tú: 'intenta', usted: 'intente', nosotros: 'intentemos', vosotros: 'intentad', ustedes: 'intenten' },
      imperativo_negativo: { tú: 'no intentes', usted: 'no intente', nosotros: 'no intentemos', vosotros: 'no intentéis', ustedes: 'no intenten' },
    },
  },

  // ============================================================
  // CUMPLIR (regular -ir)
  // ============================================================
  {
    infinitive: 'cumplir',
    translation: { en: 'to fulfill', es: 'cumplir', fr: 'accomplir/remplir', de: 'erfüllen' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'cumplo', tú: 'cumples', 'él/ella': 'cumple', nosotros: 'cumplimos', vosotros: 'cumplís', 'ellos/ellas': 'cumplen' },
      presente_continuo: { yo: 'estoy cumpliendo', tú: 'estás cumpliendo', 'él/ella': 'está cumpliendo', nosotros: 'estamos cumpliendo', vosotros: 'estáis cumpliendo', 'ellos/ellas': 'están cumpliendo' },
      preterito_indefinido: { yo: 'cumplí', tú: 'cumpliste', 'él/ella': 'cumplió', nosotros: 'cumplimos', vosotros: 'cumplisteis', 'ellos/ellas': 'cumplieron' },
      preterito_imperfecto: { yo: 'cumplía', tú: 'cumplías', 'él/ella': 'cumplía', nosotros: 'cumplíamos', vosotros: 'cumplíais', 'ellos/ellas': 'cumplían' },
      preterito_perfecto: { yo: 'he cumplido', tú: 'has cumplido', 'él/ella': 'ha cumplido', nosotros: 'hemos cumplido', vosotros: 'habéis cumplido', 'ellos/ellas': 'han cumplido' },
      preterito_pluscuamperfecto: { yo: 'había cumplido', tú: 'habías cumplido', 'él/ella': 'había cumplido', nosotros: 'habíamos cumplido', vosotros: 'habíais cumplido', 'ellos/ellas': 'habían cumplido' },
      futuro_simple: { yo: 'cumpliré', tú: 'cumplirás', 'él/ella': 'cumplirá', nosotros: 'cumpliremos', vosotros: 'cumpliréis', 'ellos/ellas': 'cumplirán' },
      futuro_perfecto: { yo: 'habré cumplido', tú: 'habrás cumplido', 'él/ella': 'habrá cumplido', nosotros: 'habremos cumplido', vosotros: 'habréis cumplido', 'ellos/ellas': 'habrán cumplido' },
      condicional_simple: { yo: 'cumpliría', tú: 'cumplirías', 'él/ella': 'cumpliría', nosotros: 'cumpliríamos', vosotros: 'cumpliríais', 'ellos/ellas': 'cumplirían' },
      condicional_perfecto: { yo: 'habría cumplido', tú: 'habrías cumplido', 'él/ella': 'habría cumplido', nosotros: 'habríamos cumplido', vosotros: 'habríais cumplido', 'ellos/ellas': 'habrían cumplido' },
      subjuntivo_presente: { yo: 'cumpla', tú: 'cumplas', 'él/ella': 'cumpla', nosotros: 'cumplamos', vosotros: 'cumpláis', 'ellos/ellas': 'cumplan' },
      subjuntivo_imperfecto: { yo: 'cumpliera', tú: 'cumplieras', 'él/ella': 'cumpliera', nosotros: 'cumpliéramos', vosotros: 'cumplierais', 'ellos/ellas': 'cumplieran' },
      subjuntivo_perfecto: { yo: 'haya cumplido', tú: 'hayas cumplido', 'él/ella': 'haya cumplido', nosotros: 'hayamos cumplido', vosotros: 'hayáis cumplido', 'ellos/ellas': 'hayan cumplido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera cumplido', tú: 'hubieras cumplido', 'él/ella': 'hubiera cumplido', nosotros: 'hubiéramos cumplido', vosotros: 'hubierais cumplido', 'ellos/ellas': 'hubieran cumplido' },
      imperativo_afirmativo: { tú: 'cumple', usted: 'cumpla', nosotros: 'cumplamos', vosotros: 'cumplid', ustedes: 'cumplan' },
      imperativo_negativo: { tú: 'no cumplas', usted: 'no cumpla', nosotros: 'no cumplamos', vosotros: 'no cumpláis', ustedes: 'no cumplan' },
    },
  },

  // ============================================================
  // CREAR (regular -ar)
  // ============================================================
  {
    infinitive: 'crear',
    translation: { en: 'to create', es: 'crear', fr: 'créer', de: 'erschaffen/erstellen' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'creo', tú: 'creas', 'él/ella': 'crea', nosotros: 'creamos', vosotros: 'creáis', 'ellos/ellas': 'crean' },
      presente_continuo: { yo: 'estoy creando', tú: 'estás creando', 'él/ella': 'está creando', nosotros: 'estamos creando', vosotros: 'estáis creando', 'ellos/ellas': 'están creando' },
      preterito_indefinido: { yo: 'creé', tú: 'creaste', 'él/ella': 'creó', nosotros: 'creamos', vosotros: 'creasteis', 'ellos/ellas': 'crearon' },
      preterito_imperfecto: { yo: 'creaba', tú: 'creabas', 'él/ella': 'creaba', nosotros: 'creábamos', vosotros: 'creabais', 'ellos/ellas': 'creaban' },
      preterito_perfecto: { yo: 'he creado', tú: 'has creado', 'él/ella': 'ha creado', nosotros: 'hemos creado', vosotros: 'habéis creado', 'ellos/ellas': 'han creado' },
      preterito_pluscuamperfecto: { yo: 'había creado', tú: 'habías creado', 'él/ella': 'había creado', nosotros: 'habíamos creado', vosotros: 'habíais creado', 'ellos/ellas': 'habían creado' },
      futuro_simple: { yo: 'crearé', tú: 'crearás', 'él/ella': 'creará', nosotros: 'crearemos', vosotros: 'crearéis', 'ellos/ellas': 'crearán' },
      futuro_perfecto: { yo: 'habré creado', tú: 'habrás creado', 'él/ella': 'habrá creado', nosotros: 'habremos creado', vosotros: 'habréis creado', 'ellos/ellas': 'habrán creado' },
      condicional_simple: { yo: 'crearía', tú: 'crearías', 'él/ella': 'crearía', nosotros: 'crearíamos', vosotros: 'crearíais', 'ellos/ellas': 'crearían' },
      condicional_perfecto: { yo: 'habría creado', tú: 'habrías creado', 'él/ella': 'habría creado', nosotros: 'habríamos creado', vosotros: 'habríais creado', 'ellos/ellas': 'habrían creado' },
      subjuntivo_presente: { yo: 'cree', tú: 'crees', 'él/ella': 'cree', nosotros: 'creemos', vosotros: 'creéis', 'ellos/ellas': 'creen' },
      subjuntivo_imperfecto: { yo: 'creara', tú: 'crearas', 'él/ella': 'creara', nosotros: 'creáramos', vosotros: 'crearais', 'ellos/ellas': 'crearan' },
      subjuntivo_perfecto: { yo: 'haya creado', tú: 'hayas creado', 'él/ella': 'haya creado', nosotros: 'hayamos creado', vosotros: 'hayáis creado', 'ellos/ellas': 'hayan creado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera creado', tú: 'hubieras creado', 'él/ella': 'hubiera creado', nosotros: 'hubiéramos creado', vosotros: 'hubierais creado', 'ellos/ellas': 'hubieran creado' },
      imperativo_afirmativo: { tú: 'crea', usted: 'cree', nosotros: 'creemos', vosotros: 'cread', ustedes: 'creen' },
      imperativo_negativo: { tú: 'no crees', usted: 'no cree', nosotros: 'no creemos', vosotros: 'no creéis', ustedes: 'no creen' },
    },
  },
];
