import { VerbEntry } from './extended-fr';
import { FrenchIrregularForms } from '../../engine/conjugation/french';

// ============================================================
// Irregular forms map — sorted alphabetically
// Only overrides for what is actually irregular are provided.
// ============================================================
export const frenchIrregularForms: Record<string, FrenchIrregularForms> = {
  // ----- 3rd group -ir (partir-type, NO -iss-) -----
  'abattre':       { pres: ['abats', 'abats', 'abat', 'abattons', 'abattez', 'abattent'], pp: 'abattu', psStem: 'abatt', psType: 'i' },
  'absoudre':      { pres: ['absous', 'absous', 'absout', 'absolvons', 'absolvez', 'absolvent'], pp: 'absous', psStem: 'absolv', psType: 'u' },
  'abstenir':      { pres: ['abstiens', 'abstiens', 'abstient', 'abstenons', 'abstenez', 'abstiennent'], fut: 'abstiendr', pp: 'abstenu', psStem: 'abstin', psType: 'in', subj: ['abstienne', 'abstiennes', 'abstienne', 'abstenions', 'absteniez', 'abstiennent'], auxEtre: true },
  'accroître':     { pres: ['accrois', 'accrois', 'accroît', 'accroissons', 'accroissez', 'accroissent'], pp: 'accru', psStem: 'accr', psType: 'u', impStem: 'accroiss' },
  'accueillir':    { pres: ['accueille', 'accueilles', 'accueille', 'accueillons', 'accueillez', 'accueillent'], fut: 'accueiller', pp: 'accueilli', psStem: 'accueill', psType: 'i' },
  'acquérir':      { pres: ['acquiers', 'acquiers', 'acquiert', 'acquérons', 'acquérez', 'acquièrent'], fut: 'acquerr', pp: 'acquis', psStem: 'acqu', psType: 'i', subj: ['acquière', 'acquières', 'acquière', 'acquérions', 'acquériez', 'acquièrent'] },
  'advenir':       { pres: ['adviens', 'adviens', 'advient', 'advenons', 'advenez', 'adviennent'], fut: 'adviendr', pp: 'advenu', psStem: 'advin', psType: 'in', subj: ['advienne', 'adviennes', 'advienne', 'advenions', 'adveniez', 'adviennent'], auxEtre: true },
  'apercevoir':    { pres: ['aperçois', 'aperçois', 'aperçoit', 'apercevons', 'apercevez', 'aperçoivent'], fut: 'apercevr', pp: 'aperçu', psStem: 'aperç', psType: 'u', subj: ['aperçoive', 'aperçoives', 'aperçoive', 'apercevions', 'aperceviez', 'aperçoivent'] },
  'assaillir':     { pres: ['assaille', 'assailles', 'assaille', 'assaillons', 'assaillez', 'assaillent'], pp: 'assailli', psStem: 'assaill', psType: 'i' },
  'atteindre':     { pres: ['atteins', 'atteins', 'atteint', 'atteignons', 'atteignez', 'atteignent'], pp: 'atteint', psStem: 'atteign', psType: 'i', impStem: 'atteign' },
  'boire':         { pres: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], pp: 'bu', psStem: 'b', psType: 'u', subj: ['boive', 'boives', 'boive', 'buvions', 'buviez', 'boivent'], impStem: 'buv' },
  'circonscrire':  { pres: ['circonscris', 'circonscris', 'circonscrit', 'circonscrivons', 'circonscrivez', 'circonscrivent'], pp: 'circonscrit', psStem: 'circonscriv', psType: 'i', impStem: 'circonscriv' },
  'comparaître':   { pres: ['comparais', 'comparais', 'comparaît', 'comparaissons', 'comparaissez', 'comparaissent'], pp: 'comparu', psStem: 'compar', psType: 'u', impStem: 'comparaiss' },
  'concevoir':     { pres: ['conçois', 'conçois', 'conçoit', 'concevons', 'concevez', 'conçoivent'], fut: 'concevr', pp: 'conçu', psStem: 'conç', psType: 'u', subj: ['conçoive', 'conçoives', 'conçoive', 'concevions', 'conceviez', 'conçoivent'] },
  'concourir':     { pres: ['concours', 'concours', 'concourt', 'concourons', 'concourez', 'concourent'], fut: 'concourr', pp: 'concouru', psStem: 'concour', psType: 'u' },
  'confire':       { pres: ['confis', 'confis', 'confit', 'confisons', 'confisez', 'confisent'], pp: 'confit', psStem: 'conf', psType: 'i', impStem: 'confis' },
  'contenir':      { pres: ['contiens', 'contiens', 'contient', 'contenons', 'contenez', 'contiennent'], fut: 'contiendr', pp: 'contenu', psStem: 'contin', psType: 'in', subj: ['contienne', 'contiennes', 'contienne', 'contenions', 'conteniez', 'contiennent'] },
  'contredire':    { pres: ['contredis', 'contredis', 'contredit', 'contredisons', 'contredisez', 'contredisent'], pp: 'contredit', psStem: 'contred', psType: 'i', impStem: 'contredis' },
  'contrefaire':   { pres: ['contrefais', 'contrefais', 'contrefait', 'contrefaisons', 'contrefaites', 'contrefont'], fut: 'contrefer', pp: 'contrefait', psStem: 'contref', psType: 'i', subj: ['contrefasse', 'contrefasses', 'contrefasse', 'contrefassions', 'contrefassiez', 'contrefassent'], impStem: 'contrefais' },
  'convenir':      { pres: ['conviens', 'conviens', 'convient', 'convenons', 'convenez', 'conviennent'], fut: 'conviendr', pp: 'convenu', psStem: 'convin', psType: 'in', subj: ['convienne', 'conviennes', 'convienne', 'convenions', 'conveniez', 'conviennent'], auxEtre: true },
  'craindre':      { pres: ['crains', 'crains', 'craint', 'craignons', 'craignez', 'craignent'], pp: 'craint', psStem: 'craign', psType: 'i', impStem: 'craign' },
  'croître':       { pres: ['croîs', 'croîs', 'croît', 'croissons', 'croissez', 'croissent'], pp: 'crû', psStem: 'cr', psType: 'u', impStem: 'croiss' },
  'cueillir':      { pres: ['cueille', 'cueilles', 'cueille', 'cueillons', 'cueillez', 'cueillent'], fut: 'cueiller', pp: 'cueilli', psStem: 'cueill', psType: 'i' },
  'cuire':         { pres: ['cuis', 'cuis', 'cuit', 'cuisons', 'cuisez', 'cuisent'], pp: 'cuit', psStem: 'cuis', psType: 'i', impStem: 'cuis' },
  'décevoir':      { pres: ['déçois', 'déçois', 'déçoit', 'décevons', 'décevez', 'déçoivent'], fut: 'décevr', pp: 'déçu', psStem: 'déç', psType: 'u', subj: ['déçoive', 'déçoives', 'déçoive', 'décevions', 'déceviez', 'déçoivent'] },
  'déconduire':    { pres: ['déconduis', 'déconduis', 'déconduit', 'déconduisons', 'déconduisez', 'déconduisent'], pp: 'déconduit', psStem: 'déconduis', psType: 'i', impStem: 'déconduis' },
  'découdre':      { pres: ['découds', 'découds', 'découd', 'décousons', 'décousez', 'décousent'], pp: 'décousu', psStem: 'décous', psType: 'i', impStem: 'décous' },
  'décroître':     { pres: ['décrois', 'décrois', 'décroît', 'décroissons', 'décroissez', 'décroissent'], pp: 'décru', psStem: 'décr', psType: 'u', impStem: 'décroiss' },
  'décrire':       { pres: ['décris', 'décris', 'décrit', 'décrivons', 'décrivez', 'décrivent'], pp: 'décrit', psStem: 'décriv', psType: 'i', impStem: 'décriv' },
  'défaire':       { pres: ['défais', 'défais', 'défait', 'défaisons', 'défaites', 'défont'], fut: 'défer', pp: 'défait', psStem: 'déf', psType: 'i', subj: ['défasse', 'défasses', 'défasse', 'défassions', 'défassiez', 'défassent'], impStem: 'défais' },
  'démentir':      { pres: ['démens', 'démens', 'dément', 'démentons', 'démentez', 'démentent'], pp: 'démenti', psStem: 'dément', psType: 'i' },
  'déplaire':      { pres: ['déplais', 'déplais', 'déplaît', 'déplaisons', 'déplaisez', 'déplaisent'], pp: 'déplu', psStem: 'dépl', psType: 'u', impStem: 'déplais' },
  'desservir':     { pres: ['dessers', 'dessers', 'dessert', 'desservons', 'desservez', 'desservent'], pp: 'desservi', psStem: 'desserv', psType: 'i' },
  'détenir':       { pres: ['détiens', 'détiens', 'détient', 'détenons', 'détenez', 'détiennent'], fut: 'détiendr', pp: 'détenu', psStem: 'détin', psType: 'in', subj: ['détienne', 'détiennes', 'détienne', 'détenions', 'déteniez', 'détiennent'] },
  'détruire':      { pres: ['détruis', 'détruis', 'détruit', 'détruisons', 'détruisez', 'détruisent'], pp: 'détruit', psStem: 'détruis', psType: 'i', impStem: 'détruis' },
  'dévêtir':       { pres: ['dévêts', 'dévêts', 'dévêt', 'dévêtons', 'dévêtez', 'dévêtent'], pp: 'dévêtu', psStem: 'dévêt', psType: 'i' },
  'discourir':     { pres: ['discours', 'discours', 'discourt', 'discourons', 'discourez', 'discourent'], fut: 'discourr', pp: 'discouru', psStem: 'discour', psType: 'u' },
  'disparaître':   { pres: ['disparais', 'disparais', 'disparaît', 'disparaissons', 'disparaissez', 'disparaissent'], pp: 'disparu', psStem: 'dispar', psType: 'u', impStem: 'disparaiss' },
  'dissoudre':     { pres: ['dissous', 'dissous', 'dissout', 'dissolvons', 'dissolvez', 'dissolvent'], pp: 'dissous', psStem: 'dissolv', psType: 'u' },
  'endormir':      { pres: ['endors', 'endors', 'endort', 'endormons', 'endormez', 'endorment'], pp: 'endormi', psStem: 'endorm', psType: 'i' },
  'enfreindre':    { pres: ['enfreins', 'enfreins', 'enfreint', 'enfreignons', 'enfreignez', 'enfreignent'], pp: 'enfreint', psStem: 'enfreign', psType: 'i', impStem: 'enfreign' },
  'entrevoir':     { pres: ['entrevois', 'entrevois', 'entrevoit', 'entrevoyons', 'entrevoyez', 'entrevoient'], fut: 'entreverr', pp: 'entrevu', psStem: 'entrev', psType: 'i', subj: ['entrevoie', 'entrevoies', 'entrevoie', 'entrevoyions', 'entrevoyiez', 'entrevoient'], impStem: 'entrevoy' },
  'éteindre':      { pres: ['éteins', 'éteins', 'éteint', 'éteignons', 'éteignez', 'éteignent'], pp: 'éteint', psStem: 'éteign', psType: 'i', impStem: 'éteign' },
  'falloir':       { pres: ['faut', 'faut', 'faut', 'faut', 'faut', 'faut'], fut: 'faudr', pp: 'fallu', psStem: 'fall', psType: 'u', subj: ['faille', 'failles', 'faille', 'faillions', 'failliez', 'faillent'] },
  'fuir':          { pres: ['fuis', 'fuis', 'fuit', 'fuyons', 'fuyez', 'fuient'], pp: 'fui', psStem: 'fu', psType: 'i', subj: ['fuie', 'fuies', 'fuie', 'fuyions', 'fuyiez', 'fuient'], impStem: 'fuy' },
  'inclure':       { pres: ['inclus', 'inclus', 'inclut', 'incluons', 'incluez', 'incluent'], pp: 'inclus', psStem: 'incl', psType: 'u' },
  'inscrire':      { pres: ['inscris', 'inscris', 'inscrit', 'inscrivons', 'inscrivez', 'inscrivent'], pp: 'inscrit', psStem: 'inscriv', psType: 'i', impStem: 'inscriv' },
  'joindre':       { pres: ['joins', 'joins', 'joint', 'joignons', 'joignez', 'joignent'], pp: 'joint', psStem: 'joign', psType: 'i', impStem: 'joign' },
  'luire':         { pres: ['luis', 'luis', 'luit', 'luisons', 'luisez', 'luisent'], pp: 'lui', psStem: 'luis', psType: 'i', impStem: 'luis' },
  'maudire':       { pres: ['maudis', 'maudis', 'maudit', 'maudissons', 'maudissez', 'maudissent'], pp: 'maudit', psStem: 'maud', psType: 'i', impStem: 'maudiss' },
  'méconnaître':   { pres: ['méconnais', 'méconnais', 'méconnaît', 'méconnaissons', 'méconnaissez', 'méconnaissent'], pp: 'méconnu', psStem: 'méconn', psType: 'u', impStem: 'méconnaiss' },
  'médire':        { pres: ['médis', 'médis', 'médit', 'médisons', 'médisez', 'médisent'], pp: 'médit', psStem: 'méd', psType: 'i', impStem: 'médis' },
  'mentir':        { pres: ['mens', 'mens', 'ment', 'mentons', 'mentez', 'mentent'], pp: 'menti', psStem: 'ment', psType: 'i' },
  'moudre':        { pres: ['mouds', 'mouds', 'moud', 'moulons', 'moulez', 'moulent'], pp: 'moulu', psStem: 'moul', psType: 'u', impStem: 'moul' },
  'omettre':       { pres: ['omets', 'omets', 'omet', 'omettons', 'omettez', 'omettent'], pp: 'omis', psStem: 'om', psType: 'i' },
  'parcourir':     { pres: ['parcours', 'parcours', 'parcourt', 'parcourons', 'parcourez', 'parcourent'], fut: 'parcourr', pp: 'parcouru', psStem: 'parcour', psType: 'u' },
  'parfaire':      { pres: ['parfais', 'parfais', 'parfait', 'parfaisons', 'parfaites', 'parfont'], fut: 'parfer', pp: 'parfait', psStem: 'parf', psType: 'i', subj: ['parfasse', 'parfasses', 'parfasse', 'parfassions', 'parfassiez', 'parfassent'], impStem: 'parfais' },
  'plaindre':      { pres: ['plains', 'plains', 'plaint', 'plaignons', 'plaignez', 'plaignent'], pp: 'plaint', psStem: 'plaign', psType: 'i', impStem: 'plaign' },
  'pleuvoir':      { pres: ['pleut', 'pleut', 'pleut', 'pleut', 'pleut', 'pleut'], fut: 'pleuvr', pp: 'plu', psStem: 'pl', psType: 'u', subj: ['pleuve', 'pleuves', 'pleuve', 'pleuvions', 'pleuviez', 'pleuvent'] },
  'poursuivre':    { pres: ['poursuis', 'poursuis', 'poursuit', 'poursuivons', 'poursuivez', 'poursuivent'], pp: 'poursuivi', psStem: 'poursuiv', psType: 'i', impStem: 'poursuiv' },
  'pourvoir':      { pres: ['pourvois', 'pourvois', 'pourvoit', 'pourvoyons', 'pourvoyez', 'pourvoient'], pp: 'pourvu', psStem: 'pourv', psType: 'u', subj: ['pourvoie', 'pourvoies', 'pourvoie', 'pourvoyions', 'pourvoyiez', 'pourvoient'], impStem: 'pourvoy' },
  'pressentir':    { pres: ['pressens', 'pressens', 'pressent', 'pressentons', 'pressentez', 'pressentent'], pp: 'pressenti', psStem: 'pressent', psType: 'i' },
  'prévoir':       { pres: ['prévois', 'prévois', 'prévoit', 'prévoyons', 'prévoyez', 'prévoient'], fut: 'prévoir', pp: 'prévu', psStem: 'prév', psType: 'i', subj: ['prévoie', 'prévoies', 'prévoie', 'prévoyions', 'prévoyiez', 'prévoient'], impStem: 'prévoy' },
  'promettre':     { pres: ['promets', 'promets', 'promet', 'promettons', 'promettez', 'promettent'], pp: 'promis', psStem: 'prom', psType: 'i' },
  'provenir':      { pres: ['proviens', 'proviens', 'provient', 'provenons', 'provenez', 'proviennent'], fut: 'proviendr', pp: 'provenu', psStem: 'provin', psType: 'in', subj: ['provienne', 'proviennes', 'provienne', 'provenions', 'proveniez', 'proviennent'], auxEtre: true },
  'rabattre':      { pres: ['rabats', 'rabats', 'rabat', 'rabattons', 'rabattez', 'rabattent'], pp: 'rabattu', psStem: 'rabatt', psType: 'i' },
  'reconduire':    { pres: ['reconduis', 'reconduis', 'reconduit', 'reconduisons', 'reconduisez', 'reconduisent'], pp: 'reconduit', psStem: 'reconduis', psType: 'i', impStem: 'reconduis' },
  'recoudre':      { pres: ['recouds', 'recouds', 'recoud', 'recousons', 'recousez', 'recousent'], pp: 'recousu', psStem: 'recous', psType: 'i', impStem: 'recous' },
  'recourir':      { pres: ['recours', 'recours', 'recourt', 'recourons', 'recourez', 'recourent'], fut: 'recourr', pp: 'recouru', psStem: 'recour', psType: 'u' },
  'reconstruire':  { pres: ['reconstruis', 'reconstruis', 'reconstruit', 'reconstruisons', 'reconstruisez', 'reconstruisent'], pp: 'reconstruit', psStem: 'reconstruis', psType: 'i', impStem: 'reconstruis' },
  'recueillir':    { pres: ['recueille', 'recueilles', 'recueille', 'recueillons', 'recueillez', 'recueillent'], fut: 'recueiller', pp: 'recueilli', psStem: 'recueill', psType: 'i' },
  'refaire':       { pres: ['refais', 'refais', 'refait', 'refaisons', 'refaites', 'refont'], fut: 'refer', pp: 'refait', psStem: 'ref', psType: 'i', subj: ['refasse', 'refasses', 'refasse', 'refassions', 'refassiez', 'refassent'], impStem: 'refais' },
  'relire':        { pres: ['relis', 'relis', 'relit', 'relisons', 'relisez', 'relisent'], pp: 'relu', psStem: 'rel', psType: 'u', impStem: 'relis' },
  'remettre':      { pres: ['remets', 'remets', 'remet', 'remettons', 'remettez', 'remettent'], pp: 'remis', psStem: 'rem', psType: 'i' },
  'renaître':      { pres: ['renais', 'renais', 'renaît', 'renaissons', 'renaissez', 'renaissent'], pp: 'rené', psStem: 'renaqu', psType: 'i', impStem: 'renaiss', auxEtre: true },
  'reprendre':     { pres: ['reprends', 'reprends', 'reprend', 'reprenons', 'reprenez', 'reprennent'], pp: 'repris', psStem: 'repr', psType: 'i', subj: ['reprenne', 'reprennes', 'reprenne', 'reprenions', 'repreniez', 'reprennent'] },
  'ressortir':     { pres: ['ressors', 'ressors', 'ressort', 'ressortons', 'ressortez', 'ressortent'], pp: 'ressorti', psStem: 'ressort', psType: 'i', auxEtre: true },
  'revêtir':       { pres: ['revêts', 'revêts', 'revêt', 'revêtons', 'revêtez', 'revêtent'], pp: 'revêtu', psStem: 'revêt', psType: 'i' },
  'revoir':        { pres: ['revois', 'revois', 'revoit', 'revoyons', 'revoyez', 'revoient'], fut: 'reverr', pp: 'revu', psStem: 'rev', psType: 'i', subj: ['revoie', 'revoies', 'revoie', 'revoyions', 'revoyiez', 'revoient'], impStem: 'revoy' },
  'rompre':        { pres: ['romps', 'romps', 'rompt', 'rompons', 'rompez', 'rompent'], pp: 'rompu', psStem: 'romp', psType: 'i' },
  's\'asseoir':    { pres: ['assieds', 'assieds', 'assied', 'asseyons', 'asseyez', 'asseyent'], fut: 'assiér', pp: 'assis', psStem: 'ass', psType: 'i', subj: ['asseye', 'asseyes', 'asseye', 'asseyions', 'asseyiez', 'asseyent'], impStem: 'assey' },
  'se plaindre':   { pres: ['plains', 'plains', 'plaint', 'plaignons', 'plaignez', 'plaignent'], pp: 'plaint', psStem: 'plaign', psType: 'i', impStem: 'plaign', auxEtre: true },
  'se repentir':   { pres: ['repens', 'repens', 'repent', 'repentons', 'repentez', 'repentent'], pp: 'repenti', psStem: 'repent', psType: 'i', auxEtre: true },
  'secourir':      { pres: ['secours', 'secours', 'secourt', 'secourons', 'secourez', 'secourent'], fut: 'secourr', pp: 'secouru', psStem: 'secour', psType: 'u' },
  'souscrire':     { pres: ['souscris', 'souscris', 'souscrit', 'souscrivons', 'souscrivez', 'souscrivent'], pp: 'souscrit', psStem: 'souscriv', psType: 'i', impStem: 'souscriv' },
  'soustraire':    { pres: ['soustrais', 'soustrais', 'soustrait', 'soustrayons', 'soustrayez', 'soustraient'], pp: 'soustrait', subj: ['soustraie', 'soustraies', 'soustraie', 'soustrayions', 'soustrayiez', 'soustraient'], impStem: 'soustray' },
  'subvenir':      { pres: ['subviens', 'subviens', 'subvient', 'subvenons', 'subvenez', 'subviennent'], fut: 'subviendr', pp: 'subvenu', psStem: 'subvin', psType: 'in', subj: ['subvienne', 'subviennes', 'subvienne', 'subvenions', 'subveniez', 'subviennent'] },
  'survenir':      { pres: ['surviens', 'surviens', 'survient', 'survenons', 'survenez', 'surviennent'], fut: 'surviendr', pp: 'survenu', psStem: 'survin', psType: 'in', subj: ['survienne', 'surviennes', 'survienne', 'survenions', 'surveniez', 'surviennent'], auxEtre: true },
  'taire':         { pres: ['tais', 'tais', 'tait', 'taisons', 'taisez', 'taisent'], pp: 'tu', psStem: 't', psType: 'u', impStem: 'tais' },
  'teindre':       { pres: ['teins', 'teins', 'teint', 'teignons', 'teignez', 'teignent'], pp: 'teint', psStem: 'teign', psType: 'i', impStem: 'teign' },
  'transcrire':    { pres: ['transcris', 'transcris', 'transcrit', 'transcrivons', 'transcrivez', 'transcrivent'], pp: 'transcrit', psStem: 'transcriv', psType: 'i', impStem: 'transcriv' },
  'transparaître': { pres: ['transparais', 'transparais', 'transparaît', 'transparaissons', 'transparaissez', 'transparaissent'], pp: 'transparu', psStem: 'transpar', psType: 'u', impStem: 'transparaiss' },
  'tressaillir':   { pres: ['tressaille', 'tressailles', 'tressaille', 'tressaillons', 'tressaillez', 'tressaillent'], pp: 'tressailli', psStem: 'tressaill', psType: 'i' },
  'vaincre':       { pres: ['vaincs', 'vaincs', 'vainc', 'vainquons', 'vainquez', 'vainquent'], pp: 'vaincu', psStem: 'vainqu', psType: 'i', impStem: 'vainqu' },

  // ----- abstraire (no passé simple) -----
  'abstraire':     { pres: ['abstrais', 'abstrais', 'abstrait', 'abstrayons', 'abstrayez', 'abstraient'], pp: 'abstrait', subj: ['abstraie', 'abstraies', 'abstraie', 'abstrayions', 'abstrayiez', 'abstraient'], impStem: 'abstray' },

  // ============================================================
  // Batch 2 — ~200 additional 3rd group irregular verbs
  // ============================================================

  // ----- -indre verbs (peindre-type: -eins/-eint/-eignons) -----
  'astreindre':    { pres: ['astreins', 'astreins', 'astreint', 'astreignons', 'astreignez', 'astreignent'], pp: 'astreint', psStem: 'astreign', psType: 'i', impStem: 'astreign' },
  'ceindre':       { pres: ['ceins', 'ceins', 'ceint', 'ceignons', 'ceignez', 'ceignent'], pp: 'ceint', psStem: 'ceign', psType: 'i', impStem: 'ceign' },
  'contraindre':   { pres: ['contrains', 'contrains', 'contraint', 'contraignons', 'contraignez', 'contraignent'], pp: 'contraint', psStem: 'contraign', psType: 'i', impStem: 'contraign' },
  'dépeindre':     { pres: ['dépeins', 'dépeins', 'dépeint', 'dépeignons', 'dépeignez', 'dépeignent'], pp: 'dépeint', psStem: 'dépeign', psType: 'i', impStem: 'dépeign' },
  'déteindre':     { pres: ['déteins', 'déteins', 'déteint', 'déteignons', 'déteignez', 'déteignent'], pp: 'déteint', psStem: 'déteign', psType: 'i', impStem: 'déteign' },
  'empreindre':    { pres: ['empreins', 'empreins', 'empreint', 'empreignons', 'empreignez', 'empreignent'], pp: 'empreint', psStem: 'empreign', psType: 'i', impStem: 'empreign' },
  'enceindre':     { pres: ['enceins', 'enceins', 'enceint', 'enceignons', 'enceignez', 'enceignent'], pp: 'enceint', psStem: 'enceign', psType: 'i', impStem: 'enceign' },
  'feindre':       { pres: ['feins', 'feins', 'feint', 'feignons', 'feignez', 'feignent'], pp: 'feint', psStem: 'feign', psType: 'i', impStem: 'feign' },
  'geindre':       { pres: ['geins', 'geins', 'geint', 'geignons', 'geignez', 'geignent'], pp: 'geint', psStem: 'geign', psType: 'i', impStem: 'geign' },
  'oindre':        { pres: ['oins', 'oins', 'oint', 'oignons', 'oignez', 'oignent'], pp: 'oint', psStem: 'oign', psType: 'i', impStem: 'oign' },
  'peindre':       { pres: ['peins', 'peins', 'peint', 'peignons', 'peignez', 'peignent'], pp: 'peint', psStem: 'peign', psType: 'i', impStem: 'peign' },
  'restreindre':   { pres: ['restreins', 'restreins', 'restreint', 'restreignons', 'restreignez', 'restreignent'], pp: 'restreint', psStem: 'restreign', psType: 'i', impStem: 'restreign' },
  'repeindre':     { pres: ['repeins', 'repeins', 'repeint', 'repeignons', 'repeignez', 'repeignent'], pp: 'repeint', psStem: 'repeign', psType: 'i', impStem: 'repeign' },

  // ----- -oindre verbs -----
  'adjoindre':     { pres: ['adjoins', 'adjoins', 'adjoint', 'adjoignons', 'adjoignez', 'adjoignent'], pp: 'adjoint', psStem: 'adjoign', psType: 'i', impStem: 'adjoign' },
  'conjoindre':    { pres: ['conjoins', 'conjoins', 'conjoint', 'conjoignons', 'conjoignez', 'conjoignent'], pp: 'conjoint', psStem: 'conjoign', psType: 'i', impStem: 'conjoign' },
  'disjoindre':    { pres: ['disjoins', 'disjoins', 'disjoint', 'disjoignons', 'disjoignez', 'disjoignent'], pp: 'disjoint', psStem: 'disjoign', psType: 'i', impStem: 'disjoign' },
  'rejoindre':     { pres: ['rejoins', 'rejoins', 'rejoint', 'rejoignons', 'rejoignez', 'rejoignent'], pp: 'rejoint', psStem: 'rejoign', psType: 'i', impStem: 'rejoign' },

  // ----- -uire verbs (conduire-type) -----
  'construire':    { pres: ['construis', 'construis', 'construit', 'construisons', 'construisez', 'construisent'], pp: 'construit', psStem: 'construis', psType: 'i', impStem: 'construis' },
  'conduire':      { pres: ['conduis', 'conduis', 'conduit', 'conduisons', 'conduisez', 'conduisent'], pp: 'conduit', psStem: 'conduis', psType: 'i', impStem: 'conduis' },
  'déduire':       { pres: ['déduis', 'déduis', 'déduit', 'déduisons', 'déduisez', 'déduisent'], pp: 'déduit', psStem: 'déduis', psType: 'i', impStem: 'déduis' },
  'enduire':       { pres: ['enduis', 'enduis', 'enduit', 'enduisons', 'enduisez', 'enduisent'], pp: 'enduit', psStem: 'enduis', psType: 'i', impStem: 'enduis' },
  'induire':       { pres: ['induis', 'induis', 'induit', 'induisons', 'induisez', 'induisent'], pp: 'induit', psStem: 'induis', psType: 'i', impStem: 'induis' },
  'instruire':     { pres: ['instruis', 'instruis', 'instruit', 'instruisons', 'instruisez', 'instruisent'], pp: 'instruit', psStem: 'instruis', psType: 'i', impStem: 'instruis' },
  'introduire':    { pres: ['introduis', 'introduis', 'introduit', 'introduisons', 'introduisez', 'introduisent'], pp: 'introduit', psStem: 'introduis', psType: 'i', impStem: 'introduis' },
  'méconduire':    { pres: ['méconduis', 'méconduis', 'méconduit', 'méconduisons', 'méconduisez', 'méconduisent'], pp: 'méconduit', psStem: 'méconduis', psType: 'i', impStem: 'méconduis' },
  'nuire':         { pres: ['nuis', 'nuis', 'nuit', 'nuisons', 'nuisez', 'nuisent'], pp: 'nui', psStem: 'nuis', psType: 'i', impStem: 'nuis' },
  'produire':      { pres: ['produis', 'produis', 'produit', 'produisons', 'produisez', 'produisent'], pp: 'produit', psStem: 'produis', psType: 'i', impStem: 'produis' },
  'réduire':       { pres: ['réduis', 'réduis', 'réduit', 'réduisons', 'réduisez', 'réduisent'], pp: 'réduit', psStem: 'réduis', psType: 'i', impStem: 'réduis' },
  'reproduire':    { pres: ['reproduis', 'reproduis', 'reproduit', 'reproduisons', 'reproduisez', 'reproduisent'], pp: 'reproduit', psStem: 'reproduis', psType: 'i', impStem: 'reproduis' },
  'reluire':       { pres: ['reluis', 'reluis', 'reluit', 'reluisons', 'reluisez', 'reluisent'], pp: 'relui', psStem: 'reluis', psType: 'i', impStem: 'reluis' },
  'séduire':       { pres: ['séduis', 'séduis', 'séduit', 'séduisons', 'séduisez', 'séduisent'], pp: 'séduit', psStem: 'séduis', psType: 'i', impStem: 'séduis' },
  'traduire':      { pres: ['traduis', 'traduis', 'traduit', 'traduisons', 'traduisez', 'traduisent'], pp: 'traduit', psStem: 'traduis', psType: 'i', impStem: 'traduis' },

  // ----- -ire verbs (dire/lire/écrire-type) -----
  'circoncire':    { pres: ['circoncis', 'circoncis', 'circoncit', 'circoncisons', 'circoncisez', 'circoncisent'], pp: 'circoncis', psStem: 'circ', psType: 'i', impStem: 'circoncis' },
  'dédire':        { pres: ['dédis', 'dédis', 'dédit', 'dédisons', 'dédisez', 'dédisent'], pp: 'dédit', psStem: 'déd', psType: 'i', impStem: 'dédis' },
  'dire':          { pres: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], pp: 'dit', psStem: 'd', psType: 'i', impStem: 'dis' },
  'élire':         { pres: ['élis', 'élis', 'élit', 'élisons', 'élisez', 'élisent'], pp: 'élu', psStem: 'él', psType: 'u', impStem: 'élis' },
  'écrire':        { pres: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'], pp: 'écrit', psStem: 'écriv', psType: 'i', impStem: 'écriv' },
  'interdire':     { pres: ['interdis', 'interdis', 'interdit', 'interdisons', 'interdisez', 'interdisent'], pp: 'interdit', psStem: 'interd', psType: 'i', impStem: 'interdis' },
  'lire':          { pres: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'], pp: 'lu', psStem: 'l', psType: 'u', impStem: 'lis' },
  'prédire':       { pres: ['prédis', 'prédis', 'prédit', 'prédisons', 'prédisez', 'prédisent'], pp: 'prédit', psStem: 'préd', psType: 'i', impStem: 'prédis' },
  'prescrire':     { pres: ['prescris', 'prescris', 'prescrit', 'prescrivons', 'prescrivez', 'prescrivent'], pp: 'prescrit', psStem: 'prescriv', psType: 'i', impStem: 'prescriv' },
  'proscrire':     { pres: ['proscris', 'proscris', 'proscrit', 'proscrivons', 'proscrivez', 'proscrivent'], pp: 'proscrit', psStem: 'proscriv', psType: 'i', impStem: 'proscriv' },
  'redire':        { pres: ['redis', 'redis', 'redit', 'redisons', 'redites', 'redisent'], pp: 'redit', psStem: 'red', psType: 'i', impStem: 'redis' },
  'récrire':       { pres: ['récris', 'récris', 'récrit', 'récrivons', 'récrivez', 'récrivent'], pp: 'récrit', psStem: 'récriv', psType: 'i', impStem: 'récriv' },
  'réélire':       { pres: ['réélis', 'réélis', 'réélit', 'réélisons', 'réélisez', 'réélisent'], pp: 'réélu', psStem: 'réél', psType: 'u', impStem: 'réélis' },
  'rire':          { pres: ['ris', 'ris', 'rit', 'rions', 'riez', 'rient'], pp: 'ri', psStem: 'r', psType: 'i', impStem: 'ri' },
  'sourire':       { pres: ['souris', 'souris', 'sourit', 'sourions', 'souriez', 'sourient'], pp: 'souri', psStem: 'sour', psType: 'i', impStem: 'souri' },
  'suffire':       { pres: ['suffis', 'suffis', 'suffit', 'suffisons', 'suffisez', 'suffisent'], pp: 'suffi', psStem: 'suff', psType: 'i', impStem: 'suffis' },
  'frire':         { pres: ['fris', 'fris', 'frit', 'fris', 'fris', 'fris'], pp: 'frit', psStem: 'fr', psType: 'i' },

  // ----- -aître/-oître verbs -----
  'apparaître':    { pres: ['apparais', 'apparais', 'apparaît', 'apparaissons', 'apparaissez', 'apparaissent'], pp: 'apparu', psStem: 'appar', psType: 'u', impStem: 'apparaiss' },
  'connaître':     { pres: ['connais', 'connais', 'connaît', 'connaissons', 'connaissez', 'connaissent'], pp: 'connu', psStem: 'conn', psType: 'u', impStem: 'connaiss' },
  'naître':        { pres: ['nais', 'nais', 'naît', 'naissons', 'naissez', 'naissent'], pp: 'né', psStem: 'naqu', psType: 'i', impStem: 'naiss', auxEtre: true },
  'paraître':      { pres: ['parais', 'parais', 'paraît', 'paraissons', 'paraissez', 'paraissent'], pp: 'paru', psStem: 'par', psType: 'u', impStem: 'paraiss' },
  'paître':        { pres: ['pais', 'pais', 'paît', 'paissons', 'paissez', 'paissent'], pp: 'pu', impStem: 'paiss' },
  'reconnaître':   { pres: ['reconnais', 'reconnais', 'reconnaît', 'reconnaissons', 'reconnaissez', 'reconnaissent'], pp: 'reconnu', psStem: 'reconn', psType: 'u', impStem: 'reconnaiss' },
  'repaître':      { pres: ['repais', 'repais', 'repaît', 'repaissons', 'repaissez', 'repaissent'], pp: 'repu', psStem: 'rep', psType: 'u', impStem: 'repaiss' },

  // ----- -endre/-ondre/-erdre verbs -----
  'apprendre':     { pres: ['apprends', 'apprends', 'apprend', 'apprenons', 'apprenez', 'apprennent'], pp: 'appris', psStem: 'appr', psType: 'i', subj: ['apprenne', 'apprennes', 'apprenne', 'apprenions', 'appreniez', 'apprennent'] },
  'comprendre':    { pres: ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'], pp: 'compris', psStem: 'compr', psType: 'i', subj: ['comprenne', 'comprennes', 'comprenne', 'comprenions', 'compreniez', 'comprennent'] },
  'entreprendre':  { pres: ['entreprends', 'entreprends', 'entreprend', 'entreprenons', 'entreprenez', 'entreprennent'], pp: 'entrepris', psStem: 'entrepr', psType: 'i', subj: ['entreprenne', 'entreprennes', 'entreprenne', 'entreprenions', 'entrepreniez', 'entreprennent'] },
  'méprendre':     { pres: ['méprends', 'méprends', 'méprend', 'méprenons', 'méprenez', 'méprennent'], pp: 'mépris', psStem: 'mépr', psType: 'i', subj: ['méprenne', 'méprennes', 'méprenne', 'méprenions', 'mépreniez', 'méprennent'] },
  'prendre':       { pres: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], pp: 'pris', psStem: 'pr', psType: 'i', subj: ['prenne', 'prennes', 'prenne', 'prenions', 'preniez', 'prennent'] },
  'surprendre':    { pres: ['surprends', 'surprends', 'surprend', 'surprenons', 'surprenez', 'surprennent'], pp: 'surpris', psStem: 'surpr', psType: 'i', subj: ['surprenne', 'surprennes', 'surprenne', 'surprenions', 'surpreniez', 'surprennent'] },
  'confondre':     { pres: ['confonds', 'confonds', 'confond', 'confondons', 'confondez', 'confondent'], pp: 'confondu', psStem: 'confond', psType: 'i' },
  'correspondre':  { pres: ['corresponds', 'corresponds', 'correspond', 'correspondons', 'correspondez', 'correspondent'], pp: 'correspondu', psStem: 'correspond', psType: 'i' },
  'fondre':        { pres: ['fonds', 'fonds', 'fond', 'fondons', 'fondez', 'fondent'], pp: 'fondu', psStem: 'fond', psType: 'i' },
  'mordre':        { pres: ['mords', 'mords', 'mord', 'mordons', 'mordez', 'mordent'], pp: 'mordu', psStem: 'mord', psType: 'i' },
  'perdre':        { pres: ['perds', 'perds', 'perd', 'perdons', 'perdez', 'perdent'], pp: 'perdu', psStem: 'perd', psType: 'i' },
  'pondre':        { pres: ['ponds', 'ponds', 'pond', 'pondons', 'pondez', 'pondent'], pp: 'pondu', psStem: 'pond', psType: 'i' },
  'répondre':      { pres: ['réponds', 'réponds', 'répond', 'répondons', 'répondez', 'répondent'], pp: 'répondu', psStem: 'répond', psType: 'i' },
  'tendre':        { pres: ['tends', 'tends', 'tend', 'tendons', 'tendez', 'tendent'], pp: 'tendu', psStem: 'tend', psType: 'i' },
  'tondre':        { pres: ['tonds', 'tonds', 'tond', 'tondons', 'tondez', 'tondent'], pp: 'tondu', psStem: 'tond', psType: 'i' },
  'tordre':        { pres: ['tords', 'tords', 'tord', 'tordons', 'tordez', 'tordent'], pp: 'tordu', psStem: 'tord', psType: 'i' },
  'vendre':        { pres: ['vends', 'vends', 'vend', 'vendons', 'vendez', 'vendent'], pp: 'vendu', psStem: 'vend', psType: 'i' },
  'détendre':      { pres: ['détends', 'détends', 'détend', 'détendons', 'détendez', 'détendent'], pp: 'détendu', psStem: 'détend', psType: 'i' },
  'distendre':     { pres: ['distends', 'distends', 'distend', 'distendons', 'distendez', 'distendent'], pp: 'distendu', psStem: 'distend', psType: 'i' },
  'entendre':      { pres: ['entends', 'entends', 'entend', 'entendons', 'entendez', 'entendent'], pp: 'entendu', psStem: 'entend', psType: 'i' },
  'étendre':       { pres: ['étends', 'étends', 'étend', 'étendons', 'étendez', 'étendent'], pp: 'étendu', psStem: 'étend', psType: 'i' },
  'prétendre':     { pres: ['prétends', 'prétends', 'prétend', 'prétendons', 'prétendez', 'prétendent'], pp: 'prétendu', psStem: 'prétend', psType: 'i' },
  'attendre':      { pres: ['attends', 'attends', 'attend', 'attendons', 'attendez', 'attendent'], pp: 'attendu', psStem: 'attend', psType: 'i' },
  'défendre':      { pres: ['défends', 'défends', 'défend', 'défendons', 'défendez', 'défendent'], pp: 'défendu', psStem: 'défend', psType: 'i' },
  'descendre':     { pres: ['descends', 'descends', 'descend', 'descendons', 'descendez', 'descendent'], pp: 'descendu', psStem: 'descend', psType: 'i', auxEtre: true },
  'fendre':        { pres: ['fends', 'fends', 'fend', 'fendons', 'fendez', 'fendent'], pp: 'fendu', psStem: 'fend', psType: 'i' },
  'pendre':        { pres: ['pends', 'pends', 'pend', 'pendons', 'pendez', 'pendent'], pp: 'pendu', psStem: 'pend', psType: 'i' },
  'rendre':        { pres: ['rends', 'rends', 'rend', 'rendons', 'rendez', 'rendent'], pp: 'rendu', psStem: 'rend', psType: 'i' },
  'répandre':      { pres: ['répands', 'répands', 'répand', 'répandons', 'répandez', 'répandent'], pp: 'répandu', psStem: 'répand', psType: 'i' },
  'suspendre':     { pres: ['suspends', 'suspends', 'suspend', 'suspendons', 'suspendez', 'suspendent'], pp: 'suspendu', psStem: 'suspend', psType: 'i' },
  'dépendre':      { pres: ['dépends', 'dépends', 'dépend', 'dépendons', 'dépendez', 'dépendent'], pp: 'dépendu', psStem: 'dépend', psType: 'i' },

  // ----- -ettre verbs (mettre-type) -----
  'admettre':      { pres: ['admets', 'admets', 'admet', 'admettons', 'admettez', 'admettent'], pp: 'admis', psStem: 'adm', psType: 'i' },
  'commettre':     { pres: ['commets', 'commets', 'commet', 'commettons', 'commettez', 'commettent'], pp: 'commis', psStem: 'comm', psType: 'i' },
  'compromettre':  { pres: ['compromets', 'compromets', 'compromet', 'compromettons', 'compromettez', 'compromettent'], pp: 'compromis', psStem: 'comprom', psType: 'i' },
  'émettre':       { pres: ['émets', 'émets', 'émet', 'émettons', 'émettez', 'émettent'], pp: 'émis', psStem: 'ém', psType: 'i' },
  'mettre':        { pres: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], pp: 'mis', psStem: 'm', psType: 'i' },
  'permettre':     { pres: ['permets', 'permets', 'permet', 'permettons', 'permettez', 'permettent'], pp: 'permis', psStem: 'perm', psType: 'i' },
  'soumettre':     { pres: ['soumets', 'soumets', 'soumet', 'soumettons', 'soumettez', 'soumettent'], pp: 'soumis', psStem: 'soum', psType: 'i' },
  'transmettre':   { pres: ['transmets', 'transmets', 'transmet', 'transmettons', 'transmettez', 'transmettent'], pp: 'transmis', psStem: 'transm', psType: 'i' },

  // ----- -attre verbs -----
  'battre':        { pres: ['bats', 'bats', 'bat', 'battons', 'battez', 'battent'], pp: 'battu', psStem: 'batt', psType: 'i' },
  'combattre':     { pres: ['combats', 'combats', 'combat', 'combattons', 'combattez', 'combattent'], pp: 'combattu', psStem: 'combatt', psType: 'i' },
  'débattre':      { pres: ['débats', 'débats', 'débat', 'débattons', 'débattez', 'débattent'], pp: 'débattu', psStem: 'débatt', psType: 'i' },

  // ----- -ompre verbs -----
  'corrompre':     { pres: ['corromps', 'corromps', 'corrompt', 'corrompons', 'corrompez', 'corrompent'], pp: 'corrompu', psStem: 'corromp', psType: 'i' },
  'interrompre':   { pres: ['interromps', 'interromps', 'interrompt', 'interrompons', 'interrompez', 'interrompent'], pp: 'interrompu', psStem: 'interromp', psType: 'i' },

  // ----- -aincre verbs -----
  'convaincre':    { pres: ['convaincs', 'convaincs', 'convainc', 'convainquons', 'convainquez', 'convainquent'], pp: 'convaincu', psStem: 'convainqu', psType: 'i', impStem: 'convainqu' },

  // ----- -oir verbs -----
  'avoir':         { pres: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], fut: 'aur', pp: 'eu', psStem: 'e', psType: 'u', subj: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'], imp: ['aie', 'ayons', 'ayez'] },
  'choir':         { pres: ['chois', 'chois', 'choit', 'choyons', 'choyez', 'choient'], fut: 'choir', pp: 'chu', psStem: 'ch', psType: 'u' },
  'déchoir':       { pres: ['déchois', 'déchois', 'déchoit', 'déchoyons', 'déchoyez', 'déchoient'], fut: 'décherr', pp: 'déchu', psStem: 'déch', psType: 'u', subj: ['déchoie', 'déchoies', 'déchoie', 'déchoyions', 'déchoyiez', 'déchoient'], auxEtre: true },
  'devoir':        { pres: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], fut: 'devr', pp: 'dû', psStem: 'd', psType: 'u', subj: ['doive', 'doives', 'doive', 'devions', 'deviez', 'doivent'] },
  'échoir':        { pres: ['échois', 'échois', 'échoit', 'échoyons', 'échoyez', 'échoient'], fut: 'écherr', pp: 'échu', psStem: 'éch', psType: 'u', subj: ['échoie', 'échoies', 'échoie', 'échoyions', 'échoyiez', 'échoient'], auxEtre: true },
  'émouvoir':      { pres: ['émeus', 'émeus', 'émeut', 'émouvons', 'émouvez', 'émeuvent'], fut: 'émouvr', pp: 'ému', psStem: 'ém', psType: 'u', subj: ['émeuve', 'émeuves', 'émeuve', 'émouvions', 'émouviez', 'émeuvent'], impStem: 'émouv' },
  'mouvoir':       { pres: ['meus', 'meus', 'meut', 'mouvons', 'mouvez', 'meuvent'], fut: 'mouvr', pp: 'mû', psStem: 'm', psType: 'u', subj: ['meuve', 'meuves', 'meuve', 'mouvions', 'mouviez', 'meuvent'], impStem: 'mouv' },
  'percevoir':     { pres: ['perçois', 'perçois', 'perçoit', 'percevons', 'percevez', 'perçoivent'], fut: 'percevr', pp: 'perçu', psStem: 'perç', psType: 'u', subj: ['perçoive', 'perçoives', 'perçoive', 'percevions', 'perceviez', 'perçoivent'] },
  'pouvoir':       { pres: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], fut: 'pourr', pp: 'pu', psStem: 'p', psType: 'u', subj: ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'] },
  'promouvoir':    { pres: ['promeus', 'promeus', 'promeut', 'promouvons', 'promouvez', 'promeuvent'], fut: 'promouvr', pp: 'promu', psStem: 'prom', psType: 'u', subj: ['promeuve', 'promeuves', 'promeuve', 'promouvions', 'promouviez', 'promeuvent'], impStem: 'promouv' },
  'prévaloir':     { pres: ['prévaux', 'prévaux', 'prévaut', 'prévalons', 'prévalez', 'prévalent'], fut: 'prévaudr', pp: 'prévalu', psStem: 'préval', psType: 'u', subj: ['prévale', 'prévales', 'prévale', 'prévalions', 'prévaliez', 'prévalent'] },
  'recevoir':      { pres: ['reçois', 'reçois', 'reçoit', 'recevons', 'recevez', 'reçoivent'], fut: 'recevr', pp: 'reçu', psStem: 'reç', psType: 'u', subj: ['reçoive', 'reçoives', 'reçoive', 'recevions', 'receviez', 'reçoivent'] },
  'savoir':        { pres: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], fut: 'saur', pp: 'su', psStem: 's', psType: 'u', subj: ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'], imp: ['sache', 'sachons', 'sachez'] },
  'surseoir':      { pres: ['sursois', 'sursois', 'sursoit', 'sursoyons', 'sursoyez', 'sursoient'], fut: 'surseoir', pp: 'sursis', psStem: 'surs', psType: 'i', subj: ['sursoie', 'sursoies', 'sursoie', 'sursoyions', 'sursoyiez', 'sursoient'], impStem: 'sursoy' },
  'valoir':        { pres: ['vaux', 'vaux', 'vaut', 'valons', 'valez', 'valent'], fut: 'vaudr', pp: 'valu', psStem: 'val', psType: 'u', subj: ['vaille', 'vailles', 'vaille', 'valions', 'valiez', 'vaillent'] },
  'voir':          { pres: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], fut: 'verr', pp: 'vu', psStem: 'v', psType: 'i', subj: ['voie', 'voies', 'voie', 'voyions', 'voyiez', 'voient'], impStem: 'voy' },
  'vouloir':       { pres: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], fut: 'voudr', pp: 'voulu', psStem: 'voul', psType: 'u', subj: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent'], imp: ['veuille', 'veuillons', 'veuillez'] },

  // ----- -ir verbs (3rd group, no -iss-) -----
  'bouillir':      { pres: ['bous', 'bous', 'bout', 'bouillons', 'bouillez', 'bouillent'], pp: 'bouilli', psStem: 'bouill', psType: 'i' },
  'conquérir':     { pres: ['conquiers', 'conquiers', 'conquiert', 'conquérons', 'conquérez', 'conquièrent'], fut: 'conquerr', pp: 'conquis', psStem: 'conqu', psType: 'i', subj: ['conquière', 'conquières', 'conquière', 'conquérions', 'conquériez', 'conquièrent'] },
  'consentir':     { pres: ['consens', 'consens', 'consent', 'consentons', 'consentez', 'consentent'], pp: 'consenti', psStem: 'consent', psType: 'i' },
  'courir':        { pres: ['cours', 'cours', 'court', 'courons', 'courez', 'courent'], fut: 'courr', pp: 'couru', psStem: 'cour', psType: 'u' },
  'couvrir':       { pres: ['couvre', 'couvres', 'couvre', 'couvrons', 'couvrez', 'couvrent'], pp: 'couvert', psStem: 'couvr', psType: 'i' },
  'découvrir':     { pres: ['découvre', 'découvres', 'découvre', 'découvrons', 'découvrez', 'découvrent'], pp: 'découvert', psStem: 'découvr', psType: 'i' },
  'dormir':        { pres: ['dors', 'dors', 'dort', 'dormons', 'dormez', 'dorment'], pp: 'dormi', psStem: 'dorm', psType: 'i' },
  'encourir':      { pres: ['encours', 'encours', 'encourt', 'encourons', 'encourez', 'encourent'], fut: 'encourr', pp: 'encouru', psStem: 'encour', psType: 'u' },
  'faillir':       { pres: ['faux', 'faux', 'faut', 'faillons', 'faillez', 'faillent'], fut: 'faillir', pp: 'failli', psStem: 'faill', psType: 'i' },
  'mourir':        { pres: ['meurs', 'meurs', 'meurt', 'mourons', 'mourez', 'meurent'], fut: 'mourr', pp: 'mort', psStem: 'mour', psType: 'u', subj: ['meure', 'meures', 'meure', 'mourions', 'mouriez', 'meurent'], auxEtre: true },
  'offrir':        { pres: ['offre', 'offres', 'offre', 'offrons', 'offrez', 'offrent'], pp: 'offert', psStem: 'offr', psType: 'i' },
  'ouvrir':        { pres: ['ouvre', 'ouvres', 'ouvre', 'ouvrons', 'ouvrez', 'ouvrent'], pp: 'ouvert', psStem: 'ouvr', psType: 'i' },
  'partir':        { pres: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'], pp: 'parti', psStem: 'part', psType: 'i', auxEtre: true },
  'requérir':      { pres: ['requiers', 'requiers', 'requiert', 'requérons', 'requérez', 'requièrent'], fut: 'requerr', pp: 'requis', psStem: 'requ', psType: 'i', subj: ['requière', 'requières', 'requière', 'requérions', 'requériez', 'requièrent'] },
  'ressentir':     { pres: ['ressens', 'ressens', 'ressent', 'ressentons', 'ressentez', 'ressentent'], pp: 'ressenti', psStem: 'ressent', psType: 'i' },
  'recouvrir':     { pres: ['recouvre', 'recouvres', 'recouvre', 'recouvrons', 'recouvrez', 'recouvrent'], pp: 'recouvert', psStem: 'recouvr', psType: 'i' },
  'rouvrir':       { pres: ['rouvre', 'rouvres', 'rouvre', 'rouvrons', 'rouvrez', 'rouvrent'], pp: 'rouvert', psStem: 'rouvr', psType: 'i' },
  'sentir':        { pres: ['sens', 'sens', 'sent', 'sentons', 'sentez', 'sentent'], pp: 'senti', psStem: 'sent', psType: 'i' },
  'servir':        { pres: ['sers', 'sers', 'sert', 'servons', 'servez', 'servent'], pp: 'servi', psStem: 'serv', psType: 'i' },
  'sortir':        { pres: ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'], pp: 'sorti', psStem: 'sort', psType: 'i', auxEtre: true },
  'souffrir':      { pres: ['souffre', 'souffres', 'souffre', 'souffrons', 'souffrez', 'souffrent'], pp: 'souffert', psStem: 'souffr', psType: 'i' },
  'tenir':         { pres: ['tiens', 'tiens', 'tient', 'tenons', 'tenez', 'tiennent'], fut: 'tiendr', pp: 'tenu', psStem: 'tin', psType: 'in', subj: ['tienne', 'tiennes', 'tienne', 'tenions', 'teniez', 'tiennent'] },
  'venir':         { pres: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], fut: 'viendr', pp: 'venu', psStem: 'vin', psType: 'in', subj: ['vienne', 'viennes', 'vienne', 'venions', 'veniez', 'viennent'], auxEtre: true },
  'devenir':       { pres: ['deviens', 'deviens', 'devient', 'devenons', 'devenez', 'deviennent'], fut: 'deviendr', pp: 'devenu', psStem: 'devin', psType: 'in', subj: ['devienne', 'deviennes', 'devienne', 'devenions', 'deveniez', 'deviennent'], auxEtre: true },
  'maintenir':     { pres: ['maintiens', 'maintiens', 'maintient', 'maintenons', 'maintenez', 'maintiennent'], fut: 'maintiendr', pp: 'maintenu', psStem: 'maintin', psType: 'in', subj: ['maintienne', 'maintiennes', 'maintienne', 'maintenions', 'mainteniez', 'maintiennent'] },
  'obtenir':       { pres: ['obtiens', 'obtiens', 'obtient', 'obtenons', 'obtenez', 'obtiennent'], fut: 'obtiendr', pp: 'obtenu', psStem: 'obtin', psType: 'in', subj: ['obtienne', 'obtiennes', 'obtienne', 'obtenions', 'obteniez', 'obtiennent'] },
  'parvenir':      { pres: ['parviens', 'parviens', 'parvient', 'parvenons', 'parvenez', 'parviennent'], fut: 'parviendr', pp: 'parvenu', psStem: 'parvin', psType: 'in', subj: ['parvienne', 'parviennes', 'parvienne', 'parvenions', 'parveniez', 'parviennent'], auxEtre: true },
  'prévenir':      { pres: ['préviens', 'préviens', 'prévient', 'prévenons', 'prévenez', 'préviennent'], fut: 'préviendr', pp: 'prévenu', psStem: 'prévin', psType: 'in', subj: ['prévienne', 'préviennes', 'prévienne', 'prévenions', 'préveniez', 'préviennent'] },
  'retenir':       { pres: ['retiens', 'retiens', 'retient', 'retenons', 'retenez', 'retiennent'], fut: 'retiendr', pp: 'retenu', psStem: 'retin', psType: 'in', subj: ['retienne', 'retiennes', 'retienne', 'retenions', 'reteniez', 'retiennent'] },
  'revenir':       { pres: ['reviens', 'reviens', 'revient', 'revenons', 'revenez', 'reviennent'], fut: 'reviendr', pp: 'revenu', psStem: 'revin', psType: 'in', subj: ['revienne', 'reviennes', 'revienne', 'revenions', 'reveniez', 'reviennent'], auxEtre: true },
  'soutenir':      { pres: ['soutiens', 'soutiens', 'soutient', 'soutenons', 'soutenez', 'soutiennent'], fut: 'soutiendr', pp: 'soutenu', psStem: 'soutin', psType: 'in', subj: ['soutienne', 'soustiennes', 'soutienne', 'soutenions', 'souteniez', 'soutiennent'] },
  'entretenir':    { pres: ['entretiens', 'entretiens', 'entretient', 'entretenons', 'entretenez', 'entretiennent'], fut: 'entretiendr', pp: 'entretenu', psStem: 'entretin', psType: 'in', subj: ['entretienne', 'entretiennes', 'entretienne', 'entretenions', 'entreteniez', 'entretiennent'] },
  'intervenir':    { pres: ['interviens', 'interviens', 'intervient', 'intervenons', 'intervenez', 'interviennent'], fut: 'interviendr', pp: 'intervenu', psStem: 'intervin', psType: 'in', subj: ['intervienne', 'interviennes', 'intervienne', 'intervenions', 'interveniez', 'interviennent'], auxEtre: true },
  'vêtir':         { pres: ['vêts', 'vêts', 'vêt', 'vêtons', 'vêtez', 'vêtent'], pp: 'vêtu', psStem: 'vêt', psType: 'i' },

  // ----- -ivre verbs -----
  'vivre':         { pres: ['vis', 'vis', 'vit', 'vivons', 'vivez', 'vivent'], pp: 'vécu', psStem: 'véc', psType: 'u', impStem: 'viv' },
  'survivre':      { pres: ['survis', 'survis', 'survit', 'survivons', 'survivez', 'survivent'], pp: 'survécu', psStem: 'survéc', psType: 'u', impStem: 'surviv' },
  'revivre':       { pres: ['revis', 'revis', 'revit', 'revivons', 'revivez', 'revivent'], pp: 'revécu', psStem: 'revéc', psType: 'u', impStem: 'reviv' },
  'suivre':        { pres: ['suis', 'suis', 'suit', 'suivons', 'suivez', 'suivent'], pp: 'suivi', psStem: 'suiv', psType: 'i', impStem: 'suiv' },
  'ensuivre':      { pres: ['ensuis', 'ensuis', 'ensuit', 'ensuivons', 'ensuivez', 'ensuivent'], pp: 'ensuivi', psStem: 'ensuiv', psType: 'i', impStem: 'ensuiv' },

  // ----- -aire verbs -----
  'plaire':        { pres: ['plais', 'plais', 'plaît', 'plaisons', 'plaisez', 'plaisent'], pp: 'plu', psStem: 'pl', psType: 'u', impStem: 'plais' },
  'complaire':     { pres: ['complais', 'complais', 'complaît', 'complaisons', 'complaisez', 'complaisent'], pp: 'complu', psStem: 'compl', psType: 'u', impStem: 'complais' },
  'braire':        { pres: ['brais', 'brais', 'brait', 'brayons', 'brayez', 'braient'], pp: 'brait', impStem: 'bray' },
  'distraire':     { pres: ['distrais', 'distrais', 'distrait', 'distrayons', 'distrayez', 'distraient'], pp: 'distrait', subj: ['distraie', 'distraies', 'distraie', 'distrayions', 'distrayiez', 'distraient'], impStem: 'distray' },
  'extraire':      { pres: ['extrais', 'extrais', 'extrait', 'extrayons', 'extrayez', 'extraient'], pp: 'extrait', subj: ['extraie', 'extraies', 'extraie', 'extrayions', 'extrayiez', 'extraient'], impStem: 'extray' },
  'traire':        { pres: ['trais', 'trais', 'trait', 'trayons', 'trayez', 'traient'], pp: 'trait', subj: ['traie', 'traies', 'traie', 'trayions', 'trayiez', 'traient'], impStem: 'tray' },

  // ----- -clure verbs -----
  'conclure':      { pres: ['conclus', 'conclus', 'conclut', 'concluons', 'concluez', 'concluent'], pp: 'conclu', psStem: 'concl', psType: 'u' },
  'exclure':       { pres: ['exclus', 'exclus', 'exclut', 'excluons', 'excluez', 'excluent'], pp: 'exclu', psStem: 'excl', psType: 'u' },
  'occlure':       { pres: ['occlus', 'occlus', 'occlut', 'occluons', 'occluez', 'occluent'], pp: 'occlus', psStem: 'occl', psType: 'u' },
  'reclure':       { pres: ['reclus', 'reclus', 'reclut', 'recluons', 'recluez', 'recluent'], pp: 'reclus', psStem: 'recl', psType: 'u' },

  // ----- -oudre verbs -----
  'coudre':        { pres: ['couds', 'couds', 'coud', 'cousons', 'cousez', 'cousent'], pp: 'cousu', psStem: 'cous', psType: 'i', impStem: 'cous' },
  'résoudre':      { pres: ['résous', 'résous', 'résout', 'résolvons', 'résolvez', 'résolvent'], pp: 'résolu', psStem: 'résolv', psType: 'u', impStem: 'résolv' },

  // ----- Faire compounds -----
  'faire':         { pres: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], fut: 'fer', pp: 'fait', psStem: 'f', psType: 'i', subj: ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'], impStem: 'fais' },
  'satisfaire':    { pres: ['satisfais', 'satisfais', 'satisfait', 'satisfaisons', 'satisfaites', 'satisfont'], fut: 'satisfer', pp: 'satisfait', psStem: 'satisf', psType: 'i', subj: ['satisfasse', 'satisfasses', 'satisfasse', 'satisfassions', 'satisfassiez', 'satisfassent'], impStem: 'satisfais' },
  'forfaire':      { pres: ['forfais', 'forfais', 'forfait', 'forfaisons', 'forfaites', 'forfont'], fut: 'forfer', pp: 'forfait', psStem: 'forf', psType: 'i', subj: ['forfasse', 'forfasses', 'forfasse', 'forfassions', 'forfassiez', 'forfassent'], impStem: 'forfais' },
  'malfaire':      { pres: ['malfais', 'malfais', 'malfait', 'malfaisons', 'malfaites', 'malfont'], fut: 'malfer', pp: 'malfait', psStem: 'malf', psType: 'i', subj: ['malfasse', 'malfasses', 'malfasse', 'malfassions', 'malfassiez', 'malfassent'], impStem: 'malfais' },
  'méfaire':       { pres: ['méfais', 'méfais', 'méfait', 'méfaisons', 'méfaites', 'méfont'], fut: 'méfer', pp: 'méfait', psStem: 'méf', psType: 'i', subj: ['méfasse', 'méfasses', 'méfasse', 'méfassions', 'méfassiez', 'méfassent'], impStem: 'méfais' },
  'surfaire':      { pres: ['surfais', 'surfais', 'surfait', 'surfaisons', 'surfaites', 'surfont'], fut: 'surfer', pp: 'surfait', psStem: 'surf', psType: 'i', subj: ['surfasse', 'surfasses', 'surfasse', 'surfassions', 'surfassiez', 'surfassent'], impStem: 'surfais' },

  // ----- Special / être / aller -----
  'être':          { pres: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], fut: 'ser', pp: 'été', psStem: 'f', psType: 'u', subj: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'], imp: ['sois', 'soyons', 'soyez'], impStem: 'ét' },
  'aller':         { pres: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], fut: 'ir', pp: 'allé', subj: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'], imp: ['va', 'allons', 'allez'], auxEtre: true },
  'envoyer':       { pres: ['envoie', 'envoies', 'envoie', 'envoyons', 'envoyez', 'envoient'], fut: 'enverr', pp: 'envoyé', subj: ['envoie', 'envoies', 'envoie', 'envoyions', 'envoyiez', 'envoient'], impStem: 'envoy' },
  'renvoyer':      { pres: ['renvoie', 'renvoies', 'renvoie', 'renvoyons', 'renvoyez', 'renvoient'], fut: 'renverr', pp: 'renvoyé', subj: ['renvoie', 'renvoies', 'renvoie', 'renvoyions', 'renvoyiez', 'renvoient'], impStem: 'renvoy' },

  // ----- -clore verbs -----
  'clore':         { pres: ['clos', 'clos', 'clôt', 'closons', 'closez', 'closent'], pp: 'clos', subj: ['close', 'closes', 'close', 'closions', 'closiez', 'closent'] },
  'déclore':       { pres: ['déclos', 'déclos', 'déclôt', 'déclosons', 'déclosez', 'déclosent'], pp: 'déclos', subj: ['déclose', 'décloses', 'déclose', 'déclosions', 'déclosiez', 'déclosent'] },
  'éclore':        { pres: ['éclos', 'éclos', 'éclôt', 'éclosons', 'éclosez', 'éclosent'], pp: 'éclos', subj: ['éclose', 'écloses', 'éclose', 'éclosions', 'éclosiez', 'éclosent'], auxEtre: true },
  'enclore':       { pres: ['enclos', 'enclos', 'enclôt', 'enclosons', 'enclosez', 'enclosent'], pp: 'enclos', subj: ['enclose', 'encloses', 'enclose', 'enclosions', 'enclosiez', 'enclosent'] },
  'forclore':      { pres: ['forclos', 'forclos', 'forclôt', 'forclosons', 'forclosez', 'forclosent'], pp: 'forclos', subj: ['forclose', 'forcloses', 'forclose', 'forclosions', 'forclosiez', 'forclosent'] },

  // ----- Misc irregular -----
  'croire':        { pres: ['crois', 'crois', 'croit', 'croyons', 'croyez', 'croient'], pp: 'cru', psStem: 'cr', psType: 'u', subj: ['croie', 'croies', 'croie', 'croyions', 'croyiez', 'croient'], impStem: 'croy' },
  'gésir':         { pres: ['gis', 'gis', 'gît', 'gisons', 'gisez', 'gisent'], pp: 'gi', impStem: 'gis' },
  's\'enfuir':     { pres: ['enfuis', 'enfuis', 'enfuit', 'enfuyons', 'enfuyez', 'enfuient'], pp: 'enfui', psStem: 'enfu', psType: 'i', subj: ['enfuie', 'enfuies', 'enfuie', 'enfuyions', 'enfuyiez', 'enfuient'], impStem: 'enfuy', auxEtre: true },
  'se souvenir':   { pres: ['souviens', 'souviens', 'souvient', 'souvenons', 'souvenez', 'souviennent'], fut: 'souviendr', pp: 'souvenu', psStem: 'souvin', psType: 'in', subj: ['souvienne', 'souviennes', 'souvienne', 'souvenions', 'souveniez', 'souviennent'], auxEtre: true },
  'se taire':      { pres: ['tais', 'tais', 'tait', 'taisons', 'taisez', 'taisent'], pp: 'tu', psStem: 't', psType: 'u', impStem: 'tais', auxEtre: true },
  's\'évanouir':   { pres: ['évanouis', 'évanouis', 'évanouit', 'évanouissons', 'évanouissez', 'évanouissent'], pp: 'évanoui', psStem: 'évanoui', psType: 'i', auxEtre: true },
  'accroire':      { pres: ['accrois', 'accrois', 'accroit', 'accroyons', 'accroyez', 'accroient'], pp: 'accru' },
  'bruire':        { pres: ['bruis', 'bruis', 'bruit', 'bruissons', 'bruissez', 'bruissent'], pp: 'brui', impStem: 'bruiss' },
  'chaloir':       { pres: ['chaut', 'chaut', 'chaut', 'chaut', 'chaut', 'chaut'], pp: 'chalu' },
  'comparoir':     { pres: ['comparois', 'comparois', 'comparoit', 'comparoyons', 'comparoyez', 'comparoient'], pp: 'comparu', psStem: 'compar', psType: 'u' },
  'quérir':        { pres: ['quiers', 'quiers', 'quiert', 'quérons', 'quérez', 'quièrent'], fut: 'querr', pp: 'quis', psStem: 'qu', psType: 'i', subj: ['quière', 'quières', 'quière', 'quérions', 'quériez', 'quièrent'] },

  // ============================================================
  // Batch 3 — ~40 rare 3rd group verbs (coverage: 290 → ~330)
  // ============================================================

  // ----- défaillir / saillir / -aillir variants -----
  'défaillir':     { pres: ['défaille', 'défailles', 'défaille', 'défaillons', 'défaillez', 'défaillent'], fut: 'défaillir', pp: 'défailli', psStem: 'défaill', psType: 'i' },
  'saillir':       { pres: ['saille', 'sailles', 'saille', 'saillons', 'saillez', 'saillent'], pp: 'sailli', psStem: 'saill', psType: 'i' },

  // ----- poindre (to dawn / to sting) -----
  'poindre':       { pres: ['points', 'points', 'point', 'poignons', 'poignez', 'poignent'], pp: 'point', psStem: 'poign', psType: 'i', impStem: 'poign' },

  // ----- ouïr (archaic: to hear) -----
  'ouïr':          { pres: ['ouïs', 'ouïs', 'ouït', 'ouïssons', 'ouïssez', 'ouïssent'], pp: 'ouï', psStem: 'ouï', psType: 'i', impStem: 'ouïss' },

  // ----- seoir / messeoir (to suit / to be unbecoming) -----
  'seoir':         { pres: ['sieds', 'sieds', 'sied', 'seyons', 'seyez', 'siéent'], fut: 'siér', pp: 'sis', subj: ['siée', 'siées', 'siée', 'seyions', 'seyiez', 'siéent'], impStem: 'sey' },
  'messeoir':      { pres: ['messied', 'messied', 'messied', 'messeyons', 'messeyez', 'messiéent'], fut: 'messiér', pp: 'messis', subj: ['messiée', 'messiées', 'messiée', 'messeyions', 'messeyiez', 'messiéent'], impStem: 'messey' },

  // ----- enquérir -----
  'enquérir':      { pres: ['enquiers', 'enquiers', 'enquiert', 'enquérons', 'enquérez', 'enquièrent'], fut: 'enquerr', pp: 'enquis', psStem: 'enqu', psType: 'i', subj: ['enquière', 'enquières', 'enquière', 'enquérions', 'enquériez', 'enquièrent'] },

  // ----- pourfendre (to cleave) -----
  'pourfendre':    { pres: ['pourfends', 'pourfends', 'pourfend', 'pourfendons', 'pourfendez', 'pourfendent'], pp: 'pourfendu', psStem: 'pourfend', psType: 'i' },

  // ----- morfondre / épandre / refondre -----
  'morfondre':     { pres: ['morfonds', 'morfonds', 'morfond', 'morfondons', 'morfondez', 'morfondent'], pp: 'morfondu', psStem: 'morfond', psType: 'i' },
  'épandre':       { pres: ['épands', 'épands', 'épand', 'épandons', 'épandez', 'épandent'], pp: 'épandu', psStem: 'épand', psType: 'i' },
  'refondre':      { pres: ['refonds', 'refonds', 'refond', 'refondons', 'refondez', 'refondent'], pp: 'refondu', psStem: 'refond', psType: 'i' },

  // ----- surcroître -----
  'surcroître':    { pres: ['surcroîs', 'surcroîs', 'surcroît', 'surcroissons', 'surcroissez', 'surcroissent'], pp: 'surcru', psStem: 'surcr', psType: 'u', impStem: 'surcroiss' },

  // ----- rebattre -----
  'rebattre':      { pres: ['rebats', 'rebats', 'rebat', 'rebattons', 'rebattez', 'rebattent'], pp: 'rebattu', psStem: 'rebatt', psType: 'i' },

  // ----- appartenir / circonvenir / disconvenir -----
  'appartenir':    { pres: ['appartiens', 'appartiens', 'appartient', 'appartenons', 'appartenez', 'appartiennent'], fut: 'appartiendr', pp: 'appartenu', psStem: 'appartin', psType: 'in', subj: ['appartienne', 'appartiennes', 'appartienne', 'appartenions', 'apparteniez', 'appartiennent'] },
  'circonvenir':   { pres: ['circonviens', 'circonviens', 'circonvient', 'circonvenons', 'circonvenez', 'circonviennent'], fut: 'circonviendr', pp: 'circonvenu', psStem: 'circonvin', psType: 'in', subj: ['circonvienne', 'circonviennes', 'circonvienne', 'circonvenions', 'circonveniez', 'circonviennent'] },
  'disconvenir':   { pres: ['disconviens', 'disconviens', 'disconvient', 'disconvenons', 'disconvenez', 'disconviennent'], fut: 'disconviendr', pp: 'disconvenu', psStem: 'disconvin', psType: 'in', subj: ['disconvienne', 'disconviennes', 'disconvienne', 'disconvenions', 'disconveniez', 'disconviennent'] },

  // ----- repartir (to leave again) -----
  'repartir':      { pres: ['repars', 'repars', 'repart', 'repartons', 'repartez', 'repartent'], pp: 'reparti', psStem: 'repart', psType: 'i', auxEtre: true },

  // ----- redécouvrir / entrouvrir / accourir -----
  'redécouvrir':   { pres: ['redécouvre', 'redécouvres', 'redécouvre', 'redécouvrons', 'redécouvrez', 'redécouvrent'], pp: 'redécouvert', psStem: 'redécouvr', psType: 'i' },
  'entrouvrir':    { pres: ['entrouvre', 'entrouvres', 'entrouvre', 'entrouvrons', 'entrouvrez', 'entrouvrent'], pp: 'entrouvert', psStem: 'entrouvr', psType: 'i' },
  'accourir':      { pres: ['accours', 'accours', 'accourt', 'accourons', 'accourez', 'accourent'], fut: 'accourr', pp: 'accouru', psStem: 'accour', psType: 'u' },

  // ----- se débattre -----
  'se débattre':   { pres: ['débats', 'débats', 'débat', 'débattons', 'débattez', 'débattent'], pp: 'débattu', psStem: 'débatt', psType: 'i', auxEtre: true },

  // ----- déprendre / s'éprendre -----
  'déprendre':     { pres: ['déprends', 'déprends', 'déprend', 'déprenons', 'déprenez', 'déprennent'], pp: 'dépris', psStem: 'dépr', psType: 'i', subj: ['déprenne', 'déprennes', 'déprenne', 'déprenions', 'dépreniez', 'déprennent'] },
  's\'éprendre':   { pres: ['éprends', 'éprends', 'éprend', 'éprenons', 'éprenez', 'éprennent'], pp: 'épris', psStem: 'épr', psType: 'i', subj: ['éprenne', 'éprennes', 'éprenne', 'éprenions', 'épreniez', 'éprennent'], auxEtre: true },

  // ----- férir (archaic; used only in fixed expressions) -----
  'férir':         { pres: ['férs', 'férs', 'fért', 'férons', 'férez', 'férent'], pp: 'féru', psStem: 'fér', psType: 'i' },

  // ----- mécroire (archaic: to disbelieve) -----
  'mécroire':      { pres: ['mécrois', 'mécrois', 'mécroit', 'mécroyons', 'mécroyez', 'mecroient'], pp: 'mécru', psStem: 'mécr', psType: 'u', subj: ['mécroie', 'mécroies', 'mécroie', 'mécroyions', 'mécroyiez', 'mecroient'], impStem: 'mécroy' },

  // ----- parfondre (to fuse thoroughly) -----
  'parfondre':     { pres: ['parfonds', 'parfonds', 'parfond', 'parfondons', 'parfondez', 'parfondent'], pp: 'parfondu', psStem: 'parfond', psType: 'i' },

  // ----- confondre variants -----
  'transfondre':   { pres: ['transfonds', 'transfonds', 'transfond', 'transfondons', 'transfondez', 'transfondent'], pp: 'transfondu', psStem: 'transfond', psType: 'i' },

  // ----- revendre (to resell) -----
  'revendre':      { pres: ['revends', 'revends', 'revend', 'revendons', 'revendez', 'revendent'], pp: 'revendu', psStem: 'revend', psType: 'i' },

  // ----- retordre / détordre -----
  'retordre':      { pres: ['retords', 'retords', 'retord', 'retordons', 'retordez', 'retordent'], pp: 'retordu', psStem: 'retord', psType: 'i' },

  // ----- reconstruire variants -----
  'surconstruire': { pres: ['surconstruis', 'surconstruis', 'surconstruit', 'surconstruisons', 'surconstruisez', 'surconstruisent'], pp: 'surconstruit', psStem: 'surconstruis', psType: 'i', impStem: 'surconstruis' },

  // ----- sous-entendre / sous-tendre -----
  'sous-entendre': { pres: ['sous-entends', 'sous-entends', 'sous-entend', 'sous-entendons', 'sous-entendez', 'sous-entendent'], pp: 'sous-entendu', psStem: 'sous-entend', psType: 'i' },

  // ----- se repentir (already present as 'se repentir') -----
  // ----- départir (to grant / distribute) -----
  'départir':      { pres: ['départis', 'départis', 'départit', 'départissons', 'départissez', 'départissent'], pp: 'départi', psStem: 'départi', psType: 'i' },

  // ----- repartir (to retort / distribute — homoform of repartir above but different meaning) -----
  // Kept as one entry for repartir above.

  // ----- s'en aller -----
  's\'en aller':   { pres: ['en vais', 'en vas', 'en va', 'en allons', 'en allez', 'en vont'], fut: 'en ir', pp: 'en allé', subj: ['en aille', 'en ailles', 'en aille', 'en allions', 'en alliez', 'en aillent'], imp: ['en va', 'en allons', 'en allez'], auxEtre: true },

  // ----- ressaillir (rare: to spring back) -----
  'ressaillir':    { pres: ['ressaille', 'ressailles', 'ressaille', 'ressaillons', 'ressaillez', 'ressaillent'], pp: 'ressailli', psStem: 'ressaill', psType: 'i' },
};

