import { Verb } from '../../types';
import { spanishVerbs41to50 } from './spanish-41-50';
import { spanishVerbs51to60 } from './spanish-51-60';
import { spanishVerbs61to70 } from './spanish-61-70';
import { spanishVerbs71to80 } from './spanish-71-80';
import { spanishVerbs81to90 } from './spanish-81-90';
import { spanishVerbs91to100 } from './spanish-91-100';

const spanishVerbsBase: Verb[] = [
  // ============================================================
  // HABLAR (regular -ar)
  // ============================================================
  {
    infinitive: 'hablar',
    translation: { en: 'to speak', es: 'hablar', fr: 'parler', de: 'sprechen' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'hablo', tú: 'hablas', 'él/ella': 'habla', nosotros: 'hablamos', vosotros: 'habláis', 'ellos/ellas': 'hablan' },
      presente_continuo: { yo: 'estoy hablando', tú: 'estás hablando', 'él/ella': 'está hablando', nosotros: 'estamos hablando', vosotros: 'estáis hablando', 'ellos/ellas': 'están hablando' },
      preterito_indefinido: { yo: 'hablé', tú: 'hablaste', 'él/ella': 'habló', nosotros: 'hablamos', vosotros: 'hablasteis', 'ellos/ellas': 'hablaron' },
      preterito_imperfecto: { yo: 'hablaba', tú: 'hablabas', 'él/ella': 'hablaba', nosotros: 'hablábamos', vosotros: 'hablabais', 'ellos/ellas': 'hablaban' },
      preterito_perfecto: { yo: 'he hablado', tú: 'has hablado', 'él/ella': 'ha hablado', nosotros: 'hemos hablado', vosotros: 'habéis hablado', 'ellos/ellas': 'han hablado' },
      preterito_pluscuamperfecto: { yo: 'había hablado', tú: 'habías hablado', 'él/ella': 'había hablado', nosotros: 'habíamos hablado', vosotros: 'habíais hablado', 'ellos/ellas': 'habían hablado' },
      futuro_simple: { yo: 'hablaré', tú: 'hablarás', 'él/ella': 'hablará', nosotros: 'hablaremos', vosotros: 'hablaréis', 'ellos/ellas': 'hablarán' },
      futuro_perfecto: { yo: 'habré hablado', tú: 'habrás hablado', 'él/ella': 'habrá hablado', nosotros: 'habremos hablado', vosotros: 'habréis hablado', 'ellos/ellas': 'habrán hablado' },
      condicional_simple: { yo: 'hablaría', tú: 'hablarías', 'él/ella': 'hablaría', nosotros: 'hablaríamos', vosotros: 'hablaríais', 'ellos/ellas': 'hablarían' },
      condicional_perfecto: { yo: 'habría hablado', tú: 'habrías hablado', 'él/ella': 'habría hablado', nosotros: 'habríamos hablado', vosotros: 'habríais hablado', 'ellos/ellas': 'habrían hablado' },
      subjuntivo_presente: { yo: 'hable', tú: 'hables', 'él/ella': 'hable', nosotros: 'hablemos', vosotros: 'habléis', 'ellos/ellas': 'hablen' },
      subjuntivo_imperfecto: { yo: 'hablara', tú: 'hablaras', 'él/ella': 'hablara', nosotros: 'habláramos', vosotros: 'hablarais', 'ellos/ellas': 'hablaran' },
      subjuntivo_perfecto: { yo: 'haya hablado', tú: 'hayas hablado', 'él/ella': 'haya hablado', nosotros: 'hayamos hablado', vosotros: 'hayáis hablado', 'ellos/ellas': 'hayan hablado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera hablado', tú: 'hubieras hablado', 'él/ella': 'hubiera hablado', nosotros: 'hubiéramos hablado', vosotros: 'hubierais hablado', 'ellos/ellas': 'hubieran hablado' },
      imperativo_afirmativo: { tú: 'habla', usted: 'hable', nosotros: 'hablemos', vosotros: 'hablad', ustedes: 'hablen' },
      imperativo_negativo: { tú: 'no hables', usted: 'no hable', nosotros: 'no hablemos', vosotros: 'no habléis', ustedes: 'no hablen' },
    },
  },

  // ============================================================
  // COMER (regular -er)
  // ============================================================
  {
    infinitive: 'comer',
    translation: { en: 'to eat', es: 'comer', fr: 'manger', de: 'essen' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'como', tú: 'comes', 'él/ella': 'come', nosotros: 'comemos', vosotros: 'coméis', 'ellos/ellas': 'comen' },
      presente_continuo: { yo: 'estoy comiendo', tú: 'estás comiendo', 'él/ella': 'está comiendo', nosotros: 'estamos comiendo', vosotros: 'estáis comiendo', 'ellos/ellas': 'están comiendo' },
      preterito_indefinido: { yo: 'comí', tú: 'comiste', 'él/ella': 'comió', nosotros: 'comimos', vosotros: 'comisteis', 'ellos/ellas': 'comieron' },
      preterito_imperfecto: { yo: 'comía', tú: 'comías', 'él/ella': 'comía', nosotros: 'comíamos', vosotros: 'comíais', 'ellos/ellas': 'comían' },
      preterito_perfecto: { yo: 'he comido', tú: 'has comido', 'él/ella': 'ha comido', nosotros: 'hemos comido', vosotros: 'habéis comido', 'ellos/ellas': 'han comido' },
      preterito_pluscuamperfecto: { yo: 'había comido', tú: 'habías comido', 'él/ella': 'había comido', nosotros: 'habíamos comido', vosotros: 'habíais comido', 'ellos/ellas': 'habían comido' },
      futuro_simple: { yo: 'comeré', tú: 'comerás', 'él/ella': 'comerá', nosotros: 'comeremos', vosotros: 'comeréis', 'ellos/ellas': 'comerán' },
      futuro_perfecto: { yo: 'habré comido', tú: 'habrás comido', 'él/ella': 'habrá comido', nosotros: 'habremos comido', vosotros: 'habréis comido', 'ellos/ellas': 'habrán comido' },
      condicional_simple: { yo: 'comería', tú: 'comerías', 'él/ella': 'comería', nosotros: 'comeríamos', vosotros: 'comeríais', 'ellos/ellas': 'comerían' },
      condicional_perfecto: { yo: 'habría comido', tú: 'habrías comido', 'él/ella': 'habría comido', nosotros: 'habríamos comido', vosotros: 'habríais comido', 'ellos/ellas': 'habrían comido' },
      subjuntivo_presente: { yo: 'coma', tú: 'comas', 'él/ella': 'coma', nosotros: 'comamos', vosotros: 'comáis', 'ellos/ellas': 'coman' },
      subjuntivo_imperfecto: { yo: 'comiera', tú: 'comieras', 'él/ella': 'comiera', nosotros: 'comiéramos', vosotros: 'comierais', 'ellos/ellas': 'comieran' },
      subjuntivo_perfecto: { yo: 'haya comido', tú: 'hayas comido', 'él/ella': 'haya comido', nosotros: 'hayamos comido', vosotros: 'hayáis comido', 'ellos/ellas': 'hayan comido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera comido', tú: 'hubieras comido', 'él/ella': 'hubiera comido', nosotros: 'hubiéramos comido', vosotros: 'hubierais comido', 'ellos/ellas': 'hubieran comido' },
      imperativo_afirmativo: { tú: 'come', usted: 'coma', nosotros: 'comamos', vosotros: 'comed', ustedes: 'coman' },
      imperativo_negativo: { tú: 'no comas', usted: 'no coma', nosotros: 'no comamos', vosotros: 'no comáis', ustedes: 'no coman' },
    },
  },

  // ============================================================
  // VIVIR (regular -ir)
  // ============================================================
  {
    infinitive: 'vivir',
    translation: { en: 'to live', es: 'vivir', fr: 'vivre', de: 'leben' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'vivo', tú: 'vives', 'él/ella': 'vive', nosotros: 'vivimos', vosotros: 'vivís', 'ellos/ellas': 'viven' },
      presente_continuo: { yo: 'estoy viviendo', tú: 'estás viviendo', 'él/ella': 'está viviendo', nosotros: 'estamos viviendo', vosotros: 'estáis viviendo', 'ellos/ellas': 'están viviendo' },
      preterito_indefinido: { yo: 'viví', tú: 'viviste', 'él/ella': 'vivió', nosotros: 'vivimos', vosotros: 'vivisteis', 'ellos/ellas': 'vivieron' },
      preterito_imperfecto: { yo: 'vivía', tú: 'vivías', 'él/ella': 'vivía', nosotros: 'vivíamos', vosotros: 'vivíais', 'ellos/ellas': 'vivían' },
      preterito_perfecto: { yo: 'he vivido', tú: 'has vivido', 'él/ella': 'ha vivido', nosotros: 'hemos vivido', vosotros: 'habéis vivido', 'ellos/ellas': 'han vivido' },
      preterito_pluscuamperfecto: { yo: 'había vivido', tú: 'habías vivido', 'él/ella': 'había vivido', nosotros: 'habíamos vivido', vosotros: 'habíais vivido', 'ellos/ellas': 'habían vivido' },
      futuro_simple: { yo: 'viviré', tú: 'vivirás', 'él/ella': 'vivirá', nosotros: 'viviremos', vosotros: 'viviréis', 'ellos/ellas': 'vivirán' },
      futuro_perfecto: { yo: 'habré vivido', tú: 'habrás vivido', 'él/ella': 'habrá vivido', nosotros: 'habremos vivido', vosotros: 'habréis vivido', 'ellos/ellas': 'habrán vivido' },
      condicional_simple: { yo: 'viviría', tú: 'vivirías', 'él/ella': 'viviría', nosotros: 'viviríamos', vosotros: 'viviríais', 'ellos/ellas': 'vivirían' },
      condicional_perfecto: { yo: 'habría vivido', tú: 'habrías vivido', 'él/ella': 'habría vivido', nosotros: 'habríamos vivido', vosotros: 'habríais vivido', 'ellos/ellas': 'habrían vivido' },
      subjuntivo_presente: { yo: 'viva', tú: 'vivas', 'él/ella': 'viva', nosotros: 'vivamos', vosotros: 'viváis', 'ellos/ellas': 'vivan' },
      subjuntivo_imperfecto: { yo: 'viviera', tú: 'vivieras', 'él/ella': 'viviera', nosotros: 'viviéramos', vosotros: 'vivierais', 'ellos/ellas': 'vivieran' },
      subjuntivo_perfecto: { yo: 'haya vivido', tú: 'hayas vivido', 'él/ella': 'haya vivido', nosotros: 'hayamos vivido', vosotros: 'hayáis vivido', 'ellos/ellas': 'hayan vivido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera vivido', tú: 'hubieras vivido', 'él/ella': 'hubiera vivido', nosotros: 'hubiéramos vivido', vosotros: 'hubierais vivido', 'ellos/ellas': 'hubieran vivido' },
      imperativo_afirmativo: { tú: 'vive', usted: 'viva', nosotros: 'vivamos', vosotros: 'vivid', ustedes: 'vivan' },
      imperativo_negativo: { tú: 'no vivas', usted: 'no viva', nosotros: 'no vivamos', vosotros: 'no viváis', ustedes: 'no vivan' },
    },
  },

  // ============================================================
  // SER (irregular)
  // ============================================================
  {
    infinitive: 'ser',
    translation: { en: 'to be (permanent)', es: 'ser', fr: 'être', de: 'sein (dauerhaft)' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'soy', tú: 'eres', 'él/ella': 'es', nosotros: 'somos', vosotros: 'sois', 'ellos/ellas': 'son' },
      presente_continuo: { yo: 'estoy siendo', tú: 'estás siendo', 'él/ella': 'está siendo', nosotros: 'estamos siendo', vosotros: 'estáis siendo', 'ellos/ellas': 'están siendo' },
      preterito_indefinido: { yo: 'fui', tú: 'fuiste', 'él/ella': 'fue', nosotros: 'fuimos', vosotros: 'fuisteis', 'ellos/ellas': 'fueron' },
      preterito_imperfecto: { yo: 'era', tú: 'eras', 'él/ella': 'era', nosotros: 'éramos', vosotros: 'erais', 'ellos/ellas': 'eran' },
      preterito_perfecto: { yo: 'he sido', tú: 'has sido', 'él/ella': 'ha sido', nosotros: 'hemos sido', vosotros: 'habéis sido', 'ellos/ellas': 'han sido' },
      preterito_pluscuamperfecto: { yo: 'había sido', tú: 'habías sido', 'él/ella': 'había sido', nosotros: 'habíamos sido', vosotros: 'habíais sido', 'ellos/ellas': 'habían sido' },
      futuro_simple: { yo: 'seré', tú: 'serás', 'él/ella': 'será', nosotros: 'seremos', vosotros: 'seréis', 'ellos/ellas': 'serán' },
      futuro_perfecto: { yo: 'habré sido', tú: 'habrás sido', 'él/ella': 'habrá sido', nosotros: 'habremos sido', vosotros: 'habréis sido', 'ellos/ellas': 'habrán sido' },
      condicional_simple: { yo: 'sería', tú: 'serías', 'él/ella': 'sería', nosotros: 'seríamos', vosotros: 'seríais', 'ellos/ellas': 'serían' },
      condicional_perfecto: { yo: 'habría sido', tú: 'habrías sido', 'él/ella': 'habría sido', nosotros: 'habríamos sido', vosotros: 'habríais sido', 'ellos/ellas': 'habrían sido' },
      subjuntivo_presente: { yo: 'sea', tú: 'seas', 'él/ella': 'sea', nosotros: 'seamos', vosotros: 'seáis', 'ellos/ellas': 'sean' },
      subjuntivo_imperfecto: { yo: 'fuera', tú: 'fueras', 'él/ella': 'fuera', nosotros: 'fuéramos', vosotros: 'fuerais', 'ellos/ellas': 'fueran' },
      subjuntivo_perfecto: { yo: 'haya sido', tú: 'hayas sido', 'él/ella': 'haya sido', nosotros: 'hayamos sido', vosotros: 'hayáis sido', 'ellos/ellas': 'hayan sido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera sido', tú: 'hubieras sido', 'él/ella': 'hubiera sido', nosotros: 'hubiéramos sido', vosotros: 'hubierais sido', 'ellos/ellas': 'hubieran sido' },
      imperativo_afirmativo: { tú: 'sé', usted: 'sea', nosotros: 'seamos', vosotros: 'sed', ustedes: 'sean' },
      imperativo_negativo: { tú: 'no seas', usted: 'no sea', nosotros: 'no seamos', vosotros: 'no seáis', ustedes: 'no sean' },
    },
  },

  // ============================================================
  // ESTAR (irregular)
  // ============================================================
  {
    infinitive: 'estar',
    translation: { en: 'to be (temporary)', es: 'estar', fr: 'être', de: 'sein (voruebergehend)' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'estoy', tú: 'estás', 'él/ella': 'está', nosotros: 'estamos', vosotros: 'estáis', 'ellos/ellas': 'están' },
      presente_continuo: { yo: 'estoy estando', tú: 'estás estando', 'él/ella': 'está estando', nosotros: 'estamos estando', vosotros: 'estáis estando', 'ellos/ellas': 'están estando' },
      preterito_indefinido: { yo: 'estuve', tú: 'estuviste', 'él/ella': 'estuvo', nosotros: 'estuvimos', vosotros: 'estuvisteis', 'ellos/ellas': 'estuvieron' },
      preterito_imperfecto: { yo: 'estaba', tú: 'estabas', 'él/ella': 'estaba', nosotros: 'estábamos', vosotros: 'estabais', 'ellos/ellas': 'estaban' },
      preterito_perfecto: { yo: 'he estado', tú: 'has estado', 'él/ella': 'ha estado', nosotros: 'hemos estado', vosotros: 'habéis estado', 'ellos/ellas': 'han estado' },
      preterito_pluscuamperfecto: { yo: 'había estado', tú: 'habías estado', 'él/ella': 'había estado', nosotros: 'habíamos estado', vosotros: 'habíais estado', 'ellos/ellas': 'habían estado' },
      futuro_simple: { yo: 'estaré', tú: 'estarás', 'él/ella': 'estará', nosotros: 'estaremos', vosotros: 'estaréis', 'ellos/ellas': 'estarán' },
      futuro_perfecto: { yo: 'habré estado', tú: 'habrás estado', 'él/ella': 'habrá estado', nosotros: 'habremos estado', vosotros: 'habréis estado', 'ellos/ellas': 'habrán estado' },
      condicional_simple: { yo: 'estaría', tú: 'estarías', 'él/ella': 'estaría', nosotros: 'estaríamos', vosotros: 'estaríais', 'ellos/ellas': 'estarían' },
      condicional_perfecto: { yo: 'habría estado', tú: 'habrías estado', 'él/ella': 'habría estado', nosotros: 'habríamos estado', vosotros: 'habríais estado', 'ellos/ellas': 'habrían estado' },
      subjuntivo_presente: { yo: 'esté', tú: 'estés', 'él/ella': 'esté', nosotros: 'estemos', vosotros: 'estéis', 'ellos/ellas': 'estén' },
      subjuntivo_imperfecto: { yo: 'estuviera', tú: 'estuvieras', 'él/ella': 'estuviera', nosotros: 'estuviéramos', vosotros: 'estuvierais', 'ellos/ellas': 'estuvieran' },
      subjuntivo_perfecto: { yo: 'haya estado', tú: 'hayas estado', 'él/ella': 'haya estado', nosotros: 'hayamos estado', vosotros: 'hayáis estado', 'ellos/ellas': 'hayan estado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera estado', tú: 'hubieras estado', 'él/ella': 'hubiera estado', nosotros: 'hubiéramos estado', vosotros: 'hubierais estado', 'ellos/ellas': 'hubieran estado' },
      imperativo_afirmativo: { tú: 'está', usted: 'esté', nosotros: 'estemos', vosotros: 'estad', ustedes: 'estén' },
      imperativo_negativo: { tú: 'no estés', usted: 'no esté', nosotros: 'no estemos', vosotros: 'no estéis', ustedes: 'no estén' },
    },
  },

  // ============================================================
  // TENER (irregular)
  // ============================================================
  {
    infinitive: 'tener',
    translation: { en: 'to have', es: 'tener', fr: 'avoir', de: 'haben' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'tengo', tú: 'tienes', 'él/ella': 'tiene', nosotros: 'tenemos', vosotros: 'tenéis', 'ellos/ellas': 'tienen' },
      presente_continuo: { yo: 'estoy teniendo', tú: 'estás teniendo', 'él/ella': 'está teniendo', nosotros: 'estamos teniendo', vosotros: 'estáis teniendo', 'ellos/ellas': 'están teniendo' },
      preterito_indefinido: { yo: 'tuve', tú: 'tuviste', 'él/ella': 'tuvo', nosotros: 'tuvimos', vosotros: 'tuvisteis', 'ellos/ellas': 'tuvieron' },
      preterito_imperfecto: { yo: 'tenía', tú: 'tenías', 'él/ella': 'tenía', nosotros: 'teníamos', vosotros: 'teníais', 'ellos/ellas': 'tenían' },
      preterito_perfecto: { yo: 'he tenido', tú: 'has tenido', 'él/ella': 'ha tenido', nosotros: 'hemos tenido', vosotros: 'habéis tenido', 'ellos/ellas': 'han tenido' },
      preterito_pluscuamperfecto: { yo: 'había tenido', tú: 'habías tenido', 'él/ella': 'había tenido', nosotros: 'habíamos tenido', vosotros: 'habíais tenido', 'ellos/ellas': 'habían tenido' },
      futuro_simple: { yo: 'tendré', tú: 'tendrás', 'él/ella': 'tendrá', nosotros: 'tendremos', vosotros: 'tendréis', 'ellos/ellas': 'tendrán' },
      futuro_perfecto: { yo: 'habré tenido', tú: 'habrás tenido', 'él/ella': 'habrá tenido', nosotros: 'habremos tenido', vosotros: 'habréis tenido', 'ellos/ellas': 'habrán tenido' },
      condicional_simple: { yo: 'tendría', tú: 'tendrías', 'él/ella': 'tendría', nosotros: 'tendríamos', vosotros: 'tendríais', 'ellos/ellas': 'tendrían' },
      condicional_perfecto: { yo: 'habría tenido', tú: 'habrías tenido', 'él/ella': 'habría tenido', nosotros: 'habríamos tenido', vosotros: 'habríais tenido', 'ellos/ellas': 'habrían tenido' },
      subjuntivo_presente: { yo: 'tenga', tú: 'tengas', 'él/ella': 'tenga', nosotros: 'tengamos', vosotros: 'tengáis', 'ellos/ellas': 'tengan' },
      subjuntivo_imperfecto: { yo: 'tuviera', tú: 'tuvieras', 'él/ella': 'tuviera', nosotros: 'tuviéramos', vosotros: 'tuvierais', 'ellos/ellas': 'tuvieran' },
      subjuntivo_perfecto: { yo: 'haya tenido', tú: 'hayas tenido', 'él/ella': 'haya tenido', nosotros: 'hayamos tenido', vosotros: 'hayáis tenido', 'ellos/ellas': 'hayan tenido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera tenido', tú: 'hubieras tenido', 'él/ella': 'hubiera tenido', nosotros: 'hubiéramos tenido', vosotros: 'hubierais tenido', 'ellos/ellas': 'hubieran tenido' },
      imperativo_afirmativo: { tú: 'ten', usted: 'tenga', nosotros: 'tengamos', vosotros: 'tened', ustedes: 'tengan' },
      imperativo_negativo: { tú: 'no tengas', usted: 'no tenga', nosotros: 'no tengamos', vosotros: 'no tengáis', ustedes: 'no tengan' },
    },
  },

  // ============================================================
  // IR (irregular)
  // ============================================================
  {
    infinitive: 'ir',
    translation: { en: 'to go', es: 'ir', fr: 'aller', de: 'gehen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'voy', tú: 'vas', 'él/ella': 'va', nosotros: 'vamos', vosotros: 'vais', 'ellos/ellas': 'van' },
      presente_continuo: { yo: 'estoy yendo', tú: 'estás yendo', 'él/ella': 'está yendo', nosotros: 'estamos yendo', vosotros: 'estáis yendo', 'ellos/ellas': 'están yendo' },
      preterito_indefinido: { yo: 'fui', tú: 'fuiste', 'él/ella': 'fue', nosotros: 'fuimos', vosotros: 'fuisteis', 'ellos/ellas': 'fueron' },
      preterito_imperfecto: { yo: 'iba', tú: 'ibas', 'él/ella': 'iba', nosotros: 'íbamos', vosotros: 'ibais', 'ellos/ellas': 'iban' },
      preterito_perfecto: { yo: 'he ido', tú: 'has ido', 'él/ella': 'ha ido', nosotros: 'hemos ido', vosotros: 'habéis ido', 'ellos/ellas': 'han ido' },
      preterito_pluscuamperfecto: { yo: 'había ido', tú: 'habías ido', 'él/ella': 'había ido', nosotros: 'habíamos ido', vosotros: 'habíais ido', 'ellos/ellas': 'habían ido' },
      futuro_simple: { yo: 'iré', tú: 'irás', 'él/ella': 'irá', nosotros: 'iremos', vosotros: 'iréis', 'ellos/ellas': 'irán' },
      futuro_perfecto: { yo: 'habré ido', tú: 'habrás ido', 'él/ella': 'habrá ido', nosotros: 'habremos ido', vosotros: 'habréis ido', 'ellos/ellas': 'habrán ido' },
      condicional_simple: { yo: 'iría', tú: 'irías', 'él/ella': 'iría', nosotros: 'iríamos', vosotros: 'iríais', 'ellos/ellas': 'irían' },
      condicional_perfecto: { yo: 'habría ido', tú: 'habrías ido', 'él/ella': 'habría ido', nosotros: 'habríamos ido', vosotros: 'habríais ido', 'ellos/ellas': 'habrían ido' },
      subjuntivo_presente: { yo: 'vaya', tú: 'vayas', 'él/ella': 'vaya', nosotros: 'vayamos', vosotros: 'vayáis', 'ellos/ellas': 'vayan' },
      subjuntivo_imperfecto: { yo: 'fuera', tú: 'fueras', 'él/ella': 'fuera', nosotros: 'fuéramos', vosotros: 'fuerais', 'ellos/ellas': 'fueran' },
      subjuntivo_perfecto: { yo: 'haya ido', tú: 'hayas ido', 'él/ella': 'haya ido', nosotros: 'hayamos ido', vosotros: 'hayáis ido', 'ellos/ellas': 'hayan ido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera ido', tú: 'hubieras ido', 'él/ella': 'hubiera ido', nosotros: 'hubiéramos ido', vosotros: 'hubierais ido', 'ellos/ellas': 'hubieran ido' },
      imperativo_afirmativo: { tú: 've', usted: 'vaya', nosotros: 'vamos', vosotros: 'id', ustedes: 'vayan' },
      imperativo_negativo: { tú: 'no vayas', usted: 'no vaya', nosotros: 'no vayamos', vosotros: 'no vayáis', ustedes: 'no vayan' },
    },
  },

  // ============================================================
  // HACER (irregular, participle: hecho)
  // ============================================================
  {
    infinitive: 'hacer',
    translation: { en: 'to do/make', es: 'hacer', fr: 'faire', de: 'machen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'hago', tú: 'haces', 'él/ella': 'hace', nosotros: 'hacemos', vosotros: 'hacéis', 'ellos/ellas': 'hacen' },
      presente_continuo: { yo: 'estoy haciendo', tú: 'estás haciendo', 'él/ella': 'está haciendo', nosotros: 'estamos haciendo', vosotros: 'estáis haciendo', 'ellos/ellas': 'están haciendo' },
      preterito_indefinido: { yo: 'hice', tú: 'hiciste', 'él/ella': 'hizo', nosotros: 'hicimos', vosotros: 'hicisteis', 'ellos/ellas': 'hicieron' },
      preterito_imperfecto: { yo: 'hacía', tú: 'hacías', 'él/ella': 'hacía', nosotros: 'hacíamos', vosotros: 'hacíais', 'ellos/ellas': 'hacían' },
      preterito_perfecto: { yo: 'he hecho', tú: 'has hecho', 'él/ella': 'ha hecho', nosotros: 'hemos hecho', vosotros: 'habéis hecho', 'ellos/ellas': 'han hecho' },
      preterito_pluscuamperfecto: { yo: 'había hecho', tú: 'habías hecho', 'él/ella': 'había hecho', nosotros: 'habíamos hecho', vosotros: 'habíais hecho', 'ellos/ellas': 'habían hecho' },
      futuro_simple: { yo: 'haré', tú: 'harás', 'él/ella': 'hará', nosotros: 'haremos', vosotros: 'haréis', 'ellos/ellas': 'harán' },
      futuro_perfecto: { yo: 'habré hecho', tú: 'habrás hecho', 'él/ella': 'habrá hecho', nosotros: 'habremos hecho', vosotros: 'habréis hecho', 'ellos/ellas': 'habrán hecho' },
      condicional_simple: { yo: 'haría', tú: 'harías', 'él/ella': 'haría', nosotros: 'haríamos', vosotros: 'haríais', 'ellos/ellas': 'harían' },
      condicional_perfecto: { yo: 'habría hecho', tú: 'habrías hecho', 'él/ella': 'habría hecho', nosotros: 'habríamos hecho', vosotros: 'habríais hecho', 'ellos/ellas': 'habrían hecho' },
      subjuntivo_presente: { yo: 'haga', tú: 'hagas', 'él/ella': 'haga', nosotros: 'hagamos', vosotros: 'hagáis', 'ellos/ellas': 'hagan' },
      subjuntivo_imperfecto: { yo: 'hiciera', tú: 'hicieras', 'él/ella': 'hiciera', nosotros: 'hiciéramos', vosotros: 'hicierais', 'ellos/ellas': 'hicieran' },
      subjuntivo_perfecto: { yo: 'haya hecho', tú: 'hayas hecho', 'él/ella': 'haya hecho', nosotros: 'hayamos hecho', vosotros: 'hayáis hecho', 'ellos/ellas': 'hayan hecho' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera hecho', tú: 'hubieras hecho', 'él/ella': 'hubiera hecho', nosotros: 'hubiéramos hecho', vosotros: 'hubierais hecho', 'ellos/ellas': 'hubieran hecho' },
      imperativo_afirmativo: { tú: 'haz', usted: 'haga', nosotros: 'hagamos', vosotros: 'haced', ustedes: 'hagan' },
      imperativo_negativo: { tú: 'no hagas', usted: 'no haga', nosotros: 'no hagamos', vosotros: 'no hagáis', ustedes: 'no hagan' },
    },
  },

  // ============================================================
  // PODER (irregular)
  // ============================================================
  {
    infinitive: 'poder',
    translation: { en: 'to be able to', es: 'poder', fr: 'pouvoir', de: 'koennen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'puedo', tú: 'puedes', 'él/ella': 'puede', nosotros: 'podemos', vosotros: 'podéis', 'ellos/ellas': 'pueden' },
      presente_continuo: { yo: 'estoy pudiendo', tú: 'estás pudiendo', 'él/ella': 'está pudiendo', nosotros: 'estamos pudiendo', vosotros: 'estáis pudiendo', 'ellos/ellas': 'están pudiendo' },
      preterito_indefinido: { yo: 'pude', tú: 'pudiste', 'él/ella': 'pudo', nosotros: 'pudimos', vosotros: 'pudisteis', 'ellos/ellas': 'pudieron' },
      preterito_imperfecto: { yo: 'podía', tú: 'podías', 'él/ella': 'podía', nosotros: 'podíamos', vosotros: 'podíais', 'ellos/ellas': 'podían' },
      preterito_perfecto: { yo: 'he podido', tú: 'has podido', 'él/ella': 'ha podido', nosotros: 'hemos podido', vosotros: 'habéis podido', 'ellos/ellas': 'han podido' },
      preterito_pluscuamperfecto: { yo: 'había podido', tú: 'habías podido', 'él/ella': 'había podido', nosotros: 'habíamos podido', vosotros: 'habíais podido', 'ellos/ellas': 'habían podido' },
      futuro_simple: { yo: 'podré', tú: 'podrás', 'él/ella': 'podrá', nosotros: 'podremos', vosotros: 'podréis', 'ellos/ellas': 'podrán' },
      futuro_perfecto: { yo: 'habré podido', tú: 'habrás podido', 'él/ella': 'habrá podido', nosotros: 'habremos podido', vosotros: 'habréis podido', 'ellos/ellas': 'habrán podido' },
      condicional_simple: { yo: 'podría', tú: 'podrías', 'él/ella': 'podría', nosotros: 'podríamos', vosotros: 'podríais', 'ellos/ellas': 'podrían' },
      condicional_perfecto: { yo: 'habría podido', tú: 'habrías podido', 'él/ella': 'habría podido', nosotros: 'habríamos podido', vosotros: 'habríais podido', 'ellos/ellas': 'habrían podido' },
      subjuntivo_presente: { yo: 'pueda', tú: 'puedas', 'él/ella': 'pueda', nosotros: 'podamos', vosotros: 'podáis', 'ellos/ellas': 'puedan' },
      subjuntivo_imperfecto: { yo: 'pudiera', tú: 'pudieras', 'él/ella': 'pudiera', nosotros: 'pudiéramos', vosotros: 'pudierais', 'ellos/ellas': 'pudieran' },
      subjuntivo_perfecto: { yo: 'haya podido', tú: 'hayas podido', 'él/ella': 'haya podido', nosotros: 'hayamos podido', vosotros: 'hayáis podido', 'ellos/ellas': 'hayan podido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera podido', tú: 'hubieras podido', 'él/ella': 'hubiera podido', nosotros: 'hubiéramos podido', vosotros: 'hubierais podido', 'ellos/ellas': 'hubieran podido' },
      imperativo_afirmativo: { tú: 'puede', usted: 'pueda', nosotros: 'podamos', vosotros: 'poded', ustedes: 'puedan' },
      imperativo_negativo: { tú: 'no puedas', usted: 'no pueda', nosotros: 'no podamos', vosotros: 'no podáis', ustedes: 'no puedan' },
    },
  },

  // ============================================================
  // DECIR (irregular, participle: dicho)
  // ============================================================
  {
    infinitive: 'decir',
    translation: { en: 'to say/tell', es: 'decir', fr: 'dire', de: 'sagen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'digo', tú: 'dices', 'él/ella': 'dice', nosotros: 'decimos', vosotros: 'decís', 'ellos/ellas': 'dicen' },
      presente_continuo: { yo: 'estoy diciendo', tú: 'estás diciendo', 'él/ella': 'está diciendo', nosotros: 'estamos diciendo', vosotros: 'estáis diciendo', 'ellos/ellas': 'están diciendo' },
      preterito_indefinido: { yo: 'dije', tú: 'dijiste', 'él/ella': 'dijo', nosotros: 'dijimos', vosotros: 'dijisteis', 'ellos/ellas': 'dijeron' },
      preterito_imperfecto: { yo: 'decía', tú: 'decías', 'él/ella': 'decía', nosotros: 'decíamos', vosotros: 'decíais', 'ellos/ellas': 'decían' },
      preterito_perfecto: { yo: 'he dicho', tú: 'has dicho', 'él/ella': 'ha dicho', nosotros: 'hemos dicho', vosotros: 'habéis dicho', 'ellos/ellas': 'han dicho' },
      preterito_pluscuamperfecto: { yo: 'había dicho', tú: 'habías dicho', 'él/ella': 'había dicho', nosotros: 'habíamos dicho', vosotros: 'habíais dicho', 'ellos/ellas': 'habían dicho' },
      futuro_simple: { yo: 'diré', tú: 'dirás', 'él/ella': 'dirá', nosotros: 'diremos', vosotros: 'diréis', 'ellos/ellas': 'dirán' },
      futuro_perfecto: { yo: 'habré dicho', tú: 'habrás dicho', 'él/ella': 'habrá dicho', nosotros: 'habremos dicho', vosotros: 'habréis dicho', 'ellos/ellas': 'habrán dicho' },
      condicional_simple: { yo: 'diría', tú: 'dirías', 'él/ella': 'diría', nosotros: 'diríamos', vosotros: 'diríais', 'ellos/ellas': 'dirían' },
      condicional_perfecto: { yo: 'habría dicho', tú: 'habrías dicho', 'él/ella': 'habría dicho', nosotros: 'habríamos dicho', vosotros: 'habríais dicho', 'ellos/ellas': 'habrían dicho' },
      subjuntivo_presente: { yo: 'diga', tú: 'digas', 'él/ella': 'diga', nosotros: 'digamos', vosotros: 'digáis', 'ellos/ellas': 'digan' },
      subjuntivo_imperfecto: { yo: 'dijera', tú: 'dijeras', 'él/ella': 'dijera', nosotros: 'dijéramos', vosotros: 'dijerais', 'ellos/ellas': 'dijeran' },
      subjuntivo_perfecto: { yo: 'haya dicho', tú: 'hayas dicho', 'él/ella': 'haya dicho', nosotros: 'hayamos dicho', vosotros: 'hayáis dicho', 'ellos/ellas': 'hayan dicho' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera dicho', tú: 'hubieras dicho', 'él/ella': 'hubiera dicho', nosotros: 'hubiéramos dicho', vosotros: 'hubierais dicho', 'ellos/ellas': 'hubieran dicho' },
      imperativo_afirmativo: { tú: 'di', usted: 'diga', nosotros: 'digamos', vosotros: 'decid', ustedes: 'digan' },
      imperativo_negativo: { tú: 'no digas', usted: 'no diga', nosotros: 'no digamos', vosotros: 'no digáis', ustedes: 'no digan' },
    },
  },

  // ============================================================
  // QUERER (irregular)
  // ============================================================
  {
    infinitive: 'querer',
    translation: { en: 'to want', es: 'querer', fr: 'vouloir', de: 'wollen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'quiero', tú: 'quieres', 'él/ella': 'quiere', nosotros: 'queremos', vosotros: 'queréis', 'ellos/ellas': 'quieren' },
      presente_continuo: { yo: 'estoy queriendo', tú: 'estás queriendo', 'él/ella': 'está queriendo', nosotros: 'estamos queriendo', vosotros: 'estáis queriendo', 'ellos/ellas': 'están queriendo' },
      preterito_indefinido: { yo: 'quise', tú: 'quisiste', 'él/ella': 'quiso', nosotros: 'quisimos', vosotros: 'quisisteis', 'ellos/ellas': 'quisieron' },
      preterito_imperfecto: { yo: 'quería', tú: 'querías', 'él/ella': 'quería', nosotros: 'queríamos', vosotros: 'queríais', 'ellos/ellas': 'querían' },
      preterito_perfecto: { yo: 'he querido', tú: 'has querido', 'él/ella': 'ha querido', nosotros: 'hemos querido', vosotros: 'habéis querido', 'ellos/ellas': 'han querido' },
      preterito_pluscuamperfecto: { yo: 'había querido', tú: 'habías querido', 'él/ella': 'había querido', nosotros: 'habíamos querido', vosotros: 'habíais querido', 'ellos/ellas': 'habían querido' },
      futuro_simple: { yo: 'querré', tú: 'querrás', 'él/ella': 'querrá', nosotros: 'querremos', vosotros: 'querréis', 'ellos/ellas': 'querrán' },
      futuro_perfecto: { yo: 'habré querido', tú: 'habrás querido', 'él/ella': 'habrá querido', nosotros: 'habremos querido', vosotros: 'habréis querido', 'ellos/ellas': 'habrán querido' },
      condicional_simple: { yo: 'querría', tú: 'querrías', 'él/ella': 'querría', nosotros: 'querríamos', vosotros: 'querríais', 'ellos/ellas': 'querrían' },
      condicional_perfecto: { yo: 'habría querido', tú: 'habrías querido', 'él/ella': 'habría querido', nosotros: 'habríamos querido', vosotros: 'habríais querido', 'ellos/ellas': 'habrían querido' },
      subjuntivo_presente: { yo: 'quiera', tú: 'quieras', 'él/ella': 'quiera', nosotros: 'queramos', vosotros: 'queráis', 'ellos/ellas': 'quieran' },
      subjuntivo_imperfecto: { yo: 'quisiera', tú: 'quisieras', 'él/ella': 'quisiera', nosotros: 'quisiéramos', vosotros: 'quisierais', 'ellos/ellas': 'quisieran' },
      subjuntivo_perfecto: { yo: 'haya querido', tú: 'hayas querido', 'él/ella': 'haya querido', nosotros: 'hayamos querido', vosotros: 'hayáis querido', 'ellos/ellas': 'hayan querido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera querido', tú: 'hubieras querido', 'él/ella': 'hubiera querido', nosotros: 'hubiéramos querido', vosotros: 'hubierais querido', 'ellos/ellas': 'hubieran querido' },
      imperativo_afirmativo: { tú: 'quiere', usted: 'quiera', nosotros: 'queramos', vosotros: 'quered', ustedes: 'quieran' },
      imperativo_negativo: { tú: 'no quieras', usted: 'no quiera', nosotros: 'no queramos', vosotros: 'no queráis', ustedes: 'no quieran' },
    },
  },

  // ============================================================
  // SABER (irregular)
  // ============================================================
  {
    infinitive: 'saber',
    translation: { en: 'to know', es: 'saber', fr: 'savoir', de: 'wissen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'sé', tú: 'sabes', 'él/ella': 'sabe', nosotros: 'sabemos', vosotros: 'sabéis', 'ellos/ellas': 'saben' },
      presente_continuo: { yo: 'estoy sabiendo', tú: 'estás sabiendo', 'él/ella': 'está sabiendo', nosotros: 'estamos sabiendo', vosotros: 'estáis sabiendo', 'ellos/ellas': 'están sabiendo' },
      preterito_indefinido: { yo: 'supe', tú: 'supiste', 'él/ella': 'supo', nosotros: 'supimos', vosotros: 'supisteis', 'ellos/ellas': 'supieron' },
      preterito_imperfecto: { yo: 'sabía', tú: 'sabías', 'él/ella': 'sabía', nosotros: 'sabíamos', vosotros: 'sabíais', 'ellos/ellas': 'sabían' },
      preterito_perfecto: { yo: 'he sabido', tú: 'has sabido', 'él/ella': 'ha sabido', nosotros: 'hemos sabido', vosotros: 'habéis sabido', 'ellos/ellas': 'han sabido' },
      preterito_pluscuamperfecto: { yo: 'había sabido', tú: 'habías sabido', 'él/ella': 'había sabido', nosotros: 'habíamos sabido', vosotros: 'habíais sabido', 'ellos/ellas': 'habían sabido' },
      futuro_simple: { yo: 'sabré', tú: 'sabrás', 'él/ella': 'sabrá', nosotros: 'sabremos', vosotros: 'sabréis', 'ellos/ellas': 'sabrán' },
      futuro_perfecto: { yo: 'habré sabido', tú: 'habrás sabido', 'él/ella': 'habrá sabido', nosotros: 'habremos sabido', vosotros: 'habréis sabido', 'ellos/ellas': 'habrán sabido' },
      condicional_simple: { yo: 'sabría', tú: 'sabrías', 'él/ella': 'sabría', nosotros: 'sabríamos', vosotros: 'sabríais', 'ellos/ellas': 'sabrían' },
      condicional_perfecto: { yo: 'habría sabido', tú: 'habrías sabido', 'él/ella': 'habría sabido', nosotros: 'habríamos sabido', vosotros: 'habríais sabido', 'ellos/ellas': 'habrían sabido' },
      subjuntivo_presente: { yo: 'sepa', tú: 'sepas', 'él/ella': 'sepa', nosotros: 'sepamos', vosotros: 'sepáis', 'ellos/ellas': 'sepan' },
      subjuntivo_imperfecto: { yo: 'supiera', tú: 'supieras', 'él/ella': 'supiera', nosotros: 'supiéramos', vosotros: 'supierais', 'ellos/ellas': 'supieran' },
      subjuntivo_perfecto: { yo: 'haya sabido', tú: 'hayas sabido', 'él/ella': 'haya sabido', nosotros: 'hayamos sabido', vosotros: 'hayáis sabido', 'ellos/ellas': 'hayan sabido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera sabido', tú: 'hubieras sabido', 'él/ella': 'hubiera sabido', nosotros: 'hubiéramos sabido', vosotros: 'hubierais sabido', 'ellos/ellas': 'hubieran sabido' },
      imperativo_afirmativo: { tú: 'sabe', usted: 'sepa', nosotros: 'sepamos', vosotros: 'sabed', ustedes: 'sepan' },
      imperativo_negativo: { tú: 'no sepas', usted: 'no sepa', nosotros: 'no sepamos', vosotros: 'no sepáis', ustedes: 'no sepan' },
    },
  },

  // ============================================================
  // DAR (irregular)
  // ============================================================
  {
    infinitive: 'dar',
    translation: { en: 'to give', es: 'dar', fr: 'donner', de: 'geben' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'doy', tú: 'das', 'él/ella': 'da', nosotros: 'damos', vosotros: 'dais', 'ellos/ellas': 'dan' },
      presente_continuo: { yo: 'estoy dando', tú: 'estás dando', 'él/ella': 'está dando', nosotros: 'estamos dando', vosotros: 'estáis dando', 'ellos/ellas': 'están dando' },
      preterito_indefinido: { yo: 'di', tú: 'diste', 'él/ella': 'dio', nosotros: 'dimos', vosotros: 'disteis', 'ellos/ellas': 'dieron' },
      preterito_imperfecto: { yo: 'daba', tú: 'dabas', 'él/ella': 'daba', nosotros: 'dábamos', vosotros: 'dabais', 'ellos/ellas': 'daban' },
      preterito_perfecto: { yo: 'he dado', tú: 'has dado', 'él/ella': 'ha dado', nosotros: 'hemos dado', vosotros: 'habéis dado', 'ellos/ellas': 'han dado' },
      preterito_pluscuamperfecto: { yo: 'había dado', tú: 'habías dado', 'él/ella': 'había dado', nosotros: 'habíamos dado', vosotros: 'habíais dado', 'ellos/ellas': 'habían dado' },
      futuro_simple: { yo: 'daré', tú: 'darás', 'él/ella': 'dará', nosotros: 'daremos', vosotros: 'daréis', 'ellos/ellas': 'darán' },
      futuro_perfecto: { yo: 'habré dado', tú: 'habrás dado', 'él/ella': 'habrá dado', nosotros: 'habremos dado', vosotros: 'habréis dado', 'ellos/ellas': 'habrán dado' },
      condicional_simple: { yo: 'daría', tú: 'darías', 'él/ella': 'daría', nosotros: 'daríamos', vosotros: 'daríais', 'ellos/ellas': 'darían' },
      condicional_perfecto: { yo: 'habría dado', tú: 'habrías dado', 'él/ella': 'habría dado', nosotros: 'habríamos dado', vosotros: 'habríais dado', 'ellos/ellas': 'habrían dado' },
      subjuntivo_presente: { yo: 'dé', tú: 'des', 'él/ella': 'dé', nosotros: 'demos', vosotros: 'deis', 'ellos/ellas': 'den' },
      subjuntivo_imperfecto: { yo: 'diera', tú: 'dieras', 'él/ella': 'diera', nosotros: 'diéramos', vosotros: 'dierais', 'ellos/ellas': 'dieran' },
      subjuntivo_perfecto: { yo: 'haya dado', tú: 'hayas dado', 'él/ella': 'haya dado', nosotros: 'hayamos dado', vosotros: 'hayáis dado', 'ellos/ellas': 'hayan dado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera dado', tú: 'hubieras dado', 'él/ella': 'hubiera dado', nosotros: 'hubiéramos dado', vosotros: 'hubierais dado', 'ellos/ellas': 'hubieran dado' },
      imperativo_afirmativo: { tú: 'da', usted: 'dé', nosotros: 'demos', vosotros: 'dad', ustedes: 'den' },
      imperativo_negativo: { tú: 'no des', usted: 'no dé', nosotros: 'no demos', vosotros: 'no deis', ustedes: 'no den' },
    },
  },

  // ============================================================
  // TRABAJAR (regular -ar)
  // ============================================================
  {
    infinitive: 'trabajar',
    translation: { en: 'to work', es: 'trabajar', fr: 'travailler', de: 'arbeiten' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'trabajo', tú: 'trabajas', 'él/ella': 'trabaja', nosotros: 'trabajamos', vosotros: 'trabajáis', 'ellos/ellas': 'trabajan' },
      presente_continuo: { yo: 'estoy trabajando', tú: 'estás trabajando', 'él/ella': 'está trabajando', nosotros: 'estamos trabajando', vosotros: 'estáis trabajando', 'ellos/ellas': 'están trabajando' },
      preterito_indefinido: { yo: 'trabajé', tú: 'trabajaste', 'él/ella': 'trabajó', nosotros: 'trabajamos', vosotros: 'trabajasteis', 'ellos/ellas': 'trabajaron' },
      preterito_imperfecto: { yo: 'trabajaba', tú: 'trabajabas', 'él/ella': 'trabajaba', nosotros: 'trabajábamos', vosotros: 'trabajabais', 'ellos/ellas': 'trabajaban' },
      preterito_perfecto: { yo: 'he trabajado', tú: 'has trabajado', 'él/ella': 'ha trabajado', nosotros: 'hemos trabajado', vosotros: 'habéis trabajado', 'ellos/ellas': 'han trabajado' },
      preterito_pluscuamperfecto: { yo: 'había trabajado', tú: 'habías trabajado', 'él/ella': 'había trabajado', nosotros: 'habíamos trabajado', vosotros: 'habíais trabajado', 'ellos/ellas': 'habían trabajado' },
      futuro_simple: { yo: 'trabajaré', tú: 'trabajarás', 'él/ella': 'trabajará', nosotros: 'trabajaremos', vosotros: 'trabajaréis', 'ellos/ellas': 'trabajarán' },
      futuro_perfecto: { yo: 'habré trabajado', tú: 'habrás trabajado', 'él/ella': 'habrá trabajado', nosotros: 'habremos trabajado', vosotros: 'habréis trabajado', 'ellos/ellas': 'habrán trabajado' },
      condicional_simple: { yo: 'trabajaría', tú: 'trabajarías', 'él/ella': 'trabajaría', nosotros: 'trabajaríamos', vosotros: 'trabajaríais', 'ellos/ellas': 'trabajarían' },
      condicional_perfecto: { yo: 'habría trabajado', tú: 'habrías trabajado', 'él/ella': 'habría trabajado', nosotros: 'habríamos trabajado', vosotros: 'habríais trabajado', 'ellos/ellas': 'habrían trabajado' },
      subjuntivo_presente: { yo: 'trabaje', tú: 'trabajes', 'él/ella': 'trabaje', nosotros: 'trabajemos', vosotros: 'trabajéis', 'ellos/ellas': 'trabajen' },
      subjuntivo_imperfecto: { yo: 'trabajara', tú: 'trabajaras', 'él/ella': 'trabajara', nosotros: 'trabajáramos', vosotros: 'trabajarais', 'ellos/ellas': 'trabajaran' },
      subjuntivo_perfecto: { yo: 'haya trabajado', tú: 'hayas trabajado', 'él/ella': 'haya trabajado', nosotros: 'hayamos trabajado', vosotros: 'hayáis trabajado', 'ellos/ellas': 'hayan trabajado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera trabajado', tú: 'hubieras trabajado', 'él/ella': 'hubiera trabajado', nosotros: 'hubiéramos trabajado', vosotros: 'hubierais trabajado', 'ellos/ellas': 'hubieran trabajado' },
      imperativo_afirmativo: { tú: 'trabaja', usted: 'trabaje', nosotros: 'trabajemos', vosotros: 'trabajad', ustedes: 'trabajen' },
      imperativo_negativo: { tú: 'no trabajes', usted: 'no trabaje', nosotros: 'no trabajemos', vosotros: 'no trabajéis', ustedes: 'no trabajen' },
    },
  },

  // ============================================================
  // ESCRIBIR (irregular participle: escrito)
  // ============================================================
  {
    infinitive: 'escribir',
    translation: { en: 'to write', es: 'escribir', fr: 'écrire', de: 'schreiben' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'escribo', tú: 'escribes', 'él/ella': 'escribe', nosotros: 'escribimos', vosotros: 'escribís', 'ellos/ellas': 'escriben' },
      presente_continuo: { yo: 'estoy escribiendo', tú: 'estás escribiendo', 'él/ella': 'está escribiendo', nosotros: 'estamos escribiendo', vosotros: 'estáis escribiendo', 'ellos/ellas': 'están escribiendo' },
      preterito_indefinido: { yo: 'escribí', tú: 'escribiste', 'él/ella': 'escribió', nosotros: 'escribimos', vosotros: 'escribisteis', 'ellos/ellas': 'escribieron' },
      preterito_imperfecto: { yo: 'escribía', tú: 'escribías', 'él/ella': 'escribía', nosotros: 'escribíamos', vosotros: 'escribíais', 'ellos/ellas': 'escribían' },
      preterito_perfecto: { yo: 'he escrito', tú: 'has escrito', 'él/ella': 'ha escrito', nosotros: 'hemos escrito', vosotros: 'habéis escrito', 'ellos/ellas': 'han escrito' },
      preterito_pluscuamperfecto: { yo: 'había escrito', tú: 'habías escrito', 'él/ella': 'había escrito', nosotros: 'habíamos escrito', vosotros: 'habíais escrito', 'ellos/ellas': 'habían escrito' },
      futuro_simple: { yo: 'escribiré', tú: 'escribirás', 'él/ella': 'escribirá', nosotros: 'escribiremos', vosotros: 'escribiréis', 'ellos/ellas': 'escribirán' },
      futuro_perfecto: { yo: 'habré escrito', tú: 'habrás escrito', 'él/ella': 'habrá escrito', nosotros: 'habremos escrito', vosotros: 'habréis escrito', 'ellos/ellas': 'habrán escrito' },
      condicional_simple: { yo: 'escribiría', tú: 'escribirías', 'él/ella': 'escribiría', nosotros: 'escribiríamos', vosotros: 'escribiríais', 'ellos/ellas': 'escribirían' },
      condicional_perfecto: { yo: 'habría escrito', tú: 'habrías escrito', 'él/ella': 'habría escrito', nosotros: 'habríamos escrito', vosotros: 'habríais escrito', 'ellos/ellas': 'habrían escrito' },
      subjuntivo_presente: { yo: 'escriba', tú: 'escribas', 'él/ella': 'escriba', nosotros: 'escribamos', vosotros: 'escribáis', 'ellos/ellas': 'escriban' },
      subjuntivo_imperfecto: { yo: 'escribiera', tú: 'escribieras', 'él/ella': 'escribiera', nosotros: 'escribiéramos', vosotros: 'escribierais', 'ellos/ellas': 'escribieran' },
      subjuntivo_perfecto: { yo: 'haya escrito', tú: 'hayas escrito', 'él/ella': 'haya escrito', nosotros: 'hayamos escrito', vosotros: 'hayáis escrito', 'ellos/ellas': 'hayan escrito' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera escrito', tú: 'hubieras escrito', 'él/ella': 'hubiera escrito', nosotros: 'hubiéramos escrito', vosotros: 'hubierais escrito', 'ellos/ellas': 'hubieran escrito' },
      imperativo_afirmativo: { tú: 'escribe', usted: 'escriba', nosotros: 'escribamos', vosotros: 'escribid', ustedes: 'escriban' },
      imperativo_negativo: { tú: 'no escribas', usted: 'no escriba', nosotros: 'no escribamos', vosotros: 'no escribáis', ustedes: 'no escriban' },
    },
  },
  // ============================================================
  // VENIR (irregular)
  // ============================================================
  {
    infinitive: 'venir',
    translation: { en: 'to come', es: 'venir', fr: 'venir', de: 'kommen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'vengo', tú: 'vienes', 'él/ella': 'viene', nosotros: 'venimos', vosotros: 'venís', 'ellos/ellas': 'vienen' },
      presente_continuo: { yo: 'estoy viniendo', tú: 'estás viniendo', 'él/ella': 'está viniendo', nosotros: 'estamos viniendo', vosotros: 'estáis viniendo', 'ellos/ellas': 'están viniendo' },
      preterito_indefinido: { yo: 'vine', tú: 'viniste', 'él/ella': 'vino', nosotros: 'vinimos', vosotros: 'vinisteis', 'ellos/ellas': 'vinieron' },
      preterito_imperfecto: { yo: 'venía', tú: 'venías', 'él/ella': 'venía', nosotros: 'veníamos', vosotros: 'veníais', 'ellos/ellas': 'venían' },
      preterito_perfecto: { yo: 'he venido', tú: 'has venido', 'él/ella': 'ha venido', nosotros: 'hemos venido', vosotros: 'habéis venido', 'ellos/ellas': 'han venido' },
      preterito_pluscuamperfecto: { yo: 'había venido', tú: 'habías venido', 'él/ella': 'había venido', nosotros: 'habíamos venido', vosotros: 'habíais venido', 'ellos/ellas': 'habían venido' },
      futuro_simple: { yo: 'vendré', tú: 'vendrás', 'él/ella': 'vendrá', nosotros: 'vendremos', vosotros: 'vendréis', 'ellos/ellas': 'vendrán' },
      futuro_perfecto: { yo: 'habré venido', tú: 'habrás venido', 'él/ella': 'habrá venido', nosotros: 'habremos venido', vosotros: 'habréis venido', 'ellos/ellas': 'habrán venido' },
      condicional_simple: { yo: 'vendría', tú: 'vendrías', 'él/ella': 'vendría', nosotros: 'vendríamos', vosotros: 'vendríais', 'ellos/ellas': 'vendrían' },
      condicional_perfecto: { yo: 'habría venido', tú: 'habrías venido', 'él/ella': 'habría venido', nosotros: 'habríamos venido', vosotros: 'habríais venido', 'ellos/ellas': 'habrían venido' },
      subjuntivo_presente: { yo: 'venga', tú: 'vengas', 'él/ella': 'venga', nosotros: 'vengamos', vosotros: 'vengáis', 'ellos/ellas': 'vengan' },
      subjuntivo_imperfecto: { yo: 'viniera', tú: 'vinieras', 'él/ella': 'viniera', nosotros: 'viniéramos', vosotros: 'vinierais', 'ellos/ellas': 'vinieran' },
      subjuntivo_perfecto: { yo: 'haya venido', tú: 'hayas venido', 'él/ella': 'haya venido', nosotros: 'hayamos venido', vosotros: 'hayáis venido', 'ellos/ellas': 'hayan venido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera venido', tú: 'hubieras venido', 'él/ella': 'hubiera venido', nosotros: 'hubiéramos venido', vosotros: 'hubierais venido', 'ellos/ellas': 'hubieran venido' },
      imperativo_afirmativo: { tú: 'ven', usted: 'venga', nosotros: 'vengamos', vosotros: 'venid', ustedes: 'vengan' },
      imperativo_negativo: { tú: 'no vengas', usted: 'no venga', nosotros: 'no vengamos', vosotros: 'no vengáis', ustedes: 'no vengan' },
    },
  },
  // ============================================================
  // PONER (irregular)
  // ============================================================
  {
    infinitive: 'poner',
    translation: { en: 'to put', es: 'poner', fr: 'mettre', de: 'stellen/legen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'pongo', tú: 'pones', 'él/ella': 'pone', nosotros: 'ponemos', vosotros: 'ponéis', 'ellos/ellas': 'ponen' },
      presente_continuo: { yo: 'estoy poniendo', tú: 'estás poniendo', 'él/ella': 'está poniendo', nosotros: 'estamos poniendo', vosotros: 'estáis poniendo', 'ellos/ellas': 'están poniendo' },
      preterito_indefinido: { yo: 'puse', tú: 'pusiste', 'él/ella': 'puso', nosotros: 'pusimos', vosotros: 'pusisteis', 'ellos/ellas': 'pusieron' },
      preterito_imperfecto: { yo: 'ponía', tú: 'ponías', 'él/ella': 'ponía', nosotros: 'poníamos', vosotros: 'poníais', 'ellos/ellas': 'ponían' },
      preterito_perfecto: { yo: 'he puesto', tú: 'has puesto', 'él/ella': 'ha puesto', nosotros: 'hemos puesto', vosotros: 'habéis puesto', 'ellos/ellas': 'han puesto' },
      preterito_pluscuamperfecto: { yo: 'había puesto', tú: 'habías puesto', 'él/ella': 'había puesto', nosotros: 'habíamos puesto', vosotros: 'habíais puesto', 'ellos/ellas': 'habían puesto' },
      futuro_simple: { yo: 'pondré', tú: 'pondrás', 'él/ella': 'pondrá', nosotros: 'pondremos', vosotros: 'pondréis', 'ellos/ellas': 'pondrán' },
      futuro_perfecto: { yo: 'habré puesto', tú: 'habrás puesto', 'él/ella': 'habrá puesto', nosotros: 'habremos puesto', vosotros: 'habréis puesto', 'ellos/ellas': 'habrán puesto' },
      condicional_simple: { yo: 'pondría', tú: 'pondrías', 'él/ella': 'pondría', nosotros: 'pondríamos', vosotros: 'pondríais', 'ellos/ellas': 'pondrían' },
      condicional_perfecto: { yo: 'habría puesto', tú: 'habrías puesto', 'él/ella': 'habría puesto', nosotros: 'habríamos puesto', vosotros: 'habríais puesto', 'ellos/ellas': 'habrían puesto' },
      subjuntivo_presente: { yo: 'ponga', tú: 'pongas', 'él/ella': 'ponga', nosotros: 'pongamos', vosotros: 'pongáis', 'ellos/ellas': 'pongan' },
      subjuntivo_imperfecto: { yo: 'pusiera', tú: 'pusieras', 'él/ella': 'pusiera', nosotros: 'pusiéramos', vosotros: 'pusierais', 'ellos/ellas': 'pusieran' },
      subjuntivo_perfecto: { yo: 'haya puesto', tú: 'hayas puesto', 'él/ella': 'haya puesto', nosotros: 'hayamos puesto', vosotros: 'hayáis puesto', 'ellos/ellas': 'hayan puesto' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera puesto', tú: 'hubieras puesto', 'él/ella': 'hubiera puesto', nosotros: 'hubiéramos puesto', vosotros: 'hubierais puesto', 'ellos/ellas': 'hubieran puesto' },
      imperativo_afirmativo: { tú: 'pon', usted: 'ponga', nosotros: 'pongamos', vosotros: 'poned', ustedes: 'pongan' },
      imperativo_negativo: { tú: 'no pongas', usted: 'no ponga', nosotros: 'no pongamos', vosotros: 'no pongáis', ustedes: 'no pongan' },
    },
  },
  // ============================================================
  // SALIR (irregular)
  // ============================================================
  {
    infinitive: 'salir',
    translation: { en: 'to leave/go out', es: 'salir', fr: 'sortir', de: 'ausgehen/verlassen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'salgo', tú: 'sales', 'él/ella': 'sale', nosotros: 'salimos', vosotros: 'salís', 'ellos/ellas': 'salen' },
      presente_continuo: { yo: 'estoy saliendo', tú: 'estás saliendo', 'él/ella': 'está saliendo', nosotros: 'estamos saliendo', vosotros: 'estáis saliendo', 'ellos/ellas': 'están saliendo' },
      preterito_indefinido: { yo: 'salí', tú: 'saliste', 'él/ella': 'salió', nosotros: 'salimos', vosotros: 'salisteis', 'ellos/ellas': 'salieron' },
      preterito_imperfecto: { yo: 'salía', tú: 'salías', 'él/ella': 'salía', nosotros: 'salíamos', vosotros: 'salíais', 'ellos/ellas': 'salían' },
      preterito_perfecto: { yo: 'he salido', tú: 'has salido', 'él/ella': 'ha salido', nosotros: 'hemos salido', vosotros: 'habéis salido', 'ellos/ellas': 'han salido' },
      preterito_pluscuamperfecto: { yo: 'había salido', tú: 'habías salido', 'él/ella': 'había salido', nosotros: 'habíamos salido', vosotros: 'habíais salido', 'ellos/ellas': 'habían salido' },
      futuro_simple: { yo: 'saldré', tú: 'saldrás', 'él/ella': 'saldrá', nosotros: 'saldremos', vosotros: 'saldréis', 'ellos/ellas': 'saldrán' },
      futuro_perfecto: { yo: 'habré salido', tú: 'habrás salido', 'él/ella': 'habrá salido', nosotros: 'habremos salido', vosotros: 'habréis salido', 'ellos/ellas': 'habrán salido' },
      condicional_simple: { yo: 'saldría', tú: 'saldrías', 'él/ella': 'saldría', nosotros: 'saldríamos', vosotros: 'saldríais', 'ellos/ellas': 'saldrían' },
      condicional_perfecto: { yo: 'habría salido', tú: 'habrías salido', 'él/ella': 'habría salido', nosotros: 'habríamos salido', vosotros: 'habríais salido', 'ellos/ellas': 'habrían salido' },
      subjuntivo_presente: { yo: 'salga', tú: 'salgas', 'él/ella': 'salga', nosotros: 'salgamos', vosotros: 'salgáis', 'ellos/ellas': 'salgan' },
      subjuntivo_imperfecto: { yo: 'saliera', tú: 'salieras', 'él/ella': 'saliera', nosotros: 'saliéramos', vosotros: 'salierais', 'ellos/ellas': 'salieran' },
      subjuntivo_perfecto: { yo: 'haya salido', tú: 'hayas salido', 'él/ella': 'haya salido', nosotros: 'hayamos salido', vosotros: 'hayáis salido', 'ellos/ellas': 'hayan salido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera salido', tú: 'hubieras salido', 'él/ella': 'hubiera salido', nosotros: 'hubiéramos salido', vosotros: 'hubierais salido', 'ellos/ellas': 'hubieran salido' },
      imperativo_afirmativo: { tú: 'sal', usted: 'salga', nosotros: 'salgamos', vosotros: 'salid', ustedes: 'salgan' },
      imperativo_negativo: { tú: 'no salgas', usted: 'no salga', nosotros: 'no salgamos', vosotros: 'no salgáis', ustedes: 'no salgan' },
    },
  },
  // ============================================================
  // CONOCER (irregular -zco)
  // ============================================================
  {
    infinitive: 'conocer',
    translation: { en: 'to know/meet', es: 'conocer', fr: 'connaître', de: 'kennen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'conozco', tú: 'conoces', 'él/ella': 'conoce', nosotros: 'conocemos', vosotros: 'conocéis', 'ellos/ellas': 'conocen' },
      presente_continuo: { yo: 'estoy conociendo', tú: 'estás conociendo', 'él/ella': 'está conociendo', nosotros: 'estamos conociendo', vosotros: 'estáis conociendo', 'ellos/ellas': 'están conociendo' },
      preterito_indefinido: { yo: 'conocí', tú: 'conociste', 'él/ella': 'conoció', nosotros: 'conocimos', vosotros: 'conocisteis', 'ellos/ellas': 'conocieron' },
      preterito_imperfecto: { yo: 'conocía', tú: 'conocías', 'él/ella': 'conocía', nosotros: 'conocíamos', vosotros: 'conocíais', 'ellos/ellas': 'conocían' },
      preterito_perfecto: { yo: 'he conocido', tú: 'has conocido', 'él/ella': 'ha conocido', nosotros: 'hemos conocido', vosotros: 'habéis conocido', 'ellos/ellas': 'han conocido' },
      preterito_pluscuamperfecto: { yo: 'había conocido', tú: 'habías conocido', 'él/ella': 'había conocido', nosotros: 'habíamos conocido', vosotros: 'habíais conocido', 'ellos/ellas': 'habían conocido' },
      futuro_simple: { yo: 'conoceré', tú: 'conocerás', 'él/ella': 'conocerá', nosotros: 'conoceremos', vosotros: 'conoceréis', 'ellos/ellas': 'conocerán' },
      futuro_perfecto: { yo: 'habré conocido', tú: 'habrás conocido', 'él/ella': 'habrá conocido', nosotros: 'habremos conocido', vosotros: 'habréis conocido', 'ellos/ellas': 'habrán conocido' },
      condicional_simple: { yo: 'conocería', tú: 'conocerías', 'él/ella': 'conocería', nosotros: 'conoceríamos', vosotros: 'conoceríais', 'ellos/ellas': 'conocerían' },
      condicional_perfecto: { yo: 'habría conocido', tú: 'habrías conocido', 'él/ella': 'habría conocido', nosotros: 'habríamos conocido', vosotros: 'habríais conocido', 'ellos/ellas': 'habrían conocido' },
      subjuntivo_presente: { yo: 'conozca', tú: 'conozcas', 'él/ella': 'conozca', nosotros: 'conozcamos', vosotros: 'conozcáis', 'ellos/ellas': 'conozcan' },
      subjuntivo_imperfecto: { yo: 'conociera', tú: 'conocieras', 'él/ella': 'conociera', nosotros: 'conociéramos', vosotros: 'conocierais', 'ellos/ellas': 'conocieran' },
      subjuntivo_perfecto: { yo: 'haya conocido', tú: 'hayas conocido', 'él/ella': 'haya conocido', nosotros: 'hayamos conocido', vosotros: 'hayáis conocido', 'ellos/ellas': 'hayan conocido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera conocido', tú: 'hubieras conocido', 'él/ella': 'hubiera conocido', nosotros: 'hubiéramos conocido', vosotros: 'hubierais conocido', 'ellos/ellas': 'hubieran conocido' },
      imperativo_afirmativo: { tú: 'conoce', usted: 'conozca', nosotros: 'conozcamos', vosotros: 'conoced', ustedes: 'conozcan' },
      imperativo_negativo: { tú: 'no conozcas', usted: 'no conozca', nosotros: 'no conozcamos', vosotros: 'no conozcáis', ustedes: 'no conozcan' },
    },
  },
  // ============================================================
  // LEER (regular -er, accent changes)
  // ============================================================
  {
    infinitive: 'leer',
    translation: { en: 'to read', es: 'leer', fr: 'lire', de: 'lesen' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'leo', tú: 'lees', 'él/ella': 'lee', nosotros: 'leemos', vosotros: 'leéis', 'ellos/ellas': 'leen' },
      presente_continuo: { yo: 'estoy leyendo', tú: 'estás leyendo', 'él/ella': 'está leyendo', nosotros: 'estamos leyendo', vosotros: 'estáis leyendo', 'ellos/ellas': 'están leyendo' },
      preterito_indefinido: { yo: 'leí', tú: 'leíste', 'él/ella': 'leyó', nosotros: 'leímos', vosotros: 'leísteis', 'ellos/ellas': 'leyeron' },
      preterito_imperfecto: { yo: 'leía', tú: 'leías', 'él/ella': 'leía', nosotros: 'leíamos', vosotros: 'leíais', 'ellos/ellas': 'leían' },
      preterito_perfecto: { yo: 'he leído', tú: 'has leído', 'él/ella': 'ha leído', nosotros: 'hemos leído', vosotros: 'habéis leído', 'ellos/ellas': 'han leído' },
      preterito_pluscuamperfecto: { yo: 'había leído', tú: 'habías leído', 'él/ella': 'había leído', nosotros: 'habíamos leído', vosotros: 'habíais leído', 'ellos/ellas': 'habían leído' },
      futuro_simple: { yo: 'leeré', tú: 'leerás', 'él/ella': 'leerá', nosotros: 'leeremos', vosotros: 'leeréis', 'ellos/ellas': 'leerán' },
      futuro_perfecto: { yo: 'habré leído', tú: 'habrás leído', 'él/ella': 'habrá leído', nosotros: 'habremos leído', vosotros: 'habréis leído', 'ellos/ellas': 'habrán leído' },
      condicional_simple: { yo: 'leería', tú: 'leerías', 'él/ella': 'leería', nosotros: 'leeríamos', vosotros: 'leeríais', 'ellos/ellas': 'leerían' },
      condicional_perfecto: { yo: 'habría leído', tú: 'habrías leído', 'él/ella': 'habría leído', nosotros: 'habríamos leído', vosotros: 'habríais leído', 'ellos/ellas': 'habrían leído' },
      subjuntivo_presente: { yo: 'lea', tú: 'leas', 'él/ella': 'lea', nosotros: 'leamos', vosotros: 'leáis', 'ellos/ellas': 'lean' },
      subjuntivo_imperfecto: { yo: 'leyera', tú: 'leyeras', 'él/ella': 'leyera', nosotros: 'leyéramos', vosotros: 'leyerais', 'ellos/ellas': 'leyeran' },
      subjuntivo_perfecto: { yo: 'haya leído', tú: 'hayas leído', 'él/ella': 'haya leído', nosotros: 'hayamos leído', vosotros: 'hayáis leído', 'ellos/ellas': 'hayan leído' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera leído', tú: 'hubieras leído', 'él/ella': 'hubiera leído', nosotros: 'hubiéramos leído', vosotros: 'hubierais leído', 'ellos/ellas': 'hubieran leído' },
      imperativo_afirmativo: { tú: 'lee', usted: 'lea', nosotros: 'leamos', vosotros: 'leed', ustedes: 'lean' },
      imperativo_negativo: { tú: 'no leas', usted: 'no lea', nosotros: 'no leamos', vosotros: 'no leáis', ustedes: 'no lean' },
    },
  },

  // ============================================================
  // DORMIR (irregular — o→ue stem change, o→u in preterite 3rd)
  // ============================================================
  {
    infinitive: 'dormir',
    translation: { en: 'to sleep', es: 'dormir', fr: 'dormir', de: 'schlafen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'duermo', tú: 'duermes', 'él/ella': 'duerme', nosotros: 'dormimos', vosotros: 'dormís', 'ellos/ellas': 'duermen' },
      presente_continuo: { yo: 'estoy durmiendo', tú: 'estás durmiendo', 'él/ella': 'está durmiendo', nosotros: 'estamos durmiendo', vosotros: 'estáis durmiendo', 'ellos/ellas': 'están durmiendo' },
      preterito_indefinido: { yo: 'dormí', tú: 'dormiste', 'él/ella': 'durmió', nosotros: 'dormimos', vosotros: 'dormisteis', 'ellos/ellas': 'durmieron' },
      preterito_imperfecto: { yo: 'dormía', tú: 'dormías', 'él/ella': 'dormía', nosotros: 'dormíamos', vosotros: 'dormíais', 'ellos/ellas': 'dormían' },
      preterito_perfecto: { yo: 'he dormido', tú: 'has dormido', 'él/ella': 'ha dormido', nosotros: 'hemos dormido', vosotros: 'habéis dormido', 'ellos/ellas': 'han dormido' },
      preterito_pluscuamperfecto: { yo: 'había dormido', tú: 'habías dormido', 'él/ella': 'había dormido', nosotros: 'habíamos dormido', vosotros: 'habíais dormido', 'ellos/ellas': 'habían dormido' },
      futuro_simple: { yo: 'dormiré', tú: 'dormirás', 'él/ella': 'dormirá', nosotros: 'dormiremos', vosotros: 'dormiréis', 'ellos/ellas': 'dormirán' },
      futuro_perfecto: { yo: 'habré dormido', tú: 'habrás dormido', 'él/ella': 'habrá dormido', nosotros: 'habremos dormido', vosotros: 'habréis dormido', 'ellos/ellas': 'habrán dormido' },
      condicional_simple: { yo: 'dormiría', tú: 'dormirías', 'él/ella': 'dormiría', nosotros: 'dormiríamos', vosotros: 'dormiríais', 'ellos/ellas': 'dormirían' },
      condicional_perfecto: { yo: 'habría dormido', tú: 'habrías dormido', 'él/ella': 'habría dormido', nosotros: 'habríamos dormido', vosotros: 'habríais dormido', 'ellos/ellas': 'habrían dormido' },
      subjuntivo_presente: { yo: 'duerma', tú: 'duermas', 'él/ella': 'duerma', nosotros: 'durmamos', vosotros: 'durmáis', 'ellos/ellas': 'duerman' },
      subjuntivo_imperfecto: { yo: 'durmiera', tú: 'durmieras', 'él/ella': 'durmiera', nosotros: 'durmiéramos', vosotros: 'durmierais', 'ellos/ellas': 'durmieran' },
      subjuntivo_perfecto: { yo: 'haya dormido', tú: 'hayas dormido', 'él/ella': 'haya dormido', nosotros: 'hayamos dormido', vosotros: 'hayáis dormido', 'ellos/ellas': 'hayan dormido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera dormido', tú: 'hubieras dormido', 'él/ella': 'hubiera dormido', nosotros: 'hubiéramos dormido', vosotros: 'hubierais dormido', 'ellos/ellas': 'hubieran dormido' },
      imperativo_afirmativo: { tú: 'duerme', usted: 'duerma', nosotros: 'durmamos', vosotros: 'dormid', ustedes: 'duerman' },
      imperativo_negativo: { tú: 'no duermas', usted: 'no duerma', nosotros: 'no durmamos', vosotros: 'no durmáis', ustedes: 'no duerman' },
    },
  },

  // ============================================================
  // PENSAR (irregular — e→ie stem change)
  // ============================================================
  {
    infinitive: 'pensar',
    translation: { en: 'to think', es: 'pensar', fr: 'penser', de: 'denken' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'pienso', tú: 'piensas', 'él/ella': 'piensa', nosotros: 'pensamos', vosotros: 'pensáis', 'ellos/ellas': 'piensan' },
      presente_continuo: { yo: 'estoy pensando', tú: 'estás pensando', 'él/ella': 'está pensando', nosotros: 'estamos pensando', vosotros: 'estáis pensando', 'ellos/ellas': 'están pensando' },
      preterito_indefinido: { yo: 'pensé', tú: 'pensaste', 'él/ella': 'pensó', nosotros: 'pensamos', vosotros: 'pensasteis', 'ellos/ellas': 'pensaron' },
      preterito_imperfecto: { yo: 'pensaba', tú: 'pensabas', 'él/ella': 'pensaba', nosotros: 'pensábamos', vosotros: 'pensabais', 'ellos/ellas': 'pensaban' },
      preterito_perfecto: { yo: 'he pensado', tú: 'has pensado', 'él/ella': 'ha pensado', nosotros: 'hemos pensado', vosotros: 'habéis pensado', 'ellos/ellas': 'han pensado' },
      preterito_pluscuamperfecto: { yo: 'había pensado', tú: 'habías pensado', 'él/ella': 'había pensado', nosotros: 'habíamos pensado', vosotros: 'habíais pensado', 'ellos/ellas': 'habían pensado' },
      futuro_simple: { yo: 'pensaré', tú: 'pensarás', 'él/ella': 'pensará', nosotros: 'pensaremos', vosotros: 'pensaréis', 'ellos/ellas': 'pensarán' },
      futuro_perfecto: { yo: 'habré pensado', tú: 'habrás pensado', 'él/ella': 'habrá pensado', nosotros: 'habremos pensado', vosotros: 'habréis pensado', 'ellos/ellas': 'habrán pensado' },
      condicional_simple: { yo: 'pensaría', tú: 'pensarías', 'él/ella': 'pensaría', nosotros: 'pensaríamos', vosotros: 'pensaríais', 'ellos/ellas': 'pensarían' },
      condicional_perfecto: { yo: 'habría pensado', tú: 'habrías pensado', 'él/ella': 'habría pensado', nosotros: 'habríamos pensado', vosotros: 'habríais pensado', 'ellos/ellas': 'habrían pensado' },
      subjuntivo_presente: { yo: 'piense', tú: 'pienses', 'él/ella': 'piense', nosotros: 'pensemos', vosotros: 'penséis', 'ellos/ellas': 'piensen' },
      subjuntivo_imperfecto: { yo: 'pensara', tú: 'pensaras', 'él/ella': 'pensara', nosotros: 'pensáramos', vosotros: 'pensarais', 'ellos/ellas': 'pensaran' },
      subjuntivo_perfecto: { yo: 'haya pensado', tú: 'hayas pensado', 'él/ella': 'haya pensado', nosotros: 'hayamos pensado', vosotros: 'hayáis pensado', 'ellos/ellas': 'hayan pensado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera pensado', tú: 'hubieras pensado', 'él/ella': 'hubiera pensado', nosotros: 'hubiéramos pensado', vosotros: 'hubierais pensado', 'ellos/ellas': 'hubieran pensado' },
      imperativo_afirmativo: { tú: 'piensa', usted: 'piense', nosotros: 'pensemos', vosotros: 'pensad', ustedes: 'piensen' },
      imperativo_negativo: { tú: 'no pienses', usted: 'no piense', nosotros: 'no pensemos', vosotros: 'no penséis', ustedes: 'no piensen' },
    },
  },

  // ============================================================
  // SENTIR (irregular — e→ie present, e→i preterite 3rd, sintiendo)
  // ============================================================
  {
    infinitive: 'sentir',
    translation: { en: 'to feel', es: 'sentir', fr: 'sentir', de: 'fühlen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'siento', tú: 'sientes', 'él/ella': 'siente', nosotros: 'sentimos', vosotros: 'sentís', 'ellos/ellas': 'sienten' },
      presente_continuo: { yo: 'estoy sintiendo', tú: 'estás sintiendo', 'él/ella': 'está sintiendo', nosotros: 'estamos sintiendo', vosotros: 'estáis sintiendo', 'ellos/ellas': 'están sintiendo' },
      preterito_indefinido: { yo: 'sentí', tú: 'sentiste', 'él/ella': 'sintió', nosotros: 'sentimos', vosotros: 'sentisteis', 'ellos/ellas': 'sintieron' },
      preterito_imperfecto: { yo: 'sentía', tú: 'sentías', 'él/ella': 'sentía', nosotros: 'sentíamos', vosotros: 'sentíais', 'ellos/ellas': 'sentían' },
      preterito_perfecto: { yo: 'he sentido', tú: 'has sentido', 'él/ella': 'ha sentido', nosotros: 'hemos sentido', vosotros: 'habéis sentido', 'ellos/ellas': 'han sentido' },
      preterito_pluscuamperfecto: { yo: 'había sentido', tú: 'habías sentido', 'él/ella': 'había sentido', nosotros: 'habíamos sentido', vosotros: 'habíais sentido', 'ellos/ellas': 'habían sentido' },
      futuro_simple: { yo: 'sentiré', tú: 'sentirás', 'él/ella': 'sentirá', nosotros: 'sentiremos', vosotros: 'sentiréis', 'ellos/ellas': 'sentirán' },
      futuro_perfecto: { yo: 'habré sentido', tú: 'habrás sentido', 'él/ella': 'habrá sentido', nosotros: 'habremos sentido', vosotros: 'habréis sentido', 'ellos/ellas': 'habrán sentido' },
      condicional_simple: { yo: 'sentiría', tú: 'sentirías', 'él/ella': 'sentiría', nosotros: 'sentiríamos', vosotros: 'sentiríais', 'ellos/ellas': 'sentirían' },
      condicional_perfecto: { yo: 'habría sentido', tú: 'habrías sentido', 'él/ella': 'habría sentido', nosotros: 'habríamos sentido', vosotros: 'habríais sentido', 'ellos/ellas': 'habrían sentido' },
      subjuntivo_presente: { yo: 'sienta', tú: 'sientas', 'él/ella': 'sienta', nosotros: 'sintamos', vosotros: 'sintáis', 'ellos/ellas': 'sientan' },
      subjuntivo_imperfecto: { yo: 'sintiera', tú: 'sintieras', 'él/ella': 'sintiera', nosotros: 'sintiéramos', vosotros: 'sintierais', 'ellos/ellas': 'sintieran' },
      subjuntivo_perfecto: { yo: 'haya sentido', tú: 'hayas sentido', 'él/ella': 'haya sentido', nosotros: 'hayamos sentido', vosotros: 'hayáis sentido', 'ellos/ellas': 'hayan sentido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera sentido', tú: 'hubieras sentido', 'él/ella': 'hubiera sentido', nosotros: 'hubiéramos sentido', vosotros: 'hubierais sentido', 'ellos/ellas': 'hubieran sentido' },
      imperativo_afirmativo: { tú: 'siente', usted: 'sienta', nosotros: 'sintamos', vosotros: 'sentid', ustedes: 'sientan' },
      imperativo_negativo: { tú: 'no sientas', usted: 'no sienta', nosotros: 'no sintamos', vosotros: 'no sintáis', ustedes: 'no sientan' },
    },
  },

  // ============================================================
  // JUGAR (irregular — u→ue stem change)
  // ============================================================
  {
    infinitive: 'jugar',
    translation: { en: 'to play', es: 'jugar', fr: 'jouer', de: 'spielen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'juego', tú: 'juegas', 'él/ella': 'juega', nosotros: 'jugamos', vosotros: 'jugáis', 'ellos/ellas': 'juegan' },
      presente_continuo: { yo: 'estoy jugando', tú: 'estás jugando', 'él/ella': 'está jugando', nosotros: 'estamos jugando', vosotros: 'estáis jugando', 'ellos/ellas': 'están jugando' },
      preterito_indefinido: { yo: 'jugué', tú: 'jugaste', 'él/ella': 'jugó', nosotros: 'jugamos', vosotros: 'jugasteis', 'ellos/ellas': 'jugaron' },
      preterito_imperfecto: { yo: 'jugaba', tú: 'jugabas', 'él/ella': 'jugaba', nosotros: 'jugábamos', vosotros: 'jugabais', 'ellos/ellas': 'jugaban' },
      preterito_perfecto: { yo: 'he jugado', tú: 'has jugado', 'él/ella': 'ha jugado', nosotros: 'hemos jugado', vosotros: 'habéis jugado', 'ellos/ellas': 'han jugado' },
      preterito_pluscuamperfecto: { yo: 'había jugado', tú: 'habías jugado', 'él/ella': 'había jugado', nosotros: 'habíamos jugado', vosotros: 'habíais jugado', 'ellos/ellas': 'habían jugado' },
      futuro_simple: { yo: 'jugaré', tú: 'jugarás', 'él/ella': 'jugará', nosotros: 'jugaremos', vosotros: 'jugaréis', 'ellos/ellas': 'jugarán' },
      futuro_perfecto: { yo: 'habré jugado', tú: 'habrás jugado', 'él/ella': 'habrá jugado', nosotros: 'habremos jugado', vosotros: 'habréis jugado', 'ellos/ellas': 'habrán jugado' },
      condicional_simple: { yo: 'jugaría', tú: 'jugarías', 'él/ella': 'jugaría', nosotros: 'jugaríamos', vosotros: 'jugaríais', 'ellos/ellas': 'jugarían' },
      condicional_perfecto: { yo: 'habría jugado', tú: 'habrías jugado', 'él/ella': 'habría jugado', nosotros: 'habríamos jugado', vosotros: 'habríais jugado', 'ellos/ellas': 'habrían jugado' },
      subjuntivo_presente: { yo: 'juegue', tú: 'juegues', 'él/ella': 'juegue', nosotros: 'juguemos', vosotros: 'juguéis', 'ellos/ellas': 'jueguen' },
      subjuntivo_imperfecto: { yo: 'jugara', tú: 'jugaras', 'él/ella': 'jugara', nosotros: 'jugáramos', vosotros: 'jugarais', 'ellos/ellas': 'jugaran' },
      subjuntivo_perfecto: { yo: 'haya jugado', tú: 'hayas jugado', 'él/ella': 'haya jugado', nosotros: 'hayamos jugado', vosotros: 'hayáis jugado', 'ellos/ellas': 'hayan jugado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera jugado', tú: 'hubieras jugado', 'él/ella': 'hubiera jugado', nosotros: 'hubiéramos jugado', vosotros: 'hubierais jugado', 'ellos/ellas': 'hubieran jugado' },
      imperativo_afirmativo: { tú: 'juega', usted: 'juegue', nosotros: 'juguemos', vosotros: 'jugad', ustedes: 'jueguen' },
      imperativo_negativo: { tú: 'no juegues', usted: 'no juegue', nosotros: 'no juguemos', vosotros: 'no juguéis', ustedes: 'no jueguen' },
    },
  },

  // ============================================================
  // ENCONTRAR (irregular — o→ue stem change)
  // ============================================================
  {
    infinitive: 'encontrar',
    translation: { en: 'to find', es: 'encontrar', fr: 'trouver', de: 'finden' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'encuentro', tú: 'encuentras', 'él/ella': 'encuentra', nosotros: 'encontramos', vosotros: 'encontráis', 'ellos/ellas': 'encuentran' },
      presente_continuo: { yo: 'estoy encontrando', tú: 'estás encontrando', 'él/ella': 'está encontrando', nosotros: 'estamos encontrando', vosotros: 'estáis encontrando', 'ellos/ellas': 'están encontrando' },
      preterito_indefinido: { yo: 'encontré', tú: 'encontraste', 'él/ella': 'encontró', nosotros: 'encontramos', vosotros: 'encontrasteis', 'ellos/ellas': 'encontraron' },
      preterito_imperfecto: { yo: 'encontraba', tú: 'encontrabas', 'él/ella': 'encontraba', nosotros: 'encontrábamos', vosotros: 'encontrabais', 'ellos/ellas': 'encontraban' },
      preterito_perfecto: { yo: 'he encontrado', tú: 'has encontrado', 'él/ella': 'ha encontrado', nosotros: 'hemos encontrado', vosotros: 'habéis encontrado', 'ellos/ellas': 'han encontrado' },
      preterito_pluscuamperfecto: { yo: 'había encontrado', tú: 'habías encontrado', 'él/ella': 'había encontrado', nosotros: 'habíamos encontrado', vosotros: 'habíais encontrado', 'ellos/ellas': 'habían encontrado' },
      futuro_simple: { yo: 'encontraré', tú: 'encontrarás', 'él/ella': 'encontrará', nosotros: 'encontraremos', vosotros: 'encontraréis', 'ellos/ellas': 'encontrarán' },
      futuro_perfecto: { yo: 'habré encontrado', tú: 'habrás encontrado', 'él/ella': 'habrá encontrado', nosotros: 'habremos encontrado', vosotros: 'habréis encontrado', 'ellos/ellas': 'habrán encontrado' },
      condicional_simple: { yo: 'encontraría', tú: 'encontrarías', 'él/ella': 'encontraría', nosotros: 'encontraríamos', vosotros: 'encontraríais', 'ellos/ellas': 'encontrarían' },
      condicional_perfecto: { yo: 'habría encontrado', tú: 'habrías encontrado', 'él/ella': 'habría encontrado', nosotros: 'habríamos encontrado', vosotros: 'habríais encontrado', 'ellos/ellas': 'habrían encontrado' },
      subjuntivo_presente: { yo: 'encuentre', tú: 'encuentres', 'él/ella': 'encuentre', nosotros: 'encontremos', vosotros: 'encontréis', 'ellos/ellas': 'encuentren' },
      subjuntivo_imperfecto: { yo: 'encontrara', tú: 'encontraras', 'él/ella': 'encontrara', nosotros: 'encontráramos', vosotros: 'encontrarais', 'ellos/ellas': 'encontraran' },
      subjuntivo_perfecto: { yo: 'haya encontrado', tú: 'hayas encontrado', 'él/ella': 'haya encontrado', nosotros: 'hayamos encontrado', vosotros: 'hayáis encontrado', 'ellos/ellas': 'hayan encontrado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera encontrado', tú: 'hubieras encontrado', 'él/ella': 'hubiera encontrado', nosotros: 'hubiéramos encontrado', vosotros: 'hubierais encontrado', 'ellos/ellas': 'hubieran encontrado' },
      imperativo_afirmativo: { tú: 'encuentra', usted: 'encuentre', nosotros: 'encontremos', vosotros: 'encontrad', ustedes: 'encuentren' },
      imperativo_negativo: { tú: 'no encuentres', usted: 'no encuentre', nosotros: 'no encontremos', vosotros: 'no encontréis', ustedes: 'no encuentren' },
    },
  },

  // ============================================================
  // LLEVAR (regular -ar)
  // ============================================================
  {
    infinitive: 'llevar',
    translation: { en: 'to carry / to wear', es: 'llevar', fr: 'porter', de: 'tragen' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'llevo', tú: 'llevas', 'él/ella': 'lleva', nosotros: 'llevamos', vosotros: 'lleváis', 'ellos/ellas': 'llevan' },
      presente_continuo: { yo: 'estoy llevando', tú: 'estás llevando', 'él/ella': 'está llevando', nosotros: 'estamos llevando', vosotros: 'estáis llevando', 'ellos/ellas': 'están llevando' },
      preterito_indefinido: { yo: 'llevé', tú: 'llevaste', 'él/ella': 'llevó', nosotros: 'llevamos', vosotros: 'llevasteis', 'ellos/ellas': 'llevaron' },
      preterito_imperfecto: { yo: 'llevaba', tú: 'llevabas', 'él/ella': 'llevaba', nosotros: 'llevábamos', vosotros: 'llevabais', 'ellos/ellas': 'llevaban' },
      preterito_perfecto: { yo: 'he llevado', tú: 'has llevado', 'él/ella': 'ha llevado', nosotros: 'hemos llevado', vosotros: 'habéis llevado', 'ellos/ellas': 'han llevado' },
      preterito_pluscuamperfecto: { yo: 'había llevado', tú: 'habías llevado', 'él/ella': 'había llevado', nosotros: 'habíamos llevado', vosotros: 'habíais llevado', 'ellos/ellas': 'habían llevado' },
      futuro_simple: { yo: 'llevaré', tú: 'llevarás', 'él/ella': 'llevará', nosotros: 'llevaremos', vosotros: 'llevaréis', 'ellos/ellas': 'llevarán' },
      futuro_perfecto: { yo: 'habré llevado', tú: 'habrás llevado', 'él/ella': 'habrá llevado', nosotros: 'habremos llevado', vosotros: 'habréis llevado', 'ellos/ellas': 'habrán llevado' },
      condicional_simple: { yo: 'llevaría', tú: 'llevarías', 'él/ella': 'llevaría', nosotros: 'llevaríamos', vosotros: 'llevaríais', 'ellos/ellas': 'llevarían' },
      condicional_perfecto: { yo: 'habría llevado', tú: 'habrías llevado', 'él/ella': 'habría llevado', nosotros: 'habríamos llevado', vosotros: 'habríais llevado', 'ellos/ellas': 'habrían llevado' },
      subjuntivo_presente: { yo: 'lleve', tú: 'lleves', 'él/ella': 'lleve', nosotros: 'llevemos', vosotros: 'llevéis', 'ellos/ellas': 'lleven' },
      subjuntivo_imperfecto: { yo: 'llevara', tú: 'llevaras', 'él/ella': 'llevara', nosotros: 'lleváramos', vosotros: 'llevarais', 'ellos/ellas': 'llevaran' },
      subjuntivo_perfecto: { yo: 'haya llevado', tú: 'hayas llevado', 'él/ella': 'haya llevado', nosotros: 'hayamos llevado', vosotros: 'hayáis llevado', 'ellos/ellas': 'hayan llevado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera llevado', tú: 'hubieras llevado', 'él/ella': 'hubiera llevado', nosotros: 'hubiéramos llevado', vosotros: 'hubierais llevado', 'ellos/ellas': 'hubieran llevado' },
      imperativo_afirmativo: { tú: 'lleva', usted: 'lleve', nosotros: 'llevemos', vosotros: 'llevad', ustedes: 'lleven' },
      imperativo_negativo: { tú: 'no lleves', usted: 'no lleve', nosotros: 'no llevemos', vosotros: 'no llevéis', ustedes: 'no lleven' },
    },
  },

  // ============================================================
  // LLAMAR (regular -ar)
  // ============================================================
  {
    infinitive: 'llamar',
    translation: { en: 'to call', es: 'llamar', fr: 'appeler', de: 'rufen' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'llamo', tú: 'llamas', 'él/ella': 'llama', nosotros: 'llamamos', vosotros: 'llamáis', 'ellos/ellas': 'llaman' },
      presente_continuo: { yo: 'estoy llamando', tú: 'estás llamando', 'él/ella': 'está llamando', nosotros: 'estamos llamando', vosotros: 'estáis llamando', 'ellos/ellas': 'están llamando' },
      preterito_indefinido: { yo: 'llamé', tú: 'llamaste', 'él/ella': 'llamó', nosotros: 'llamamos', vosotros: 'llamasteis', 'ellos/ellas': 'llamaron' },
      preterito_imperfecto: { yo: 'llamaba', tú: 'llamabas', 'él/ella': 'llamaba', nosotros: 'llamábamos', vosotros: 'llamabais', 'ellos/ellas': 'llamaban' },
      preterito_perfecto: { yo: 'he llamado', tú: 'has llamado', 'él/ella': 'ha llamado', nosotros: 'hemos llamado', vosotros: 'habéis llamado', 'ellos/ellas': 'han llamado' },
      preterito_pluscuamperfecto: { yo: 'había llamado', tú: 'habías llamado', 'él/ella': 'había llamado', nosotros: 'habíamos llamado', vosotros: 'habíais llamado', 'ellos/ellas': 'habían llamado' },
      futuro_simple: { yo: 'llamaré', tú: 'llamarás', 'él/ella': 'llamará', nosotros: 'llamaremos', vosotros: 'llamaréis', 'ellos/ellas': 'llamarán' },
      futuro_perfecto: { yo: 'habré llamado', tú: 'habrás llamado', 'él/ella': 'habrá llamado', nosotros: 'habremos llamado', vosotros: 'habréis llamado', 'ellos/ellas': 'habrán llamado' },
      condicional_simple: { yo: 'llamaría', tú: 'llamarías', 'él/ella': 'llamaría', nosotros: 'llamaríamos', vosotros: 'llamaríais', 'ellos/ellas': 'llamarían' },
      condicional_perfecto: { yo: 'habría llamado', tú: 'habrías llamado', 'él/ella': 'habría llamado', nosotros: 'habríamos llamado', vosotros: 'habríais llamado', 'ellos/ellas': 'habrían llamado' },
      subjuntivo_presente: { yo: 'llame', tú: 'llames', 'él/ella': 'llame', nosotros: 'llamemos', vosotros: 'llaméis', 'ellos/ellas': 'llamen' },
      subjuntivo_imperfecto: { yo: 'llamara', tú: 'llamaras', 'él/ella': 'llamara', nosotros: 'llamáramos', vosotros: 'llamarais', 'ellos/ellas': 'llamaran' },
      subjuntivo_perfecto: { yo: 'haya llamado', tú: 'hayas llamado', 'él/ella': 'haya llamado', nosotros: 'hayamos llamado', vosotros: 'hayáis llamado', 'ellos/ellas': 'hayan llamado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera llamado', tú: 'hubieras llamado', 'él/ella': 'hubiera llamado', nosotros: 'hubiéramos llamado', vosotros: 'hubierais llamado', 'ellos/ellas': 'hubieran llamado' },
      imperativo_afirmativo: { tú: 'llama', usted: 'llame', nosotros: 'llamemos', vosotros: 'llamad', ustedes: 'llamen' },
      imperativo_negativo: { tú: 'no llames', usted: 'no llame', nosotros: 'no llamemos', vosotros: 'no llaméis', ustedes: 'no llamen' },
    },
  },

  // ============================================================
  // CREER (irregular — spelling change: y in 3rd person preterite)
  // ============================================================
  {
    infinitive: 'creer',
    translation: { en: 'to believe', es: 'creer', fr: 'croire', de: 'glauben' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'creo', tú: 'crees', 'él/ella': 'cree', nosotros: 'creemos', vosotros: 'creéis', 'ellos/ellas': 'creen' },
      presente_continuo: { yo: 'estoy creyendo', tú: 'estás creyendo', 'él/ella': 'está creyendo', nosotros: 'estamos creyendo', vosotros: 'estáis creyendo', 'ellos/ellas': 'están creyendo' },
      preterito_indefinido: { yo: 'creí', tú: 'creíste', 'él/ella': 'creyó', nosotros: 'creímos', vosotros: 'creísteis', 'ellos/ellas': 'creyeron' },
      preterito_imperfecto: { yo: 'creía', tú: 'creías', 'él/ella': 'creía', nosotros: 'creíamos', vosotros: 'creíais', 'ellos/ellas': 'creían' },
      preterito_perfecto: { yo: 'he creído', tú: 'has creído', 'él/ella': 'ha creído', nosotros: 'hemos creído', vosotros: 'habéis creído', 'ellos/ellas': 'han creído' },
      preterito_pluscuamperfecto: { yo: 'había creído', tú: 'habías creído', 'él/ella': 'había creído', nosotros: 'habíamos creído', vosotros: 'habíais creído', 'ellos/ellas': 'habían creído' },
      futuro_simple: { yo: 'creeré', tú: 'creerás', 'él/ella': 'creerá', nosotros: 'creeremos', vosotros: 'creeréis', 'ellos/ellas': 'creerán' },
      futuro_perfecto: { yo: 'habré creído', tú: 'habrás creído', 'él/ella': 'habrá creído', nosotros: 'habremos creído', vosotros: 'habréis creído', 'ellos/ellas': 'habrán creído' },
      condicional_simple: { yo: 'creería', tú: 'creerías', 'él/ella': 'creería', nosotros: 'creeríamos', vosotros: 'creeríais', 'ellos/ellas': 'creerían' },
      condicional_perfecto: { yo: 'habría creído', tú: 'habrías creído', 'él/ella': 'habría creído', nosotros: 'habríamos creído', vosotros: 'habríais creído', 'ellos/ellas': 'habrían creído' },
      subjuntivo_presente: { yo: 'crea', tú: 'creas', 'él/ella': 'crea', nosotros: 'creamos', vosotros: 'creáis', 'ellos/ellas': 'crean' },
      subjuntivo_imperfecto: { yo: 'creyera', tú: 'creyeras', 'él/ella': 'creyera', nosotros: 'creyéramos', vosotros: 'creyerais', 'ellos/ellas': 'creyeran' },
      subjuntivo_perfecto: { yo: 'haya creído', tú: 'hayas creído', 'él/ella': 'haya creído', nosotros: 'hayamos creído', vosotros: 'hayáis creído', 'ellos/ellas': 'hayan creído' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera creído', tú: 'hubieras creído', 'él/ella': 'hubiera creído', nosotros: 'hubiéramos creído', vosotros: 'hubierais creído', 'ellos/ellas': 'hubieran creído' },
      imperativo_afirmativo: { tú: 'cree', usted: 'crea', nosotros: 'creamos', vosotros: 'creed', ustedes: 'crean' },
      imperativo_negativo: { tú: 'no creas', usted: 'no crea', nosotros: 'no creamos', vosotros: 'no creáis', ustedes: 'no crean' },
    },
  },

  // ============================================================
  // SEGUIR (irregular — e→i stem change, go-verb: sigo)
  // ============================================================
  {
    infinitive: 'seguir',
    translation: { en: 'to follow / to continue', es: 'seguir', fr: 'suivre', de: 'folgen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'sigo', tú: 'sigues', 'él/ella': 'sigue', nosotros: 'seguimos', vosotros: 'seguís', 'ellos/ellas': 'siguen' },
      presente_continuo: { yo: 'estoy siguiendo', tú: 'estás siguiendo', 'él/ella': 'está siguiendo', nosotros: 'estamos siguiendo', vosotros: 'estáis siguiendo', 'ellos/ellas': 'están siguiendo' },
      preterito_indefinido: { yo: 'seguí', tú: 'seguiste', 'él/ella': 'siguió', nosotros: 'seguimos', vosotros: 'seguisteis', 'ellos/ellas': 'siguieron' },
      preterito_imperfecto: { yo: 'seguía', tú: 'seguías', 'él/ella': 'seguía', nosotros: 'seguíamos', vosotros: 'seguíais', 'ellos/ellas': 'seguían' },
      preterito_perfecto: { yo: 'he seguido', tú: 'has seguido', 'él/ella': 'ha seguido', nosotros: 'hemos seguido', vosotros: 'habéis seguido', 'ellos/ellas': 'han seguido' },
      preterito_pluscuamperfecto: { yo: 'había seguido', tú: 'habías seguido', 'él/ella': 'había seguido', nosotros: 'habíamos seguido', vosotros: 'habíais seguido', 'ellos/ellas': 'habían seguido' },
      futuro_simple: { yo: 'seguiré', tú: 'seguirás', 'él/ella': 'seguirá', nosotros: 'seguiremos', vosotros: 'seguiréis', 'ellos/ellas': 'seguirán' },
      futuro_perfecto: { yo: 'habré seguido', tú: 'habrás seguido', 'él/ella': 'habrá seguido', nosotros: 'habremos seguido', vosotros: 'habréis seguido', 'ellos/ellas': 'habrán seguido' },
      condicional_simple: { yo: 'seguiría', tú: 'seguirías', 'él/ella': 'seguiría', nosotros: 'seguiríamos', vosotros: 'seguiríais', 'ellos/ellas': 'seguirían' },
      condicional_perfecto: { yo: 'habría seguido', tú: 'habrías seguido', 'él/ella': 'habría seguido', nosotros: 'habríamos seguido', vosotros: 'habríais seguido', 'ellos/ellas': 'habrían seguido' },
      subjuntivo_presente: { yo: 'siga', tú: 'sigas', 'él/ella': 'siga', nosotros: 'sigamos', vosotros: 'sigáis', 'ellos/ellas': 'sigan' },
      subjuntivo_imperfecto: { yo: 'siguiera', tú: 'siguieras', 'él/ella': 'siguiera', nosotros: 'siguiéramos', vosotros: 'siguierais', 'ellos/ellas': 'siguieran' },
      subjuntivo_perfecto: { yo: 'haya seguido', tú: 'hayas seguido', 'él/ella': 'haya seguido', nosotros: 'hayamos seguido', vosotros: 'hayáis seguido', 'ellos/ellas': 'hayan seguido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera seguido', tú: 'hubieras seguido', 'él/ella': 'hubiera seguido', nosotros: 'hubiéramos seguido', vosotros: 'hubierais seguido', 'ellos/ellas': 'hubieran seguido' },
      imperativo_afirmativo: { tú: 'sigue', usted: 'siga', nosotros: 'sigamos', vosotros: 'seguid', ustedes: 'sigan' },
      imperativo_negativo: { tú: 'no sigas', usted: 'no siga', nosotros: 'no sigamos', vosotros: 'no sigáis', ustedes: 'no sigan' },
    },
  },

  // ============================================================
  // PARECER (irregular — -zco in yo present)
  // ============================================================
  {
    infinitive: 'parecer',
    translation: { en: 'to seem / to appear', es: 'parecer', fr: 'paraître', de: 'scheinen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'parezco', tú: 'pareces', 'él/ella': 'parece', nosotros: 'parecemos', vosotros: 'parecéis', 'ellos/ellas': 'parecen' },
      presente_continuo: { yo: 'estoy pareciendo', tú: 'estás pareciendo', 'él/ella': 'está pareciendo', nosotros: 'estamos pareciendo', vosotros: 'estáis pareciendo', 'ellos/ellas': 'están pareciendo' },
      preterito_indefinido: { yo: 'parecí', tú: 'pareciste', 'él/ella': 'pareció', nosotros: 'parecimos', vosotros: 'parecisteis', 'ellos/ellas': 'parecieron' },
      preterito_imperfecto: { yo: 'parecía', tú: 'parecías', 'él/ella': 'parecía', nosotros: 'parecíamos', vosotros: 'parecíais', 'ellos/ellas': 'parecían' },
      preterito_perfecto: { yo: 'he parecido', tú: 'has parecido', 'él/ella': 'ha parecido', nosotros: 'hemos parecido', vosotros: 'habéis parecido', 'ellos/ellas': 'han parecido' },
      preterito_pluscuamperfecto: { yo: 'había parecido', tú: 'habías parecido', 'él/ella': 'había parecido', nosotros: 'habíamos parecido', vosotros: 'habíais parecido', 'ellos/ellas': 'habían parecido' },
      futuro_simple: { yo: 'pareceré', tú: 'parecerás', 'él/ella': 'parecerá', nosotros: 'pareceremos', vosotros: 'pareceréis', 'ellos/ellas': 'parecerán' },
      futuro_perfecto: { yo: 'habré parecido', tú: 'habrás parecido', 'él/ella': 'habrá parecido', nosotros: 'habremos parecido', vosotros: 'habréis parecido', 'ellos/ellas': 'habrán parecido' },
      condicional_simple: { yo: 'parecería', tú: 'parecerías', 'él/ella': 'parecería', nosotros: 'pareceríamos', vosotros: 'pareceríais', 'ellos/ellas': 'parecerían' },
      condicional_perfecto: { yo: 'habría parecido', tú: 'habrías parecido', 'él/ella': 'habría parecido', nosotros: 'habríamos parecido', vosotros: 'habríais parecido', 'ellos/ellas': 'habrían parecido' },
      subjuntivo_presente: { yo: 'parezca', tú: 'parezcas', 'él/ella': 'parezca', nosotros: 'parezcamos', vosotros: 'parezcáis', 'ellos/ellas': 'parezcan' },
      subjuntivo_imperfecto: { yo: 'pareciera', tú: 'parecieras', 'él/ella': 'pareciera', nosotros: 'pareciéramos', vosotros: 'parecierais', 'ellos/ellas': 'parecieran' },
      subjuntivo_perfecto: { yo: 'haya parecido', tú: 'hayas parecido', 'él/ella': 'haya parecido', nosotros: 'hayamos parecido', vosotros: 'hayáis parecido', 'ellos/ellas': 'hayan parecido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera parecido', tú: 'hubieras parecido', 'él/ella': 'hubiera parecido', nosotros: 'hubiéramos parecido', vosotros: 'hubierais parecido', 'ellos/ellas': 'hubieran parecido' },
      imperativo_afirmativo: { tú: 'parece', usted: 'parezca', nosotros: 'parezcamos', vosotros: 'pareced', ustedes: 'parezcan' },
      imperativo_negativo: { tú: 'no parezcas', usted: 'no parezca', nosotros: 'no parezcamos', vosotros: 'no parezcáis', ustedes: 'no parezcan' },
    },
  },

  // ============================================================
  // QUEDAR (regular -ar)
  // ============================================================
  {
    infinitive: 'quedar',
    translation: { en: 'to stay / to remain', es: 'quedar', fr: 'rester', de: 'bleiben' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'quedo', tú: 'quedas', 'él/ella': 'queda', nosotros: 'quedamos', vosotros: 'quedáis', 'ellos/ellas': 'quedan' },
      presente_continuo: { yo: 'estoy quedando', tú: 'estás quedando', 'él/ella': 'está quedando', nosotros: 'estamos quedando', vosotros: 'estáis quedando', 'ellos/ellas': 'están quedando' },
      preterito_indefinido: { yo: 'quedé', tú: 'quedaste', 'él/ella': 'quedó', nosotros: 'quedamos', vosotros: 'quedasteis', 'ellos/ellas': 'quedaron' },
      preterito_imperfecto: { yo: 'quedaba', tú: 'quedabas', 'él/ella': 'quedaba', nosotros: 'quedábamos', vosotros: 'quedabais', 'ellos/ellas': 'quedaban' },
      preterito_perfecto: { yo: 'he quedado', tú: 'has quedado', 'él/ella': 'ha quedado', nosotros: 'hemos quedado', vosotros: 'habéis quedado', 'ellos/ellas': 'han quedado' },
      preterito_pluscuamperfecto: { yo: 'había quedado', tú: 'habías quedado', 'él/ella': 'había quedado', nosotros: 'habíamos quedado', vosotros: 'habíais quedado', 'ellos/ellas': 'habían quedado' },
      futuro_simple: { yo: 'quedaré', tú: 'quedarás', 'él/ella': 'quedará', nosotros: 'quedaremos', vosotros: 'quedaréis', 'ellos/ellas': 'quedarán' },
      futuro_perfecto: { yo: 'habré quedado', tú: 'habrás quedado', 'él/ella': 'habrá quedado', nosotros: 'habremos quedado', vosotros: 'habréis quedado', 'ellos/ellas': 'habrán quedado' },
      condicional_simple: { yo: 'quedaría', tú: 'quedarías', 'él/ella': 'quedaría', nosotros: 'quedaríamos', vosotros: 'quedaríais', 'ellos/ellas': 'quedarían' },
      condicional_perfecto: { yo: 'habría quedado', tú: 'habrías quedado', 'él/ella': 'habría quedado', nosotros: 'habríamos quedado', vosotros: 'habríais quedado', 'ellos/ellas': 'habrían quedado' },
      subjuntivo_presente: { yo: 'quede', tú: 'quedes', 'él/ella': 'quede', nosotros: 'quedemos', vosotros: 'quedéis', 'ellos/ellas': 'queden' },
      subjuntivo_imperfecto: { yo: 'quedara', tú: 'quedaras', 'él/ella': 'quedara', nosotros: 'quedáramos', vosotros: 'quedarais', 'ellos/ellas': 'quedaran' },
      subjuntivo_perfecto: { yo: 'haya quedado', tú: 'hayas quedado', 'él/ella': 'haya quedado', nosotros: 'hayamos quedado', vosotros: 'hayáis quedado', 'ellos/ellas': 'hayan quedado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera quedado', tú: 'hubieras quedado', 'él/ella': 'hubiera quedado', nosotros: 'hubiéramos quedado', vosotros: 'hubierais quedado', 'ellos/ellas': 'hubieran quedado' },
      imperativo_afirmativo: { tú: 'queda', usted: 'quede', nosotros: 'quedemos', vosotros: 'quedad', ustedes: 'queden' },
      imperativo_negativo: { tú: 'no quedes', usted: 'no quede', nosotros: 'no quedemos', vosotros: 'no quedéis', ustedes: 'no queden' },
    },
  },

  // ============================================================
  // PASAR (regular -ar)
  // ============================================================
  {
    infinitive: 'pasar',
    translation: { en: 'to pass / to happen', es: 'pasar', fr: 'passer', de: 'passieren' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'paso', tú: 'pasas', 'él/ella': 'pasa', nosotros: 'pasamos', vosotros: 'pasáis', 'ellos/ellas': 'pasan' },
      presente_continuo: { yo: 'estoy pasando', tú: 'estás pasando', 'él/ella': 'está pasando', nosotros: 'estamos pasando', vosotros: 'estáis pasando', 'ellos/ellas': 'están pasando' },
      preterito_indefinido: { yo: 'pasé', tú: 'pasaste', 'él/ella': 'pasó', nosotros: 'pasamos', vosotros: 'pasasteis', 'ellos/ellas': 'pasaron' },
      preterito_imperfecto: { yo: 'pasaba', tú: 'pasabas', 'él/ella': 'pasaba', nosotros: 'pasábamos', vosotros: 'pasabais', 'ellos/ellas': 'pasaban' },
      preterito_perfecto: { yo: 'he pasado', tú: 'has pasado', 'él/ella': 'ha pasado', nosotros: 'hemos pasado', vosotros: 'habéis pasado', 'ellos/ellas': 'han pasado' },
      preterito_pluscuamperfecto: { yo: 'había pasado', tú: 'habías pasado', 'él/ella': 'había pasado', nosotros: 'habíamos pasado', vosotros: 'habíais pasado', 'ellos/ellas': 'habían pasado' },
      futuro_simple: { yo: 'pasaré', tú: 'pasarás', 'él/ella': 'pasará', nosotros: 'pasaremos', vosotros: 'pasaréis', 'ellos/ellas': 'pasarán' },
      futuro_perfecto: { yo: 'habré pasado', tú: 'habrás pasado', 'él/ella': 'habrá pasado', nosotros: 'habremos pasado', vosotros: 'habréis pasado', 'ellos/ellas': 'habrán pasado' },
      condicional_simple: { yo: 'pasaría', tú: 'pasarías', 'él/ella': 'pasaría', nosotros: 'pasaríamos', vosotros: 'pasaríais', 'ellos/ellas': 'pasarían' },
      condicional_perfecto: { yo: 'habría pasado', tú: 'habrías pasado', 'él/ella': 'habría pasado', nosotros: 'habríamos pasado', vosotros: 'habríais pasado', 'ellos/ellas': 'habrían pasado' },
      subjuntivo_presente: { yo: 'pase', tú: 'pases', 'él/ella': 'pase', nosotros: 'pasemos', vosotros: 'paséis', 'ellos/ellas': 'pasen' },
      subjuntivo_imperfecto: { yo: 'pasara', tú: 'pasaras', 'él/ella': 'pasara', nosotros: 'pasáramos', vosotros: 'pasarais', 'ellos/ellas': 'pasaran' },
      subjuntivo_perfecto: { yo: 'haya pasado', tú: 'hayas pasado', 'él/ella': 'haya pasado', nosotros: 'hayamos pasado', vosotros: 'hayáis pasado', 'ellos/ellas': 'hayan pasado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera pasado', tú: 'hubieras pasado', 'él/ella': 'hubiera pasado', nosotros: 'hubiéramos pasado', vosotros: 'hubierais pasado', 'ellos/ellas': 'hubieran pasado' },
      imperativo_afirmativo: { tú: 'pasa', usted: 'pase', nosotros: 'pasemos', vosotros: 'pasad', ustedes: 'pasen' },
      imperativo_negativo: { tú: 'no pases', usted: 'no pase', nosotros: 'no pasemos', vosotros: 'no paséis', ustedes: 'no pasen' },
    },
  },

  // ============================================================
  // MIRAR (regular -ar)
  // ============================================================
  {
    infinitive: 'mirar',
    translation: { en: 'to look / to watch', es: 'mirar', fr: 'regarder', de: 'schauen' },
    isIrregular: false,
    conjugations: {
      presente: { yo: 'miro', tú: 'miras', 'él/ella': 'mira', nosotros: 'miramos', vosotros: 'miráis', 'ellos/ellas': 'miran' },
      presente_continuo: { yo: 'estoy mirando', tú: 'estás mirando', 'él/ella': 'está mirando', nosotros: 'estamos mirando', vosotros: 'estáis mirando', 'ellos/ellas': 'están mirando' },
      preterito_indefinido: { yo: 'miré', tú: 'miraste', 'él/ella': 'miró', nosotros: 'miramos', vosotros: 'mirasteis', 'ellos/ellas': 'miraron' },
      preterito_imperfecto: { yo: 'miraba', tú: 'mirabas', 'él/ella': 'miraba', nosotros: 'mirábamos', vosotros: 'mirabais', 'ellos/ellas': 'miraban' },
      preterito_perfecto: { yo: 'he mirado', tú: 'has mirado', 'él/ella': 'ha mirado', nosotros: 'hemos mirado', vosotros: 'habéis mirado', 'ellos/ellas': 'han mirado' },
      preterito_pluscuamperfecto: { yo: 'había mirado', tú: 'habías mirado', 'él/ella': 'había mirado', nosotros: 'habíamos mirado', vosotros: 'habíais mirado', 'ellos/ellas': 'habían mirado' },
      futuro_simple: { yo: 'miraré', tú: 'mirarás', 'él/ella': 'mirará', nosotros: 'miraremos', vosotros: 'miraréis', 'ellos/ellas': 'mirarán' },
      futuro_perfecto: { yo: 'habré mirado', tú: 'habrás mirado', 'él/ella': 'habrá mirado', nosotros: 'habremos mirado', vosotros: 'habréis mirado', 'ellos/ellas': 'habrán mirado' },
      condicional_simple: { yo: 'miraría', tú: 'mirarías', 'él/ella': 'miraría', nosotros: 'miraríamos', vosotros: 'miraríais', 'ellos/ellas': 'mirarían' },
      condicional_perfecto: { yo: 'habría mirado', tú: 'habrías mirado', 'él/ella': 'habría mirado', nosotros: 'habríamos mirado', vosotros: 'habríais mirado', 'ellos/ellas': 'habrían mirado' },
      subjuntivo_presente: { yo: 'mire', tú: 'mires', 'él/ella': 'mire', nosotros: 'miremos', vosotros: 'miréis', 'ellos/ellas': 'miren' },
      subjuntivo_imperfecto: { yo: 'mirara', tú: 'miraras', 'él/ella': 'mirara', nosotros: 'miráramos', vosotros: 'mirarais', 'ellos/ellas': 'miraran' },
      subjuntivo_perfecto: { yo: 'haya mirado', tú: 'hayas mirado', 'él/ella': 'haya mirado', nosotros: 'hayamos mirado', vosotros: 'hayáis mirado', 'ellos/ellas': 'hayan mirado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera mirado', tú: 'hubieras mirado', 'él/ella': 'hubiera mirado', nosotros: 'hubiéramos mirado', vosotros: 'hubierais mirado', 'ellos/ellas': 'hubieran mirado' },
      imperativo_afirmativo: { tú: 'mira', usted: 'mire', nosotros: 'miremos', vosotros: 'mirad', ustedes: 'miren' },
      imperativo_negativo: { tú: 'no mires', usted: 'no mire', nosotros: 'no miremos', vosotros: 'no miréis', ustedes: 'no miren' },
    },
  },

  // ============================================================
  // CONTAR (irregular — o→ue stem change)
  // ============================================================
  {
    infinitive: 'contar',
    translation: { en: 'to count / to tell', es: 'contar', fr: 'compter / raconter', de: 'zählen / erzählen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'cuento', tú: 'cuentas', 'él/ella': 'cuenta', nosotros: 'contamos', vosotros: 'contáis', 'ellos/ellas': 'cuentan' },
      presente_continuo: { yo: 'estoy contando', tú: 'estás contando', 'él/ella': 'está contando', nosotros: 'estamos contando', vosotros: 'estáis contando', 'ellos/ellas': 'están contando' },
      preterito_indefinido: { yo: 'conté', tú: 'contaste', 'él/ella': 'contó', nosotros: 'contamos', vosotros: 'contasteis', 'ellos/ellas': 'contaron' },
      preterito_imperfecto: { yo: 'contaba', tú: 'contabas', 'él/ella': 'contaba', nosotros: 'contábamos', vosotros: 'contabais', 'ellos/ellas': 'contaban' },
      preterito_perfecto: { yo: 'he contado', tú: 'has contado', 'él/ella': 'ha contado', nosotros: 'hemos contado', vosotros: 'habéis contado', 'ellos/ellas': 'han contado' },
      preterito_pluscuamperfecto: { yo: 'había contado', tú: 'habías contado', 'él/ella': 'había contado', nosotros: 'habíamos contado', vosotros: 'habíais contado', 'ellos/ellas': 'habían contado' },
      futuro_simple: { yo: 'contaré', tú: 'contarás', 'él/ella': 'contará', nosotros: 'contaremos', vosotros: 'contaréis', 'ellos/ellas': 'contarán' },
      futuro_perfecto: { yo: 'habré contado', tú: 'habrás contado', 'él/ella': 'habrá contado', nosotros: 'habremos contado', vosotros: 'habréis contado', 'ellos/ellas': 'habrán contado' },
      condicional_simple: { yo: 'contaría', tú: 'contarías', 'él/ella': 'contaría', nosotros: 'contaríamos', vosotros: 'contaríais', 'ellos/ellas': 'contarían' },
      condicional_perfecto: { yo: 'habría contado', tú: 'habrías contado', 'él/ella': 'habría contado', nosotros: 'habríamos contado', vosotros: 'habríais contado', 'ellos/ellas': 'habrían contado' },
      subjuntivo_presente: { yo: 'cuente', tú: 'cuentes', 'él/ella': 'cuente', nosotros: 'contemos', vosotros: 'contéis', 'ellos/ellas': 'cuenten' },
      subjuntivo_imperfecto: { yo: 'contara', tú: 'contaras', 'él/ella': 'contara', nosotros: 'contáramos', vosotros: 'contarais', 'ellos/ellas': 'contaran' },
      subjuntivo_perfecto: { yo: 'haya contado', tú: 'hayas contado', 'él/ella': 'haya contado', nosotros: 'hayamos contado', vosotros: 'hayáis contado', 'ellos/ellas': 'hayan contado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera contado', tú: 'hubieras contado', 'él/ella': 'hubiera contado', nosotros: 'hubiéramos contado', vosotros: 'hubierais contado', 'ellos/ellas': 'hubieran contado' },
      imperativo_afirmativo: { tú: 'cuenta', usted: 'cuente', nosotros: 'contemos', vosotros: 'contad', ustedes: 'cuenten' },
      imperativo_negativo: { tú: 'no cuentes', usted: 'no cuente', nosotros: 'no contemos', vosotros: 'no contéis', ustedes: 'no cuenten' },
    },
  },

  // ============================================================
  // CAER (irregular — caigo yo present, y in preterite 3rd)
  // ============================================================
  {
    infinitive: 'caer',
    translation: { en: 'to fall', es: 'caer', fr: 'tomber', de: 'fallen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'caigo', tú: 'caes', 'él/ella': 'cae', nosotros: 'caemos', vosotros: 'caéis', 'ellos/ellas': 'caen' },
      presente_continuo: { yo: 'estoy cayendo', tú: 'estás cayendo', 'él/ella': 'está cayendo', nosotros: 'estamos cayendo', vosotros: 'estáis cayendo', 'ellos/ellas': 'están cayendo' },
      preterito_indefinido: { yo: 'caí', tú: 'caíste', 'él/ella': 'cayó', nosotros: 'caímos', vosotros: 'caísteis', 'ellos/ellas': 'cayeron' },
      preterito_imperfecto: { yo: 'caía', tú: 'caías', 'él/ella': 'caía', nosotros: 'caíamos', vosotros: 'caíais', 'ellos/ellas': 'caían' },
      preterito_perfecto: { yo: 'he caído', tú: 'has caído', 'él/ella': 'ha caído', nosotros: 'hemos caído', vosotros: 'habéis caído', 'ellos/ellas': 'han caído' },
      preterito_pluscuamperfecto: { yo: 'había caído', tú: 'habías caído', 'él/ella': 'había caído', nosotros: 'habíamos caído', vosotros: 'habíais caído', 'ellos/ellas': 'habían caído' },
      futuro_simple: { yo: 'caeré', tú: 'caerás', 'él/ella': 'caerá', nosotros: 'caeremos', vosotros: 'caeréis', 'ellos/ellas': 'caerán' },
      futuro_perfecto: { yo: 'habré caído', tú: 'habrás caído', 'él/ella': 'habrá caído', nosotros: 'habremos caído', vosotros: 'habréis caído', 'ellos/ellas': 'habrán caído' },
      condicional_simple: { yo: 'caería', tú: 'caerías', 'él/ella': 'caería', nosotros: 'caeríamos', vosotros: 'caeríais', 'ellos/ellas': 'caerían' },
      condicional_perfecto: { yo: 'habría caído', tú: 'habrías caído', 'él/ella': 'habría caído', nosotros: 'habríamos caído', vosotros: 'habríais caído', 'ellos/ellas': 'habrían caído' },
      subjuntivo_presente: { yo: 'caiga', tú: 'caigas', 'él/ella': 'caiga', nosotros: 'caigamos', vosotros: 'caigáis', 'ellos/ellas': 'caigan' },
      subjuntivo_imperfecto: { yo: 'cayera', tú: 'cayeras', 'él/ella': 'cayera', nosotros: 'cayéramos', vosotros: 'cayerais', 'ellos/ellas': 'cayeran' },
      subjuntivo_perfecto: { yo: 'haya caído', tú: 'hayas caído', 'él/ella': 'haya caído', nosotros: 'hayamos caído', vosotros: 'hayáis caído', 'ellos/ellas': 'hayan caído' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera caído', tú: 'hubieras caído', 'él/ella': 'hubiera caído', nosotros: 'hubiéramos caído', vosotros: 'hubierais caído', 'ellos/ellas': 'hubieran caído' },
      imperativo_afirmativo: { tú: 'cae', usted: 'caiga', nosotros: 'caigamos', vosotros: 'caed', ustedes: 'caigan' },
      imperativo_negativo: { tú: 'no caigas', usted: 'no caiga', nosotros: 'no caigamos', vosotros: 'no caigáis', ustedes: 'no caigan' },
    },
  },

  // ============================================================
  // PEDIR (irregular — e→i stem change throughout)
  // ============================================================
  {
    infinitive: 'pedir',
    translation: { en: 'to ask for / to request', es: 'pedir', fr: 'demander', de: 'bitten' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'pido', tú: 'pides', 'él/ella': 'pide', nosotros: 'pedimos', vosotros: 'pedís', 'ellos/ellas': 'piden' },
      presente_continuo: { yo: 'estoy pidiendo', tú: 'estás pidiendo', 'él/ella': 'está pidiendo', nosotros: 'estamos pidiendo', vosotros: 'estáis pidiendo', 'ellos/ellas': 'están pidiendo' },
      preterito_indefinido: { yo: 'pedí', tú: 'pediste', 'él/ella': 'pidió', nosotros: 'pedimos', vosotros: 'pedisteis', 'ellos/ellas': 'pidieron' },
      preterito_imperfecto: { yo: 'pedía', tú: 'pedías', 'él/ella': 'pedía', nosotros: 'pedíamos', vosotros: 'pedíais', 'ellos/ellas': 'pedían' },
      preterito_perfecto: { yo: 'he pedido', tú: 'has pedido', 'él/ella': 'ha pedido', nosotros: 'hemos pedido', vosotros: 'habéis pedido', 'ellos/ellas': 'han pedido' },
      preterito_pluscuamperfecto: { yo: 'había pedido', tú: 'habías pedido', 'él/ella': 'había pedido', nosotros: 'habíamos pedido', vosotros: 'habíais pedido', 'ellos/ellas': 'habían pedido' },
      futuro_simple: { yo: 'pediré', tú: 'pedirás', 'él/ella': 'pedirá', nosotros: 'pediremos', vosotros: 'pediréis', 'ellos/ellas': 'pedirán' },
      futuro_perfecto: { yo: 'habré pedido', tú: 'habrás pedido', 'él/ella': 'habrá pedido', nosotros: 'habremos pedido', vosotros: 'habréis pedido', 'ellos/ellas': 'habrán pedido' },
      condicional_simple: { yo: 'pediría', tú: 'pedirías', 'él/ella': 'pediría', nosotros: 'pediríamos', vosotros: 'pediríais', 'ellos/ellas': 'pedirían' },
      condicional_perfecto: { yo: 'habría pedido', tú: 'habrías pedido', 'él/ella': 'habría pedido', nosotros: 'habríamos pedido', vosotros: 'habríais pedido', 'ellos/ellas': 'habrían pedido' },
      subjuntivo_presente: { yo: 'pida', tú: 'pidas', 'él/ella': 'pida', nosotros: 'pidamos', vosotros: 'pidáis', 'ellos/ellas': 'pidan' },
      subjuntivo_imperfecto: { yo: 'pidiera', tú: 'pidieras', 'él/ella': 'pidiera', nosotros: 'pidiéramos', vosotros: 'pidierais', 'ellos/ellas': 'pidieran' },
      subjuntivo_perfecto: { yo: 'haya pedido', tú: 'hayas pedido', 'él/ella': 'haya pedido', nosotros: 'hayamos pedido', vosotros: 'hayáis pedido', 'ellos/ellas': 'hayan pedido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera pedido', tú: 'hubieras pedido', 'él/ella': 'hubiera pedido', nosotros: 'hubiéramos pedido', vosotros: 'hubierais pedido', 'ellos/ellas': 'hubieran pedido' },
      imperativo_afirmativo: { tú: 'pide', usted: 'pida', nosotros: 'pidamos', vosotros: 'pedid', ustedes: 'pidan' },
      imperativo_negativo: { tú: 'no pidas', usted: 'no pida', nosotros: 'no pidamos', vosotros: 'no pidáis', ustedes: 'no pidan' },
    },
  },

  // ============================================================
  // ENTENDER (irregular — e→ie stem change)
  // ============================================================
  {
    infinitive: 'entender',
    translation: { en: 'to understand', es: 'entender', fr: 'comprendre', de: 'verstehen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'entiendo', tú: 'entiendes', 'él/ella': 'entiende', nosotros: 'entendemos', vosotros: 'entendéis', 'ellos/ellas': 'entienden' },
      presente_continuo: { yo: 'estoy entendiendo', tú: 'estás entendiendo', 'él/ella': 'está entendiendo', nosotros: 'estamos entendiendo', vosotros: 'estáis entendiendo', 'ellos/ellas': 'están entendiendo' },
      preterito_indefinido: { yo: 'entendí', tú: 'entendiste', 'él/ella': 'entendió', nosotros: 'entendimos', vosotros: 'entendisteis', 'ellos/ellas': 'entendieron' },
      preterito_imperfecto: { yo: 'entendía', tú: 'entendías', 'él/ella': 'entendía', nosotros: 'entendíamos', vosotros: 'entendíais', 'ellos/ellas': 'entendían' },
      preterito_perfecto: { yo: 'he entendido', tú: 'has entendido', 'él/ella': 'ha entendido', nosotros: 'hemos entendido', vosotros: 'habéis entendido', 'ellos/ellas': 'han entendido' },
      preterito_pluscuamperfecto: { yo: 'había entendido', tú: 'habías entendido', 'él/ella': 'había entendido', nosotros: 'habíamos entendido', vosotros: 'habíais entendido', 'ellos/ellas': 'habían entendido' },
      futuro_simple: { yo: 'entenderé', tú: 'entenderás', 'él/ella': 'entenderá', nosotros: 'entenderemos', vosotros: 'entenderéis', 'ellos/ellas': 'entenderán' },
      futuro_perfecto: { yo: 'habré entendido', tú: 'habrás entendido', 'él/ella': 'habrá entendido', nosotros: 'habremos entendido', vosotros: 'habréis entendido', 'ellos/ellas': 'habrán entendido' },
      condicional_simple: { yo: 'entendería', tú: 'entenderías', 'él/ella': 'entendería', nosotros: 'entenderíamos', vosotros: 'entenderíais', 'ellos/ellas': 'entenderían' },
      condicional_perfecto: { yo: 'habría entendido', tú: 'habrías entendido', 'él/ella': 'habría entendido', nosotros: 'habríamos entendido', vosotros: 'habríais entendido', 'ellos/ellas': 'habrían entendido' },
      subjuntivo_presente: { yo: 'entienda', tú: 'entiendas', 'él/ella': 'entienda', nosotros: 'entendamos', vosotros: 'entendáis', 'ellos/ellas': 'entiendan' },
      subjuntivo_imperfecto: { yo: 'entendiera', tú: 'entendieras', 'él/ella': 'entendiera', nosotros: 'entendiéramos', vosotros: 'entendierais', 'ellos/ellas': 'entendieran' },
      subjuntivo_perfecto: { yo: 'haya entendido', tú: 'hayas entendido', 'él/ella': 'haya entendido', nosotros: 'hayamos entendido', vosotros: 'hayáis entendido', 'ellos/ellas': 'hayan entendido' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera entendido', tú: 'hubieras entendido', 'él/ella': 'hubiera entendido', nosotros: 'hubiéramos entendido', vosotros: 'hubierais entendido', 'ellos/ellas': 'hubieran entendido' },
      imperativo_afirmativo: { tú: 'entiende', usted: 'entienda', nosotros: 'entendamos', vosotros: 'entended', ustedes: 'entiendan' },
      imperativo_negativo: { tú: 'no entiendas', usted: 'no entienda', nosotros: 'no entendamos', vosotros: 'no entendáis', ustedes: 'no entiendan' },
    },
  },

  // ============================================================
  // MORIR (irregular — o→ue, o→u preterite 3rd, participle: muerto)
  // ============================================================
  {
    infinitive: 'morir',
    translation: { en: 'to die', es: 'morir', fr: 'mourir', de: 'sterben' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'muero', tú: 'mueres', 'él/ella': 'muere', nosotros: 'morimos', vosotros: 'morís', 'ellos/ellas': 'mueren' },
      presente_continuo: { yo: 'estoy muriendo', tú: 'estás muriendo', 'él/ella': 'está muriendo', nosotros: 'estamos muriendo', vosotros: 'estáis muriendo', 'ellos/ellas': 'están muriendo' },
      preterito_indefinido: { yo: 'morí', tú: 'moriste', 'él/ella': 'murió', nosotros: 'morimos', vosotros: 'moristeis', 'ellos/ellas': 'murieron' },
      preterito_imperfecto: { yo: 'moría', tú: 'morías', 'él/ella': 'moría', nosotros: 'moríamos', vosotros: 'moríais', 'ellos/ellas': 'morían' },
      preterito_perfecto: { yo: 'he muerto', tú: 'has muerto', 'él/ella': 'ha muerto', nosotros: 'hemos muerto', vosotros: 'habéis muerto', 'ellos/ellas': 'han muerto' },
      preterito_pluscuamperfecto: { yo: 'había muerto', tú: 'habías muerto', 'él/ella': 'había muerto', nosotros: 'habíamos muerto', vosotros: 'habíais muerto', 'ellos/ellas': 'habían muerto' },
      futuro_simple: { yo: 'moriré', tú: 'morirás', 'él/ella': 'morirá', nosotros: 'moriremos', vosotros: 'moriréis', 'ellos/ellas': 'morirán' },
      futuro_perfecto: { yo: 'habré muerto', tú: 'habrás muerto', 'él/ella': 'habrá muerto', nosotros: 'habremos muerto', vosotros: 'habréis muerto', 'ellos/ellas': 'habrán muerto' },
      condicional_simple: { yo: 'moriría', tú: 'morirías', 'él/ella': 'moriría', nosotros: 'moriríamos', vosotros: 'moriríais', 'ellos/ellas': 'morirían' },
      condicional_perfecto: { yo: 'habría muerto', tú: 'habrías muerto', 'él/ella': 'habría muerto', nosotros: 'habríamos muerto', vosotros: 'habríais muerto', 'ellos/ellas': 'habrían muerto' },
      subjuntivo_presente: { yo: 'muera', tú: 'mueras', 'él/ella': 'muera', nosotros: 'muramos', vosotros: 'muráis', 'ellos/ellas': 'mueran' },
      subjuntivo_imperfecto: { yo: 'muriera', tú: 'murieras', 'él/ella': 'muriera', nosotros: 'muriéramos', vosotros: 'murierais', 'ellos/ellas': 'murieran' },
      subjuntivo_perfecto: { yo: 'haya muerto', tú: 'hayas muerto', 'él/ella': 'haya muerto', nosotros: 'hayamos muerto', vosotros: 'hayáis muerto', 'ellos/ellas': 'hayan muerto' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera muerto', tú: 'hubieras muerto', 'él/ella': 'hubiera muerto', nosotros: 'hubiéramos muerto', vosotros: 'hubierais muerto', 'ellos/ellas': 'hubieran muerto' },
      imperativo_afirmativo: { tú: 'muere', usted: 'muera', nosotros: 'muramos', vosotros: 'morid', ustedes: 'mueran' },
      imperativo_negativo: { tú: 'no mueras', usted: 'no muera', nosotros: 'no muramos', vosotros: 'no muráis', ustedes: 'no mueran' },
    },
  },

  // ============================================================
  // ABRIR (regular -ir, irregular participle: abierto)
  // ============================================================
  {
    infinitive: 'abrir',
    translation: { en: 'to open', es: 'abrir', fr: 'ouvrir', de: 'öffnen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'abro', tú: 'abres', 'él/ella': 'abre', nosotros: 'abrimos', vosotros: 'abrís', 'ellos/ellas': 'abren' },
      presente_continuo: { yo: 'estoy abriendo', tú: 'estás abriendo', 'él/ella': 'está abriendo', nosotros: 'estamos abriendo', vosotros: 'estáis abriendo', 'ellos/ellas': 'están abriendo' },
      preterito_indefinido: { yo: 'abrí', tú: 'abriste', 'él/ella': 'abrió', nosotros: 'abrimos', vosotros: 'abristeis', 'ellos/ellas': 'abrieron' },
      preterito_imperfecto: { yo: 'abría', tú: 'abrías', 'él/ella': 'abría', nosotros: 'abríamos', vosotros: 'abríais', 'ellos/ellas': 'abrían' },
      preterito_perfecto: { yo: 'he abierto', tú: 'has abierto', 'él/ella': 'ha abierto', nosotros: 'hemos abierto', vosotros: 'habéis abierto', 'ellos/ellas': 'han abierto' },
      preterito_pluscuamperfecto: { yo: 'había abierto', tú: 'habías abierto', 'él/ella': 'había abierto', nosotros: 'habíamos abierto', vosotros: 'habíais abierto', 'ellos/ellas': 'habían abierto' },
      futuro_simple: { yo: 'abriré', tú: 'abrirás', 'él/ella': 'abrirá', nosotros: 'abriremos', vosotros: 'abriréis', 'ellos/ellas': 'abrirán' },
      futuro_perfecto: { yo: 'habré abierto', tú: 'habrás abierto', 'él/ella': 'habrá abierto', nosotros: 'habremos abierto', vosotros: 'habréis abierto', 'ellos/ellas': 'habrán abierto' },
      condicional_simple: { yo: 'abriría', tú: 'abrirías', 'él/ella': 'abriría', nosotros: 'abriríamos', vosotros: 'abriríais', 'ellos/ellas': 'abrirían' },
      condicional_perfecto: { yo: 'habría abierto', tú: 'habrías abierto', 'él/ella': 'habría abierto', nosotros: 'habríamos abierto', vosotros: 'habríais abierto', 'ellos/ellas': 'habrían abierto' },
      subjuntivo_presente: { yo: 'abra', tú: 'abras', 'él/ella': 'abra', nosotros: 'abramos', vosotros: 'abráis', 'ellos/ellas': 'abran' },
      subjuntivo_imperfecto: { yo: 'abriera', tú: 'abrieras', 'él/ella': 'abriera', nosotros: 'abriéramos', vosotros: 'abrierais', 'ellos/ellas': 'abrieran' },
      subjuntivo_perfecto: { yo: 'haya abierto', tú: 'hayas abierto', 'él/ella': 'haya abierto', nosotros: 'hayamos abierto', vosotros: 'hayáis abierto', 'ellos/ellas': 'hayan abierto' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera abierto', tú: 'hubieras abierto', 'él/ella': 'hubiera abierto', nosotros: 'hubiéramos abierto', vosotros: 'hubierais abierto', 'ellos/ellas': 'hubieran abierto' },
      imperativo_afirmativo: { tú: 'abre', usted: 'abra', nosotros: 'abramos', vosotros: 'abrid', ustedes: 'abran' },
      imperativo_negativo: { tú: 'no abras', usted: 'no abra', nosotros: 'no abramos', vosotros: 'no abráis', ustedes: 'no abran' },
    },
  },

  // ============================================================
  // CERRAR (irregular — e→ie stem change)
  // ============================================================
  {
    infinitive: 'cerrar',
    translation: { en: 'to close', es: 'cerrar', fr: 'fermer', de: 'schließen' },
    isIrregular: true,
    conjugations: {
      presente: { yo: 'cierro', tú: 'cierras', 'él/ella': 'cierra', nosotros: 'cerramos', vosotros: 'cerráis', 'ellos/ellas': 'cierran' },
      presente_continuo: { yo: 'estoy cerrando', tú: 'estás cerrando', 'él/ella': 'está cerrando', nosotros: 'estamos cerrando', vosotros: 'estáis cerrando', 'ellos/ellas': 'están cerrando' },
      preterito_indefinido: { yo: 'cerré', tú: 'cerraste', 'él/ella': 'cerró', nosotros: 'cerramos', vosotros: 'cerrasteis', 'ellos/ellas': 'cerraron' },
      preterito_imperfecto: { yo: 'cerraba', tú: 'cerrabas', 'él/ella': 'cerraba', nosotros: 'cerrábamos', vosotros: 'cerrabais', 'ellos/ellas': 'cerraban' },
      preterito_perfecto: { yo: 'he cerrado', tú: 'has cerrado', 'él/ella': 'ha cerrado', nosotros: 'hemos cerrado', vosotros: 'habéis cerrado', 'ellos/ellas': 'han cerrado' },
      preterito_pluscuamperfecto: { yo: 'había cerrado', tú: 'habías cerrado', 'él/ella': 'había cerrado', nosotros: 'habíamos cerrado', vosotros: 'habíais cerrado', 'ellos/ellas': 'habían cerrado' },
      futuro_simple: { yo: 'cerraré', tú: 'cerrarás', 'él/ella': 'cerrará', nosotros: 'cerraremos', vosotros: 'cerraréis', 'ellos/ellas': 'cerrarán' },
      futuro_perfecto: { yo: 'habré cerrado', tú: 'habrás cerrado', 'él/ella': 'habrá cerrado', nosotros: 'habremos cerrado', vosotros: 'habréis cerrado', 'ellos/ellas': 'habrán cerrado' },
      condicional_simple: { yo: 'cerraría', tú: 'cerrarías', 'él/ella': 'cerraría', nosotros: 'cerraríamos', vosotros: 'cerraríais', 'ellos/ellas': 'cerrarían' },
      condicional_perfecto: { yo: 'habría cerrado', tú: 'habrías cerrado', 'él/ella': 'habría cerrado', nosotros: 'habríamos cerrado', vosotros: 'habríais cerrado', 'ellos/ellas': 'habrían cerrado' },
      subjuntivo_presente: { yo: 'cierre', tú: 'cierres', 'él/ella': 'cierre', nosotros: 'cerremos', vosotros: 'cerréis', 'ellos/ellas': 'cierren' },
      subjuntivo_imperfecto: { yo: 'cerrara', tú: 'cerraras', 'él/ella': 'cerrara', nosotros: 'cerráramos', vosotros: 'cerrarais', 'ellos/ellas': 'cerraran' },
      subjuntivo_perfecto: { yo: 'haya cerrado', tú: 'hayas cerrado', 'él/ella': 'haya cerrado', nosotros: 'hayamos cerrado', vosotros: 'hayáis cerrado', 'ellos/ellas': 'hayan cerrado' },
      subjuntivo_pluscuamperfecto: { yo: 'hubiera cerrado', tú: 'hubieras cerrado', 'él/ella': 'hubiera cerrado', nosotros: 'hubiéramos cerrado', vosotros: 'hubierais cerrado', 'ellos/ellas': 'hubieran cerrado' },
      imperativo_afirmativo: { tú: 'cierra', usted: 'cierre', nosotros: 'cerremos', vosotros: 'cerrad', ustedes: 'cierren' },
      imperativo_negativo: { tú: 'no cierres', usted: 'no cierre', nosotros: 'no cerremos', vosotros: 'no cerréis', ustedes: 'no cierren' },
    },
  },
];

export const spanishVerbs: Verb[] = [
  ...spanishVerbsBase,
  ...spanishVerbs41to50,
  ...spanishVerbs51to60,
  ...spanishVerbs61to70,
  ...spanishVerbs71to80,
  ...spanishVerbs81to90,
  ...spanishVerbs91to100,
];
