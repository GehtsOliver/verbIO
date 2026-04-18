import { Verb } from '../../types';

export const germanVerbs91to100: Verb[] = [
  // #91 sterben (to die) - strong, uses SEIN, e→i in du/er Präsens
  {
    infinitive: 'sterben',
    translation: { en: 'to die', es: 'morir', fr: 'mourir', de: 'sterben' },
    isIrregular: true,
    conjugations: {
      praesens: { ich: 'sterbe', du: 'stirbst', 'er/sie/es': 'stirbt', wir: 'sterben', ihr: 'sterbt', 'sie/Sie': 'sterben' },
      praeteritum: { ich: 'starb', du: 'starbst', 'er/sie/es': 'starb', wir: 'starben', ihr: 'starbt', 'sie/Sie': 'starben' },
      perfekt: { ich: 'bin gestorben', du: 'bist gestorben', 'er/sie/es': 'ist gestorben', wir: 'sind gestorben', ihr: 'seid gestorben', 'sie/Sie': 'sind gestorben' },
      plusquamperfekt: { ich: 'war gestorben', du: 'warst gestorben', 'er/sie/es': 'war gestorben', wir: 'waren gestorben', ihr: 'wart gestorben', 'sie/Sie': 'waren gestorben' },
      futur_i: { ich: 'werde sterben', du: 'wirst sterben', 'er/sie/es': 'wird sterben', wir: 'werden sterben', ihr: 'werdet sterben', 'sie/Sie': 'werden sterben' },
      futur_ii: { ich: 'werde gestorben sein', du: 'wirst gestorben sein', 'er/sie/es': 'wird gestorben sein', wir: 'werden gestorben sein', ihr: 'werdet gestorben sein', 'sie/Sie': 'werden gestorben sein' },
      konjunktiv_i: { ich: 'sterbe', du: 'sterbest', 'er/sie/es': 'sterbe', wir: 'sterben', ihr: 'sterbet', 'sie/Sie': 'sterben' },
      konjunktiv_ii: { ich: 'stürbe', du: 'stürbest', 'er/sie/es': 'stürbe', wir: 'stürben', ihr: 'stürbet', 'sie/Sie': 'stürben' },
      imperativ_de: { du: 'stirb', ihr: 'sterbt', Sie: 'sterben Sie' },
    },
  },

  // #92 erkennen (to recognize) - mixed verb, inseparable prefix er-
  {
    infinitive: 'erkennen',
    translation: { en: 'to recognize', es: 'reconocer', fr: 'reconnaître', de: 'erkennen' },
    isIrregular: true,
    conjugations: {
      praesens: { ich: 'erkenne', du: 'erkennst', 'er/sie/es': 'erkennt', wir: 'erkennen', ihr: 'erkennt', 'sie/Sie': 'erkennen' },
      praeteritum: { ich: 'erkannte', du: 'erkanntest', 'er/sie/es': 'erkannte', wir: 'erkannten', ihr: 'erkanntet', 'sie/Sie': 'erkannten' },
      perfekt: { ich: 'habe erkannt', du: 'hast erkannt', 'er/sie/es': 'hat erkannt', wir: 'haben erkannt', ihr: 'habt erkannt', 'sie/Sie': 'haben erkannt' },
      plusquamperfekt: { ich: 'hatte erkannt', du: 'hattest erkannt', 'er/sie/es': 'hatte erkannt', wir: 'hatten erkannt', ihr: 'hattet erkannt', 'sie/Sie': 'hatten erkannt' },
      futur_i: { ich: 'werde erkennen', du: 'wirst erkennen', 'er/sie/es': 'wird erkennen', wir: 'werden erkennen', ihr: 'werdet erkennen', 'sie/Sie': 'werden erkennen' },
      futur_ii: { ich: 'werde erkannt haben', du: 'wirst erkannt haben', 'er/sie/es': 'wird erkannt haben', wir: 'werden erkannt haben', ihr: 'werdet erkannt haben', 'sie/Sie': 'werden erkannt haben' },
      konjunktiv_i: { ich: 'erkenne', du: 'erkennest', 'er/sie/es': 'erkenne', wir: 'erkennen', ihr: 'erkennet', 'sie/Sie': 'erkennen' },
      konjunktiv_ii: { ich: 'erkennte', du: 'erkenntest', 'er/sie/es': 'erkennte', wir: 'erkennten', ihr: 'erkenntet', 'sie/Sie': 'erkennten' },
      imperativ_de: { du: 'erkenn', ihr: 'erkennt', Sie: 'erkennen Sie' },
    },
  },

  // #93 scheinen (to seem/shine) - strong
  {
    infinitive: 'scheinen',
    translation: { en: 'to seem/shine', es: 'parecer/brillar', fr: 'sembler/briller', de: 'scheinen' },
    isIrregular: true,
    conjugations: {
      praesens: { ich: 'scheine', du: 'scheinst', 'er/sie/es': 'scheint', wir: 'scheinen', ihr: 'scheint', 'sie/Sie': 'scheinen' },
      praeteritum: { ich: 'schien', du: 'schienst', 'er/sie/es': 'schien', wir: 'schienen', ihr: 'schient', 'sie/Sie': 'schienen' },
      perfekt: { ich: 'habe geschienen', du: 'hast geschienen', 'er/sie/es': 'hat geschienen', wir: 'haben geschienen', ihr: 'habt geschienen', 'sie/Sie': 'haben geschienen' },
      plusquamperfekt: { ich: 'hatte geschienen', du: 'hattest geschienen', 'er/sie/es': 'hatte geschienen', wir: 'hatten geschienen', ihr: 'hattet geschienen', 'sie/Sie': 'hatten geschienen' },
      futur_i: { ich: 'werde scheinen', du: 'wirst scheinen', 'er/sie/es': 'wird scheinen', wir: 'werden scheinen', ihr: 'werdet scheinen', 'sie/Sie': 'werden scheinen' },
      futur_ii: { ich: 'werde geschienen haben', du: 'wirst geschienen haben', 'er/sie/es': 'wird geschienen haben', wir: 'werden geschienen haben', ihr: 'werdet geschienen haben', 'sie/Sie': 'werden geschienen haben' },
      konjunktiv_i: { ich: 'scheine', du: 'scheinest', 'er/sie/es': 'scheine', wir: 'scheinen', ihr: 'scheinet', 'sie/Sie': 'scheinen' },
      konjunktiv_ii: { ich: 'schiene', du: 'schienest', 'er/sie/es': 'schiene', wir: 'schienen', ihr: 'schienet', 'sie/Sie': 'schienen' },
      imperativ_de: { du: 'schein', ihr: 'scheint', Sie: 'scheinen Sie' },
    },
  },

  // #94 warten (to wait) - regular (weak)
  {
    infinitive: 'warten',
    translation: { en: 'to wait', es: 'esperar', fr: 'attendre', de: 'warten' },
    isIrregular: false,
    conjugations: {
      praesens: { ich: 'warte', du: 'wartest', 'er/sie/es': 'wartet', wir: 'warten', ihr: 'wartet', 'sie/Sie': 'warten' },
      praeteritum: { ich: 'wartete', du: 'wartetest', 'er/sie/es': 'wartete', wir: 'warteten', ihr: 'wartetet', 'sie/Sie': 'warteten' },
      perfekt: { ich: 'habe gewartet', du: 'hast gewartet', 'er/sie/es': 'hat gewartet', wir: 'haben gewartet', ihr: 'habt gewartet', 'sie/Sie': 'haben gewartet' },
      plusquamperfekt: { ich: 'hatte gewartet', du: 'hattest gewartet', 'er/sie/es': 'hatte gewartet', wir: 'hatten gewartet', ihr: 'hattet gewartet', 'sie/Sie': 'hatten gewartet' },
      futur_i: { ich: 'werde warten', du: 'wirst warten', 'er/sie/es': 'wird warten', wir: 'werden warten', ihr: 'werdet warten', 'sie/Sie': 'werden warten' },
      futur_ii: { ich: 'werde gewartet haben', du: 'wirst gewartet haben', 'er/sie/es': 'wird gewartet haben', wir: 'werden gewartet haben', ihr: 'werdet gewartet haben', 'sie/Sie': 'werden gewartet haben' },
      konjunktiv_i: { ich: 'warte', du: 'wartest', 'er/sie/es': 'warte', wir: 'warten', ihr: 'wartet', 'sie/Sie': 'warten' },
      konjunktiv_ii: { ich: 'wartete', du: 'wartetest', 'er/sie/es': 'wartete', wir: 'warteten', ihr: 'wartetet', 'sie/Sie': 'warteten' },
      imperativ_de: { du: 'warte', ihr: 'wartet', Sie: 'warten Sie' },
    },
  },

  // #95 reagieren (to react) - weak, -ieren verb (no ge- in participle)
  {
    infinitive: 'reagieren',
    translation: { en: 'to react', es: 'reaccionar', fr: 'réagir', de: 'reagieren' },
    isIrregular: false,
    conjugations: {
      praesens: { ich: 'reagiere', du: 'reagierst', 'er/sie/es': 'reagiert', wir: 'reagieren', ihr: 'reagiert', 'sie/Sie': 'reagieren' },
      praeteritum: { ich: 'reagierte', du: 'reagiertest', 'er/sie/es': 'reagierte', wir: 'reagierten', ihr: 'reagiertet', 'sie/Sie': 'reagierten' },
      perfekt: { ich: 'habe reagiert', du: 'hast reagiert', 'er/sie/es': 'hat reagiert', wir: 'haben reagiert', ihr: 'habt reagiert', 'sie/Sie': 'haben reagiert' },
      plusquamperfekt: { ich: 'hatte reagiert', du: 'hattest reagiert', 'er/sie/es': 'hatte reagiert', wir: 'hatten reagiert', ihr: 'hattet reagiert', 'sie/Sie': 'hatten reagiert' },
      futur_i: { ich: 'werde reagieren', du: 'wirst reagieren', 'er/sie/es': 'wird reagieren', wir: 'werden reagieren', ihr: 'werdet reagieren', 'sie/Sie': 'werden reagieren' },
      futur_ii: { ich: 'werde reagiert haben', du: 'wirst reagiert haben', 'er/sie/es': 'wird reagiert haben', wir: 'werden reagiert haben', ihr: 'werdet reagiert haben', 'sie/Sie': 'werden reagiert haben' },
      konjunktiv_i: { ich: 'reagiere', du: 'reagierest', 'er/sie/es': 'reagiere', wir: 'reagieren', ihr: 'reagieret', 'sie/Sie': 'reagieren' },
      konjunktiv_ii: { ich: 'reagierte', du: 'reagiertest', 'er/sie/es': 'reagierte', wir: 'reagierten', ihr: 'reagiertet', 'sie/Sie': 'reagierten' },
      imperativ_de: { du: 'reagier', ihr: 'reagiert', Sie: 'reagieren Sie' },
    },
  },

  // #96 bestimmen (to determine) - weak, inseparable prefix be-
  {
    infinitive: 'bestimmen',
    translation: { en: 'to determine', es: 'determinar', fr: 'déterminer', de: 'bestimmen' },
    isIrregular: false,
    conjugations: {
      praesens: { ich: 'bestimme', du: 'bestimmst', 'er/sie/es': 'bestimmt', wir: 'bestimmen', ihr: 'bestimmt', 'sie/Sie': 'bestimmen' },
      praeteritum: { ich: 'bestimmte', du: 'bestimmtest', 'er/sie/es': 'bestimmte', wir: 'bestimmten', ihr: 'bestimmtet', 'sie/Sie': 'bestimmten' },
      perfekt: { ich: 'habe bestimmt', du: 'hast bestimmt', 'er/sie/es': 'hat bestimmt', wir: 'haben bestimmt', ihr: 'habt bestimmt', 'sie/Sie': 'haben bestimmt' },
      plusquamperfekt: { ich: 'hatte bestimmt', du: 'hattest bestimmt', 'er/sie/es': 'hatte bestimmt', wir: 'hatten bestimmt', ihr: 'hattet bestimmt', 'sie/Sie': 'hatten bestimmt' },
      futur_i: { ich: 'werde bestimmen', du: 'wirst bestimmen', 'er/sie/es': 'wird bestimmen', wir: 'werden bestimmen', ihr: 'werdet bestimmen', 'sie/Sie': 'werden bestimmen' },
      futur_ii: { ich: 'werde bestimmt haben', du: 'wirst bestimmt haben', 'er/sie/es': 'wird bestimmt haben', wir: 'werden bestimmt haben', ihr: 'werdet bestimmt haben', 'sie/Sie': 'werden bestimmt haben' },
      konjunktiv_i: { ich: 'bestimme', du: 'bestimmest', 'er/sie/es': 'bestimme', wir: 'bestimmen', ihr: 'bestimmet', 'sie/Sie': 'bestimmen' },
      konjunktiv_ii: { ich: 'bestimmte', du: 'bestimmtest', 'er/sie/es': 'bestimmte', wir: 'bestimmten', ihr: 'bestimmtet', 'sie/Sie': 'bestimmten' },
      imperativ_de: { du: 'bestimm', ihr: 'bestimmt', Sie: 'bestimmen Sie' },
    },
  },

  // #97 annehmen (to accept/assume) - strong, SEPARABLE prefix an-, like nehmen
  {
    infinitive: 'annehmen',
    translation: { en: 'to accept/assume', es: 'aceptar/suponer', fr: 'accepter/supposer', de: 'annehmen' },
    isIrregular: true,
    conjugations: {
      praesens: { ich: 'nehme an', du: 'nimmst an', 'er/sie/es': 'nimmt an', wir: 'nehmen an', ihr: 'nehmt an', 'sie/Sie': 'nehmen an' },
      praeteritum: { ich: 'nahm an', du: 'nahmst an', 'er/sie/es': 'nahm an', wir: 'nahmen an', ihr: 'nahmt an', 'sie/Sie': 'nahmen an' },
      perfekt: { ich: 'habe angenommen', du: 'hast angenommen', 'er/sie/es': 'hat angenommen', wir: 'haben angenommen', ihr: 'habt angenommen', 'sie/Sie': 'haben angenommen' },
      plusquamperfekt: { ich: 'hatte angenommen', du: 'hattest angenommen', 'er/sie/es': 'hatte angenommen', wir: 'hatten angenommen', ihr: 'hattet angenommen', 'sie/Sie': 'hatten angenommen' },
      futur_i: { ich: 'werde annehmen', du: 'wirst annehmen', 'er/sie/es': 'wird annehmen', wir: 'werden annehmen', ihr: 'werdet annehmen', 'sie/Sie': 'werden annehmen' },
      futur_ii: { ich: 'werde angenommen haben', du: 'wirst angenommen haben', 'er/sie/es': 'wird angenommen haben', wir: 'werden angenommen haben', ihr: 'werdet angenommen haben', 'sie/Sie': 'werden angenommen haben' },
      konjunktiv_i: { ich: 'nehme an', du: 'nehmest an', 'er/sie/es': 'nehme an', wir: 'nehmen an', ihr: 'nehmet an', 'sie/Sie': 'nehmen an' },
      konjunktiv_ii: { ich: 'nähme an', du: 'nähmest an', 'er/sie/es': 'nähme an', wir: 'nähmen an', ihr: 'nähmet an', 'sie/Sie': 'nähmen an' },
      imperativ_de: { du: 'nimm an', ihr: 'nehmt an', Sie: 'nehmen Sie an' },
    },
  },

  // #98 überlegen (to consider/think about) - weak, inseparable prefix über-
  {
    infinitive: 'überlegen',
    translation: { en: 'to consider/think about', es: 'considerar/reflexionar', fr: 'réfléchir', de: 'überlegen' },
    isIrregular: false,
    conjugations: {
      praesens: { ich: 'überlege', du: 'überlegst', 'er/sie/es': 'überlegt', wir: 'überlegen', ihr: 'überlegt', 'sie/Sie': 'überlegen' },
      praeteritum: { ich: 'überlegte', du: 'überlegtest', 'er/sie/es': 'überlegte', wir: 'überlegten', ihr: 'überlegtet', 'sie/Sie': 'überlegten' },
      perfekt: { ich: 'habe überlegt', du: 'hast überlegt', 'er/sie/es': 'hat überlegt', wir: 'haben überlegt', ihr: 'habt überlegt', 'sie/Sie': 'haben überlegt' },
      plusquamperfekt: { ich: 'hatte überlegt', du: 'hattest überlegt', 'er/sie/es': 'hatte überlegt', wir: 'hatten überlegt', ihr: 'hattet überlegt', 'sie/Sie': 'hatten überlegt' },
      futur_i: { ich: 'werde überlegen', du: 'wirst überlegen', 'er/sie/es': 'wird überlegen', wir: 'werden überlegen', ihr: 'werdet überlegen', 'sie/Sie': 'werden überlegen' },
      futur_ii: { ich: 'werde überlegt haben', du: 'wirst überlegt haben', 'er/sie/es': 'wird überlegt haben', wir: 'werden überlegt haben', ihr: 'werdet überlegt haben', 'sie/Sie': 'werden überlegt haben' },
      konjunktiv_i: { ich: 'überlege', du: 'überlegest', 'er/sie/es': 'überlege', wir: 'überlegen', ihr: 'überleget', 'sie/Sie': 'überlegen' },
      konjunktiv_ii: { ich: 'überlegte', du: 'überlegtest', 'er/sie/es': 'überlegte', wir: 'überlegten', ihr: 'überlegtet', 'sie/Sie': 'überlegten' },
      imperativ_de: { du: 'überleg', ihr: 'überlegt', Sie: 'überlegen Sie' },
    },
  },

  // #99 beobachten (to observe) - weak, inseparable prefix be-
  {
    infinitive: 'beobachten',
    translation: { en: 'to observe', es: 'observar', fr: 'observer', de: 'beobachten' },
    isIrregular: false,
    conjugations: {
      praesens: { ich: 'beobachte', du: 'beobachtest', 'er/sie/es': 'beobachtet', wir: 'beobachten', ihr: 'beobachtet', 'sie/Sie': 'beobachten' },
      praeteritum: { ich: 'beobachtete', du: 'beobachtetest', 'er/sie/es': 'beobachtete', wir: 'beobachteten', ihr: 'beobachtetet', 'sie/Sie': 'beobachteten' },
      perfekt: { ich: 'habe beobachtet', du: 'hast beobachtet', 'er/sie/es': 'hat beobachtet', wir: 'haben beobachtet', ihr: 'habt beobachtet', 'sie/Sie': 'haben beobachtet' },
      plusquamperfekt: { ich: 'hatte beobachtet', du: 'hattest beobachtet', 'er/sie/es': 'hatte beobachtet', wir: 'hatten beobachtet', ihr: 'hattet beobachtet', 'sie/Sie': 'hatten beobachtet' },
      futur_i: { ich: 'werde beobachten', du: 'wirst beobachten', 'er/sie/es': 'wird beobachten', wir: 'werden beobachten', ihr: 'werdet beobachten', 'sie/Sie': 'werden beobachten' },
      futur_ii: { ich: 'werde beobachtet haben', du: 'wirst beobachtet haben', 'er/sie/es': 'wird beobachtet haben', wir: 'werden beobachtet haben', ihr: 'werdet beobachtet haben', 'sie/Sie': 'werden beobachtet haben' },
      konjunktiv_i: { ich: 'beobachte', du: 'beobachtest', 'er/sie/es': 'beobachte', wir: 'beobachten', ihr: 'beobachtet', 'sie/Sie': 'beobachten' },
      konjunktiv_ii: { ich: 'beobachtete', du: 'beobachtetest', 'er/sie/es': 'beobachtete', wir: 'beobachteten', ihr: 'beobachtetet', 'sie/Sie': 'beobachteten' },
      imperativ_de: { du: 'beobachte', ihr: 'beobachtet', Sie: 'beobachten Sie' },
    },
  },

  // #100 bauen (to build) - regular (weak)
  {
    infinitive: 'bauen',
    translation: { en: 'to build', es: 'construir', fr: 'construire', de: 'bauen' },
    isIrregular: false,
    conjugations: {
      praesens: { ich: 'baue', du: 'baust', 'er/sie/es': 'baut', wir: 'bauen', ihr: 'baut', 'sie/Sie': 'bauen' },
      praeteritum: { ich: 'baute', du: 'bautest', 'er/sie/es': 'baute', wir: 'bauten', ihr: 'bautet', 'sie/Sie': 'bauten' },
      perfekt: { ich: 'habe gebaut', du: 'hast gebaut', 'er/sie/es': 'hat gebaut', wir: 'haben gebaut', ihr: 'habt gebaut', 'sie/Sie': 'haben gebaut' },
      plusquamperfekt: { ich: 'hatte gebaut', du: 'hattest gebaut', 'er/sie/es': 'hatte gebaut', wir: 'hatten gebaut', ihr: 'hattet gebaut', 'sie/Sie': 'hatten gebaut' },
      futur_i: { ich: 'werde bauen', du: 'wirst bauen', 'er/sie/es': 'wird bauen', wir: 'werden bauen', ihr: 'werdet bauen', 'sie/Sie': 'werden bauen' },
      futur_ii: { ich: 'werde gebaut haben', du: 'wirst gebaut haben', 'er/sie/es': 'wird gebaut haben', wir: 'werden gebaut haben', ihr: 'werdet gebaut haben', 'sie/Sie': 'werden gebaut haben' },
      konjunktiv_i: { ich: 'baue', du: 'bauest', 'er/sie/es': 'baue', wir: 'bauen', ihr: 'bauet', 'sie/Sie': 'bauen' },
      konjunktiv_ii: { ich: 'baute', du: 'bautest', 'er/sie/es': 'baute', wir: 'bauten', ihr: 'bautet', 'sie/Sie': 'bauten' },
      imperativ_de: { du: 'bau', ihr: 'baut', Sie: 'bauen Sie' },
    },
  },
];