// ============================================================
// Verb entries with translations — sorted alphabetically
// ============================================================
export const frenchIrregularEntries: VerbEntry[] = [
  { infinitive: 'abattre', translation: { en: 'to knock down', es: 'abatir', fr: 'abattre', de: 'niederschlagen' } },
  { infinitive: 'absoudre', translation: { en: 'to absolve', es: 'absolver', fr: 'absoudre', de: 'freisprechen' } },
  { infinitive: 'abstenir', translation: { en: 'to abstain', es: 'abstenerse', fr: 's\'abstenir', de: 'sich enthalten' } },
  { infinitive: 'abstraire', translation: { en: 'to abstract', es: 'abstraer', fr: 'abstraire', de: 'abstrahieren' } },
  { infinitive: 'accroître', translation: { en: 'to increase', es: 'acrecentar', fr: 'accroître', de: 'vermehren' } },
  { infinitive: 'accueillir', translation: { en: 'to welcome', es: 'acoger', fr: 'accueillir', de: 'empfangen' } },
  { infinitive: 'acquérir', translation: { en: 'to acquire', es: 'adquirir', fr: 'acquérir', de: 'erwerben' } },
  { infinitive: 'advenir', translation: { en: 'to happen', es: 'acontecer', fr: 'advenir', de: 'geschehen' } },
  { infinitive: 'apercevoir', translation: { en: 'to notice', es: 'percibir', fr: 'apercevoir', de: 'wahrnehmen' } },
  { infinitive: 'assaillir', translation: { en: 'to assault', es: 'asaltar', fr: 'assaillir', de: 'angreifen' } },
  { infinitive: 'atteindre', translation: { en: 'to reach', es: 'alcanzar', fr: 'atteindre', de: 'erreichen' } },
  { infinitive: 'boire', translation: { en: 'to drink', es: 'beber', fr: 'boire', de: 'trinken' } },
  { infinitive: 'circonscrire', translation: { en: 'to circumscribe', es: 'circunscribir', fr: 'circonscrire', de: 'eingrenzen' } },
  { infinitive: 'comparaître', translation: { en: 'to appear (in court)', es: 'comparecer', fr: 'comparaître', de: 'vor Gericht erscheinen' } },
  { infinitive: 'concevoir', translation: { en: 'to conceive', es: 'concebir', fr: 'concevoir', de: 'begreifen' } },
  { infinitive: 'concourir', translation: { en: 'to compete', es: 'competir', fr: 'concourir', de: 'konkurrieren' } },
  { infinitive: 'confire', translation: { en: 'to preserve', es: 'confitar', fr: 'confire', de: 'einmachen' } },
  { infinitive: 'contenir', translation: { en: 'to contain', es: 'contener', fr: 'contenir', de: 'enthalten' } },
  { infinitive: 'contredire', translation: { en: 'to contradict', es: 'contradecir', fr: 'contredire', de: 'widersprechen' } },
  { infinitive: 'contrefaire', translation: { en: 'to counterfeit', es: 'falsificar', fr: 'contrefaire', de: 'fälschen' } },
  { infinitive: 'convenir', translation: { en: 'to agree', es: 'convenir', fr: 'convenir', de: 'vereinbaren' } },
  { infinitive: 'craindre', translation: { en: 'to fear', es: 'temer', fr: 'craindre', de: 'fürchten' } },
  { infinitive: 'croître', translation: { en: 'to grow', es: 'crecer', fr: 'croître', de: 'wachsen' } },
  { infinitive: 'cueillir', translation: { en: 'to pick', es: 'recoger', fr: 'cueillir', de: 'pflücken' } },
  { infinitive: 'cuire', translation: { en: 'to cook', es: 'cocer', fr: 'cuire', de: 'kochen' } },
  { infinitive: 'décevoir', translation: { en: 'to disappoint', es: 'decepcionar', fr: 'décevoir', de: 'enttäuschen' } },
  { infinitive: 'déconduire', translation: { en: 'to dismiss', es: 'despedir', fr: 'déconduire', de: 'abweisen' } },
  { infinitive: 'découdre', translation: { en: 'to unpick', es: 'descoser', fr: 'découdre', de: 'auftrennen' } },
  { infinitive: 'décroître', translation: { en: 'to decrease', es: 'decrecer', fr: 'décroître', de: 'abnehmen' } },
  { infinitive: 'décrire', translation: { en: 'to describe', es: 'describir', fr: 'décrire', de: 'beschreiben' } },
  { infinitive: 'défaire', translation: { en: 'to undo', es: 'deshacer', fr: 'défaire', de: 'auflösen' } },
  { infinitive: 'démentir', translation: { en: 'to deny', es: 'desmentir', fr: 'démentir', de: 'dementieren' } },
  { infinitive: 'déplaire', translation: { en: 'to displease', es: 'desagradar', fr: 'déplaire', de: 'missfallen' } },
  { infinitive: 'desservir', translation: { en: 'to serve (transport)', es: 'servir', fr: 'desservir', de: 'bedienen' } },
  { infinitive: 'détenir', translation: { en: 'to hold / detain', es: 'detener', fr: 'détenir', de: 'festhalten' } },
  { infinitive: 'détruire', translation: { en: 'to destroy', es: 'destruir', fr: 'détruire', de: 'zerstören' } },
  { infinitive: 'dévêtir', translation: { en: 'to undress', es: 'desvestir', fr: 'dévêtir', de: 'entkleiden' } },
  { infinitive: 'discourir', translation: { en: 'to discourse', es: 'discurrir', fr: 'discourir', de: 'erörtern' } },
  { infinitive: 'disparaître', translation: { en: 'to disappear', es: 'desaparecer', fr: 'disparaître', de: 'verschwinden' } },
  { infinitive: 'dissoudre', translation: { en: 'to dissolve', es: 'disolver', fr: 'dissoudre', de: 'auflösen' } },
  { infinitive: 'endormir', translation: { en: 'to put to sleep', es: 'adormecer', fr: 'endormir', de: 'einschläfern' } },
  { infinitive: 'enfreindre', translation: { en: 'to infringe', es: 'infringir', fr: 'enfreindre', de: 'verstoßen' } },
  { infinitive: 'entrevoir', translation: { en: 'to glimpse', es: 'entrever', fr: 'entrevoir', de: 'erahnen' } },
  { infinitive: 'éteindre', translation: { en: 'to extinguish', es: 'apagar', fr: 'éteindre', de: 'löschen' } },
  { infinitive: 'falloir', translation: { en: 'to be necessary', es: 'ser necesario', fr: 'falloir', de: 'müssen' } },
  { infinitive: 'fuir', translation: { en: 'to flee', es: 'huir', fr: 'fuir', de: 'fliehen' } },
  { infinitive: 'inclure', translation: { en: 'to include', es: 'incluir', fr: 'inclure', de: 'einschließen' } },
  { infinitive: 'inscrire', translation: { en: 'to register', es: 'inscribir', fr: 'inscrire', de: 'einschreiben' } },
  { infinitive: 'joindre', translation: { en: 'to join', es: 'juntar', fr: 'joindre', de: 'verbinden' } },
  { infinitive: 'luire', translation: { en: 'to shine', es: 'lucir', fr: 'luire', de: 'leuchten' } },
  { infinitive: 'maudire', translation: { en: 'to curse', es: 'maldecir', fr: 'maudire', de: 'verfluchen' } },
  { infinitive: 'méconnaître', translation: { en: 'to misjudge', es: 'desconocer', fr: 'méconnaître', de: 'verkennen' } },
  { infinitive: 'médire', translation: { en: 'to slander', es: 'calumniar', fr: 'médire', de: 'lästern' } },
  { infinitive: 'mentir', translation: { en: 'to lie', es: 'mentir', fr: 'mentir', de: 'lügen' } },
  { infinitive: 'moudre', translation: { en: 'to grind', es: 'moler', fr: 'moudre', de: 'mahlen' } },
  { infinitive: 'omettre', translation: { en: 'to omit', es: 'omitir', fr: 'omettre', de: 'auslassen' } },
  { infinitive: 'parcourir', translation: { en: 'to travel through', es: 'recorrer', fr: 'parcourir', de: 'durchlaufen' } },
  { infinitive: 'parfaire', translation: { en: 'to perfect', es: 'perfeccionar', fr: 'parfaire', de: 'vervollkommnen' } },
  { infinitive: 'plaindre', translation: { en: 'to pity', es: 'compadecer', fr: 'plaindre', de: 'bemitleiden' } },
  { infinitive: 'pleuvoir', translation: { en: 'to rain', es: 'llover', fr: 'pleuvoir', de: 'regnen' } },
  { infinitive: 'poursuivre', translation: { en: 'to pursue', es: 'perseguir', fr: 'poursuivre', de: 'verfolgen' } },
  { infinitive: 'pourvoir', translation: { en: 'to provide', es: 'proveer', fr: 'pourvoir', de: 'versorgen' } },
  { infinitive: 'pressentir', translation: { en: 'to have a feeling', es: 'presentir', fr: 'pressentir', de: 'vorausahnen' } },
  { infinitive: 'prévoir', translation: { en: 'to foresee', es: 'prever', fr: 'prévoir', de: 'vorhersehen' } },
  { infinitive: 'promettre', translation: { en: 'to promise', es: 'prometer', fr: 'promettre', de: 'versprechen' } },
  { infinitive: 'provenir', translation: { en: 'to come from', es: 'provenir', fr: 'provenir', de: 'stammen' } },
  { infinitive: 'rabattre', translation: { en: 'to fold down', es: 'rebajar', fr: 'rabattre', de: 'herunterklappen' } },
  { infinitive: 'reconduire', translation: { en: 'to escort back', es: 'reconducir', fr: 'reconduire', de: 'zurückführen' } },
  { infinitive: 'recoudre', translation: { en: 'to sew up', es: 'recoser', fr: 'recoudre', de: 'zunähen' } },
  { infinitive: 'recourir', translation: { en: 'to resort to', es: 'recurrir', fr: 'recourir', de: 'zurückgreifen' } },
  { infinitive: 'reconstruire', translation: { en: 'to rebuild', es: 'reconstruir', fr: 'reconstruire', de: 'wiederaufbauen' } },
  { infinitive: 'recueillir', translation: { en: 'to collect', es: 'recoger', fr: 'recueillir', de: 'sammeln' } },
  { infinitive: 'refaire', translation: { en: 'to redo', es: 'rehacer', fr: 'refaire', de: 'wiederholen' } },
  { infinitive: 'relire', translation: { en: 'to reread', es: 'releer', fr: 'relire', de: 'nochmals lesen' } },
  { infinitive: 'remettre', translation: { en: 'to hand over', es: 'entregar', fr: 'remettre', de: 'übergeben' } },
  { infinitive: 'renaître', translation: { en: 'to be reborn', es: 'renacer', fr: 'renaître', de: 'wiedergeboren werden' } },
  { infinitive: 'reprendre', translation: { en: 'to resume', es: 'retomar', fr: 'reprendre', de: 'wiederaufnehmen' } },
  { infinitive: 'ressortir', translation: { en: 'to go out again', es: 'volver a salir', fr: 'ressortir', de: 'wieder hinausgehen' } },
  { infinitive: 'revêtir', translation: { en: 'to put on (clothing)', es: 'revestir', fr: 'revêtir', de: 'anziehen' } },
  { infinitive: 'revoir', translation: { en: 'to see again', es: 'volver a ver', fr: 'revoir', de: 'wiedersehen' } },
  { infinitive: 'rompre', translation: { en: 'to break', es: 'romper', fr: 'rompre', de: 'brechen' } },
  { infinitive: 's\'asseoir', translation: { en: 'to sit down', es: 'sentarse', fr: 's\'asseoir', de: 'sich setzen' } },
  { infinitive: 'se plaindre', translation: { en: 'to complain', es: 'quejarse', fr: 'se plaindre', de: 'sich beklagen' } },
  { infinitive: 'se repentir', translation: { en: 'to repent', es: 'arrepentirse', fr: 'se repentir', de: 'bereuen' } },
  { infinitive: 'secourir', translation: { en: 'to rescue', es: 'socorrer', fr: 'secourir', de: 'zu Hilfe kommen' } },
  { infinitive: 'souscrire', translation: { en: 'to subscribe', es: 'suscribir', fr: 'souscrire', de: 'unterschreiben' } },
  { infinitive: 'soustraire', translation: { en: 'to subtract', es: 'sustraer', fr: 'soustraire', de: 'abziehen' } },
  { infinitive: 'subvenir', translation: { en: 'to provide for', es: 'subvenir', fr: 'subvenir', de: 'aufkommen für' } },
  { infinitive: 'survenir', translation: { en: 'to occur', es: 'sobrevenir', fr: 'survenir', de: 'eintreten' } },
  { infinitive: 'taire', translation: { en: 'to silence', es: 'callar', fr: 'taire', de: 'verschweigen' } },
  { infinitive: 'teindre', translation: { en: 'to dye', es: 'teñir', fr: 'teindre', de: 'färben' } },
  { infinitive: 'transcrire', translation: { en: 'to transcribe', es: 'transcribir', fr: 'transcrire', de: 'transkribieren' } },
  { infinitive: 'transparaître', translation: { en: 'to show through', es: 'transparentarse', fr: 'transparaître', de: 'durchscheinen' } },
  { infinitive: 'tressaillir', translation: { en: 'to shudder', es: 'estremecerse', fr: 'tressaillir', de: 'zusammenzucken' } },
  { infinitive: 'vaincre', translation: { en: 'to defeat', es: 'vencer', fr: 'vaincre', de: 'besiegen' } },

  // ============================================================
  // Batch 2 — ~200 additional 3rd group irregular verbs
  // ============================================================

  // -indre verbs
  { infinitive: 'astreindre', translation: { en: 'to compel', es: 'obligar', fr: 'astreindre', de: 'zwingen' } },
  { infinitive: 'ceindre', translation: { en: 'to gird', es: 'ceñir', fr: 'ceindre', de: 'umgürten' } },
  { infinitive: 'contraindre', translation: { en: 'to constrain', es: 'obligar', fr: 'contraindre', de: 'zwingen' } },
  { infinitive: 'dépeindre', translation: { en: 'to depict', es: 'describir', fr: 'dépeindre', de: 'schildern' } },
  { infinitive: 'déteindre', translation: { en: 'to fade', es: 'desteñir', fr: 'déteindre', de: 'abfärben' } },
  { infinitive: 'empreindre', translation: { en: 'to imprint', es: 'imprimir', fr: 'empreindre', de: 'einprägen' } },
  { infinitive: 'enceindre', translation: { en: 'to encircle', es: 'rodear', fr: 'enceindre', de: 'umgeben' } },
  { infinitive: 'feindre', translation: { en: 'to feign', es: 'fingir', fr: 'feindre', de: 'vortäuschen' } },
  { infinitive: 'geindre', translation: { en: 'to whine', es: 'gimotear', fr: 'geindre', de: 'jammern' } },
  { infinitive: 'oindre', translation: { en: 'to anoint', es: 'ungir', fr: 'oindre', de: 'salben' } },
  { infinitive: 'peindre', translation: { en: 'to paint', es: 'pintar', fr: 'peindre', de: 'malen' } },
  { infinitive: 'restreindre', translation: { en: 'to restrict', es: 'restringir', fr: 'restreindre', de: 'einschränken' } },
  { infinitive: 'repeindre', translation: { en: 'to repaint', es: 'repintar', fr: 'repeindre', de: 'neu streichen' } },

  // -oindre verbs
  { infinitive: 'adjoindre', translation: { en: 'to adjoin', es: 'adjuntar', fr: 'adjoindre', de: 'hinzufügen' } },
  { infinitive: 'conjoindre', translation: { en: 'to conjoin', es: 'unir', fr: 'conjoindre', de: 'verbinden' } },
  { infinitive: 'disjoindre', translation: { en: 'to disjoin', es: 'separar', fr: 'disjoindre', de: 'trennen' } },
  { infinitive: 'rejoindre', translation: { en: 'to rejoin', es: 'reunirse con', fr: 'rejoindre', de: 'wieder treffen' } },

  // -uire verbs
  { infinitive: 'construire', translation: { en: 'to build', es: 'construir', fr: 'construire', de: 'bauen' } },
  { infinitive: 'conduire', translation: { en: 'to drive', es: 'conducir', fr: 'conduire', de: 'fahren' } },
  { infinitive: 'déduire', translation: { en: 'to deduce', es: 'deducir', fr: 'déduire', de: 'ableiten' } },
  { infinitive: 'enduire', translation: { en: 'to coat', es: 'recubrir', fr: 'enduire', de: 'beschichten' } },
  { infinitive: 'induire', translation: { en: 'to induce', es: 'inducir', fr: 'induire', de: 'herbeiführen' } },
  { infinitive: 'instruire', translation: { en: 'to instruct', es: 'instruir', fr: 'instruire', de: 'unterrichten' } },
  { infinitive: 'introduire', translation: { en: 'to introduce', es: 'introducir', fr: 'introduire', de: 'einführen' } },
  { infinitive: 'méconduire', translation: { en: 'to mislead', es: 'extraviar', fr: 'méconduire', de: 'irreführen' } },
  { infinitive: 'nuire', translation: { en: 'to harm', es: 'perjudicar', fr: 'nuire', de: 'schaden' } },
  { infinitive: 'produire', translation: { en: 'to produce', es: 'producir', fr: 'produire', de: 'produzieren' } },
  { infinitive: 'réduire', translation: { en: 'to reduce', es: 'reducir', fr: 'réduire', de: 'reduzieren' } },
  { infinitive: 'reproduire', translation: { en: 'to reproduce', es: 'reproducir', fr: 'reproduire', de: 'reproduzieren' } },
  { infinitive: 'reluire', translation: { en: 'to gleam', es: 'relucir', fr: 'reluire', de: 'glänzen' } },
  { infinitive: 'séduire', translation: { en: 'to seduce', es: 'seducir', fr: 'séduire', de: 'verführen' } },
  { infinitive: 'traduire', translation: { en: 'to translate', es: 'traducir', fr: 'traduire', de: 'übersetzen' } },

  // -ire verbs
  { infinitive: 'circoncire', translation: { en: 'to circumcise', es: 'circuncidar', fr: 'circoncire', de: 'beschneiden' } },
  { infinitive: 'dédire', translation: { en: 'to retract', es: 'desdecirse', fr: 'dédire', de: 'widerrufen' } },
  { infinitive: 'dire', translation: { en: 'to say', es: 'decir', fr: 'dire', de: 'sagen' } },
  { infinitive: 'élire', translation: { en: 'to elect', es: 'elegir', fr: 'élire', de: 'wählen' } },
  { infinitive: 'écrire', translation: { en: 'to write', es: 'escribir', fr: 'écrire', de: 'schreiben' } },
  { infinitive: 'interdire', translation: { en: 'to forbid', es: 'prohibir', fr: 'interdire', de: 'verbieten' } },
  { infinitive: 'lire', translation: { en: 'to read', es: 'leer', fr: 'lire', de: 'lesen' } },
  { infinitive: 'prédire', translation: { en: 'to predict', es: 'predecir', fr: 'prédire', de: 'vorhersagen' } },
  { infinitive: 'prescrire', translation: { en: 'to prescribe', es: 'prescribir', fr: 'prescrire', de: 'verschreiben' } },
  { infinitive: 'proscrire', translation: { en: 'to proscribe', es: 'proscribir', fr: 'proscrire', de: 'ächten' } },
  { infinitive: 'redire', translation: { en: 'to say again', es: 'repetir', fr: 'redire', de: 'wiederholen' } },
  { infinitive: 'récrire', translation: { en: 'to rewrite', es: 'reescribir', fr: 'récrire', de: 'umschreiben' } },
  { infinitive: 'réélire', translation: { en: 'to re-elect', es: 'reelegir', fr: 'réélire', de: 'wiederwählen' } },
  { infinitive: 'rire', translation: { en: 'to laugh', es: 'reír', fr: 'rire', de: 'lachen' } },
  { infinitive: 'sourire', translation: { en: 'to smile', es: 'sonreír', fr: 'sourire', de: 'lächeln' } },
  { infinitive: 'suffire', translation: { en: 'to suffice', es: 'bastar', fr: 'suffire', de: 'genügen' } },
  { infinitive: 'frire', translation: { en: 'to fry', es: 'freír', fr: 'frire', de: 'braten' } },

  // -aître verbs
  { infinitive: 'apparaître', translation: { en: 'to appear', es: 'aparecer', fr: 'apparaître', de: 'erscheinen' } },
  { infinitive: 'connaître', translation: { en: 'to know', es: 'conocer', fr: 'connaître', de: 'kennen' } },
  { infinitive: 'naître', translation: { en: 'to be born', es: 'nacer', fr: 'naître', de: 'geboren werden' } },
  { infinitive: 'paraître', translation: { en: 'to seem', es: 'parecer', fr: 'paraître', de: 'scheinen' } },
  { infinitive: 'paître', translation: { en: 'to graze', es: 'pastar', fr: 'paître', de: 'grasen' } },
  { infinitive: 'reconnaître', translation: { en: 'to recognize', es: 'reconocer', fr: 'reconnaître', de: 'erkennen' } },
  { infinitive: 'repaître', translation: { en: 'to feed', es: 'saciar', fr: 'repaître', de: 'sättigen' } },

  // -endre/-ondre/-erdre verbs
  { infinitive: 'apprendre', translation: { en: 'to learn', es: 'aprender', fr: 'apprendre', de: 'lernen' } },
  { infinitive: 'comprendre', translation: { en: 'to understand', es: 'comprender', fr: 'comprendre', de: 'verstehen' } },
  { infinitive: 'entreprendre', translation: { en: 'to undertake', es: 'emprender', fr: 'entreprendre', de: 'unternehmen' } },
  { infinitive: 'méprendre', translation: { en: 'to mistake', es: 'equivocarse', fr: 'se méprendre', de: 'sich irren' } },
  { infinitive: 'prendre', translation: { en: 'to take', es: 'tomar', fr: 'prendre', de: 'nehmen' } },
  { infinitive: 'surprendre', translation: { en: 'to surprise', es: 'sorprender', fr: 'surprendre', de: 'überraschen' } },
  { infinitive: 'confondre', translation: { en: 'to confuse', es: 'confundir', fr: 'confondre', de: 'verwechseln' } },
  { infinitive: 'correspondre', translation: { en: 'to correspond', es: 'corresponder', fr: 'correspondre', de: 'entsprechen' } },
  { infinitive: 'fondre', translation: { en: 'to melt', es: 'fundir', fr: 'fondre', de: 'schmelzen' } },
  { infinitive: 'mordre', translation: { en: 'to bite', es: 'morder', fr: 'mordre', de: 'beißen' } },
  { infinitive: 'perdre', translation: { en: 'to lose', es: 'perder', fr: 'perdre', de: 'verlieren' } },
  { infinitive: 'pondre', translation: { en: 'to lay (egg)', es: 'poner', fr: 'pondre', de: 'legen' } },
  { infinitive: 'répondre', translation: { en: 'to answer', es: 'responder', fr: 'répondre', de: 'antworten' } },
  { infinitive: 'tendre', translation: { en: 'to stretch', es: 'tender', fr: 'tendre', de: 'spannen' } },
  { infinitive: 'tondre', translation: { en: 'to mow', es: 'esquilar', fr: 'tondre', de: 'mähen' } },
  { infinitive: 'tordre', translation: { en: 'to twist', es: 'torcer', fr: 'tordre', de: 'verdrehen' } },
  { infinitive: 'vendre', translation: { en: 'to sell', es: 'vender', fr: 'vendre', de: 'verkaufen' } },
  { infinitive: 'détendre', translation: { en: 'to relax', es: 'relajar', fr: 'détendre', de: 'entspannen' } },
  { infinitive: 'distendre', translation: { en: 'to distend', es: 'distender', fr: 'distendre', de: 'ausdehnen' } },
  { infinitive: 'entendre', translation: { en: 'to hear', es: 'oír', fr: 'entendre', de: 'hören' } },
  { infinitive: 'étendre', translation: { en: 'to extend', es: 'extender', fr: 'étendre', de: 'ausdehnen' } },
  { infinitive: 'prétendre', translation: { en: 'to claim', es: 'pretender', fr: 'prétendre', de: 'behaupten' } },
  { infinitive: 'attendre', translation: { en: 'to wait', es: 'esperar', fr: 'attendre', de: 'warten' } },
  { infinitive: 'défendre', translation: { en: 'to defend', es: 'defender', fr: 'défendre', de: 'verteidigen' } },
  { infinitive: 'descendre', translation: { en: 'to go down', es: 'bajar', fr: 'descendre', de: 'hinuntergehen' } },
  { infinitive: 'fendre', translation: { en: 'to split', es: 'hender', fr: 'fendre', de: 'spalten' } },
  { infinitive: 'pendre', translation: { en: 'to hang', es: 'colgar', fr: 'pendre', de: 'hängen' } },
  { infinitive: 'rendre', translation: { en: 'to give back', es: 'devolver', fr: 'rendre', de: 'zurückgeben' } },
  { infinitive: 'répandre', translation: { en: 'to spread', es: 'esparcir', fr: 'répandre', de: 'verbreiten' } },
  { infinitive: 'suspendre', translation: { en: 'to suspend', es: 'suspender', fr: 'suspendre', de: 'aufhängen' } },
  { infinitive: 'dépendre', translation: { en: 'to depend', es: 'depender', fr: 'dépendre', de: 'abhängen' } },

  // -ettre verbs
  { infinitive: 'admettre', translation: { en: 'to admit', es: 'admitir', fr: 'admettre', de: 'zugeben' } },
  { infinitive: 'commettre', translation: { en: 'to commit', es: 'cometer', fr: 'commettre', de: 'begehen' } },
  { infinitive: 'compromettre', translation: { en: 'to compromise', es: 'comprometer', fr: 'compromettre', de: 'gefährden' } },
  { infinitive: 'émettre', translation: { en: 'to emit', es: 'emitir', fr: 'émettre', de: 'aussenden' } },
  { infinitive: 'mettre', translation: { en: 'to put', es: 'poner', fr: 'mettre', de: 'setzen' } },
  { infinitive: 'permettre', translation: { en: 'to allow', es: 'permitir', fr: 'permettre', de: 'erlauben' } },
  { infinitive: 'soumettre', translation: { en: 'to submit', es: 'someter', fr: 'soumettre', de: 'unterwerfen' } },
  { infinitive: 'transmettre', translation: { en: 'to transmit', es: 'transmitir', fr: 'transmettre', de: 'übertragen' } },

  // -attre verbs
  { infinitive: 'battre', translation: { en: 'to beat', es: 'golpear', fr: 'battre', de: 'schlagen' } },
  { infinitive: 'combattre', translation: { en: 'to fight', es: 'combatir', fr: 'combattre', de: 'kämpfen' } },
  { infinitive: 'débattre', translation: { en: 'to debate', es: 'debatir', fr: 'débattre', de: 'debattieren' } },

  // -ompre verbs
  { infinitive: 'corrompre', translation: { en: 'to corrupt', es: 'corromper', fr: 'corrompre', de: 'korrumpieren' } },
  { infinitive: 'interrompre', translation: { en: 'to interrupt', es: 'interrumpir', fr: 'interrompre', de: 'unterbrechen' } },

  // -aincre verbs
  { infinitive: 'convaincre', translation: { en: 'to convince', es: 'convencer', fr: 'convaincre', de: 'überzeugen' } },

  // -oir verbs
  { infinitive: 'avoir', translation: { en: 'to have', es: 'tener', fr: 'avoir', de: 'haben' } },
  { infinitive: 'choir', translation: { en: 'to fall', es: 'caer', fr: 'choir', de: 'fallen' } },
  { infinitive: 'déchoir', translation: { en: 'to decline', es: 'decaer', fr: 'déchoir', de: 'verfallen' } },
  { infinitive: 'devoir', translation: { en: 'to have to', es: 'deber', fr: 'devoir', de: 'müssen' } },
  { infinitive: 'échoir', translation: { en: 'to fall due', es: 'vencer', fr: 'échoir', de: 'fällig werden' } },
  { infinitive: 'émouvoir', translation: { en: 'to move (emotionally)', es: 'conmover', fr: 'émouvoir', de: 'bewegen' } },
  { infinitive: 'mouvoir', translation: { en: 'to move', es: 'mover', fr: 'mouvoir', de: 'bewegen' } },
  { infinitive: 'percevoir', translation: { en: 'to perceive', es: 'percibir', fr: 'percevoir', de: 'wahrnehmen' } },
  { infinitive: 'pouvoir', translation: { en: 'to be able', es: 'poder', fr: 'pouvoir', de: 'können' } },
  { infinitive: 'promouvoir', translation: { en: 'to promote', es: 'promover', fr: 'promouvoir', de: 'befördern' } },
  { infinitive: 'prévaloir', translation: { en: 'to prevail', es: 'prevalecer', fr: 'prévaloir', de: 'überwiegen' } },
  { infinitive: 'recevoir', translation: { en: 'to receive', es: 'recibir', fr: 'recevoir', de: 'erhalten' } },
  { infinitive: 'savoir', translation: { en: 'to know', es: 'saber', fr: 'savoir', de: 'wissen' } },
  { infinitive: 'surseoir', translation: { en: 'to postpone', es: 'aplazar', fr: 'surseoir', de: 'aufschieben' } },
  { infinitive: 'valoir', translation: { en: 'to be worth', es: 'valer', fr: 'valoir', de: 'wert sein' } },
  { infinitive: 'voir', translation: { en: 'to see', es: 'ver', fr: 'voir', de: 'sehen' } },
  { infinitive: 'vouloir', translation: { en: 'to want', es: 'querer', fr: 'vouloir', de: 'wollen' } },

  // -ir verbs (3rd group)
  { infinitive: 'bouillir', translation: { en: 'to boil', es: 'hervir', fr: 'bouillir', de: 'kochen' } },
  { infinitive: 'conquérir', translation: { en: 'to conquer', es: 'conquistar', fr: 'conquérir', de: 'erobern' } },
  { infinitive: 'consentir', translation: { en: 'to consent', es: 'consentir', fr: 'consentir', de: 'einwilligen' } },
  { infinitive: 'courir', translation: { en: 'to run', es: 'correr', fr: 'courir', de: 'laufen' } },
  { infinitive: 'couvrir', translation: { en: 'to cover', es: 'cubrir', fr: 'couvrir', de: 'bedecken' } },
  { infinitive: 'découvrir', translation: { en: 'to discover', es: 'descubrir', fr: 'découvrir', de: 'entdecken' } },
  { infinitive: 'dormir', translation: { en: 'to sleep', es: 'dormir', fr: 'dormir', de: 'schlafen' } },
  { infinitive: 'encourir', translation: { en: 'to incur', es: 'incurrir', fr: 'encourir', de: 'sich zuziehen' } },
  { infinitive: 'faillir', translation: { en: 'to almost do', es: 'fallar', fr: 'faillir', de: 'beinahe tun' } },
  { infinitive: 'mourir', translation: { en: 'to die', es: 'morir', fr: 'mourir', de: 'sterben' } },
  { infinitive: 'offrir', translation: { en: 'to offer', es: 'ofrecer', fr: 'offrir', de: 'anbieten' } },
  { infinitive: 'ouvrir', translation: { en: 'to open', es: 'abrir', fr: 'ouvrir', de: 'öffnen' } },
  { infinitive: 'partir', translation: { en: 'to leave', es: 'partir', fr: 'partir', de: 'weggehen' } },
  { infinitive: 'requérir', translation: { en: 'to require', es: 'requerir', fr: 'requérir', de: 'erfordern' } },
  { infinitive: 'ressentir', translation: { en: 'to feel', es: 'sentir', fr: 'ressentir', de: 'empfinden' } },
  { infinitive: 'recouvrir', translation: { en: 'to cover over', es: 'recubrir', fr: 'recouvrir', de: 'überdecken' } },
  { infinitive: 'rouvrir', translation: { en: 'to reopen', es: 'reabrir', fr: 'rouvrir', de: 'wieder öffnen' } },
  { infinitive: 'sentir', translation: { en: 'to feel', es: 'sentir', fr: 'sentir', de: 'fühlen' } },
  { infinitive: 'servir', translation: { en: 'to serve', es: 'servir', fr: 'servir', de: 'dienen' } },
  { infinitive: 'sortir', translation: { en: 'to go out', es: 'salir', fr: 'sortir', de: 'ausgehen' } },
  { infinitive: 'souffrir', translation: { en: 'to suffer', es: 'sufrir', fr: 'souffrir', de: 'leiden' } },
  { infinitive: 'tenir', translation: { en: 'to hold', es: 'tener', fr: 'tenir', de: 'halten' } },
  { infinitive: 'venir', translation: { en: 'to come', es: 'venir', fr: 'venir', de: 'kommen' } },
  { infinitive: 'devenir', translation: { en: 'to become', es: 'convertirse', fr: 'devenir', de: 'werden' } },
  { infinitive: 'maintenir', translation: { en: 'to maintain', es: 'mantener', fr: 'maintenir', de: 'aufrechterhalten' } },
  { infinitive: 'obtenir', translation: { en: 'to obtain', es: 'obtener', fr: 'obtenir', de: 'erhalten' } },
  { infinitive: 'parvenir', translation: { en: 'to reach', es: 'llegar', fr: 'parvenir', de: 'gelangen' } },
  { infinitive: 'prévenir', translation: { en: 'to warn', es: 'advertir', fr: 'prévenir', de: 'warnen' } },
  { infinitive: 'retenir', translation: { en: 'to retain', es: 'retener', fr: 'retenir', de: 'zurückhalten' } },
  { infinitive: 'revenir', translation: { en: 'to come back', es: 'volver', fr: 'revenir', de: 'zurückkommen' } },
  { infinitive: 'soutenir', translation: { en: 'to support', es: 'sostener', fr: 'soutenir', de: 'unterstützen' } },
  { infinitive: 'entretenir', translation: { en: 'to maintain', es: 'mantener', fr: 'entretenir', de: 'unterhalten' } },
  { infinitive: 'intervenir', translation: { en: 'to intervene', es: 'intervenir', fr: 'intervenir', de: 'eingreifen' } },
  { infinitive: 'vêtir', translation: { en: 'to dress', es: 'vestir', fr: 'vêtir', de: 'kleiden' } },

  // -ivre verbs
  { infinitive: 'vivre', translation: { en: 'to live', es: 'vivir', fr: 'vivre', de: 'leben' } },
  { infinitive: 'survivre', translation: { en: 'to survive', es: 'sobrevivir', fr: 'survivre', de: 'überleben' } },
  { infinitive: 'revivre', translation: { en: 'to relive', es: 'revivir', fr: 'revivre', de: 'wiedererleben' } },
  { infinitive: 'suivre', translation: { en: 'to follow', es: 'seguir', fr: 'suivre', de: 'folgen' } },
  { infinitive: 'ensuivre', translation: { en: 'to ensue', es: 'resultar', fr: 's\'ensuivre', de: 'folgen' } },

  // -aire verbs
  { infinitive: 'plaire', translation: { en: 'to please', es: 'gustar', fr: 'plaire', de: 'gefallen' } },
  { infinitive: 'complaire', translation: { en: 'to comply', es: 'complacer', fr: 'complaire', de: 'zu Gefallen tun' } },
  { infinitive: 'braire', translation: { en: 'to bray', es: 'rebuznar', fr: 'braire', de: 'schreien' } },
  { infinitive: 'distraire', translation: { en: 'to distract', es: 'distraer', fr: 'distraire', de: 'ablenken' } },
  { infinitive: 'extraire', translation: { en: 'to extract', es: 'extraer', fr: 'extraire', de: 'extrahieren' } },
  { infinitive: 'traire', translation: { en: 'to milk', es: 'ordeñar', fr: 'traire', de: 'melken' } },

  // -clure verbs
  { infinitive: 'conclure', translation: { en: 'to conclude', es: 'concluir', fr: 'conclure', de: 'abschließen' } },
  { infinitive: 'exclure', translation: { en: 'to exclude', es: 'excluir', fr: 'exclure', de: 'ausschließen' } },
  { infinitive: 'occlure', translation: { en: 'to occlude', es: 'ocluir', fr: 'occlure', de: 'verschließen' } },
  { infinitive: 'reclure', translation: { en: 'to seclude', es: 'recluir', fr: 'reclure', de: 'einsperren' } },

  // -oudre verbs
  { infinitive: 'coudre', translation: { en: 'to sew', es: 'coser', fr: 'coudre', de: 'nähen' } },
  { infinitive: 'résoudre', translation: { en: 'to resolve', es: 'resolver', fr: 'résoudre', de: 'lösen' } },

  // faire compounds
  { infinitive: 'faire', translation: { en: 'to do', es: 'hacer', fr: 'faire', de: 'machen' } },
  { infinitive: 'satisfaire', translation: { en: 'to satisfy', es: 'satisfacer', fr: 'satisfaire', de: 'befriedigen' } },
  { infinitive: 'forfaire', translation: { en: 'to forfeit', es: 'perder', fr: 'forfaire', de: 'verwirken' } },
  { infinitive: 'malfaire', translation: { en: 'to do wrong', es: 'obrar mal', fr: 'malfaire', de: 'Böses tun' } },
  { infinitive: 'méfaire', translation: { en: 'to do ill', es: 'hacer mal', fr: 'méfaire', de: 'übel tun' } },
  { infinitive: 'surfaire', translation: { en: 'to overcharge', es: 'sobrevalorar', fr: 'surfaire', de: 'überbewerten' } },

  // Special / être / aller
  { infinitive: 'être', translation: { en: 'to be', es: 'ser', fr: 'être', de: 'sein' } },
  { infinitive: 'aller', translation: { en: 'to go', es: 'ir', fr: 'aller', de: 'gehen' } },
  { infinitive: 'envoyer', translation: { en: 'to send', es: 'enviar', fr: 'envoyer', de: 'senden' } },
  { infinitive: 'renvoyer', translation: { en: 'to send back', es: 'devolver', fr: 'renvoyer', de: 'zurücksenden' } },

  // -clore verbs
  { infinitive: 'clore', translation: { en: 'to close', es: 'cerrar', fr: 'clore', de: 'schließen' } },
  { infinitive: 'déclore', translation: { en: 'to unclose', es: 'abrir', fr: 'déclore', de: 'öffnen' } },
  { infinitive: 'éclore', translation: { en: 'to hatch', es: 'eclosionar', fr: 'éclore', de: 'schlüpfen' } },
  { infinitive: 'enclore', translation: { en: 'to enclose', es: 'encerrar', fr: 'enclore', de: 'einschließen' } },
  { infinitive: 'forclore', translation: { en: 'to foreclose', es: 'excluir', fr: 'forclore', de: 'ausschließen' } },

  // Misc
  { infinitive: 'croire', translation: { en: 'to believe', es: 'creer', fr: 'croire', de: 'glauben' } },
  { infinitive: 'gésir', translation: { en: 'to lie (down)', es: 'yacer', fr: 'gésir', de: 'liegen' } },
  { infinitive: 's\'enfuir', translation: { en: 'to flee', es: 'huir', fr: 's\'enfuir', de: 'fliehen' } },
  { infinitive: 'se souvenir', translation: { en: 'to remember', es: 'recordar', fr: 'se souvenir', de: 'sich erinnern' } },
  { infinitive: 'se taire', translation: { en: 'to be quiet', es: 'callarse', fr: 'se taire', de: 'schweigen' } },
  { infinitive: 's\'évanouir', translation: { en: 'to faint', es: 'desmayarse', fr: 's\'évanouir', de: 'ohnmächtig werden' } },
  { infinitive: 'accroire', translation: { en: 'to delude', es: 'hacer creer', fr: 'accroire', de: 'einreden' } },
  { infinitive: 'bruire', translation: { en: 'to rustle', es: 'murmurar', fr: 'bruire', de: 'rauschen' } },
  { infinitive: 'chaloir', translation: { en: 'to matter', es: 'importar', fr: 'chaloir', de: 'kümmern' } },
  { infinitive: 'comparoir', translation: { en: 'to appear (in court)', es: 'comparecer', fr: 'comparoir', de: 'erscheinen' } },
  { infinitive: 'quérir', translation: { en: 'to fetch', es: 'buscar', fr: 'quérir', de: 'holen' } },

  // ============================================================
  // Batch 3 — ~40 rare 3rd group verbs
  // ============================================================

  // -aillir verbs
  { infinitive: 'défaillir', translation: { en: 'to faint', es: 'desfallecer', fr: 'défaillir', de: 'in Ohnmacht fallen' } },
  { infinitive: 'saillir', translation: { en: 'to protrude', es: 'sobresalir', fr: 'saillir', de: 'hervorragen' } },
  { infinitive: 'ressaillir', translation: { en: 'to spring back', es: 'retroceder', fr: 'ressaillir', de: 'zurückspringen' } },

  // rare -indre
  { infinitive: 'poindre', translation: { en: 'to dawn', es: 'alborear', fr: 'poindre', de: 'dämmern' } },

  // archaic/rare verbs
  { infinitive: 'ouïr', translation: { en: 'to hear', es: 'oír', fr: 'ouïr', de: 'vernehmen' } },
  { infinitive: 'férir', translation: { en: 'to strike', es: 'herir', fr: 'férir', de: 'schlagen' } },
  { infinitive: 'mécroire', translation: { en: 'to disbelieve', es: 'no creer', fr: 'mécroire', de: 'nicht glauben' } },

  // seoir / messeoir
  { infinitive: 'seoir', translation: { en: 'to suit', es: 'sentar bien', fr: 'seoir', de: 'stehen' } },
  { infinitive: 'messeoir', translation: { en: 'to be unbecoming', es: 'sentar mal', fr: 'messeoir', de: 'nicht stehen' } },

  // enquérir
  { infinitive: 'enquérir', translation: { en: 'to inquire', es: 'indagar', fr: 'enquérir', de: 'erkundigen' } },

  // -fendre
  { infinitive: 'pourfendre', translation: { en: 'to cleave', es: 'hender', fr: 'pourfendre', de: 'durchspalten' } },

  // -fondre variants
  { infinitive: 'morfondre', translation: { en: 'to make wait in the cold', es: 'hacer esperar en el frío', fr: 'morfondre', de: 'frieren lassen' } },
  { infinitive: 'refondre', translation: { en: 'to recast', es: 'refundir', fr: 'refondre', de: 'umschmelzen' } },
  { infinitive: 'parfondre', translation: { en: 'to fuse thoroughly', es: 'fundir completamente', fr: 'parfondre', de: 'vollständig schmelzen' } },
  { infinitive: 'transfondre', translation: { en: 'to transfuse', es: 'transfundir', fr: 'transfondre', de: 'umgießen' } },

  // -pandre
  { infinitive: 'épandre', translation: { en: 'to spread / scatter', es: 'esparcir', fr: 'épandre', de: 'ausstreuen' } },

  // -croître
  { infinitive: 'surcroître', translation: { en: 'to grow further', es: 'crecer más', fr: 'surcroître', de: 'weiter wachsen' } },

  // -battre
  { infinitive: 'rebattre', translation: { en: 'to beat again', es: 'volver a batir', fr: 'rebattre', de: 'wieder schlagen' } },
  { infinitive: 'se débattre', translation: { en: 'to struggle', es: 'debatirse', fr: 'se débattre', de: 'sich abmühen' } },

  // -tenir variants
  { infinitive: 'appartenir', translation: { en: 'to belong', es: 'pertenecer', fr: 'appartenir', de: 'gehören' } },

  // -venir variants
  { infinitive: 'circonvenir', translation: { en: 'to circumvent', es: 'burlar', fr: 'circonvenir', de: 'umgehen' } },
  { infinitive: 'disconvenir', translation: { en: 'to disagree', es: 'no convenir', fr: 'disconvenir', de: 'nicht übereinstimmen' } },

  // -partir
  { infinitive: 'repartir', translation: { en: 'to leave again', es: 'volver a salir', fr: 'repartir', de: 'wieder abfahren' } },
  { infinitive: 'départir', translation: { en: 'to grant', es: 'distribuir', fr: 'départir', de: 'erteilen' } },

  // -ouvrir variants
  { infinitive: 'redécouvrir', translation: { en: 'to rediscover', es: 'redescubrir', fr: 'redécouvrir', de: 'neu entdecken' } },
  { infinitive: 'entrouvrir', translation: { en: 'to half-open', es: 'entreabrir', fr: 'entrouvrir', de: 'halb öffnen' } },

  // -courir
  { infinitive: 'accourir', translation: { en: 'to rush up', es: 'acudir', fr: 'accourir', de: 'herbeilaufen' } },

  // -prendre variants
  { infinitive: 'déprendre', translation: { en: 'to detach', es: 'desprender', fr: 'se déprendre', de: 'loslösen' } },
  { infinitive: 's\'éprendre', translation: { en: 'to fall in love with', es: 'enamorarse', fr: 's\'éprendre', de: 'sich verlieben' } },

  // -vendre
  { infinitive: 'revendre', translation: { en: 'to resell', es: 'revender', fr: 'revendre', de: 'wiederverkaufen' } },

  // -tordre
  { infinitive: 'retordre', translation: { en: 'to twist again', es: 'retorcer', fr: 'retordre', de: 'nochmals verdrehen' } },

  // compound
  { infinitive: 'sous-entendre', translation: { en: 'to imply', es: 'sobreentender', fr: 'sous-entendre', de: 'andeuten' } },

  // s\'en aller
  { infinitive: 's\'en aller', translation: { en: 'to go away', es: 'irse', fr: 's\'en aller', de: 'weggehen' } },
];
